<div class="col-md-6 skill-column">
    <div class="portfolio-skill">
        <div class="skill-heading">
            <h3>{{ $skill->name }}</h3>
            <span>{{ $skill->level }}%</span>
        </div>
        <div class="skill-track" role="progressbar" aria-label="{{ $skill->name }}" aria-valuenow="{{ $skill->level }}" aria-valuemin="0" aria-valuemax="100">
            <span style="width: {{ $skill->level }}%"></span>
        </div>
    </div>
</div>
