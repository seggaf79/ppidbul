<?php

use App\Models\MenuItem;
use App\Models\Page;
use App\Models\User;
use Inertia\Testing\AssertableInertia as Assert;

test('guests are redirected to login when accessing admin menu items', function () {
    $response = $this->get(route('admin.menu-items.index'));
    $response->assertRedirect(route('login'));
});

test('regular admins are forbidden from accessing admin menu items', function () {
    $user = User::factory()->admin()->create();
    $this->actingAs($user);

    $response = $this->get(route('admin.menu-items.index'));
    $response->assertForbidden();
});

test('OPD users are forbidden from accessing admin menu items', function () {
    $user = User::factory()->opd()->create(['opd' => 'Dinas Kesehatan']);
    $this->actingAs($user);

    $response = $this->get(route('admin.menu-items.index'));
    $response->assertForbidden();
});

test('super admins can access menu items index and see list', function () {
    $superAdmin = User::factory()->superAdmin()->create();
    $this->actingAs($superAdmin);

    $menuItem = MenuItem::factory()->create(['title' => 'FAQ Menu Unique']);

    $response = $this->get(route('admin.menu-items.index'));
    $response->assertOk();
    $response->assertSee('FAQ Menu Unique');
});

test('super admins can create a new menu item of type module', function () {
    $superAdmin = User::factory()->superAdmin()->create();
    $this->actingAs($superAdmin);

    $data = [
        'title' => 'FAQ Link',
        'type' => 'module',
        'module_route' => 'faq.index',
        'sort_order' => 1,
        'is_active' => true,
    ];

    $response = $this->post(route('admin.menu-items.store'), $data);
    $response->assertRedirect(route('admin.menu-items.index'));

    $menuItem = MenuItem::where('title', 'FAQ Link')->first();
    expect($menuItem)->not->toBeNull();
    expect($menuItem->type)->toBe('module');
    expect($menuItem->module_route)->toBe('faq.index');
    expect($menuItem->page_id)->toBeNull();
    expect($menuItem->sort_order)->toBe(1);
    expect($menuItem->is_active)->toBeTrue();
});

test('super admins can create a new menu item of type page', function () {
    $superAdmin = User::factory()->superAdmin()->create();
    $this->actingAs($superAdmin);

    $page = Page::factory()->create();

    $data = [
        'title' => 'Page Link',
        'type' => 'page',
        'page_id' => $page->id,
        'sort_order' => 2,
        'is_active' => false,
    ];

    $response = $this->post(route('admin.menu-items.store'), $data);
    $response->assertRedirect(route('admin.menu-items.index'));

    $menuItem = MenuItem::where('title', 'Page Link')->first();
    expect($menuItem)->not->toBeNull();
    expect($menuItem->type)->toBe('page');
    expect($menuItem->page_id)->toBe($page->id);
    expect($menuItem->module_route)->toBeNull();
    expect($menuItem->sort_order)->toBe(2);
    expect($menuItem->is_active)->toBeFalse();
});

test('super admins can create a new menu item of type url', function () {
    $superAdmin = User::factory()->superAdmin()->create();
    $this->actingAs($superAdmin);

    $data = [
        'title' => 'Custom External Link',
        'type' => 'url',
        'url' => 'https://example.com/some-path',
        'sort_order' => 4,
        'is_active' => true,
    ];

    $response = $this->post(route('admin.menu-items.store'), $data);
    $response->assertRedirect(route('admin.menu-items.index'));

    $menuItem = MenuItem::where('title', 'Custom External Link')->first();
    expect($menuItem)->not->toBeNull();
    expect($menuItem->type)->toBe('url');
    expect($menuItem->url)->toBe('https://example.com/some-path');
    expect($menuItem->page_id)->toBeNull();
    expect($menuItem->module_route)->toBeNull();
    expect($menuItem->sort_order)->toBe(4);
    expect($menuItem->is_active)->toBeTrue();
});

test('super admins can edit and update a menu item', function () {
    $superAdmin = User::factory()->superAdmin()->create();
    $this->actingAs($superAdmin);

    $menuItem = MenuItem::factory()->create([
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

    $response = $this->put(route('admin.menu-items.update', $menuItem->id), $data);
    $response->assertRedirect(route('admin.menu-items.index'));

    $menuItem->refresh();
    expect($menuItem->title)->toBe('New Title');
    expect($menuItem->type)->toBe('page');
    expect($menuItem->page_id)->toBe($page->id);
    expect($menuItem->module_route)->toBeNull();
    expect($menuItem->url)->toBeNull();
    expect($menuItem->sort_order)->toBe(3);
    expect($menuItem->is_active)->toBeFalse();
});

test('super admins can edit and update a menu item to url type', function () {
    $superAdmin = User::factory()->superAdmin()->create();
    $this->actingAs($superAdmin);

    $menuItem = MenuItem::factory()->create([
        'title' => 'Old Title',
        'type' => 'module',
        'module_route' => 'faq.index',
        'sort_order' => 1,
        'is_active' => true,
    ]);

    $data = [
        'title' => 'New URL Title',
        'type' => 'url',
        'url' => 'https://test-url.com',
        'sort_order' => 5,
        'is_active' => false,
    ];

    $response = $this->put(route('admin.menu-items.update', $menuItem->id), $data);
    $response->assertRedirect(route('admin.menu-items.index'));

    $menuItem->refresh();
    expect($menuItem->title)->toBe('New URL Title');
    expect($menuItem->type)->toBe('url');
    expect($menuItem->url)->toBe('https://test-url.com');
    expect($menuItem->page_id)->toBeNull();
    expect($menuItem->module_route)->toBeNull();
    expect($menuItem->sort_order)->toBe(5);
    expect($menuItem->is_active)->toBeFalse();
});

test('super admins can delete a menu item', function () {
    $superAdmin = User::factory()->superAdmin()->create();
    $this->actingAs($superAdmin);

    $menuItem = MenuItem::factory()->create();

    $response = $this->delete(route('admin.menu-items.destroy', $menuItem->id));
    $response->assertRedirect(route('admin.menu-items.index'));

    expect(MenuItem::find($menuItem->id))->toBeNull();
});

test('menu items get url resolves correctly', function () {
    $moduleItem = MenuItem::factory()->create([
        'type' => 'module',
        'module_route' => 'faq.index',
    ]);
    expect($moduleItem->getUrl())->toBe('/faq');

    $page = Page::factory()->create(['slug' => 'profil-ppid']);
    $pageItem = MenuItem::factory()->create([
        'type' => 'page',
        'page_id' => $page->id,
    ]);
    expect($pageItem->getUrl())->toBe('/halaman/profil-ppid');

    $urlItem = MenuItem::factory()->create([
        'type' => 'url',
        'url' => 'https://example.com',
    ]);
    expect($urlItem->getUrl())->toBe('https://example.com');
});

test('active menu items are shared globally to Inertia shared props', function () {
    // Clear out any default menu items if they were seeded in test db
    MenuItem::query()->delete();

    $activeItem = MenuItem::factory()->create([
        'title' => 'Active Menu',
        'is_active' => true,
    ]);
    $inactiveItem = MenuItem::factory()->create([
        'title' => 'Inactive Menu',
        'is_active' => false,
    ]);

    $response = $this->get('/');
    $response->assertOk();

    $response->assertInertia(fn (Assert $page) => $page
        ->has('menuItems')
        ->where('menuItems.0.title', 'Active Menu')
        ->missing('menuItems.1')
    );
});

test('super admins can create a submenu item', function () {
    $superAdmin = User::factory()->superAdmin()->create();
    $this->actingAs($superAdmin);

    $parentItem = MenuItem::factory()->create([
        'title' => 'Parent Menu',
        'type' => 'url',
        'url' => '#',
        'sort_order' => 1,
    ]);

    $data = [
        'title' => 'Child Menu',
        'type' => 'url',
        'url' => 'https://child.com',
        'sort_order' => 2,
        'is_active' => true,
        'parent_id' => $parentItem->id,
    ];

    $response = $this->post(route('admin.menu-items.store'), $data);
    $response->assertRedirect(route('admin.menu-items.index'));

    $childItem = MenuItem::where('title', 'Child Menu')->first();
    expect($childItem)->not->toBeNull();
    expect($childItem->parent_id)->toBe($parentItem->id);
    expect($childItem->parent->title)->toBe('Parent Menu');
});

test('super admins cannot set a menu item as its own parent', function () {
    $superAdmin = User::factory()->superAdmin()->create();
    $this->actingAs($superAdmin);

    $menuItem = MenuItem::factory()->create([
        'title' => 'Some Menu',
    ]);

    $data = [
        'title' => 'Some Menu Edited',
        'type' => 'url',
        'url' => '#',
        'sort_order' => 1,
        'is_active' => true,
        'parent_id' => $menuItem->id, // invalid: parent_id equals to itself
    ];

    $response = $this->put(route('admin.menu-items.update', $menuItem->id), $data);
    $response->assertSessionHasErrors(['parent_id']);
});

test('nested menu items are shared in nesting layout structure', function () {
    MenuItem::query()->delete();

    $parent = MenuItem::factory()->create([
        'title' => 'Parent',
        'is_active' => true,
    ]);

    $child = MenuItem::factory()->create([
        'title' => 'Child',
        'parent_id' => $parent->id,
        'is_active' => true,
    ]);

    $response = $this->get('/');
    $response->assertOk();

    $response->assertInertia(fn (Assert $page) => $page
        ->has('menuItems', 1)
        ->where('menuItems.0.title', 'Parent')
        ->where('menuItems.0.children.0.title', 'Child')
    );
});
