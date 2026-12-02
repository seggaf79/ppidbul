<?php

namespace App\Http\Controllers;

use App\Models\Opd;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class OpdController extends Controller
{
    /**
     * Display a listing of the OPDs.
     */
    public function index(Request $request): Response
    {
        $query = Opd::query();

        // Search by name or abbreviation (singkatan)
        if ($request->filled('search')) {
            $search = $request->input('search');
            $query->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                    ->orWhere('singkatan', 'like', "%{$search}%");
            });
        }

        $opds = $query->orderBy('name', 'asc')->paginate(10)->withQueryString();

        return Inertia::render('opd/index', [
            'opds' => $opds,
            'filters' => $request->only(['search']),
        ]);
    }

    /**
     * Show the form for creating a new OPD.
     */
    public function create(): Response
    {
        return Inertia::render('opd/create');
    }

    /**
     * Store a newly created OPD in storage.
     */
    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255|unique:opds,name',
            'singkatan' => 'nullable|string|max:50',
        ]);

        Opd::create($validated);

        return redirect()->route('admin.opds.index')
            ->with('success', 'OPD berhasil ditambahkan.');
    }

    /**
     * Show the form for editing the specified OPD.
     */
    public function edit($id): Response
    {
        $opd = Opd::findOrFail($id);

        return Inertia::render('opd/edit', [
            'opd' => $opd,
        ]);
    }

    /**
     * Update the specified OPD in storage.
     */
    public function update(Request $request, $id): RedirectResponse
    {
        $opd = Opd::findOrFail($id);

        $validated = $request->validate([
            'name' => 'required|string|max:255|unique:opds,name,' . $opd->id,
            'singkatan' => 'nullable|string|max:50',
        ]);

        $opd->update($validated);

        // Keep users' text field in sync for backward compatibility
        User::where('opd_id', $opd->id)->update([
            'opd' => $opd->name
        ]);

        return redirect()->route('admin.opds.index')
            ->with('success', 'Data OPD berhasil diperbarui.');
    }

    /**
     * Remove the specified OPD from storage.
     */
    public function destroy($id): RedirectResponse
    {
        $opd = Opd::findOrFail($id);

        // Note: opd_id in users table will be set to null on delete due to migration constraint
        $opd->delete();

        return redirect()->route('admin.opds.index')
            ->with('success', 'OPD berhasil dihapus.');
    }
}
