<?php

use App\Http\Controllers\PublicInformationObjectionController;
use App\Http\Controllers\PublicInformationRequestController;
use App\Http\Controllers\PublicInformationListController;
use App\Http\Controllers\PageController;
use App\Http\Controllers\UserController;
use App\Http\Controllers\FaqController;
use App\Http\Controllers\NewsController;
use App\Http\Controllers\MenuItemController;
use App\Http\Controllers\FooterMenuItemController;
use App\Http\Controllers\RequestMenuItemController;
use App\Http\Controllers\DipStatisticsController;
use App\Http\Controllers\SlideController;
use App\Http\Controllers\ContactController;
use App\Http\Controllers\DownloadController;
use App\Http\Controllers\SurveyController;
use App\Models\PublicInformationRequest;
use Illuminate\Support\Facades\Route;
use Laravel\Fortify\Http\Controllers\AuthenticatedSessionController;

// Custom Login Routes (/masuk)
Route::get('masuk', [AuthenticatedSessionController::class, 'create'])
    ->middleware(['guest'])
    ->name('login');

Route::post('masuk', [AuthenticatedSessionController::class, 'store'])
    ->middleware(['guest']);

Route::get('login', function () {
    return redirect()->route('login');
});

Route::get('/', function () {
    $latestNews = \App\Models\News::where('status', 'Published')
        ->orderBy('published_at', 'desc')
        ->take(3)
        ->with('author')
        ->get();

    $slides = \App\Models\Slide::where('is_active', true)
        ->orderBy('sort_order', 'asc')
        ->get();

    $latestDip = \App\Models\PublicInformationList::orderBy('created_at', 'desc')
        ->take(3)
        ->get();

    $faqs = \App\Models\Faq::where('is_published', true)
        ->orderBy('sort_order', 'asc')
        ->take(4)
        ->get();

    $stats = [
        'total'    => \App\Models\PublicInformationRequest::count(),
        'diterima' => \App\Models\PublicInformationRequest::where('status', 'Diterima')->count(),
        'proses'   => \App\Models\PublicInformationRequest::where('status', 'Diproses')->count(),
        'selesai'  => \App\Models\PublicInformationRequest::where('status', 'Selesai')->count(),
        'ditolak'  => \App\Models\PublicInformationRequest::where('status', 'Ditolak')->count(),
        'totalDip' => \App\Models\PublicInformationList::count(),
    ];

    return Inertia\Inertia::render('welcome', [
        'latestNews' => $latestNews,
        'slides' => $slides,
        'latestDip' => $latestDip,
        'faqs' => $faqs,
        'stats' => $stats,
    ]);
})->name('home');
Route::get('halaman/{slug}', [PageController::class, 'showPublic'])->name('halaman.show');
Route::get('faq', [FaqController::class, 'showPublic'])->name('faq.index');
Route::get('berita', [NewsController::class, 'showPublicList'])->name('berita.index');
Route::get('berita/{slug}', [NewsController::class, 'showPublicDetail'])->name('berita.show');

// Public Contact Routes
Route::get('kontak-kami', [ContactController::class, 'showForm'])->name('kontak.index');
Route::post('kontak-kami', [ContactController::class, 'submitForm'])->name('kontak.store');

// Public Download Routes
Route::get('download', [DownloadController::class, 'showPublic'])->name('download.public.index');
Route::get('download/file/{id}', [DownloadController::class, 'downloadFile'])->name('download.file');

// Public SKM Survey Routes
Route::get('survei', [SurveyController::class, 'showForm'])->name('survei.index');
Route::post('survei', [SurveyController::class, 'submitForm'])->name('survei.store');
Route::get('survei/kiosk', [SurveyController::class, 'showKiosk'])->name('survei.kiosk');
Route::post('api/survey', [SurveyController::class, 'submitFormApi'])->name('survei.api');

// Public DIP Routes
Route::get('dip', [PublicInformationListController::class, 'showPublicAll'])->name('dip.public.index');
Route::get('dip/berkala', [PublicInformationListController::class, 'showPublicBerkala'])->name('dip.public.berkala');
Route::get('dip/serta-merta', [PublicInformationListController::class, 'showPublicSertaMerta'])->name('dip.public.serta-merta');
Route::get('dip/setiap-saat', [PublicInformationListController::class, 'showPublicSetiapSaat'])->name('dip.public.setiap-saat');

// Public Information Request - Public Routes
Route::get('permohonan/baru', [PublicInformationRequestController::class, 'create'])->name('permohonan.create');
Route::post('permohonan', [PublicInformationRequestController::class, 'store'])->name('permohonan.store');
Route::get('permohonan/lacak', [PublicInformationRequestController::class, 'track'])->name('permohonan.lacak');
Route::get('permohonan/lacak/{reg_number}', [PublicInformationRequestController::class, 'trackShow'])->name('permohonan.lacak.show');
Route::get('permohonan/lacak/{reg_number}/pdf/formulir', [PublicInformationRequestController::class, 'publicDownloadPdfFormulir'])->name('permohonan.public.pdf.formulir');
Route::get('permohonan/lacak/{reg_number}/pdf/tanda-terima', [PublicInformationRequestController::class, 'publicDownloadPdfTandaTerima'])->name('permohonan.public.pdf.tanda-terima');

// Public Information Objection - Public Routes
Route::get('keberatan/baru', [PublicInformationObjectionController::class, 'create'])->name('keberatan.create');
Route::post('keberatan', [PublicInformationObjectionController::class, 'store'])->name('keberatan.store');
Route::get('keberatan/lacak', [PublicInformationObjectionController::class, 'track'])->name('keberatan.lacak');
Route::get('keberatan/lacak/{reg_number}', [PublicInformationObjectionController::class, 'trackShow'])->name('keberatan.lacak.show');
Route::get('keberatan/lacak/{reg_number}/pdf/formulir', [PublicInformationObjectionController::class, 'publicDownloadPdfFormulir'])->name('keberatan.public.pdf.formulir');

// Public Information Request - Admin Routes
Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', function () {
        return Inertia\Inertia::render('dashboard', [
            'stats' => [
                'total' => PublicInformationRequest::count(),
                'diterima' => PublicInformationRequest::where('status', 'Diterima')->count(),
                'proses' => PublicInformationRequest::where('status', 'Diproses')->count(),
                'selesai' => PublicInformationRequest::where('status', 'Selesai')->count(),
            ],
            'recentRequests' => PublicInformationRequest::orderBy('created_at', 'desc')
                ->take(5)
                ->get(),
        ]);
    })->name('dashboard');

    Route::middleware(['role:super_admin,admin'])->group(function () {
        Route::get('admin/permohonan', [PublicInformationRequestController::class, 'index'])->name('admin.permohonan.index');
        Route::get('admin/permohonan/create', [PublicInformationRequestController::class, 'adminCreate'])->name('admin.permohonan.create');
        Route::post('admin/permohonan', [PublicInformationRequestController::class, 'adminStore'])->name('admin.permohonan.store');
        Route::get('admin/permohonan/laporan/print', [PublicInformationRequestController::class, 'printLaporan'])->name('admin.permohonan.laporan.print');
        Route::get('admin/permohonan/{id}/pdf/formulir', [PublicInformationRequestController::class, 'downloadPdfFormulir'])->name('admin.permohonan.pdf.formulir');
        Route::get('admin/permohonan/{id}/pdf/tanda-terima', [PublicInformationRequestController::class, 'downloadPdfTandaTerima'])->name('admin.permohonan.pdf.tanda-terima');
        Route::get('admin/permohonan/{id}', [PublicInformationRequestController::class, 'show'])->name('admin.permohonan.show');
        Route::get('admin/permohonan/{id}/edit', [PublicInformationRequestController::class, 'edit'])->name('admin.permohonan.edit');
        Route::put('admin/permohonan/{id}', [PublicInformationRequestController::class, 'update'])->name('admin.permohonan.update');
        Route::delete('admin/permohonan/{id}', [PublicInformationRequestController::class, 'destroy'])->name('admin.permohonan.destroy');

        // Admin - Public Information Objection
        Route::get('admin/keberatan', [PublicInformationObjectionController::class, 'index'])->name('admin.keberatan.index');
        Route::get('admin/keberatan/create', [PublicInformationObjectionController::class, 'adminCreate'])->name('admin.keberatan.create');
        Route::post('admin/keberatan', [PublicInformationObjectionController::class, 'adminStore'])->name('admin.keberatan.store');
        Route::get('admin/keberatan/laporan/print', [PublicInformationObjectionController::class, 'printLaporan'])->name('admin.keberatan.laporan.print');
        Route::get('admin/keberatan/{id}/pdf/formulir', [PublicInformationObjectionController::class, 'downloadPdfFormulir'])->name('admin.keberatan.pdf.formulir');
        Route::get('admin/keberatan/{id}', [PublicInformationObjectionController::class, 'show'])->name('admin.keberatan.show');
        Route::get('admin/keberatan/{id}/edit', [PublicInformationObjectionController::class, 'edit'])->name('admin.keberatan.edit');
        Route::put('admin/keberatan/{id}', [PublicInformationObjectionController::class, 'update'])->name('admin.keberatan.update');
        Route::delete('admin/keberatan/{id}', [PublicInformationObjectionController::class, 'destroy'])->name('admin.keberatan.destroy');
    });

    Route::middleware(['role:super_admin,opd'])->group(function () {
        Route::get('admin/dip', [PublicInformationListController::class, 'index'])->name('admin.dip.index');
        Route::get('admin/dip/create', [PublicInformationListController::class, 'create'])->name('admin.dip.create');
        Route::post('admin/dip', [PublicInformationListController::class, 'store'])->name('admin.dip.store');
        Route::get('admin/dip/laporan/print', [PublicInformationListController::class, 'printLaporan'])->name('admin.dip.laporan.print');
        Route::get('admin/dip/{id}/edit', [PublicInformationListController::class, 'edit'])->name('admin.dip.edit');
        Route::put('admin/dip/{id}', [PublicInformationListController::class, 'update'])->name('admin.dip.update');
        Route::delete('admin/dip/{id}', [PublicInformationListController::class, 'destroy'])->name('admin.dip.destroy');
    });

    Route::middleware(['role:super_admin'])->group(function () {
        Route::get('admin/users', [UserController::class, 'index'])->name('admin.users.index');
        Route::get('admin/users/create', [UserController::class, 'create'])->name('admin.users.create');
        Route::post('admin/users', [UserController::class, 'store'])->name('admin.users.store');
        Route::get('admin/users/{id}/edit', [UserController::class, 'edit'])->name('admin.users.edit');
        Route::put('admin/users/{id}', [UserController::class, 'update'])->name('admin.users.update');
        Route::delete('admin/users/{id}', [UserController::class, 'destroy'])->name('admin.users.destroy');

        // Admin Pages Management
        Route::get('admin/pages', [PageController::class, 'index'])->name('admin.pages.index');
        Route::get('admin/pages/create', [PageController::class, 'create'])->name('admin.pages.create');
        Route::post('admin/pages', [PageController::class, 'store'])->name('admin.pages.store');
        Route::get('admin/pages/{id}/edit', [PageController::class, 'edit'])->name('admin.pages.edit');
        Route::put('admin/pages/{id}', [PageController::class, 'update'])->name('admin.pages.update');
        Route::delete('admin/pages/{id}', [PageController::class, 'destroy'])->name('admin.pages.destroy');
        Route::post('admin/pages/upload-image', [PageController::class, 'uploadImage'])->name('admin.pages.upload_image');

        // Admin FAQs Management
        Route::get('admin/faqs', [FaqController::class, 'index'])->name('admin.faqs.index');
        Route::get('admin/faqs/create', [FaqController::class, 'create'])->name('admin.faqs.create');
        Route::post('admin/faqs', [FaqController::class, 'store'])->name('admin.faqs.store');
        Route::get('admin/faqs/{id}/edit', [FaqController::class, 'edit'])->name('admin.faqs.edit');
        Route::put('admin/faqs/{id}', [FaqController::class, 'update'])->name('admin.faqs.update');
        Route::delete('admin/faqs/{id}', [FaqController::class, 'destroy'])->name('admin.faqs.destroy');

        // Admin News Management
        Route::get('admin/news', [NewsController::class, 'index'])->name('admin.news.index');
        Route::get('admin/news/create', [NewsController::class, 'create'])->name('admin.news.create');
        Route::post('admin/news', [NewsController::class, 'store'])->name('admin.news.store');
        Route::get('admin/news/{id}/edit', [NewsController::class, 'edit'])->name('admin.news.edit');
        Route::put('admin/news/{id}', [NewsController::class, 'update'])->name('admin.news.update');
        Route::delete('admin/news/{id}', [NewsController::class, 'destroy'])->name('admin.news.destroy');
        Route::post('admin/news/upload-image', [NewsController::class, 'uploadImage'])->name('admin.news.upload_image');

        // Admin Menu Items Management
        Route::get('admin/menu-items', [MenuItemController::class, 'index'])->name('admin.menu-items.index');
        Route::get('admin/menu-items/create', [MenuItemController::class, 'create'])->name('admin.menu-items.create');
        Route::post('admin/menu-items', [MenuItemController::class, 'store'])->name('admin.menu-items.store');
        Route::get('admin/menu-items/{id}/edit', [MenuItemController::class, 'edit'])->name('admin.menu-items.edit');
        Route::put('admin/menu-items/{id}', [MenuItemController::class, 'update'])->name('admin.menu-items.update');
        Route::delete('admin/menu-items/{id}', [MenuItemController::class, 'destroy'])->name('admin.menu-items.destroy');

        // Admin Footer Menu Items Management
        Route::get('admin/footer-menu-items', [FooterMenuItemController::class, 'index'])->name('admin.footer-menu-items.index');
        Route::get('admin/footer-menu-items/create', [FooterMenuItemController::class, 'create'])->name('admin.footer-menu-items.create');
        Route::post('admin/footer-menu-items', [FooterMenuItemController::class, 'store'])->name('admin.footer-menu-items.store');
        Route::get('admin/footer-menu-items/{id}/edit', [FooterMenuItemController::class, 'edit'])->name('admin.footer-menu-items.edit');
        Route::put('admin/footer-menu-items/{id}', [FooterMenuItemController::class, 'update'])->name('admin.footer-menu-items.update');
        Route::delete('admin/footer-menu-items/{id}', [FooterMenuItemController::class, 'destroy'])->name('admin.footer-menu-items.destroy');

        // Admin Request Menu Items Management (Blok Ingin Mengajukan Permohonan)
        Route::get('admin/request-menu-items', [RequestMenuItemController::class, 'index'])->name('admin.request-menu-items.index');
        Route::get('admin/request-menu-items/create', [RequestMenuItemController::class, 'create'])->name('admin.request-menu-items.create');
        Route::post('admin/request-menu-items', [RequestMenuItemController::class, 'store'])->name('admin.request-menu-items.store');
        Route::get('admin/request-menu-items/{id}/edit', [RequestMenuItemController::class, 'edit'])->name('admin.request-menu-items.edit');
        Route::put('admin/request-menu-items/{id}', [RequestMenuItemController::class, 'update'])->name('admin.request-menu-items.update');
        Route::delete('admin/request-menu-items/{id}', [RequestMenuItemController::class, 'destroy'])->name('admin.request-menu-items.destroy');

        // Admin Slides Management
        Route::get('admin/slides', [SlideController::class, 'index'])->name('admin.slides.index');
        Route::get('admin/slides/create', [SlideController::class, 'create'])->name('admin.slides.create');
        Route::post('admin/slides', [SlideController::class, 'store'])->name('admin.slides.store');
        Route::get('admin/slides/{id}/edit', [SlideController::class, 'edit'])->name('admin.slides.edit');
        Route::put('admin/slides/{id}', [SlideController::class, 'update'])->name('admin.slides.update');
        Route::delete('admin/slides/{id}', [SlideController::class, 'destroy'])->name('admin.slides.destroy');

        // Admin DIP Statistics
        Route::get('admin/dip-statistics', [DipStatisticsController::class, 'index'])->name('admin.dip-statistics.index');

        // Admin Contacts Management
        Route::get('admin/contacts', [ContactController::class, 'index'])->name('admin.contacts.index');
        Route::get('admin/contacts/{id}', [ContactController::class, 'show'])->name('admin.contacts.show');
        Route::delete('admin/contacts/{id}', [ContactController::class, 'destroy'])->name('admin.contacts.destroy');

        // Admin Downloads Management
        Route::resource('admin/downloads', DownloadController::class, ['names' => 'admin.downloads'])->except(['show']);

        // Admin SKM Survey Dashboard
        Route::get('admin/survei', [SurveyController::class, 'adminDashboard'])->name('admin.survei.index');
        Route::get('admin/survei/pdf', [SurveyController::class, 'downloadLaporanPdf'])->name('admin.survei.pdf');

        // Admin OPD Management
        Route::resource('admin/opds', \App\Http\Controllers\OpdController::class, ['names' => 'admin.opds'])->except(['show']);
    });
});

require __DIR__.'/settings.php';
