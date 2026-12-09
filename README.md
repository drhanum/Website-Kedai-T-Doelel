# Website Toko

Website React multi-halaman dengan katalog produk dan dashboard pemilik toko.

## Setup Supabase

1. Isi `.env` dengan `VITE_SUPABASE_URL` dan `VITE_SUPABASE_PUBLISHABLE_KEY`.
2. Jalankan SQL berikut untuk tabel katalog dan bucket gambar:

```sql
create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  category text not null check (category in ('kuliner', 'buket', 'mukena')),
  subcategory text,
  price numeric not null default 0,
  price_min numeric,
  price_max numeric,
  description text,
  image_url text,
  occasion text,
  price_group text,
  material text,
  size text,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

alter table public.products enable row level security;

drop policy if exists "Produk aktif dapat dibaca publik" on public.products;
create policy "Produk aktif dapat dibaca publik"
on public.products for select
using (is_active = true);

insert into storage.buckets (id, name, public)
values ('product-images', 'product-images', true)
on conflict (id) do nothing;

drop policy if exists "Gambar dapat dilihat publik" on storage.objects;
create policy "Gambar dapat dilihat publik"
on storage.objects for select
using (bucket_id = 'product-images');
```

3. Jalankan migration `supabase/migrations/20261205211115_admin_email_auth.sql` di Supabase SQL Editor. Migration ini mengubah whitelist ke email dan membatasi pengelolaan produk/gambar hanya untuk email admin. Email yang terdaftar adalah `hyenums@gmail.com`; ubah baris `insert` di migration jika alamat admin berbeda.
4. Jalankan migration `supabase/migrations/20261205224300_product_price_range.sql` untuk menambahkan harga minimum/maksimum dan mengisi harga lama dengan nilai yang sama untuk keduanya.
5. Jalankan migration `supabase/migrations/20261206200000_special_moments.sql` untuk membuat tabel dokumentasi Momen Spesial dan kebijakan akses publik/admin.
6. Jalankan migration `supabase/migrations/20261206210000_optional_max_product_price.sql` agar harga maksimum boleh kosong.
7. Jalankan migration `supabase/migrations/20261206213000_optional_product_prices.sql` agar harga minimum dan maksimum boleh kosong.
8. Jalankan migration `supabase/migrations/20261206220000_product_featured.sql` untuk menambahkan penanda Produk Unggulan.
9. Jalankan migration `supabase/migrations/20261207000000_customer_stories.sql` untuk mengaktifkan testimoni pelanggan. Pengunjung dapat mengirim cerita tanpa login dan kiriman langsung tampil.
10. Pastikan email pemilik sudah ada di **Authentication → Users** dan di tabel `admin_whitelist`.
11. Di **Authentication → Sign In / Providers → Email**, nonaktifkan pendaftaran user baru. Hanya akun admin yang terdaftar yang perlu ada pada daftar Users.
12. Untuk pengujian dengan SMTP bawaan Supabase, alamat penerima harus anggota organisasi Supabase dan pengirimannya dibatasi. Untuk penggunaan rutin, konfigurasi custom SMTP di **Authentication → SMTP Settings**.
13. Pada **Authentication → Email Templates → Magic Link or OTP**, pastikan template menampilkan `{{ .Token }}` agar email berisi kode OTP.
14. Di **Edge Functions → Secrets**, tambahkan `ADMIN_SUPABASE_SECRET_KEY` dengan nilai **Secret key** proyek (`sb_secret_...`) dari **Project Settings → API Keys**. Jangan masukkan key ini ke `.env` yang memakai prefix `VITE_`.
15. Deploy Edge Function:

```bash
npx supabase login
npx supabase link --project-ref orbcqdyvwefzydvtlpld
npx supabase functions deploy admin-email-otp --no-verify-jwt
```

Function memeriksa email ke tabel `admin_whitelist` sebelum meminta Supabase Auth mengirim OTP. Tidak diperlukan secret Twilio.

## Login dan katalog

- Buka `/admin`, masukkan email yang terdaftar, lalu masukkan kode dari email. Dashboard menyediakan halaman `/admin/kelola-toko` untuk produk dan `/admin/momen-spesial` untuk dokumentasi event.
- PWA menggunakan manifest Pembeli (`/manifest.json`) dan Admin (`/manifest-admin.json`); halaman di bawah `/admin` otomatis memilih manifest Admin.
- Form produk berisi kategori, subkategori, nama, harga minimum/maksimum opsional, keterangan, dan foto. Jika harga belum pasti, katalog menampilkan "Hubungi untuk harga".
- Centang **Tandai sebagai produk unggulan** pada produk agar tampil di carousel Produk Unggulan beranda.
- Bagian **Momen Spesial** di dashboard mengelola dokumentasi event; foto disimpan di bucket `product-images` pada folder `moments/` dan cerita aktif muncul pada halaman `/momen-spesial`.
- Carousel hero memakai empat foto lokal dari `src/assets` dan berpindah otomatis setiap lima detik.
- Gambar produk disimpan di bucket `product-images`.

## Menjalankan website

```bash
npm install
npm run dev
```

Pengecekan proyek: `npm run lint` dan `npm run build`.
