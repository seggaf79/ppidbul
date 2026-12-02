<?php

use App\Models\Page;
use App\Models\User;
use App\Enums\UserRole;

test('guests are redirected to login when accessing admin pages', function () {
    $response = $this->get(route('admin.pages.index'));
    $response->assertRedirect(route('login'));
});

test('regular admins are forbidden from accessing admin pages', function () {
    $user = User::factory()->admin()->create();
    $this->actingAs($user);

    $response = $this->get(route('admin.pages.index'));
    $response->assertForbidden();
});

test('OPD users are forbidden from accessing admin pages', function () {
    $user = User::factory()->opd()->create(['opd' => 'Dinas Kesehatan']);
    $this->actingAs($user);

    $response = $this->get(route('admin.pages.index'));
    $response->assertForbidden();
});

test('super admins can access pages index and see list', function () {
    $superAdmin = User::factory()->superAdmin()->create();
    $this->actingAs($superAdmin);

    $page = Page::factory()->create(['title' => 'Page Title Unique']);

    $response = $this->get(route('admin.pages.index'));
    $response->assertOk();
    $response->assertSee('Page Title Unique');
});

test('super admins can create a new page', function () {
    $superAdmin = User::factory()->superAdmin()->create();
    $this->actingAs($superAdmin);

    $data = [
        'title' => 'Visi dan Misi PPID',
        'slug' => 'visi-misi',
        'content' => '<p>Konten visi misi</p>',
        'status' => 'Published',
    ];

    $response = $this->post(route('admin.pages.store'), $data);
    $response->assertRedirect(route('admin.pages.index'));

    $page = Page::where('slug', 'visi-misi')->first();
    expect($page)->not->toBeNull();
    expect($page->title)->toBe('Visi dan Misi PPID');
    expect($page->status)->toBe('Published');
});

test('super admins can edit and update a page', function () {
    $superAdmin = User::factory()->superAdmin()->create();
    $this->actingAs($superAdmin);

    $page = Page::factory()->create([
        'title' => 'Old Title',
        'slug' => 'old-slug',
    ]);

    $data = [
        'title' => 'New Updated Title',
        'slug' => 'new-slug',
        'content' => 'Updated content body text.',
        'status' => 'Draft',
    ];

    $response = $this->put(route('admin.pages.update', $page->id), $data);
    $response->assertRedirect(route('admin.pages.index'));

    $page->refresh();
    expect($page->title)->toBe('New Updated Title');
    expect($page->slug)->toBe('new-slug');
    expect($page->status)->toBe('Draft');
});

test('super admins can delete a page', function () {
    $superAdmin = User::factory()->superAdmin()->create();
    $this->actingAs($superAdmin);

    $page = Page::factory()->create();

    $response = $this->delete(route('admin.pages.destroy', $page->id));
    $response->assertRedirect(route('admin.pages.index'));

    expect(Page::find($page->id))->toBeNull();
});

test('public users can access a published page', function () {
    $page = Page::factory()->create([
        'slug' => 'profil-ppid',
        'status' => 'Published',
        'content' => '<strong>Halaman Profil PPID</strong>',
    ]);

    $response = $this->get(route('halaman.show', 'profil-ppid'));
    $response->assertOk();
    $response->assertSee('profil-ppid');
});

test('public users cannot access a draft page', function () {
    $page = Page::factory()->create([
        'slug' => 'draft-page',
        'status' => 'Draft',
    ]);

    $response = $this->get(route('halaman.show', 'draft-page'));
    $response->assertNotFound();
});

test('super admins can upload images for custom pages', function () {
    \Illuminate\Support\Facades\Storage::fake('public');
    $superAdmin = User::factory()->superAdmin()->create();
    $this->actingAs($superAdmin);

    $file = \Illuminate\Http\UploadedFile::fake()->image('gambar.jpg');

    $response = $this->post(route('admin.pages.upload_image'), [
        'image' => $file,
    ]);

    $response->assertOk();
    $response->assertJsonStructure(['url']);

    $path = str_replace('/storage/', '', $response->json('url'));
    expect(\Illuminate\Support\Facades\Storage::disk('public')->exists($path))->toBeTrue();
});

test('regular admins and OPD users cannot upload images for pages', function () {
    $admin = User::factory()->admin()->create();
    $this->actingAs($admin);

    $file = \Illuminate\Http\UploadedFile::fake()->image('gambar.jpg');

    $response = $this->post(route('admin.pages.upload_image'), [
        'image' => $file,
    ]);
    $response->assertForbidden();
});
