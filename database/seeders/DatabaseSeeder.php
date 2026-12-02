<?php

namespace Database\Seeders;

use App\Models\PublicInformationList;
use App\Models\PublicInformationObjection;
use App\Models\PublicInformationRequest;
use App\Models\User;
use App\Models\Faq;
use App\Models\News;
use App\Models\ContactMessage;
use App\Models\Download;
use App\Models\Survey;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Storage;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // Ensure signatures directory and dummy signature exist
        if (! Storage::disk('public')->exists('signatures')) {
            Storage::disk('public')->makeDirectory('signatures');
        }
        if (! Storage::disk('public')->exists('signatures/dummy_signature.png')) {
            $dummySig = base64_decode('iVBORw0KGgoAAAANSUhEUgAAAJYAAAA8CAYAAABm68L/AAAABmJLR0QA/wD/AP+gvaeTAAAAI0lEQVR42u3BAQ0AAADCoPdPbQ43oAAAAAAAAAAAAAAAAAAAvgw42wABR9c+yAAAAABJRU5ErkJggg==');
            Storage::disk('public')->put('signatures/dummy_signature.png', $dummySig);
        }

        // Seed default OPDs
        $dinkes = \App\Models\Opd::create(['name' => 'Dinas Kesehatan', 'singkatan' => 'Dinkes']);
        $disdikbud = \App\Models\Opd::create(['name' => 'Dinas Pendidikan dan Kebudayaan', 'singkatan' => 'Disdikbud']);
        $dinsos = \App\Models\Opd::create(['name' => 'Dinas Sosial', 'singkatan' => 'Dinsos']);
        $dpupr = \App\Models\Opd::create(['name' => 'Dinas Pekerjaan Umum dan Penataan Ruang', 'singkatan' => 'DPUPR']);

        // User Seggaf (Super Admin)
        $seggaf = User::factory()->superAdmin()->create([
            'name' => 'Seggaf',
            'email' => 'seggaf@gmail.com',
            'password' => bcrypt('###Unlam1996'),
            'opd' => 'PPID Utama',
            'opd_id' => null,
            'nip' => '199607152026031001',
            'jabatan' => 'Kepala Bidang Layanan Informasi',
            'signature_path' => 'signatures/dummy_signature.png',
        ]);

        // Super Admin
        User::factory()->superAdmin()->create([
            'name' => 'Super Admin',
            'email' => 'superadmin@example.com',
            'password' => bcrypt('password'),
            'opd' => 'PPID Utama',
            'opd_id' => null,
            'nip' => '198801012015011002',
            'jabatan' => 'Administrator Sistem',
            'signature_path' => 'signatures/dummy_signature.png',
        ]);

        // Admin
        User::factory()->admin()->create([
            'name' => 'Admin',
            'email' => 'admin@example.com',
            'password' => bcrypt('password'),
            'opd' => 'PPID Utama',
            'opd_id' => null,
            'nip' => '199002022017021003',
            'jabatan' => 'Petugas Pelaksana PPID',
            'signature_path' => 'signatures/dummy_signature.png',
        ]);

        // OPD
        User::factory()->opd()->create([
            'name' => 'OPD User',
            'email' => 'opd@example.com',
            'password' => bcrypt('password'),
            'opd' => $dinkes->name,
            'opd_id' => $dinkes->id,
            'nip' => '199503032020032004',
            'jabatan' => 'Staf Penghubung OPD',
            'signature_path' => 'signatures/dummy_signature.png',
        ]);

        // Additional OPD User 1
        User::factory()->opd()->create([
            'name' => 'Ahmad Yani',
            'email' => 'ahmadyani@example.com',
            'password' => bcrypt('password'),
            'opd' => $disdikbud->name,
            'opd_id' => $disdikbud->id,
            'nip' => '199104042018011005',
            'jabatan' => 'Admin Bidang Informasi Pendidikan',
            'signature_path' => 'signatures/dummy_signature.png',
        ]);

        // Additional OPD User 2
        User::factory()->opd()->create([
            'name' => 'Rina Wijaya',
            'email' => 'rinawijaya@example.com',
            'password' => bcrypt('password'),
            'opd' => $dinsos->name,
            'opd_id' => $dinsos->id,
            'nip' => '199305052021022006',
            'jabatan' => 'Staf Penghubung PPID Dinsos',
            'signature_path' => 'signatures/dummy_signature.png',
        ]);

        // Additional OPD User 3
        User::factory()->opd()->create([
            'name' => 'Hendra Kusuma',
            'email' => 'hendrakusuma@example.com',
            'password' => bcrypt('password'),
            'opd' => $dpupr->name,
            'opd_id' => $dpupr->id,
            'nip' => '198906062016031007',
            'jabatan' => 'Operator PPID PUPR',
            'signature_path' => 'signatures/dummy_signature.png',
        ]);

        // Ensure identity proofs directory and file exist
        if (! Storage::disk('public')->exists('identity_proofs')) {
            Storage::disk('public')->makeDirectory('identity_proofs');
        }
        if (! Storage::disk('public')->exists('identity_proofs/dummy_identitas.png')) {
            $dummyKtp = base64_decode('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==');
            Storage::disk('public')->put('identity_proofs/dummy_identitas.png', $dummyKtp);
        }

        // Create 5 dummy public information requests
        $dummies = [
            [
                'name' => 'Budi Santoso',
                'address' => 'Jl. Jenderal Sudirman No. 45, RT 02/RW 01, Tanjung Selor, Bulungan',
                'phone' => '081234567890',
                'email' => 'budi.santoso@gmail.com',
                'occupation' => 'Wiraswasta',
                'info_details' => "Rincian Rencana Kerja dan Anggaran (RKA) Dinas Pendidikan Kabupaten Bulungan Tahun Anggaran 2026.\nKhususnya pada alokasi pembangunan sarana prasarana sekolah dasar di pedalaman.",
                'info_purpose' => 'Sebagai bahan kajian transparansi anggaran publik oleh LSM lokal.',
                'obtain_method' => 'Mendapatkan Salinan Informasi (Hard Copy/Soft Copy)',
                'copy_format' => 'E-mail',
                'identity_proof_path' => 'identity_proofs/dummy_identitas.png',
                'signature_path' => 'signatures/dummy_signature.png',
                'status' => 'Diterima',
            ],
            [
                'name' => 'Siti Aminah',
                'address' => 'Jl. Ahmad Yani Gang 3, Tanjung Selor Hilir, Bulungan',
                'phone' => '085298765432',
                'email' => 'siti.aminah@yahoo.com',
                'occupation' => 'Mahasiswa',
                'info_details' => 'Data jumlah penerima beasiswa pendidikan daerah tingkat D3/S1 Kabupaten Bulungan tahun akademik 2024/2025 beserta rincian asal kecamatan penerima.',
                'info_purpose' => 'Digunakan untuk keperluan penelitian skripsi mengenai pemerataan akses pendidikan tinggi di Bulungan.',
                'obtain_method' => 'Mendapatkan Salinan Informasi (Hard Copy/Soft Copy)',
                'copy_format' => 'Mengambil Langsung',
                'identity_proof_path' => 'identity_proofs/dummy_identitas.png',
                'signature_path' => 'signatures/dummy_signature.png',
                'status' => 'Diterima',
            ],
            [
                'name' => 'Rian Hidayat',
                'address' => 'Jl. Kolonel Soetadji No. 12, Tanjung Selor, Bulungan',
                'phone' => '082155443322',
                'email' => 'rian.hidayat@outlook.com',
                'occupation' => 'Karyawan Swasta',
                'info_details' => 'Dokumen Analisis Mengenai Dampak Lingkungan Hidup (AMDAL) terkait rencana perluasan kawasan industri Pelabuhan Pesona Bulungan.',
                'info_purpose' => 'Untuk mengevaluasi potensi dampak lingkungan terhadap pemukiman warga sekitar pelabuhan.',
                'obtain_method' => 'Melihat/Membaca/Mendengarkan/Mencatat',
                'copy_format' => null,
                'identity_proof_path' => 'identity_proofs/dummy_identitas.png',
                'signature_path' => 'signatures/dummy_signature.png',
                'status' => 'Diterima',
            ],
            [
                'name' => 'Dewi Lestari',
                'address' => 'Jl. Sengkawit RT 05/RW 02, Tanjung Selor Timur, Bulungan',
                'phone' => '087766554433',
                'email' => 'dewi.lestari@gmail.com',
                'occupation' => 'PNS',
                'info_details' => 'Laporan Laba/Rugi serta realisasi investasi Perusahaan Daerah (Perumda) Bulungan Jaya selama periode tahun buku 2023 - 2025.',
                'info_purpose' => 'Sebagai bahan referensi pembanding laporan keuangan daerah.',
                'obtain_method' => 'Mendapatkan Salinan Informasi (Hard Copy/Soft Copy)',
                'copy_format' => 'Pos',
                'identity_proof_path' => 'identity_proofs/dummy_identitas.png',
                'signature_path' => 'signatures/dummy_signature.png',
                'status' => 'Diterima',
            ],
            [
                'name' => 'Joko Susilo',
                'address' => 'Jl. Sabanar Lama No. 88, Tanjung Selor Barat, Bulungan',
                'phone' => '081399887766',
                'email' => 'joko.susilo@hotmail.com',
                'occupation' => 'Wiraswasta / Pelaku Pariwisata',
                'info_details' => 'Data statistik jumlah kunjungan wisatawan domestik dan mancanegara ke destinasi wisata Kabupaten Bulungan per-bulan sepanjang tahun 2024 dan 2025.',
                'info_purpose' => 'Sebagai bahan perencanaan bisnis akomodasi dan paket wisata di Bulungan.',
                'obtain_method' => 'Melihat/Membaca/Mendengarkan/Mencatat',
                'copy_format' => null,
                'identity_proof_path' => 'identity_proofs/dummy_identitas.png',
                'signature_path' => 'signatures/dummy_signature.png',
                'status' => 'Diterima',
            ],
        ];

        $requestRegs = [];
        foreach ($dummies as $dummy) {
            $regNumber = 'PPID-'.str_pad(random_int(0, 99999999), 8, '0', STR_PAD_LEFT);
            $dummy['reg_number'] = $regNumber;
            $dummy['accepted_by_id'] = $seggaf->id;
            PublicInformationRequest::create($dummy);
            $requestRegs[] = $regNumber;
        }

        // Create 3 dummy public information objections
        $dummyObjections = [
            [
                'request_reg_number' => $requestRegs[0] ?? 'PPID-12345678',
                'info_purpose' => 'Sebagai bahan kajian transparansi anggaran publik oleh LSM lokal.',
                'name' => 'Budi Santoso',
                'address' => 'Jl. Jenderal Sudirman No. 45, RT 02/RW 01, Tanjung Selor, Bulungan',
                'phone' => '081234567890',
                'email' => 'budi.santoso@gmail.com',
                'occupation' => 'Wiraswasta',
                'proxy_name' => null,
                'proxy_address' => null,
                'proxy_phone' => null,
                'proxy_letter_path' => null,
                'reasons' => ['a', 'c'],
                'case_position' => "Permohonan kami ditolak dengan alasan yang tidak jelas oleh petugas PPID Utama. Informasi yang kami minta menyangkut anggaran publik dan seharusnya terbuka.\nSelain itu, tidak ada tanggapan resmi tertulis yang menjelaskan dasar hukum penolakan tersebut.",
                'signature_path' => 'signatures/dummy_signature.png',
                'status' => 'Diterima',
                'accepted_by_id' => $seggaf->id,
            ],
            [
                'request_reg_number' => $requestRegs[1] ?? 'PPID-87654321',
                'info_purpose' => 'Digunakan untuk keperluan penelitian skripsi mengenai pemerataan akses pendidikan tinggi di Bulungan.',
                'name' => 'Siti Aminah',
                'address' => 'Jl. Ahmad Yani Gang 3, Tanjung Selor Hilir, Bulungan',
                'phone' => '085298765432',
                'email' => 'siti.aminah@yahoo.com',
                'occupation' => 'Mahasiswa',
                'proxy_name' => 'LBH Bulungan Peduli',
                'proxy_address' => 'Jl. Merdeka No. 10, Tanjung Selor, Bulungan',
                'proxy_phone' => '0811998877',
                'proxy_letter_path' => null,
                'reasons' => ['g', 'f'],
                'case_position' => 'Pihak PPID Bulungan memberikan informasi melebihi batas waktu 10+7 hari kerja tanpa pemberitahuan tertulis perpanjangan waktu.\nSelain itu, kami dibebankan biaya penggandaan dokumen yang tidak wajar dan tidak disertai rincian biaya yang sah.',
                'signature_path' => 'signatures/dummy_signature.png',
                'status' => 'Diterima',
                'accepted_by_id' => $seggaf->id,
            ],
            [
                'request_reg_number' => $requestRegs[2] ?? 'PPID-55443322',
                'info_purpose' => 'Untuk mengevaluasi potensi dampak lingkungan terhadap pemukiman warga sekitar pelabuhan.',
                'name' => 'Rian Hidayat',
                'address' => 'Jl. Kolonel Soetadji No. 12, Tanjung Selor, Bulungan',
                'phone' => '082155443322',
                'email' => 'rian.hidayat@outlook.com',
                'occupation' => 'Karyawan Swasta',
                'proxy_name' => null,
                'proxy_address' => null,
                'proxy_phone' => null,
                'proxy_letter_path' => null,
                'reasons' => ['b', 'e'],
                'case_position' => 'Informasi AMDAL pelabuhan yang kami minta tidak dipenuhi oleh OPD terkait dengan dalih dokumen dikecualikan. Namun dokumen AMDAL seharusnya bersifat terbuka untuk masyarakat terdampak berdasarkan UU KIP.',
                'signature_path' => 'signatures/dummy_signature.png',
                'status' => 'Diterima',
                'accepted_by_id' => $seggaf->id,
            ],
        ];

        foreach ($dummyObjections as $objection) {
            $objection['reg_number'] = 'KEB-'.str_pad(random_int(0, 99999999), 8, '0', STR_PAD_LEFT);
            PublicInformationObjection::create($objection);
        }

        // Create dummy document for DIP
        if (! Storage::disk('public')->exists('dip_documents')) {
            Storage::disk('public')->makeDirectory('dip_documents');
        }
        if (! Storage::disk('public')->exists('dip_documents/dummy_dip.pdf')) {
            $dummyPdf = base64_decode('JVBERi0xLjQKMSAwIG9iago8PAovVHlwZSAvQ2F0YWxvZwovUGFnZXMgMiAwIFIKPj4KZW5kb2JqCjIgMCBvYmoKPDwKL1R5cGUgL1BhZ2VzCi9LaWRzIFszIDAgUl0KL0NvdW50IDEKPj4KZW5kb2JqCjMgMCBvYmoKPDwKL1R5cGUgL1BhZ2UKL1BhcmVudCAyIDAgUgovTWVkaWFCb3ggWzAgMCA1OTUgODQyXQovQ29udGVudHMgNCAwIFIKPj4KZW5kb2JqCjQgMCBvYmoKPDwKL0xlbmd0aCA1OQo+PgpzdHJlYW0KQlQKL0YxIDEyIFRmCjcyIDcxNSBUZCAoRG9rdW1lbiBEaWZhcnRpcGthbiBEb2t1bWVuIERJUCkgVGoKRVQKZW5kc3RyZWFtCmVuZG9iagoKeHJlZgowIDUKMDAwMDAwMDAwMCA2NTUzNSBmIAowMDAwMDAwMDA5IDAwMDAwIG4gCjAwMDAwMDAwNTYgMDAwMDAgbiAKMDAwMDAwMDExMSAwMDAwMCBuIAowMDAwMDAwMjEyIDAwMDAwIG4gCnRyYWlsZXIKPDwKL1NpemUgNQovUm9vdCAxIDAgUgo+PgpzdGFydHhyZWYKMzIwCiUlRU9GCg==');
            Storage::disk('public')->put('dip_documents/dummy_dip.pdf', $dummyPdf);
        }

        // Seeding 2 DIP data entries for each OPD
        $dipEntries = [
            // Dinas Kesehatan
            [
                'opd' => 'Dinas Kesehatan',
                'info_summary' => 'Laporan Kinerja Instansi Pemerintah (LKIP) Dinas Kesehatan Kabupaten Bulungan Tahun 2025.',
                'info_type' => 'Informasi Berkala',
                'managing_officer' => 'Sekretariat Dinas Kesehatan',
                'responsible_person' => 'Sekretaris Dinas Kesehatan',
                'creation_place_time' => 'Tanjung Selor, Januari 2026',
                'available_format' => 'Online',
                'retention_period' => '5 Tahun',
                'document_path' => 'dip_documents/dummy_dip.pdf',
                'year' => 2026,
            ],
            [
                'opd' => 'Dinas Kesehatan',
                'info_summary' => 'Rencana Strategis (Renstra) Dinas Kesehatan Kabupaten Bulungan Periode 2021-2026.',
                'info_type' => 'Informasi Setiap Saat',
                'managing_officer' => 'Dinas Kesehatan',
                'responsible_person' => 'Kepala Dinas Kesehatan',
                'creation_place_time' => 'Tanjung Selor, 2021',
                'available_format' => 'Cetak',
                'retention_period' => '10 Tahun',
                'document_path' => 'dip_documents/dummy_dip.pdf',
                'year' => 2026,
            ],
            // Dinas Pendidikan dan Kebudayaan
            [
                'opd' => 'Dinas Pendidikan dan Kebudayaan',
                'info_summary' => 'Laporan Rekapitulasi Data Penerima Beasiswa Pendidikan Bulungan Pintar Tahun 2025.',
                'info_type' => 'Informasi Berkala',
                'managing_officer' => 'Bidang Pembinaan SD dan SMP',
                'responsible_person' => 'Kepala Bidang Pembinaan SD dan SMP',
                'creation_place_time' => 'Tanjung Selor, Desember 2025',
                'available_format' => 'Online',
                'retention_period' => '5 Tahun',
                'document_path' => 'dip_documents/dummy_dip.pdf',
                'year' => 2025,
            ],
            [
                'opd' => 'Dinas Pendidikan dan Kebudayaan',
                'info_summary' => 'Daftar Sarana dan Prasarana Sekolah Dasar Terpencil di Kabupaten Bulungan.',
                'info_type' => 'Informasi Setiap Saat',
                'managing_officer' => 'Dinas Pendidikan dan Kebudayaan',
                'responsible_person' => 'Kepala Dinas Pendidikan dan Kebudayaan',
                'creation_place_time' => 'Tanjung Selor, Maret 2026',
                'available_format' => 'Cetak',
                'retention_period' => '5 Tahun',
                'document_path' => 'dip_documents/dummy_dip.pdf',
                'year' => 2026,
            ],
            // Dinas Sosial
            [
                'opd' => 'Dinas Sosial',
                'info_summary' => 'Daftar Penerima Bantuan Sosial Permakanan Lanjut Usia dan Disabilitas Tahun 2025.',
                'info_type' => 'Informasi Setiap Saat',
                'managing_officer' => 'Bidang Rehabilitasi Sosial',
                'responsible_person' => 'Kepala Bidang Rehabilitasi Sosial',
                'creation_place_time' => 'Tanjung Selor, November 2025',
                'available_format' => 'Online',
                'retention_period' => '3 Tahun',
                'document_path' => 'dip_documents/dummy_dip.pdf',
                'year' => 2025,
            ],
            [
                'opd' => 'Dinas Sosial',
                'info_summary' => 'Prosedur Tetap (Protap) Penyaluran Bantuan Tanggap Darurat Bencana Alam Kabupaten Bulungan.',
                'info_type' => 'Informasi Serta Merta',
                'managing_officer' => 'Dinas Sosial',
                'responsible_person' => 'Kepala Dinas Sosial',
                'creation_place_time' => 'Tanjung Selor, Februari 2026',
                'available_format' => 'Cetak',
                'retention_period' => '10 Tahun',
                'document_path' => 'dip_documents/dummy_dip.pdf',
                'year' => 2026,
            ],
            // Dinas Pekerjaan Umum dan Penataan Ruang
            [
                'opd' => 'Dinas Pekerjaan Umum dan Penataan Ruang',
                'info_summary' => 'Dokumen Rencana Detail Tata Ruang (RDTR) Wilayah Perkotaan Tanjung Selor.',
                'info_type' => 'Informasi Setiap Saat',
                'managing_officer' => 'Bidang Tata Ruang',
                'responsible_person' => 'Kepala Bidang Tata Ruang',
                'creation_place_time' => 'Tanjung Selor, Mei 2024',
                'available_format' => 'Cetak',
                'retention_period' => '20 Tahun',
                'document_path' => 'dip_documents/dummy_dip.pdf',
                'year' => 2024,
            ],
            [
                'opd' => 'Dinas Pekerjaan Umum dan Penataan Ruang',
                'info_summary' => 'Laporan Progress Pembangunan Jalan dan Jembatan Penghubung Kecamatan Peso.',
                'info_type' => 'Informasi Berkala',
                'managing_officer' => 'Dinas Pekerjaan Umum dan Penataan Ruang',
                'responsible_person' => 'Kepala Dinas PUPR',
                'creation_place_time' => 'Tanjung Selor, April 2026',
                'available_format' => 'Online',
                'retention_period' => '7 Tahun',
                'document_path' => 'dip_documents/dummy_dip.pdf',
                'year' => 2026,
            ],
            // PPID Utama
            [
                'opd' => 'PPID Utama',
                'info_summary' => 'Laporan Rekapitulasi Layanan Permohonan Informasi Publik PPID Utama Kabupaten Bulungan Tahun 2025.',
                'info_type' => 'Informasi Berkala',
                'managing_officer' => 'PPID Utama',
                'responsible_person' => 'Kepala Bidang Layanan Informasi',
                'creation_place_time' => 'Tanjung Selor, Januari 2026',
                'available_format' => 'Online',
                'retention_period' => '5 Tahun',
                'document_path' => 'dip_documents/dummy_dip.pdf',
                'year' => 2026,
            ],
            [
                'opd' => 'PPID Utama',
                'info_summary' => 'Surat Keputusan (SK) Klasifikasi Informasi yang Dikecualikan PPID Utama Bulungan.',
                'info_type' => 'Informasi Setiap Saat',
                'managing_officer' => 'PPID Utama',
                'responsible_person' => 'Atasan PPID Utama Bulungan',
                'creation_place_time' => 'Tanjung Selor, Maret 2025',
                'available_format' => 'Cetak',
                'retention_period' => '30 Tahun',
                'document_path' => 'dip_documents/dummy_dip.pdf',
                'year' => 2025,
            ],
        ];

        foreach ($dipEntries as $entry) {
            // Assign record to an user with matching OPD to simulate realistic creation user_id
            $user = User::where('opd', $entry['opd'])->first();
            $entry['user_id'] = $user ? $user->id : $seggaf->id;
            PublicInformationList::create($entry);
        }

        // Seeding 10 FAQ entries
        $faqEntries = [
            [
                'question' => 'Bagaimana cara mengajukan Permohonan Informasi Publik secara online?',
                'answer' => "Anda dapat mengajukan permohonan informasi dengan membuka menu \"Permohonan Baru\" di website PPID ini.\n\nIsi formulir dengan lengkap yang mencakup identitas diri (KTP untuk perorangan, akta/SK untuk organisasi), rincian informasi yang diminta, tujuan penggunaan informasi, serta mengunggah tanda tangan elektronik Anda. Setelah dikirim, Anda akan mendapatkan nomor registrasi untuk melacak status permohonan Anda.",
                'sort_order' => 1,
                'is_published' => true,
            ],
            [
                'question' => 'Berapa lama batas waktu tanggapan atas Permohonan Informasi Publik yang saya ajukan?',
                'answer' => "Berdasarkan UU No. 14 Tahun 2008 tentang Keterbukaan Informasi Publik (UU KIP), PPID wajib memberikan tanggapan paling lambat 10 (sepuluh) hari kerja sejak permohonan diterima.\n\nPPID dapat memperpanjang waktu tanggapan maksimal 7 (tujuh) hari kerja berikutnya dengan menyertakan alasan tertulis kepada pemohon.",
                'sort_order' => 2,
                'is_published' => true,
            ],
            [
                'question' => 'Apakah ada biaya untuk mendapatkan salinan dokumen Informasi Publik?',
                'answer' => "Layanan permohonan informasi publik pada dasarnya tidak dipungut biaya (gratis).\n\nNamun, apabila pemohon meminta salinan dokumen fisik (hard copy), biaya penggandaan atau penyalinan dibebankan sepenuhnya kepada pemohon informasi, sedangkan salinan digital (soft copy) via email tidak dikenakan biaya.",
                'sort_order' => 3,
                'is_published' => true,
            ],
            [
                'question' => 'Bagaimana cara melacak status pengajuan Permohonan Informasi Publik saya?',
                'answer' => "Anda dapat memantau perkembangan permohonan Anda melalui menu \"Lacak Permohonan\" di website PPID.\n\nCukup masukkan nomor registrasi permohonan (contoh: PPID-xxxxxxxx) yang Anda dapatkan setelah berhasil melakukan pengajuan permohonan informasi.",
                'sort_order' => 4,
                'is_published' => true,
            ],
            [
                'question' => 'Apa yang dimaksud dengan Pengajuan Keberatan Informasi Publik?',
                'answer' => "Keberatan Informasi Publik adalah upaya administratif yang dapat diajukan oleh pemohon informasi apabila hak-hak keterbukaan informasinya tidak dipenuhi oleh PPID Utama atau PPID Pelaksana.\n\nContohnya seperti penolakan permohonan, keterlambatan tanggapan, biaya yang tidak wajar, atau informasi yang tidak diberikan secara utuh.",
                'sort_order' => 5,
                'is_published' => true,
            ],
            [
                'question' => 'Apa saja alasan yang sah untuk mengajukan Keberatan Informasi?',
                'answer' => "Alasan pengajuan keberatan berdasarkan undang-undang meliputi:\na) Penolakan atas permintaan informasi berdasarkan alasan pengecualian;\nb) Tidak disediakannya informasi berkala;\nc) Tidak ditanggapinya permintaan informasi;\nd) Permintaan informasi ditanggapi tidak sebagaimana yang diminta;\ne) Tidak dipenuhinya permintaan informasi;\nf) Pengenaan biaya yang tidak wajar; dan/atau\ng) Penyampaian informasi yang melebihi batas waktu yang ditentukan.",
                'sort_order' => 6,
                'is_published' => true,
            ],
            [
                'question' => 'Bagaimana cara mengajukan Keberatan Informasi Publik secara online?',
                'answer' => "Anda dapat mengajukan keberatan melalui menu \"Keberatan Baru\" di website ini.\n\nAnda wajib memasukkan Nomor Registrasi Permohonan asal yang ingin diajukan keberatan, mengisi formulir identitas, memilih alasan keberatan yang sesuai, menjelaskan posisi kasus secara detail, serta membubuhkan tanda tangan elektronik sebelum mengirimkan form keberatan.",
                'sort_order' => 7,
                'is_published' => true,
            ],
            [
                'question' => 'Siapakah pihak yang menerima dan memproses Pengajuan Keberatan Informasi?',
                'answer' => "Pengajuan keberatan informasi publik ditujukan kepada Atasan PPID Kabupaten Bulungan.\n\nAtasan PPID bertugas meninjau keberatan yang diajukan dan wajib memberikan tanggapan tertulis berupa keputusan atas keberatan tersebut paling lambat 30 (tiga puluh) hari kerja sejak diterimanya pengajuan keberatan.",
                'sort_order' => 8,
                'is_published' => true,
            ],
            [
                'question' => 'Apa langkah selanjutnya jika Keberatan saya ditolak oleh Atasan PPID?',
                'answer' => "Apabila pemohon informasi tidak puas dengan keputusan tanggapan keberatan dari Atasan PPID, atau Atasan PPID tidak memberikan tanggapan dalam batas waktu 30 hari kerja, pemohon dapat mengajukan Sengketa Informasi Publik kepada Komisi Informasi Provinsi Kalimantan Utara paling lambat 14 (empat belas) hari kerja sejak diterimanya tanggapan keberatan.",
                'sort_order' => 9,
                'is_published' => true,
            ],
            [
                'question' => 'Apakah seluruh dokumen pemerintahan dapat diminta secara bebas oleh masyarakat?',
                'answer' => "Pada prinsipnya, seluruh informasi publik bersifat terbuka dan dapat diakses oleh masyarakat.\n\nNamun, UU KIP mengecualikan beberapa jenis informasi yang bersifat rahasia dan tidak dapat dibuka ke publik, seperti informasi yang dapat membahayakan pertahanan negara, menghambat proses penegakan hukum, melanggar hak kekayaan intelektual (HAKI), mengungkap rahasia pribadi seseorang, atau rahasia bisnis instansi.",
                'sort_order' => 10,
                'is_published' => true,
            ],
        ];

        foreach ($faqEntries as $entry) {
            Faq::create($entry);
        }

        // Fetch first super admin for author_id
        $superAdminUser = User::where('role', \App\Enums\UserRole::SUPER_ADMIN)->first();
        $authorId = $superAdminUser ? $superAdminUser->id : $seggaf->id;

        // Seeding 5 news entries
        $newsEntries = [
            [
                'title' => 'PPID Bulungan Gelar Sosialisasi Keterbukaan Informasi Publik di Tingkat Kecamatan',
                'slug' => 'ppid-bulungan-gelar-sosialisasi-keterbukaan-informasi-publik-di-tingkat-kecamatan',
                'content' => "<p>Pejabat Pengelola Informasi dan Dokumentasi (PPID) Utama Kabupaten Bulungan menggelar kegiatan sosialisasi Keterbukaan Informasi Publik (KIP) yang diikuti oleh seluruh aparatur kecamatan dan perwakilan desa se-Kabupaten Bulungan.</p><p>Kegiatan ini bertujuan untuk meningkatkan kesadaran akan pentingnya keterbukaan informasi di tingkat pelaksana terkecil serta memastikan akses informasi bagi masyarakat pedesaan dapat terpenuhi dengan cepat dan transparan sesuai amanat Undang-Undang Nomor 14 Tahun 2008.</p><p>Melalui sosialisasi ini, diharapkan seluruh aparat desa dapat memahami tata cara penanganan permohonan informasi serta klasifikasi informasi publik secara benar.</p>",
                'thumbnail' => null,
                'status' => 'Published',
                'author_id' => $authorId,
                'published_at' => now()->subDays(5),
            ],
            [
                'title' => 'Kabupaten Bulungan Raih Penghargaan Badan Publik Informatif Tahun 2026',
                'slug' => 'kabupaten-bulungan-raih-penghargaan-badan-publik-informatif-tahun-2026',
                'content' => "<p>Pemerintah Kabupaten Bulungan kembali menorehkan prestasi gemilang di tingkat provinsi dengan meraih penghargaan sebagai Badan Publik Kategori \"Informatif\".</p><p>Penghargaan ini diserahkan langsung oleh Komisi Informasi Provinsi Kalimantan Utara sebagai bentuk apresiasi atas dedikasi dan komitmen PPID Utama Bulungan dalam mengelola serta menyediakan layanan informasi publik yang mudah, transparan, dan inovatif sepanjang tahun ini.</p><p>Bupati Bulungan menyampaikan terima kasih kepada seluruh pihak yang terus mendukung peningkatan mutu pelayanan keterbukaan informasi daerah.</p>",
                'thumbnail' => null,
                'status' => 'Published',
                'author_id' => $authorId,
                'published_at' => now()->subDays(3),
            ],
            [
                'title' => 'PPID Bulungan Luncurkan Formulir Pengajuan Informasi dan Keberatan Online Terbaru',
                'slug' => 'ppid-bulungan-luncurkan-formulir-pengajuan-informasi-dan-keberatan-online-terbaru',
                'content' => "<p>Dalam rangka mempermudah akses layanan publik, PPID Utama Kabupaten Bulungan secara resmi meluncurkan pembaruan sistem aplikasi permohonan informasi publik.</p><p>Melalui sistem baru ini, masyarakat kini dapat mengajukan permohonan informasi baru, mengajukan keberatan informasi, serta melacak status pengajuan secara real-time langsung melalui perangkat komputer maupun smartphone.</p><p>Sistem ini diharapkan mampu memangkas waktu tunggu layanan secara signifikan dan meningkatkan kepuasan masyarakat terhadap akses keterbukaan informasi.</p>",
                'thumbnail' => null,
                'status' => 'Published',
                'author_id' => $authorId,
                'published_at' => now()->subDays(2),
            ],
            [
                'title' => 'Kunjungan Studi Tiru Komisi Informasi Daerah Lain ke Kantor PPID Utama Bulungan',
                'slug' => 'kunjungan-studi-tiru-komisi-informasi-daerah-lain-ke-kantor-ppid-utama-bulungan',
                'content' => "<p>Kantor Pejabat Pengelola Informasi dan Dokumentasi (PPID) Utama Kabupaten Bulungan menerima kunjungan kerja dan studi tiru dari jajaran Komisi Informasi Kabupaten tetangga.</p><p>Kunjungan ini berfokus pada pemelajaran sistem klasifikasi Daftar Informasi Publik (DIP) dan mekanisme penyelesaian keberatan informasi yang diterapkan di Bulungan, yang dinilai sangat sistematis dan efisien dalam meminimalisir sengketa informasi.</p><p>Pertemuan ini juga menjadi sarana diskusi dan kolaborasi antar-daerah dalam menyukseskan keterbukaan informasi publik secara regional.</p>",
                'thumbnail' => null,
                'status' => 'Published',
                'author_id' => $authorId,
                'published_at' => now()->subDay(),
            ],
            [
                'title' => 'PPID Bulungan Ingatkan Batas Waktu dan Hak Masyarakat Terhadap Informasi yang Dikecualikan',
                'slug' => 'ppid-bulungan-ingatkan-batas-waktu-dan-hak-masyarakat-terhadap-informasi-yang-dikecualikan',
                'content' => "<p>PPID Utama Kabupaten Bulungan mengadakan konferensi pers untuk mengedukasi masyarakat mengenai klasifikasi informasi publik.</p><p>Dalam penjelasannya, disampaikan bahwa meskipun asas keterbukaan informasi dijunjung tinggi, terdapat beberapa kategori informasi yang dikecualikan (rahasia) demi melindungi kepentingan pertahanan negara, penegakan hukum, dan kerahasiaan data pribadi sesuai undang-undang.</p><p>Masyarakat diimbau untuk mempelajari klasifikasi informasi ini demi kelancaran proses pengajuan permohonan informasi.</p>",
                'thumbnail' => null,
                'status' => 'Published',
                'author_id' => $authorId,
                'published_at' => now(),
            ],
        ];

        foreach ($newsEntries as $entry) {
            News::create($entry);
        }

        // Seed dynamic slides if they don't exist
        if (! Storage::disk('public')->exists('slides')) {
            Storage::disk('public')->makeDirectory('slides');
        }

        $sourceDir = public_path('images');
        $sliderImages = [
            'slider_transparency.png' => [
                'title' => 'Transparansi & Keterbukaan Informasi Publik',
                'description' => 'PPID Kabupaten Bulungan berkomitmen penuh memberikan kemudahan akses informasi publik bagi seluruh elemen masyarakat secara cepat, tepat, dan efisien.',
                'button_text' => 'Pelajari Selengkapnya',
                'button_link' => '/faq',
                'sort_order' => 1,
            ],
            'slider_digital_service.png' => [
                'title' => 'Layanan Permohonan Informasi Digital',
                'description' => 'Ajukan permohonan informasi publik secara mandiri atau lacak status pengajuan Anda secara online dengan mudah, transparan, dan terukur.',
                'button_text' => 'Ajukan Permohonan',
                'button_link' => '/permohonan/baru',
                'sort_order' => 2,
            ],
            'slider_public_transparency.png' => [
                'title' => 'Kolaborasi Aktif Mewujudkan Good Governance',
                'description' => 'Kami membuka ruang seluas-luasnya bagi masyarakat untuk berpartisipasi aktif dalam pengawasan informasi guna membangun Kabupaten Bulungan yang lebih transparan.',
                'button_text' => 'Daftar Informasi Publik',
                'button_link' => '/dip',
                'sort_order' => 3,
            ],
        ];

        foreach ($sliderImages as $filename => $info) {
            $sourceFile = $sourceDir . '/' . $filename;
            if (file_exists($sourceFile)) {
                // Copy to public storage slides directory
                $targetPath = 'slides/' . $filename;
                if (! Storage::disk('public')->exists($targetPath)) {
                    Storage::disk('public')->put($targetPath, file_get_contents($sourceFile));
                }

                \App\Models\Slide::updateOrCreate(
                    ['image_path' => '/storage/' . $targetPath],
                    [
                        'title' => $info['title'],
                        'description' => $info['description'],
                        'button_text' => $info['button_text'],
                        'button_link' => $info['button_link'],
                        'sort_order' => $info['sort_order'],
                        'is_active' => true,
                    ]
                );
            }
        }

        // Seeding 5 Contact Messages
        ContactMessage::create([
            'name' => 'Andi Wijaya',
            'email' => 'andi.wijaya@gmail.com',
            'phone' => '081234567890',
            'subject' => 'Pertanyaan Mengenai Syarat Permohonan Organisasi',
            'message' => "Halo Admin PPID,\n\nSaya ingin bertanya mengenai dokumen persyaratan bagi pemohon berbadan hukum/organisasi. Apakah selain akta notaris pendirian dan surat keputusan Kemenkumham, kami juga harus melampirkan AD/ART organisasi?\n\nTerima kasih atas bantuannya.",
            'is_read' => false,
        ]);

        ContactMessage::create([
            'name' => 'Siti Rahma',
            'email' => 'siti.rahma@yahoo.com',
            'phone' => '085277889900',
            'subject' => 'Apresiasi Layanan Website PPID',
            'message' => "Selamat siang,\n\nSaya ingin menyampaikan apresiasi atas pembaruan website PPID Bulungan yang sekarang jauh lebih cepat, responsif, dan mudah digunakan. Pengajuan permohonan informasi secara online sangat membantu kami yang berada di luar kecamatan Tanjung Selor.\n\nSukses selalu untuk tim PPID Bulungan!",
            'is_read' => true,
        ]);

        ContactMessage::create([
            'name' => 'Bambang Sudjatmiko',
            'email' => 'bambang.s@outlook.com',
            'phone' => '082155667788',
            'subject' => 'Kendala Saat Mengunggah KTP',
            'message' => "Kepada petugas PPID,\n\nSaya mengalami kesulitan saat mencoba mengunggah foto KTP pada form Permohonan Informasi. Sistem memunculkan pesan error ukuran file terlalu besar meskipun file saya hanya berkuran 1.5MB. Apakah ada batas maksimum ukuran file KTP yang diperbolehkan?\n\nMohon petunjuknya.",
            'is_read' => false,
        ]);

        ContactMessage::create([
            'name' => 'Lestari Putri',
            'email' => 'lestari.putri@gmail.com',
            'phone' => '087812345678',
            'subject' => 'Permintaan Brosur Alur Layanan PPID',
            'message' => "Halo,\n\nApakah kami diperbolehkan meminta file brosur/infografis resmi mengenai tata cara dan alur permohonan informasi publik serta keberatan? Kami berencana membagikannya di perpustakaan desa kami agar masyarakat desa lebih melek hukum tentang keterbukaan informasi.\n\nTerima kasih.",
            'is_read' => true,
        ]);

        ContactMessage::create([
            'name' => 'Rahmat Hidayat',
            'email' => 'rahmat.h@gmail.com',
            'phone' => '081399001122',
            'subject' => 'Waktu Operasional Pelayanan Tatap Muka',
            'message' => "Permisi admin,\n\nUntuk pelayanan informasi langsung di desk PPID Utama (tatap muka), apakah jam kerjanya tetap sama di hari Jumat? Mengingat ada waktu ibadah sholat Jumat, jam berapa desk PPID mulai beroperasi kembali?\n\nTerima kasih infonya.",
            'is_read' => false,
        ]);

        // Ensure downloads directory and dummy files exist
        if (! Storage::disk('public')->exists('downloads')) {
            Storage::disk('public')->makeDirectory('downloads');
        }
        
        $dummyDocContent = base64_decode('JVBERi0xLjQKMSAwIG9iago8PAovVHlwZSAvQ2F0YWxvZwovUGFnZXMgMiAwIFIKPj4KZW5kb2JqCjIgMCBvYmoKPDwKL1R5cGUgL1BhZ2VzCi9LaWRzIFszIDAgUl0KL0NvdW50IDEKPj4KZW5kb2JqCjMgMCBvYmoKPDwKL1R5cGUgL1BhZ2UKL1BhcmVudCAyIDAgUgovTWVkaWFCb3ggWzAgMCA1OTUgODQyXQovQ29udGVudHMgNCAwIFIKPj4KZW5kb2JqCjQgMCBvYmoKPDwKL0xlbmd0aCA1Mgo+PgpzdHJlYW0KQlQKL0YxIDEyIFRmCjcyIDcxNSBUZCAoRG9rdW1lbiBEdW1teSBQUElEIEJ1bHVuZ2FuKSBUagpFVAplbmRzdHJlYW0KZW5kb2JqCgp4cmVmCjAgNQowMDAwMDAwMDAwIDY1NTM1IGYgCjAwMDAwMDAwMDkgMDAwMDAgbiAKMDAwMDAwMDA1NiAwMDAwMCBuIAowMDAwMDAwMTExIDAwMDAwIG4gCjAwMDAwMDAyMTIgMDAwMDAgbiAKdHJhaWxlcgo8PAovU2l6ZSA1Ci9Sb290IDEgMCBSPgo+PgpzdGFydHhyZWYKMzEzCiUlRU9GCg==');

        $downloadFiles = [
            'formulir_permohonan_informasi.pdf',
            'formulir_keberatan_informasi.pdf',
            'buku_panduan_ppid.pdf',
            'uu_14_2008_kip.pdf',
            'perki_1_2021.pdf',
            'perbup_bulungan_34_2022.pdf',
            'laporan_tahunan_ppid_2025.pdf',
            'daftar_informasi_publik_2026.pdf',
            'infografis_alur_layanan.zip',
            'formulir_keberatan_biaya.pdf',
            'maklumat_pelayanan_ppid.pdf',
            'materi_sosialisasi_kip_2026.zip',
        ];

        foreach ($downloadFiles as $file) {
            if (! Storage::disk('public')->exists('downloads/' . $file)) {
                Storage::disk('public')->put('downloads/' . $file, $dummyDocContent);
            }
        }

        $downloadEntries = [
            [
                'title' => 'Formulir Permohonan Informasi Publik (F-01)',
                'description' => 'Formulir resmi yang digunakan masyarakat untuk mengajukan permohonan informasi publik ke PPID Bulungan.',
                'file_path' => '/storage/downloads/formulir_permohonan_informasi.pdf',
                'file_size' => '325.40 KB',
                'download_count' => 124,
            ],
            [
                'title' => 'Formulir Pengajuan Keberatan Informasi (F-02)',
                'description' => 'Formulir resmi untuk mengajukan keberatan kepada Atasan PPID apabila permohonan informasi ditolak atau tidak direspon.',
                'file_path' => '/storage/downloads/formulir_keberatan_informasi.pdf',
                'file_size' => '342.10 KB',
                'download_count' => 45,
            ],
            [
                'title' => 'Buku Panduan Layanan PPID Bulungan',
                'description' => 'Buku panduan lengkap tentang alur pelayanan, jangka waktu penanganan, syarat administrasi, dan tata cara sengketa informasi.',
                'file_path' => '/storage/downloads/buku_panduan_ppid.pdf',
                'file_size' => '2.40 MB',
                'download_count' => 289,
            ],
            [
                'title' => 'Undang-Undang No. 14 Tahun 2008 tentang Keterbukaan Informasi Publik',
                'description' => 'Dokumen regulasi dasar hukum utama mengenai jaminan hak warga negara untuk memperoleh informasi publik di Indonesia.',
                'file_path' => '/storage/downloads/uu_14_2008_kip.pdf',
                'file_size' => '1.15 MB',
                'download_count' => 412,
            ],
            [
                'title' => 'Peraturan Komisi Informasi (PERKI) No. 1 Tahun 2021 tentang Standar Layanan Informasi Publik',
                'description' => 'Regulasi standar operasional prosedur bagi seluruh badan publik dalam mengumumkan dan melayani permohonan informasi.',
                'file_path' => '/storage/downloads/perki_1_2021.pdf',
                'file_size' => '1.80 MB',
                'download_count' => 178,
            ],
            [
                'title' => 'Peraturan Bupati Bulungan No. 34 Tahun 2022 tentang Pedoman Pengelolaan Pelayanan Informasi',
                'description' => 'Perbup yang menjadi landasan operasional kedudukan, susunan organisasi, dan tata kerja PPID di lingkungan Pemkab Bulungan.',
                'file_path' => '/storage/downloads/perbup_bulungan_34_2022.pdf',
                'file_size' => '1.05 MB',
                'download_count' => 96,
            ],
            [
                'title' => 'Laporan Layanan Informasi Publik PPID Utama Tahun 2025',
                'description' => 'Laporan kinerja tahunan PPID Bulungan yang memuat statistik permohonan masuk, dipenuhi, ditolak, dan sengketa informasi.',
                'file_path' => '/storage/downloads/laporan_tahunan_ppid_2025.pdf',
                'file_size' => '3.80 MB',
                'download_count' => 64,
            ],
            [
                'title' => 'Daftar Informasi Publik (DIP) PPID Bulungan Tahun 2026',
                'description' => 'Daftar ringkasan dokumen yang wajib disediakan secara berkala, setiap saat, dan serta merta oleh PPID Utama.',
                'file_path' => '/storage/downloads/daftar_informasi_publik_2026.pdf',
                'file_size' => '1.50 MB',
                'download_count' => 150,
            ],
            [
                'title' => 'Paket Infografis Alur Permohonan & Keberatan Informasi',
                'description' => 'Kumpulan gambar alur dan timeline pelayanan informasi publik yang dapat disebarluaskan untuk edukasi masyarakat.',
                'file_path' => '/storage/downloads/infografis_alur_layanan.zip',
                'file_size' => '4.20 MB',
                'download_count' => 210,
            ],
            [
                'title' => 'Formulir Pernyataan Keberatan Terhadap Biaya Penggandaan',
                'description' => 'Formulir untuk mengajukan keberatan administratif jika biaya penggandaan dokumen fisik dinilai tidak wajar.',
                'file_path' => '/storage/downloads/formulir_keberatan_biaya.pdf',
                'file_size' => '210.50 KB',
                'download_count' => 12,
            ],
            [
                'title' => 'Dokumen Maklumat Pelayanan PPID Kabupaten Bulungan',
                'description' => 'Pernyataan kesanggupan dan janji tertulis PPID Bulungan untuk memberikan pelayanan informasi sesuai dengan standar operasional.',
                'file_path' => '/storage/downloads/maklumat_pelayanan_ppid.pdf',
                'file_size' => '450.00 KB',
                'download_count' => 85,
            ],
            [
                'title' => 'Materi Sosialisasi KIP untuk Aparat Desa & Kecamatan Tahun 2026',
                'description' => 'Slide presentasi dan panduan praktis pengelolaan informasi publik di tingkat kelurahan/desa/kecamatan.',
                'file_path' => '/storage/downloads/materi_sosialisasi_kip_2026.zip',
                'file_size' => '8.60 MB',
                'download_count' => 134,
            ],
        ];

        foreach ($downloadEntries as $entry) {
            Download::create($entry);
        }

        $surveyEntries = [
            [
                'nama' => 'Budi Setiawan',
                'pekerjaan' => 'ASN/TNI/Polri',
                'jenis_kelamin' => 'Laki-laki',
                'pendidikan' => 'S1',
                'u1' => 4, 'u2' => 3, 'u3' => 3, 'u4' => 4, 'u5' => 4, 'u6' => 3, 'u7' => 4, 'u8' => 3, 'u9' => 4,
                'saran' => 'Pelayanan informasi sudah cukup baik, website sangat informatif dan mudah digunakan.',
                'created_at' => now()->subMonths(3),
            ],
            [
                'nama' => 'Rini Astuti',
                'pekerjaan' => 'Pegawai Swasta',
                'jenis_kelamin' => 'Perempuan',
                'pendidikan' => 'Diploma',
                'u1' => 3, 'u2' => 3, 'u3' => 2, 'u4' => 4, 'u5' => 3, 'u6' => 3, 'u7' => 3, 'u8' => 3, 'u9' => 3,
                'saran' => 'Waktu respon tanggapan permohonan informasi tolong dipercepat lagi agar lebih efisien.',
                'created_at' => now()->subMonths(2),
            ],
            [
                'nama' => 'Hendra Wijaya',
                'pekerjaan' => 'Wiraswasta',
                'jenis_kelamin' => 'Laki-laki',
                'pendidikan' => 'Lainnya',
                'u1' => 4, 'u2' => 4, 'u3' => 4, 'u4' => 4, 'u5' => 4, 'u6' => 4, 'u7' => 4, 'u8' => 4, 'u9' => 4,
                'saran' => 'Sangat puas dengan layanan PPID Bulungan. Softcopy dokumen langsung dikirim lewat email tanpa biaya.',
                'created_at' => now()->subMonths(1),
            ],
            [
                'nama' => 'Siti Nurhaliza',
                'pekerjaan' => 'Pelajar/Mahasiswa',
                'jenis_kelamin' => 'Perempuan',
                'pendidikan' => 'S1',
                'u1' => 3, 'u2' => 3, 'u3' => 3, 'u4' => 4, 'u5' => 3, 'u6' => 3, 'u7' => 3, 'u8' => 2, 'u9' => 3,
                'saran' => 'Kategori pengaduan terkadang lambat direspon. Mohon ditingkatkan sistem ticketing-nya.',
                'created_at' => now()->subWeeks(3),
            ],
            [
                'nama' => 'Andi Pratama',
                'pekerjaan' => 'Lainnya',
                'jenis_kelamin' => 'Laki-laki',
                'pendidikan' => 'Lainnya',
                'u1' => 3, 'u2' => 2, 'u3' => 2, 'u4' => 3, 'u5' => 3, 'u6' => 3, 'u7' => 3, 'u8' => 3, 'u9' => 2,
                'saran' => 'Akses jaringan di desa kami lambat saat membuka website PPID Bulungan, mungkin bisa dibuat versi ringannya.',
                'created_at' => now()->subWeeks(2),
            ],
            [
                'nama' => 'Dewi Sartika',
                'pekerjaan' => 'ASN/TNI/Polri',
                'jenis_kelamin' => 'Perempuan',
                'pendidikan' => 'S2',
                'u1' => 4, 'u2' => 4, 'u3' => 3, 'u4' => 4, 'u5' => 4, 'u6' => 4, 'u7' => 4, 'u8' => 3, 'u9' => 4,
                'saran' => 'Sudah sangat bagus, pertahankan keramahan dan kompetensi petugas layanan.',
                'created_at' => now()->subWeeks(1),
            ],
            [
                'nama' => 'Faisal Reza',
                'pekerjaan' => 'Pegawai Swasta',
                'jenis_kelamin' => 'Laki-laki',
                'pendidikan' => 'S1',
                'u1' => 3, 'u2' => 3, 'u3' => 3, 'u4' => 4, 'u5' => 3, 'u6' => 3, 'u7' => 4, 'u8' => 3, 'u9' => 3,
                'saran' => 'Etika dan perilaku petugas pelaksana sangat ramah dan sabar membantu pengisian formulir.',
                'created_at' => now()->subDays(5),
            ],
            [
                'nama' => 'Megawati',
                'pekerjaan' => 'Wiraswasta',
                'jenis_kelamin' => 'Perempuan',
                'pendidikan' => 'S1',
                'u1' => 4, 'u2' => 3, 'u3' => 3, 'u4' => 4, 'u5' => 4, 'u6' => 3, 'u7' => 3, 'u8' => 3, 'u9' => 4,
                'saran' => 'Biaya salinan dokumen fisik gratis sangat membantu transparansi bagi pelaku usaha kecil.',
                'created_at' => now()->subDays(3),
            ],
            [
                'nama' => 'Rian Ardianto',
                'pekerjaan' => 'Pelajar/Mahasiswa',
                'jenis_kelamin' => 'Laki-laki',
                'pendidikan' => 'Diploma',
                'u1' => 3, 'u2' => 3, 'u3' => 3, 'u4' => 4, 'u5' => 3, 'u6' => 3, 'u7' => 3, 'u8' => 3, 'u9' => 3,
                'saran' => 'Panduan alur permohonan informasi sangat membantu pengerjaan tugas kuliah kami.',
                'created_at' => now()->subDays(2),
            ],
            [
                'nama' => 'Sri Wahyuni',
                'pekerjaan' => 'Lainnya',
                'jenis_kelamin' => 'Perempuan',
                'pendidikan' => 'Lainnya',
                'u1' => 4, 'u2' => 3, 'u3' => 4, 'u4' => 4, 'u5' => 4, 'u6' => 4, 'u7' => 4, 'u8' => 4, 'u9' => 4,
                'saran' => 'Terima kasih banyak atas kemudahan akses informasi publik di Bulungan.',
                'created_at' => now(),
            ],
        ];

        foreach ($surveyEntries as $entry) {
            Survey::create($entry);
        }

        // Seed 6 default request menu items if none exist
        if (\App\Models\RequestMenuItem::count() === 0) {
            $tataCaraPermohonanPage = \Illuminate\Support\Facades\DB::table('pages')->where('slug', 'tata-cara-permohonan-informasi')->first();
            $tataCaraKeberatanPage = \Illuminate\Support\Facades\DB::table('pages')->where('slug', 'tata-cara-pengajuan-keberatan')->first();

            \App\Models\RequestMenuItem::insert([
                [
                    'title' => 'Ajukan Permohonan',
                    'type' => 'module',
                    'page_id' => null,
                    'module_route' => 'permohonan.create',
                    'url' => null,
                    'sort_order' => 1,
                    'is_active' => true,
                    'is_button' => true,
                    'created_at' => now(),
                    'updated_at' => now(),
                ],
                [
                    'title' => 'Tata Cara Permohonan Informasi',
                    'type' => 'page',
                    'page_id' => $tataCaraPermohonanPage ? $tataCaraPermohonanPage->id : null,
                    'module_route' => null,
                    'url' => null,
                    'sort_order' => 2,
                    'is_active' => true,
                    'is_button' => false,
                    'created_at' => now(),
                    'updated_at' => now(),
                ],
                [
                    'title' => 'Cek Status Permohonan Informasi',
                    'type' => 'module',
                    'page_id' => null,
                    'module_route' => 'permohonan.lacak',
                    'url' => null,
                    'sort_order' => 3,
                    'is_active' => true,
                    'is_button' => false,
                    'created_at' => now(),
                    'updated_at' => now(),
                ],
                [
                    'title' => 'Tata Cara Pengajuan Keberatan',
                    'type' => 'page',
                    'page_id' => $tataCaraKeberatanPage ? $tataCaraKeberatanPage->id : null,
                    'module_route' => null,
                    'url' => null,
                    'sort_order' => 4,
                    'is_active' => true,
                    'is_button' => false,
                    'created_at' => now(),
                    'updated_at' => now(),
                ],
                [
                    'title' => 'Ajukan Keberatan',
                    'type' => 'module',
                    'page_id' => null,
                    'module_route' => 'keberatan.create',
                    'url' => null,
                    'sort_order' => 5,
                    'is_active' => true,
                    'is_button' => false,
                    'created_at' => now(),
                    'updated_at' => now(),
                ],
                [
                    'title' => 'Cek Status Pengajuan Keberatan',
                    'type' => 'module',
                    'page_id' => null,
                    'module_route' => 'keberatan.lacak',
                    'url' => null,
                    'sort_order' => 6,
                    'is_active' => true,
                    'is_button' => false,
                    'created_at' => now(),
                    'updated_at' => now(),
                ],
            ]);
        }
    }
}
