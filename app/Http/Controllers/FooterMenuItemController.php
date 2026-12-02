<?php

namespace App\Http\Controllers;

use App\Models\FooterMenuItem;
use App\Models\Page;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class FooterMenuItemController extends Controller
{
    /**
     * Display a listing of the footer menu items.
     */
    public function index(): Response
    {
        $footerMenuItems = FooterMenuItem::with('page')
            ->orderBy('sort_order', 'asc')
            ->get();

        return Inertia::render('footer-menu-items/index', [
            'footerMenuItems' => $footerMenuItems,
        ]);
    }

    /**
     * Show the form for creating a new footer menu item.
     */
    public function create(): Response
    {
        $pages = Page::where('status', 'Published')
            ->orderBy('title', 'asc')
            ->get();

        return Inertia::render('footer-menu-items/create', [
            'pages' => $pages,
        ]);
    }

    /**
     * Store a newly created footer menu item in storage.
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

        FooterMenuItem::create($validated);

        return redirect()->route('admin.footer-menu-items.index')
            ->with('success', 'Menu footer baru berhasil dibuat.');
    }

    /**
     * Show the form for editing the specified footer menu item.
     */
    public function edit($id): Response
    {
        $footerMenuItem = FooterMenuItem::findOrFail($id);
        $pages = Page::where('status', 'Published')
            ->orderBy('title', 'asc')
            ->get();

        return Inertia::render('footer-menu-items/edit', [
            'footerMenuItem' => $footerMenuItem,
            'pages' => $pages,
        ]);
    }

    /**
     * Update the specified footer menu item in storage.
     */
    public function update(Request $request, $id): RedirectResponse
    {
        $footerMenuItem = FooterMenuItem::findOrFail($id);

        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'type' => 'required|string|in:page,module,url',
            'page_id' => 'required_if:type,page|nullable|exists:pages,id',
            'module_route' => 'required_if:type,module|nullable|string',
            'url' => 'required_if:type,url|nullable|string|max:2000',
            'sort_order' => 'required|integer|min:0',
            'is_active' => 'required|boolean',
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

        $footerMenuItem->update($validated);

        return redirect()->route('admin.footer-menu-items.index')
            ->with('success', 'Menu footer berhasil diperbarui.');
    }

    /**
     * Remove the specified footer menu item from storage.
     */
    public function destroy($id): RedirectResponse
    {
        $footerMenuItem = FooterMenuItem::findOrFail($id);
        $footerMenuItem->delete();

        return redirect()->route('admin.footer-menu-items.index')
            ->with('success', 'Menu footer berhasil dihapus.');
    }
}
