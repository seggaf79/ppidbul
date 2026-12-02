<?php

namespace App\Http\Middleware;

use Illuminate\Http\Request;
use Inertia\Middleware;

class HandleInertiaRequests extends Middleware
{
    /**
     * The root template that's loaded on the first page visit.
     *
     * @see https://inertiajs.com/server-side-setup#root-template
     *
     * @var string
     */
    protected $rootView = 'app';

    /**
     * Determines the current asset version.
     *
     * @see https://inertiajs.com/asset-versioning
     */
    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    /**
     * Define the props that are shared by default.
     *
     * @see https://inertiajs.com/shared-data
     *
     * @return array<string, mixed>
     */
    public function share(Request $request): array
    {
        return [
            ...parent::share($request),
            'name' => config('app.name'),
            'auth' => [
                'user' => $request->user(),
            ],
            'sidebarOpen' => ! $request->hasCookie('sidebar_state') || $request->cookie('sidebar_state') === 'true',
            'menuItems' => \App\Models\MenuItem::where('is_active', true)
                ->whereNull('parent_id')
                ->with(['page', 'children' => function ($query) {
                    $query->where('is_active', true)->orderBy('sort_order', 'asc');
                }])
                ->orderBy('sort_order', 'asc')
                ->get()
                ->map(function ($item) {
                    return [
                        'id' => $item->id,
                        'title' => $item->title,
                        'type' => $item->type,
                        'url' => $item->getUrl(),
                        'children' => $item->children->map(function ($child) {
                            return [
                                'id' => $child->id,
                                'title' => $child->title,
                                'type' => $child->type,
                                'url' => $child->getUrl(),
                            ];
                        })->toArray(),
                    ];
                }),
            'footerMenuItems' => \App\Models\FooterMenuItem::where('is_active', true)
                ->with('page')
                ->orderBy('sort_order', 'asc')
                ->get()
                ->map(function ($item) {
                    return [
                        'id' => $item->id,
                        'title' => $item->title,
                        'type' => $item->type,
                        'url' => $item->getUrl(),
                    ];
                }),
            'requestMenuItems' => \App\Models\RequestMenuItem::where('is_active', true)
                ->with('page')
                ->orderBy('sort_order', 'asc')
                ->get()
                ->map(function ($item) {
                    return [
                        'id' => $item->id,
                        'title' => $item->title,
                        'type' => $item->type,
                        'url' => $item->getUrl(),
                        'is_button' => (bool) $item->is_button,
                    ];
                }),
            'displayStats' => [
                'total' => \App\Models\PublicInformationRequest::count(),
                'selesai' => \App\Models\PublicInformationRequest::where('status', 'Selesai')->count(),
                'totalDip' => \App\Models\PublicInformationList::count(),
            ],
        ];
    }
}
