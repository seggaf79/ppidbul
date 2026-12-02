<?php

use App\Models\Opd;
use App\Models\User;
use App\Models\PublicInformationList;
use App\Enums\UserRole;

test('guests are redirected to login when accessing OPD index', function () {
    $response = $this->get(route('admin.opds.index'));
    $response->assertRedirect(route('login'));
});

test('regular admins and OPD users are forbidden from accessing OPD CRUD endpoints', function () {
    $admin = User::factory()->admin()->create();
    $opdUser = User::factory()->opd()->create();

    // Regular admin
    $this->actingAs($admin);
    $this->get(route('admin.opds.index'))->assertForbidden();

    // OPD User
    $this->actingAs($opdUser);
    $this->get(route('admin.opds.index'))->assertForbidden();
});

test('super admin can access OPD index and manage OPDs', function () {
    $superAdmin = User::factory()->superAdmin()->create();
    $this->actingAs($superAdmin);

    $opd = Opd::create([
        'name' => 'Dinas Perhubungan',
        'singkatan' => 'Dishub'
    ]);

    // Index
    $response = $this->get(route('admin.opds.index'));
    $response->assertOk();
    $response->assertSee('Dinas Perhubungan');
    $response->assertSee('Dishub');

    // Create
    $this->get(route('admin.opds.create'))->assertOk();

    // Store
    $response = $this->post(route('admin.opds.store'), [
        'name' => 'Dinas Pertanian',
        'singkatan' => 'Distan'
    ]);
    $response->assertRedirect(route('admin.opds.index'));
    $this->assertDatabaseHas('opds', ['name' => 'Dinas Pertanian']);

    // Edit
    $this->get(route('admin.opds.edit', $opd->id))->assertOk();

    // Update
    $response = $this->put(route('admin.opds.update', $opd->id), [
        'name' => 'Dinas Perhubungan Baru',
        'singkatan' => 'Dishub Baru'
    ]);
    $response->assertRedirect(route('admin.opds.index'));
    $this->assertDatabaseHas('opds', ['name' => 'Dinas Perhubungan Baru']);

    // Destroy
    $response = $this->delete(route('admin.opds.destroy', $opd->id));
    $response->assertRedirect(route('admin.opds.index'));
    $this->assertDatabaseMissing('opds', ['id' => $opd->id]);
});

test('adding an OPD role user requires a valid opd_id and saves synchronized values', function () {
    $superAdmin = User::factory()->superAdmin()->create();
    $this->actingAs($superAdmin);

    $opd = Opd::create([
        'name' => 'Dinas Pariwisata',
        'singkatan' => 'Dispar'
    ]);

    // Validation check: opd_id required for OPD role
    $response = $this->post(route('admin.users.store'), [
        'name' => 'OPD Officer',
        'email' => 'opd.officer@example.com',
        'password' => 'password123',
        'role' => 'opd',
        'opd_id' => '',
    ]);
    $response->assertSessionHasErrors('opd_id');

    // Successful creation
    $response = $this->post(route('admin.users.store'), [
        'name' => 'OPD Officer',
        'email' => 'opd.officer@example.com',
        'password' => 'password123',
        'role' => 'opd',
        'opd_id' => $opd->id,
    ]);
    $response->assertRedirect(route('admin.users.index'));

    $user = User::where('email', 'opd.officer@example.com')->first();
    expect($user->opd_id)->toBe($opd->id);
    expect($user->opd)->toBe('Dinas Pariwisata');
});

test('adding a super admin or admin user ignores opd_id and default-binds to PPID Utama', function () {
    $superAdmin = User::factory()->superAdmin()->create();
    $this->actingAs($superAdmin);

    $opd = Opd::create([
        'name' => 'Dinas Pariwisata',
        'singkatan' => 'Dispar'
    ]);

    $response = $this->post(route('admin.users.store'), [
        'name' => 'New Admin',
        'email' => 'new.admin@example.com',
        'password' => 'password123',
        'role' => 'admin',
        'opd_id' => $opd->id, // Should be ignored
    ]);
    $response->assertRedirect(route('admin.users.index'));

    $user = User::where('email', 'new.admin@example.com')->first();
    expect($user->opd_id)->toBeNull();
    expect($user->opd)->toBe('PPID Utama');
});

test('updating an OPD name synchronizes users.opd text column', function () {
    $superAdmin = User::factory()->superAdmin()->create();
    $this->actingAs($superAdmin);

    $opd = Opd::create([
        'name' => 'Dinas Pariwisata',
        'singkatan' => 'Dispar'
    ]);

    $user = User::factory()->opd()->create([
        'opd_id' => $opd->id,
        'opd' => 'Dinas Pariwisata',
    ]);

    // Update OPD name
    $this->put(route('admin.opds.update', $opd->id), [
        'name' => 'Dinas Kebudayaan dan Pariwisata',
        'singkatan' => 'Disbudpar'
    ]);

    $user->refresh();
    expect($user->opd)->toBe('Dinas Kebudayaan dan Pariwisata');
});

test('OPD users can see and modify same OPD DIPs but not other OPD DIPs', function () {
    $opd1 = Opd::create(['name' => 'Dinas Kesehatan']);
    $opd2 = Opd::create(['name' => 'Dinas Pendidikan']);

    $user1_a = User::factory()->opd()->create(['opd_id' => $opd1->id, 'opd' => $opd1->name]);
    $user1_b = User::factory()->opd()->create(['opd_id' => $opd1->id, 'opd' => $opd1->name]);
    $user2 = User::factory()->opd()->create(['opd_id' => $opd2->id, 'opd' => $opd2->name]);

    $dip1 = PublicInformationList::factory()->create([
        'user_id' => $user1_a->id,
        'opd' => $opd1->name,
        'info_summary' => 'DIP Dinas Kesehatan'
    ]);

    $dip2 = PublicInformationList::factory()->create([
        'user_id' => $user2->id,
        'opd' => $opd2->name,
        'info_summary' => 'DIP Dinas Pendidikan'
    ]);

    // User 1b (same OPD as 1a) checks access
    $this->actingAs($user1_b);

    // Index see same OPD
    $response = $this->get(route('admin.dip.index'));
    $response->assertSee('DIP Dinas Kesehatan');
    $response->assertDontSee('DIP Dinas Pendidikan');

    // Edit same OPD ok, edit other OPD forbidden
    $this->get(route('admin.dip.edit', $dip1->id))->assertOk();
    $this->get(route('admin.dip.edit', $dip2->id))->assertForbidden();
});

test('regular admin users cannot access DIP admin endpoints', function () {
    $admin = User::factory()->admin()->create();
    $this->actingAs($admin);

    $this->get(route('admin.dip.index'))->assertForbidden();
});
