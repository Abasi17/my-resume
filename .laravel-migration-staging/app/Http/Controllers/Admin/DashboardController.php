<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\BlogPost;
use App\Models\Certification;
use App\Models\ContactMessage;
use App\Models\Education;
use App\Models\Experience;
use App\Models\Project;
use App\Models\Skill;
use Illuminate\Contracts\View\View;

class DashboardController extends Controller
{
    public function index(): View
    {
        return view('admin.dashboard', [
            'counts' => [
                'projects' => Project::query()->count(),
                'skills' => Skill::query()->count(),
                'education' => Education::query()->count(),
                'experience' => Experience::query()->count(),
                'certifications' => Certification::query()->count(),
                'messages' => ContactMessage::query()->count(),
                'blog' => BlogPost::query()->count(),
            ],
            'messages' => ContactMessage::query()->latest()->limit(5)->get(),
        ]);
    }
}
