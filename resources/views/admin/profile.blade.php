@extends('layouts.admin')

@section('title', 'Profile')
@section('heading', 'Profile')

@section('content')
    <form class="admin-panel admin-form" method="post" action="{{ route('admin.profile.update') }}" enctype="multipart/form-data">
        @csrf
        @method('put')
        <div class="admin-panel-heading"><div><h2>Personal details</h2><p>These details appear in the portfolio hero, about, and contact areas.</p></div></div>
        <div class="admin-form-grid">
            @foreach ([
                'name' => 'Full name',
                'role' => 'Professional title',
                'location' => 'Location',
                'tagline' => 'Introduction',
                'email' => 'Email',
                'phone' => 'Phone',
                'address' => 'Address',
                'hire_text' => 'About highlight',
                'linkedin' => 'LinkedIn URL',
                'github' => 'GitHub URL',
                'twitter' => 'Twitter / X URL',
                'facebook' => 'Facebook URL',
                'instagram' => 'Instagram URL',
            ] as $field => $label)
                <div class="{{ in_array($field, ['tagline', 'address'], true) ? 'is-wide' : '' }}">
                    <label for="{{ $field }}">{{ $label }}</label>
                    <input id="{{ $field }}" name="{{ $field }}" type="{{ $field === 'email' ? 'email' : (in_array($field, ['linkedin', 'github', 'twitter', 'facebook', 'instagram'], true) ? 'url' : 'text') }}" value="{{ old($field, $profile->$field) }}">
                    @error($field) <span class="admin-error">{{ $message }}</span> @enderror
                </div>
            @endforeach
            <div class="is-wide"><label for="bio">About me</label><textarea id="bio" name="bio" rows="7">{{ old('bio', $profile->bio) }}</textarea>@error('bio') <span class="admin-error">{{ $message }}</span> @enderror</div>
            <div><label for="photo_file">Profile photo</label><input id="photo_file" name="photo_file" type="file" accept="image/*">@if ($profile->photo)<small>Current: {{ $profile->photo }}</small>@endif @error('photo_file') <span class="admin-error">{{ $message }}</span> @enderror</div>
            <div><label for="cv_file">CV (PDF)</label><input id="cv_file" name="cv_file" type="file" accept="application/pdf">@if ($profile->cv_url)<small>Current: {{ $profile->cv_url }}</small>@endif @error('cv_file') <span class="admin-error">{{ $message }}</span> @enderror</div>
        </div>
        <div class="admin-form-actions"><button class="admin-button" type="submit">Save profile</button></div>
    </form>
@endsection
