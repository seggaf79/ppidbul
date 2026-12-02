<?php

use App\Models\PublicInformationRequest;
use App\Models\User;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;

test('guests can view public request submission form', function () {
    $response = $this->get(route('permohonan.create'));
    $response->assertOk();
});

test('guests can submit public request', function () {
    Storage::fake('public');

    $data = [
        'name' => 'Jane Requestor',
        'address' => 'Jl. Request No. 10',
        'phone' => '081234567890',
        'email' => 'jane@example.com',
        'occupation' => 'PNS',
        'info_details' => 'Data statistik ppid bulungan',
        'info_purpose' => 'Kajian perencanaan wilayah',
        'obtain_method' => 'Melihat/Membaca/Mendengarkan/Mencatat',
        'identity_proof' => UploadedFile::fake()->create('ktp.png', 500, 'image/png'),
        'signature' => 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=',
    ];

    $response = $this->post(route('permohonan.store'), $data);

    $request = PublicInformationRequest::first();
    expect($request)->not->toBeNull();
    expect($request->reg_number)->toStartWith('PPID-');
    expect($request->name)->toBe('Jane Requestor');

    $response->assertRedirect(route('permohonan.lacak.show', $request->reg_number));
});

test('admins can view admin request creation form', function () {
    $user = User::factory()->admin()->create();
    $this->actingAs($user);

    $response = $this->get(route('admin.permohonan.create'));
    $response->assertOk();
});

test('admins can submit request via admin creation form', function () {
    Storage::fake('public');
    $user = User::factory()->admin()->create();
    $this->actingAs($user);

    $data = [
        'name' => 'Admin Client Request',
        'address' => 'Jl. Admin Request No. 12',
        'phone' => '0855555555',
        'email' => 'adminclientrequest@example.com',
        'occupation' => 'Dosen',
        'info_details' => 'Data anggaran ppid',
        'info_purpose' => 'Penelitian Dosen',
        'obtain_method' => 'Mendapatkan Salinan Informasi (Hard Copy/Soft Copy)',
        'copy_format' => 'E-mail',
        'identity_proof' => UploadedFile::fake()->create('ktp.pdf', 500, 'application/pdf'),
        'signature' => 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=',
    ];

    $response = $this->post(route('admin.permohonan.store'), $data);

    $request = PublicInformationRequest::where('name', 'Admin Client Request')->first();
    expect($request)->not->toBeNull();
    expect($request->reg_number)->toStartWith('PPID-');

    $response->assertRedirect(route('admin.permohonan.show', $request->id));
});

test('admins can upload completed document when resolving request', function () {
    Storage::fake('public');
    $admin = User::factory()->admin()->create();
    $this->actingAs($admin);

    // Create a mock request using factory
    // Since we created PublicInformationRequestFactory earlier, let's verify if PublicInformationRequest has a factory
    // Wait, does PublicInformationRequest have a factory? Let's check. Yes, it was created in the database seeder/earlier.
    $request = PublicInformationRequest::factory()->create([
        'status' => 'Diproses',
    ]);

    $data = [
        'name' => $request->name,
        'address' => $request->address,
        'phone' => $request->phone,
        'email' => $request->email,
        'occupation' => $request->occupation,
        'info_details' => $request->info_details,
        'info_purpose' => $request->info_purpose,
        'obtain_method' => $request->obtain_method,
        'status' => 'Selesai',
        'completed_document' => UploadedFile::fake()->create('dokumen_hasil.pdf', 1000, 'application/pdf'),
    ];

    $response = $this->put(route('admin.permohonan.update', $request->id), $data);

    $request->refresh();
    expect($request->status)->toBe('Selesai');
    expect($request->completed_document_path)->not->toBeNull();
    expect(Storage::disk('public')->exists($request->completed_document_path))->toBeTrue();

    $response->assertRedirect(route('admin.permohonan.show', $request->id));
});

test('admins can download PDF formulir and tanda terima for requests', function () {
    $user = User::factory()->admin()->create();
    $this->actingAs($user);

    $request = PublicInformationRequest::factory()->create();

    $response = $this->get(route('admin.permohonan.pdf.formulir', $request->id));
    $response->assertOk();
    $response->assertHeader('Content-Type', 'application/pdf');

    $response = $this->get(route('admin.permohonan.pdf.tanda-terima', $request->id));
    $response->assertOk();
    $response->assertHeader('Content-Type', 'application/pdf');
});

test('guests can download public PDF formulir and tanda terima for requests', function () {
    $request = PublicInformationRequest::factory()->create();

    $response = $this->get(route('permohonan.public.pdf.formulir', $request->reg_number));
    $response->assertOk();
    $response->assertHeader('Content-Type', 'application/pdf');

    $response = $this->get(route('permohonan.public.pdf.tanda-terima', $request->reg_number));
    $response->assertOk();
    $response->assertHeader('Content-Type', 'application/pdf');
});

