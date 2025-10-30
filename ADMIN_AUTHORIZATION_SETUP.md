# Admin Authorization Setup Guide

## 📋 Tabel admin_authorization di Supabase

### Struktur Tabel

Pastikan tabel `admin_authorization` sudah ada di Supabase dengan struktur berikut:

```sql
CREATE TABLE admin_authorization (
  id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  email VARCHAR(255) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  name VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Kolom-Kolom:
- **id**: Primary key (auto-increment)
- **email**: Email admin (unique)
- **password_hash**: Password admin (plain text untuk development, hash untuk production)
- **name**: Nama admin (optional)
- **created_at**: Timestamp pembuatan
- **updated_at**: Timestamp update terakhir

---

## 🔐 Menambahkan Admin Authorization Data

### Cara 1: Menggunakan Supabase Dashboard

1. Buka Supabase Dashboard
2. Pilih project "primajaya-QualityControl"
3. Pergi ke "SQL Editor"
4. Jalankan query berikut:

```sql
INSERT INTO admin_authorization (email, password_hash, name)
VALUES 
  ('admin@pje.com', 'admin123', 'Admin PJE'),
  ('supervisor@pje.com', 'supervisor123', 'Supervisor QC');
```

### Cara 2: Menggunakan Supabase Table Editor

1. Buka Supabase Dashboard
2. Pilih project "primajaya-QualityControl"
3. Pergi ke "Table Editor"
4. Pilih tabel "admin_authorization"
5. Klik "Insert Row"
6. Isi data:
   - **email**: admin@pje.com
   - **password_hash**: admin123
   - **name**: Admin PJE
7. Klik "Save"

---

## 📝 Contoh Data Admin

Berikut adalah contoh data admin yang bisa digunakan untuk testing:

| Email | Password | Name |
|-------|----------|------|
| admin@pje.com | admin123 | Admin PJE |
| supervisor@pje.com | supervisor123 | Supervisor QC |
| manager@pje.com | manager123 | Manager QC |

---

## ⚠️ Catatan Penting

### Development vs Production

**Development (Saat ini):**
- Password disimpan sebagai plain text
- Cocok untuk testing dan development

**Production (Nanti):**
- Password harus di-hash menggunakan bcrypt atau algoritma hashing lainnya
- Jangan pernah menyimpan password plain text di production

### Contoh Hashing dengan bcrypt (Node.js):

```javascript
const bcrypt = require('bcrypt');

// Hash password
const password = 'admin123';
const hashedPassword = await bcrypt.hash(password, 10);
// Simpan hashedPassword ke database

// Verify password
const isValid = await bcrypt.compare(password, hashedPassword);
```

---

## 🔄 Update AdminAuthModal untuk Production

Jika menggunakan hashed password, update `components/AdminAuthModal.tsx`:

```typescript
// Ganti ini:
if (admin.password_hash !== password) {
  setError('Email atau password salah.')
  return
}

// Dengan ini (menggunakan bcrypt):
const isPasswordValid = await bcrypt.compare(password, admin.password_hash)
if (!isPasswordValid) {
  setError('Email atau password salah.')
  return
}
```

---

## ✅ Checklist Setup

- [ ] Tabel `admin_authorization` sudah dibuat di Supabase
- [ ] Minimal 1 admin sudah ditambahkan
- [ ] Test login dengan email dan password admin
- [ ] Verify modal menampilkan error untuk email/password salah
- [ ] Verify modal redirect ke /create-user untuk admin valid

---

**Status: Ready for Testing**

