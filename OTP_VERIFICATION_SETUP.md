# OTP Verification Setup Guide

## 📋 Konfigurasi Supabase untuk OTP

### 1. Enable Email OTP di Supabase

1. Buka Supabase Dashboard
2. Pilih project "primajaya-QualityControl"
3. Pergi ke **Authentication** → **Providers**
4. Cari **Email** provider
5. Aktifkan **Email OTP** (One-Time Password)
6. Konfigurasi:
   - **OTP Expiry**: 15 minutes (default)
   - **Email Template**: Customize jika diperlukan

### 2. Email Template untuk OTP

Supabase akan mengirimkan email dengan format:

```
Subject: Your OTP Code

Your one-time password is: 123456

This code will expire in 15 minutes.
```

Anda bisa customize template di Supabase Dashboard:
- Authentication → Email Templates → Confirm signup

---

## 🔐 OTP Flow Implementation

### Signup dengan OTP:

```typescript
// Step 1: User signup
const { data, error } = await supabase.auth.signUp({
  email: 'user@example.com',
  password: 'password123',
  options: {
    emailRedirectTo: `${window.location.origin}/auth/callback`,
  }
})

// Step 2: User menerima email dengan OTP
// Step 3: User memasukkan OTP di halaman verification
// Step 4: Verify OTP
const { data, error } = await supabase.auth.verifyOtp({
  email: 'user@example.com',
  token: '123456',
  type: 'signup'
})

// Step 5: Jika berhasil, user sudah terverifikasi
```

---

## 📝 Implementasi di Aplikasi

### File yang akan dibuat:

1. **`app/verify-otp/page.tsx`** - Halaman untuk memasukkan OTP
2. **`app/create-user/page.tsx`** - Update untuk OTP flow
3. **`components/OTPInput.tsx`** - Komponen input OTP

### Flow:

```
User → Create Account Page
  ↓
Enter Email & Password
  ↓
Click "Sign Up"
  ↓
Supabase sends OTP to email
  ↓
Redirect to /verify-otp
  ↓
User enters OTP code
  ↓
Verify OTP with Supabase
  ↓
Success → Redirect to /dashboard
  ↓
Failed → Show error, allow retry
```

---

## ⚙️ Konfigurasi Email Provider

### Menggunakan Supabase Default Email:

Supabase sudah menyediakan email service default. Untuk production, Anda bisa configure:

1. **SMTP Configuration** (Optional):
   - Authentication → Email → SMTP Settings
   - Masukkan SMTP credentials Anda

2. **Email Templates**:
   - Customize subject, body, dan styling
   - Support untuk variables seperti `{{ .ConfirmationURL }}`

---

## 🔄 Resend OTP

Jika user tidak menerima OTP atau kode expired:

```typescript
// Resend OTP
const { error } = await supabase.auth.resend({
  type: 'signup',
  email: 'user@example.com'
})
```

---

## ✅ Checklist Setup

- [ ] Email OTP sudah diaktifkan di Supabase
- [ ] Email template sudah dikonfigurasi
- [ ] SMTP settings sudah dikonfigurasi (jika menggunakan custom email)
- [ ] OTP Expiry time sudah diset (default 15 menit)
- [ ] Test email sending dari Supabase

---

## 📧 Testing OTP

### Cara Testing:

1. **Menggunakan Email Real**:
   - Signup dengan email real
   - Cek inbox untuk OTP code
   - Masukkan code di verification page

2. **Menggunakan Test Email** (Development):
   - Gunakan email test dari Supabase
   - Cek OTP di Supabase Dashboard → Authentication → Users

3. **Menggunakan Magic Link** (Alternative):
   - Jika OTP tidak bekerja, bisa gunakan magic link
   - Supabase akan mengirim link konfirmasi

---

## 🚀 Production Considerations

1. **Email Service**:
   - Gunakan SendGrid, Mailgun, atau email service lainnya
   - Configure SMTP di Supabase

2. **OTP Security**:
   - OTP hanya valid 15 menit
   - Limit retry attempts (max 5 attempts)
   - Rate limiting untuk prevent brute force

3. **User Experience**:
   - Show countdown timer untuk OTP expiry
   - Allow resend OTP setelah 30 detik
   - Clear error messages

---

**Status: Ready for Implementation**

