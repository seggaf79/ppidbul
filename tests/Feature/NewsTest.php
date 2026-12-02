<?php

use App\Models\News;
use App\Models\User;
use App\Enums\UserRole;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;

test('guests are redirected to login when accessing admin news', function () {
    $response = $this->get(route('admin.news.index'));
    $response->assertRedirect(route('login'));
});

test('regular admins are forbidden from accessing admin news', function () {
    $user = User::factory()->admin()->create();
    $this->actingAs($user);

    $response = $this->get(route('admin.news.index'));
    $response->assertForbidden();
});

test('OPD users are forbidden from accessing admin news', function () {
    $user = User::factory()->opd()->create(['opd' => 'Dinas Kesehatan']);
    $this->actingAs($user);

    $response = $this->get(route('admin.news.index'));
    $response->assertForbidden();
});

test('super admins can access news index and see list', function () {
    $superAdmin = User::factory()->superAdmin()->create();
    $this->actingAs($superAdmin);

    $news = News::factory()->create([
        'title' => 'News Title Unique',
        'author_id' => $superAdmin->id,
    ]);

    $response = $this->get(route('admin.news.index'));
    $response->assertOk();
    $response->assertSee('News Title Unique');
});

test('super admins can create a new news article with thumbnail', function () {
    Storage::fake('public');
    $superAdmin = User::factory()->superAdmin()->create();
    $this->actingAs($superAdmin);

    $file = UploadedFile::fake()->image('cover.jpg');

    $data = [
        'title' => 'Berita Pembangunan Desa',
        'slug' => 'berita-pembangunan-desa',
        'content' => '<p>Konten berita pembangunan desa.</p>',
        'status' => 'Published',
        'thumbnail' => $file,
    ];

    $response = $this->post(route('admin.news.store'), $data);
    $response->assertRedirect(route('admin.news.index'));

    $news = News::where('slug', 'berita-pembangunan-desa')->first();
    expect($news)->not->toBeNull();
    expect($news->title)->toBe('Berita Pembangunan Desa');
    expect($news->status)->toBe('Published');
    expect($news->author_id)->toBe($superAdmin->id);
    expect($news->published_at)->not->toBeNull();

    $coverPath = str_replace('/storage/', '', $news->thumbnail);
    expect(Storage::disk('public')->exists($coverPath))->toBeTrue();
});

test('super admins can edit and update a news article', function () {
    Storage::fake('public');
    $superAdmin = User::factory()->superAdmin()->create();
    $this->actingAs($superAdmin);

    $news = News::factory()->create([
        'title' => 'Old Title',
        'slug' => 'old-slug',
        'author_id' => $superAdmin->id,
        'status' => 'Draft',
        'published_at' => null,
    ]);

    $newFile = UploadedFile::fake()->image('new-cover.jpg');

    // Multipart spoofing PUT inside POST
    $data = [
        '_method' => 'PUT',
        'title' => 'New Updated Title',
        'slug' => 'new-slug',
        'content' => 'Updated content text body.',
        'status' => 'Published',
        'thumbnail' => $newFile,
    ];

    $response = $this->post(route('admin.news.update', $news->id), $data);
    $response->assertRedirect(route('admin.news.index'));

    $news->refresh();
    expect($news->title)->toBe('New Updated Title');
    expect($news->slug)->toBe('new-slug');
    expect($news->status)->toBe('Published');
    expect($news->published_at)->not->toBeNull();

    $newCoverPath = str_replace('/storage/', '', $news->thumbnail);
    expect(Storage::disk('public')->exists($newCoverPath))->toBeTrue();
});

test('super admins can delete a news article', function () {
    Storage::fake('public');
    $superAdmin = User::factory()->superAdmin()->create();
    $this->actingAs($superAdmin);

    $news = News::factory()->create([
        'author_id' => $superAdmin->id,
        'thumbnail' => '/storage/news_covers/dummy.jpg',
    ]);

    $coverPath = 'news_covers/dummy.jpg';
    Storage::disk('public')->put($coverPath, 'dummy data');

    $response = $this->delete(route('admin.news.destroy', $news->id));
    $response->assertRedirect(route('admin.news.index'));

    expect(News::find($news->id))->toBeNull();
    expect(Storage::disk('public')->exists($coverPath))->toBeFalse();
});

test('public users can access public news index and see published articles', function () {
    $news = News::factory()->create([
        'title' => 'Visible News Article',
        'status' => 'Published',
    ]);

    $response = $this->get(route('berita.index'));
    $response->assertOk();
    $response->assertSee('Visible News Article');
});

test('public users can access published news detail page', function () {
    $news = News::factory()->create([
        'title' => 'Specific Detail Article',
        'slug' => 'specific-detail-article',
        'status' => 'Published',
    ]);

    $response = $this->get(route('berita.show', 'specific-detail-article'));
    $response->assertOk();
    $response->assertSee('Specific Detail Article');
});

test('public users cannot access draft news detail page', function () {
    $news = News::factory()->create([
        'slug' => 'draft-news-article',
        'status' => 'Draft',
    ]);

    $response = $this->get(route('berita.show', 'draft-news-article'));
    $response->assertNotFound();
});

test('super admins can upload helper body images for news articles', function () {
    Storage::fake('public');
    $superAdmin = User::factory()->superAdmin()->create();
    $this->actingAs($superAdmin);

    $file = UploadedFile::fake()->image('inline.jpg');

    $response = $this->post(route('admin.news.upload_image'), [
        'image' => $file,
    ]);

    $response->assertOk();
    $response->assertJsonStructure(['url']);

    $path = str_replace('/storage/', '', $response->json('url'));
    expect(Storage::disk('public')->exists($path))->toBeTrue();
});
