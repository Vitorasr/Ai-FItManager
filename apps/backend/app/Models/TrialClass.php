<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class TrialClass extends Model
{
    protected $fillable = ['academy_id', 'lead_id', 'student_id', 'scheduled_at', 'status', 'notes'];

    protected function casts(): array
    {
        return ['scheduled_at' => 'datetime'];
    }
}

