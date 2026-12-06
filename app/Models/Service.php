<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Service extends Model
{
    protected $fillable = ['title', 'description', 'icon', 'color', 'sort_order'];

    protected function casts(): array
    {
        return ['color' => 'integer', 'sort_order' => 'integer'];
    }
}
