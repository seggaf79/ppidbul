<?php

use App\Models\PublicInformationList;
use App\Models\User;
use Inertia\Testing\AssertableInertia as Assert;

test('guests can access the public dip index page', function () {
    $response = $this->get(route('dip.public.index'));
    $response->assertOk();
    $response->assertInertia(fn (Assert $page) => $page
        ->component('dip/public-index')
        ->has('items')
        ->has('filters')
        ->has('opdList')
        ->has('yearList')
    );
});

test('guests can access public dip berkala category page', function () {
    $response = $this->get(route('dip.public.berkala'));
    $response->assertOk();
    $response->assertInertia(fn (Assert $page) => $page
        ->component('dip/public-berkala')
        ->where('category', 'Informasi Berkala')
    );
});

test('guests can access public dip serta merta category page', function () {
    $response = $this->get(route('dip.public.serta-merta'));
    $response->assertOk();
    $response->assertInertia(fn (Assert $page) => $page
        ->component('dip/public-serta-merta')
        ->where('category', 'Informasi Serta Merta')
    );
});

test('guests can access public dip setiap saat category page', function () {
    $response = $this->get(route('dip.public.setiap-saat'));
    $response->assertOk();
    $response->assertInertia(fn (Assert $page) => $page
        ->component('dip/public-setiap-saat')
        ->where('category', 'Informasi Setiap Saat')
    );
});

test('public dip filters work correctly', function () {
    // Clear out seeders to have a controlled test environment
    PublicInformationList::query()->delete();

    $user = User::factory()->superAdmin()->create();

    // Create custom test records
    PublicInformationList::create([
        'info_summary' => 'Laporan Keuangan 2024',
        'info_type' => 'Informasi Berkala',
        'managing_officer' => 'Dinas Kesehatan',
        'responsible_person' => 'Kadis Kesehatan',
        'creation_place_time' => 'Tanjung Selor, 2024',
        'available_format' => 'Online',
        'retention_period' => '5 Tahun',
        'year' => 2024,
        'opd' => 'Dinas Kesehatan',
        'user_id' => $user->id,
    ]);

    PublicInformationList::create([
        'info_summary' => 'Prosedur Evakuasi Kebakaran',
        'info_type' => 'Informasi Serta Merta',
        'managing_officer' => 'BPBD',
        'responsible_person' => 'Kepala BPBD',
        'creation_place_time' => 'Tanjung Selor, 2025',
        'available_format' => 'Cetak',
        'retention_period' => '10 Tahun',
        'year' => 2025,
        'opd' => 'BPBD',
        'user_id' => $user->id,
    ]);

    // Test filter search
    $response = $this->get(route('dip.public.index', ['search' => 'Keuangan']));
    $response->assertOk();
    $response->assertInertia(fn (Assert $page) => $page
        ->has('items.data', 1)
        ->where('items.data.0.info_summary', 'Laporan Keuangan 2024')
    );

    // Test filter category / type
    $response = $this->get(route('dip.public.index', ['info_type' => 'Informasi Serta Merta']));
    $response->assertOk();
    $response->assertInertia(fn (Assert $page) => $page
        ->has('items.data', 1)
        ->where('items.data.0.info_summary', 'Prosedur Evakuasi Kebakaran')
    );

    // Test filter opd
    $response = $this->get(route('dip.public.index', ['opd' => 'Dinas Kesehatan']));
    $response->assertOk();
    $response->assertInertia(fn (Assert $page) => $page
        ->has('items.data', 1)
        ->where('items.data.0.opd', 'Dinas Kesehatan')
    );

    // Test filter year
    $response = $this->get(route('dip.public.index', ['year' => 2025]));
    $response->assertOk();
    $response->assertInertia(fn (Assert $page) => $page
        ->has('items.data', 1)
        ->where('items.data.0.year', 2025)
    );
});
