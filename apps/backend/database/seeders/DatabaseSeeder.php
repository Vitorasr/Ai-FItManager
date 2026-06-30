<?php

namespace Database\Seeders;

use App\Models\Academy;
use App\Models\Lead;
use App\Models\Plan;
use App\Models\Student;
use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        $academy = Academy::query()->firstOrCreate(
            ['slug' => 'academia-matriz'],
            [
                'name' => 'Academia Matriz',
                'phone' => '(11) 99999-9999',
                'email' => 'contato@academiamatriz.test',
                'instagram' => '@academiamatriz',
                'address' => 'Endereco de exemplo',
            ],
        );

        User::factory()->create([
            'name' => 'Test User',
            'email' => 'test@example.com',
        ]);

        Plan::query()->firstOrCreate(
            ['academy_id' => $academy->id, 'name' => 'Mensal'],
            ['price' => 250, 'billing_cycle' => 'MONTHLY', 'is_active' => true],
        );

        Lead::factory()->create(['academy_id' => $academy->id]);
        Student::factory()->create(['academy_id' => $academy->id]);
    }
}
