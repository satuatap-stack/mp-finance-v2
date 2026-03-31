import type { PlatformKey, ScenarioInput } from "@/lib/types";

export const QUICK_GUIDE = [
  [
    "Cara pakai",
    null,
    "1) Isi sel kuning di sheet Simulator_Shopee dan Simulator_TikTok.\n2) Lihat output profit, settlement, take rate, ROAS, ACOS, dan break-even.\n3) Catat transaksi harian di sheet Buku_Kas.\n4) Gunakan COA + Jurnal_Contoh untuk pembukuan yang rapi."
  ],
  [
    "Makna angka utama",
    null,
    "Seller revenue basis = penjualan yang menjadi dasar pendapatan seller setelah diskon seller.\nMarketplace settlement = estimasi saldo yang dilepas marketplace setelah fee platform.\nNet profit after ads = laba bersih setelah fee platform, biaya langsung, biaya affiliate/creator, dan iklan."
  ],
  [
    "Catatan penting",
    null,
    "Tarif fee di Shopee dan TikTok Shop berubah menurut kategori, status toko, program, dan tanggal kebijakan. Karena itu workbook ini dibuat fleksibel: semua tarif utama bisa diinput manual. Gunakan Seller Center Anda sebagai sumber final sebelum mengambil keputusan harga."
  ],
  [
    "Cara baca hubungan angka",
    null,
    "Harga jual → diskon seller/platform → customer payment/GMV → fee marketplace → settlement → biaya langsung → marketing → laba bersih.\nKalau ingin scale iklan, fokus pada: contribution before ads, break-even ACOS, break-even ROAS, dan max CPC."
  ],
  [
    "Kuning + teks biru",
    "Input yang boleh Anda ubah",
    null
  ],
  [
    "Putih / teks hitam",
    "Formula / hasil hitung",
    null
  ],
  [
    "Teks hijau",
    "Link antar-sheet",
    null
  ],
  [
    "Oranye muda",
    "Perhatian / review",
    null
  ],
  [
    "Merah muda",
    "Flag / hasil buruk",
    null
  ]
] as const;

export const GLOSSARY = [
  {
    "group": "Penjualan",
    "term": "Harga asli / list price",
    "meaning": "Harga produk sebelum diskon apa pun.",
    "formula": "Harga per unit sebelum voucher/diskon.",
    "why": "Menjadi anchor untuk pricing dan persepsi value."
  },
  {
    "group": "Penjualan",
    "term": "Qty",
    "meaning": "Jumlah unit terjual.",
    "formula": "Unit per order / per periode.",
    "why": "Mengalikan omzet, HPP, dan fee per unit."
  },
  {
    "group": "Penjualan",
    "term": "Diskon seller",
    "meaning": "Potongan yang ditanggung penjual sendiri.",
    "formula": "Harga asli - diskon seller = seller revenue basis.",
    "why": "Langsung menekan margin; banyak fee dihitung setelah diskon seller."
  },
  {
    "group": "Penjualan",
    "term": "Diskon platform",
    "meaning": "Potongan yang dibiayai marketplace/platform.",
    "formula": "Customer payment turun, tetapi seller bisa tetap menerima lebih tinggi dari customer payment.",
    "why": "Penting untuk memahami beda GMV, customer payment, dan pendapatan seller."
  },
  {
    "group": "Penjualan",
    "term": "Customer payment",
    "meaning": "Total yang dibayar pembeli untuk produk (dan kadang ongkir/fee tertentu).",
    "formula": "Harga asli - diskon seller - diskon platform + komponen checkout lain.",
    "why": "Ini memengaruhi GMV dan persepsi harga final di mata pembeli."
  },
  {
    "group": "Penjualan",
    "term": "GMV",
    "meaning": "Gross Merchandise Value; nilai bruto transaksi di platform.",
    "formula": "Umumnya berbasis pembayaran pelanggan sebelum dikurangi banyak biaya seller.",
    "why": "Naik belum tentu laba naik; GMV harus dibaca bersama margin."
  },
  {
    "group": "Penjualan",
    "term": "Omzet",
    "meaning": "Istilah praktis untuk total penjualan kotor.",
    "formula": "Sering dipakai sebagai shorthand untuk penjualan/GMV.",
    "why": "Bagus untuk growth, tapi tidak cukup untuk ukur profit."
  },
  {
    "group": "Penjualan",
    "term": "AOV",
    "meaning": "Average Order Value; rata-rata nilai pesanan.",
    "formula": "Penjualan ÷ jumlah order.",
    "why": "AOV tinggi biasanya membuat fee tetap per order lebih ringan secara persentase."
  },
  {
    "group": "Settlement",
    "term": "Saldo diterima / settlement",
    "meaning": "Estimasi dana yang dilepas marketplace ke saldo seller setelah potongan platform.",
    "formula": "Seller revenue basis - fee marketplace - refund/deduction.",
    "why": "Ini angka kas yang paling dekat dengan dana masuk dari platform."
  },
  {
    "group": "Settlement",
    "term": "Payout rate",
    "meaning": "Persentase revenue yang benar-benar cair ke saldo seller.",
    "formula": "Settlement ÷ seller revenue basis.",
    "why": "Membantu menilai seberapa besar potongan platform secara kas."
  },
  {
    "group": "Biaya platform",
    "term": "Biaya administrasi",
    "meaning": "Potongan platform yang umum dipakai Shopee.",
    "formula": "(Basis fee) × tarif admin.",
    "why": "Potongan inti yang paling sering menekan margin seller Shopee."
  },
  {
    "group": "Biaya platform",
    "term": "Platform commission fee",
    "meaning": "Potongan komisi platform; istilah yang umum dipakai TikTok Shop.",
    "formula": "(Basis fee) × tarif komisi.",
    "why": "Potongan inti platform di TikTok Shop/Tokopedia & TikTok Shop."
  },
  {
    "group": "Biaya platform",
    "term": "Biaya layanan / promo fee",
    "meaning": "Potongan untuk program promo, gratis ongkir, live, XTRA, dan sejenisnya.",
    "formula": "(Basis fee) × tarif program.",
    "why": "Program bisa menaikkan traffic, tapi menurunkan margin jika tidak dikontrol."
  },
  {
    "group": "Biaya platform",
    "term": "Payment / buyer service fee impact",
    "meaning": "Biaya terkait layanan pembayaran/teknologi yang pada praktiknya bisa memengaruhi saldo seller.",
    "formula": "Biasanya % dari basis fee atau potongan fixed tertentu.",
    "why": "Sering kecil per order, tetapi besar bila volume tinggi."
  },
  {
    "group": "Biaya platform",
    "term": "Order processing fee",
    "meaning": "Biaya tetap per pesanan.",
    "formula": "Tarif tetap × jumlah order.",
    "why": "Sangat terasa pada produk murah/AOV kecil."
  },
  {
    "group": "Biaya platform",
    "term": "Pre-order fee",
    "meaning": "Biaya tambahan untuk produk pre-order.",
    "formula": "(Basis fee) × tarif pre-order.",
    "why": "Harus dimasukkan agar produk PO tidak terlihat palsu lebih untung."
  },
  {
    "group": "Biaya platform",
    "term": "Take rate",
    "meaning": "Persentase potongan marketplace terhadap revenue basis.",
    "formula": "Total fee marketplace ÷ seller revenue basis.",
    "why": "Ringkasan cepat apakah potongan platform sudah terlalu berat."
  },
  {
    "group": "Biaya platform",
    "term": "Refund / return deduction",
    "meaning": "Potongan karena retur/pengembalian/refund.",
    "formula": "Nominal retur yang mengurangi settlement atau profit.",
    "why": "Seller sering profit tipis jadi retur kecil pun sangat berpengaruh."
  },
  {
    "group": "Biaya langsung",
    "term": "HPP / COGS",
    "meaning": "Harga pokok penjualan barang.",
    "formula": "Biaya modal per unit × qty.",
    "why": "Komponen terbesar untuk hitung gross profit riil."
  },
  {
    "group": "Biaya langsung",
    "term": "Packing cost",
    "meaning": "Biaya kemasan per order.",
    "formula": "Biaya bubble wrap, dus, polymailer, dll.",
    "why": "Sering terlupa padahal langsung menggerus margin."
  },
  {
    "group": "Biaya langsung",
    "term": "Pick-pack / warehouse",
    "meaning": "Biaya operasional pemrosesan pesanan.",
    "formula": "Biaya per order untuk picking, packing, gudang.",
    "why": "Penting untuk seller dengan volume besar atau outsource gudang."
  },
  {
    "group": "Biaya langsung",
    "term": "Shipping subsidy seller",
    "meaning": "Bagian ongkir yang ditanggung seller.",
    "formula": "Nominal per order atau per unit.",
    "why": "Kalau tak dihitung, banyak produk terlihat untung padahal rugi."
  },
  {
    "group": "Profit",
    "term": "Gross profit",
    "meaning": "Laba setelah biaya barang dan biaya langsung utama.",
    "formula": "Revenue - HPP - biaya langsung.",
    "why": "Mengukur kesehatan dasar produk sebelum marketing."
  },
  {
    "group": "Profit",
    "term": "Contribution before ads",
    "meaning": "Sisa margin yang tersedia untuk menutup iklan.",
    "formula": "Settlement - biaya langsung - non-ad marketing.",
    "why": "Ini inti untuk menentukan max CPC, max CPA, dan break-even ROAS."
  },
  {
    "group": "Profit",
    "term": "Net profit",
    "meaning": "Laba bersih setelah semua fee platform, biaya langsung, dan marketing.",
    "formula": "Revenue - semua biaya.",
    "why": "Target utama; bukan GMV, bukan omzet."
  },
  {
    "group": "Profit",
    "term": "Net margin",
    "meaning": "Persentase laba bersih terhadap revenue basis.",
    "formula": "Net profit ÷ seller revenue basis.",
    "why": "Memudahkan banding lintas produk/platform."
  },
  {
    "group": "Marketing",
    "term": "Impressions",
    "meaning": "Jumlah tayangan iklan.",
    "formula": "Berapa kali iklan tampil.",
    "why": "Awal funnel; besar tapi tanpa klik/conversion belum berarti."
  },
  {
    "group": "Marketing",
    "term": "Clicks",
    "meaning": "Jumlah klik iklan.",
    "formula": "Klik ke PDP/live/destination.",
    "why": "Menjadi basis CPC dan CVR."
  },
  {
    "group": "Marketing",
    "term": "CTR",
    "meaning": "Click-through rate; rasio klik terhadap tayangan.",
    "formula": "Clicks ÷ impressions.",
    "why": "Mengukur daya tarik iklan/thumbnail/offer."
  },
  {
    "group": "Marketing",
    "term": "CPC",
    "meaning": "Cost per click; biaya per klik.",
    "formula": "Ad spend ÷ clicks.",
    "why": "Semakin tinggi CPC, semakin mahal traffic Anda."
  },
  {
    "group": "Marketing",
    "term": "CPM",
    "meaning": "Cost per mille; biaya per 1.000 tayangan.",
    "formula": "(Ad spend ÷ impressions) × 1.000.",
    "why": "Membantu membaca biaya reach dan kompetisi auction."
  },
  {
    "group": "Marketing",
    "term": "PDP views",
    "meaning": "Kunjungan ke halaman detail produk.",
    "formula": "Jumlah view PDP yang diatribusikan.",
    "why": "Membantu bedakan masalah iklan vs masalah halaman produk."
  },
  {
    "group": "Marketing",
    "term": "ATC / add to cart",
    "meaning": "Jumlah tambah ke keranjang.",
    "formula": "Event add-to-cart.",
    "why": "Menunjukkan ketertarikan setelah melihat PDP."
  },
  {
    "group": "Marketing",
    "term": "ATC rate",
    "meaning": "Rasio add-to-cart.",
    "formula": "ATC ÷ PDP views.",
    "why": "Berguna mengukur kekuatan listing, harga, dan trust."
  },
  {
    "group": "Marketing",
    "term": "Checkout initiated",
    "meaning": "Jumlah mulai checkout.",
    "formula": "Event checkout initiated.",
    "why": "Step tengah funnel sebelum pembelian."
  },
  {
    "group": "Marketing",
    "term": "Checkout rate",
    "meaning": "Rasio checkout dari ATC.",
    "formula": "Checkout initiated ÷ ATC.",
    "why": "Membantu mendeteksi friksi saat checkout."
  },
  {
    "group": "Marketing",
    "term": "Purchases",
    "meaning": "Pembelian yang diatribusikan ke iklan.",
    "formula": "Event purchase.",
    "why": "Basis CPA, CVR, dan ROAS."
  },
  {
    "group": "Marketing",
    "term": "CVR",
    "meaning": "Conversion rate; rasio pembelian.",
    "formula": "Purchases ÷ clicks atau purchases ÷ PDP views.",
    "why": "Jika rendah, biasanya problem di listing, harga, rating, atau trust."
  },
  {
    "group": "Marketing",
    "term": "CPA / CPO",
    "meaning": "Biaya per akuisisi/order.",
    "formula": "Ad spend ÷ purchases.",
    "why": "Harus di bawah contribution per order agar iklan aman."
  },
  {
    "group": "Marketing",
    "term": "ROAS",
    "meaning": "Return on ad spend.",
    "formula": "Revenue atau gross revenue ÷ ad spend.",
    "why": "Ukuran utama efisiensi iklan dari sisi revenue."
  },
  {
    "group": "Marketing",
    "term": "ACOS",
    "meaning": "Advertising cost of sales.",
    "formula": "Ad spend ÷ revenue.",
    "why": "Kebalikan ROAS; makin rendah umumnya makin baik."
  },
  {
    "group": "Marketing",
    "term": "MER",
    "meaning": "Marketing efficiency ratio.",
    "formula": "Total revenue ÷ total marketing spend.",
    "why": "Lebih luas dari ROAS karena melihat semua marketing spend."
  },
  {
    "group": "Marketing",
    "term": "Break-even ACOS",
    "meaning": "Batas maksimum ACOS sebelum profit nol.",
    "formula": "Contribution before ads ÷ revenue.",
    "why": "Kalau ACOS aktual di atas angka ini, kampanye rugi."
  },
  {
    "group": "Marketing",
    "term": "Break-even ROAS",
    "meaning": "ROAS minimum agar impas.",
    "formula": "Revenue ÷ contribution before ads = 1 ÷ break-even ACOS.",
    "why": "Target aman saat scale budget."
  },
  {
    "group": "Marketing",
    "term": "Max CPA",
    "meaning": "Biaya order maksimum agar masih impas.",
    "formula": "Contribution before ads ÷ purchases.",
    "why": "Membantu set target bid/goal."
  },
  {
    "group": "Marketing",
    "term": "Max CPC",
    "meaning": "Biaya klik maksimum agar masih impas.",
    "formula": "Contribution before ads ÷ clicks.",
    "why": "Sangat praktis untuk kontrol bidding."
  },
  {
    "group": "Marketing",
    "term": "Affiliate commission",
    "meaning": "Komisi untuk creator/afiliasi.",
    "formula": "Revenue basis × komisi affiliate.",
    "why": "Harus dipisah dari iklan supaya evaluasi channel lebih jernih."
  },
  {
    "group": "Marketing",
    "term": "Live host / creator fee",
    "meaning": "Biaya host live, talent, atau konten creator.",
    "formula": "Nominal per sesi/order/periode.",
    "why": "Sering tersembunyi tapi penting untuk profit live selling."
  }
] as const;

export const CHART_OF_ACCOUNTS = [
  {
    "code": "1-100",
    "name": "Kas / Bank",
    "group": "Aset",
    "function": "Dana tunai dan dana hasil pencairan marketplace."
  },
  {
    "code": "1-110",
    "name": "Piutang Payout Marketplace",
    "group": "Aset",
    "function": "Dana yang masih tertahan di marketplace sebelum cair."
  },
  {
    "code": "1-120",
    "name": "Persediaan",
    "group": "Aset",
    "function": "Nilai stok barang."
  },
  {
    "code": "4-100",
    "name": "Penjualan Marketplace",
    "group": "Pendapatan",
    "function": "Revenue basis setelah diskon seller; cocok sebagai akun utama penjualan."
  },
  {
    "code": "4-110",
    "name": "Diskon Ditanggung Seller",
    "group": "Contra Revenue",
    "function": "Memisahkan potongan yang memang dibiayai seller."
  },
  {
    "code": "4-120",
    "name": "Refund / Retur Penjualan",
    "group": "Contra Revenue",
    "function": "Mengurangi pendapatan karena retur/refund."
  },
  {
    "code": "5-100",
    "name": "HPP / COGS",
    "group": "Beban Pokok",
    "function": "Harga pokok barang terjual."
  },
  {
    "code": "5-110",
    "name": "Biaya Packing",
    "group": "Beban Pokok",
    "function": "Bubble wrap, dus, polymailer, label."
  },
  {
    "code": "5-120",
    "name": "Biaya Gudang / Pick-Pack",
    "group": "Beban Operasional",
    "function": "Biaya proses order dan gudang."
  },
  {
    "code": "5-130",
    "name": "Ongkir Ditanggung Seller",
    "group": "Beban Operasional",
    "function": "Subsidi ongkir / selisih ongkir yang ditanggung seller."
  },
  {
    "code": "6-100",
    "name": "Biaya Admin / Platform Commission",
    "group": "Beban Marketplace",
    "function": "Fee inti dari Shopee atau TikTok Shop."
  },
  {
    "code": "6-110",
    "name": "Biaya Layanan Program",
    "group": "Beban Marketplace",
    "function": "Gratis ongkir, promo, live, XTRA, dll."
  },
  {
    "code": "6-120",
    "name": "Payment / Buyer Service Fee",
    "group": "Beban Marketplace",
    "function": "Biaya pembayaran/layanan teknologi yang memotong saldo seller."
  },
  {
    "code": "6-130",
    "name": "Order Processing Fee",
    "group": "Beban Marketplace",
    "function": "Biaya tetap per order."
  },
  {
    "code": "6-140",
    "name": "Pre-order Fee",
    "group": "Beban Marketplace",
    "function": "Biaya tambahan produk pre-order."
  },
  {
    "code": "6-150",
    "name": "Affiliate Commission",
    "group": "Beban Marketing",
    "function": "Komisi creator/affiliate."
  },
  {
    "code": "6-160",
    "name": "Ad Spend",
    "group": "Beban Marketing",
    "function": "Biaya iklan GMV Max, search ads, live ads, dll."
  },
  {
    "code": "6-170",
    "name": "Creator / Live Host Fee",
    "group": "Beban Marketing",
    "function": "Honor talent/live host/konten."
  },
  {
    "code": "6-180",
    "name": "Other Marketing Cost",
    "group": "Beban Marketing",
    "function": "Voucher tambahan, agency, editing, bonus, dll."
  }
] as const;

export const JOURNAL_EXAMPLE = [
  {
    "date": "2026-03-30",
    "account": "Piutang Payout Marketplace",
    "ref": "",
    "debit": 98000,
    "credit": "",
    "description": "Akui hak tagih atas penjualan marketplace setelah potongan platform.",
    "stage": "Saat pesanan selesai"
  },
  {
    "date": "2026-03-30",
    "account": "Biaya Admin / Platform Commission",
    "ref": "",
    "debit": 8000,
    "credit": "",
    "description": "Catat fee inti marketplace.",
    "stage": "Saat pesanan selesai"
  },
  {
    "date": "2026-03-30",
    "account": "Biaya Layanan Program",
    "ref": "",
    "debit": 3000,
    "credit": "",
    "description": "Catat biaya promo/gratis ongkir/lainnya.",
    "stage": "Saat pesanan selesai"
  },
  {
    "date": "2026-03-30",
    "account": "Penjualan Marketplace",
    "ref": "",
    "debit": "",
    "credit": 109000,
    "description": "Catat penjualan basis seller revenue.",
    "stage": "Saat pesanan selesai"
  },
  {
    "date": "2026-03-30",
    "account": "HPP / COGS",
    "ref": "",
    "debit": 55000,
    "credit": "",
    "description": "Catat harga pokok barang terjual.",
    "stage": "Saat pesanan selesai"
  },
  {
    "date": "2026-03-30",
    "account": "Persediaan",
    "ref": "",
    "debit": "",
    "credit": 55000,
    "description": "Kurangi nilai stok.",
    "stage": "Saat pesanan selesai"
  },
  {
    "date": "2026-04-02",
    "account": "Kas / Bank",
    "ref": "",
    "debit": 98000,
    "credit": "",
    "description": "Dana cair ke rekening/balance.",
    "stage": "Saat payout cair"
  },
  {
    "date": "2026-04-02",
    "account": "Piutang Payout Marketplace",
    "ref": "",
    "debit": "",
    "credit": 98000,
    "description": "Tutup piutang payout.",
    "stage": "Saat payout cair"
  },
  {
    "date": "2026-04-02",
    "account": "Ad Spend",
    "ref": "",
    "debit": 15000,
    "credit": "",
    "description": "Iklan dibayar dari saldo/kartu.",
    "stage": "Saat biaya iklan dicatat"
  },
  {
    "date": "2026-04-02",
    "account": "Kas / Bank",
    "ref": "",
    "debit": "",
    "credit": 15000,
    "description": "Keluar kas untuk iklan.",
    "stage": "Saat biaya iklan dicatat"
  }
] as const;

export const PUBLIC_SOURCES = [
  {
    "no": 1,
    "platform": "TikTok Shop Ads",
    "topic": "Gross revenue, ROAS, GMV",
    "url": "https://ads.tiktok.com/help/article/about-gross-revenue-for-tiktok-shop-ads?lang=id",
    "note": "Definisi resmi gross revenue, GMV, dan ROAS Shop Ads."
  },
  {
    "no": 2,
    "platform": "TikTok Ads",
    "topic": "Glossary CPC/CPM/conversion",
    "url": "https://ads.tiktok.com/help/article/tiktok-ads-manager-glossary-terms?lang=en",
    "note": "Definisi dasar istilah iklan."
  },
  {
    "no": 3,
    "platform": "TikTok Ads",
    "topic": "Shop Ads metrics (Spark Ads/VSA)",
    "url": "https://ads.tiktok.com/help/article/key-reporting-metrics-spark-ads-video-shopping-ads?lang=en",
    "note": "Definisi clicks, purchases, CPC, CTR, ROAS (Shop)."
  },
  {
    "no": 4,
    "platform": "TikTok Ads",
    "topic": "LIVE Shopping Ads metrics",
    "url": "https://ads.tiktok.com/help/article/key-reporting-metrics-for-live-shopping-ads?lang=en",
    "note": "Definisi product clicks, checkout, purchases, ROAS LIVE."
  },
  {
    "no": 5,
    "platform": "TikTok Ads",
    "topic": "GMV Max",
    "url": "https://ads.tiktok.com/help/article/about-product-gmv-max?lang=id",
    "note": "Menjelaskan GMV Max sebagai solusi otomatis untuk TikTok Shop Ads."
  },
  {
    "no": 6,
    "platform": "TikTok/Tokopedia",
    "topic": "Seller Center resmi",
    "url": "https://newsroom.tiktok.com/tokopedia-dan-tiktok-shop-seller-center-resmi-diluncurkan?lang=id-ID",
    "note": "Peluncuran seller center terintegrasi di Indonesia."
  },
  {
    "no": 7,
    "platform": "TikTok/Tokopedia",
    "topic": "Pre-order fee & payout express",
    "url": "https://newsroom.tiktok.com/memahami-tokopedia-tiktok-shop-seller-center-mitos-vs-fakta?from_seo_redirect=1&lang=id-ID",
    "note": "Biaya 3% khusus pre-order TikTok Shop dan payout express 3 hari (bersyarat)."
  },
  {
    "no": 8,
    "platform": "Shopee",
    "topic": "Update biaya admin 1 Sep 2024",
    "url": "https://money.kompas.com/read/2024/07/31/193537726/mulai-1-september-2024-shopee-terapkan-biaya-admin-baru-untuk-seller",
    "note": "Kompas mengutip pembaruan kebijakan biaya admin Shopee."
  },
  {
    "no": 9,
    "platform": "Shopee",
    "topic": "Biaya proses pesanan Rp1.250",
    "url": "https://www.suara.com/tekno/2025/07/02/212808/shopee-umumkan-biaya-proses-pesanan-ke-penjual-rp-1250-per-transaksi-berlaku-20-juli",
    "note": "Suara mengutip pengumuman resmi biaya proses pesanan."
  },
  {
    "no": 10,
    "platform": "Shopee",
    "topic": "Biaya proses pesanan per transaksi",
    "url": "https://katadata.co.id/digital/e-commerce/687dc73f0685d/shopee-resmi-kenakan-biaya-proses-pesanan-rp-1250-ke-pedagang",
    "note": "Menjelaskan Rp1.250 per pesanan, bukan per item."
  },
  {
    "no": 11,
    "platform": "Shopee",
    "topic": "Rumus admin fee & cek transaksi",
    "url": "https://www.idntimes.com/business/economy/biaya-admin-shopee-2025-per-kategori-untuk-penjual-q9t03-00-qftxr-g725qy",
    "note": "Merangkum rumus biaya admin dari Pusat Edukasi Penjual Shopee."
  }
] as const;

export const PLATFORM_META = {
  shopee: {
    label: "Shopee",
    title: "Simulator Shopee",
    subtitle: "Isi input kuning versi web, output hitam dihitung otomatis seperti workbook.",
    noteTitle: "Asumsi & catatan Shopee",
    notes: [
      "Rumus fleksibel karena biaya Shopee berubah menurut kategori produk, status seller, program promo/XTRA, dan tanggal kebijakan. Isi tarif sesuai Seller Center Anda.",
      "Referensi publik yang dipakai meliputi update biaya admin Shopee, rumus fee setelah diskon seller, serta biaya proses pesanan Rp1.250 per transaksi.",
      "Asumsi inti workbook: diskon platform tidak ditanggung seller; seller revenue basis = gross list sales - diskon seller.",
      "Settlement positif tidak otomatis berarti order untung. Profit riil baru terlihat setelah HPP, packing, creator, affiliate, dan ads dimasukkan."
    ]
  },
  tiktok: {
    label: "TikTok Shop",
    title: "Simulator TikTok Shop",
    subtitle: "Mencerminkan logika TikTok Shop / Tokopedia & TikTok Shop dari workbook.",
    noteTitle: "Asumsi & catatan TikTok Shop",
    notes: [
      "Rumus fleksibel karena biaya TikTok Shop / Tokopedia & TikTok Shop berubah menurut kategori, status akun, program, dan integrasi seller center. Isi tarif final dari Seller Center Anda.",
      "Workbook menonjolkan nuansa resmi TikTok: GMV Seller Center berbasis customer payment, sedangkan gross revenue Shop Ads dapat menambahkan platform discount dan mengurangi sales tax.",
      "Official newsroom menyebut biaya pre-order 3% hanya berlaku untuk produk pre-order yang dibeli lewat TikTok Shop, bukan Tokopedia; ada juga payout express 3 hari dengan syarat tertentu.",
      "Settlement positif tidak otomatis berarti order untung. Profit riil baru terlihat setelah HPP, packing, creator, affiliate, dan ads dimasukkan."
    ]
  }
} as const;

export const DEFAULT_SCENARIOS: Record<PlatformKey, ScenarioInput> = {
  shopee: {
    listPricePerUnit: 100000,
    qtySold: 1,
    sellerDiscountTotal: 10000,
    platformDiscountTotal: 5000,
    buyerShippingPaid: 10000,
    salesTaxIncluded: 0,
    refundReturnDeduction: 0,
    otherBalanceDeduction: 0,
    cogsPerUnit: 50000,
    packagingCostPerOrder: 3000,
    pickPackWarehousePerOrder: 2000,
    shippingSubsidySeller: 0,
    otherDirectCostPerOrder: 0,
    adminFeeRate: 0.08,
    servicePromoFeeRate: 0.03,
    paymentFeeRate: 0,
    preOrderFeeRate: 0,
    orderProcessingFee: 1250,
    affiliateCommissionRate: 0,
    adSpendAllocated: 15000,
    liveHostCreatorFeeAllocated: 0,
    otherMarketingCostAllocated: 0,
    impressions: 5000,
    clicks: 150,
    pdpViews: 120,
    addsToCart: 25,
    checkoutsInitiated: 10,
    purchasesAttributed: 3
  },
  tiktok: {
    listPricePerUnit: 100000,
    qtySold: 1,
    sellerDiscountTotal: 10000,
    platformDiscountTotal: 5000,
    buyerShippingPaid: 10000,
    salesTaxIncluded: 0,
    refundReturnDeduction: 0,
    otherBalanceDeduction: 0,
    cogsPerUnit: 50000,
    packagingCostPerOrder: 3000,
    pickPackWarehousePerOrder: 2000,
    shippingSubsidySeller: 0,
    otherDirectCostPerOrder: 0,
    adminFeeRate: 0.06,
    servicePromoFeeRate: 0,
    paymentFeeRate: 0,
    preOrderFeeRate: 0,
    orderProcessingFee: 1250,
    affiliateCommissionRate: 0,
    adSpendAllocated: 15000,
    liveHostCreatorFeeAllocated: 0,
    otherMarketingCostAllocated: 0,
    impressions: 5000,
    clicks: 150,
    pdpViews: 120,
    addsToCart: 25,
    checkoutsInitiated: 10,
    purchasesAttributed: 3
  }
};

export const SCENARIO_FIELD_GROUPS = [
  {
    key: "pricing",
    title: "Harga, diskon, dan payout",
    items: [
      {
        key: "listPricePerUnit",
        label: "Harga asli / list price per unit",
        unit: "Rp/unit",
        kind: "currency",
        hint: "Anchor harga sebelum diskon apa pun."
      },
      {
        key: "qtySold",
        label: "Qty terjual",
        unit: "unit",
        kind: "number",
        hint: "Jumlah unit dalam order / skenario."
      },
      {
        key: "sellerDiscountTotal",
        label: "Diskon seller total",
        unit: "Rp/order",
        kind: "currency",
        hint: "Potongan yang ditanggung penjual."
      },
      {
        key: "platformDiscountTotal",
        label: "Diskon platform total",
        unit: "Rp/order",
        kind: "currency",
        hint: "Diskon yang dibiayai marketplace."
      },
      {
        key: "buyerShippingPaid",
        label: "Buyer shipping paid",
        unit: "Rp/order",
        kind: "currency",
        hint: "Komponen ongkir yang dibayar pembeli."
      },
      {
        key: "salesTaxIncluded",
        label: "Sales tax included in customer payment",
        unit: "Rp/order",
        kind: "currency",
        hint: "Pajak yang ingin dikeluarkan dari GMV style."
      },
      {
        key: "refundReturnDeduction",
        label: "Refund / return deduction",
        unit: "Rp/order",
        kind: "currency",
        hint: "Retur / refund yang mengurangi settlement."
      },
      {
        key: "otherBalanceDeduction",
        label: "Other balance deduction",
        unit: "Rp/order",
        kind: "currency",
        hint: "Potongan saldo di luar refund."
      }
    ]
  },
  {
    key: "operations",
    title: "Biaya langsung & fee marketplace",
    items: [
      {
        key: "cogsPerUnit",
        label: "COGS / HPP per unit",
        unit: "Rp/unit",
        kind: "currency",
        hint: "Biaya modal per unit."
      },
      {
        key: "packagingCostPerOrder",
        label: "Packaging cost per order",
        unit: "Rp/order",
        kind: "currency",
        hint: "Bubble wrap, dus, polymailer, label."
      },
      {
        key: "pickPackWarehousePerOrder",
        label: "Pick-pack / warehouse per order",
        unit: "Rp/order",
        kind: "currency",
        hint: "Biaya proses order / gudang."
      },
      {
        key: "shippingSubsidySeller",
        label: "Shipping subsidy seller",
        unit: "Rp/order",
        kind: "currency",
        hint: "Bagian ongkir yang ditanggung seller."
      },
      {
        key: "otherDirectCostPerOrder",
        label: "Other direct cost per order",
        unit: "Rp/order",
        kind: "currency",
        hint: "Biaya langsung lain di luar HPP + packing."
      },
      {
        key: "adminFeeRate",
        label: "Admin / platform commission fee %",
        unit: "%",
        kind: "percent",
        hint: "Fee inti platform."
      },
      {
        key: "servicePromoFeeRate",
        label: "Service / promo fee %",
        unit: "%",
        kind: "percent",
        hint: "Program promo, gratis ongkir, XTRA, live."
      },
      {
        key: "paymentFeeRate",
        label: "Payment / buyer-service fee %",
        unit: "%",
        kind: "percent",
        hint: "Biaya pembayaran / layanan teknologi."
      },
      {
        key: "preOrderFeeRate",
        label: "Pre-order fee %",
        unit: "%",
        kind: "percent",
        hint: "Fee tambahan untuk produk pre-order."
      },
      {
        key: "orderProcessingFee",
        label: "Order processing fee / order",
        unit: "Rp/order",
        kind: "currency",
        hint: "Biaya tetap per transaksi."
      }
    ]
  },
  {
    key: "marketing",
    title: "Marketing & funnel iklan",
    items: [
      {
        key: "affiliateCommissionRate",
        label: "Affiliate commission %",
        unit: "%",
        kind: "percent",
        hint: "Komisi creator / affiliate berbasis revenue."
      },
      {
        key: "adSpendAllocated",
        label: "Ad spend allocated",
        unit: "Rp/order",
        kind: "currency",
        hint: "Biaya iklan yang diatribusikan ke skenario."
      },
      {
        key: "liveHostCreatorFeeAllocated",
        label: "Live host / creator fee allocated",
        unit: "Rp/order",
        kind: "currency",
        hint: "Honor host, creator, atau talent."
      },
      {
        key: "otherMarketingCostAllocated",
        label: "Other marketing cost allocated",
        unit: "Rp/order",
        kind: "currency",
        hint: "Agency, voucher tambahan, editing, bonus."
      },
      {
        key: "impressions",
        label: "Impressions",
        unit: "tayangan",
        kind: "number",
        hint: "Jumlah tayangan iklan."
      },
      {
        key: "clicks",
        label: "Clicks",
        unit: "klik",
        kind: "number",
        hint: "Jumlah klik iklan."
      },
      {
        key: "pdpViews",
        label: "PDP views",
        unit: "view",
        kind: "number",
        hint: "View halaman produk / PDP."
      },
      {
        key: "addsToCart",
        label: "Adds to cart",
        unit: "ATC",
        kind: "number",
        hint: "Jumlah add-to-cart."
      },
      {
        key: "checkoutsInitiated",
        label: "Checkouts initiated",
        unit: "checkout",
        kind: "number",
        hint: "Mulai checkout."
      },
      {
        key: "purchasesAttributed",
        label: "Purchases attributed",
        unit: "order",
        kind: "number",
        hint: "Order yang diatribusikan ke iklan."
      }
    ]
  }
] as const;

export const FINANCIAL_METRICS = [
  { key: "grossListSales", label: "Gross list sales", hint: "Harga × qty", format: "currency" },
  { key: "sellerRevenueBasis", label: "Seller revenue basis", hint: "Sesudah diskon seller", format: "currency" },
  { key: "customerProductPayment", label: "Customer product payment", hint: "Bayar produk", format: "currency" },
  { key: "customerCheckoutTotal", label: "Customer checkout total", hint: "Produk + shipping", format: "currency" },
  { key: "gmvStyleExclTax", label: "GMV style excl tax", hint: "Checkout - pajak", format: "currency" },
  { key: "adsGrossRevenueProxy", label: "Ads gross revenue proxy", hint: "GMV + diskon platform", format: "currency" },
  { key: "feeBase", label: "Fee base", hint: "Basis fee", format: "currency" },
  { key: "adminCommissionFee", label: "Admin / commission fee", hint: "Fee inti", format: "currency" },
  { key: "servicePromoFee", label: "Service / promo fee", hint: "Fee program", format: "currency" },
  { key: "paymentFee", label: "Payment fee", hint: "Fee payment", format: "currency" },
  { key: "preOrderFee", label: "Pre-order fee", hint: "Fee PO", format: "currency" },
  { key: "totalMarketplaceFees", label: "Total marketplace fees", hint: "Semua fee", format: "currency" },
  { key: "marketplaceSettlement", label: "Marketplace settlement", hint: "Dana cair", format: "currency" },
  { key: "directOperatingCost", label: "Direct operating cost", hint: "HPP + ops", format: "currency" },
  { key: "nonAdMarketingCost", label: "Non-ad marketing cost", hint: "Affiliate + creator", format: "currency" },
  { key: "operatingProfitBeforeAds", label: "Operating profit before ads", hint: "Sisa untuk iklan", format: "currency" },
  { key: "netProfitAfterAds", label: "Net profit after ads", hint: "Laba bersih", format: "currency" },
  { key: "netMargin", label: "Net margin", hint: "Profit %", format: "percent" },
  { key: "takeRate", label: "Take rate", hint: "Fee %", format: "percent" },
  { key: "payoutRate", label: "Payout rate", hint: "Settlement %", format: "percent" },
  { key: "averageOrderValue", label: "Average order value", hint: "Revenue / purchase", format: "currency" }
] as const;

export const KPI_METRICS = [
  { key: "ctr", label: "CTR", hint: "Klik / tayang", format: "percent" },
  { key: "cpc", label: "CPC", hint: "Spend / klik", format: "currency" },
  { key: "cpm", label: "CPM", hint: "Per 1.000 tayang", format: "currency" },
  { key: "pdpRate", label: "PDP rate", hint: "PDP / klik", format: "percent" },
  { key: "atcRate", label: "ATC rate", hint: "ATC / PDP", format: "percent" },
  { key: "checkoutRate", label: "Checkout rate", hint: "Checkout / ATC", format: "percent" },
  { key: "cvrClickToPurchase", label: "CVR click → purchase", hint: "Purchase / klik", format: "percent" },
  { key: "cvrPdpToPurchase", label: "CVR PDP → purchase", hint: "Purchase / PDP", format: "percent" },
  { key: "cpa", label: "CPA / CPO", hint: "Spend / purchase", format: "currency" },
  { key: "roasSellerRevenue", label: "ROAS seller revenue", hint: "Revenue / spend", format: "ratio" },
  { key: "roasAdsGrossRevenue", label: "ROAS ads gross revenue", hint: "Gross rev / spend", format: "ratio" },
  { key: "acos", label: "ACOS", hint: "Spend / revenue", format: "percent" },
  { key: "mer", label: "MER", hint: "Revenue / marketing", format: "ratio" },
  { key: "breakEvenAcos", label: "Break-even ACOS", hint: "Batas ACOS", format: "percent" },
  { key: "breakEvenRoas", label: "Break-even ROAS", hint: "ROAS impas", format: "ratio" },
  { key: "maxCpa", label: "Max CPA", hint: "Batas / order", format: "currency" },
  { key: "maxCpc", label: "Max CPC", hint: "Batas / klik", format: "currency" }
] as const;
