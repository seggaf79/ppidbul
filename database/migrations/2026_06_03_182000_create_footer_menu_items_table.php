<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('footer_menu_items', function (Blueprint $table) {
            $table->id();
            $table->string('title');
            $table->string('type'); // page, module, url
            $table->foreignId('page_id')->nullable()->constrained('pages')->nullOnDelete();
            $table->string('module_route')->nullable();
            $table->string('url')->nullable();
            $table->integer('sort_order')->default(0);
            $table->boolean('is_active')->default(true);
            $table->timestamps();
        });

        // Seed initial default footer menus so they are not empty
        \Illuminate\Support\Facades\DB::table('footer_menu_items')->insert([
            [
                'title' => 'Tanya Jawab (FAQ)',
                'type' => 'module',
                'module_route' => 'faq.index',
                'url' => null,
                'sort_order' => 1,
                'is_active' => true,
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'title' => 'Berita & Pengumuman',
                'type' => 'module',
                'module_route' => 'berita.index',
                'url' => null,
                'sort_order' => 2,
                'is_active' => true,
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'title' => 'Form Permohonan Informasi',
                'type' => 'module',
                'module_route' => 'permohonan.create',
                'url' => null,
                'sort_order' => 3,
                'is_active' => true,
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'title' => 'Ajukan Keberatan',
                'type' => 'module',
                'module_route' => 'keberatan.create',
                'url' => null,
                'sort_order' => 4,
                'is_active' => true,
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
        Schema::dropIfExists('footer_menu_items');
    }
};
