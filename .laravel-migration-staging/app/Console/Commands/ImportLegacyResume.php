<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use Illuminate\Support\Facades\DB;
use PDO;
use RuntimeException;

class ImportLegacyResume extends Command
{
    protected $signature = 'resume:import-legacy {database? : Path to the existing SQLite resume database}';

    protected $description = 'Import content from the original Node.js/SQLite portfolio into MySQL';

    private const TABLES = [
        'profile' => ['profiles', ['id', 'name', 'role', 'location', 'tagline', 'bio', 'email', 'phone', 'address', 'photo', 'cv_url', 'hire_text', 'linkedin', 'github', 'twitter', 'facebook', 'instagram', 'created_at', 'updated_at']],
        'skills' => ['skills', ['id', 'name', 'level', 'color', 'sort_order', 'created_at', 'updated_at']],
        'education' => ['education', ['id', 'degree', 'school', 'years', 'details', 'sort_order', 'created_at', 'updated_at']],
        'experience' => ['experiences', ['id', 'title', 'company', 'start_year', 'end_year', 'description', 'color', 'sort_order', 'created_at', 'updated_at']],
        'projects' => ['projects', ['id', 'title', 'category', 'description', 'image', 'link', 'sort_order', 'created_at', 'updated_at']],
        'services' => ['services', ['id', 'title', 'description', 'icon', 'color', 'sort_order', 'created_at', 'updated_at']],
        'counters' => ['counters', ['id', 'label', 'value', 'sort_order', 'created_at', 'updated_at']],
        'blog_posts' => ['blog_posts', ['id', 'title', 'category', 'date', 'excerpt', 'image', 'link', 'sort_order', 'created_at', 'updated_at']],
        'messages' => ['contact_messages', ['id', 'name', 'email', 'subject', 'message', 'created_at', 'updated_at']],
    ];

    public function handle(): int
    {
        $path = $this->argument('database') ?: base_path('data/resume.db');
        if (! is_file($path)) {
            $this->error("SQLite source database not found: {$path}");

            return self::FAILURE;
        }

        if (! extension_loaded('pdo_sqlite')) {
            $this->error('Enable PHP pdo_sqlite to read the legacy database.');

            return self::FAILURE;
        }

        $source = new PDO('sqlite:'.$path, options: [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]);
        $totals = [];

        DB::transaction(function () use ($source, &$totals): void {
            foreach (self::TABLES as $sourceTable => [$targetTable, $columns]) {
                $exists = $source->query(
                    "SELECT 1 FROM sqlite_master WHERE type = 'table' AND name = ".$source->quote($sourceTable),
                )->fetchColumn();
                if (! $exists) {
                    $totals[$targetTable] = 0;
                    continue;
                }

                if (DB::table($targetTable)->exists()) {
                    $totals[$targetTable] = 0;
                    continue;
                }

                $sourceColumns = $source->query("PRAGMA table_info({$sourceTable})")->fetchAll(PDO::FETCH_COLUMN, 1);
                $usableColumns = array_values(array_intersect($columns, $sourceColumns));
                $rows = $source->query("SELECT ".implode(', ', $usableColumns)." FROM {$sourceTable}")->fetchAll(PDO::FETCH_ASSOC);

                foreach ($rows as $row) {
                    if (in_array('updated_at', $columns, true) && ! array_key_exists('updated_at', $row)) {
                        $row['updated_at'] = now();
                    }
                    DB::table($targetTable)->insert($row);
                }

                $totals[$targetTable] = count($rows);
            }
        });

        foreach ($totals as $table => $count) {
            $this->line("{$table}: {$count} imported".($count === 0 && DB::table($table)->exists() ? ' (already populated; skipped)' : ''));
        }

        return self::SUCCESS;
    }
}
