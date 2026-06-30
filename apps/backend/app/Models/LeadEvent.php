<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class LeadEvent extends Model
{
    protected $fillable = ['academy_id', 'lead_id', 'type', 'description', 'metadata'];

    protected function casts(): array
    {
        return ['metadata' => 'array'];
    }
}

