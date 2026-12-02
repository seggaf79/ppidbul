<?php

namespace App\Http\Controllers;

use App\Models\PublicInformationObjection;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;

class PublicInformationObjectionController extends Controller
{
    /**
     * Display a listing of objections for administrators.
     */
    public function index(Request $request): Response
    {
        $query = PublicInformationObjection::query();

        // Simple search by name or registration numbers
        if ($request->filled('search')) {
            $search = $request->input('search');
            $query->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                    ->orWhere('reg_number', 'like', "%{$search}%")
                    ->orWhere('request_reg_number', 'like', "%{$search}%");
            });
        }

        // Filter by status
        if ($request->filled('status')) {
            $query->where('status', $request->input('status'));
        }

        // Filter by month
        if ($request->filled('month')) {
            $query->whereMonth('created_at', $request->input('month'));
        }

        // Filter by year
        if ($request->filled('year')) {
            $query->whereYear('created_at', $request->input('year'));
        }

        $objections = $query->orderBy('created_at', 'desc')->paginate(10)->withQueryString();

        return Inertia::render('keberatan/index', [
            'objections' => $objections,
            'filters' => $request->only(['search', 'status', 'month', 'year']),
        ]);
    }

    /**
     * Show the public objection creation form.
     */
    public function create(): Response
    {
        return Inertia::render('keberatan/create');
    }

    /**
     * Store a newly created public objection.
     */
    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'request_reg_number' => 'required|string|max:255',
            'info_purpose' => 'required|string',
            'name' => 'required|string|max:255',
            'address' => 'required|string',
            'phone' => 'required|string|max:25',
            'email' => 'required|email|max:255',
            'occupation' => 'required|string|max:255',
            'proxy_name' => 'nullable|string|max:255',
            'proxy_address' => 'nullable|string',
            'proxy_phone' => 'nullable|string|max:25',
            'proxy_letter' => 'nullable|file|mimes:jpeg,png,pdf|max:2048',
            'reasons' => 'required|array|min:1',
            'reasons.*' => 'string',
            'case_position' => 'required|string',
            'signature' => 'required|string', // Base64 signature
        ]);

        // Process File Upload
        if ($request->hasFile('proxy_letter')) {
            $path = $request->file('proxy_letter')->store('proxy_letters', 'public');
            $validated['proxy_letter_path'] = $path;
        }

        // Process Signature Base64 Image
        if ($request->filled('signature')) {
            $signatureData = $request->input('signature');
            if (preg_match('/^data:image\/(\w+);base64,/', $signatureData, $type)) {
                $data = substr($signatureData, strpos($signatureData, ',') + 1);
                $data = base64_decode($data);

                // Ensure signatures directory exists
                if (! Storage::disk('public')->exists('signatures')) {
                    Storage::disk('public')->makeDirectory('signatures');
                }

                $filename = 'signatures/'.uniqid().'.png';
                Storage::disk('public')->put($filename, $data);
                $validated['signature_path'] = $filename;
            }
        }

        // Remove input fields that do not map to database columns
        unset($validated['proxy_letter']);
        unset($validated['signature']);

        // Create Objection
        $objection = PublicInformationObjection::create($validated);

        return redirect()->route('keberatan.lacak.show', $objection->reg_number)
            ->with('success', 'Keberatan informasi Anda berhasil diajukan dengan nomor pengajuan: '.$objection->reg_number);
    }

    /**
     * Show details of a specific objection for administrators.
     */
    public function show($id): Response
    {
        $objection = PublicInformationObjection::findOrFail($id);
        $objection->append(['signature_url', 'proxy_letter_url', 'accepted_by_officer']);

        return Inertia::render('keberatan/show', [
            'objectionDetails' => $objection,
        ]);
    }

    /**
     * Show edit form for administrators.
     */
    public function edit($id): Response
    {
        $objection = PublicInformationObjection::findOrFail($id);
        $objection->append(['signature_url', 'proxy_letter_url', 'accepted_by_officer']);

        $officers = User::whereIn('role', ['super_admin', 'admin'])
            ->orderBy('name')
            ->get(['id', 'name', 'role']);

        return Inertia::render('keberatan/edit', [
            'objectionDetails' => $objection,
            'officers' => $officers,
        ]);
    }

    /**
     * Update a specific objection for administrators.
     */
    public function update(Request $request, $id): RedirectResponse
    {
        $objection = PublicInformationObjection::findOrFail($id);

        $validated = $request->validate([
            'request_reg_number' => 'required|string|max:255',
            'info_purpose' => 'required|string',
            'name' => 'required|string|max:255',
            'address' => 'required|string',
            'phone' => 'required|string|max:25',
            'email' => 'required|email|max:255',
            'occupation' => 'required|string|max:255',
            'proxy_name' => 'nullable|string|max:255',
            'proxy_address' => 'nullable|string',
            'proxy_phone' => 'nullable|string|max:25',
            'reasons' => 'required|array|min:1',
            'reasons.*' => 'string',
            'case_position' => 'required|string',
            'status' => 'required|string|in:Diterima,Diproses,Ditolak,Selesai',
            'rejection_reason' => 'required_if:status,Ditolak|nullable|string',
            'accepted_by_id' => 'nullable|exists:users,id',
        ]);

        $objection->update($validated);

        return redirect()->route('admin.keberatan.show', $objection->id)
            ->with('success', 'Pengajuan keberatan berhasil diperbarui.');
    }

    /**
     * Delete an objection.
     */
    public function destroy($id): RedirectResponse
    {
        $objection = PublicInformationObjection::findOrFail($id);

        // Delete files
        if ($objection->proxy_letter_path) {
            Storage::disk('public')->delete($objection->proxy_letter_path);
        }
        if ($objection->signature_path) {
            Storage::disk('public')->delete($objection->signature_path);
        }

        $objection->delete();

        return redirect()->route('admin.keberatan.index')
            ->with('success', 'Pengajuan keberatan berhasil dihapus.');
    }

    /**
     * Public page to search and track objection status.
     */
    public function track(): Response
    {
        return Inertia::render('keberatan/track');
    }

    /**
     * Public page showing details of a tracked objection.
     */
    public function trackShow($reg_number): Response
    {
        $objection = PublicInformationObjection::where('reg_number', $reg_number)->firstOrFail();
        $objection->append(['signature_url', 'proxy_letter_url', 'accepted_by_officer']);

        return Inertia::render('keberatan/track-show', [
            'objectionDetails' => $objection,
        ]);
    }

    /**
     * Print a landscape report of objections based on filters.
     */
    public function printLaporan(Request $request)
    {
        $query = PublicInformationObjection::query();

        // Apply filters
        if ($request->filled('search')) {
            $search = $request->input('search');
            $query->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                    ->orWhere('reg_number', 'like', "%{$search}%")
                    ->orWhere('request_reg_number', 'like', "%{$search}%");
            });
        }

        if ($request->filled('status')) {
            $query->where('status', $request->input('status'));
        }

        if ($request->filled('month')) {
            $query->whereMonth('created_at', $request->input('month'));
        }

        if ($request->filled('year')) {
            $query->whereYear('created_at', $request->input('year'));
        }

        $objections = $query->orderBy('created_at', 'asc')->get();

        // Convert month to Indonesian name
        $monthName = null;
        if ($request->filled('month')) {
            $months = [
                1 => 'Januari', 2 => 'Februari', 3 => 'Maret', 4 => 'April',
                5 => 'Mei', 6 => 'Juni', 7 => 'Juli', 8 => 'Agustus',
                9 => 'September', 10 => 'Oktober', 11 => 'November', 12 => 'Desember',
            ];
            $monthName = $months[(int) $request->input('month')] ?? null;
        }

        $year = $request->input('year');
        $status = $request->input('status');

        $pdf = \Barryvdh\DomPDF\Facade\Pdf::loadView('keberatan.laporan-print', compact('objections', 'monthName', 'year', 'status'))
            ->setPaper('a4', 'landscape');

        return $pdf->download('laporan-keberatan-informasi.pdf');
    }

    /**
     * Show the admin objection creation form.
     */
    public function adminCreate(): Response
    {
        return Inertia::render('keberatan/admin-create');
    }

    /**
     * Store a newly created objection from admin area.
     */
    public function adminStore(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'request_reg_number' => 'required|string|max:255',
            'info_purpose' => 'required|string',
            'name' => 'required|string|max:255',
            'address' => 'required|string',
            'phone' => 'required|string|max:25',
            'email' => 'required|email|max:255',
            'occupation' => 'required|string|max:255',
            'proxy_name' => 'nullable|string|max:255',
            'proxy_address' => 'nullable|string',
            'proxy_phone' => 'nullable|string|max:25',
            'proxy_letter' => 'nullable|file|mimes:jpeg,png,pdf|max:2048',
            'reasons' => 'required|array|min:1',
            'reasons.*' => 'string',
            'case_position' => 'required|string',
            'signature' => 'required|string',
        ]);

        if ($request->hasFile('proxy_letter')) {
            $path = $request->file('proxy_letter')->store('proxy_letters', 'public');
            $validated['proxy_letter_path'] = $path;
        }

        if ($request->filled('signature')) {
            $signatureData = $request->input('signature');
            if (preg_match('/^data:image\/(\w+);base64,/', $signatureData, $type)) {
                $data = substr($signatureData, strpos($signatureData, ',') + 1);
                $data = base64_decode($data);

                if (! Storage::disk('public')->exists('signatures')) {
                    Storage::disk('public')->makeDirectory('signatures');
                }

                $filename = 'signatures/'.uniqid().'.png';
                Storage::disk('public')->put($filename, $data);
                $validated['signature_path'] = $filename;
            }
        }

        unset($validated['proxy_letter']);
        unset($validated['signature']);

        $objection = PublicInformationObjection::create($validated);

        return redirect()->route('admin.keberatan.show', $objection->id)
            ->with('success', 'Pengajuan keberatan baru berhasil ditambahkan.');
    }

    /**
     * Download individual PDF formulir for objections.
     */
    public function downloadPdfFormulir($id)
    {
        $objection = PublicInformationObjection::findOrFail($id);
        $objection->append(['signature_url', 'proxy_letter_url', 'accepted_by_officer']);
        
        $pdf = \Barryvdh\DomPDF\Facade\Pdf::loadView('keberatan.formulir-pdf', compact('objection'))
            ->setPaper('a4', 'portrait');

        return $pdf->download('formulir-keberatan-' . $objection->reg_number . '.pdf');
    }

    /**
     * Public download individual PDF formulir for objections.
     */
    public function publicDownloadPdfFormulir($reg_number)
    {
        $objection = PublicInformationObjection::where('reg_number', $reg_number)->firstOrFail();
        $objection->append(['signature_url', 'proxy_letter_url', 'accepted_by_officer']);
        
        $pdf = \Barryvdh\DomPDF\Facade\Pdf::loadView('keberatan.formulir-pdf', compact('objection'))
            ->setPaper('a4', 'portrait');

        return $pdf->download('formulir-keberatan-' . $objection->reg_number . '.pdf');
    }
}
