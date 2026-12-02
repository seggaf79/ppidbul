<?php

namespace App\Http\Controllers;

use App\Models\Survey;
use Barryvdh\DomPDF\Facade\Pdf;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class SurveyController extends Controller
{
    /**
     * Display the public survey form page.
     */
    public function showForm(): Response
    {
        return Inertia::render('survei/index');
    }

    /**
     * Store public survey submission.
     */
    public function submitForm(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'nama' => 'required|string|max:255',
            'pekerjaan' => 'required|in:ASN/TNI/Polri,Pegawai Swasta,Wiraswasta,Pelajar/Mahasiswa,Lainnya',
            'jenis_kelamin' => 'required|in:Laki-laki,Perempuan',
            'pendidikan' => 'required|in:Diploma,S1,S2,S3,Lainnya',
            'u1' => 'required|integer|min:1|max:4',
            'u2' => 'required|integer|min:1|max:4',
            'u3' => 'required|integer|min:1|max:4',
            'u4' => 'required|integer|min:1|max:4',
            'u5' => 'required|integer|min:1|max:4',
            'u6' => 'required|integer|min:1|max:4',
            'u7' => 'required|integer|min:1|max:4',
            'u8' => 'required|integer|min:1|max:4',
            'u9' => 'required|integer|min:1|max:4',
            'saran' => 'nullable|string|max:5000',
        ]);

        Survey::create($validated);

        return redirect()->back()->with('success', 'Terima kasih! Survei kepuasan Anda berhasil dikirim dan akan digunakan untuk peningkatan kualitas pelayanan.');
    }

    /**
     * Display the administrative SKM dashboard metrics and statistics.
     */
    public function adminDashboard(Request $request): Response
    {
        $year = $request->input('year', date('Y'));
        
        // Base query filtered by year
        $query = Survey::whereYear('created_at', $year);

        $totalResponden = $query->count();

        // Calculate averages for U1-U9 elements
        $elementAverages = [];
        $elementSum = 0;
        for ($i = 1; $i <= 9; $i++) {
            $avg = $totalResponden > 0 ? (float) $query->avg("u{$i}") : 0.0;
            $elementAverages["u{$i}"] = round($avg, 2);
            $elementSum += $avg;
        }

        // Formula Permenpan RB 14/2017: (Total Rata-rata Nilai per Unsur * 0.111) * 25
        $nilaiSkmAkhir = $totalResponden > 0 ? round(($elementSum * 0.111) * 25, 2) : 0.0;

        // Classification
        $classification = 'D';
        $classificationLabel = 'Tidak Baik';
        if ($nilaiSkmAkhir >= 88.31) {
            $classification = 'A';
            $classificationLabel = 'Sangat Baik';
        } elseif ($nilaiSkmAkhir >= 76.61) {
            $classification = 'B';
            $classificationLabel = 'Baik';
        } elseif ($nilaiSkmAkhir >= 65.00) {
            $classification = 'C';
            $classificationLabel = 'Kurang Baik';
        }

        // Demographics - Gender
        $demografiJenisKelamin = (clone $query)->selectRaw('jenis_kelamin, count(*) as total')
            ->groupBy('jenis_kelamin')
            ->pluck('total', 'jenis_kelamin')
            ->toArray();
        $demografiJenisKelamin = array_merge([
            'Laki-laki' => 0,
            'Perempuan' => 0,
        ], $demografiJenisKelamin);

        // Demographics - Occupation
        $demografiPekerjaan = (clone $query)->selectRaw('pekerjaan, count(*) as total')
            ->groupBy('pekerjaan')
            ->pluck('total', 'pekerjaan')
            ->toArray();
        $demografiPekerjaan = array_merge([
            'ASN/TNI/Polri' => 0,
            'Pegawai Swasta' => 0,
            'Wiraswasta' => 0,
            'Pelajar/Mahasiswa' => 0,
            'Lainnya' => 0,
        ], $demografiPekerjaan);

        // Demographics - Education
        $demografiPendidikan = (clone $query)->selectRaw('pendidikan, count(*) as total')
            ->groupBy('pendidikan')
            ->pluck('total', 'pendidikan')
            ->toArray();
        $demografiPendidikan = array_merge([
            'Diploma' => 0,
            'S1' => 0,
            'S2' => 0,
            'S3' => 0,
            'Lainnya' => 0,
        ], $demografiPendidikan);

        // Raw comments list
        $saranList = $query->whereNotNull('saran')
            ->where('saran', '!=', '')
            ->orderBy('created_at', 'desc')
            ->take(10)
            ->get(['nama', 'saran', 'created_at']);

        // Monthly distribution of respondents
        $monthlyResponden = [];
        for ($m = 1; $m <= 12; $m++) {
            $monthlyResponden[] = (clone $query)->whereMonth('created_at', $m)->count();
        }

        // Available years for dropdown filter
        $availableYears = Survey::select('created_at')
            ->orderBy('created_at', 'desc')
            ->pluck('created_at')
            ->map(fn($date) => $date ? (int) \Carbon\Carbon::parse($date)->format('Y') : (int) date('Y'))
            ->unique()
            ->values()
            ->toArray();
        
        if (empty($availableYears)) {
            $availableYears = [(int) date('Y')];
        }

        return Inertia::render('survei/admin/index', [
            'total_responden' => $totalResponden,
            'nilai_skm_akhir' => $nilaiSkmAkhir,
            'classification' => $classification,
            'classification_label' => $classificationLabel,
            'element_averages' => $elementAverages,
            'demografi_jenis_kelamin' => $demografiJenisKelamin,
            'demografi_pekerjaan' => $demografiPekerjaan,
            'demografi_pendidikan' => $demografiPendidikan,
            'saran_list' => $saranList,
            'monthly_responden' => $monthlyResponden,
            'available_years' => $availableYears,
            'filters' => [
                'year' => (int) $year,
            ],
        ]);
    }

    /**
     * Display the public kiosk survey page.
     */
    public function showKiosk(): Response
    {
        return Inertia::render('survei/kiosk');
    }

    /**
     * Store public survey submission via API request (for Kiosk).
     */
    public function submitFormApi(Request $request): \Illuminate\Http\JsonResponse
    {
        $validated = $request->validate([
            'nama' => 'required|string|max:255',
            'pekerjaan' => 'required|in:ASN/TNI/Polri,Pegawai Swasta,Wiraswasta,Pelajar/Mahasiswa,Lainnya',
            'jenis_kelamin' => 'required|in:Laki-laki,Perempuan',
            'pendidikan' => 'required|in:Diploma,S1,S2,S3,Lainnya',
            'u1' => 'required|integer|min:1|max:4',
            'u2' => 'required|integer|min:1|max:4',
            'u3' => 'required|integer|min:1|max:4',
            'u4' => 'required|integer|min:1|max:4',
            'u5' => 'required|integer|min:1|max:4',
            'u6' => 'required|integer|min:1|max:4',
            'u7' => 'required|integer|min:1|max:4',
            'u8' => 'required|integer|min:1|max:4',
            'u9' => 'required|integer|min:1|max:4',
            'saran' => 'nullable|string|max:5000',
        ]);

        Survey::create($validated);

        return response()->json([
            'success' => true,
            'message' => 'Terima kasih! Survei kepuasan Anda berhasil dikirim.',
        ]);
    }

    /**
     * Download the administrative SKM dashboard metrics as a PDF.
     */
    public function downloadLaporanPdf(Request $request): \Illuminate\Http\Response
    {
        $year = $request->input('year', date('Y'));
        
        // Base query filtered by year
        $query = Survey::whereYear('created_at', $year);

        $totalResponden = $query->count();

        // Calculate averages for U1-U9 elements
        $elementAverages = [];
        $elementSum = 0;
        for ($i = 1; $i <= 9; $i++) {
            $avg = $totalResponden > 0 ? (float) $query->avg("u{$i}") : 0.0;
            $elementAverages["u{$i}"] = round($avg, 2);
            $elementSum += $avg;
        }

        // Formula Permenpan RB 14/2017: (Total Rata-rata Nilai per Unsur * 0.111) * 25
        $nilaiSkmAkhir = $totalResponden > 0 ? round(($elementSum * 0.111) * 25, 2) : 0.0;

        // Classification
        $classification = 'D';
        $classificationLabel = 'Tidak Baik';
        if ($nilaiSkmAkhir >= 88.31) {
            $classification = 'A';
            $classificationLabel = 'Sangat Baik';
        } elseif ($nilaiSkmAkhir >= 76.61) {
            $classification = 'B';
            $classificationLabel = 'Baik';
        } elseif ($nilaiSkmAkhir >= 65.00) {
            $classification = 'C';
            $classificationLabel = 'Kurang Baik';
        }

        // Demographics - Gender
        $demografiJenisKelamin = (clone $query)->selectRaw('jenis_kelamin, count(*) as total')
            ->groupBy('jenis_kelamin')
            ->pluck('total', 'jenis_kelamin')
            ->toArray();
        $demografiJenisKelamin = array_merge([
            'Laki-laki' => 0,
            'Perempuan' => 0,
        ], $demografiJenisKelamin);

        // Demographics - Occupation
        $demografiPekerjaan = (clone $query)->selectRaw('pekerjaan, count(*) as total')
            ->groupBy('pekerjaan')
            ->pluck('total', 'pekerjaan')
            ->toArray();
        $demografiPekerjaan = array_merge([
            'ASN/TNI/Polri' => 0,
            'Pegawai Swasta' => 0,
            'Wiraswasta' => 0,
            'Pelajar/Mahasiswa' => 0,
            'Lainnya' => 0,
        ], $demografiPekerjaan);

        // Demographics - Education
        $demografiPendidikan = (clone $query)->selectRaw('pendidikan, count(*) as total')
            ->groupBy('pendidikan')
            ->pluck('total', 'pendidikan')
            ->toArray();
        $demografiPendidikan = array_merge([
            'Diploma' => 0,
            'S1' => 0,
            'S2' => 0,
            'S3' => 0,
            'Lainnya' => 0,
        ], $demografiPendidikan);

        // Raw comments list
        $saranList = $query->whereNotNull('saran')
            ->where('saran', '!=', '')
            ->orderBy('created_at', 'desc')
            ->take(20)
            ->get(['nama', 'saran', 'created_at']);

        $pdf = Pdf::loadView('survei.laporan-pdf', [
            'year' => $year,
            'total_responden' => $totalResponden,
            'nilai_skm_akhir' => $nilaiSkmAkhir,
            'classification' => $classification,
            'classification_label' => $classificationLabel,
            'element_averages' => $elementAverages,
            'demografi_jenis_kelamin' => $demografiJenisKelamin,
            'demografi_pekerjaan' => $demografiPekerjaan,
            'demografi_pendidikan' => $demografiPendidikan,
            'saran_list' => $saranList,
        ]);

        return $pdf->download("Laporan_SKM_Bulungan_{$year}.pdf");
    }
}
