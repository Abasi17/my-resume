@extends('layouts.admin')

@section('title', $config['label'])
@section('heading', $config['label'])

@section('content')
    <section class="admin-panel">
        <div class="admin-panel-heading"><div><h2>{{ $config['label'] }}</h2><p>{{ $items->total() }} {{ Str::lower($config['label']) }}</p></div><a class="admin-button" href="{{ route('admin.content.create', $resource) }}">Add {{ Str::singular(Str::lower($config['label'])) }}</a></div>
        @if ($items->isEmpty())
            <p class="admin-empty">No {{ Str::lower($config['label']) }} yet. Add one to get started.</p>
        @else
            <div class="admin-table-wrap">
                <table class="admin-table">
                    <thead><tr>@foreach ($config['fields'] as $field)<th>{{ Str::headline($field) }}</th>@endforeach<th>Actions</th></tr></thead>
                    <tbody>
                    @foreach ($items as $item)
                        <tr>
                            @foreach ($config['fields'] as $field)
                                <td>{{ Str::limit((string) $item->$field, 90) ?: '—' }}</td>
                            @endforeach
                            <td><div class="admin-row-actions">
                                <a class="admin-button admin-button-secondary" href="{{ route('admin.content.edit', [$resource, $item->id]) }}">Edit</a>
                                <form method="post" action="{{ route('admin.content.destroy', [$resource, $item->id]) }}" onsubmit="return confirm('Delete this item?')">@csrf @method('delete')<button class="admin-button admin-button-danger" type="submit">Delete</button></form>
                            </div></td>
                        </tr>
                    @endforeach
                    </tbody>
                </table>
            </div>
            <div class="admin-pagination">{{ $items->links() }}</div>
        @endif
    </section>
@endsection
