# Blueprint konversi Excel → aplikasi

## Mapping sheet ke modul aplikasi

| Sheet Excel | Modul aplikasi |
| --- | --- |
| README | Header + petunjuk cepat di halaman Referensi |
| Kamus_Metrik | Kamus metrik searchable |
| Simulator_Shopee | Panel simulator Shopee |
| Simulator_TikTokShop | Panel simulator TikTok Shop |
| Perbandingan | Tabel komparasi lintas platform |
| Buku_Kas | Halaman buku kas / ledger |
| COA | Chart of accounts |
| Jurnal_Contoh | Template jurnal |
| Sumber | Daftar sumber publik |

## Formula inti yang dipertahankan

### Simulator
- Gross list sales = Harga asli × qty
- Seller revenue basis = Gross list sales - diskon seller
- Fee base = MAX(seller revenue basis, 0)
- Total marketplace fees = admin + service/promo + payment + pre-order + order processing fee
- Marketplace settlement = fee base - total marketplace fees - refund - other deduction
- Direct operating cost = HPP + packing + pick-pack + shipping subsidy + other direct
- Non-ad marketing cost = affiliate + creator/live host + other marketing
- Operating profit before ads = settlement - direct operating cost - non-ad marketing
- Net profit after ads = operating profit before ads - ad spend
- Net margin = net profit after ads / fee base
- ACOS = ad spend / fee base
- Break-even ROAS = fee base / operating profit before ads (jika positif)

### Buku kas
- Revenue basis = qty × harga asli - diskon seller
- Laba bersih = revenue basis - fee marketplace - ad spend - affiliate - hpp - packing ops - refund
- Margin = laba bersih / revenue basis

## Keputusan produk

- **Dual simulator** dibuat berdampingan agar komparasi cepat
- **No mandatory backend** supaya deploy awal lebih mudah
- **Supabase optional sync** untuk menjaga fleksibilitas
- **Dense layout** supaya feel-nya lebih dekat ke spreadsheet operasional, namun tetap clean

## Pengembangan berikutnya yang paling masuk akal

1. Tambahkan auth dan workspace multi-user
2. Tambahkan import CSV / export Excel
3. Tambahkan dashboard tren harian / bulanan
4. Tambahkan produk-level pricing library
5. Tambahkan alert otomatis saat ACOS / take rate melewati ambang tertentu
