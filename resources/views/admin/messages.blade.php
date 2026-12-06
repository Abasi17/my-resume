@extends('layouts.admin')

@section('title', 'Messages')
@section('heading', 'Messages')

@section('content')
    <section class="admin-panel">
        <div class="admin-panel-heading"><div><h2>Contact messages</h2><p>{{ $messages->total() }} messages</p></div></div>
        @forelse ($messages as $message)
            <article class="admin-message-preview">
                <div><strong>{{ $message->subject ?: '(No subject)' }}</strong><span>{{ $message->name }} &lt;{{ $message->email }}&gt; · {{ $message->created_at->format('M j, Y g:i a') }}</span></div>
                <p>{{ $message->message }}</p>
                <div class="admin-row-actions"><a class="admin-button admin-button-secondary" href="mailto:{{ $message->email }}">Reply</a><form method="post" action="{{ route('admin.messages.destroy', $message) }}" onsubmit="return confirm('Delete this message?')">@csrf @method('delete')<button class="admin-button admin-button-danger" type="submit">Delete</button></form></div>
            </article>
        @empty
            <p class="admin-empty">No messages yet.</p>
        @endforelse
        <div class="admin-pagination">{{ $messages->links() }}</div>
    </section>
@endsection
