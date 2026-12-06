<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Skill extends Model
{
    protected $fillable = ['name', 'icon', 'level', 'color', 'sort_order'];

    protected function casts(): array
    {
        return ['level' => 'integer', 'color' => 'integer', 'sort_order' => 'integer'];
    }
}
