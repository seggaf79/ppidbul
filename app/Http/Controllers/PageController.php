<?php

namespace App\Http\Controllers;

use App\Models\Page;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class PageController extends Controller
{
    /**
     * Display a listing of custom pages for admin dashboard.
     */
    public function index(Request $request): Response
    {
        $query = Page::query();

        // Search filter
        if ($request->filled('search')) {
            $search = $request->input('search');
            $query->where(function ($q) use ($search) {
                $q->where('title', 'like', "%{$search}%")
                    ->orWhere('slug', 'like', "%{$search}%");
            });
        }

        // Status filter
        if ($request->filled('status')) {
            $query->where('status', $request->input('status'));
        }

        $pages = $query->orderBy('created_at', 'desc')
            ->paginate(10)
            ->withQueryString();

        return Inertia::render('pages/index', [
            'pages' => $pages,
            'filters' => $request->only(['search', 'status']),
        ]);
    }

    /**
     * Show the form for creating a new page.
     */
    public function create(): Response
    {
        return Inertia::render('pages/create', [
            'existingImages' => $this->getExistingImages(),
        ]);
    }

    /**
     * Store a newly created page in storage.
     */
    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'slug' => 'required|string|max:255|unique:pages,slug|alpha_dash',
            'content' => 'required|string',
            'status' => 'required|string|in:Draft,Published',
        ]);

        Page::create($validated);

        return redirect()->route('admin.pages.index')
            ->with('success', 'Halaman baru berhasil dibuat.');
    }

    /**
     * Show the form for editing the specified page.
     */
    public function edit($id): Response
    {
        $page = Page::findOrFail($id);

        return Inertia::render('pages/edit', [
            'pageDetails' => $page,
            'existingImages' => $this->getExistingImages(),
        ]);
    }

    /**
     * Update the specified page in storage.
     */
    public function update(Request $request, $id): RedirectResponse
    {
        $page = Page::findOrFail($id);

        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'slug' => 'required|string|max:255|alpha_dash|unique:pages,slug,'.$page->id,
            'content' => 'required|string',
            'status' => 'required|string|in:Draft,Published',
        ]);

        $page->update($validated);

        return redirect()->route('admin.pages.index')
            ->with('success', 'Halaman berhasil diperbarui.');
    }

    /**
     * Remove the specified page from storage.
     */
    public function destroy($id): RedirectResponse
    {
        $page = Page::findOrFail($id);
        $page->delete();

        return redirect()->route('admin.pages.index')
            ->with('success', 'Halaman berhasil dihapus.');
    }

    /**
     * Display the specified published custom page to the public.
     */
    public function showPublic($slug): Response
    {
        $page = Page::where('slug', $slug)
            ->where('status', 'Published')
            ->firstOrFail();

        return Inertia::render('halaman/show', [
            'page' => $page,
        ]);
    }

    /**
     * Upload an image for custom pages.
     */
    public function uploadImage(Request $request)
    {
        $request->validate([
            'image' => 'required|image|mimes:jpeg,png,jpg,gif,svg,webp|max:5120',
        ]);

        if ($request->hasFile('image')) {
            $path = $request->file('image')->store('page_images', 'public');
            return response()->json([
                'url' => '/storage/' . $path,
            ]);
        }

        return response()->json(['error' => 'File tidak ditemukan.'], 400);
    }

    /**
     * Get list of existing uploaded images.
     */
    private function getExistingImages(): array
    {
        $directory = storage_path('app/public/page_images');
        if (!is_dir($directory)) {
            return [];
        }

        $files = scandir($directory);
        $images = [];

        foreach ($files as $file) {
            if ($file !== '.' && $file !== '..' && in_array(strtolower(pathinfo($file, PATHINFO_EXTENSION)), ['jpeg', 'jpg', 'png', 'gif', 'svg', 'webp'])) {
                $images[] = '/storage/page_images/' . $file;
            }
        }

        // Sort by modified time descending (newest first)
        usort($images, function ($a, $b) {
            $fileA = storage_path('app/public/page_images/' . basename($a));
            $fileB = storage_path('app/public/page_images/' . basename($b));
            
            $timeA = file_exists($fileA) ? filemtime($fileA) : 0;
            $timeB = file_exists($fileB) ? filemtime($fileB) : 0;
            
            return $timeB <=> $timeA;
        });

        return $images;
    }
}
