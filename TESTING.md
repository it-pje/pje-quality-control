# Testing Guide

## Manual Testing Flow

### 1. Landing Page Testing

1. Buka http://localhost:3000
2. Verifikasi:
   - Logo dan navigation bar terlihat
   - Hero section dengan judul "Manage Quality Control in Real-Time!" terlihat
   - Tombol "Get Started" dan "Learn More" terlihat
   - Features section dengan 3 fitur utama terlihat
   - Footer terlihat

### 2. Sign Up Testing

1. Klik tombol "Get Started" atau "Sign Up" di navigation
2. Anda akan diarahkan ke halaman /signup
3. Verifikasi form:
   - Input email
   - Input password
   - Input confirm password
   - Tombol "Sign Up"
   - Link "Login here" untuk user yang sudah punya akun

#### Test Case 2.1: Sign Up dengan data valid
1. Masukkan email: test@example.com
2. Masukkan password: password123
3. Masukkan confirm password: password123
4. Klik "Sign Up"
5. Verifikasi:
   - Muncul pesan sukses "Sign up successful!"
   - Setelah 2 detik, user diarahkan ke halaman login

#### Test Case 2.2: Sign Up dengan password tidak cocok
1. Masukkan email: test2@example.com
2. Masukkan password: password123
3. Masukkan confirm password: password456
4. Klik "Sign Up"
5. Verifikasi:
   - Muncul error "Passwords do not match"

#### Test Case 2.3: Sign Up dengan password terlalu pendek
1. Masukkan email: test3@example.com
2. Masukkan password: pass
3. Masukkan confirm password: pass
4. Klik "Sign Up"
5. Verifikasi:
   - Muncul error "Password must be at least 6 characters"

#### Test Case 2.4: Sign Up dengan email yang sudah terdaftar
1. Masukkan email: test@example.com (email yang sudah didaftar di test case 2.1)
2. Masukkan password: password123
3. Masukkan confirm password: password123
4. Klik "Sign Up"
5. Verifikasi:
   - Muncul error dari Supabase

### 3. Login Testing

1. Dari halaman sign up, klik "Login here" atau buka http://localhost:3000/login
2. Verifikasi form:
   - Input email
   - Input password
   - Tombol "Sign In"
   - Link "Sign up here" untuk user baru

#### Test Case 3.1: Login dengan kredensial valid
1. Masukkan email: test@example.com
2. Masukkan password: password123
3. Klik "Sign In"
4. Verifikasi:
   - User berhasil login
   - User diarahkan ke halaman /dashboard

#### Test Case 3.2: Login dengan password salah
1. Masukkan email: test@example.com
2. Masukkan password: wrongpassword
3. Klik "Sign In"
4. Verifikasi:
   - Muncul error "Invalid login credentials"

#### Test Case 3.3: Login dengan email yang tidak terdaftar
1. Masukkan email: notregistered@example.com
2. Masukkan password: password123
3. Klik "Sign In"
4. Verifikasi:
   - Muncul error "Invalid login credentials"

### 4. Dashboard Testing

1. Setelah login berhasil, user akan berada di halaman /dashboard
2. Verifikasi:
   - Navigation bar dengan logo dan email user
   - Tombol "Logout"
   - Heading "Dashboard"
   - Stats grid dengan 4 kartu (Total QC Records, Passed, Failed, Pass Rate)
   - Recent QC Records section (kosong karena belum ada data)
   - Quick Actions section dengan 4 tombol
   - Features section dengan 3 fitur

#### Test Case 4.1: Logout
1. Klik tombol "Logout"
2. Verifikasi:
   - User logout berhasil
   - User diarahkan ke landing page

#### Test Case 4.2: Protected Route
1. Logout dari dashboard
2. Coba akses http://localhost:3000/dashboard langsung
3. Verifikasi:
   - User diarahkan ke halaman login (karena tidak ada session)

### 5. Session Persistence Testing

1. Login dengan email: test@example.com
2. Refresh halaman (F5)
3. Verifikasi:
   - User masih login (session tetap ada)
   - Dashboard masih terlihat

### 6. Navigation Testing

#### Test Case 6.1: Navigation dari Landing Page
1. Buka http://localhost:3000
2. Klik "Home" di navigation
3. Verifikasi: Tetap di landing page
4. Klik "Features" di navigation
5. Verifikasi: Tetap di landing page (scroll ke features section)
6. Klik "Login" di navigation
7. Verifikasi: Diarahkan ke /login
8. Klik "Get Started" di navigation
9. Verifikasi: Diarahkan ke /signup

#### Test Case 6.2: Navigation dari Login Page
1. Buka http://localhost:3000/login
2. Klik logo di navigation
3. Verifikasi: Diarahkan ke landing page
4. Klik "Home" di navigation
5. Verifikasi: Diarahkan ke landing page
6. Klik "Sign Up" di navigation
7. Verifikasi: Diarahkan ke /signup

#### Test Case 6.3: Navigation dari Sign Up Page
1. Buka http://localhost:3000/signup
2. Klik logo di navigation
3. Verifikasi: Diarahkan ke landing page
4. Klik "Home" di navigation
5. Verifikasi: Diarahkan ke landing page
6. Klik "Login" di navigation
7. Verifikasi: Diarahkan ke /login

## Browser Compatibility

Test di browser berikut:
- Chrome/Chromium
- Firefox
- Safari
- Edge

## Responsive Design Testing

Test di ukuran layar berikut:
- Desktop (1920x1080)
- Tablet (768x1024)
- Mobile (375x667)

## Performance Testing

1. Buka DevTools (F12)
2. Buka tab "Performance"
3. Record saat membuka halaman
4. Verifikasi:
   - Page load time < 3 detik
   - Tidak ada error di console

## Security Testing

1. Verifikasi bahwa Supabase credentials tidak terlihat di client-side code
2. Verifikasi bahwa password tidak disimpan di localStorage
3. Verifikasi bahwa session token disimpan dengan aman
4. Verifikasi bahwa RLS policies berfungsi dengan baik

