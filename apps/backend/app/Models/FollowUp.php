<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class FollowUp extends Model
{
    protected $fillable = ['academy_id', 'lead_id', 'student_id', 'type', 'status', 'scheduled_at', 'completed_at', 'notes'];

    protected function casts(): array
    {
        return ['scheduled_at' => 'datetime', 'completed_at' => 'datetime'];
    }
}

