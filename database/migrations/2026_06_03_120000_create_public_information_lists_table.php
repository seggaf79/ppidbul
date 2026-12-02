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
        Schema::create('public_information_lists', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->nullable()->constrained('users')->nullOnDelete();
            $table->string('opd');
            $table->text('info_summary');
            $table->string('info_type'); // Informasi Berkala, Informasi Setiap Saat, Informasi Serta Merta
            $table->string('managing_officer');
            $table->string('responsible_person');
            $table->string('creation_place_time');
            $table->string('available_format'); // Cetak, Rekam, Online
            $table->string('retention_period');
            $table->string('document_path')->nullable();
            $table->integer('year');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('public_information_lists');
    }
};
