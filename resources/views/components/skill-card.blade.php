@php
    $name = strtolower($skill->name);
    $fallbackIcon = match (true) {
        str_contains($name, 'javascript'), str_contains($name, 'js') => 'JS',
        str_contains($name, 'php') => 'PHP',
        str_contains($name, 'html') => '<>',
        str_contains($name, 'css') => 'CSS',
        str_contains($name, 'mysql'), str_contains($name, 'postgres') => 'DB',
        str_contains($name, 'rest'), str_contains($name, 'api') => 'API',
        str_contains($name, 'laravel'), str_contains($name, 'node') => 'LN',
        str_contains($name, 'git') => 'Git',
        str_contains($name, 'ajax') => 'A',
        str_contains($name, 'java') => 'Java',
        default => collect(preg_split('/\s+/', trim($skill->name)))->filter()->take(2)->map(fn ($part) => mb_substr($part, 0, 1))->implode(''),
    };
    $iconLabel = trim($skill->icon ?: $fallbackIcon);
@endphp
<div class="col-md-6 skill-column">
    <div class="portfolio-skill">
        <div class="skill-heading">
            <span class="skill-icon" aria-hidden="true">{{ $iconLabel }}</span>
            <h3>{{ $skill->name }}</h3>
            <span class="skill-level">{{ $skill->level }}%</span>
        </div>
        <div class="skill-track" role="progressbar" aria-label="{{ $skill->name }}" aria-valuenow="{{ $skill->level }}" aria-valuemin="0" aria-valuemax="100">
            <span style="width: {{ $skill->level }}%"></span>
        </div>
    </div>
</div>
