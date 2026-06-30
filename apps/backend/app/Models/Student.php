<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Student extends Model
{
    use HasFactory;

    protected $fillable = [
        'academy_id',
        'lead_id',
        'name',
        'phone',
        'email',
        'birth_date',
        'status',
        'started_at',
        'cancelled_at',
        'notes',
    ];

    protected function casts(): array
    {
        return ['birth_date' => 'date', 'started_at' => 'date', 'cancelled_at' => 'date'];
    }
}

