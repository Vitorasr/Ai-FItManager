<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class AiInteraction extends Model
{
    protected $fillable = [
        'academy_id',
        'lead_id',
        'student_id',
        'type',
        'provider',
        'model',
        'input_summary',
        'output_json',
        'status',
        'latency_ms',
        'created_by',
    ];

    protected function casts(): array
    {
        return ['output_json' => 'array'];
    }
}

