<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class LeadAnswer extends Model
{
    protected $fillable = ['lead_id', 'question', 'answer'];
}

