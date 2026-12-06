<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Profile;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\View\View;

class ProfileController extends Controller
{
    public function edit(): View
    {
        return view('admin.profile', ['profile' => Profile::query()->firstOrCreate(['id' => 1])]);
    }

    public function update(Request $request): RedirectResponse
    {
        $profile = Profile::query()->firstOrCreate(['id' => 1]);
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'role' => ['nullable', 'string', 'max:255'],
            'location' => ['nullable', 'string', 'max:255'],
            'tagline' => ['nullable', 'string', 'max:255'],
            'bio' => ['nullable', 'string', 'max:10000'],
            'email' => ['nullable', 'email', 'max:255'],
            'phone' => ['nullable', 'string', 'max:80'],
            'address' => ['nullable', 'string', 'max:255'],
            'hire_text' => ['nullable', 'string', 'max:255'],
            'linkedin' => ['nullable', 'url', 'max:255'],
            'github' => ['nullable', 'url', 'max:255'],
            'twitter' => ['nullable', 'url', 'max:255'],
            'facebook' => ['nullable', 'url', 'max:255'],
            'instagram' => ['nullable', 'url', 'max:255'],
            'photo_file' => ['nullable', 'image', 'max:8192'],
            'cv_file' => ['nullable', 'mimes:pdf', 'max:8192'],
        ]);
        unset($validated['photo_file'], $validated['cv_file']);

        if ($request->hasFile('photo_file')) {
            $validated['photo'] = 'storage/'.$request->file('photo_file')->store('images/uploads', 'public');
        }
        if ($request->hasFile('cv_file')) {
            $validated['cv_url'] = 'storage/'.$request->file('cv_file')->store('files', 'public');
        }

        $profile->update($validated);

        return back()->with('status', 'Profile updated.');
    }
}
