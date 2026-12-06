<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\BlogPost;
use App\Models\Certification;
use App\Models\Counter;
use App\Models\Education;
use App\Models\Experience;
use App\Models\Project;
use App\Models\Service;
use App\Models\Skill;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\View\View;
use Symfony\Component\HttpKernel\Exception\NotFoundHttpException;

class ContentController extends Controller
{
    private const RESOURCES = [
        'projects' => ['model' => Project::class, 'label' => 'Projects', 'fields' => ['title', 'category', 'description', 'image', 'link', 'sort_order']],
        'skills' => ['model' => Skill::class, 'label' => 'Skills', 'fields' => ['name', 'icon', 'level', 'color', 'sort_order']],
        'education' => ['model' => Education::class, 'label' => 'Education', 'fields' => ['degree', 'school', 'years', 'details', 'sort_order']],
        'experience' => ['model' => Experience::class, 'label' => 'Experience', 'fields' => ['title', 'company', 'start_year', 'end_year', 'description', 'color', 'sort_order']],
        'certifications' => ['model' => Certification::class, 'label' => 'Certifications', 'fields' => ['title', 'issuer', 'issued_at', 'expires_at', 'credential_url', 'sort_order']],
        'services' => ['model' => Service::class, 'label' => 'Services', 'fields' => ['title', 'description', 'icon', 'color', 'sort_order']],
        'counters' => ['model' => Counter::class, 'label' => 'Counters', 'fields' => ['label', 'value', 'sort_order']],
        'blog' => ['model' => BlogPost::class, 'label' => 'Blog posts', 'fields' => ['title', 'category', 'date', 'excerpt', 'image', 'link', 'sort_order']],
    ];

    public function index(string $resource): View
    {
        $config = $this->config($resource);
        $model = $config['model'];
        $items = $model::query()->orderBy('sort_order')->orderBy('id')->paginate(20);

        return view('admin.resources.index', compact('resource', 'config', 'items'));
    }

    public function create(string $resource): View
    {
        $config = $this->config($resource);
        $model = $config['model'];

        return view('admin.resources.form', [
            'resource' => $resource,
            'config' => $config,
            'item' => new $model,
            'editing' => false,
        ]);
    }

    public function store(Request $request, string $resource): RedirectResponse
    {
        $config = $this->config($resource);
        $data = $this->validated($request, $resource, $config);
        $model = $config['model'];
        $model::query()->create($data);

        return redirect()->route('admin.content.index', $resource)->with('status', 'Item created.');
    }

    public function edit(string $resource, int $id): View
    {
        $config = $this->config($resource);
        $model = $config['model'];
        $item = $model::query()->findOrFail($id);

        return view('admin.resources.form', compact('resource', 'config', 'item') + ['editing' => true]);
    }

    public function update(Request $request, string $resource, int $id): RedirectResponse
    {
        $config = $this->config($resource);
        $model = $config['model'];
        $item = $model::query()->findOrFail($id);
        $item->update($this->validated($request, $resource, $config));

        return redirect()->route('admin.content.index', $resource)->with('status', 'Item updated.');
    }

    public function destroy(string $resource, int $id): RedirectResponse
    {
        $config = $this->config($resource);
        $model = $config['model'];
        $model::query()->findOrFail($id)->delete();

        return redirect()->route('admin.content.index', $resource)->with('status', 'Item deleted.');
    }

    private function config(string $resource): array
    {
        if (! isset(self::RESOURCES[$resource])) {
            throw new NotFoundHttpException;
        }

        return self::RESOURCES[$resource];
    }

    private function validated(Request $request, string $resource, array $config): array
    {
        $rules = [
            'sort_order' => ['nullable', 'integer', 'min:0'],
            'image_file' => ['nullable', 'image', 'max:8192'],
        ];

        foreach ($config['fields'] as $field) {
            $rules[$field] = match ($field) {
                'sort_order' => ['nullable', 'integer', 'min:0'],
                'title', 'name', 'degree', 'label' => ['required', 'string', 'max:255'],
                'level' => ['nullable', 'integer', 'between:0,100'],
                'icon' => ['nullable', 'string', 'max:50'],
                'color' => ['nullable', 'integer', 'between:1,6'],
                'value' => ['nullable', 'integer', 'min:0'],
                'link', 'credential_url' => ['nullable', 'string', 'max:2048'],
                'issued_at', 'expires_at' => ['nullable', 'date'],
                'image', 'category', 'company', 'school', 'years', 'start_year', 'end_year', 'date', 'icon' => ['nullable', 'string', 'max:255'],
                default => ['nullable', 'string', 'max:10000'],
            };
        }

        $data = $request->validate($rules);
        unset($data['image_file']);

        if ($resource === 'projects' || $resource === 'blog') {
            if ($request->hasFile('image_file')) {
                $data['image'] = 'storage/'.$request->file('image_file')->store('images/uploads', 'public');
            }
        }

        return $data;
    }
}
