<?php

namespace Database\Seeders;

use App\Models\Project;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Artisan;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $exitCode = Artisan::call('resume:import-legacy');
        $this->command?->line(Artisan::output());

        if ($exitCode !== 0) {
            throw new \RuntimeException('Legacy resume import failed.');
        }

        Project::query()->updateOrCreate(
            ['title' => 'Identika'],
            [
                'category' => 'School ID Card Management System',
                'description' => 'School ID Card Management System.',
            ],
        );

        Project::query()->firstOrCreate(
            ['title' => 'Smart Lishe Tanzania'],
            [
                'category' => 'Nutrition Management System',
                'description' => 'Nutrition Management System.',
                'sort_order' => (int) Project::query()->max('sort_order') + 1,
            ],
        );
    }
}
