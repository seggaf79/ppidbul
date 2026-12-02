<?php

use App\Models\Download;
use App\Models\User;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;

test('public users can access the public download page', function () {
    $response = $this->get(route('download.public.index'));
    $response->assertOk();
});

test('public downloads page displays files and pagination correctly', function () {
    // Create 15 download items
    for ($i = 1; $i <= 15; $i++) {
        Download::create([
            'title' => "Document Number {$i}",
            'description' => "Description for document {$i}",
            'file_path' => "/storage/downloads/doc_{$i}.pdf",
            'file_size' => '1.5 MB',
            'download_count' => 0,
        ]);
    }

    // Public list pagination is 10 items max
    $response = $this->get(route('download.public.index'));
    $response->assertOk();
    $response->assertSee('Document Number 15');
    $response->assertSee('Document Number 6');
    $response->assertDontSee('Document Number 5'); // Paginated to page 2

    // Navigate to page 2
    $responsePage2 = $this->get(route('download.public.index', ['page' => 2]));
    $responsePage2->assertOk();
    $responsePage2->assertSee('Document Number 5');
    $responsePage2->assertDontSee('Document Number 15');
});

test('public search filter works correctly on downloads page', function () {
    Download::create([
        'title' => 'Formulir Permohonan PPID',
        'description' => 'Formulir untuk mengajukan informasi',
        'file_path' => '/storage/downloads/form_ppid.pdf',
        'file_size' => '100 KB',
        'download_count' => 0,
    ]);

    Download::create([
        'title' => 'Regulasi KIP UU 14',
        'description' => 'Undang-Undang Keterbukaan Informasi Publik',
        'file_path' => '/storage/downloads/uu_14.pdf',
        'file_size' => '500 KB',
        'download_count' => 0,
    ]);

    $response = $this->get(route('download.public.index', ['search' => 'Formulir']));
    $response->assertOk();
    $response->assertSee('Formulir Permohonan PPID');
    $response->assertDontSee('Regulasi KIP UU 14');
});

test('downloading a file increments download count and serves the file binary', function () {
    Storage::fake('public');
    
    // Create fake file on fake public disk
    $fileName = 'downloads/my_test_document.pdf';
    Storage::disk('public')->put($fileName, 'dummy content');

    $download = Download::create([
        'title' => 'My Test Document',
        'description' => 'Test Description',
        'file_path' => '/storage/' . $fileName,
        'file_size' => '12 Bytes',
        'download_count' => 0,
    ]);

    $this->assertEquals(0, $download->download_count);

    $response = $this->get(route('download.file', $download->id));
    $response->assertOk();
    
    // Check that we got the downloaded file response
    $response->assertHeader('Content-Disposition', 'attachment; filename="My Test Document.pdf"');

    // Count is incremented
    $download->refresh();
    $this->assertEquals(1, $download->download_count);
});

test('guests are redirected to login when accessing admin downloads', function () {
    $response = $this->get(route('admin.downloads.index'));
    $response->assertRedirect(route('login'));
});

test('regular admins are forbidden from accessing admin downloads', function () {
    $user = User::factory()->admin()->create();
    $this->actingAs($user);

    $response = $this->get(route('admin.downloads.index'));
    $response->assertForbidden();
});

test('OPD users are forbidden from accessing admin downloads', function () {
    $user = User::factory()->opd()->create(['opd' => 'Dinas Pendidikan']);
    $this->actingAs($user);

    $response = $this->get(route('admin.downloads.index'));
    $response->assertForbidden();
});

test('super admins can access download management panel', function () {
    $superAdmin = User::factory()->superAdmin()->create();
    $this->actingAs($superAdmin);

    $response = $this->get(route('admin.downloads.index'));
    $response->assertOk();
});

test('super admin can store a new download entry with file upload', function () {
    Storage::fake('public');
    $superAdmin = User::factory()->superAdmin()->create();
    $this->actingAs($superAdmin);

    $file = UploadedFile::fake()->create('manual_panduan.pdf', 1024); // 1 MB

    $response = $this->post(route('admin.downloads.store'), [
        'title' => 'Manual Panduan Aplikasi',
        'description' => 'Panduan pengoperasian portal',
        'file' => $file,
    ]);

    $response->assertRedirect(route('admin.downloads.index'));
    $response->assertSessionHas('success');

    $this->assertDatabaseHas('downloads', [
        'title' => 'Manual Panduan Aplikasi',
        'description' => 'Panduan pengoperasian portal',
        'file_size' => '1.00 MB',
    ]);

    // Verify file actually uploaded
    $download = Download::where('title', 'Manual Panduan Aplikasi')->first();
    $relativePath = str_replace('/storage/', '', $download->file_path);
    Storage::disk('public')->assertExists($relativePath);
});

test('super admin can update a download metadata without replacing the file', function () {
    Storage::fake('public');
    $superAdmin = User::factory()->superAdmin()->create();
    $this->actingAs($superAdmin);

    $download = Download::create([
        'title' => 'Original Title',
        'description' => 'Original Description',
        'file_path' => '/storage/downloads/test_file.pdf',
        'file_size' => '1.00 MB',
        'download_count' => 0,
    ]);

    $response = $this->put(route('admin.downloads.update', $download->id), [
        'title' => 'Updated Title',
        'description' => 'Updated Description',
    ]);

    $response->assertRedirect(route('admin.downloads.index'));
    
    $download->refresh();
    $this->assertEquals('Updated Title', $download->title);
    $this->assertEquals('Updated Description', $download->description);
    $this->assertEquals('/storage/downloads/test_file.pdf', $download->file_path); // Remains unchanged
});

test('super admin can update a download and replace the file', function () {
    Storage::fake('public');
    $superAdmin = User::factory()->superAdmin()->create();
    $this->actingAs($superAdmin);

    // Write original file
    Storage::disk('public')->put('downloads/old_file.pdf', 'old contents');

    $download = Download::create([
        'title' => 'Original Title',
        'description' => 'Original Description',
        'file_path' => '/storage/downloads/old_file.pdf',
        'file_size' => '1.00 MB',
        'download_count' => 0,
    ]);

    $newFile = UploadedFile::fake()->create('new_file.pdf', 2048); // 2 MB

    $response = $this->put(route('admin.downloads.update', $download->id), [
        'title' => 'Updated Title',
        'description' => 'Updated Description',
        'file' => $newFile,
    ]);

    $response->assertRedirect(route('admin.downloads.index'));

    $download->refresh();
    $this->assertEquals('Updated Title', $download->title);
    $this->assertEquals('2.00 MB', $download->file_size);
    $this->assertNotEquals('/storage/downloads/old_file.pdf', $download->file_path);

    // Old file should be deleted from disk
    Storage::disk('public')->assertMissing('downloads/old_file.pdf');

    // New file should exist
    $newRelativePath = str_replace('/storage/', '', $download->file_path);
    Storage::disk('public')->assertExists($newRelativePath);
});

test('super admin can delete a download entry and purge the file from disk', function () {
    Storage::fake('public');
    $superAdmin = User::factory()->superAdmin()->create();
    $this->actingAs($superAdmin);

    Storage::disk('public')->put('downloads/file_to_delete.pdf', 'content');

    $download = Download::create([
        'title' => 'Document to Delete',
        'description' => 'To be deleted',
        'file_path' => '/storage/downloads/file_to_delete.pdf',
        'file_size' => '1.00 MB',
        'download_count' => 0,
    ]);

    $response = $this->delete(route('admin.downloads.destroy', $download->id));
    $response->assertRedirect(route('admin.downloads.index'));

    $this->assertDatabaseMissing('downloads', ['id' => $download->id]);
    Storage::disk('public')->assertMissing('downloads/file_to_delete.pdf');
});
