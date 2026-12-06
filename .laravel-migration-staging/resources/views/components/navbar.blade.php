<button class="js-colorlib-nav-toggle colorlib-nav-toggle" type="button" aria-label="Toggle navigation" aria-expanded="false" aria-controls="portfolio-nav">
    <i></i>
</button>
<aside id="colorlib-aside" role="complementary" class="border">
    <div class="text-center">
        <div class="author-img profile-image">
            @if ($profile->photo)
                <img src="{{ asset(ltrim($profile->photo, '/')) }}" alt="{{ $profile->name }} profile photo">
            @else
                <span>{{ collect(preg_split('/\s+/', trim($profile->name ?: 'Portfolio')))->filter()->take(2)->map(fn ($part) => mb_substr($part, 0, 1))->implode('') }}</span>
            @endif
        </div>
        <h1 id="colorlib-logo"><a href="{{ route('home') }}">{{ $profile->name ?: 'My Portfolio' }}</a></h1>
        <span class="position">
            {{ $profile->role ?: 'Software Developer' }}
            @if ($profile->location) <span>in {{ $profile->location }}</span> @endif
        </span>
    </div>

    <nav id="colorlib-main-menu" role="navigation" aria-label="Main navigation">
        <div id="portfolio-nav">
            <ul>
                <li><a href="#home" data-nav-section="home">Home</a></li>
                <li><a href="#about" data-nav-section="about">About</a></li>
                <li><a href="#services" data-nav-section="services">Services</a></li>
                <li><a href="#skills" data-nav-section="skills">Skills</a></li>
                <li><a href="#projects" data-nav-section="work">Projects</a></li>
                <li><a href="#experience" data-nav-section="experience">Experience</a></li>
                <li><a href="#education" data-nav-section="education">Education</a></li>
                <li><a href="#certifications" data-nav-section="certifications">Certifications</a></li>
                <li><a href="#contact" data-nav-section="contact">Contact</a></li>
            </ul>
        </div>
    </nav>

    <div class="colorlib-footer">
        <ul class="social-links">
            @foreach (['github' => 'icon-github', 'linkedin' => 'icon-linkedin2', 'twitter' => 'icon-twitter2'] as $field => $icon)
                @if ($profile->$field && preg_match('/^https?:\/\//i', $profile->$field))
                    <li><a href="{{ $profile->$field }}" target="_blank" rel="noopener noreferrer" aria-label="{{ ucfirst($field) }}"><i class="{{ $icon }}"></i></a></li>
                @endif
            @endforeach
        </ul>
        <p class="admin-link"><a href="{{ route('admin.login') }}">Admin</a></p>
    </div>
</aside>
