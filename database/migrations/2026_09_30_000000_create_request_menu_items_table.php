<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('request_menu_items', function (Blueprint $table) {
            $table->id();
            $table->string('title');
            $table->string('type'); // page, module, url
            $table->foreignId('page_id')->nullable()->constrained('pages')->nullOnDelete();
            $table->string('module_route')->nullable();
            $table->string('url')->nullable();
            $table->integer('sort_order')->default(0);
            $table->boolean('is_active')->default(true);
            $table->boolean('is_button')->default(false);
            $table->timestamps();
        });

        // Find existing page IDs if they exist
        $tataCaraPermohonanPage = DB::table('pages')->where('slug', 'tata-cara-permohonan-informasi')->first();
        $tataCaraKeberatanPage = DB::table('pages')->where('slug', 'tata-cara-pengajuan-keberatan')->first();

        // Seed 6 default items
        DB::table('request_menu_items')->insert([
            [
                'title' => 'Ajukan Permohonan',
                'type' => 'module',
                'page_id' => null,
                'module_route' => 'permohonan.create',
                'url' => null,
                'sort_order' => 1,
                'is_active' => true,
                'is_button' => true,
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'title' => 'Tata Cara Permohonan Informasi',
                'type' => 'page',
                'page_id' => $tataCaraPermohonanPage ? $tataCaraPermohonanPage->id : null,
                'module_route' => null,
                'url' => null,
                'sort_order' => 2,
                'is_active' => true,
                'is_button' => false,
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'title' => 'Cek Status Permohonan Informasi',
                'type' => 'module',
                'page_id' => null,
                'module_route' => 'permohonan.lacak',
                'url' => null,
                'sort_order' => 3,
                'is_active' => true,
                'is_button' => false,
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'title' => 'Tata Cara Pengajuan Keberatan',
                'type' => 'page',
                'page_id' => $tataCaraKeberatanPage ? $tataCaraKeberatanPage->id : null,
                'module_route' => null,
                'url' => null,
                'sort_order' => 4,
                'is_active' => true,
                'is_button' => false,
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'title' => 'Ajukan Keberatan',
                'type' => 'module',
                'page_id' => null,
                'module_route' => 'keberatan.create',
                'url' => null,
                'sort_order' => 5,
                'is_active' => true,
                'is_button' => false,
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'title' => 'Cek Status Pengajuan Keberatan',
                'type' => 'module',
                'page_id' => null,
                'module_route' => 'keberatan.lacak',
                'url' => null,
                'sort_order' => 6,
                'is_active' => true,
                'is_button' => false,
                'created_at' => now(),
                'updated_at' => now(),
            ],
        ]);
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('request_menu_items');
    }
};
