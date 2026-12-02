<?php

namespace Database\Factories;

use App\Models\PublicInformationList;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<PublicInformationList>
 */
class PublicInformationListFactory extends Factory
{
    protected $model = PublicInformationList::class;

    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'user_id' => User::factory(),
            'opd' => 'Dinas Kesehatan',
            'info_summary' => fake()->paragraph(),
            'info_type' => 'Informasi Berkala',
            'managing_officer' => 'Dinas Kesehatan',
            'responsible_person' => fake()->name(),
            'creation_place_time' => 'Tanjung Selor, ' . fake()->date('Y-m-d'),
            'available_format' => 'Cetak',
            'retention_period' => '5 Tahun',
            'document_path' => null,
            'year' => (int) date('Y'),
        ];
    }
}
