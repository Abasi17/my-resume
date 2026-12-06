@extends('layouts.admin')

@section('title', 'Overview')
@section('heading', 'Overview')

@section('content')
    <section class="admin-stat-grid" aria-label="Content overview">
        @foreach (['projects' => 'Projects', 'skills' => 'Skills', 'experience' => 'Experience entries', 'education' => 'Education entries', 'certifications' => 'Certifications', 'messages' => 'Messages'] as $key => $label)
            <a class="admin-stat" href="{{ in_array($key, ['messages', 'projects', 'skills', 'experience', 'education', 'certifications'], true) ? ($key === 'messages' ? route('admin.messages.index') : route('admin.content.index', $key)) : '#' }}">
                <span>{{ $label }}</span><strong>{{ $counts[$key] }}</strong>
            </a>
        @endforeach
    </section>

    <section class="admin-panel">
        <div class="admin-panel-heading"><div><h2>Recent messages</h2><p>Latest notes from your contact form.</p></div><a class="admin-button admin-button-secondary" href="{{ route('admin.messages.index') }}">View all</a></div>
        @forelse ($messages as $message)
            <article class="admin-message-preview"><div><strong>{{ $message->name }}</strong><span>{{ $message->email }} · {{ $message->created_at->format('M j, Y') }}</span></div><p>{{ Str::limit($message->message, 180) }}</p></article>
        @empty
            <p class="admin-empty">No messages yet.</p>
        @endforelse
    </section>
@endsection
