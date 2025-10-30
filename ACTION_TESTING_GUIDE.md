# Testing Guide - Fitur Action

## Prerequisites

1. Sudah login ke dashboard
2. Sudah ada minimal 1 QC record di tabel
3. Dev server berjalan di http://localhost:3000
4. Supabase sudah terkonfigurasi dengan benar

## Test Cases

### Test 1: Upload File - Single File

**Steps:**
1. Buka dashboard dan scroll ke tabel QC Records
2. Klik tombol 📎 Upload File di salah satu baris
3. Modal Upload File muncul
4. Klik area input file
5. Pilih 1 file gambar (JPG/PNG)
6. File akan muncul di daftar
7. Klik tombol "Upload"
8. Tunggu proses selesai

**Expected Result:**
- Notifikasi hijau "1 file berhasil diupload" muncul
- Modal tertutup
- File tersimpan di Supabase Storage
- Metadata tersimpan di tabel qc_files

### Test 2: Upload File - Multiple Files

**Steps:**
1. Klik tombol 📎 Upload File
2. Modal muncul
3. Klik area input file
4. Pilih 3 file berbeda (gambar, dokumen, video)
5. Semua file akan muncul di daftar
6. Klik tombol "Upload"

**Expected Result:**
- Notifikasi hijau "3 file berhasil diupload" muncul
- Semua 3 file tersimpan
- Modal tertutup

### Test 3: Upload File - Remove File

**Steps:**
1. Klik tombol 📎 Upload File
2. Pilih 3 file
3. Klik tombol ✕ di file kedua
4. File kedua hilang dari daftar
5. Klik "Upload"

**Expected Result:**
- Hanya 2 file yang diupload
- Notifikasi "2 file berhasil diupload"

### Test 4: Upload File - No File Selected

**Steps:**
1. Klik tombol 📎 Upload File
2. Jangan pilih file
3. Klik tombol "Upload"

**Expected Result:**
- Notifikasi merah "Pilih minimal 1 file" muncul
- Modal tetap terbuka

### Test 5: Upload File - Cancel

**Steps:**
1. Klik tombol 📎 Upload File
2. Pilih 2 file
3. Klik tombol "Batal"

**Expected Result:**
- Modal tertutup
- File tidak diupload
- Tidak ada notifikasi

### Test 6: View Files - Empty

**Steps:**
1. Buat QC record baru (tanpa upload file)
2. Klik tombol 📂 Lihat File

**Expected Result:**
- Modal muncul
- Pesan "Belum ada file" ditampilkan
- Tidak ada file di daftar

### Test 7: View Files - List Files

**Steps:**
1. Upload 3 file ke QC record (Test 2)
2. Klik tombol 📂 Lihat File
3. Modal muncul

**Expected Result:**
- Daftar file menampilkan 3 file
- Setiap file menampilkan:
  - Icon file (🖼️ untuk gambar, 🎥 untuk video, 📄 untuk dokumen)
  - Nama file
  - Tanggal upload
- Total: 3 file(s) ditampilkan

### Test 8: View Files - Preview Gambar

**Steps:**
1. Dari Test 7, klik file gambar di daftar
2. File akan di-highlight dengan border biru

**Expected Result:**
- Preview gambar muncul di sebelah kanan
- Gambar ditampilkan dengan ukuran responsif
- Nama file ditampilkan di bawah preview

### Test 9: View Files - Preview Video

**Steps:**
1. Dari Test 7, klik file video di daftar

**Expected Result:**
- Video player muncul di sebelah kanan
- Video player memiliki kontrol:
  - Play/Pause button
  - Progress bar
  - Volume control
  - Fullscreen button
- Nama file ditampilkan

### Test 10: View Files - Preview Dokumen

**Steps:**
1. Dari Test 7, klik file dokumen (PDF/DOC) di daftar

**Expected Result:**
- Icon file ditampilkan
- Nama file dan MIME type ditampilkan
- Tombol "Buka File" tersedia
- Klik "Buka File" akan membuka di tab baru

### Test 11: View Files - Close Modal

**Steps:**
1. Dari Test 7, klik tombol "Tutup"

**Expected Result:**
- Modal tertutup
- Kembali ke tabel QC Records

### Test 12: Preview PDF - Generate PDF

**Steps:**
1. Klik tombol 🧾 Preview PDF di salah satu baris
2. Tunggu proses generate

**Expected Result:**
- Notifikasi hijau "PDF berhasil dibuat" muncul
- File PDF di-download otomatis
- Nama file: QC_Report_[ID].pdf
- File tersimpan di folder Downloads

### Test 13: Preview PDF - Content Check

**Steps:**
1. Generate PDF (Test 12)
2. Buka file PDF yang di-download
3. Periksa konten

**Expected Result:**
- Header: "PT. PRIMA JAYA ENGINEERING" dan "LAPORAN HASIL QUALITY CONTROL"
- Bagian Informasi Umum: Menampilkan tanggal, customer, artikel, spk, job, kode_fg, departemen, mesin, operator
- Tabel Temuan: Menampilkan kategori, masalah, qty, uom, source
- Bagian Analisa: Menampilkan tindakan, keputusan, perubahan, keterangan, hasil_sortir, bs
- Footer: Bagian tanda tangan (Diperiksa oleh & Disetujui oleh)
- Timestamp: Waktu PDF dibuat

### Test 14: Preview PDF - Multiple Records

**Steps:**
1. Generate PDF untuk record 1
2. Generate PDF untuk record 2
3. Generate PDF untuk record 3

**Expected Result:**
- Semua 3 PDF berhasil di-download
- Setiap PDF memiliki data yang berbeda sesuai record
- Nama file berbeda untuk setiap PDF

### Test 15: Action Buttons - Visibility

**Steps:**
1. Buka tabel QC Records
2. Scroll ke kanan untuk melihat kolom Action

**Expected Result:**
- Kolom Action terlihat di sebelah kanan tabel
- 3 tombol terlihat: 📎 📂 🧾
- Tombol responsive dan bisa diklik

### Test 16: Action Buttons - Hover Effect

**Steps:**
1. Hover mouse ke tombol 📎 Upload File

**Expected Result:**
- Tombol berubah warna (lebih gelap)
- Tooltip "Upload File" muncul (jika ada)

### Test 17: File Upload - Large File

**Steps:**
1. Siapkan file besar (50MB+)
2. Upload file tersebut

**Expected Result:**
- File berhasil diupload (atau error jika melebihi limit)
- Notifikasi ditampilkan

### Test 18: File Upload - Various Formats

**Steps:**
1. Upload file dengan berbagai format:
   - Gambar: JPG, PNG, GIF
   - Dokumen: PDF, DOC, XLSX
   - Video: MP4, AVI
   - Archive: ZIP, RAR

**Expected Result:**
- Semua format berhasil diupload
- File type terdeteksi dengan benar
- Icon file sesuai dengan tipe

### Test 19: View Files - Scroll

**Steps:**
1. Upload 10+ file ke 1 QC record
2. Klik 📂 Lihat File
3. Scroll di daftar file

**Expected Result:**
- Daftar file bisa di-scroll
- Semua file bisa diakses
- Preview tetap terlihat

### Test 20: PDF - Print

**Steps:**
1. Generate PDF
2. Buka file PDF
3. Klik Print (Ctrl+P)
4. Print ke printer atau PDF

**Expected Result:**
- PDF bisa di-print dengan baik
- Layout tetap rapi
- Semua konten tercetak

## Performance Testing

### Test P1: Upload Speed

**Steps:**
1. Upload file 10MB
2. Catat waktu upload

**Expected Result:**
- Upload selesai dalam waktu < 30 detik
- Tidak ada timeout

### Test P2: View Files - Load Time

**Steps:**
1. Upload 20 file
2. Klik 📂 Lihat File
3. Catat waktu loading

**Expected Result:**
- Modal muncul dalam < 2 detik
- Daftar file terload dengan cepat

### Test P3: PDF Generation - Speed

**Steps:**
1. Klik 🧾 Preview PDF
2. Catat waktu generate

**Expected Result:**
- PDF di-generate dalam < 5 detik
- Tidak ada lag

## Browser Compatibility

Test di browser berikut:
- [ ] Chrome/Chromium
- [ ] Firefox
- [ ] Safari
- [ ] Edge

## Security Testing

### Test S1: User Isolation

**Steps:**
1. Login dengan user A
2. Upload file ke QC record
3. Logout
4. Login dengan user B
5. Klik 📂 Lihat File di QC record user A

**Expected Result:**
- User B tidak bisa melihat file user A
- Pesan "Belum ada file" ditampilkan

### Test S2: Session Timeout

**Steps:**
1. Login ke dashboard
2. Tunggu session timeout
3. Klik 📎 Upload File
4. Pilih file dan upload

**Expected Result:**
- User diarahkan ke halaman login
- File tidak diupload

## Checklist

- [ ] Semua test cases passed
- [ ] Tidak ada error di console
- [ ] Notifikasi berfungsi dengan baik
- [ ] File tersimpan di Supabase Storage
- [ ] Metadata tersimpan di database
- [ ] RLS policies berfungsi (user isolation)
- [ ] PDF format benar dan lengkap
- [ ] Performance acceptable
- [ ] Browser compatibility OK
- [ ] Security OK

## Known Issues

(Catat issue yang ditemukan di sini)

---

## Notes

- Pastikan Supabase Storage bucket `qc-files` sudah dibuat
- Pastikan RLS policies sudah diaktifkan
- Pastikan environment variables sudah benar
- Test di berbagai browser untuk compatibility

