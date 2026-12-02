<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <title>Tanda Terima Permohonan - {{ $request->reg_number }}</title>
    <style>
        body {
            font-family: 'Bookman Old Style', 'Georgia', serif;
            font-size: 10.5pt;
            line-height: 1.5;
            color: #000;
            margin: 0;
            padding: 0;
        }
        .header-kop {
            text-align: center;
            margin-bottom: 10px;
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
            font-size: 13pt;
            font-weight: bold;
            margin-top: 15px;
            margin-bottom: 4px;
        }
        .reg-number {
            text-align: center;
            font-size: 10.5pt;
            margin-bottom: 25px;
        }
        .form-table {
            width: 100%;
            border-collapse: collapse;
            margin-bottom: 25px;
        }
        .form-table td {
            padding: 8px 4px;
            vertical-align: top;
        }
        .form-table .label {
            width: 32%;
        }
        .form-table .colon {
            width: 3%;
            text-align: center;
        }
        .form-table .value {
            width: 65%;
        }
        .signature-section {
            width: 100%;
            margin-top: 40px;
        }
        .signature-table {
            width: 100%;
            border-collapse: collapse;
        }
        .signature-table td {
            width: 50%;
            text-align: center;
            vertical-align: top;
        }
        .sig-box {
            margin-top: 10px;
            height: 70px;
            text-align: center;
        }
        .sig-box img {
            max-height: 65px;
            width: auto;
        }
    </style>
</head>
<body>
    <div class="header-kop">
        @if(file_exists(public_path('kop_ppid.png')))
            <img src="{{ public_path('kop_ppid.png') }}" alt="Kop PPID Bulungan">
        @endif
    </div>
    
    <div class="title">TANDA TERIMA PERMOHONAN INFORMASI</div>
    <div class="reg-number">No. Pendaftaran : <b>{{ $request->reg_number }}</b></div>
    
    <table class="form-table">
        <tr>
            <td class="label">Sudah Diterima Dari</td>
            <td class="colon">:</td>
            <td class="value"><strong>PPID Bulungan</strong></td>
        </tr>
        <tr>
            <td class="label">Nama Pemohon</td>
            <td class="colon">:</td>
            <td class="value"><strong>{{ $request->name }}</strong></td>
        </tr>
        <tr>
            <td class="label">Jenis Informasi</td>
            <td class="colon">:</td>
            <td class="value" style="white-space: pre-wrap;">{{ $request->info_details }}</td>
        </tr>
    </table>
    
    <div class="signature-section">
        <table class="signature-table">
            <tr>
                <td>
                    <div style="font-weight: bold; margin-bottom: 2px;">Penerima</div>
                    <div class="sig-box">
                        @if($request->signature_path && file_exists(storage_path('app/public/' . $request->signature_path)))
                            <img src="{{ storage_path('app/public/' . $request->signature_path) }}" alt="Tanda Tangan Penerima">
                        @else
                            <div style="height: 55px;"></div>
                        @endif
                    </div>
                    <div style="margin-top: 4px; font-size: 9.5pt;">( <strong>{{ $request->name }}</strong> )</div>
                </td>
                <td>
                    <div>Tanjung Selor, {{ \Carbon\Carbon::parse($request->created_at)->isoFormat('D MMMM Y') }}</div>
                    <div style="font-weight: bold; margin-bottom: 2px;">Petugas PPID</div>
                    <div class="sig-box">
                        @if($request->accepted_by_officer && $request->accepted_by_officer['signature_url'] && $request->acceptedBy && $request->acceptedBy->signature_path && file_exists(storage_path('app/public/' . $request->acceptedBy->signature_path)))
                            <img src="{{ storage_path('app/public/' . $request->acceptedBy->signature_path) }}" alt="Tanda Tangan Petugas">
                        @else
                            <div style="border-bottom: 1px dashed #000; width: 140px; margin-top: 55px; display: inline-block;"></div>
                        @endif
                    </div>
                    <div style="margin-top: 4px; font-size: 9.5pt;">( <strong>{{ $request->accepted_by_officer['name'] ?? '........................................' }}</strong> )</div>
                    @if($request->accepted_by_officer && !empty($request->accepted_by_officer['nip']))
                        <div style="font-size: 8.5pt; color: #444; margin-top: 2px;">NIP. {{ $request->accepted_by_officer['nip'] }}</div>
                    @endif
                </td>
            </tr>
        </table>
    </div>
</body>
</html>
