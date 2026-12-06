@php
    $imagePath = ltrim($project->image, '/');
    $imageUrl = preg_match('/^https?:\/\//i', $project->image)
        ? $project->image
        : ($imagePath && is_file(public_path($imagePath)) ? asset($imagePath) : null);
    $validLink = preg_match('/^https?:\/\//i', $project->link);
@endphp
<div class="col-md-6 project-column">
    <article class="portfolio-project">
        @if ($imageUrl)
            <div class="portfolio-project-cover">
                <img src="{{ $imageUrl }}" alt="{{ $project->title }} project preview" loading="lazy">
            </div>
        @else
            <div class="portfolio-project-cover project-cover-placeholder" aria-hidden="true">
                <span class="project-cover-mark">{{ mb_substr($project->title, 0, 1) }}</span>
                <span class="project-cover-lines"><i></i><i></i><i></i></span>
            </div>
        @endif
        <div class="portfolio-project-content">
            <span class="project-category">{{ $project->category ?: 'Project' }}</span>
            <h3>{{ $project->title }}</h3>
            @if ($project->description)
                <p>{{ $project->description }}</p>
            @endif
            @if ($validLink)
                <a class="project-action" href="{{ $project->link }}" target="_blank" rel="noopener noreferrer">
                    View project <span aria-hidden="true">&rarr;</span>
                </a>
            @endif
        </div>
    </article>
</div>
