<?php

namespace App\Http\Controllers;

use App\Models\Download;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;

class DownloadController extends Controller
{
    /**
     * Display a listing of files on the public download center page.
     */
    public function showPublic(Request $request): Response
    {
        $query = Download::query();

        if ($request->filled('search')) {
            $search = $request->input('search');
            $query->where(function ($q) use ($search) {
                $q->where('title', 'like', "%{$search}%")
                  ->orWhere('description', 'like', "%{$search}%");
            });
        }

        $downloads = $query->orderBy('created_at', 'desc')
            ->orderBy('id', 'desc')
            ->paginate(10)
            ->withQueryString();

        return Inertia::render('download/index', [
            'downloads' => $downloads,
            'filters' => $request->only(['search']),
        ]);
    }

    /**
     * Download the file and increment the download counter.
     */
    public function downloadFile($id)
    {
        $download = Download::findOrFail($id);
        
        $download->increment('download_count');

        $relativePath = str_replace('/storage/', '', $download->file_path);

        if (!Storage::disk('public')->exists($relativePath)) {
            abort(404, 'File tidak ditemukan di server.');
        }

        $originalExtension = pathinfo($relativePath, PATHINFO_EXTENSION);
        $downloadName = $download->title . '.' . $originalExtension;

        return Storage::disk('public')->download($relativePath, $downloadName);
    }

    /**
     * Display a listing of downloads in the admin dashboard panel.
     */
    public function index(Request $request): Response
    {
        $query = Download::query();

        if ($request->filled('search')) {
            $search = $request->input('search');
            $query->where(function ($q) use ($search) {
                $q->where('title', 'like', "%{$search}%")
                  ->orWhere('description', 'like', "%{$search}%");
            });
        }

        $downloads = $query->orderBy('created_at', 'desc')
            ->orderBy('id', 'desc')
            ->paginate(10)
            ->withQueryString();

        return Inertia::render('downloads/index', [
            'downloads' => $downloads,
            'filters' => $request->only(['search']),
        ]);
    }

    /**
     * Show the form for creating a new download entry.
     */
    public function create(): Response
    {
        return Inertia::render('downloads/create');
    }

    /**
     * Store a newly created download entry in storage.
     */
    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'nullable|string|max:5000',
            'file' => 'required|file|max:20480', // limit to 20MB
        ]);

        $data = [
            'title' => $validated['title'],
            'description' => $validated['description'] ?? null,
            'download_count' => 0,
        ];

        if ($request->hasFile('file')) {
            $file = $request->file('file');
            
            // Format file size nicely
            $bytes = $file->getSize();
            if ($bytes >= 1048576) {
                $fileSize = number_format($bytes / 1048576, 2) . ' MB';
            } elseif ($bytes >= 1024) {
                $fileSize = number_format($bytes / 1024, 2) . ' KB';
            } else {
                $fileSize = $bytes . ' Bytes';
            }
            
            $path = $file->store('downloads', 'public');
            $data['file_path'] = '/storage/' . $path;
            $data['file_size'] = $fileSize;
        }

        Download::create($data);

        return redirect()->route('admin.downloads.index')
            ->with('success', 'File baru berhasil ditambahkan.');
    }

    /**
     * Show the form for editing the specified download entry.
     */
    public function edit($id): Response
    {
        $download = Download::findOrFail($id);

        return Inertia::render('downloads/edit', [
            'download' => $download,
        ]);
    }

    /**
     * Update the specified download entry in storage.
     */
    public function update(Request $request, $id): RedirectResponse
    {
        $download = Download::findOrFail($id);

        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'nullable|string|max:5000',
            'file' => 'nullable|file|max:20480', // limit to 20MB
        ]);

        $data = [
            'title' => $validated['title'],
            'description' => $validated['description'] ?? null,
        ];

        if ($request->hasFile('file')) {
            // Delete old file
            if ($download->file_path) {
                $oldPath = str_replace('/storage/', '', $download->file_path);
                Storage::disk('public')->delete($oldPath);
            }

            $file = $request->file('file');
            
            // Format file size
            $bytes = $file->getSize();
            if ($bytes >= 1048576) {
                $fileSize = number_format($bytes / 1048576, 2) . ' MB';
            } elseif ($bytes >= 1024) {
                $fileSize = number_format($bytes / 1024, 2) . ' KB';
            } else {
                $fileSize = $bytes . ' Bytes';
            }
            
            $path = $file->store('downloads', 'public');
            $data['file_path'] = '/storage/' . $path;
            $data['file_size'] = $fileSize;
        }

        $download->update($data);

        return redirect()->route('admin.downloads.index')
            ->with('success', 'File berhasil diperbarui.');
    }

    /**
     * Remove the specified download entry from storage.
     */
    public function destroy($id): RedirectResponse
    {
        $download = Download::findOrFail($id);

        if ($download->file_path) {
            $filePath = str_replace('/storage/', '', $download->file_path);
            Storage::disk('public')->delete($filePath);
        }

        $download->delete();

        return redirect()->route('admin.downloads.index')
            ->with('success', 'File berhasil dihapus.');
    }
}
