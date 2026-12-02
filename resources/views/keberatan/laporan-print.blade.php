<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <title>Laporan Pengajuan Keberatan Informasi Publik</title>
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
            font-size: 8.5pt;
            line-height: 1.3;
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
            font-size: 14pt;
            font-weight: bold;
            text-transform: uppercase;
            margin-top: 10px;
            margin-bottom: 2px;
        }
        .subtitle {
            text-align: center;
            font-size: 10.5pt;
            font-weight: bold;
            margin-bottom: 20px;
        }
        .report-table {
            width: 100%;
            border-collapse: collapse;
            margin-top: 10px;
        }
        .report-table th, .report-table td {
            border: 1px solid #000;
            padding: 5px 4px;
            font-size: 8pt;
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
        .badge {
            display: inline-block;
            padding: 1px 4px;
            font-size: 7.5pt;
            font-weight: bold;
            border: 1px solid #000;
            border-radius: 3px;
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

    <div class="title">Laporan Pengajuan Keberatan Informasi Publik</div>
    <div class="subtitle">
        @if($monthName && $year)
            Bulan {{ $monthName }} Tahun {{ $year }}
        @elseif($year)
            Tahun {{ $year }}
        @elseif($monthName)
            Bulan {{ $monthName }}
        @else
            Semua Periode
        @endif
        @if($status)
            (Status: {{ $status }})
        @endif
    </div>

    <table class="report-table">
        <thead>
            <tr>
                <th style="width: 3%">No</th>
                <th style="width: 10%">No. Keberatan</th>
                <th style="width: 10%">No. Permohonan</th>
                <th style="width: 12%">Nama Pemohon</th>
                <th style="width: 13%">Alamat</th>
                <th style="width: 10%">Kontak</th>
                <th style="width: 8%">Pekerjaan</th>
                <th style="width: 12%">Alasan Keberatan</th>
                <th style="width: 15%">Kasus Posisi</th>
                <th style="width: 7%">Status</th>
                <th style="width: 10%">Tanggal</th>
            </tr>
        </thead>
        <tbody>
            @forelse($objections as $req)
                @php
                    $reasonsText = [];
                    $map = [
                        'a' => 'Permohonan Ditolak',
                        'b' => 'Informasi Tidak Berkala',
                        'c' => 'Tidak Ditanggapi',
                        'd' => 'Ditanggapi Tidak Sesuai',
                        'e' => 'Tidak Dipenuhi',
                        'f' => 'Biaya Terlalu Tinggi',
                        'g' => 'Melebihi Batas Waktu'
                    ];
                    $reasons = is_array($req->reasons) ? $req->reasons : (json_decode($req->reasons, true) ?: []);
                    foreach($reasons as $reasonCode) {
                        $reasonsText[] = $map[$reasonCode] ?? $reasonCode;
                    }
                @endphp
                <tr>
                    <td class="text-center">{{ $loop->iteration }}</td>
                    <td class="text-nowrap" style="font-weight: bold;">{{ $req->reg_number }}</td>
                    <td class="text-nowrap">{{ $req->request_reg_number }}</td>
                    <td style="font-weight: bold;">{{ $req->name }}</td>
                    <td>{{ $req->address }}</td>
                    <td>
                        {{ $req->phone }}<br>
                        <span style="color: #444; font-size: 7.5pt;">{{ $req->email }}</span>
                    </td>
                    <td>{{ $req->occupation }}</td>
                    <td>{{ implode(', ', $reasonsText) }}</td>
                    <td style="white-space: pre-line;">{{ $req->case_position }}</td>
                    <td class="text-center">
                        <span class="badge">{{ $req->status }}</span>
                    </td>
                    <td class="text-center text-nowrap">
                        {{ date('d-m-Y', strtotime($req->created_at)) }}
                    </td>
                </tr>
            @empty
                <tr>
                    <td colspan="11" class="text-center" style="padding: 20px; color: #666; font-style: italic;">
                        Tidak ada data pengajuan keberatan yang sesuai dengan filter.
                    </td>
                </tr>
            @endforelse
        </tbody>
    </table>
</body>
</html>
