@extends('layouts.app')

@section('content')
    <section id="home" class="portfolio-hero" data-section="home">
        <div class="hero-content">
            <span class="eyebrow">Portfolio <span class="eyebrow-dot"></span> {{ $profile->location ?: 'Software Developer' }}</span>
            <h2>Hello, I’m <span>{{ $profile->name ?: 'a Software Developer' }}</span></h2>
            <p class="hero-role">{{ $profile->role ?: 'Software Developer' }}</p>
            <p class="hero-intro">{{ $profile->tagline ?: 'I build thoughtful, reliable software experiences.' }}</p>
            <div class="hero-actions">
                <a class="btn btn-primary" href="#projects">Explore my work <span aria-hidden="true">&rarr;</span></a>
                @if ($profile->cv_url)
                    <a class="btn btn-outline" href="{{ asset(ltrim($profile->cv_url, '/')) }}" target="_blank" rel="noopener">Download CV</a>
                @endif
            </div>
            <a class="hero-scroll" href="#about">Scroll to explore <span aria-hidden="true">&darr;</span></a>
        </div>
        <div class="hero-orbit" aria-hidden="true"><div class="orbit-core"><span>&lt;/&gt;</span></div></div>
    </section>

    <section id="about" class="colorlib-about portfolio-section" data-section="about">
        <div class="colorlib-narrow-content">
            <x-section-heading meta="A little about me" title="Building software with purpose." />
            <div class="about-copy">
                @if ($profile->bio)
                    @foreach (preg_split('/\n{2,}/', trim($profile->bio)) as $paragraph)
                        @if (trim($paragraph)) <p>{{ trim($paragraph) }}</p> @endif
                    @endforeach
                @else
                    <p>{{ $profile->name ?: 'I am a software developer' }} {{ $profile->role ? '— '.$profile->role : '' }}.</p>
                @endif
            </div>
            @if ($profile->hire_text)
                <div class="about-highlight"><span aria-hidden="true">✦</span><p>{{ $profile->hire_text }}</p></div>
            @endif
        </div>
    </section>

    @if ($services->isNotEmpty())
        <section id="services" class="colorlib-services portfolio-section" data-section="services">
            <div class="colorlib-narrow-content">
                <x-section-heading meta="What I do" title="Services" />
                <div class="row portfolio-grid">
                    @foreach ($services as $service)
                        <div class="col-md-6">
                            <article class="service-card">
                                <span class="service-icon"><i class="{{ $service->icon ?: 'icon-code' }}"></i></span>
                                <h3>{{ $service->title }}</h3>
                                @if ($service->description) <p>{{ $service->description }}</p> @endif
                            </article>
                        </div>
                    @endforeach
                </div>
            </div>
        </section>
    @endif

    @if ($counters->isNotEmpty())
        <section class="portfolio-stats" aria-label="Portfolio highlights">
            <div class="colorlib-narrow-content">
                <div class="row">
                    @foreach ($counters as $counter)
                        <div class="col-sm-3 col-xs-6 stat-item"><strong>{{ number_format($counter->value) }}</strong><span>{{ $counter->label }}</span></div>
                    @endforeach
                </div>
            </div>
        </section>
    @endif

    <section id="skills" class="colorlib-skills portfolio-section" data-section="skills">
        <div class="colorlib-narrow-content">
            <x-section-heading meta="My toolkit" title="Technical skills" />
            <div class="row portfolio-grid">
                @forelse ($skills as $skill)
                    <x-skill-card :skill="$skill" />
                @empty
                    <div class="col-md-12"><p class="portfolio-empty">Skills will appear here soon.</p></div>
                @endforelse
            </div>
        </div>
    </section>

    <section id="projects" class="colorlib-work portfolio-section" data-section="work">
        <div class="colorlib-narrow-content">
            <x-section-heading meta="Selected work" title="Projects" />
            <div class="row portfolio-grid project-grid">
                @forelse ($projects as $project)
                    <x-project-card :project="$project" />
                @empty
                    <div class="col-md-12"><p class="portfolio-empty">Projects will appear here soon.</p></div>
                @endforelse
            </div>
        </div>
    </section>

    <section id="experience" class="colorlib-experience portfolio-section" data-section="experience">
        <div class="colorlib-narrow-content">
            <x-section-heading meta="Career path" title="Experience" />
            <div class="portfolio-timeline">
                @forelse ($experience as $entry)
                    <article class="timeline-card">
                        <span class="timeline-marker" aria-hidden="true"></span>
                        <div class="timeline-meta">
                            <span>{{ $entry->start_year }}{{ $entry->end_year ? ' — '.$entry->end_year : '' }}</span>
                            @if ($entry->company) <span>{{ $entry->company }}</span> @endif
                        </div>
                        <h3>{{ $entry->title }}</h3>
                        @if ($entry->description)
                            @foreach (preg_split('/\n{2,}/', trim($entry->description)) as $paragraph)
                                @if (trim($paragraph)) <p>{{ trim($paragraph) }}</p> @endif
                            @endforeach
                        @endif
                    </article>
                @empty
                    <p class="portfolio-empty">Experience will appear here soon.</p>
                @endforelse
            </div>
        </div>
    </section>

    <section id="education" class="colorlib-education portfolio-section" data-section="education">
        <div class="colorlib-narrow-content">
            <x-section-heading meta="Learning journey" title="Education" />
            <div class="portfolio-timeline">
                @forelse ($education as $entry)
                    <article class="timeline-card">
                        <span class="timeline-marker" aria-hidden="true"></span>
                        <div class="timeline-meta"><span>{{ $entry->years }}</span><span>{{ $entry->school }}</span></div>
                        <h3>{{ $entry->degree }}</h3>
                        @if ($entry->details)
                            @foreach (preg_split('/\n{2,}/', trim($entry->details)) as $paragraph)
                                @if (trim($paragraph)) <p>{{ trim($paragraph) }}</p> @endif
                            @endforeach
                        @endif
                    </article>
                @empty
                    <p class="portfolio-empty">Education will appear here soon.</p>
                @endforelse
            </div>
        </div>
    </section>

    <section id="certifications" class="portfolio-section" data-section="certifications">
        <div class="colorlib-narrow-content">
            <x-section-heading meta="Credentials" title="Certifications" />
            <div class="row portfolio-grid">
                @forelse ($certifications as $certification)
                    <div class="col-md-6">
                        <article class="service-card certification-card">
                            <span class="service-icon"><i class="icon-briefcase3"></i></span>
                            <h3>{{ $certification->title }}</h3>
                            <p>{{ $certification->issuer }} @if ($certification->issued_at) · {{ $certification->issued_at->format('Y') }} @endif</p>
                            @if ($certification->credential_url && preg_match('/^https?:\/\//i', $certification->credential_url))
                                <a class="project-action" href="{{ $certification->credential_url }}" target="_blank" rel="noopener noreferrer">View credential <span aria-hidden="true">&rarr;</span></a>
                            @endif
                        </article>
                    </div>
                @empty
                    <div class="col-md-12"><p class="portfolio-empty">No certifications have been added yet.</p></div>
                @endforelse
            </div>
        </div>
    </section>

    @if ($posts->isNotEmpty())
        <section id="blog" class="portfolio-section" data-section="blog">
            <div class="colorlib-narrow-content">
                <x-section-heading meta="Notes and updates" title="Writing" />
                <div class="row portfolio-grid">
                    @foreach ($posts as $post)
                        <div class="col-md-6"><article class="service-card"><span class="project-category">{{ $post->category }}</span><h3>{{ $post->title }}</h3><p>{{ $post->excerpt }}</p></article></div>
                    @endforeach
                </div>
            </div>
        </section>
    @endif

    <section id="contact" class="colorlib-contact portfolio-section" data-section="contact">
        <div class="colorlib-narrow-content">
            <x-section-heading meta="Have a project in mind?" title="Let’s talk." />
            <div class="row">
                <div class="col-md-5 contact-details">
                    @if ($profile->email) <p><span class="contact-label">Email</span><a href="mailto:{{ $profile->email }}">{{ $profile->email }}</a></p> @endif
                    @if ($profile->phone) <p><span class="contact-label">Phone</span><a href="tel:{{ preg_replace('/[^\d+]/', '', $profile->phone) }}">{{ $profile->phone }}</a></p> @endif
                    @if ($profile->address) <p><span class="contact-label">Location</span>{{ $profile->address }}</p> @endif
                </div>
                <div class="col-md-7">
                    <form class="contact-form" method="post" action="{{ route('contact.store') }}">
                        @csrf
                        <div class="form-group"><label for="contact-name">Name</label><input id="contact-name" name="name" class="form-control" value="{{ old('name') }}" required maxlength="120" autocomplete="name">@error('name')<span class="form-error">{{ $message }}</span>@enderror</div>
                        <div class="form-group"><label for="contact-email">Email</label><input id="contact-email" type="email" name="email" class="form-control" value="{{ old('email') }}" required maxlength="255" autocomplete="email">@error('email')<span class="form-error">{{ $message }}</span>@enderror</div>
                        <div class="form-group"><label for="contact-subject">Subject <span>(optional)</span></label><input id="contact-subject" name="subject" class="form-control" value="{{ old('subject') }}" maxlength="255"></div>
                        <div class="form-group"><label for="contact-message">Message</label><textarea id="contact-message" name="message" rows="5" class="form-control" required maxlength="10000">{{ old('message') }}</textarea>@error('message')<span class="form-error">{{ $message }}</span>@enderror</div>
                        <button class="btn btn-primary" type="submit">Send message <span aria-hidden="true">&rarr;</span></button>
                        @if (session('contact_status')) <p class="form-success" role="status">{{ session('contact_status') }}</p> @endif
                    </form>
                </div>
            </div>
        </div>
    </section>
@endsection
