# QC Table Testing Guide

## Prerequisites

1. Sudah login ke dashboard
2. Dev server berjalan di http://localhost:3000
3. Supabase sudah terkonfigurasi dengan benar

## Test Cases

### Test 1: Tampilan Tabel Awal

**Steps:**
1. Login ke dashboard
2. Scroll ke bawah untuk melihat QC Table

**Expected Result:**
- Tabel terlihat dengan header "Data QC Records"
- Tombol "🔄 Refresh" dan "+ Tambah" terlihat
- Search box terlihat
- Pesan "Belum ada data QC" ditampilkan (jika belum ada data)
- Total records: 0 ditampilkan

### Test 2: Tambah Data Baru

**Steps:**
1. Klik tombol "+ Tambah"
2. Baris kosong dengan background kuning muncul
3. Isi data di setiap kolom:
   - tanggal: 2024-01-15
   - customer: PT ABC
   - artikel: ART001
   - spk: SPK001
   - job: JOB001
   - kode_fg: FG001
   - kategori: Kategori A
   - masalah: Tidak ada masalah
   - qty: 100
   - uom: PCS
   - departemen: QC
   - mesin: M001
   - operator: Operator 1
   - source: Manual
   - tindakan_pembahasan: Tindakan 1
   - keputusan: Lolos
   - perubahan: Tidak ada
   - keterangan: Keterangan test
   - hasil_sortir: OK
   - bs: BS001

4. Klik tombol "✓ Simpan"

**Expected Result:**
- Notifikasi hijau "Data QC berhasil ditambahkan" muncul
- Baris input hilang
- Tabel refresh dan menampilkan data baru
- Total records berubah menjadi 1
- Data yang baru ditambahkan terlihat di tabel

### Test 3: Pencarian Data

**Steps:**
1. Setelah menambah data (Test 2), ketik di search box
2. Cari "PT ABC"
3. Lihat hasil pencarian

**Expected Result:**
- Tabel hanya menampilkan record dengan "PT ABC"
- Total records berubah sesuai hasil pencarian

**Steps (Lanjutan):**
4. Cari "2024-01-15"

**Expected Result:**
- Tabel menampilkan record dengan tanggal tersebut

**Steps (Lanjutan):**
5. Cari "tidak ada"

**Expected Result:**
- Tabel menampilkan record yang mengandung "tidak ada"

**Steps (Lanjutan):**
6. Hapus search term (kosongkan search box)

**Expected Result:**
- Tabel kembali menampilkan semua data

### Test 4: Refresh Data

**Steps:**
1. Klik tombol "🔄 Refresh"
2. Tunggu loading selesai

**Expected Result:**
- Data di-reload dari Supabase
- Tabel tetap menampilkan data yang sama (jika tidak ada perubahan)

### Test 5: Batal Tambah Data

**Steps:**
1. Klik tombol "+ Tambah"
2. Baris kosong muncul
3. Isi beberapa field (tidak perlu semua)
4. Klik tombol "✕ Batal"

**Expected Result:**
- Baris input hilang
- Data tidak disimpan
- Tabel tetap menampilkan data sebelumnya

### Test 6: Tambah Data Dengan Field Kosong

**Steps:**
1. Klik tombol "+ Tambah"
2. Isi hanya beberapa field:
   - tanggal: 2024-01-16
   - customer: PT XYZ
3. Biarkan field lainnya kosong
4. Klik "✓ Simpan"

**Expected Result:**
- Notifikasi sukses muncul
- Data disimpan dengan field kosong sebagai NULL
- Tabel menampilkan "-" untuk field yang kosong

### Test 7: Tambah Data Dengan Qty Angka

**Steps:**
1. Klik tombol "+ Tambah"
2. Isi field qty dengan angka: 250
3. Isi field lainnya minimal customer dan tanggal
4. Klik "✓ Simpan"

**Expected Result:**
- Data disimpan dengan qty = 250
- Tabel menampilkan 250 di kolom qty

### Test 8: Tambah Data Dengan Qty Bukan Angka

**Steps:**
1. Klik tombol "+ Tambah"
2. Isi field qty dengan text: "abc"
3. Klik "✓ Simpan"

**Expected Result:**
- Field qty akan di-convert ke NULL
- Data tetap disimpan

### Test 9: Multiple Data Insert

**Steps:**
1. Tambah data pertama (seperti Test 2)
2. Setelah sukses, klik "+ Tambah" lagi
3. Tambah data kedua dengan data berbeda
4. Klik "✓ Simpan"
5. Ulangi untuk data ketiga

**Expected Result:**
- Semua 3 data berhasil disimpan
- Tabel menampilkan 3 record
- Total records: 3

### Test 10: Pencarian Setelah Multiple Insert

**Steps:**
1. Setelah Test 9, cari "PT ABC"

**Expected Result:**
- Hanya menampilkan record dengan customer "PT ABC"
- Record lainnya tidak ditampilkan

### Test 11: Error Handling - Network Error

**Steps:**
1. Matikan internet connection
2. Klik tombol "+ Tambah"
3. Isi data
4. Klik "✓ Simpan"

**Expected Result:**
- Notifikasi merah "Gagal menyimpan data QC" muncul
- Data tidak disimpan
- Baris input tetap ada

### Test 12: Session Timeout

**Steps:**
1. Login ke dashboard
2. Tunggu session timeout (atau logout dari tab lain)
3. Klik "+ Tambah"
4. Isi data dan klik "✓ Simpan"

**Expected Result:**
- User diarahkan ke halaman login
- Data tidak disimpan

### Test 13: Responsive Design

**Steps:**
1. Buka dashboard di desktop (1920x1080)
2. Lihat tabel
3. Resize browser ke tablet size (768x1024)
4. Lihat tabel
5. Resize browser ke mobile size (375x667)
6. Lihat tabel

**Expected Result:**
- Tabel tetap terlihat dengan baik
- Scroll horizontal tersedia untuk kolom yang banyak
- Input field tetap bisa diakses

### Test 14: Data Persistence

**Steps:**
1. Tambah data (seperti Test 2)
2. Refresh halaman (F5)
3. Login kembali jika diperlukan

**Expected Result:**
- Data yang ditambahkan masih ada
- Tabel menampilkan data yang sama

### Test 15: User Isolation

**Steps:**
1. Login dengan user A
2. Tambah beberapa data
3. Logout
4. Login dengan user B
5. Lihat tabel QC Records

**Expected Result:**
- User B tidak bisa melihat data user A
- Tabel menampilkan "Belum ada data QC" atau hanya data user B
- Setiap user hanya bisa melihat data mereka sendiri

## Performance Testing

### Test P1: Load Time

**Steps:**
1. Buka DevTools (F12)
2. Buka tab "Network"
3. Refresh halaman
4. Lihat waktu loading

**Expected Result:**
- Page load time < 3 detik
- Tidak ada error di console

### Test P2: Search Performance

**Steps:**
1. Tambah 100+ data
2. Buka DevTools (F12)
3. Buka tab "Performance"
4. Record saat mengetik di search box
5. Lihat performance metrics

**Expected Result:**
- Search response time < 500ms
- Tidak ada lag saat mengetik

## Browser Compatibility

Test di browser berikut:
- [ ] Chrome/Chromium
- [ ] Firefox
- [ ] Safari
- [ ] Edge

## Checklist

- [ ] Semua test cases passed
- [ ] Tidak ada error di console
- [ ] Notifikasi berfungsi dengan baik
- [ ] Data tersimpan di Supabase
- [ ] RLS policies berfungsi (user isolation)
- [ ] Responsive design berfungsi
- [ ] Performance acceptable

