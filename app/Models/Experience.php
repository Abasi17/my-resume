<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Experience extends Model
{
    protected $fillable = ['title', 'company', 'start_year', 'end_year', 'description', 'color', 'sort_order'];

    protected function casts(): array
    {
        return ['color' => 'integer', 'sort_order' => 'integer'];
    }
}
