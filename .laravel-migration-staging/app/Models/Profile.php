<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Profile extends Model
{
    protected $fillable = [
        'name', 'role', 'location', 'tagline', 'bio', 'email', 'phone', 'address',
        'photo', 'cv_url', 'hire_text', 'linkedin', 'github', 'twitter', 'facebook', 'instagram',
    ];
}
