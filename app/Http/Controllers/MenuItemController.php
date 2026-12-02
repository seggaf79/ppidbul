<?php

namespace App\Http\Controllers;

use App\Models\MenuItem;
use App\Models\Page;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class MenuItemController extends Controller
{
    /**
     * Display a listing of the menu items.
     */
    public function index(): Response
    {
        $menuItems = MenuItem::with(['page', 'parent'])
            ->orderBy('sort_order', 'asc')
            ->get();

        return Inertia::render('menu-items/index', [
            'menuItems' => $menuItems,
        ]);
    }

    /**
     * Show the form for creating a new menu item.
     */
    public function create(): Response
    {
        $pages = Page::where('status', 'Published')
            ->orderBy('title', 'asc')
            ->get();

        $parentMenuItems = MenuItem::whereNull('parent_id')
            ->orderBy('title', 'asc')
            ->get();

        return Inertia::render('menu-items/create', [
            'pages' => $pages,
            'parentMenuItems' => $parentMenuItems,
        ]);
    }

    /**
     * Store a newly created menu item in storage.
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
            'parent_id' => 'nullable|exists:menu_items,id',
        ]);

        // Clean up unneeded fields based on type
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

        MenuItem::create($validated);

        return redirect()->route('admin.menu-items.index')
            ->with('success', 'Menu baru berhasil dibuat.');
    }

    /**
     * Show the form for editing the specified menu item.
     */
    public function edit($id): Response
    {
        $menuItem = MenuItem::findOrFail($id);
        $pages = Page::where('status', 'Published')
            ->orderBy('title', 'asc')
            ->get();

        $parentMenuItems = MenuItem::whereNull('parent_id')
            ->where('id', '!=', $id)
            ->orderBy('title', 'asc')
            ->get();

        return Inertia::render('menu-items/edit', [
            'menuItem' => $menuItem,
            'pages' => $pages,
            'parentMenuItems' => $parentMenuItems,
        ]);
    }

    /**
     * Update the specified menu item in storage.
     */
    public function update(Request $request, $id): RedirectResponse
    {
        $menuItem = MenuItem::findOrFail($id);

        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'type' => 'required|string|in:page,module,url',
            'page_id' => 'required_if:type,page|nullable|exists:pages,id',
            'module_route' => 'required_if:type,module|nullable|string',
            'url' => 'required_if:type,url|nullable|string|max:2000',
            'sort_order' => 'required|integer|min:0',
            'is_active' => 'required|boolean',
            'parent_id' => 'nullable|exists:menu_items,id|not_in:' . $id,
        ]);

        // Clean up unneeded fields based on type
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

        $menuItem->update($validated);

        return redirect()->route('admin.menu-items.index')
            ->with('success', 'Menu berhasil diperbarui.');
    }

    /**
     * Remove the specified menu item from storage.
     */
    public function destroy($id): RedirectResponse
    {
        $menuItem = MenuItem::findOrFail($id);
        $menuItem->delete();

        return redirect()->route('admin.menu-items.index')
            ->with('success', 'Menu berhasil dihapus.');
    }
}
