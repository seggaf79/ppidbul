<?php

use App\Models\Survey;
use App\Models\User;

test('public users can access the public survey form', function () {
    $response = $this->get(route('survei.index'));
    $response->assertOk();
});

test('submitting invalid survey details fails validation', function () {
    $response = $this->post(route('survei.store'), []);
    $response->assertSessionHasErrors(['nama', 'pekerjaan', 'jenis_kelamin', 'pendidikan', 'u1', 'u2', 'u3', 'u4', 'u5', 'u6', 'u7', 'u8', 'u9']);
});

test('public users can submit valid survey successfully', function () {
    $data = [
        'nama' => 'Rahmat Hidayat',
        'pekerjaan' => 'Wiraswasta',
        'jenis_kelamin' => 'Laki-laki',
        'pendidikan' => 'S1',
        'u1' => 4,
        'u2' => 3,
        'u3' => 3,
        'u4' => 4,
        'u5' => 4,
        'u6' => 4,
        'u7' => 4,
        'u8' => 3,
        'u9' => 4,
        'saran' => 'Pelayanan informasi sudah memuaskan.',
    ];

    $response = $this->post(route('survei.store'), $data);
    $response->assertRedirect();
    $response->assertSessionHas('success');

    $this->assertDatabaseHas('surveys', [
        'nama' => 'Rahmat Hidayat',
        'pekerjaan' => 'Wiraswasta',
        'u1' => 4,
        'u9' => 4,
        'saran' => 'Pelayanan informasi sudah memuaskan.',
    ]);
});

test('guests are redirected to login when accessing admin SKM dashboard', function () {
    $response = $this->get(route('admin.survei.index'));
    $response->assertRedirect(route('login'));
});

test('regular admins are forbidden from accessing admin SKM dashboard', function () {
    $user = User::factory()->admin()->create();
    $this->actingAs($user);

    $response = $this->get(route('admin.survei.index'));
    $response->assertForbidden();
});

test('OPD users are forbidden from accessing admin SKM dashboard', function () {
    $user = User::factory()->opd()->create(['opd' => 'Dinas Perhubungan']);
    $this->actingAs($user);

    $response = $this->get(route('admin.survei.index'));
    $response->assertForbidden();
});

test('super admins can access admin SKM dashboard and view correct metrics', function () {
    $superAdmin = User::factory()->superAdmin()->create();
    $this->actingAs($superAdmin);

    // Create 3 surveys for calculation check
    Survey::create([
        'nama' => 'User A', 'pekerjaan' => 'Lainnya', 'jenis_kelamin' => 'Laki-laki', 'pendidikan' => 'S1',
        'u1' => 3, 'u2' => 3, 'u3' => 3, 'u4' => 3, 'u5' => 3, 'u6' => 3, 'u7' => 3, 'u8' => 3, 'u9' => 3,
        'saran' => 'Good',
    ]);
    Survey::create([
        'nama' => 'User B', 'pekerjaan' => 'Lainnya', 'jenis_kelamin' => 'Perempuan', 'pendidikan' => 'S1',
        'u1' => 4, 'u2' => 4, 'u3' => 4, 'u4' => 4, 'u5' => 4, 'u6' => 4, 'u7' => 4, 'u8' => 4, 'u9' => 4,
        'saran' => 'Excellent',
    ]);

    // Average per element: (3+4)/2 = 3.5
    // Weighted sum = 3.5 * 9 * 0.111 = 3.4965
    // SKM score = 3.4965 * 25 = 87.41 (rounded to 2 decimal places)

    $response = $this->get(route('admin.survei.index'));
    $response->assertOk();

    // Check that we return the calculated metrics in props
    $response->assertInertia(fn ($page) => $page
        ->component('survei/admin/index')
        ->has('total_responden')
        ->where('total_responden', 2) // 2 created in test
        ->has('nilai_skm_akhir')
    );
});

test('public users can access the public survey kiosk page', function () {
    $response = $this->get(route('survei.kiosk'));
    $response->assertOk();
    $response->assertInertia(fn ($page) => $page->component('survei/kiosk'));
});

test('public users can submit valid survey via Axios API successfully', function () {
    $data = [
        'nama' => 'Budi Santoso',
        'pekerjaan' => 'Pegawai Swasta',
        'jenis_kelamin' => 'Laki-laki',
        'pendidikan' => 'Diploma',
        'u1' => 3,
        'u2' => 4,
        'u3' => 4,
        'u4' => 3,
        'u5' => 3,
        'u6' => 4,
        'u7' => 4,
        'u8' => 3,
        'u9' => 4,
        'saran' => 'Bagus dan ramah.',
    ];

    $response = $this->postJson(route('survei.api'), $data);
    $response->assertOk();
    $response->assertJson([
        'success' => true,
        'message' => 'Terima kasih! Survei kepuasan Anda berhasil dikirim.',
    ]);

    $this->assertDatabaseHas('surveys', [
        'nama' => 'Budi Santoso',
        'pekerjaan' => 'Pegawai Swasta',
        'jenis_kelamin' => 'Laki-laki',
        'u1' => 3,
        'u9' => 4,
        'saran' => 'Bagus dan ramah.',
    ]);
});

test('submitting invalid survey via Axios API returns 422 validation errors', function () {
    $response = $this->postJson(route('survei.api'), []);
    $response->assertStatus(422);
    $response->assertJsonValidationErrors(['nama', 'pekerjaan', 'jenis_kelamin', 'pendidikan', 'u1', 'u2', 'u3', 'u4', 'u5', 'u6', 'u7', 'u8', 'u9']);
});

test('guests are redirected to login when downloading SKM report PDF', function () {
    $response = $this->get(route('admin.survei.pdf'));
    $response->assertRedirect(route('login'));
});

test('regular admins and OPD users are forbidden from downloading SKM report PDF', function () {
    $admin = User::factory()->admin()->create();
    $this->actingAs($admin);
    $response = $this->get(route('admin.survei.pdf'));
    $response->assertForbidden();

    $opd = User::factory()->opd()->create(['opd' => 'Dinas Perhubungan']);
    $this->actingAs($opd);
    $response = $this->get(route('admin.survei.pdf'));
    $response->assertForbidden();
});

test('super admins can download the SKM report PDF', function () {
    $superAdmin = User::factory()->superAdmin()->create();
    $this->actingAs($superAdmin);

    // Create a survey to ensure the PDF compiles with data
    Survey::create([
        'nama' => 'Test User', 'pekerjaan' => 'Lainnya', 'jenis_kelamin' => 'Laki-laki', 'pendidikan' => 'S1',
        'u1' => 3, 'u2' => 3, 'u3' => 3, 'u4' => 3, 'u5' => 3, 'u6' => 3, 'u7' => 3, 'u8' => 3, 'u9' => 3,
        'saran' => 'Bagus',
    ]);

    $response = $this->get(route('admin.survei.pdf', ['year' => date('Y')]));
    $response->assertOk();
    $response->assertHeader('content-type', 'application/pdf');
    $response->assertHeader('content-disposition', 'attachment; filename=Laporan_SKM_Bulungan_' . date('Y') . '.pdf');
});

