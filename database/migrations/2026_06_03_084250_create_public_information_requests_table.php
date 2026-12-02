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
        Schema::create('public_information_requests', function (Blueprint $table) {
            $table->id();
            $table->string('reg_number')->unique();
            $table->string('name');
            $table->text('address');
            $table->string('phone');
            $table->string('email');
            $table->string('occupation');
            $table->text('info_details');
            $table->text('info_purpose');
            $table->string('obtain_method'); // Melihat/Membaca/Mendengarkan/Mencatat OR Mendapatkan Salinan Informasi (Hard Copy/Soft Copy)
            $table->string('copy_format')->nullable(); // Mengambil Langsung, Kurir, Pos, E-mail
            $table->string('identity_proof_path'); // jpg, png, pdf
            $table->string('signature_path')->nullable(); // signature image path
            $table->foreignId('accepted_by_id')->nullable()->constrained('users')->nullOnDelete();
            $table->string('status')->default('Diterima'); // Diterima, Diproses, Ditolak, Selesai
            $table->text('rejection_reason')->nullable(); // Optional rejection reason
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('public_information_requests');
    }
};
