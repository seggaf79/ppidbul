<?php

namespace App\Http\Controllers;

use App\Models\PublicInformationRequest;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;

class PublicInformationRequestController extends Controller
{
    /**
     * Display a listing of requests for administrators.
     */
    public function index(Request $request): Response
    {
        $query = PublicInformationRequest::query();

        // Simple search by name or registration number
        if ($request->filled('search')) {
            $search = $request->input('search');
            $query->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                    ->orWhere('reg_number', 'like', "%{$search}%");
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

        $requests = $query->orderBy('created_at', 'desc')->paginate(10)->withQueryString();

        return Inertia::render('permohonan/index', [
            'requests' => $requests,
            'filters' => $request->only(['search', 'status', 'month', 'year']),
        ]);
    }

    /**
     * Print a landscape report of requests based on filters.
     */
    public function printLaporan(Request $request)
    {
        $query = PublicInformationRequest::query();

        // Simple search by name or registration number
        if ($request->filled('search')) {
            $search = $request->input('search');
            $query->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                    ->orWhere('reg_number', 'like', "%{$search}%");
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

        $requests = $query->orderBy('created_at', 'asc')->get();

        // Convert month to Indonesian month name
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

        $pdf = \Barryvdh\DomPDF\Facade\Pdf::loadView('permohonan.laporan-print', compact('requests', 'monthName', 'year', 'status'))
            ->setPaper('a4', 'landscape');

        return $pdf->download('laporan-permohonan-informasi.pdf');
    }

    /**
     * Show the public request creation form.
     */
    public function create(): Response
    {
        return Inertia::render('permohonan/create');
    }

    /**
     * Store a newly created public request.
     */
    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'address' => 'required|string',
            'phone' => 'required|string|max:25',
            'email' => 'required|email|max:255',
            'occupation' => 'required|string|max:255',
            'info_details' => 'required|string',
            'info_purpose' => 'required|string',
            'obtain_method' => 'required|string|in:Melihat/Membaca/Mendengarkan/Mencatat,Mendapatkan Salinan Informasi (Hard Copy/Soft Copy)',
            'copy_format' => 'required_if:obtain_method,Mendapatkan Salinan Informasi (Hard Copy/Soft Copy)|nullable|string|in:Mengambil Langsung,Kurir,Pos,E-mail',
            'identity_proof' => 'required|file|mimes:jpeg,png,pdf|max:2048',
            'signature' => 'required|string', // Base64 data URI from canvas signature
        ]);

        // Process File Upload
        if ($request->hasFile('identity_proof')) {
            $path = $request->file('identity_proof')->store('identity_proofs', 'public');
            $validated['identity_proof_path'] = $path;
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
        unset($validated['identity_proof']);
        unset($validated['signature']);

        // Create Request (Nomor Pendaftaran will be auto-generated in booted boot method)
        $infoRequest = PublicInformationRequest::create($validated);

        return redirect()->route('permohonan.lacak.show', $infoRequest->reg_number)
            ->with('success', 'Permohonan informasi Anda berhasil diajukan dengan nomor pendaftaran: '.$infoRequest->reg_number);
    }

    /**
     * Show details of a specific request for administrators.
     */
    public function show($id): Response
    {
        $request = PublicInformationRequest::findOrFail($id);

        // Append URL helper attributes
        $request->append(['identity_proof_url', 'signature_url']);

        return Inertia::render('permohonan/show', [
            'requestDetails' => $request,
        ]);
    }

    /**
     * Show edit form for administrators.
     */
    public function edit($id): Response
    {
        $request = PublicInformationRequest::findOrFail($id);
        $request->append(['identity_proof_url', 'signature_url']);

        $officers = User::whereIn('role', ['super_admin', 'admin'])
            ->orderBy('name')
            ->get(['id', 'name', 'role']);

        return Inertia::render('permohonan/edit', [
            'requestDetails' => $request,
            'officers' => $officers,
        ]);
    }

    /**
     * Update a specific request (mainly status and rejection reason) for administrators.
     */
    public function update(Request $request, $id): RedirectResponse
    {
        $infoRequest = PublicInformationRequest::findOrFail($id);

        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'address' => 'required|string',
            'phone' => 'required|string|max:25',
            'email' => 'required|email|max:255',
            'occupation' => 'required|string|max:255',
            'info_details' => 'required|string',
            'info_purpose' => 'required|string',
            'obtain_method' => 'required|string|in:Melihat/Membaca/Mendengarkan/Mencatat,Mendapatkan Salinan Informasi (Hard Copy/Soft Copy)',
            'copy_format' => 'required_if:obtain_method,Mendapatkan Salinan Informasi (Hard Copy/Soft Copy)|nullable|string|in:Mengambil Langsung,Kurir,Pos,E-mail',
            'status' => 'required|string|in:Diterima,Diproses,Ditolak,Selesai',
            'rejection_reason' => 'required_if:status,Ditolak|nullable|string',
            'accepted_by_id' => 'nullable|exists:users,id',
            'completed_document' => 'nullable|file|mimes:jpeg,png,pdf,doc,docx,xls,xlsx,zip,rar|max:10240',
        ]);

        if ($request->hasFile('completed_document')) {
            if ($infoRequest->completed_document_path) {
                Storage::disk('public')->delete($infoRequest->completed_document_path);
            }
            $path = $request->file('completed_document')->store('completed_documents', 'public');
            $validated['completed_document_path'] = $path;
        }

        unset($validated['completed_document']);

        $infoRequest->update($validated);

        return redirect()->route('admin.permohonan.show', $infoRequest->id)
            ->with('success', 'Permohonan informasi berhasil diperbarui.');
    }

    /**
     * Delete a request.
     */
    public function destroy($id): RedirectResponse
    {
        $infoRequest = PublicInformationRequest::findOrFail($id);

        if ($infoRequest->identity_proof_path) {
            Storage::disk('public')->delete($infoRequest->identity_proof_path);
        }
        if ($infoRequest->signature_path) {
            Storage::disk('public')->delete($infoRequest->signature_path);
        }
        if ($infoRequest->completed_document_path) {
            Storage::disk('public')->delete($infoRequest->completed_document_path);
        }

        $infoRequest->delete();

        return redirect()->route('admin.permohonan.index')
            ->with('success', 'Permohonan informasi berhasil dihapus.');
    }

    /**
     * Public page to search and track request status.
     */
    public function track(): Response
    {
        return Inertia::render('permohonan/track');
    }

    /**
     * Public page showing details of a tracked request.
     */
    public function trackShow($reg_number): Response
    {
        $request = PublicInformationRequest::where('reg_number', $reg_number)->firstOrFail();
        $request->append(['identity_proof_url', 'signature_url']);

        return Inertia::render('permohonan/track-show', [
            'requestDetails' => $request,
        ]);
    }

    /**
     * Show the admin request creation form.
     */
    public function adminCreate(): Response
    {
        return Inertia::render('permohonan/admin-create');
    }

    /**
     * Store a newly created request from admin area.
     */
    public function adminStore(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'address' => 'required|string',
            'phone' => 'required|string|max:25',
            'email' => 'required|email|max:255',
            'occupation' => 'required|string|max:255',
            'info_details' => 'required|string',
            'info_purpose' => 'required|string',
            'obtain_method' => 'required|string|in:Melihat/Membaca/Mendengarkan/Mencatat,Mendapatkan Salinan Informasi (Hard Copy/Soft Copy)',
            'copy_format' => 'required_if:obtain_method,Mendapatkan Salinan Informasi (Hard Copy/Soft Copy)|nullable|string|in:Mengambil Langsung,Kurir,Pos,E-mail',
            'identity_proof' => 'required|file|mimes:jpeg,png,pdf|max:2048',
            'signature' => 'required|string',
        ]);

        if ($request->hasFile('identity_proof')) {
            $path = $request->file('identity_proof')->store('identity_proofs', 'public');
            $validated['identity_proof_path'] = $path;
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

        unset($validated['identity_proof']);
        unset($validated['signature']);

        $infoRequest = PublicInformationRequest::create($validated);

        return redirect()->route('admin.permohonan.show', $infoRequest->id)
            ->with('success', 'Permohonan informasi baru berhasil ditambahkan.');
    }

    /**
     * Download individual PDF formulir.
     */
    public function downloadPdfFormulir($id)
    {
        $request = PublicInformationRequest::findOrFail($id);
        $request->append(['identity_proof_url', 'signature_url', 'accepted_by_officer']);
        
        $pdf = \Barryvdh\DomPDF\Facade\Pdf::loadView('permohonan.formulir-pdf', compact('request'))
            ->setPaper('a4', 'portrait');

        return $pdf->download('formulir-permohonan-' . $request->reg_number . '.pdf');
    }

    /**
     * Download individual PDF tanda terima.
     */
    public function downloadPdfTandaTerima($id)
    {
        $request = PublicInformationRequest::findOrFail($id);
        $request->append(['identity_proof_url', 'signature_url', 'accepted_by_officer']);
        
        $pdf = \Barryvdh\DomPDF\Facade\Pdf::loadView('permohonan.tanda-terima-pdf', compact('request'))
            ->setPaper('a4', 'portrait');

        return $pdf->download('tanda-terima-' . $request->reg_number . '.pdf');
    }

    /**
     * Public download individual PDF formulir.
     */
    public function publicDownloadPdfFormulir($reg_number)
    {
        $request = PublicInformationRequest::where('reg_number', $reg_number)->firstOrFail();
        $request->append(['identity_proof_url', 'signature_url', 'accepted_by_officer']);
        
        $pdf = \Barryvdh\DomPDF\Facade\Pdf::loadView('permohonan.formulir-pdf', compact('request'))
            ->setPaper('a4', 'portrait');

        return $pdf->download('formulir-permohonan-' . $request->reg_number . '.pdf');
    }

    /**
     * Public download individual PDF tanda terima.
     */
    public function publicDownloadPdfTandaTerima($reg_number)
    {
        $request = PublicInformationRequest::where('reg_number', $reg_number)->firstOrFail();
        $request->append(['identity_proof_url', 'signature_url', 'accepted_by_officer']);
        
        $pdf = \Barryvdh\DomPDF\Facade\Pdf::loadView('permohonan.tanda-terima-pdf', compact('request'))
            ->setPaper('a4', 'portrait');

        return $pdf->download('tanda-terima-' . $request->reg_number . '.pdf');
    }
}
