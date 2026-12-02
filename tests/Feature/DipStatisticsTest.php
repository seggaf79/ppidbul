<?php

use App\Models\PublicInformationList;
use App\Models\User;
use Inertia\Testing\AssertableInertia as Assert;

test('guests are redirected to login when accessing admin dip statistics', function () {
    $response = $this->get(route('admin.dip-statistics.index'));
    $response->assertRedirect(route('login'));
});

test('regular admins are forbidden from accessing admin dip statistics', function () {
    $user = User::factory()->admin()->create();
    $this->actingAs($user);

    $response = $this->get(route('admin.dip-statistics.index'));
    $response->assertForbidden();
});

test('OPD users are forbidden from accessing admin dip statistics', function () {
    $user = User::factory()->opd()->create(['opd' => 'Dinas Kesehatan']);
    $this->actingAs($user);

    $response = $this->get(route('admin.dip-statistics.index'));
    $response->assertForbidden();
});

test('super admins can access dip statistics index and see list', function () {
    $superAdmin = User::factory()->superAdmin()->create();
    $this->actingAs($superAdmin);

    // Create seed data
    PublicInformationList::query()->delete();

    PublicInformationList::create([
        'opd' => 'Dinas Pendidikan',
        'info_summary' => 'DIP 1',
        'info_type' => 'Informasi Berkala',
        'managing_officer' => 'Officer A',
        'responsible_person' => 'Person A',
        'creation_place_time' => 'Tanjung Selor 2026',
        'available_format' => 'Cetak',
        'retention_period' => '5 Tahun',
        'year' => 2026,
    ]);

    PublicInformationList::create([
        'opd' => 'Dinas Kesehatan',
        'info_summary' => 'DIP 2',
        'info_type' => 'Informasi Setiap Saat',
        'managing_officer' => 'Officer B',
        'responsible_person' => 'Person B',
        'creation_place_time' => 'Tanjung Selor 2026',
        'available_format' => 'Online',
        'retention_period' => '10 Tahun',
        'year' => 2026,
    ]);

    PublicInformationList::create([
        'opd' => 'Dinas Pendidikan',
        'info_summary' => 'DIP 3',
        'info_type' => 'Informasi Serta Merta',
        'managing_officer' => 'Officer C',
        'responsible_person' => 'Person C',
        'creation_place_time' => 'Tanjung Selor 2025',
        'available_format' => 'Online',
        'retention_period' => '5 Tahun',
        'year' => 2025,
    ]);

    $response = $this->get(route('admin.dip-statistics.index'));
    $response->assertOk();

    // Verify all 3 counts are shown unfiltered initially
    $response->assertInertia(fn (Assert $page) => $page
        ->where('totalDip', 3)
        ->where('berkalaCount', 1)
        ->where('sertaMertaCount', 1)
        ->where('setiapSaatCount', 1)
    );

    // Verify filtering by OPD (Dinas Pendidikan)
    $response = $this->get(route('admin.dip-statistics.index', ['opd' => 'Dinas Pendidikan']));
    $response->assertOk();
    $response->assertInertia(fn (Assert $page) => $page
        ->where('totalDip', 2)
        ->where('berkalaCount', 1)
        ->where('sertaMertaCount', 1)
        ->where('setiapSaatCount', 0)
    );

    // Verify filtering by Year (2026)
    $response = $this->get(route('admin.dip-statistics.index', ['year' => 2026]));
    $response->assertOk();
    $response->assertInertia(fn (Assert $page) => $page
        ->where('totalDip', 2)
        ->where('berkalaCount', 1)
        ->where('sertaMertaCount', 0)
        ->where('setiapSaatCount', 1)
    );

    // Verify the bottom table (unaffected by filters, returns current year 2026 stats)
    $response = $this->get(route('admin.dip-statistics.index', ['opd' => 'Dinas Pendidikan', 'year' => 2025]));
    $response->assertOk();
    // Bottom table should show 2026 stats (Dinas Pendidikan total 1, Dinas Kesehatan total 1)
    $response->assertInertia(fn (Assert $page) => $page
        ->where('opdStats.total', 2)
        ->where('opdStats.data.0.opd', 'Dinas Pendidikan')
        ->where('opdStats.data.0.total_dip', 1)
    );
});
