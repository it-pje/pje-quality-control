# QC Table Feature Guide

## Overview

Fitur QC Table adalah komponen utama di Dashboard yang memungkinkan user untuk mengelola data Quality Control secara lengkap dengan interface yang user-friendly.

## Fitur-Fitur

### 1. Tampilan Tabel Lengkap

Tabel menampilkan 20 kolom data QC:
- **tanggal** - Tanggal QC dilakukan
- **customer** - Nama customer
- **artikel** - Nomor artikel produk
- **spk** - Nomor SPK (Surat Perintah Kerja)
- **job** - Nomor job
- **kode_fg** - Kode finished goods
- **kategori** - Kategori produk
- **masalah** - Deskripsi masalah yang ditemukan
- **qty** - Jumlah (quantity)
- **uom** - Unit of Measurement (satuan)
- **departemen** - Departemen yang melakukan QC
- **mesin** - Nomor mesin
- **operator** - Nama operator
- **source** - Sumber data
- **tindakan_pembahasan** - Tindakan yang diambil
- **keputusan** - Keputusan QC
- **perubahan** - Perubahan yang dilakukan
- **keterangan** - Keterangan tambahan
- **hasil_sortir** - Hasil sortir
- **bs** - BS (Batch Size atau field lainnya)

### 2. Pencarian Data

**Cara menggunakan:**
1. Ketik di search box "Cari data QC..."
2. Sistem akan secara otomatis filter data berdasarkan keyword yang dimasukkan
3. Pencarian dilakukan di semua kolom

**Contoh:**
- Cari "customer1" akan menampilkan semua record dengan customer1
- Cari "2024-01-15" akan menampilkan semua record dengan tanggal tersebut

### 3. Refresh Data

**Cara menggunakan:**
1. Klik tombol "🔄 Refresh"
2. Data akan di-reload dari Supabase
3. Berguna untuk melihat data terbaru jika ada perubahan dari user lain

### 4. Tambah Data Baru (Inline Insert)

**Cara menggunakan:**

#### Step 1: Klik Tombol Tambah
1. Klik tombol "+ Tambah" di bagian atas tabel
2. Sebuah baris kosong akan muncul dengan background kuning

#### Step 2: Isi Data
1. Klik pada setiap input field dan masukkan data
2. Untuk field qty, masukkan angka
3. Untuk field lainnya, masukkan text
4. Semua field bersifat optional (boleh kosong)

#### Step 3: Simpan atau Batal
- **Klik "✓ Simpan"** untuk menyimpan data ke Supabase
  - Data akan disimpan dengan user_id otomatis
  - Notifikasi sukses akan muncul
  - Tabel akan refresh otomatis
  - Baris input akan hilang

- **Klik "✕ Batal"** untuk membatalkan input
  - Data tidak akan disimpan
  - Baris input akan hilang

### 5. Notifikasi

Sistem akan menampilkan notifikasi untuk:
- **Sukses (Hijau)**: "Data QC berhasil ditambahkan"
- **Error (Merah)**: "Gagal menyimpan data QC" atau pesan error lainnya

Notifikasi akan otomatis hilang setelah 3 detik.

### 6. Tampilan Data

- Tabel menampilkan data dalam format yang rapi
- Kolom yang terlalu panjang akan di-truncate dengan ellipsis
- Hover pada baris akan menampilkan highlight
- Tabel responsive dengan scroll horizontal untuk kolom yang banyak

## Database Schema

Data disimpan di tabel `qc_records` dengan struktur:

```sql
CREATE TABLE qc_records (
  id UUID PRIMARY KEY,
  user_id UUID NOT NULL (references auth.users),
  tanggal DATE,
  customer VARCHAR(255),
  artikel VARCHAR(255),
  spk VARCHAR(255),
  job VARCHAR(255),
  kode_fg VARCHAR(255),
  kategori VARCHAR(255),
  masalah TEXT,
  qty INTEGER,
  uom VARCHAR(50),
  departemen VARCHAR(255),
  mesin VARCHAR(255),
  operator VARCHAR(255),
  source VARCHAR(255),
  tindakan_pembahasan TEXT,
  keputusan VARCHAR(255),
  perubahan VARCHAR(255),
  keterangan TEXT,
  hasil_sortir VARCHAR(255),
  bs VARCHAR(255),
  created_at TIMESTAMP,
  updated_at TIMESTAMP
);
```

## Security

- **Row Level Security (RLS)** diaktifkan pada tabel qc_records
- User hanya bisa melihat data mereka sendiri (berdasarkan user_id)
- User tidak bisa melihat atau mengubah data user lain
- Semua operasi (SELECT, INSERT, UPDATE, DELETE) dilindungi oleh RLS policies

## Komponen

### File: `components/QCTable.tsx`

Komponen React yang menangani:
- Fetch data dari Supabase
- Menampilkan tabel dengan semua kolom
- Pencarian data
- Inline insert
- Notifikasi
- Error handling

### Props: None

Komponen ini tidak menerima props, semua state dikelola internal.

### State Management

```typescript
- records: QCRecord[] - Data QC records dari Supabase
- loading: boolean - Status loading
- searchTerm: string - Keyword pencarian
- newRow: NewQCRecord | null - Data baris baru yang sedang diinput
- savingRow: boolean - Status saat menyimpan
- notification: { type, message } | null - Notifikasi
```

## Error Handling

Sistem menangani error untuk:
- Gagal fetch data dari Supabase
- Gagal insert data ke Supabase
- User tidak authenticated (redirect ke login)
- Network error

Semua error akan ditampilkan sebagai notifikasi merah.

## Performance

- Data di-fetch saat component mount
- Pencarian dilakukan client-side (tidak hit database)
- Tabel menggunakan key yang unik untuk setiap row
- Scroll horizontal untuk kolom yang banyak

## Future Enhancements

Fitur yang bisa ditambahkan di masa depan:
- Edit data existing
- Delete data
- Pagination untuk data yang banyak
- Sort by column
- Filter by column
- Export to CSV/Excel
- Print data
- Bulk operations
- Real-time updates dengan Supabase realtime
- Validation rules
- Date picker untuk field tanggal
- Dropdown untuk field kategori, departemen, dll

