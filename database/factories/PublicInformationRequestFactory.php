<?php

namespace Database\Factories;

use App\Models\PublicInformationRequest;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<PublicInformationRequest>
 */
class PublicInformationRequestFactory extends Factory
{
    protected $model = PublicInformationRequest::class;

    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'name' => fake()->name(),
            'address' => fake()->address(),
            'phone' => fake()->phoneNumber(),
            'email' => fake()->safeEmail(),
            'occupation' => fake()->jobTitle(),
            'info_details' => fake()->sentence(10),
            'info_purpose' => fake()->sentence(5),
            'obtain_method' => 'Melihat/Membaca/Mendengarkan/Mencatat',
            'copy_format' => null,
            'identity_proof_path' => 'identity_proofs/dummy.png',
            'signature_path' => 'signatures/dummy.png',
            'status' => 'Diterima',
            'rejection_reason' => null,
            'accepted_by_id' => null,
        ];
    }
}
