<!doctype html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>@yield('title', 'Dashboard') | Portfolio Admin</title>
    @vite(['resources/css/app.css', 'resources/js/app.js'])
</head>
<body class="admin-page">
    <div class="admin-shell">
        <aside class="admin-sidebar">
            <a class="admin-brand" href="{{ route('admin.dashboard') }}"><span class="brand-mark">P</span><span><strong>Portfolio</strong><small>Content manager</small></span></a>
            <nav aria-label="Admin navigation">
                <a class="admin-nav-link" href="{{ route('admin.dashboard') }}">Overview</a>
                <a class="admin-nav-link" href="{{ route('admin.profile.edit') }}">Profile</a>
                @foreach ([
                    'projects' => 'Projects',
                    'skills' => 'Skills',
                    'experience' => 'Experience',
                    'education' => 'Education',
                    'certifications' => 'Certifications',
                    'services' => 'Services',
                    'counters' => 'Counters',
                    'blog' => 'Blog',
                ] as $key => $label)
                    <a class="admin-nav-link" href="{{ route('admin.content.index', $key) }}">{{ $label }}</a>
                @endforeach
                <a class="admin-nav-link" href="{{ route('admin.messages.index') }}">Messages</a>
            </nav>
            <div class="admin-sidebar-footer">
                <a href="{{ route('home') }}" target="_blank" rel="noopener">View website <span aria-hidden="true">&nearr;</span></a>
                <form method="post" action="{{ route('admin.logout') }}">@csrf<button type="submit">Sign out</button></form>
            </div>
        </aside>
        <main class="admin-main">
            <header class="admin-topbar"><div><p>Portfolio administration</p><h1>@yield('heading', 'Overview')</h1></div><span class="admin-user">{{ auth()->user()->name }}</span></header>
            @if (session('status')) <div class="admin-alert" role="status">{{ session('status') }}</div> @endif
            @yield('content')
        </main>
    </div>
</body>
</html>
