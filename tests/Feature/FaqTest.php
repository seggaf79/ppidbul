<?php

use App\Models\Faq;
use App\Models\User;
use App\Enums\UserRole;

test('guests are redirected to login when accessing admin faqs', function () {
    $response = $this->get(route('admin.faqs.index'));
    $response->assertRedirect(route('login'));
});

test('regular admins are forbidden from accessing admin faqs', function () {
    $user = User::factory()->admin()->create();
    $this->actingAs($user);

    $response = $this->get(route('admin.faqs.index'));
    $response->assertForbidden();
});

test('OPD users are forbidden from accessing admin faqs', function () {
    $user = User::factory()->opd()->create(['opd' => 'Dinas Kesehatan']);
    $this->actingAs($user);

    $response = $this->get(route('admin.faqs.index'));
    $response->assertForbidden();
});

test('super admins can access faqs index and see list', function () {
    $superAdmin = User::factory()->superAdmin()->create();
    $this->actingAs($superAdmin);

    $faq = Faq::factory()->create(['question' => 'Faq Question Unique']);

    $response = $this->get(route('admin.faqs.index'));
    $response->assertOk();
    $response->assertSee('Faq Question Unique');
});

test('super admins can create a new faq', function () {
    $superAdmin = User::factory()->superAdmin()->create();
    $this->actingAs($superAdmin);

    $data = [
        'question' => 'Pertanyaan Baru?',
        'answer' => 'Jawaban Baru.',
        'sort_order' => 5,
        'is_published' => true,
    ];

    $response = $this->post(route('admin.faqs.store'), $data);
    $response->assertRedirect(route('admin.faqs.index'));

    $faq = Faq::where('question', 'Pertanyaan Baru?')->first();
    expect($faq)->not->toBeNull();
    expect($faq->answer)->toBe('Jawaban Baru.');
    expect($faq->sort_order)->toBe(5);
    expect($faq->is_published)->toBeTrue();
});

test('super admins can edit and update a faq', function () {
    $superAdmin = User::factory()->superAdmin()->create();
    $this->actingAs($superAdmin);

    $faq = Faq::factory()->create([
        'question' => 'Old Question',
        'answer' => 'Old Answer',
        'sort_order' => 1,
        'is_published' => false,
    ]);

    $data = [
        'question' => 'New Updated Question',
        'answer' => 'New Updated Answer',
        'sort_order' => 2,
        'is_published' => true,
    ];

    $response = $this->put(route('admin.faqs.update', $faq->id), $data);
    $response->assertRedirect(route('admin.faqs.index'));

    $faq->refresh();
    expect($faq->question)->toBe('New Updated Question');
    expect($faq->answer)->toBe('New Updated Answer');
    expect($faq->sort_order)->toBe(2);
    expect($faq->is_published)->toBeTrue();
});

test('super admins can delete a faq', function () {
    $superAdmin = User::factory()->superAdmin()->create();
    $this->actingAs($superAdmin);

    $faq = Faq::factory()->create();

    $response = $this->delete(route('admin.faqs.destroy', $faq->id));
    $response->assertRedirect(route('admin.faqs.index'));

    expect(Faq::find($faq->id))->toBeNull();
});

test('public users can access public faq page and see published faqs', function () {
    $faq = Faq::factory()->create([
        'question' => 'Visible Question?',
        'is_published' => true,
    ]);

    $response = $this->get(route('faq.index'));
    $response->assertOk();
    $response->assertSee('Visible Question?');
});

test('public users cannot see draft faqs on public page', function () {
    $faq = Faq::factory()->create([
        'question' => 'Invisible Question?',
        'is_published' => false,
    ]);

    $response = $this->get(route('faq.index'));
    $response->assertOk();
    $response->assertDontSee('Invisible Question?');
});
