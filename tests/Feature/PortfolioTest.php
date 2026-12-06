<?php

namespace Tests\Feature;

use App\Models\ContactMessage;
use App\Models\Project;
use App\Models\Skill;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class PortfolioTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        $this->withoutVite();
    }

    public function test_home_page_renders_dynamic_portfolio_sections(): void
    {
        Project::query()->create([
            'title' => 'Identika',
            'category' => 'School Management',
            'description' => 'School ID Card Management System.',
        ]);
        Skill::query()->create([
            'name' => 'JavaScript',
            'icon' => 'JS',
            'level' => 92,
        ]);

        $this->get('/')
            ->assertOk()
            ->assertSee('Technical skills')
            ->assertSee('JavaScript')
            ->assertSee('JS')
            ->assertSee('Experience')
            ->assertSee('Education')
            ->assertSee('Certifications')
            ->assertSee('Identika');
    }

    public function test_contact_form_stores_a_valid_message(): void
    {
        $this->post('/contact', [
            'name' => 'A Visitor',
            'email' => 'visitor@example.test',
            'subject' => 'Portfolio enquiry',
            'message' => 'I would like to discuss a project.',
        ])->assertRedirect();

        $this->assertDatabaseHas('contact_messages', [
            'email' => 'visitor@example.test',
            'subject' => 'Portfolio enquiry',
        ]);
    }

    public function test_invalid_contact_message_is_rejected(): void
    {
        $this->from('/')->post('/contact', [
            'name' => '',
            'email' => 'not-an-email',
            'message' => '',
        ])->assertSessionHasErrors(['name', 'email', 'message']);

        $this->assertSame(0, ContactMessage::query()->count());
    }

    public function test_admin_content_is_protected_and_login_is_available(): void
    {
        $this->get('/admin')->assertRedirect(route('admin.login'));
        $this->get('/admin/login')->assertOk()->assertSee('Welcome back');
    }

    public function test_authenticated_admin_can_manage_projects(): void
    {
        $admin = User::query()->create([
            'name' => 'Portfolio Admin',
            'email' => 'admin@example.test',
            'password' => 'a-strong-password',
        ]);

        $this->actingAs($admin)
            ->post(route('admin.content.store', 'projects'), [
                'title' => 'Kadix',
                'category' => 'Digital Invitations',
                'description' => 'Digital invitation card platform.',
                'sort_order' => 1,
            ])
            ->assertRedirect(route('admin.content.index', 'projects'));

        $project = Project::query()->where('title', 'Kadix')->firstOrFail();
        $this->assertSame('Digital Invitations', $project->category);

        $this->actingAs($admin)
            ->delete(route('admin.content.destroy', ['projects', $project->id]))
            ->assertRedirect(route('admin.content.index', 'projects'));

        $this->assertDatabaseMissing('projects', ['id' => $project->id]);
    }
}
