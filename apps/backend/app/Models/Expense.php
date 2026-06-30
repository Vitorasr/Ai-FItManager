<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Expense extends Model
{
    protected $fillable = ['academy_id', 'description', 'category', 'amount', 'competence_date', 'paid_at'];

    protected function casts(): array
    {
        return ['amount' => 'decimal:2', 'competence_date' => 'date', 'paid_at' => 'datetime'];
    }
}

