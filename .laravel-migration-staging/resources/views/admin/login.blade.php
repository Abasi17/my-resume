<!doctype html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Admin sign in</title>
    @vite(['resources/css/app.css', 'resources/js/app.js'])
</head>
<body class="admin-page login-page">
    <main class="login-card">
        <a class="admin-brand" href="{{ route('home') }}"><span class="brand-mark">P</span><span><strong>Portfolio</strong><small>Administrator sign in</small></span></a>
        <h1>Welcome back</h1>
        <p>Sign in to update your portfolio content.</p>
        <form method="post" action="{{ route('admin.login.store') }}">
            @csrf
            <label for="email">Email</label>
            <input id="email" name="email" type="email" value="{{ old('email') }}" required autofocus autocomplete="username">
            @error('email') <span class="admin-error">{{ $message }}</span> @enderror
            <label for="password">Password</label>
            <input id="password" name="password" type="password" required autocomplete="current-password">
            @error('password') <span class="admin-error">{{ $message }}</span> @enderror
            <label class="remember-label"><input type="checkbox" name="remember" value="1"> Keep me signed in</label>
            <button class="admin-button" type="submit">Sign in</button>
        </form>
        <a class="login-back" href="{{ route('home') }}">&larr; Back to portfolio</a>
    </main>
</body>
</html>
