<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <title>Laporan Daftar Informasi Publik</title>
    <style>
        @media print {
            @page {
                size: landscape;
                margin: 1cm;
            }
            .no-print {
                display: none !important;
            }
        }
        body {
            font-family: 'Bookman Old Style', 'Georgia', serif;
            font-size: 9pt;
            line-height: 1.4;
            color: #000;
            margin: 0;
            padding: 0;
        }
        .header-kop {
            text-align: center;
            margin-bottom: 15px;
        }
        .header-kop img {
            width: 100%;
            height: auto;
            max-height: 120px;
            object-fit: contain;
            display: block;
            margin: 0 auto;
        }
        .title {
            text-align: center;
            font-size: 15pt;
            font-weight: bold;
            text-transform: uppercase;
            margin-top: 10px;
            margin-bottom: 2px;
        }
        .subtitle {
            text-align: center;
            font-size: 11.5pt;
            font-weight: bold;
            margin-bottom: 20px;
            text-transform: uppercase;
        }
        .report-table {
            width: 100%;
            border-collapse: collapse;
            margin-top: 10px;
        }
        .report-table th, .report-table td {
            border: 1px solid #000;
            padding: 6px 5px;
            font-size: 8.5pt;
            vertical-align: top;
            word-wrap: break-word;
        }
        .report-table th {
            background-color: #f0f0f0;
            font-weight: bold;
            text-align: center;
            vertical-align: middle;
            text-transform: uppercase;
        }
        .text-center {
            text-align: center;
        }
        .text-nowrap {
            white-space: nowrap;
        }
        .print-toolbar {
            background-color: #f3f4f6;
            padding: 10px 20px;
            border-bottom: 1px solid #d1d5db;
            text-align: right;
            margin-bottom: 15px;
        }
        .print-btn {
            background-color: #2563eb;
            color: white;
            border: none;
            padding: 6px 12px;
            font-weight: bold;
            border-radius: 4px;
            cursor: pointer;
            font-size: 9pt;
            font-family: sans-serif;
        }
        .print-btn:hover {
            background-color: #1d4ed8;
        }
    </style>
</head>
<body>
    <div class="header-kop">
        @if(file_exists(public_path('kop_ppid.png')))
            <img src="{{ public_path('kop_ppid.png') }}" alt="Kop PPID Bulungan">
        @endif
    </div>

    <div class="title">Laporan Daftar Informasi Publik</div>
    <div class="subtitle">
        {{ $opd ?: 'SEMUA OPD' }} 
        @if($year)
            TAHUN {{ $year }}
        @else
            SEMUA PERIODE
        @endif
    </div>

    <table class="report-table">
        <thead>
            <tr>
                <th style="width: 3%">No</th>
                <th style="width: 25%">Ringkasan Isi Informasi</th>
                <th style="width: 12%">Jenis Informasi</th>
                <th style="width: 15%">Pejabat/Unit/Satker Yang Menguasai Informasi</th>
                <th style="width: 15%">Penanggung Jawab Pembuatan atau Penerbitan Informasi</th>
                <th style="width: 12%">Tempat & Waktu Pembuatan</th>
                <th style="width: 9%">Bentuk Informasi</th>
                <th style="width: 9%">Retensi Arsip</th>
            </tr>
        </thead>
        <tbody>
            @forelse($items as $item)
                <tr>
                    <td class="text-center">{{ $loop->iteration }}</td>
                    <td style="white-space: pre-line;">{{ $item->info_summary }}</td>
                    <td class="text-center">{{ $item->info_type }}</td>
                    <!-- Datanya berasal dari nama OPD admin yang memasukkan data -->
                    <td>{{ $item->opd }}</td>
                    <td>{{ $item->responsible_person }}</td>
                    <td>{{ $item->creation_place_time }}</td>
                    <td class="text-center">{{ $item->available_format }}</td>
                    <td class="text-center">{{ $item->retention_period }}</td>
                </tr>
            @empty
                <tr>
                    <td colspan="8" class="text-center" style="padding: 20px; color: #666; font-style: italic;">
                        Tidak ada data daftar informasi publik yang sesuai dengan filter.
                    </td>
                </tr>
            @endforelse
        </tbody>
    </table>
</body>
</html>
