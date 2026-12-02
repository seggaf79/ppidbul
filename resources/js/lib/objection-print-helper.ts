export interface ObjectionItemForPrint {
    id: number;
    reg_number: string;
    request_reg_number: string;
    info_purpose: string;
    name: string;
    address: string;
    phone: string;
    email: string;
    occupation: string;
    proxy_name?: string | null;
    proxy_address?: string | null;
    proxy_phone?: string | null;
    reasons: string[];
    case_position: string;
    signature_url?: string | null;
    created_at: string;
    accepted_by_officer?: {
        name: string;
        nip?: string | null;
        jabatan?: string | null;
        signature_url?: string | null;
    } | null;
}

export function printObjection(objection: ObjectionItemForPrint) {
    const printWindow = window.open('', '_blank');
    if (!printWindow) return;

    const reasons = objection.reasons || [];
    
    // Helper to check if a reason code is checked
    const isChecked = (code: string) => reasons.includes(code) ? '✓' : '';

    const signatureUrl = objection.signature_url || '';
    const dateFormatted = new Date(objection.created_at).toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
    });

    const officer = objection.accepted_by_officer;
    const officerName = officer?.name || '........................................';
    const officerSignatureUrl = officer?.signature_url || '';
    const officerNip = officer?.nip ? `NIP. ${officer.nip}` : '';

    const htmlContent = `
    <!DOCTYPE html>
    <html lang="id">
    <head>
        <meta charset="UTF-8">
        <title>Pengajuan Keberatan - ${objection.reg_number}</title>
        <style>
            @media print {
                body { margin: 1cm 1.5cm; font-family: 'Bookman Old Style', 'Georgia', serif; font-size: 9.5pt; color: #000; }
                .no-print { display: none; }
            }
            body {
                font-family: 'Bookman Old Style', 'Georgia', serif;
                font-size: 10pt;
                line-height: 1.4;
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
                display: grid;
                grid-template-columns: 1fr 1fr;
                gap: 8px;
                margin-bottom: 15px;
            }
            .checkbox-item {
                display: flex;
                align-items: flex-start;
                margin-bottom: 4px;
                font-size: 9pt;
            }
            .checkbox-box {
                width: 13px;
                height: 13px;
                border: 1px solid #000;
                margin-right: 8px;
                margin-top: 2px;
                display: inline-flex;
                align-items: center;
                justify-content: center;
                font-size: 8.5pt;
                font-weight: bold;
                line-height: 1;
                flex-shrink: 0;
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
                margin-top: 8px;
                height: 65px;
                display: flex;
                align-items: center;
                justify-content: center;
            }
            .sig-box img {
                max-height: 60px;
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
        
        <div class="title">Pernyataan Keberatan atas Permohonan Informasi</div>
        <div class="reg-number">No. Pengajuan Keberatan : <b>${objection.reg_number}</b></div>
        
        <div class="section-title">A. INFORMASI PENGAJU KEBERATAN</div>
        <table class="form-table">
            <tr>
                <td class="label">Nomor Pendaftaran Permohonan</td>
                <td class="colon">:</td>
                <td class="value"><strong>${objection.request_reg_number}</strong></td>
            </tr>
            <tr>
                <td class="label">Tujuan Penggunaan Informasi</td>
                <td class="colon">:</td>
                <td class="value">${objection.info_purpose}</td>
            </tr>
        </table>

        <div class="sub-section-title">Identitas Pemohon</div>
        <table class="form-table">
            <tr>
                <td class="label">Nama Lengkap</td>
                <td class="colon">:</td>
                <td class="value"><strong>${objection.name}</strong></td>
            </tr>
            <tr>
                <td class="label">Alamat</td>
                <td class="colon">:</td>
                <td class="value">${objection.address}</td>
            </tr>
            <tr>
                <td class="label">Pekerjaan</td>
                <td class="colon">:</td>
                <td class="value">${objection.occupation}</td>
            </tr>
            <tr>
                <td class="label">Email</td>
                <td class="colon">:</td>
                <td class="value">${objection.email}</td>
            </tr>
            <tr>
                <td class="label">No. Telepon/HP</td>
                <td class="colon">:</td>
                <td class="value">${objection.phone}</td>
            </tr>
        </table>

        ${objection.proxy_name ? `
        <div class="sub-section-title">Identitas Kuasa Pemohon</div>
        <table class="form-table">
            <tr>
                <td class="label">Nama Lengkap Kuasa</td>
                <td class="colon">:</td>
                <td class="value"><strong>${objection.proxy_name}</strong></td>
            </tr>
            <tr>
                <td class="label">Alamat Kuasa</td>
                <td class="colon">:</td>
                <td class="value">${objection.proxy_address || '-'}</td>
            </tr>
            <tr>
                <td class="label">No. Telepon Kuasa</td>
                <td class="colon">:</td>
                <td class="value">${objection.proxy_phone || '-'}</td>
            </tr>
        </table>
        ` : ''}

        <div class="section-title">B. ALASAN PENGAJUAN KEBERATAN</div>
        <div class="reasons-container">
            <div>
                <div class="checkbox-item">
                    <div class="checkbox-box">${isChecked('a')}</div>
                    <span>a. Permohonan informasi ditolak</span>
                </div>
                <div class="checkbox-item">
                    <div class="checkbox-box">${isChecked('b')}</div>
                    <span>b. Informasi tidak berkala disediakan</span>
                </div>
                <div class="checkbox-item">
                    <div class="checkbox-box">${isChecked('c')}</div>
                    <span>c. Permintaan informasi tidak ditanggapi</span>
                </div>
                <div class="checkbox-item">
                    <div class="checkbox-box">${isChecked('d')}</div>
                    <span>d. Permintaan informasi ditanggapi tidak sebagaimana yang diminta</span>
                </div>
            </div>
            <div>
                <div class="checkbox-item">
                    <div class="checkbox-box">${isChecked('e')}</div>
                    <span>e. Permintaan informasi tidak dipenuhi</span>
                </div>
                <div class="checkbox-item">
                    <div class="checkbox-box">${isChecked('f')}</div>
                    <span>f. Biaya yang dikenakan terlalu tinggi</span>
                </div>
                <div class="checkbox-item">
                    <div class="checkbox-box">${isChecked('g')}</div>
                    <span>g. Informasi disampaikan melebihi jangka waktu yang ditentukan</span>
                </div>
            </div>
        </div>

        <div class="section-title">C. KASUS POSISI</div>
        <div class="case-position-box">${objection.case_position}</div>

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
                            ${officerSignatureUrl ? `<img src="${officerSignatureUrl}" alt="Tanda Tangan Petugas">` : '<div style="border-bottom: 1px dashed #000; width: 140px; margin-top: 55px;"></div>'}
                        </div>
                        <div style="margin-top: 4px; font-size: 9.5pt;">( <strong>${officerName}</strong> )</div>
                        ${officerNip ? `<div style="font-size: 8.5pt; color: #444; margin-top: 2px;">${officerNip}</div>` : ''}
                    </td>
                    <td>
                        <div>Tanjung Selor, ${dateFormatted}</div>
                        <div style="font-weight: bold; margin-bottom: 2px;">Pemohon Keberatan</div>
                        <div class="sig-box">
                            ${signatureUrl ? `<img src="${signatureUrl}" alt="Tanda Tangan Pemohon">` : '<div style="height: 55px;"></div>'}
                        </div>
                        <div style="margin-top: 4px; font-size: 9.5pt;">( <strong>${objection.name}</strong> )</div>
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
