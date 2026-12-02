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
        Schema::create('public_information_objections', function (Blueprint $table) {
            $table->id();
            $table->string('reg_number')->unique();
            $table->string('request_reg_number');
            $table->text('info_purpose');

            // Identitas Pemohon
            $table->string('name');
            $table->text('address');
            $table->string('occupation');
            $table->string('email');
            $table->string('phone');

            // Identitas Kuasa Pemohon (Optional)
            $table->string('proxy_name')->nullable();
            $table->text('proxy_address')->nullable();
            $table->string('proxy_phone')->nullable();
            $table->string('proxy_letter_path')->nullable(); // Surat Kuasa

            // Alasan & Kasus Posisi
            $table->json('reasons'); // Array of reasons (a, b, c, d, e, f, g)
            $table->text('case_position');

            // Tanda Tangan & Status
            $table->string('signature_path')->nullable();
            $table->string('status')->default('Diterima'); // Diterima, Diproses, Ditolak, Selesai
            $table->text('rejection_reason')->nullable();

            // Penerima/Petugas
            $table->foreignId('accepted_by_id')->nullable()->constrained('users')->nullOnDelete();

            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('public_information_objections');
    }
};
