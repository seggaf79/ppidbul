<?php

namespace App\Http\Controllers;

use App\Models\PublicInformationList;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class DipStatisticsController extends Controller
{
    /**
     * Display a listing of the DIP statistics.
     */
    public function index(Request $request): Response
    {
        $selectedOpd = $request->input('opd');
        $selectedYear = $request->input('year');

        // Query for filtered stat cards (top section)
        $statQuery = PublicInformationList::query();

        if (!empty($selectedOpd)) {
            $statQuery->where('opd', $selectedOpd);
        }
        if (!empty($selectedYear)) {
            $statQuery->where('year', $selectedYear);
        }

        $totalDip = $statQuery->count();
        $berkalaCount = (clone $statQuery)->where('info_type', 'Informasi Berkala')->count();
        $sertaMertaCount = (clone $statQuery)->where('info_type', 'Informasi Serta Merta')->count();
        $setiapSaatCount = (clone $statQuery)->where('info_type', 'Informasi Setiap Saat')->count();

        // Query for list of current year's DIP per OPD (bottom section - unaffected by filters)
        $currentYear = now()->year;
        $opdStats = PublicInformationList::where('year', $currentYear)
            ->select('opd', \DB::raw('count(*) as total_dip'))
            ->groupBy('opd')
            ->orderBy('total_dip', 'desc')
            ->paginate(10)
            ->withQueryString();

        // Get filter options from database
        $opdList = PublicInformationList::select('opd')
            ->distinct()
            ->orderBy('opd', 'asc')
            ->pluck('opd');

        $yearList = PublicInformationList::select('year')
            ->distinct()
            ->orderBy('year', 'desc')
            ->pluck('year');

        // Ensure current year is always in dropdown even if no data exists
        if ($yearList->isEmpty()) {
            $yearList = collect([$currentYear]);
        } elseif (!$yearList->contains($currentYear)) {
            $yearList->prepend($currentYear);
        }

        return Inertia::render('dip-statistics/index', [
            'totalDip' => $totalDip,
            'berkalaCount' => $berkalaCount,
            'sertaMertaCount' => $sertaMertaCount,
            'setiapSaatCount' => $setiapSaatCount,
            'opdStats' => $opdStats,
            'opdList' => $opdList,
            'yearList' => $yearList,
            'filters' => [
                'opd' => $selectedOpd ?: '',
                'year' => $selectedYear ?: '',
            ],
            'currentYear' => $currentYear,
        ]);
    }
}
