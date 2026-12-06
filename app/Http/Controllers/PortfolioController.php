<?php

namespace App\Http\Controllers;

use App\Models\BlogPost;
use App\Models\Certification;
use App\Models\Counter;
use App\Models\Education;
use App\Models\Experience;
use App\Models\Profile;
use App\Models\Project;
use App\Models\Service;
use App\Models\Skill;
use Illuminate\Contracts\View\View;

class PortfolioController extends Controller
{
    public function index(): View
    {
        return view('pages.home', [
            'profile' => Profile::query()->first() ?? new Profile,
            'services' => Service::query()->orderBy('sort_order')->orderBy('id')->get(),
            'counters' => Counter::query()->orderBy('sort_order')->orderBy('id')->get(),
            'skills' => Skill::query()->orderBy('sort_order')->orderBy('id')->get(),
            'education' => Education::query()->orderBy('sort_order')->orderBy('id')->get(),
            'experience' => Experience::query()->orderBy('sort_order')->orderBy('id')->get(),
            'certifications' => Certification::query()->orderBy('sort_order')->orderBy('id')->get(),
            'projects' => Project::query()->orderBy('sort_order')->orderBy('id')->get(),
            'posts' => BlogPost::query()->orderBy('sort_order')->orderBy('id')->get(),
        ]);
    }
}
