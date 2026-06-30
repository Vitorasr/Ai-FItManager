<?php

namespace Database\Factories;

use App\Models\Academy;
use Illuminate\Database\Eloquent\Factories\Factory;

class LeadFactory extends Factory
{
    public function definition(): array
    {
        return [
            'academy_id' => Academy::factory(),
            'name' => fake()->name(),
            'age' => fake()->numberBetween(16, 55),
            'phone' => fake()->phoneNumber(),
            'source' => 'INSTAGRAM',
            'status' => 'NEW',
            'main_goal' => 'defesa pessoal',
            'interest_reason' => 'quer comecar jiu-jitsu',
            'previous_experience' => 'nenhuma',
            'physical_limitation' => null,
            'availability' => 'noite',
            'expectation' => 'melhorar condicionamento',
            'questions' => null,
            'notes' => null,
        ];
    }
}

