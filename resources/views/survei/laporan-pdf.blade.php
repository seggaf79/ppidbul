<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <title>Laporan Survei Kepuasan Masyarakat (SKM)</title>
    <style>
        @page {
            size: portrait;
            margin: 1.2cm;
        }
        body {
            font-family: 'Helvetica', 'Arial', sans-serif;
            font-size: 9pt;
            line-height: 1.4;
            color: #1a1a1a;
            margin: 0;
            padding: 0;
        }
        .header-kop {
            text-align: center;
            margin-bottom: 15px;
            padding-bottom: 5px;
        }
        .header-kop img {
            width: 100%;
            height: auto;
            max-height: 110px;
            display: block;
            margin: 0 auto;
        }
        .title {
            text-align: center;
            font-size: 13pt;
            font-weight: bold;
            text-transform: uppercase;
            margin-top: 10px;
            margin-bottom: 2px;
            color: #0d1b2a;
        }
        .subtitle {
            text-align: center;
            font-size: 10pt;
            font-weight: bold;
            margin-bottom: 20px;
            color: #415a77;
        }
        .section-title {
            font-size: 10pt;
            font-weight: bold;
            text-transform: uppercase;
            border-bottom: 1px solid #ccc;
            padding-bottom: 3px;
            margin-top: 20px;
            margin-bottom: 10px;
            color: #0f4c5c;
        }
        
        /* Grid layout using tables for compatibility with Dompdf */
        .layout-table {
            width: 100%;
            border-collapse: collapse;
            border: none;
            margin-bottom: 15px;
        }
        .layout-table td {
            border: none;
            padding: 0;
            vertical-align: top;
        }
        
        /* Box stats */
        .stat-card {
            background-color: #f8f9fa;
            border: 1px solid #e9ecef;
            border-radius: 6px;
            padding: 12px;
            text-align: center;
        }
        .stat-card-title {
            font-size: 8pt;
            font-weight: bold;
            color: #6c757d;
            text-transform: uppercase;
            margin-bottom: 5px;
        }
        .stat-card-value {
            font-size: 20pt;
            font-weight: bold;
            color: #212529;
        }
        .stat-card-desc {
            font-size: 7.5pt;
            color: #868e96;
            margin-top: 3px;
        }
        .badge {
            display: inline-block;
            padding: 2px 6px;
            font-size: 8pt;
            font-weight: bold;
            background-color: #028090;
            color: white;
            border-radius: 4px;
            margin-top: 4px;
        }
        .badge-a { background-color: #2ec4b6; }
        .badge-b { background-color: #0077b6; }
        .badge-c { background-color: #ff9f1c; }
        .badge-d { background-color: #e63946; }

        /* Report table */
        .report-table {
            width: 100%;
            border-collapse: collapse;
            margin-top: 5px;
            margin-bottom: 15px;
        }
        .report-table th, .report-table td {
            border: 1px solid #dee2e6;
            padding: 6px 8px;
            font-size: 8.5pt;
        }
        .report-table th {
            background-color: #e9ecef;
            font-weight: bold;
            text-align: left;
            color: #495057;
        }
        .report-table td.center {
            text-align: center;
        }
        .report-table td.right {
            text-align: right;
        }
        
        .feedback-item {
            padding: 8px;
            border-bottom: 1px solid #f1f3f5;
            margin-bottom: 5px;
        }
        .feedback-meta {
            font-size: 7.5pt;
            font-weight: bold;
            color: #6c757d;
        }
        .feedback-text {
            font-size: 8pt;
            margin-top: 2px;
            font-style: italic;
            color: #343a40;
        }
        .no-data {
            text-align: center;
            padding: 20px;
            color: #868e96;
            font-style: italic;
        }
    </style>
</head>
<body>
    <div class="header-kop">
        @if(file_exists(public_path('kop_ppid.png')))
            <img src="{{ public_path('kop_ppid.png') }}" alt="Kop PPID Bulungan">
        @endif
    </div>

    <div class="title">Laporan Survei Kepuasan Masyarakat (SKM)</div>
    <div class="subtitle">Tahun Analisis: {{ $year }}</div>

    <div class="section-title">Ringkasan Indeks Kepuasan</div>
    
    <table class="layout-table" style="margin-bottom: 20px;">
        <tr>
            <td style="width: 32%;">
                <div class="stat-card">
                    <div class="stat-card-title">Total Responden</div>
                    <div class="stat-card-value">{{ $total_responden }}</div>
                    <div class="stat-card-desc">orang pengisi survei</div>
                </div>
            </td>
            <td style="width: 2%;"></td>
            <td style="width: 32%;">
                <div class="stat-card">
                    <div class="stat-card-title">Nilai SKM Akhir</div>
                    <div class="stat-card-value">{{ number_format($nilai_skm_akhir, 2) }}</div>
                    <div class="stat-card-desc">indeks rata-rata tertimbang</div>
                </div>
            </td>
            <td style="width: 2%;"></td>
            <td style="width: 32%;">
                <div class="stat-card">
                    <div class="stat-card-title">Mutu Pelayanan</div>
                    <div class="stat-card-value" style="font-size: 15pt; line-height: 1.4; padding-top: 6px;">
                        @if($total_responden > 0)
                            Mutu {{ $classification }}
                            <div class="badge badge-{{ strtolower($classification) }}">{{ $classification_label }}</div>
                        @else
                            -
                        @endif
                    </div>
                    <div class="stat-card-desc">tingkat performa layanan</div>
                </div>
            </td>
        </tr>
    </table>

    <div class="section-title">Nilai Rata-Rata Per Unsur Pelayanan</div>
    
    <table class="report-table">
        <thead>
            <tr>
                <th style="width: 10%; text-align: center;">No</th>
                <th style="width: 40%;">Unsur Pelayanan</th>
                <th style="width: 35%;">Parameter Evaluasi</th>
                <th style="width: 15%; text-align: center;">Rata-Rata Skor</th>
            </tr>
        </thead>
        <tbody>
            @php
                $elementNames = [
                    'u1' => ['label' => 'U1 - Persyaratan', 'desc' => 'Kesesuaian berkas persyaratan pelayanan'],
                    'u2' => ['label' => 'U2 - Prosedur', 'desc' => 'Kemudahan alur dan tahapan pelayanan'],
                    'u3' => ['label' => 'U3 - Waktu Pelayanan', 'desc' => 'Kecepatan respon petugas pelayanan'],
                    'u4' => ['label' => 'U4 - Biaya/Tarif', 'desc' => 'Kewajaran biaya dalam pelayanan'],
                    'u5' => ['label' => 'U5 - Spesifikasi Produk', 'desc' => 'Kesesuaian hasil dan keakuratan data'],
                    'u6' => ['label' => 'U6 - Kompetensi Petugas', 'desc' => 'Keahlian dan kecakapan petugas pelaksana'],
                    'u7' => ['label' => 'U7 - Perilaku Petugas', 'desc' => 'Kesopanan dan etika petugas layanan'],
                    'u8' => ['label' => 'U8 - Pengaduan & Saran', 'desc' => 'Penanganan komplain/saran pengaduan'],
                    'u9' => ['label' => 'U9 - Sarana & Prasarana', 'desc' => 'Kualitas fasilitas fisik & website'],
                ];
            @endphp
            @if($total_responden > 0)
                @foreach($elementNames as $key => $el)
                    <tr>
                        <td class="center">{{ $loop->iteration }}</td>
                        <td style="font-weight: bold;">{{ $el['label'] }}</td>
                        <td>{{ $el['desc'] }}</td>
                        <td class="center" style="font-weight: bold; font-family: monospace;">{{ number_format($element_averages[$key] ?? 0.0, 2) }}</td>
                    </tr>
                @endforeach
            @else
                <tr>
                    <td colspan="4" class="no-data">Belum ada data nilai rata-rata unsur pelayanan.</td>
                </tr>
            @endif
        </tbody>
    </table>

    <div style="page-break-before: always;"></div>

    <div class="section-title">Sebaran Demografis Responden</div>
    
    <table class="layout-table">
        <tr>
            <!-- Jenis Kelamin -->
            <td style="width: 48%;">
                <div style="font-weight: bold; margin-bottom: 5px; font-size: 8.5pt; color: #495057;">Jenis Kelamin</div>
                <table class="report-table" style="margin-bottom: 0;">
                    <thead>
                        <tr>
                            <th>Kategori</th>
                            <th style="text-align: center; width: 35%;">Jumlah</th>
                            <th style="text-align: center; width: 35%;">Persentase</th>
                        </tr>
                    </thead>
                    <tbody>
                        @foreach($demografi_jenis_kelamin as $key => $count)
                            <tr>
                                <td>{{ $key }}</td>
                                <td class="center">{{ $count }}</td>
                                <td class="center">{{ $total_responden > 0 ? round(($count / $total_responden) * 100) : 0 }}%</td>
                            </tr>
                        @endforeach
                    </tbody>
                </table>
            </td>
            <td style="width: 4%;"></td>
            <!-- Pendidikan -->
            <td style="width: 48%;">
                <div style="font-weight: bold; margin-bottom: 5px; font-size: 8.5pt; color: #495057;">Pendidikan Terakhir</div>
                <table class="report-table" style="margin-bottom: 0;">
                    <thead>
                        <tr>
                            <th>Kategori</th>
                            <th style="text-align: center; width: 35%;">Jumlah</th>
                            <th style="text-align: center; width: 35%;">Persentase</th>
                        </tr>
                    </thead>
                    <tbody>
                        @foreach($demografi_pendidikan as $key => $count)
                            <tr>
                                <td>{{ $key }}</td>
                                <td class="center">{{ $count }}</td>
                                <td class="center">{{ $total_responden > 0 ? round(($count / $total_responden) * 100) : 0 }}%</td>
                            </tr>
                        @endforeach
                    </tbody>
                </table>
            </td>
        </tr>
    </table>

    <table class="layout-table" style="margin-top: 15px;">
        <tr>
            <!-- Pekerjaan -->
            <td style="width: 100%;">
                <div style="font-weight: bold; margin-bottom: 5px; font-size: 8.5pt; color: #495057;">Pekerjaan</div>
                <table class="report-table" style="margin-bottom: 0;">
                    <thead>
                        <tr>
                            <th>Kategori Pekerjaan</th>
                            <th style="text-align: center; width: 25%;">Jumlah Responden</th>
                            <th style="text-align: center; width: 25%;">Persentase (%)</th>
                        </tr>
                    </thead>
                    <tbody>
                        @foreach($demografi_pekerjaan as $key => $count)
                            <tr>
                                <td>{{ $key }}</td>
                                <td class="center">{{ $count }}</td>
                                <td class="center">{{ $total_responden > 0 ? round(($count / $total_responden) * 100) : 0 }}%</td>
                            </tr>
                        @endforeach
                    </tbody>
                </table>
            </td>
        </tr>
    </table>

    <div class="section-title" style="margin-top: 20px;">Saran & Masukan Terkini</div>
    
    <div style="border: 1px solid #dee2e6; border-radius: 6px; padding: 10px; background-color: #f8f9fa;">
        @forelse($saran_list as $saran)
            <div class="feedback-item">
                <div class="feedback-meta">
                    {{ $saran->nama }} &bull; {{ date('d-m-Y', strtotime($saran->created_at)) }}
                </div>
                <div class="feedback-text">
                    "{{ $saran->saran }}"
                </div>
            </div>
        @empty
            <div class="no-data" style="padding: 10px;">Belum ada saran atau masukan yang dikirim oleh responden.</div>
        @endforelse
    </div>
</body>
</html>
