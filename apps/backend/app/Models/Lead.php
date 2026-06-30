<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Lead extends Model
{
    use HasFactory;

    protected $fillable = [
        'academy_id',
        'name',
        'age',
        'phone',
        'source',
        'status',
        'main_goal',
        'interest_reason',
        'previous_experience',
        'physical_limitation',
        'availability',
        'expectation',
        'questions',
        'notes',
    ];
}

