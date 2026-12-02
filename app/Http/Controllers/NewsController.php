<?php

namespace App\Http\Controllers;

use App\Models\News;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;

class NewsController extends Controller
{
    /**
     * Display a listing of news articles for admin dashboard.
     */
    public function index(Request $request): Response
    {
        $query = News::with('author');

        // Search filter
        if ($request->filled('search')) {
            $search = $request->input('search');
            $query->where(function ($q) use ($search) {
                $q->where('title', 'like', "%{$search}%")
                    ->orWhere('slug', 'like', "%{$search}%")
                    ->orWhere('content', 'like', "%{$search}%");
            });
        }

        // Status filter
        if ($request->filled('status')) {
            $query->where('status', $request->input('status'));
        }

        $news = $query->orderBy('created_at', 'desc')
            ->paginate(10)
            ->withQueryString();

        return Inertia::render('news/index', [
            'news' => $news,
            'filters' => $request->only(['search', 'status']),
        ]);
    }

    /**
     * Show the form for creating a new news article.
     */
    public function create(): Response
    {
        return Inertia::render('news/create', [
            'existingImages' => $this->getExistingImages(),
        ]);
    }

    /**
     * Store a newly created news article in storage.
     */
    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'slug' => 'required|string|max:255|unique:news,slug|alpha_dash',
            'content' => 'required|string',
            'status' => 'required|string|in:Draft,Published',
            'thumbnail' => 'nullable|image|mimes:jpeg,png,jpg,gif,svg,webp|max:5120',
        ]);

        $data = $validated;
        unset($data['thumbnail']);
        $data['author_id'] = auth()->id();
        $data['published_at'] = $validated['status'] === 'Published' ? now() : null;

        if ($request->hasFile('thumbnail')) {
            $path = $request->file('thumbnail')->store('news_covers', 'public');
            $data['thumbnail'] = '/storage/' . $path;
        }

        News::create($data);

        return redirect()->route('admin.news.index')
            ->with('success', 'Berita baru berhasil diterbitkan/disimpan.');
    }

    /**
     * Show the form for editing the specified news article.
     */
    public function edit($id): Response
    {
        $news = News::findOrFail($id);

        return Inertia::render('news/edit', [
            'newsDetails' => $news,
            'existingImages' => $this->getExistingImages(),
        ]);
    }

    /**
     * Update the specified news article in storage.
     */
    public function update(Request $request, $id): RedirectResponse
    {
        $news = News::findOrFail($id);

        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'slug' => 'required|string|max:255|alpha_dash|unique:news,slug,'.$news->id,
            'content' => 'required|string',
            'status' => 'required|string|in:Draft,Published',
            'thumbnail' => 'nullable|image|mimes:jpeg,png,jpg,gif,svg,webp|max:5120',
        ]);

        $data = $validated;
        unset($data['thumbnail']);

        // Set published_at if publishing for the first time or status is Published
        if ($validated['status'] === 'Published' && !$news->published_at) {
            $data['published_at'] = now();
        } elseif ($validated['status'] === 'Draft') {
            $data['published_at'] = null;
        }

        if ($request->hasFile('thumbnail')) {
            // Delete old thumbnail if exists
            if ($news->thumbnail) {
                $oldPath = str_replace('/storage/', '', $news->thumbnail);
                Storage::disk('public')->delete($oldPath);
            }
            $path = $request->file('thumbnail')->store('news_covers', 'public');
            $data['thumbnail'] = '/storage/' . $path;
        }

        $news->update($data);

        return redirect()->route('admin.news.index')
            ->with('success', 'Berita berhasil diperbarui.');
    }

    /**
     * Remove the specified news article from storage.
     */
    public function destroy($id): RedirectResponse
    {
        $news = News::findOrFail($id);

        if ($news->thumbnail) {
            $path = str_replace('/storage/', '', $news->thumbnail);
            Storage::disk('public')->delete($path);
        }

        $news->delete();

        return redirect()->route('admin.news.index')
            ->with('success', 'Berita berhasil dihapus.');
    }

    /**
     * Display the public list of news articles.
     */
    public function showPublicList(Request $request): Response
    {
        $query = News::with('author')
            ->where('status', 'Published');

        if ($request->filled('search')) {
            $search = $request->input('search');
            $query->where(function ($q) use ($search) {
                $q->where('title', 'like', "%{$search}%")
                    ->orWhere('content', 'like', "%{$search}%");
            });
        }

        $news = $query->orderBy('published_at', 'desc')
            ->paginate(9)
            ->withQueryString();

        return Inertia::render('berita/index', [
            'news' => $news,
            'filters' => $request->only(['search']),
        ]);
    }

    /**
     * Display a specific published news article.
     */
    public function showPublicDetail($slug): Response
    {
        $article = News::with('author')
            ->where('slug', $slug)
            ->where('status', 'Published')
            ->firstOrFail();

        return Inertia::render('berita/show', [
            'article' => $article,
        ]);
    }

    /**
     * Upload an image for news body content.
     */
    public function uploadImage(Request $request)
    {
        $request->validate([
            'image' => 'required|image|mimes:jpeg,png,jpg,gif,svg,webp|max:5120',
        ]);

        if ($request->hasFile('image')) {
            $path = $request->file('image')->store('news_images', 'public');
            return response()->json([
                'url' => '/storage/' . $path,
            ]);
        }

        return response()->json(['error' => 'File tidak ditemukan.'], 400);
    }

    /**
     * Get list of existing uploaded body images.
     */
    private function getExistingImages(): array
    {
        $directory = storage_path('app/public/news_images');
        if (!is_dir($directory)) {
            return [];
        }

        $files = scandir($directory);
        $images = [];

        foreach ($files as $file) {
            if ($file !== '.' && $file !== '..' && in_array(strtolower(pathinfo($file, PATHINFO_EXTENSION)), ['jpeg', 'jpg', 'png', 'gif', 'svg', 'webp'])) {
                $images[] = '/storage/news_images/' . $file;
            }
        }

        // Sort by modified time descending (newest first)
        usort($images, function ($a, $b) {
            $fileA = storage_path('app/public/news_images/' . basename($a));
            $fileB = storage_path('app/public/news_images/' . basename($b));
            
            $timeA = file_exists($fileA) ? filemtime($fileA) : 0;
            $timeB = file_exists($fileB) ? filemtime($fileB) : 0;
            
            return $timeB <=> $timeA;
        });

        return $images;
    }
}
