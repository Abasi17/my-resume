<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Certification extends Model
{
    protected $fillable = ['title', 'issuer', 'issued_at', 'expires_at', 'credential_url', 'sort_order'];

    protected function casts(): array
    {
        return ['issued_at' => 'date', 'expires_at' => 'date', 'sort_order' => 'integer'];
    }
}
