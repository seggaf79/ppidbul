<?php

use App\Models\Slide;
use App\Models\User;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Inertia\Testing\AssertableInertia as Assert;

test('guests are redirected to login when accessing admin slides', function () {
    $response = $this->get(route('admin.slides.index'));
    $response->assertRedirect(route('login'));
});

test('regular admins are forbidden from accessing admin slides', function () {
    $user = User::factory()->admin()->create();
    $this->actingAs($user);

    $response = $this->get(route('admin.slides.index'));
    $response->assertForbidden();
});

test('OPD users are forbidden from accessing admin slides', function () {
    $user = User::factory()->opd()->create(['opd' => 'Dinas Pendidikan']);
    $this->actingAs($user);

    $response = $this->get(route('admin.slides.index'));
    $response->assertForbidden();
});

test('super admins can access slides index and see list', function () {
    $superAdmin = User::factory()->superAdmin()->create();
    $this->actingAs($superAdmin);

    $slide = Slide::factory()->create(['title' => 'Unique Slide Title']);

    $response = $this->get(route('admin.slides.index'));
    $response->assertOk();
    $response->assertSee('Unique Slide Title');
});

test('super admins can create a new slide', function () {
    Storage::fake('public');
    $superAdmin = User::factory()->superAdmin()->create();
    $this->actingAs($superAdmin);

    $image = UploadedFile::fake()->image('banner.png', 1920, 1080);

    $data = [
        'title' => 'New Banner Title',
        'description' => 'New Banner Description',
        'button_text' => 'Buka Link',
        'button_link' => '/page-link',
        'sort_order' => 1,
        'is_active' => true,
        'image' => $image,
    ];

    $response = $this->post(route('admin.slides.store'), $data);
    $response->assertRedirect(route('admin.slides.index'));

    $slide = Slide::where('title', 'New Banner Title')->first();
    expect($slide)->not->toBeNull();
    expect($slide->description)->toBe('New Banner Description');
    expect($slide->button_text)->toBe('Buka Link');
    expect($slide->button_link)->toBe('/page-link');
    expect($slide->sort_order)->toBe(1);
    expect($slide->is_active)->toBeTrue();
    expect($slide->image_path)->not->toBeNull();

    // Assert file stored on fake storage
    $storedPath = str_replace('/storage/', '', $slide->image_path);
    Storage::disk('public')->assertExists($storedPath);
});

test('super admins can edit and update a slide', function () {
    Storage::fake('public');
    $superAdmin = User::factory()->superAdmin()->create();
    $this->actingAs($superAdmin);

    $slide = Slide::factory()->create([
        'title' => 'Old Slide Title',
        'image_path' => '/storage/slides/old_banner.png',
        'sort_order' => 1,
        'is_active' => true,
    ]);

    $newImage = UploadedFile::fake()->image('new_banner.png', 1920, 1080);

    $data = [
        '_method' => 'PUT',
        'title' => 'Updated Banner Title',
        'description' => 'Updated Banner Description',
        'button_text' => 'Click Me',
        'button_link' => '/updated-link',
        'sort_order' => 2,
        'is_active' => false,
        'image' => $newImage,
    ];

    // Method spoofing using POST with _method=PUT
    $response = $this->post(route('admin.slides.update', $slide->id), $data);
    $response->assertRedirect(route('admin.slides.index'));

    $slide->refresh();
    expect($slide->title)->toBe('Updated Banner Title');
    expect($slide->description)->toBe('Updated Banner Description');
    expect($slide->sort_order)->toBe(2);
    expect($slide->is_active)->toBeFalse();
    expect($slide->image_path)->not->toBe('/storage/slides/old_banner.png');

    $storedPath = str_replace('/storage/', '', $slide->image_path);
    Storage::disk('public')->assertExists($storedPath);
});

test('super admins can delete a slide', function () {
    Storage::fake('public');
    $superAdmin = User::factory()->superAdmin()->create();
    $this->actingAs($superAdmin);

    $slide = Slide::factory()->create([
        'image_path' => '/storage/slides/to_delete.png'
    ]);

    // Put a dummy file in fake storage
    Storage::disk('public')->put('slides/to_delete.png', 'content');

    $response = $this->delete(route('admin.slides.destroy', $slide->id));
    $response->assertRedirect(route('admin.slides.index'));

    expect(Slide::find($slide->id))->toBeNull();
    Storage::disk('public')->assertMissing('slides/to_delete.png');
});

test('only active slides are sent to the welcome page', function () {
    Slide::query()->delete();

    $activeSlide = Slide::factory()->create([
        'title' => 'Active Slide Title',
        'is_active' => true,
        'sort_order' => 1,
    ]);

    $inactiveSlide = Slide::factory()->create([
        'title' => 'Inactive Slide Title',
        'is_active' => false,
        'sort_order' => 2,
    ]);

    $response = $this->get(route('home'));
    $response->assertOk();

    $response->assertInertia(fn (Assert $page) => $page
        ->has('slides')
        ->where('slides.0.title', 'Active Slide Title')
        ->missing('slides.1')
    );
});
