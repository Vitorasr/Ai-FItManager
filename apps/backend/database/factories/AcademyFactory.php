<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

class AcademyFactory extends Factory
{
    public function definition(): array
    {
        $name = fake()->company().' Jiu-Jitsu';

        return [
            'name' => $name,
            'slug' => Str::slug($name).'-'.fake()->unique()->numberBetween(100, 999),
            'phone' => fake()->phoneNumber(),
            'email' => fake()->safeEmail(),
            'instagram' => '@'.fake()->userName(),
            'address' => fake()->address(),
        ];
    }
}

