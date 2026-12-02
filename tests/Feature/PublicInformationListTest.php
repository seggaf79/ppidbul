<?php

use App\Models\PublicInformationList;
use App\Models\User;
use App\Enums\UserRole;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;

test('guests are redirected to login when accessing DIP index', function () {
    $response = $this->get(route('admin.dip.index'));
    $response->assertRedirect(route('login'));
});

test('regular admins are forbidden from accessing DIP index', function () {
    $user = User::factory()->admin()->create();
    $this->actingAs($user);

    $response = $this->get(route('admin.dip.index'));
    $response->assertForbidden();
});

test('super admins can access DIP index and see all items', function () {
    $superAdmin = User::factory()->superAdmin()->create(['opd' => 'PPID Utama']);
    $this->actingAs($superAdmin);

    $dip1 = PublicInformationList::factory()->create(['opd' => 'Dinas Kesehatan']);
    $dip2 = PublicInformationList::factory()->create(['opd' => 'Dinas Pendidikan']);

    $response = $this->get(route('admin.dip.index'));
    $response->assertOk();
    
    // We should see both records
    $response->assertSee($dip1->managing_officer);
    $response->assertSee($dip2->managing_officer);
});

test('OPD users can only see their own OPD DIP items on index', function () {
    $opd1 = \App\Models\Opd::create(['name' => 'Dinas Kesehatan']);
    $opd2 = \App\Models\Opd::create(['name' => 'Dinas Pendidikan']);

    $opdUser1 = User::factory()->opd()->create(['opd' => 'Dinas Kesehatan', 'opd_id' => $opd1->id]);
    $opdUser2 = User::factory()->opd()->create(['opd' => 'Dinas Pendidikan', 'opd_id' => $opd2->id]);

    $dip1 = PublicInformationList::factory()->create(['user_id' => $opdUser1->id, 'opd' => 'Dinas Kesehatan', 'info_summary' => 'DIP Dinkes Ringkasan']);
    $dip2 = PublicInformationList::factory()->create(['user_id' => $opdUser2->id, 'opd' => 'Dinas Pendidikan', 'info_summary' => 'DIP Disdik Ringkasan']);

    // Login as OPD User 1 (Dinas Kesehatan)
    $this->actingAs($opdUser1);
    $response = $this->get(route('admin.dip.index'));
    $response->assertOk();
    $response->assertSee('DIP Dinkes Ringkasan');
    $response->assertDontSee('DIP Disdik Ringkasan');

    // Login as OPD User 2 (Dinas Pendidikan)
    $this->actingAs($opdUser2);
    $response = $this->get(route('admin.dip.index'));
    $response->assertOk();
    $response->assertSee('DIP Disdik Ringkasan');
    $response->assertDontSee('DIP Dinkes Ringkasan');
});

test('super admins can create DIP for any OPD', function () {
    Storage::fake('public');
    $superAdmin = User::factory()->superAdmin()->create(['opd' => 'PPID Utama']);
    $this->actingAs($superAdmin);

    $data = [
        'info_summary' => 'Ringkasan info superadmin',
        'info_type' => 'Informasi Berkala',
        'managing_officer' => 'Dinas Kesehatan',
        'responsible_person' => 'Kepala Dinas',
        'creation_place_time' => 'Tanjung Selor, 2026',
        'available_format' => 'Cetak',
        'retention_period' => '3 Tahun',
        'document' => UploadedFile::fake()->create('dokumen.pdf', 100, 'application/pdf'),
        'year' => 2026,
        'opd' => 'Dinas Kesehatan',
    ];

    $response = $this->post(route('admin.dip.store'), $data);
    $response->assertRedirect(route('admin.dip.index'));

    $dip = PublicInformationList::where('info_summary', 'Ringkasan info superadmin')->first();
    expect($dip)->not->toBeNull();
    expect($dip->opd)->toBe('Dinas Kesehatan');
    expect($dip->document_path)->not->toBeNull();
    expect(Storage::disk('public')->exists($dip->document_path))->toBeTrue();
});

test('OPD users can create DIP and it is forced to their own OPD', function () {
    Storage::fake('public');
    $opdUser = User::factory()->opd()->create(['opd' => 'Dinas Kesehatan']);
    $this->actingAs($opdUser);

    $data = [
        'info_summary' => 'Ringkasan info opd user',
        'info_type' => 'Informasi Setiap Saat',
        'managing_officer' => 'Bidang Pelayanan',
        'responsible_person' => 'Kepala Seksi',
        'creation_place_time' => 'Tanjung Selor, 2026',
        'available_format' => 'Online',
        'retention_period' => '5 Tahun',
        'document' => UploadedFile::fake()->create('dokumen.pdf', 100, 'application/pdf'),
        'year' => 2026,
        'opd' => 'Dinas Pendidikan', // Should be overridden by controller to User's OPD
    ];

    $response = $this->post(route('admin.dip.store'), $data);
    $response->assertRedirect(route('admin.dip.index'));

    $dip = PublicInformationList::where('info_summary', 'Ringkasan info opd user')->first();
    expect($dip)->not->toBeNull();
    expect($dip->opd)->toBe('Dinas Kesehatan'); // Assert it got forced to user's OPD
});

test('OPD users cannot edit or update another OPD DIP', function () {
    $opd1 = \App\Models\Opd::create(['name' => 'Dinas Kesehatan']);
    $opd2 = \App\Models\Opd::create(['name' => 'Dinas Pendidikan']);

    $opdUser = User::factory()->opd()->create(['opd' => 'Dinas Kesehatan', 'opd_id' => $opd1->id]);
    $otherOpdUser = User::factory()->opd()->create(['opd' => 'Dinas Pendidikan', 'opd_id' => $opd2->id]);
    $otherDIP = PublicInformationList::factory()->create(['user_id' => $otherOpdUser->id, 'opd' => 'Dinas Pendidikan']);

    $this->actingAs($opdUser);

    // Edit view check
    $response = $this->get(route('admin.dip.edit', $otherDIP->id));
    $response->assertForbidden();

    // Update check
    $response = $this->post(route('admin.dip.update', $otherDIP->id), [
        '_method' => 'PUT',
        'info_summary' => 'Updated summary text',
        'info_type' => 'Informasi Berkala',
        'managing_officer' => $otherDIP->managing_officer,
        'responsible_person' => $otherDIP->responsible_person,
        'creation_place_time' => $otherDIP->creation_place_time,
        'available_format' => $otherDIP->available_format,
        'retention_period' => $otherDIP->retention_period,
        'year' => $otherDIP->year,
    ]);
    $response->assertForbidden();
});

test('OPD users cannot delete another OPD DIP', function () {
    $opd1 = \App\Models\Opd::create(['name' => 'Dinas Kesehatan']);
    $opd2 = \App\Models\Opd::create(['name' => 'Dinas Pendidikan']);

    $opdUser = User::factory()->opd()->create(['opd' => 'Dinas Kesehatan', 'opd_id' => $opd1->id]);
    $otherOpdUser = User::factory()->opd()->create(['opd' => 'Dinas Pendidikan', 'opd_id' => $opd2->id]);
    $otherDIP = PublicInformationList::factory()->create(['user_id' => $otherOpdUser->id, 'opd' => 'Dinas Pendidikan']);

    $this->actingAs($opdUser);

    $response = $this->delete(route('admin.dip.destroy', $otherDIP->id));
    $response->assertForbidden();
});

test('super admins and OPD users can print DIP reports', function () {
    $opd1 = \App\Models\Opd::create(['name' => 'Dinas Kesehatan']);
    $opdUser = User::factory()->opd()->create(['opd' => 'Dinas Kesehatan', 'opd_id' => $opd1->id]);
    PublicInformationList::factory()->create(['user_id' => $opdUser->id, 'opd' => 'Dinas Kesehatan', 'year' => 2026]);

    // OPD User print check
    $this->actingAs($opdUser);
    $response = $this->get(route('admin.dip.laporan.print', ['year' => 2026]));
    $response->assertOk();
    $response->assertHeader('Content-Type', 'application/pdf');

    // Super Admin print check
    $superAdmin = User::factory()->superAdmin()->create(['opd' => 'PPID Utama']);
    $this->actingAs($superAdmin);
    $response = $this->get(route('admin.dip.laporan.print', ['year' => 2026, 'opd' => 'Dinas Kesehatan']));
    $response->assertOk();
    $response->assertHeader('Content-Type', 'application/pdf');
});
