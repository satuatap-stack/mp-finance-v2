# Marketplace Finance Control Center

Versi aplikasi dari workbook **Marketplace_Finance_Master_Shopee_TikTokShop.xlsx** untuk seller Shopee dan TikTok Shop.

## Yang sudah dipindahkan dari workbook

- **Simulator Shopee**
- **Simulator TikTok Shop**
- **Perbandingan**
- **Buku_Kas**
- **COA**
- **Jurnal_Contoh**
- **Kamus_Metrik**
- **Sumber**

## Prinsip desain

- Tema modern, rapat, profesional
- Font kecil namun tetap terbaca jelas
- Area kerja padat agar ruang kosong tidak terbuang
- Dua simulator tampil berdampingan di desktop supaya perbandingan cepat

## Stack

- Next.js App Router
- React + TypeScript
- CSS custom utility ringan
- Supabase (opsional) untuk sinkronisasi skenario dan buku kas
- LocalStorage sebagai fallback bila Supabase belum dihubungkan

## Cara jalan lokal

```bash
npm install
npm run dev
```

Buka `http://localhost:3000`

## Environment variables

Salin `.env.example` menjadi `.env.local`, lalu isi bila ingin memakai Supabase:

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=
SUPABASE_SERVICE_ROLE_KEY=
NEXT_PUBLIC_APP_WORKSPACE_SLUG=main
```

## Setup Supabase

1. Buat project Supabase
2. Jalankan SQL di `supabase/migrations/001_init.sql`
3. Isi environment variables di atas
4. Jalankan app lagi

## Pola sinkronisasi

- Tanpa Supabase: data tetap jalan via LocalStorage browser
- Dengan Supabase: tombol **Tarik Supabase** dan **Kirim ke Supabase** aktif
- Untuk versi publik, disarankan menambahkan Supabase Auth sebelum dipakai banyak user

## Struktur folder penting

```text
app/
  api/
  cashbook/
  reference/
components/
lib/
supabase/migrations/
```

## Catatan

Workbook asal dibuat fleksibel karena fee marketplace berubah menurut kategori, status toko, program, dan tanggal kebijakan. Karena itu semua rate penting tetap editable di UI.
