# Panduan Fitur Action - QC Table

## Overview

Fitur Action menambahkan 3 tombol di setiap baris tabel QC Records untuk mengelola file dan membuat laporan PDF:

1. **📎 Upload File** - Upload multiple files ke Supabase Storage
2. **📂 Lihat File** - Melihat daftar file dengan preview
3. **🧾 Preview PDF** - Generate laporan QC dalam format PDF resmi

---

## 1. Upload File (📎)

### Fungsi
Memungkinkan user untuk upload multiple files (gambar, dokumen, video) ke Supabase Storage bucket `qc-files`.

### Cara Menggunakan

1. **Klik tombol 📎 Upload File** di kolom Action
2. **Modal Upload File akan muncul**
3. **Pilih file** dengan cara:
   - Klik area input file
   - Pilih 1 atau lebih file
   - File akan ditampilkan di daftar
4. **Hapus file** (opsional):
   - Klik tombol ✕ di samping nama file
5. **Upload**:
   - Klik tombol "Upload"
   - Tunggu proses upload selesai
   - Notifikasi sukses akan muncul

### Tipe File yang Didukung
- **Gambar**: JPG, PNG, GIF, BMP, WebP, dll
- **Dokumen**: PDF, DOC, DOCX, XLS, XLSX, TXT, dll
- **Video**: MP4, AVI, MOV, MKV, dll
- **Audio**: MP3, WAV, M4A, dll
- **Lainnya**: ZIP, RAR, 7Z, dll

### Batasan
- Ukuran file: Tidak ada batasan (tergantung Supabase)
- Jumlah file: Bisa upload multiple files sekaligus
- Timeout: Tergantung kecepatan internet

### Metadata yang Disimpan
Setiap file yang diupload akan menyimpan metadata:
- `file_name` - Nama file asli
- `file_path` - Path di Supabase Storage
- `file_type` - Tipe file (image, video, audio, application)
- `file_size` - Ukuran file dalam bytes
- `mime_type` - MIME type lengkap
- `created_at` - Waktu upload

---

## 2. Lihat File (📂)

### Fungsi
Menampilkan daftar semua file yang sudah diupload untuk QC record tertentu dengan preview.

### Cara Menggunakan

1. **Klik tombol 📂 Lihat File** di kolom Action
2. **Modal View Files akan muncul** dengan 2 bagian:
   - **Daftar File** (kiri): Menampilkan semua file
   - **Preview** (kanan): Menampilkan preview file yang dipilih

3. **Pilih file** dari daftar:
   - Klik pada file yang ingin dilihat
   - File akan di-highlight dengan border biru
   - Preview akan muncul di sebelah kanan

4. **Preview File**:
   - **Gambar**: Ditampilkan langsung dengan Image component
   - **Video**: Ditampilkan dengan video player (support play, pause, volume, fullscreen)
   - **File lain**: Ditampilkan icon dan tombol "Buka File"

5. **Buka File**:
   - Untuk file non-gambar/video, klik tombol "Buka File"
   - File akan dibuka di tab baru

6. **Tutup Modal**:
   - Klik tombol "Tutup" atau ✕

### Fitur Preview

#### Gambar
- Ditampilkan dengan ukuran responsif
- Bisa di-zoom dengan browser
- Mendukung semua format gambar

#### Video
- Video player dengan kontrol:
  - Play/Pause
  - Volume control
  - Fullscreen
  - Progress bar
- Mendukung format: MP4, WebM, Ogg

#### File Lain
- Menampilkan icon file
- Nama file dan MIME type
- Tombol "Buka File" untuk membuka di tab baru

---

## 3. Preview PDF (🧾)

### Fungsi
Generate laporan QC dalam format PDF resmi dengan struktur lengkap.

### Cara Menggunakan

1. **Klik tombol 🧾 Preview PDF** di kolom Action
2. **PDF akan di-generate otomatis**
3. **File akan di-download** dengan nama: `QC_Report_[ID].pdf`
4. **Notifikasi sukses** akan muncul

### Struktur PDF

#### Header
- Nama perusahaan: "PT. PRIMA JAYA ENGINEERING"
- Judul: "LAPORAN HASIL QUALITY CONTROL"
- Garis pemisah

#### Bagian 1: Informasi Umum
Menampilkan data umum QC:
- Tanggal
- Customer
- Artikel
- SPK
- Job
- Kode FG
- Departemen
- Mesin
- Operator

#### Bagian 2: Temuan Quality Control
Tabel dengan kolom:
- Kategori
- Masalah
- Qty
- UOM
- Source

#### Bagian 3: Analisa dan Keputusan
Menampilkan:
- Tindakan Pembahasan
- Keputusan
- Perubahan
- Keterangan
- Hasil Sortir
- BS

#### Footer
- Bagian tanda tangan:
  - Diperiksa oleh (dengan garis tanda tangan)
  - Disetujui oleh (dengan garis tanda tangan)
- Timestamp: Waktu PDF dibuat

### Fitur PDF
- Format A4 landscape/portrait
- Styling profesional dengan warna biru untuk header tabel
- Text wrapping otomatis untuk konten panjang
- Responsive layout
- Timestamp otomatis

### Download PDF
- File akan otomatis di-download ke folder Downloads
- Nama file: `QC_Report_[RECORD_ID].pdf`
- Format: PDF standar (bisa dibuka dengan Adobe Reader, browser, dll)

---

## Database Schema

### Tabel: qc_files
```sql
CREATE TABLE qc_files (
  id UUID PRIMARY KEY,
  qc_record_id UUID NOT NULL (references qc_records),
  user_id UUID NOT NULL (references auth.users),
  file_name VARCHAR(255) NOT NULL,
  file_path VARCHAR(500) NOT NULL,
  file_type VARCHAR(50),
  file_size INTEGER,
  mime_type VARCHAR(100),
  created_at TIMESTAMP,
  updated_at TIMESTAMP
);
```

### Supabase Storage Bucket
- **Bucket name**: `qc-files`
- **Path structure**: `{user_id}/{qc_record_id}/{filename}`
- **Access**: Private (hanya user yang login bisa akses)

---

## Security

### Row Level Security (RLS)
- User hanya bisa upload file untuk QC record mereka sendiri
- User hanya bisa melihat file mereka sendiri
- User hanya bisa delete file mereka sendiri

### Storage Security
- File disimpan di path yang include user_id
- Hanya user yang authenticated bisa upload
- File URL di-generate dengan public URL (bisa diakses siapa saja jika tahu URL)

---

## Error Handling

### Upload File
- **"Pilih minimal 1 file"** - Tidak ada file yang dipilih
- **"Session expired"** - User session sudah expired, perlu login ulang
- **"Gagal upload file"** - Error saat upload ke Supabase

### View Files
- **"Belum ada file"** - Tidak ada file untuk QC record ini
- **"Loading files..."** - Sedang fetch data file

### PDF Generation
- **"PDF berhasil dibuat"** - PDF berhasil di-generate dan di-download
- **"Gagal membuat PDF"** - Error saat generate PDF

---

## Komponen

### UploadFileModal.tsx
- Modal untuk upload file
- Multiple file selection
- File list dengan remove option
- Upload progress

### ViewFilesModal.tsx
- Modal untuk view file
- File list dengan selection
- Preview untuk gambar dan video
- Open file button untuk file lain

### pdfGenerator.ts
- Fungsi untuk generate PDF
- Menggunakan jsPDF dan jspdf-autotable
- Format laporan QC resmi

### QCTable.tsx (Updated)
- Tambahan kolom Action
- 3 tombol action
- State management untuk modal
- Handler untuk setiap action

---

## Teknologi yang Digunakan

- **Supabase Storage** - Penyimpanan file
- **Supabase Database** - Metadata file
- **jsPDF** - PDF generation
- **jspdf-autotable** - Tabel di PDF
- **Next.js Image** - Image preview
- **HTML5 Video** - Video player

---

## Tips & Tricks

### Upload File
- Upload multiple file sekaligus untuk efisiensi
- Pastikan file size tidak terlalu besar (< 100MB recommended)
- Gunakan format file yang umum untuk compatibility

### View File
- Scroll di daftar file jika ada banyak file
- Klik file untuk preview
- Gunakan fullscreen untuk video

### PDF
- PDF bisa di-print langsung dari browser
- Bisa di-edit dengan PDF editor
- Bisa di-share via email atau messaging

---

## Troubleshooting

### Upload gagal
- Cek koneksi internet
- Cek ukuran file
- Cek storage quota Supabase
- Cek permission RLS

### Preview tidak muncul
- Refresh halaman
- Cek browser console untuk error
- Cek file format

### PDF tidak di-download
- Cek browser download settings
- Cek popup blocker
- Coba di-generate ulang

---

## Future Enhancements

- Delete file functionality
- Edit file metadata
- Bulk upload dengan drag & drop
- File compression
- Virus scanning
- File versioning
- Share file dengan user lain
- File encryption
- Watermark di PDF
- Custom PDF template

