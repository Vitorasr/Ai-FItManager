<?php

namespace Database\Factories;

use App\Models\Academy;
use Illuminate\Database\Eloquent\Factories\Factory;

class PlanFactory extends Factory
{
    public function definition(): array
    {
        return [
            'academy_id' => Academy::factory(),
            'name' => 'Mensal',
            'price' => 250,
            'billing_cycle' => 'MONTHLY',
            'is_active' => true,
        ];
    }
}

