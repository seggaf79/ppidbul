export interface RequestItemForPrint {
    id: number;
    reg_number: string;
    name: string;
    address: string;
    phone: string;
    email: string;
    occupation: string;
    info_details: string;
    info_purpose: string;
    obtain_method: string;
    copy_format: string | null;
    identity_proof_url?: string | null;
    signature_url?: string | null;
    accepted_by_officer?: {
        name: string;
        nip?: string | null;
        jabatan?: string | null;
        signature_url?: string | null;
    } | null;
    created_at: string;
}

export function printRequest(request: RequestItemForPrint) {
    const printWindow = window.open('', '_blank');
    if (!printWindow) return;

    const obtain1 = request.obtain_method === 'Melihat/Membaca/Mendengarkan/Mencatat' ? 'checked' : '';
    const obtain2 = request.obtain_method === 'Mendapatkan Salinan Informasi (Hard Copy/Soft Copy)' ? 'checked' : '';

    const copy1 = request.copy_format === 'Mengambil Langsung' ? 'checked' : '';
    const copy2 = request.copy_format === 'Kurir' ? 'checked' : '';
    const copy3 = request.copy_format === 'Pos' ? 'checked' : '';
    const copy4 = request.copy_format === 'E-mail' ? 'checked' : '';

    // If signature_url doesn't exist, we can construct the fallback asset URL
    // since the signature path in backend is standard public asset
    const signatureUrl = request.signature_url || '';
    const dateFormatted = new Date(request.created_at).toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
    });

    const officer = request.accepted_by_officer;
    const officerName = officer?.name || '........................................';
    const officerSignatureUrl = officer?.signature_url || '';
    const officerNip = officer?.nip ? `NIP. ${officer.nip}` : '';

    const htmlContent = `
    <!DOCTYPE html>
    <html lang="id">
    <head>
        <meta charset="UTF-8">
        <title>Permohonan Informasi - ${request.reg_number}</title>
        <style>
            @media print {
                body { margin: 1cm 1.5cm; font-family: 'Bookman Old Style', 'Georgia', serif; font-size: 10pt; color: #000; }
                .no-print { display: none; }
            }
            body {
                font-family: 'Bookman Old Style', 'Georgia', serif;
                font-size: 10.5pt;
                line-height: 1.5;
                color: #000;
                max-width: 800px;
                margin: 0 auto;
                padding: 10px;
            }
            .header-kop {
                text-align: center;
                margin-bottom: 10px;
                padding-bottom: 0;
            }
            .header-kop img {
                width: 100%;
                height: auto;
                display: block;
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
                padding: 7px 4px;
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
            .checkbox-item {
                display: flex;
                align-items: center;
                margin-bottom: 5px;
            }
            .checkbox-box {
                width: 13px;
                height: 13px;
                border: 1px solid #000;
                margin-right: 8px;
                display: inline-flex;
                align-items: center;
                justify-content: center;
                font-size: 9pt;
                font-weight: bold;
                line-height: 1;
            }
            .signature-section {
                width: 100%;
                margin-top: 30px;
                page-break-inside: avoid;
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
                display: flex;
                align-items: center;
                justify-content: center;
            }
            .sig-box img {
                max-height: 65px;
                width: auto;
                object-fit: contain;
            }
            .print-btn {
                background-color: #2563eb;
                color: #fff;
                padding: 8px 16px;
                border: none;
                border-radius: 6px;
                font-weight: bold;
                cursor: pointer;
                font-family: sans-serif;
                font-size: 12px;
                box-shadow: 0 2px 4px rgba(0,0,0,0.1);
            }
        </style>
    </head>
    <body>
        <div class="no-print" style="text-align: right; margin-bottom: 15px;">
            <button class="print-btn" onclick="window.print()">PDF Formulir</button>
        </div>
        
        <div class="header-kop">
            <img src="/kop_ppid.png" alt="Kop PPID Bulungan">
        </div>
        
        <div class="title">FORMULIR PERMOHONAN INFORMASI PUBLIK</div>
        <div class="reg-number">No. Pendaftaran : <b>${request.reg_number}</b></div>
        
        <table class="form-table">
            <tr>
                <td class="label">Nama</td>
                <td class="colon">:</td>
                <td class="value"><strong>${request.name}</strong></td>
            </tr>
            <tr>
                <td class="label">Alamat</td>
                <td class="colon">:</td>
                <td class="value">${request.address}</td>
            </tr>
            <tr>
                <td class="label">Nomor Telepon/Email</td>
                <td class="colon">:</td>
                <td class="value">${request.phone} / ${request.email}</td>
            </tr>
            <tr>
                <td class="label">Pekerjaan</td>
                <td class="colon">:</td>
                <td class="value">${request.occupation}</td>
            </tr>
            <tr>
                <td class="label">Rincian Informasi yang Dibutuhkan</td>
                <td class="colon">:</td>
                <td class="value" style="white-space: pre-wrap;">${request.info_details}</td>
            </tr>
            <tr>
                <td class="label">Tujuan Penggunaan Informasi</td>
                <td class="colon">:</td>
                <td class="value" style="white-space: pre-wrap;">${request.info_purpose}</td>
            </tr>
            <tr>
                <td class="label">Cara Memperoleh Informasi**</td>
                <td class="colon">:</td>
                <td class="value">
                    <div class="checkbox-item">
                        <div class="checkbox-box">${obtain1 ? '✓' : ''}</div>
                        Melihat / membaca / mendengarkan / mencatat
                    </div>
                    <div class="checkbox-item">
                        <div class="checkbox-box">${obtain2 ? '✓' : ''}</div>
                        Mendapatkan salinan informasi (hardcopy / softcopy)***
                    </div>
                </td>
            </tr>
            <tr>
                <td class="label">Cara Mendapatkan Salinan Informasi***</td>
                <td class="colon">:</td>
                <td class="value">
                    <div class="checkbox-item">
                        <div class="checkbox-box">${copy1 ? '✓' : ''}</div>
                        Mengambil Langsung
                    </div>
                    <div class="checkbox-item">
                        <div class="checkbox-box">${copy2 ? '✓' : ''}</div>
                        Kurir
                    </div>
                    <div class="checkbox-item">
                        <div class="checkbox-box">${copy3 ? '✓' : ''}</div>
                        Pos
                    </div>
                    <div class="checkbox-item">
                        <div class="checkbox-box">${copy4 ? '✓' : ''}</div>
                        Email
                    </div>
                </td>
            </tr>
        </table>
        
        <div class="signature-section">
            <table class="signature-table">
                <tr>
                    <td>
                        <div>Petugas PPID</div>
                        <div class="sig-box">
                            ${officerSignatureUrl ? `<img src="${officerSignatureUrl}" alt="Tanda Tangan Petugas">` : '<div style="border-bottom: 1px dashed #000; width: 140px; margin-top: 55px;"></div>'}
                        </div>
                        <div style="margin-top: 4px; font-size: 9.5pt;">( <strong>${officerName}</strong> )</div>
                        ${officerNip ? `<div style="font-size: 8.5pt; color: #444; margin-top: 2px;">${officerNip}</div>` : ''}
                    </td>
                    <td>
                        <div>Tanjung Selor, ${dateFormatted}</div>
                        <div style="font-weight: bold; margin-bottom: 2px;">Pemohon Informasi</div>
                        <div class="sig-box">
                            ${signatureUrl ? `<img src="${signatureUrl}" alt="Tanda Tangan Pemohon">` : '<div style="height: 55px;"></div>'}
                        </div>
                        <div style="margin-top: 4px; font-size: 9.5pt;">( <strong>${request.name}</strong> )</div>
                    </td>
                </tr>
            </table>
        </div>
        
        <script>
            window.onload = function() {
                setTimeout(function() {
                    window.print();
                }, 350);
            }
        </script>
    </body>
    </html>
    `;

    printWindow.document.open();
    printWindow.document.write(htmlContent);
    printWindow.document.close();
}

export function printReceipt(request: RequestItemForPrint) {
    const printWindow = window.open('', '_blank');
    if (!printWindow) return;

    const signatureUrl = request.signature_url || '';
    const dateFormatted = new Date(request.created_at).toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
    });

    const officer = request.accepted_by_officer;
    const officerName = officer?.name || '........................................';
    const officerSignatureUrl = officer?.signature_url || '';
    const officerNip = officer?.nip ? `NIP. ${officer.nip}` : '';

    const htmlContent = `
    <!DOCTYPE html>
    <html lang="id">
    <head>
        <meta charset="UTF-8">
        <title>Tanda Terima Permohonan - ${request.reg_number}</title>
        <style>
            @media print {
                body { margin: 1cm 1.5cm; font-family: 'Bookman Old Style', 'Georgia', serif; font-size: 10pt; color: #000; }
                .no-print { display: none; }
            }
            body {
                font-family: 'Bookman Old Style', 'Georgia', serif;
                font-size: 10.5pt;
                line-height: 1.5;
                color: #000;
                max-width: 800px;
                margin: 0 auto;
                padding: 10px;
            }
            .header-kop {
                text-align: center;
                margin-bottom: 10px;
                padding-bottom: 0;
            }
            .header-kop img {
                width: 100%;
                height: auto;
                display: block;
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
                padding: 7px 4px;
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
                page-break-inside: avoid;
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
                display: flex;
                align-items: center;
                justify-content: center;
            }
            .sig-box img {
                max-height: 65px;
                width: auto;
                object-fit: contain;
            }
            .print-btn {
                background-color: #2563eb;
                color: #fff;
                padding: 8px 16px;
                border: none;
                border-radius: 6px;
                font-weight: bold;
                cursor: pointer;
                font-family: sans-serif;
                font-size: 12px;
                box-shadow: 0 2px 4px rgba(0,0,0,0.1);
            }
        </style>
    </head>
    <body>
        <div class="no-print" style="text-align: right; margin-bottom: 15px;">
            <button class="print-btn" onclick="window.print()">PDF Tanda Terima</button>
        </div>
        
        <div class="header-kop">
            <img src="/kop_ppid.png" alt="Kop PPID Bulungan">
        </div>
        
        <div class="title">TANDA TERIMA PERMOHONAN INFORMASI</div>
        <div class="reg-number">No. Pendaftaran : <b>${request.reg_number}</b></div>
        
        <table class="form-table">
            <tr>
                <td class="label">Sudah Diterima Dari</td>
                <td class="colon">:</td>
                <td class="value"><strong>PPID Bulungan</strong></td>
            </tr>
            <tr>
                <td class="label">Nama Pemohon</td>
                <td class="colon">:</td>
                <td class="value"><strong>${request.name}</strong></td>
            </tr>
            <tr>
                <td class="label">Jenis Informasi</td>
                <td class="colon">:</td>
                <td class="value" style="white-space: pre-wrap;">${request.info_details}</td>
            </tr>
        </table>
        
        <div class="signature-section">
            <table class="signature-table">
                <tr>
                    <td>
                        <div style="font-weight: bold; margin-bottom: 2px;">Penerima</div>
                        <div class="sig-box">
                            ${signatureUrl ? `<img src="${signatureUrl}" alt="Tanda Tangan Penerima">` : '<div style="height: 55px;"></div>'}
                        </div>
                        <div style="margin-top: 4px; font-size: 9.5pt;">( <strong>${request.name}</strong> )</div>
                    </td>
                    <td>
                        <div>Tanjung Selor, ${dateFormatted}</div>
                        <div style="font-weight: bold; margin-bottom: 2px;">Petugas PPID</div>
                        <div class="sig-box">
                            ${officerSignatureUrl ? `<img src="${officerSignatureUrl}" alt="Tanda Tangan Petugas">` : '<div style="border-bottom: 1px dashed #000; width: 140px; margin-top: 55px;"></div>'}
                        </div>
                        <div style="margin-top: 4px; font-size: 9.5pt;">( <strong>${officerName}</strong> )</div>
                        ${officerNip ? `<div style="font-size: 8.5pt; color: #444; margin-top: 2px;">${officerNip}</div>` : ''}
                    </td>
                </tr>
            </table>
        </div>
        
        <script>
            window.onload = function() {
                setTimeout(function() {
                    window.print();
                }, 350);
            }
        </script>
    </body>
    </html>
    `;

    printWindow.document.open();
    printWindow.document.write(htmlContent);
    printWindow.document.close();
}
