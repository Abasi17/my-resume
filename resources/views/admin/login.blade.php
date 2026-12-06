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
        <a class="admin-brand" href="{{ route('home') }}" aria-label="Portfolio website">
            <span class="brand-mark" aria-hidden="true">P</span>
            <span><strong>Portfolio</strong><small>Content management</small></span>
        </a>
        <div class="login-heading">
            <p class="login-kicker">Administrator access</p>
            <h1>Welcome back</h1>
            <p>Enter your account details to manage the website.</p>
        </div>
        <form method="post" action="{{ route('admin.login.store') }}">
            @csrf
            <label for="email">Email</label>
            <input id="email" name="email" type="email" value="{{ old('email') }}" placeholder="admin@example.com" required autofocus autocomplete="username" @error('email') aria-invalid="true" @enderror>
            @error('email') <span class="admin-error">{{ $message }}</span> @enderror
            <label for="password">Password</label>
            <div class="password-field">
                <input id="password" name="password" type="password" placeholder="Enter your password" required autocomplete="current-password" @error('password') aria-invalid="true" @enderror>
                <button class="password-toggle" type="button" aria-controls="password" aria-pressed="false">Show</button>
            </div>
            @error('password') <span class="admin-error">{{ $message }}</span> @enderror
            <div class="login-options">
                <label class="remember-label"><input type="checkbox" name="remember" value="1"> Keep me signed in</label>
            </div>
            <button class="admin-button" type="submit">Sign in <span aria-hidden="true">&rarr;</span></button>
        </form>
        <a class="login-back" href="{{ route('home') }}">&larr; Back to portfolio</a>
    </main>
</body>
</html>
