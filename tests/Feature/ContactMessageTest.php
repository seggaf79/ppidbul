<?php

use App\Models\ContactMessage;
use App\Models\User;

test('public users can access the public contact page', function () {
    $response = $this->get(route('kontak.index'));
    $response->assertOk();
    $this->assertTrue(session()->has('contact_captcha'));
});

test('public users receive validation errors when submitting invalid contact details', function () {
    $response = $this->post(route('kontak.store'), []);
    $response->assertSessionHasErrors(['name', 'email', 'subject', 'message', 'captcha']);
});

test('submitting contact form with incorrect captcha fails and redirects back with error', function () {
    session(['contact_captcha' => 8]);

    $data = [
        'name' => 'John Doe',
        'email' => 'john@example.com',
        'phone' => '081234567',
        'subject' => 'Tanya Jadwal',
        'message' => 'Halo admin, jadwal pelayanan hari Sabtu ada?',
        'captcha' => 9, // Incorrect answer
    ];

    $response = $this->from(route('kontak.index'))->post(route('kontak.store'), $data);
    $response->assertRedirect(route('kontak.index'));
    $response->assertSessionHasErrors(['captcha']);
    
    // Captcha should be cleared
    $this->assertFalse(session()->has('contact_captcha'));
    $this->assertDatabaseMissing('contact_messages', ['name' => 'John Doe']);
});

test('submitting contact form with correct captcha succeeds and stores the message', function () {
    session(['contact_captcha' => 15]);

    $data = [
        'name' => 'John Doe',
        'email' => 'john@example.com',
        'phone' => '081234567',
        'subject' => 'Tanya Jadwal',
        'message' => 'Halo admin, jadwal pelayanan hari Sabtu ada?',
        'captcha' => 15, // Correct answer
    ];

    $response = $this->from(route('kontak.index'))->post(route('kontak.store'), $data);
    $response->assertRedirect(route('kontak.index'));
    $response->assertSessionHasNoErrors();
    $response->assertSessionHas('success');

    $this->assertDatabaseHas('contact_messages', [
        'name' => 'John Doe',
        'email' => 'john@example.com',
        'subject' => 'Tanya Jadwal',
        'message' => 'Halo admin, jadwal pelayanan hari Sabtu ada?',
        'is_read' => false,
    ]);
});

test('guests are redirected to login when accessing admin contacts', function () {
    $response = $this->get(route('admin.contacts.index'));
    $response->assertRedirect(route('login'));
});

test('regular admins are forbidden from accessing admin contacts', function () {
    $user = User::factory()->admin()->create();
    $this->actingAs($user);

    $response = $this->get(route('admin.contacts.index'));
    $response->assertForbidden();
});

test('OPD users are forbidden from accessing admin contacts', function () {
    $user = User::factory()->opd()->create(['opd' => 'Dinas Kesehatan']);
    $this->actingAs($user);

    $response = $this->get(route('admin.contacts.index'));
    $response->assertForbidden();
});

test('super admins can access contact messages list', function () {
    $superAdmin = User::factory()->superAdmin()->create();
    $this->actingAs($superAdmin);

    $message = ContactMessage::create([
        'name' => 'Unique Sender',
        'email' => 'unique@sender.com',
        'subject' => 'Unique Subject',
        'message' => 'Unique Message Body',
    ]);

    $response = $this->get(route('admin.contacts.index'));
    $response->assertOk();
    $response->assertSee('Unique Sender');
    $response->assertSee('Unique Subject');
});

test('super admins can view a contact message details and it is marked as read', function () {
    $superAdmin = User::factory()->superAdmin()->create();
    $this->actingAs($superAdmin);

    $message = ContactMessage::create([
        'name' => 'Unread Message Sender',
        'email' => 'unread@sender.com',
        'subject' => 'Unread Subject',
        'message' => 'Unread Message Body',
        'is_read' => false,
    ]);

    $response = $this->get(route('admin.contacts.show', $message->id));
    $response->assertOk();
    $response->assertSee('Unread Message Sender');
    $response->assertSee('Unread Message Body');

    $message->refresh();
    $this->assertTrue($message->is_read);
});

test('super admins can delete a contact message', function () {
    $superAdmin = User::factory()->superAdmin()->create();
    $this->actingAs($superAdmin);

    $message = ContactMessage::create([
        'name' => 'Delete Me',
        'email' => 'delete@me.com',
        'subject' => 'Delete Subject',
        'message' => 'Delete Message Body',
    ]);

    $response = $this->delete(route('admin.contacts.destroy', $message->id));
    $response->assertRedirect(route('admin.contacts.index'));

    $this->assertDatabaseMissing('contact_messages', ['id' => $message->id]);
});
