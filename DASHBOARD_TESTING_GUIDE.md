# Dashboard Testing Guide - PJE Quality Control

## 🧪 Testing Overview

Panduan lengkap untuk testing semua fitur dashboard yang telah diimplementasikan.

---

## 🔐 Pre-Testing Setup

### 1. Login ke Aplikasi
```
URL: http://localhost:3001/login
Email: test@example.com
Password: password123
```

### 2. Verifikasi Session
- Pastikan Anda berhasil login
- Redirect ke `/dashboard` otomatis
- Avatar dengan inisial "T" muncul di top-right

---

## 📊 Dashboard Tab Testing

### Test 1: Statistics Cards Display
**Objective**: Verifikasi statistik cards menampilkan data yang benar

**Steps**:
1. Navigate ke Dashboard tab
2. Lihat 4 cards: Total QC Records, Passed, Failed, Pass Rate
3. Verifikasi nilai-nilai:
   - Total QC Records: Jumlah semua records
   - Passed: Jumlah records dengan hasil_sortir = 'pass'
   - Failed: Jumlah records dengan hasil_sortir != 'pass'
   - Pass Rate: Persentase pass

**Expected Result**: ✅
- Semua cards menampilkan nilai yang benar
- Cards memiliki animasi fade-in
- Icons muncul di sebelah kanan

### Test 2: QC Table Display
**Objective**: Verifikasi QC Table menampilkan data dengan benar

**Steps**:
1. Scroll down ke QC Table
2. Verifikasi kolom-kolom:
   - tanggal, customer, artikel, spk, job, kode_fg, kategori, masalah, qty, uom, departemen, mesin, operator, source, tindakan_pembahasan, keputusan, perubahan, keterangan, hasil_sortir, bs
   - Action column dengan 3 tombol
3. Verifikasi data rows

**Expected Result**: ✅
- Semua kolom terlihat
- Data rows menampilkan dengan benar
- Horizontal scroll untuk kolom yang banyak

### Test 3: Search Functionality
**Objective**: Verifikasi search box berfungsi

**Steps**:
1. Cari di search box (misal: "customer1")
2. Verifikasi table filter sesuai search
3. Cari dengan keyword lain
4. Clear search box

**Expected Result**: ✅
- Table filter real-time sesuai search
- Menampilkan "X records found"
- Clear search menampilkan semua data

### Test 4: Refresh Button
**Objective**: Verifikasi refresh button reload data

**Steps**:
1. Klik tombol "Refresh"
2. Verifikasi loading indicator
3. Verifikasi data ter-update

**Expected Result**: ✅
- Loading indicator muncul
- Data ter-refresh dari Supabase
- Tidak ada error

### Test 5: Inline Insert
**Objective**: Verifikasi inline insert menambah record baru

**Steps**:
1. Klik tombol "+ Tambah"
2. Verifikasi baris kosong muncul
3. Isi semua field (minimal: tanggal, customer, kategori)
4. Klik "Simpan"
5. Verifikasi record baru muncul di table

**Expected Result**: ✅
- Baris kosong muncul dengan input fields
- Data tersimpan ke Supabase
- Success notification muncul
- Table ter-refresh dengan data baru

### Test 6: Action Buttons
**Objective**: Verifikasi action buttons di table

**Steps**:
1. Klik tombol "📎 Upload File" pada salah satu row
2. Verifikasi modal upload muncul
3. Upload file (gambar, dokumen, video)
4. Verifikasi file tersimpan
5. Klik tombol "📂 Lihat File"
6. Verifikasi modal file list muncul dengan preview
7. Klik tombol "🧾 Preview PDF"
8. Verifikasi PDF ter-download

**Expected Result**: ✅
- Upload modal muncul dan berfungsi
- File tersimpan ke Supabase Storage
- View files modal menampilkan preview
- PDF ter-generate dan ter-download

---

## 📈 Analytics Tab Testing

### Test 7: Bar Chart - Records by Category
**Objective**: Verifikasi bar chart menampilkan data kategori

**Steps**:
1. Navigate ke Analytics tab
2. Lihat bar chart "Records by Category"
3. Verifikasi kategori dan jumlah records
4. Hover pada bar untuk melihat tooltip

**Expected Result**: ✅
- Bar chart menampilkan semua kategori
- Tinggi bar sesuai jumlah records
- Tooltip muncul saat hover
- Chart responsive

### Test 8: Pie Chart - Pass/Fail Distribution
**Objective**: Verifikasi pie chart menampilkan pass/fail ratio

**Steps**:
1. Lihat pie chart "Pass/Fail Distribution"
2. Verifikasi warna: Green (Pass), Red (Fail)
3. Verifikasi label dan persentase
4. Hover pada slice untuk melihat tooltip

**Expected Result**: ✅
- Pie chart menampilkan pass/fail dengan benar
- Warna sesuai (green/red)
- Label dan persentase benar
- Tooltip muncul saat hover

### Test 9: Line Chart - QC Trend
**Objective**: Verifikasi line chart menampilkan trend 7 hari

**Steps**:
1. Lihat line chart "QC Records Trend (Last 7 Days)"
2. Verifikasi tanggal di X-axis
3. Verifikasi jumlah records di Y-axis
4. Hover pada point untuk melihat tooltip

**Expected Result**: ✅
- Line chart menampilkan 7 hari terakhir
- Tanggal format: "Jan 1", "Jan 2", dll
- Jumlah records benar
- Tooltip muncul saat hover

### Test 10: Summary Statistics
**Objective**: Verifikasi summary stats di top analytics

**Steps**:
1. Lihat 3 cards di top: Total Records, Pass Rate, Categories
2. Verifikasi nilai-nilai:
   - Total Records: Total semua records
   - Pass Rate: Persentase pass
   - Categories: Jumlah kategori unik

**Expected Result**: ✅
- Semua stats menampilkan nilai yang benar
- Cards memiliki animasi fade-in
- Icons muncul di sebelah kanan

### Test 11: Summary Table
**Objective**: Verifikasi summary table menampilkan kategori breakdown

**Steps**:
1. Scroll ke bawah analytics page
2. Lihat "Category Summary" table
3. Verifikasi kolom: Category, Total Records, Percentage
4. Verifikasi data sesuai dengan bar chart

**Expected Result**: ✅
- Table menampilkan semua kategori
- Total records sesuai
- Persentase dihitung dengan benar
- Hover row highlight

---

## ⚙️ Settings Tab Testing

### Test 12: Profile Card Display
**Objective**: Verifikasi profile card menampilkan user info

**Steps**:
1. Navigate ke Settings tab
2. Lihat profile card
3. Verifikasi avatar dengan inisial
4. Verifikasi nama dan email

**Expected Result**: ✅
- Avatar menampilkan inisial dari email
- Nama dan email benar
- Card memiliki shadow dan border

### Test 13: Edit Profile
**Objective**: Verifikasi edit profile functionality

**Steps**:
1. Klik tombol "Edit Profile"
2. Verifikasi form muncul dengan fields:
   - Full Name (editable)
   - Email (read-only)
3. Edit full name (misal: "John Doe")
4. Klik "Save Changes"
5. Verifikasi success message
6. Refresh page dan verifikasi nama ter-update

**Expected Result**: ✅
- Form muncul dengan fields yang benar
- Email field read-only
- Save changes berhasil
- Success message muncul
- Nama ter-update di profile card

### Test 14: Change Password
**Objective**: Verifikasi change password functionality

**Steps**:
1. Klik tab "Change Password"
2. Verifikasi form dengan fields:
   - Current Password
   - New Password
   - Confirm Password
3. Isi form dengan password baru
4. Klik "Update Password"
5. Verifikasi success message
6. Logout dan login dengan password baru

**Expected Result**: ✅
- Form muncul dengan 3 fields
- Password change berhasil
- Success message muncul
- Bisa login dengan password baru

### Test 15: Password Validation
**Objective**: Verifikasi password validation

**Steps**:
1. Klik tab "Change Password"
2. Isi New Password: "123" (< 6 chars)
3. Klik "Update Password"
4. Verifikasi error message: "Password must be at least 6 characters"
5. Isi New Password: "password123"
6. Isi Confirm Password: "password456" (tidak match)
7. Klik "Update Password"
8. Verifikasi error message: "Passwords do not match"

**Expected Result**: ✅
- Error message untuk password < 6 chars
- Error message untuk password tidak match
- Form tidak submit jika validation gagal

---

## 🎨 UI/UX Testing

### Test 16: Sidebar Toggle
**Objective**: Verifikasi sidebar toggle functionality

**Steps**:
1. Klik tombol toggle (◀/▶) di top-left
2. Verifikasi sidebar collapse/expand
3. Verifikasi main content area adjust
4. Verifikasi menu items tetap visible saat collapse

**Expected Result**: ✅
- Sidebar collapse/expand smooth
- Main content area adjust dengan transition
- Menu items tetap accessible

### Test 17: Navigation Between Tabs
**Objective**: Verifikasi navigation antara tabs

**Steps**:
1. Klik "Dashboard" di sidebar
2. Verifikasi Dashboard tab active
3. Klik "Analytics" di sidebar
4. Verifikasi Analytics tab active
5. Klik "Settings" di sidebar
6. Verifikasi Settings tab active

**Expected Result**: ✅
- Tab switch smooth dengan animasi
- Page title update sesuai tab
- Content area update dengan benar

### Test 18: Responsive Design
**Objective**: Verifikasi responsive design

**Steps**:
1. Open DevTools (F12)
2. Toggle device toolbar
3. Test di berbagai breakpoints:
   - Mobile (375px)
   - Tablet (768px)
   - Desktop (1024px+)
4. Verifikasi layout adjust dengan benar

**Expected Result**: ✅
- Layout responsive di semua breakpoints
- Sidebar collapse di mobile
- Charts responsive
- Tables horizontal scroll di mobile

### Test 19: Animations
**Objective**: Verifikasi animations smooth

**Steps**:
1. Navigate ke Dashboard
2. Verifikasi cards fade-in dengan stagger
3. Navigate ke Analytics
4. Verifikasi charts fade-in
5. Navigate ke Settings
6. Verifikasi form fade-in

**Expected Result**: ✅
- Semua animations smooth
- Tidak ada jank atau lag
- Animations sesuai dengan design

### Test 20: Logout
**Objective**: Verifikasi logout functionality

**Steps**:
1. Klik tombol "🚪 Logout" di sidebar
2. Verifikasi redirect ke login page
3. Verifikasi session cleared
4. Verifikasi tidak bisa access dashboard tanpa login

**Expected Result**: ✅
- Logout berhasil
- Redirect ke login page
- Session cleared
- Dashboard tidak accessible

---

## 🐛 Bug Reporting

Jika menemukan bug, silakan report dengan format:

```
**Bug Title**: [Deskripsi singkat]
**Severity**: [Critical/High/Medium/Low]
**Steps to Reproduce**:
1. ...
2. ...
3. ...

**Expected Result**: ...
**Actual Result**: ...
**Screenshots**: [Attach if possible]
```

---

## ✅ Testing Checklist

- [ ] Test 1: Statistics Cards Display
- [ ] Test 2: QC Table Display
- [ ] Test 3: Search Functionality
- [ ] Test 4: Refresh Button
- [ ] Test 5: Inline Insert
- [ ] Test 6: Action Buttons
- [ ] Test 7: Bar Chart
- [ ] Test 8: Pie Chart
- [ ] Test 9: Line Chart
- [ ] Test 10: Summary Statistics
- [ ] Test 11: Summary Table
- [ ] Test 12: Profile Card Display
- [ ] Test 13: Edit Profile
- [ ] Test 14: Change Password
- [ ] Test 15: Password Validation
- [ ] Test 16: Sidebar Toggle
- [ ] Test 17: Navigation Between Tabs
- [ ] Test 18: Responsive Design
- [ ] Test 19: Animations
- [ ] Test 20: Logout

---

**Last Updated**: 2025-10-18
**Version**: 1.0.0

