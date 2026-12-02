<?php

use App\Models\PublicInformationObjection;
use App\Models\User;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;

test('guests can view public objection submission form', function () {
    $response = $this->get(route('keberatan.create'));
    $response->assertOk();
});

test('guests can submit public objection', function () {
    Storage::fake('public');

    $data = [
        'request_reg_number' => 'REG-12345678',
        'info_purpose' => 'Kebutuhan Penelitian Akademik',
        'name' => 'John Doe',
        'address' => 'Jl. Merdeka No. 1',
        'phone' => '081234567890',
        'email' => 'johndoe@example.com',
        'occupation' => 'Mahasiswa',
        'reasons' => ['a', 'c'],
        'case_position' => 'Kasus posisi keberatan informasi di mana permohonan ditolak tanpa alasan yang jelas.',
        'signature' => 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=', // valid base64 1x1 png image
        'proxy_letter' => UploadedFile::fake()->create('surat_kuasa.pdf', 500, 'application/pdf'),
    ];

    $response = $this->post(route('keberatan.store'), $data);

    $objection = PublicInformationObjection::first();
    expect($objection)->not->toBeNull();
    expect($objection->reg_number)->toStartWith('KEB-');
    expect($objection->name)->toBe('John Doe');
    expect($objection->proxy_letter_path)->not->toBeNull();
    expect($objection->signature_path)->not->toBeNull();

    $response->assertRedirect(route('keberatan.lacak.show', $objection->reg_number));
});

test('guests can view tracking form', function () {
    $response = $this->get(route('keberatan.lacak'));
    $response->assertOk();
});

test('guests can view specific tracked objection details', function () {
    $objection = PublicInformationObjection::factory()->create([
        'reg_number' => 'KEB-99999999',
        'name' => 'Jane Doe',
    ]);

    $response = $this->get(route('keberatan.lacak.show', $objection->reg_number));
    $response->assertOk();
});

test('unauthenticated users are redirected from admin routes', function () {
    $response = $this->get(route('admin.keberatan.index'));
    $response->assertRedirect(route('login'));
});

test('users with role OPD cannot access admin objection routes', function () {
    $user = User::factory()->opd()->create();
    $this->actingAs($user);

    $response = $this->get(route('admin.keberatan.index'));
    $response->assertStatus(403);
});

test('users with role admin can access admin objection routes', function () {
    $user = User::factory()->admin()->create();
    $this->actingAs($user);

    $response = $this->get(route('admin.keberatan.index'));
    $response->assertOk();
});

test('users with role super_admin can access admin objection routes', function () {
    $user = User::factory()->superAdmin()->create();
    $this->actingAs($user);

    $response = $this->get(route('admin.keberatan.index'));
    $response->assertOk();
});

test('admins can update status and officers of an objection', function () {
    $admin = User::factory()->admin()->create();
    $officer = User::factory()->admin()->create();
    $this->actingAs($admin);

    $objection = PublicInformationObjection::factory()->create([
        'status' => 'Diterima',
    ]);

    $response = $this->put(route('admin.keberatan.update', $objection->id), [
        'request_reg_number' => $objection->request_reg_number,
        'info_purpose' => $objection->info_purpose,
        'name' => $objection->name,
        'address' => $objection->address,
        'phone' => $objection->phone,
        'email' => $objection->email,
        'occupation' => $objection->occupation,
        'reasons' => $objection->reasons,
        'case_position' => $objection->case_position,
        'status' => 'Diproses',
        'accepted_by_id' => $officer->id,
    ]);

    $objection->refresh();
    expect($objection->status)->toBe('Diproses');
    expect($objection->accepted_by_id)->toBe($officer->id);

    $response->assertRedirect(route('admin.keberatan.show', $objection->id));
});

test('admins can print landscape reports', function () {
    $user = User::factory()->admin()->create();
    $this->actingAs($user);

    $response = $this->get(route('admin.keberatan.laporan.print'));
    $response->assertOk();
    $response->assertHeader('Content-Type', 'application/pdf');
});

test('admins can view admin objection creation form', function () {
    $user = User::factory()->admin()->create();
    $this->actingAs($user);

    $response = $this->get(route('admin.keberatan.create'));
    $response->assertOk();
});

test('admins can submit objection via admin creation form', function () {
    Storage::fake('public');
    $user = User::factory()->admin()->create();
    $this->actingAs($user);

    $data = [
        'request_reg_number' => 'REG-98765432',
        'info_purpose' => 'Kebutuhan Akademik Admin',
        'name' => 'Admin Test Client',
        'address' => 'Jl. Admin No. 5',
        'phone' => '0899999999',
        'email' => 'adminclient@example.com',
        'occupation' => 'Wirausaha',
        'reasons' => ['b', 'd'],
        'case_position' => 'Kasus posisi dari form admin.',
        'signature' => 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=',
        'proxy_letter' => UploadedFile::fake()->create('surat_kuasa.pdf', 500, 'application/pdf'),
    ];

    $response = $this->post(route('admin.keberatan.store'), $data);

    $objection = PublicInformationObjection::where('name', 'Admin Test Client')->first();
    expect($objection)->not->toBeNull();
    expect($objection->reg_number)->toStartWith('KEB-');

    $response->assertRedirect(route('admin.keberatan.show', $objection->id));
});

test('admins can download PDF formulir for objections', function () {
    $user = User::factory()->admin()->create();
    $this->actingAs($user);

    $objection = PublicInformationObjection::factory()->create();

    $response = $this->get(route('admin.keberatan.pdf.formulir', $objection->id));
    $response->assertOk();
    $response->assertHeader('Content-Type', 'application/pdf');
});

test('guests can download public PDF formulir for objections', function () {
    $objection = PublicInformationObjection::factory()->create();

    $response = $this->get(route('keberatan.public.pdf.formulir', $objection->reg_number));
    $response->assertOk();
    $response->assertHeader('Content-Type', 'application/pdf');
});

