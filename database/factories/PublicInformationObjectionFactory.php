<?php

namespace Database\Factories;

use App\Models\PublicInformationObjection;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<PublicInformationObjection>
 */
class PublicInformationObjectionFactory extends Factory
{
    protected $model = PublicInformationObjection::class;

    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'request_reg_number' => 'REG-'.fake()->numerify('########'),
            'info_purpose' => fake()->sentence(),
            'name' => fake()->name(),
            'address' => fake()->address(),
            'phone' => fake()->phoneNumber(),
            'email' => fake()->safeEmail(),
            'occupation' => fake()->jobTitle(),
            'reasons' => [fake()->randomElement(['a', 'b', 'c', 'd', 'e', 'f', 'g'])],
            'case_position' => fake()->paragraph(),
            'status' => 'Diterima',
            'rejection_reason' => null,
            'accepted_by_id' => null,
        ];
    }
}
