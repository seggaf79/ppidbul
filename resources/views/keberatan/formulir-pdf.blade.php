<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <title>Pengajuan Keberatan - {{ $objection->reg_number }}</title>
    <style>
        body {
            font-family: 'Bookman Old Style', 'Georgia', serif;
            font-size: 9.5pt;
            line-height: 1.4;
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
            font-size: 12.5pt;
            font-weight: bold;
            margin-top: 15px;
            margin-bottom: 4px;
            text-transform: uppercase;
        }
        .reg-number {
            text-align: center;
            font-size: 10pt;
            margin-bottom: 20px;
        }
        .section-title {
            font-weight: bold;
            margin-top: 15px;
            margin-bottom: 5px;
            text-transform: uppercase;
        }
        .form-table {
            width: 100%;
            border-collapse: collapse;
            margin-bottom: 15px;
        }
        .form-table td {
            padding: 4px 4px;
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
        .sub-section-title {
            font-weight: bold;
            margin-top: 8px;
            margin-bottom: 4px;
            text-decoration: underline;
        }
        .reasons-container {
            width: 100%;
            margin-bottom: 15px;
        }
        .reasons-table {
            width: 100%;
            border-collapse: collapse;
        }
        .reasons-table td {
            width: 50%;
            vertical-align: top;
            padding: 3px 0;
        }
        .checkbox-item {
            font-size: 9pt;
            margin-bottom: 4px;
        }
        .checkbox-box {
            width: 13px;
            height: 13px;
            border: 1px solid #000;
            display: inline-block;
            text-align: center;
            font-size: 8.5pt;
            font-weight: bold;
            line-height: 12px;
            margin-right: 8px;
            vertical-align: middle;
        }
        .checkbox-text {
            display: inline-block;
            vertical-align: middle;
        }
        .case-position-box {
            border: 1px solid #000;
            padding: 10px;
            min-height: 80px;
            white-space: pre-wrap;
            margin-bottom: 15px;
            font-size: 9.5pt;
        }
        .note-box {
            border: 1px solid #000;
            padding: 8px;
            margin-bottom: 20px;
            font-size: 9pt;
        }
        .signature-section {
            width: 100%;
            margin-top: 20px;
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
            margin-top: 8px;
            height: 65px;
            text-align: center;
        }
        .sig-box img {
            max-height: 60px;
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
    
    <div class="title">Pernyataan Keberatan atas Permohonan Informasi</div>
    <div class="reg-number">No. Pengajuan Keberatan : <b>{{ $objection->reg_number }}</b></div>
    
    <div class="section-title">A. INFORMASI PENGAJU KEBERATAN</div>
    <table class="form-table">
        <tr>
            <td class="label">Nomor Pendaftaran Permohonan</td>
            <td class="colon">:</td>
            <td class="value"><strong>{{ $objection->request_reg_number }}</strong></td>
        </tr>
        <tr>
            <td class="label">Tujuan Penggunaan Informasi</td>
            <td class="colon">:</td>
            <td class="value">{{ $objection->info_purpose }}</td>
        </tr>
    </table>

    <div class="sub-section-title">Identitas Pemohon</div>
    <table class="form-table">
        <tr>
            <td class="label">Nama Lengkap</td>
            <td class="colon">:</td>
            <td class="value"><strong>{{ $objection->name }}</strong></td>
        </tr>
        <tr>
            <td class="label">Alamat</td>
            <td class="colon">:</td>
            <td class="value">{{ $objection->address }}</td>
        </tr>
        <tr>
            <td class="label">Pekerjaan</td>
            <td class="colon">:</td>
            <td class="value">{{ $objection->occupation }}</td>
        </tr>
        <tr>
            <td class="label">Email</td>
            <td class="colon">:</td>
            <td class="value">{{ $objection->email }}</td>
        </tr>
        <tr>
            <td class="label">No. Telepon/HP</td>
            <td class="colon">:</td>
            <td class="value">{{ $objection->phone }}</td>
        </tr>
    </table>

    @if($objection->proxy_name)
    <div class="sub-section-title">Identitas Kuasa Pemohon</div>
    <table class="form-table">
        <tr>
            <td class="label">Nama Lengkap Kuasa</td>
            <td class="colon">:</td>
            <td class="value"><strong>{{ $objection->proxy_name }}</strong></td>
        </tr>
        <tr>
            <td class="label">Alamat Kuasa</td>
            <td class="colon">:</td>
            <td class="value">{{ $objection->proxy_address ?: '-' }}</td>
        </tr>
        <tr>
            <td class="label">No. Telepon Kuasa</td>
            <td class="colon">:</td>
            <td class="value">{{ $objection->proxy_phone ?: '-' }}</td>
        </tr>
    </table>
    @endif

    <div class="section-title">B. ALASAN PENGAJUAN KEBERATAN</div>
    @php
        $reasons = $objection->reasons ?: [];
        $isChecked = function($code) use ($reasons) {
            return in_array($code, $reasons) ? 'v' : '';
        };
    @endphp
    <div class="reasons-container">
        <table class="reasons-table">
            <tr>
                <td>
                    <div class="checkbox-item">
                        <span class="checkbox-box">{{ $isChecked('a') }}</span>
                        <span class="checkbox-text">a. Permohonan informasi ditolak</span>
                    </div>
                    <div class="checkbox-item">
                        <span class="checkbox-box">{{ $isChecked('b') }}</span>
                        <span class="checkbox-text">b. Informasi tidak berkala disediakan</span>
                    </div>
                    <div class="checkbox-item">
                        <span class="checkbox-box">{{ $isChecked('c') }}</span>
                        <span class="checkbox-text">c. Permintaan informasi tidak ditanggapi</span>
                    </div>
                    <div class="checkbox-item">
                        <span class="checkbox-box">{{ $isChecked('d') }}</span>
                        <span class="checkbox-text">d. Permintaan informasi ditanggapi tidak sebagaimana yang diminta</span>
                    </div>
                </td>
                <td>
                    <div class="checkbox-item">
                        <span class="checkbox-box">{{ $isChecked('e') }}</span>
                        <span class="checkbox-text">e. Permintaan informasi tidak dipenuhi</span>
                    </div>
                    <div class="checkbox-item">
                        <span class="checkbox-box">{{ $isChecked('f') }}</span>
                        <span class="checkbox-text">f. Biaya yang dikenakan terlalu tinggi</span>
                    </div>
                    <div class="checkbox-item">
                        <span class="checkbox-box">{{ $isChecked('g') }}</span>
                        <span class="checkbox-text">g. Informasi disampaikan melebihi jangka waktu yang ditentukan</span>
                    </div>
                </td>
            </tr>
        </table>
    </div>

    <div class="section-title">C. KASUS POSISI</div>
    <div class="case-position-box">{{ $objection->case_position }}</div>

    <div class="section-title">D. HARI/TANGGAL TANGGAPAN ATAS KEBERATAN WILL BE DIBERIKAN</div>
    <div class="note-box">
        Tanggapan atas keberatan permohonan informasi publik akan disampaikan dalam jangka waktu paling lambat 30 (tiga puluh) hari kerja sejak diterimanya keberatan.
        <br/><br/>
        Demikian keberatan ini saya sampaikan, atas perhatian dan tanggapannya, saya ucapkan terima kasih.
    </div>

    <div class="signature-section">
        <table class="signature-table">
            <tr>
                <td>
                    <div>Petugas PPID</div>
                    <div class="sig-box">
                        @if($objection->accepted_by_officer && $objection->accepted_by_officer['signature_url'] && $objection->acceptedBy && $objection->acceptedBy->signature_path && file_exists(storage_path('app/public/' . $objection->acceptedBy->signature_path)))
                            <img src="{{ storage_path('app/public/' . $objection->acceptedBy->signature_path) }}" alt="Tanda Tangan Petugas">
                        @else
                            <div style="border-bottom: 1px dashed #000; width: 140px; margin-top: 55px; display: inline-block;"></div>
                        @endif
                    </div>
                    <div style="margin-top: 4px; font-size: 9.5pt;">( <strong>{{ $objection->accepted_by_officer['name'] ?? '........................................' }}</strong> )</div>
                    @if($objection->accepted_by_officer && !empty($objection->accepted_by_officer['nip']))
                        <div style="font-size: 8.5pt; color: #444; margin-top: 2px;">NIP. {{ $objection->accepted_by_officer['nip'] }}</div>
                    @endif
                </td>
                <td>
                    <div>Tanjung Selor, {{ \Carbon\Carbon::parse($objection->created_at)->isoFormat('D MMMM Y') }}</div>
                    <div style="font-weight: bold; margin-bottom: 2px;">Pemohon Keberatan</div>
                    <div class="sig-box">
                        @if($objection->signature_path && file_exists(storage_path('app/public/' . $objection->signature_path)))
                            <img src="{{ storage_path('app/public/' . $objection->signature_path) }}" alt="Tanda Tangan Pemohon">
                        @else
                            <div style="height: 55px;"></div>
                        @endif
                    </div>
                    <div style="margin-top: 4px; font-size: 9.5pt;">( <strong>{{ $objection->name }}</strong> )</div>
                </td>
            </tr>
        </table>
    </div>
</body>
</html>
