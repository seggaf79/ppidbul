<?php

namespace App\Http\Controllers;

use App\Models\Page;
use App\Models\RequestMenuItem;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class RequestMenuItemController extends Controller
{
    /**
     * Display a listing of the request menu items.
     */
    public function index(): Response
    {
        $requestMenuItems = RequestMenuItem::with('page')
            ->orderBy('sort_order', 'asc')
            ->get();

        return Inertia::render('request-menu-items/index', [
            'requestMenuItems' => $requestMenuItems,
        ]);
    }

    /**
     * Show the form for creating a new request menu item.
     */
    public function create(): Response
    {
        $pages = Page::where('status', 'Published')
            ->orderBy('title', 'asc')
            ->get();

        return Inertia::render('request-menu-items/create', [
            'pages' => $pages,
        ]);
    }

    /**
     * Store a newly created request menu item in storage.
     */
    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'type' => 'required|string|in:page,module,url',
            'page_id' => 'required_if:type,page|nullable|exists:pages,id',
            'module_route' => 'required_if:type,module|nullable|string',
            'url' => 'required_if:type,url|nullable|string|max:2000',
            'sort_order' => 'required|integer|min:0',
            'is_active' => 'required|boolean',
            'is_button' => 'required|boolean',
        ]);

        // Clean up fields based on type
        if ($validated['type'] === 'page') {
            $validated['module_route'] = null;
            $validated['url'] = null;
        } elseif ($validated['type'] === 'module') {
            $validated['page_id'] = null;
            $validated['url'] = null;
        } else {
            $validated['page_id'] = null;
            $validated['module_route'] = null;
        }

        RequestMenuItem::create($validated);

        return redirect()->route('admin.request-menu-items.index')
            ->with('success', 'Menu permohonan baru berhasil dibuat.');
    }

    /**
     * Show the form for editing the specified request menu item.
     */
    public function edit($id): Response
    {
        $requestMenuItem = RequestMenuItem::findOrFail($id);
        $pages = Page::where('status', 'Published')
            ->orderBy('title', 'asc')
            ->get();

        return Inertia::render('request-menu-items/edit', [
            'requestMenuItem' => $requestMenuItem,
            'pages' => $pages,
        ]);
    }

    /**
     * Update the specified request menu item in storage.
     */
    public function update(Request $request, $id): RedirectResponse
    {
        $requestMenuItem = RequestMenuItem::findOrFail($id);

        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'type' => 'required|string|in:page,module,url',
            'page_id' => 'required_if:type,page|nullable|exists:pages,id',
            'module_route' => 'required_if:type,module|nullable|string',
            'url' => 'required_if:type,url|nullable|string|max:2000',
            'sort_order' => 'required|integer|min:0',
            'is_active' => 'required|boolean',
            'is_button' => 'required|boolean',
        ]);

        // Clean up fields based on type
        if ($validated['type'] === 'page') {
            $validated['module_route'] = null;
            $validated['url'] = null;
        } elseif ($validated['type'] === 'module') {
            $validated['page_id'] = null;
            $validated['url'] = null;
        } else {
            $validated['page_id'] = null;
            $validated['module_route'] = null;
        }

        $requestMenuItem->update($validated);

        return redirect()->route('admin.request-menu-items.index')
            ->with('success', 'Menu permohonan berhasil diperbarui.');
    }

    /**
     * Remove the specified request menu item from storage.
     */
    public function destroy($id): RedirectResponse
    {
        $requestMenuItem = RequestMenuItem::findOrFail($id);
        $requestMenuItem->delete();

        return redirect()->route('admin.request-menu-items.index')
            ->with('success', 'Menu permohonan berhasil dihapus.');
    }
}
