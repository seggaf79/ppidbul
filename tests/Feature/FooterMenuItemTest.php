<?php

use App\Models\FooterMenuItem;
use App\Models\Page;
use App\Models\User;
use Inertia\Testing\AssertableInertia as Assert;

test('guests are redirected to login when accessing admin footer menu items', function () {
    $response = $this->get(route('admin.footer-menu-items.index'));
    $response->assertRedirect(route('login'));
});

test('regular admins are forbidden from accessing admin footer menu items', function () {
    $user = User::factory()->admin()->create();
    $this->actingAs($user);

    $response = $this->get(route('admin.footer-menu-items.index'));
    $response->assertForbidden();
});

test('OPD users are forbidden from accessing admin footer menu items', function () {
    $user = User::factory()->opd()->create(['opd' => 'Dinas Kesehatan']);
    $this->actingAs($user);

    $response = $this->get(route('admin.footer-menu-items.index'));
    $response->assertForbidden();
});

test('super admins can access footer menu items index and see list', function () {
    $superAdmin = User::factory()->superAdmin()->create();
    $this->actingAs($superAdmin);

    $footerItem = FooterMenuItem::create([
        'title' => 'Footer Link Unique',
        'type' => 'url',
        'url' => 'https://unique-footer.com',
        'sort_order' => 10,
        'is_active' => true,
    ]);

    $response = $this->get(route('admin.footer-menu-items.index'));
    $response->assertOk();
    $response->assertSee('Footer Link Unique');
});

test('super admins can create a new footer menu item of type module', function () {
    $superAdmin = User::factory()->superAdmin()->create();
    $this->actingAs($superAdmin);

    $data = [
        'title' => 'Footer FAQ Link',
        'type' => 'module',
        'module_route' => 'faq.index',
        'sort_order' => 1,
        'is_active' => true,
    ];

    $response = $this->post(route('admin.footer-menu-items.store'), $data);
    $response->assertRedirect(route('admin.footer-menu-items.index'));

    $footerItem = FooterMenuItem::where('title', 'Footer FAQ Link')->first();
    expect($footerItem)->not->toBeNull();
    expect($footerItem->type)->toBe('module');
    expect($footerItem->module_route)->toBe('faq.index');
    expect($footerItem->page_id)->toBeNull();
    expect($footerItem->sort_order)->toBe(1);
    expect($footerItem->is_active)->toBeTrue();
});

test('super admins can create a new footer menu item of type page', function () {
    $superAdmin = User::factory()->superAdmin()->create();
    $this->actingAs($superAdmin);

    $page = Page::factory()->create();

    $data = [
        'title' => 'Footer Page Link',
        'type' => 'page',
        'page_id' => $page->id,
        'sort_order' => 2,
        'is_active' => false,
    ];

    $response = $this->post(route('admin.footer-menu-items.store'), $data);
    $response->assertRedirect(route('admin.footer-menu-items.index'));

    $footerItem = FooterMenuItem::where('title', 'Footer Page Link')->first();
    expect($footerItem)->not->toBeNull();
    expect($footerItem->type)->toBe('page');
    expect($footerItem->page_id)->toBe($page->id);
    expect($footerItem->module_route)->toBeNull();
    expect($footerItem->sort_order)->toBe(2);
    expect($footerItem->is_active)->toBeFalse();
});

test('super admins can edit and update a footer menu item', function () {
    $superAdmin = User::factory()->superAdmin()->create();
    $this->actingAs($superAdmin);

    $footerItem = FooterMenuItem::create([
        'title' => 'Old Title',
        'type' => 'module',
        'module_route' => 'faq.index',
        'sort_order' => 1,
        'is_active' => true,
    ]);

    $page = Page::factory()->create();

    $data = [
        'title' => 'New Title',
        'type' => 'page',
        'page_id' => $page->id,
        'sort_order' => 3,
        'is_active' => false,
    ];

    $response = $this->put(route('admin.footer-menu-items.update', $footerItem->id), $data);
    $response->assertRedirect(route('admin.footer-menu-items.index'));

    $footerItem->refresh();
    expect($footerItem->title)->toBe('New Title');
    expect($footerItem->type)->toBe('page');
    expect($footerItem->page_id)->toBe($page->id);
    expect($footerItem->module_route)->toBeNull();
    expect($footerItem->url)->toBeNull();
    expect($footerItem->sort_order)->toBe(3);
    expect($footerItem->is_active)->toBeFalse();
});

test('super admins can delete a footer menu item', function () {
    $superAdmin = User::factory()->superAdmin()->create();
    $this->actingAs($superAdmin);

    $footerItem = FooterMenuItem::create([
        'title' => 'To Delete',
        'type' => 'url',
        'url' => '#',
    ]);

    $response = $this->delete(route('admin.footer-menu-items.destroy', $footerItem->id));
    $response->assertRedirect(route('admin.footer-menu-items.index'));

    expect(FooterMenuItem::find($footerItem->id))->toBeNull();
});

test('active footer menu items are shared globally to Inertia shared props', function () {
    // Clear out seeded menu items
    FooterMenuItem::query()->delete();

    $activeItem = FooterMenuItem::create([
        'title' => 'Active Footer Menu',
        'type' => 'url',
        'url' => '/test-path',
        'sort_order' => 1,
        'is_active' => true,
    ]);

    $inactiveItem = FooterMenuItem::create([
        'title' => 'Inactive Footer Menu',
        'type' => 'url',
        'url' => '/test-path-2',
        'sort_order' => 2,
        'is_active' => false,
    ]);

    $response = $this->get('/');
    $response->assertOk();

    $response->assertInertia(fn (Assert $page) => $page
        ->has('footerMenuItems')
        ->where('footerMenuItems.0.title', 'Active Footer Menu')
        ->missing('footerMenuItems.1')
    );
});
