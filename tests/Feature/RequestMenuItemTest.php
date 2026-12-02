<?php

use App\Models\Page;
use App\Models\RequestMenuItem;
use App\Models\User;

test('guests are redirected to login when accessing admin request menu items', function () {
    $response = $this->get(route('admin.request-menu-items.index'));
    $response->assertRedirect(route('login'));
});

test('regular admins are forbidden from accessing admin request menu items', function () {
    $user = User::factory()->admin()->create();
    $this->actingAs($user);

    $response = $this->get(route('admin.request-menu-items.index'));
    $response->assertForbidden();
});

test('OPD users are forbidden from accessing admin request menu items', function () {
    $user = User::factory()->opd()->create(['opd' => 'Dinas Kesehatan']);
    $this->actingAs($user);

    $response = $this->get(route('admin.request-menu-items.index'));
    $response->assertForbidden();
});

test('super admins can access request menu items index and see list', function () {
    $superAdmin = User::factory()->superAdmin()->create();
    $this->actingAs($superAdmin);

    $item = RequestMenuItem::create([
        'title' => 'Menu Permohonan Unik',
        'type' => 'url',
        'url' => 'https://example-unique.com',
        'sort_order' => 10,
        'is_active' => true,
        'is_button' => false,
    ]);

    $response = $this->get(route('admin.request-menu-items.index'));
    $response->assertOk();
    $response->assertSee('Menu Permohonan Unik');
});

test('super admins can create a new request menu item of type module with is_button', function () {
    $superAdmin = User::factory()->superAdmin()->create();
    $this->actingAs($superAdmin);

    $data = [
        'title' => 'Ajukan Sekarang Juga',
        'type' => 'module',
        'module_route' => 'permohonan.create',
        'sort_order' => 1,
        'is_active' => true,
        'is_button' => true,
    ];

    $response = $this->post(route('admin.request-menu-items.store'), $data);
    $response->assertRedirect(route('admin.request-menu-items.index'));

    $item = RequestMenuItem::where('title', 'Ajukan Sekarang Juga')->first();
    expect($item)->not->toBeNull();
    expect($item->type)->toBe('module');
    expect($item->module_route)->toBe('permohonan.create');
    expect($item->page_id)->toBeNull();
    expect($item->sort_order)->toBe(1);
    expect($item->is_active)->toBeTrue();
    expect($item->is_button)->toBeTrue();
    expect($item->getUrl())->toBe('/permohonan/baru');
});

test('super admins can create a new request menu item of type page', function () {
    $superAdmin = User::factory()->superAdmin()->create();
    $this->actingAs($superAdmin);

    $page = Page::factory()->create(['slug' => 'panduan-khusus-pemohon']);

    $data = [
        'title' => 'Panduan Khusus Pemohon',
        'type' => 'page',
        'page_id' => $page->id,
        'sort_order' => 2,
        'is_active' => true,
        'is_button' => false,
    ];

    $response = $this->post(route('admin.request-menu-items.store'), $data);
    $response->assertRedirect(route('admin.request-menu-items.index'));

    $item = RequestMenuItem::where('title', 'Panduan Khusus Pemohon')->first();
    expect($item)->not->toBeNull();
    expect($item->type)->toBe('page');
    expect($item->page_id)->toBe($page->id);
    expect($item->module_route)->toBeNull();
    expect($item->sort_order)->toBe(2);
    expect($item->is_active)->toBeTrue();
    expect($item->is_button)->toBeFalse();
    expect($item->getUrl())->toBe('/halaman/panduan-khusus-pemohon');
});

test('super admins can edit and update a request menu item', function () {
    $superAdmin = User::factory()->superAdmin()->create();
    $this->actingAs($superAdmin);

    $item = RequestMenuItem::create([
        'title' => 'Judul Sebelum Edit',
        'type' => 'module',
        'module_route' => 'keberatan.create',
        'sort_order' => 3,
        'is_active' => true,
        'is_button' => false,
    ]);

    // View edit page
    $this->get(route('admin.request-menu-items.edit', $item->id))->assertOk();

    // Submit update
    $response = $this->put(route('admin.request-menu-items.update', $item->id), [
        'title' => 'Judul Setelah Edit',
        'type' => 'module',
        'module_route' => 'keberatan.lacak',
        'sort_order' => 5,
        'is_active' => false,
        'is_button' => true,
    ]);

    $response->assertRedirect(route('admin.request-menu-items.index'));

    $item->refresh();
    expect($item->title)->toBe('Judul Setelah Edit');
    expect($item->module_route)->toBe('keberatan.lacak');
    expect($item->sort_order)->toBe(5);
    expect($item->is_active)->toBeFalse();
    expect($item->is_button)->toBeTrue();
});

test('super admins can delete a request menu item', function () {
    $superAdmin = User::factory()->superAdmin()->create();
    $this->actingAs($superAdmin);

    $item = RequestMenuItem::create([
        'title' => 'Menu Untuk Dihapus',
        'type' => 'url',
        'url' => 'https://delete-me.com',
        'sort_order' => 99,
        'is_active' => false,
        'is_button' => false,
    ]);

    $response = $this->delete(route('admin.request-menu-items.destroy', $item->id));
    $response->assertRedirect(route('admin.request-menu-items.index'));

    $this->assertDatabaseMissing('request_menu_items', ['id' => $item->id]);
});

test('welcome page displays dynamic request menu items', function () {
    // Clear and create specific items
    RequestMenuItem::query()->delete();

    RequestMenuItem::create([
        'title' => 'Tombol Permohonan Custom',
        'type' => 'module',
        'module_route' => 'permohonan.create',
        'sort_order' => 1,
        'is_active' => true,
        'is_button' => true,
    ]);

    RequestMenuItem::create([
        'title' => 'Link Panduan Khusus',
        'type' => 'url',
        'url' => '/panduan-khusus',
        'sort_order' => 2,
        'is_active' => true,
        'is_button' => false,
    ]);

    RequestMenuItem::create([
        'title' => 'Menu Nonaktif Tidak Boleh Tampil',
        'type' => 'url',
        'url' => '/nonaktif',
        'sort_order' => 3,
        'is_active' => false,
        'is_button' => false,
    ]);

    $response = $this->get(route('home'));
    $response->assertOk();
    $response->assertSee('Tombol Permohonan Custom');
    $response->assertSee('Link Panduan Khusus');
    $response->assertDontSee('Menu Nonaktif Tidak Boleh Tampil');
});
