<?php

namespace App\Http\Controllers;

use App\Models\Slide;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;

class SlideController extends Controller
{
    /**
     * Display a listing of homepage slides.
     */
    public function index(): Response
    {
        $slides = Slide::orderBy('sort_order', 'asc')->get();

        return Inertia::render('slides/index', [
            'slides' => $slides,
        ]);
    }

    /**
     * Show the form for creating a new homepage slide.
     */
    public function create(): Response
    {
        return Inertia::render('slides/create');
    }

    /**
     * Store a newly created homepage slide in storage.
     */
    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
            'button_text' => 'nullable|string|max:255',
            'button_link' => 'nullable|string|max:255',
            'sort_order' => 'required|integer|min:0',
            'is_active' => 'required|boolean',
            'image' => 'required|image|mimes:jpeg,png,jpg,gif,svg,webp|max:5120',
        ]);

        $data = $validated;
        unset($data['image']);

        if ($request->hasFile('image')) {
            $path = $request->file('image')->store('slides', 'public');
            $data['image_path'] = '/storage/' . $path;
        }

        Slide::create($data);

        return redirect()->route('admin.slides.index')
            ->with('success', 'Slide baru berhasil ditambahkan.');
    }

    /**
     * Show the form for editing the specified homepage slide.
     */
    public function edit($id): Response
    {
        $slide = Slide::findOrFail($id);

        return Inertia::render('slides/edit', [
            'slide' => $slide,
        ]);
    }

    /**
     * Update the specified homepage slide in storage.
     */
    public function update(Request $request, $id): RedirectResponse
    {
        $slide = Slide::findOrFail($id);

        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
            'button_text' => 'nullable|string|max:255',
            'button_link' => 'nullable|string|max:255',
            'sort_order' => 'required|integer|min:0',
            'is_active' => 'required|boolean',
            'image' => 'nullable|image|mimes:jpeg,png,jpg,gif,svg,webp|max:5120',
        ]);

        $data = $validated;
        unset($data['image']);

        if ($request->hasFile('image')) {
            // Delete old banner image from disk
            if ($slide->image_path) {
                $oldPath = str_replace('/storage/', '', $slide->image_path);
                Storage::disk('public')->delete($oldPath);
            }
            
            $path = $request->file('image')->store('slides', 'public');
            $data['image_path'] = '/storage/' . $path;
        }

        $slide->update($data);

        return redirect()->route('admin.slides.index')
            ->with('success', 'Slide berhasil diperbarui.');
    }

    /**
     * Remove the specified homepage slide from storage.
     */
    public function destroy($id): RedirectResponse
    {
        $slide = Slide::findOrFail($id);

        if ($slide->image_path) {
            $path = str_replace('/storage/', '', $slide->image_path);
            Storage::disk('public')->delete($path);
        }

        $slide->delete();

        return redirect()->route('admin.slides.index')
            ->with('success', 'Slide berhasil dihapus.');
    }
}
