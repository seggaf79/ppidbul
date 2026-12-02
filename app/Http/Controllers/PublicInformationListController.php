<?php

namespace App\Http\Controllers;

use App\Enums\UserRole;
use App\Models\PublicInformationList;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;

class PublicInformationListController extends Controller
{
    /**
     * Display a listing of DIP.
     */
    public function index(Request $request): Response
    {
        $user = $request->user();
        $query = PublicInformationList::query();

        // Access boundary: OPD users can only see their own OPD's DIPs
        if ($user->role === UserRole::OPD) {
            $query->whereHas('user', function ($q) use ($user) {
                $q->where('opd_id', $user->opd_id);
            });
        } else {
            // Super Admin can filter by OPD
            if ($request->filled('opd')) {
                $query->where('opd', $request->input('opd'));
            }
        }

        // Filter by Year
        if ($request->filled('year')) {
            $query->where('year', $request->input('year'));
        }

        // Search
        if ($request->filled('search')) {
            $search = $request->input('search');
            $query->where(function ($q) use ($search) {
                $q->where('info_summary', 'like', "%{$search}%")
                    ->orWhere('managing_officer', 'like', "%{$search}%")
                    ->orWhere('responsible_person', 'like', "%{$search}%");
            });
        }

        $items = $query->orderBy('year', 'desc')
            ->orderBy('created_at', 'desc')
            ->paginate(10)
            ->withQueryString();

        // Get distinct OPD list for super_admin filter dropdown
        $opdList = [];
        if ($user->role === UserRole::SUPER_ADMIN) {
            $opdList = User::where('role', UserRole::OPD)
                ->whereNotNull('opd')
                ->distinct()
                ->pluck('opd')
                ->toArray();
            
            // Add custom OPDs from existing DIP records in case they were typed manually
            $existingDIPOpds = PublicInformationList::distinct()->pluck('opd')->toArray();
            $opdList = array_unique(array_merge($opdList, $existingDIPOpds));
            sort($opdList);
        }

        return Inertia::render('dip/index', [
            'items' => $items,
            'filters' => $request->only(['search', 'year', 'opd']),
            'opdList' => $opdList,
        ]);
    }

    /**
     * Show the form for creating a new DIP entry.
     */
    public function create(Request $request): Response
    {
        $user = $request->user();
        $opdList = [];

        if ($user->role === UserRole::SUPER_ADMIN) {
            $opdList = User::where('role', UserRole::OPD)
                ->whereNotNull('opd')
                ->distinct()
                ->pluck('opd')
                ->toArray();
            sort($opdList);
        }

        return Inertia::render('dip/create', [
            'opdList' => $opdList,
            'defaultOpd' => $user->opd,
        ]);
    }

    /**
     * Store a newly created DIP entry in storage.
     */
    public function store(Request $request): RedirectResponse
    {
        $user = $request->user();

        $validated = $request->validate([
            'info_summary' => 'required|string',
            'info_type' => 'required|string|in:Informasi Berkala,Informasi Setiap Saat,Informasi Serta Merta',
            'managing_officer' => 'required|string|max:255',
            'responsible_person' => 'required|string|max:255',
            'creation_place_time' => 'required|string|max:255',
            'available_format' => 'required|string|in:Cetak,Rekam,Online',
            'retention_period' => 'required|string|max:255',
            'document' => 'required|file|mimes:pdf,doc,docx,xls,xlsx,zip,rar,png,jpg,jpeg|max:20480',
            'year' => 'required|integer|min:1900|max:2100',
            'opd' => $user->role === UserRole::SUPER_ADMIN ? 'required|string|max:255' : 'nullable|string',
        ]);

        // Access boundary enforcement
        if ($user->role === UserRole::OPD) {
            $validated['opd'] = $user->opd;
        }

        if ($request->hasFile('document')) {
            $path = $request->file('document')->store('dip_documents', 'public');
            $validated['document_path'] = $path;
        }

        unset($validated['document']);
        $validated['user_id'] = $user->id;

        PublicInformationList::create($validated);

        return redirect()->route('admin.dip.index')
            ->with('success', 'Daftar Informasi Publik berhasil ditambahkan.');
    }

    /**
     * Show the form for editing the specified DIP entry.
     */
    public function edit(Request $request, $id): Response
    {
        $user = $request->user();
        $item = PublicInformationList::findOrFail($id);

        // Access boundary enforcement
        if ($user->role === UserRole::OPD) {
            $itemUser = $item->user;
            if (!$itemUser || $itemUser->opd_id !== $user->opd_id) {
                abort(403, 'Anda tidak memiliki hak akses untuk mengubah DIP OPD lain.');
            }
        }

        $opdList = [];
        if ($user->role === UserRole::SUPER_ADMIN) {
            $opdList = User::where('role', UserRole::OPD)
                ->whereNotNull('opd')
                ->distinct()
                ->pluck('opd')
                ->toArray();
            sort($opdList);
        }

        return Inertia::render('dip/edit', [
            'item' => $item,
            'opdList' => $opdList,
        ]);
    }

    /**
     * Update the specified DIP entry in storage.
     */
    public function update(Request $request, $id): RedirectResponse
    {
        $user = $request->user();
        $item = PublicInformationList::findOrFail($id);

        // Access boundary enforcement
        if ($user->role === UserRole::OPD) {
            $itemUser = $item->user;
            if (!$itemUser || $itemUser->opd_id !== $user->opd_id) {
                abort(403, 'Anda tidak memiliki hak akses untuk mengubah DIP OPD lain.');
            }
        }

        $validated = $request->validate([
            'info_summary' => 'required|string',
            'info_type' => 'required|string|in:Informasi Berkala,Informasi Setiap Saat,Informasi Serta Merta',
            'managing_officer' => 'required|string|max:255',
            'responsible_person' => 'required|string|max:255',
            'creation_place_time' => 'required|string|max:255',
            'available_format' => 'required|string|in:Cetak,Rekam,Online',
            'retention_period' => 'required|string|max:255',
            'document' => 'nullable|file|mimes:pdf,doc,docx,xls,xlsx,zip,rar,png,jpg,jpeg|max:20480',
            'year' => 'required|integer|min:1900|max:2100',
            'opd' => $user->role === UserRole::SUPER_ADMIN ? 'required|string|max:255' : 'nullable|string',
        ]);

        if ($user->role === UserRole::OPD) {
            $validated['opd'] = $user->opd;
        }

        if ($request->hasFile('document')) {
            // Delete old file
            if ($item->document_path) {
                Storage::disk('public')->delete($item->document_path);
            }
            $path = $request->file('document')->store('dip_documents', 'public');
            $validated['document_path'] = $path;
        }

        unset($validated['document']);

        $item->update($validated);

        return redirect()->route('admin.dip.index')
            ->with('success', 'Daftar Informasi Publik berhasil diperbarui.');
    }

    /**
     * Remove the specified DIP entry from storage.
     */
    public function destroy(Request $request, $id): RedirectResponse
    {
        $user = $request->user();
        $item = PublicInformationList::findOrFail($id);

        // Access boundary enforcement
        if ($user->role === UserRole::OPD) {
            $itemUser = $item->user;
            if (!$itemUser || $itemUser->opd_id !== $user->opd_id) {
                abort(403, 'Anda tidak memiliki hak akses untuk menghapus DIP OPD lain.');
            }
        }

        if ($item->document_path) {
            Storage::disk('public')->delete($item->document_path);
        }

        $item->delete();

        return redirect()->route('admin.dip.index')
            ->with('success', 'Daftar Informasi Publik berhasil dihapus.');
    }

    /**
     * Print report based on filters.
     */
    public function printLaporan(Request $request)
    {
        $user = $request->user();
        $query = PublicInformationList::query();

        // Enforce OPD boundaries
        $selectedOpd = null;
        if ($user->role === UserRole::OPD) {
            $selectedOpd = $user->opd;
            $query->whereHas('user', function ($q) use ($user) {
                $q->where('opd_id', $user->opd_id);
            });
        } else {
            if ($request->filled('opd')) {
                $selectedOpd = $request->input('opd');
                $query->where('opd', $selectedOpd);
            }
        }

        $year = $request->input('year');
        if ($year) {
            $query->where('year', $year);
        }

        $items = $query->orderBy('info_type', 'asc')
            ->orderBy('created_at', 'asc')
            ->get();

        $pdf = \Barryvdh\DomPDF\Facade\Pdf::loadView('dip.laporan-print', [
            'items' => $items,
            'year' => $year,
            'opd' => $selectedOpd,
        ])->setPaper('a4', 'landscape');

        return $pdf->download('laporan-daftar-informasi-publik.pdf');
    }

    /**
     * Display the public DIP listing with all categories.
     */
    public function showPublicAll(Request $request): Response
    {
        $query = PublicInformationList::query();

        if ($request->filled('info_type')) {
            $query->where('info_type', $request->input('info_type'));
        }

        if ($request->filled('opd')) {
            $query->where('opd', $request->input('opd'));
        }

        if ($request->filled('year')) {
            $query->where('year', $request->input('year'));
        }

        if ($request->filled('search')) {
            $search = $request->input('search');
            $query->where(function ($q) use ($search) {
                $q->where('info_summary', 'like', "%{$search}%")
                    ->orWhere('managing_officer', 'like', "%{$search}%")
                    ->orWhere('responsible_person', 'like', "%{$search}%");
            });
        }

        $items = $query->orderBy('year', 'desc')
            ->orderBy('created_at', 'desc')
            ->paginate(10)
            ->withQueryString();

        $opdList = PublicInformationList::distinct()->orderBy('opd')->pluck('opd')->toArray();
        $yearList = PublicInformationList::distinct()->orderBy('year', 'desc')->pluck('year')->toArray();

        return Inertia::render('dip/public-index', [
            'items' => $items,
            'filters' => $request->only(['search', 'info_type', 'opd', 'year']),
            'opdList' => $opdList,
            'yearList' => $yearList,
            'title' => 'Daftar Informasi Publik',
            'category' => 'all',
        ]);
    }

    /**
     * Display the public DIP listing for Informasi Berkala.
     */
    public function showPublicBerkala(Request $request): Response
    {
        return $this->showPublicCategory($request, 'Informasi Berkala', 'dip/public-berkala', 'Daftar Informasi Berkala');
    }

    /**
     * Display the public DIP listing for Informasi Serta Merta.
     */
    public function showPublicSertaMerta(Request $request): Response
    {
        return $this->showPublicCategory($request, 'Informasi Serta Merta', 'dip/public-serta-merta', 'Daftar Informasi Serta Merta');
    }

    /**
     * Display the public DIP listing for Informasi Setiap Saat.
     */
    public function showPublicSetiapSaat(Request $request): Response
    {
        return $this->showPublicCategory($request, 'Informasi Setiap Saat', 'dip/public-setiap-saat', 'Daftar Informasi Setiap Saat');
    }

    protected function showPublicCategory(Request $request, string $infoType, string $view, string $title): Response
    {
        $query = PublicInformationList::query()->where('info_type', $infoType);

        if ($request->filled('opd')) {
            $query->where('opd', $request->input('opd'));
        }

        if ($request->filled('year')) {
            $query->where('year', $request->input('year'));
        }

        if ($request->filled('search')) {
            $search = $request->input('search');
            $query->where(function ($q) use ($search) {
                $q->where('info_summary', 'like', "%{$search}%")
                    ->orWhere('managing_officer', 'like', "%{$search}%")
                    ->orWhere('responsible_person', 'like', "%{$search}%");
            });
        }

        $items = $query->orderBy('year', 'desc')
            ->orderBy('created_at', 'desc')
            ->paginate(10)
            ->withQueryString();

        $opdList = PublicInformationList::where('info_type', $infoType)->distinct()->orderBy('opd')->pluck('opd')->toArray();
        $yearList = PublicInformationList::where('info_type', $infoType)->distinct()->orderBy('year', 'desc')->pluck('year')->toArray();

        return Inertia::render($view, [
            'items' => $items,
            'filters' => $request->only(['search', 'opd', 'year']),
            'opdList' => $opdList,
            'yearList' => $yearList,
            'title' => $title,
            'category' => $infoType,
        ]);
    }
}
