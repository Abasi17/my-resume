@extends('layouts.admin')

@section('title', ($editing ? 'Edit ' : 'Add ').Str::singular($config['label']))
@section('heading', ($editing ? 'Edit ' : 'Add ').Str::singular($config['label']))

@section('content')
    <form class="admin-panel admin-form" method="post" enctype="multipart/form-data" action="{{ $editing ? route('admin.content.update', [$resource, $item->id]) : route('admin.content.store', $resource) }}">
        @csrf
        @if ($editing) @method('put') @endif
        <div class="admin-panel-heading"><div><h2>{{ $editing ? 'Update entry' : 'New entry' }}</h2><p>Fields are shown on your public portfolio.</p></div></div>
        <div class="admin-form-grid">
            @foreach ($config['fields'] as $field)
                @php
                    $value = old($field, $item->$field);
                    $isWide = in_array($field, ['description', 'details', 'excerpt'], true);
                @endphp
                <div class="{{ $isWide ? 'is-wide' : '' }}">
                    <label for="{{ $field }}">{{ Str::headline($field) }}</label>
                    @if (in_array($field, ['description', 'details', 'excerpt'], true))
                        <textarea id="{{ $field }}" name="{{ $field }}" rows="5">{{ $value }}</textarea>
                    @else
                        <input id="{{ $field }}" name="{{ $field }}" type="{{ in_array($field, ['level', 'color', 'sort_order', 'value'], true) ? 'number' : (in_array($field, ['issued_at', 'expires_at'], true) ? 'date' : 'text') }}" value="{{ $value }}" @if ($field === 'level') min="0" max="100" @elseif ($field === 'color') min="1" max="6" @elseif (in_array($field, ['sort_order', 'value'], true)) min="0" @endif>
                    @endif
                    @error($field) <span class="admin-error">{{ $message }}</span> @enderror
                </div>
            @endforeach
            @if (in_array($resource, ['projects', 'blog'], true))
                <div class="is-wide"><label for="image_file">Upload image (optional)</label><input id="image_file" name="image_file" type="file" accept="image/*">@if ($item->image)<small>Current image: {{ $item->image }}</small>@endif @error('image_file') <span class="admin-error">{{ $message }}</span> @enderror</div>
            @endif
        </div>
        <div class="admin-form-actions"><button class="admin-button" type="submit">Save changes</button><a class="admin-button admin-button-secondary" href="{{ route('admin.content.index', $resource) }}">Cancel</a></div>
    </form>
@endsection
