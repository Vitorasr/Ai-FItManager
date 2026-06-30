<?php

namespace Database\Factories;

use App\Models\Academy;
use Illuminate\Database\Eloquent\Factories\Factory;

class StudentFactory extends Factory
{
    public function definition(): array
    {
        return [
            'academy_id' => Academy::factory(),
            'lead_id' => null,
            'name' => fake()->name(),
            'phone' => fake()->phoneNumber(),
            'email' => fake()->safeEmail(),
            'birth_date' => fake()->date(),
            'status' => 'ACTIVE',
            'started_at' => now()->subMonth()->toDateString(),
            'cancelled_at' => null,
            'notes' => null,
        ];
    }
}

