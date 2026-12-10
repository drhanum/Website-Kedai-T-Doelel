# Website Kedai T'Doelel

Website katalog dan pemesanan untuk Kedai T'Doelel. Pengunjung dapat melihat
produk kuliner, buket, dan mukena, mencari informasi tentang kedai, melihat
dokumentasi kegiatan, serta menghubungi kedai untuk pesanan melalui WhatsApp.

## Fitur

- Beranda dengan produk unggulan, cerita pelanggan, dan informasi kedai.
- Katalog produk berdasarkan kategori: kuliner, buket, dan mukena.
- Informasi rentang harga; pengunjung dapat menghubungi kedai jika harga belum
  tersedia.
- Formulir custom order yang menyiapkan detail pesanan untuk dikirim melalui
  WhatsApp.
- Halaman Momen Spesial untuk menampilkan dokumentasi acara.
- Dashboard admin dengan autentikasi email OTP untuk mengelola produk dan
  dokumentasi Momen Spesial.
- Progressive Web App (PWA) dengan manifest terpisah untuk pengunjung dan admin.

## Halaman

| URL | Isi |
| --- | --- |
| `/` | Beranda |
| `/katalog/kuliner` | Katalog kuliner |
| `/katalog/buket` | Katalog buket |
| `/katalog/mukena` | Katalog mukena |
| `/custom-order` | Informasi dan formulir custom order |
| `/momen-spesial` | Dokumentasi acara |
| `/tentang-kami` | Informasi kedai |
| `/admin` | Dashboard admin |
| `/admin/kelola-toko` | Pengelolaan produk |
| `/admin/momen-spesial` | Pengelolaan dokumentasi acara |

## Teknologi

- React dan React Router
- React Bootstrap dan Bootstrap
- Vite
- Supabase untuk data katalog, dokumentasi acara, dan autentikasi admin
- Vercel untuk deployment

## Menjalankan secara lokal

Pastikan Node.js dan npm sudah terpasang, lalu jalankan:

```bash
npm install
npm run dev
```

Untuk menghubungkan aplikasi ke Supabase, buat file `.env` di direktori utama:

```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=your-publishable-key
```

Jika proyek masih menggunakan anon key, aplikasi juga menerima
`VITE_SUPABASE_ANON_KEY`. Jangan masukkan secret key Supabase ke variabel
berawalan `VITE_` karena nilainya dapat disertakan dalam kode browser.

## Supabase

- Jalankan migration yang diperlukan dari `supabase/migrations` pada proyek
  Supabase.
- Edge Function autentikasi admin tersedia di
  `supabase/functions/admin-email-otp`. Konfigurasikan secret yang dibutuhkan
  melalui pengaturan Edge Functions di Supabase, bukan di file `.env` frontend.
- Pastikan akun admin dan pengaturan OTP email sudah dikonfigurasi sebelum
  menggunakan halaman `/admin`.

## Perintah proyek

```bash
npm run dev      # Menjalankan server pengembangan
npm run lint     # Memeriksa kode dengan ESLint
npm run build    # Membuat build produksi
npm run preview  # Meninjau build produksi secara lokal
```

Konfigurasi Vercel mengarahkan URL aplikasi ke `index.html` agar halaman React
Router dapat dibuka langsung melalui URL masing-masing.
