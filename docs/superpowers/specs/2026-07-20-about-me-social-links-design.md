# Design Spec: Menambahkan Link Sosial Media di Section "About Me"

## Konteks
Pengguna ingin menambahkan ikon tautan menuju akun sosial medianya (Instagram, LinkedIn, dan GitHub) pada section "About Me" di halaman portofolio (`src/components/sections/About.astro`).

## Tujuan
Membuat tampilan tautan sosial media yang rapi, profesional, dan menyatu dengan gaya desain keseluruhan portofolio, tanpa mengganggu hierarki visual dari tombol aksi utama ("View Works" dan "Download CV").

## Desain yang Disetujui (Approach 1)
- **Penempatan**: Tepat di bawah baris tombol aksi ("View Works" dan "Download CV").
- **Tata Letak**:
  - Baris baru yang menggunakan flexbox.
  - Terdapat label teks kecil seperti "Connect with me:" sebagai pengantar.
  - Diikuti oleh ikon-ikon sosial media secara horizontal.
  - **Responsivitas**: Rata tengah (center-aligned) pada perangkat mobile/tablet, dan rata kiri (left-aligned) pada layar desktop (lg), agar sejalan dengan tata letak tombol aksi di atasnya.

## Rincian Implementasi
1. **Target File**: 
   - `src/components/sections/About.astro`
   - `src/components/layout/Footer.astro`
   - `src/components/icons/InstagramIcon.astro` (Baru)
   - `src/components/icons/LinkedInIcon.astro` (Baru)
   - `src/components/icons/GithubIcon.astro` (Baru)
2. **Komponen yang Digunakan**: Menggunakan kembali (reuse) komponen `IconButton` dari `src/components/ui/IconButton.astro`.
3. **Pemisahan Ikon (Refactoring)**:
   - Mengekstrak kode SVG sebaris (inline) untuk Instagram, LinkedIn, dan GitHub menjadi komponen terpisah di folder `src/components/icons/`.
   - Menggunakan komponen ikon baru ini baik di `About.astro` maupun di `Footer.astro` agar lebih rapi dan konsisten (prinsip DRY).
4. **Struktur HTML/Astro Baru**:
   Menambahkan struktur kode berikut setelah container `div` dari tombol aksi di `About.astro` dengan penyesuaian jarak (menghilangkan `gap-4` dan menambahkan `mr-2` pada label):
   ```astro
   <div class="mt-6 flex items-center justify-center lg:justify-start">
     <span class="mr-2 text-sm font-semibold text-slate-500">Connect with me:</span>
     <IconButton href="https://instagram.com/hisyamsz_/" title="Instagram">
       <InstagramIcon />
     </IconButton>
     <!-- IconButton untuk LinkedIn dan GitHub di sini -->
   </div>
   ```
5. **Import Statement**: Menambahkan import untuk `IconButton` dan ketiga ikon SVG komponen tersebut di bagian frontmatter (atas) dari `About.astro` dan `Footer.astro`.

## Batasan (Constraints)
- Tidak ada instalasi dependency baru, cukup menggunakan TailwindCSS yang sudah tersedia serta membuat komponen SVG internal.
