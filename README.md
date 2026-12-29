<div align="center">

# KM Takip

**Mileage and fuel tracker for a shared company car** · Ortak şirket aracı için kilometre ve yakıt takibi

[Live / Canlı](https://km-takip.vercel.app) · [English](#english) · [Türkçe](#türkçe)

</div>

---

## English

### About
KM Takip records the trips and fuel purchases of a company car shared by several people, separates company use from personal use and keeps a running balance per user in kilometres and litres.

### Features
- **Trip log:** start km, end km and number of working days for each drive.
- **Company allowance:** 55 km per working day is counted as company use; the rest is personal use.
- **Fuel conversion:** personal km is converted to litres at 8.2 L / 100 km. Every litre of fuel a user buys reduces their personal balance.
- **Handover and fuel approval:** a new record waits until the other user confirms it.
- **Odometer card:** the latest recorded kilometre and who recorded it.
- **Balances and history:** remaining km / litre balance per user, and a filterable history of drives and fuel purchases.
- **PIN per user:** each user picks themselves with a PIN (default `0000`, can be changed in the app).

### Tech stack
Next.js 14 (App Router), React 18, TypeScript, Tailwind CSS, Supabase (`@supabase/supabase-js`, table `drives`), lucide-react icons.

### Getting started
```bash
npm install
# .env.local
# NEXT_PUBLIC_SUPABASE_URL=...
# NEXT_PUBLIC_SUPABASE_ANON_KEY=...
npm run dev      # http://localhost:3000
npm run build
```

### Notes
- PINs are stored in the browser's `localStorage`. They are a convenience lock between users, not real access control; protect the site itself before sharing the link publicly.
- The allowance (55 km/day) and consumption (8.2 L/100 km) are constants at the top of `app/page.tsx`.

---

## Türkçe

### Hakkında
KM Takip, birden fazla kişinin kullandığı şirket aracının sürüşlerini ve yakıt alımlarını kaydeder, şirket kullanımını kişisel kullanımdan ayırır ve her kullanıcı için km ve litre bakiyesi tutar.

### Özellikler
- **Sürüş kaydı:** her sürüş için başlangıç km, bitiş km ve iş günü sayısı.
- **Şirket hakkı:** iş günü başına 55 km şirket kullanımı sayılır; kalanı kişisel kullanımdır.
- **Yakıt karşılığı:** kişisel km, 8,2 L / 100 km kuralıyla litreye çevrilir. Kullanıcının cebinden aldığı her litre yakıt kişisel borcundan düşülür.
- **Devir teslim ve yakıt onayı:** yeni kayıt diğer kullanıcı onaylayana kadar bekler.
- **Araç göstergesi:** en son kaydedilen kilometre ve kaydı yapan kişi.
- **Bakiyeler ve geçmiş:** kullanıcı başına kalan km / litre bakiyesi; sürüş ve yakıt kayıtları filtrelenebilir listede.
- **Kullanıcı başına PIN:** her kullanıcı kendini PIN ile seçer (varsayılan `0000`, uygulamadan değiştirilir).

### Teknoloji
Next.js 14 (App Router), React 18, TypeScript, Tailwind CSS, Supabase (`@supabase/supabase-js`, `drives` tablosu), lucide-react ikonları.

### Kurulum
```bash
npm install
# .env.local
# NEXT_PUBLIC_SUPABASE_URL=...
# NEXT_PUBLIC_SUPABASE_ANON_KEY=...
npm run dev      # http://localhost:3000
npm run build
```

### Notlar
- PIN'ler tarayıcının `localStorage`'ında tutulur. Kullanıcılar arası basit bir kilittir, gerçek erişim kontrolü değildir; linki herkese açmadan önce sitenin kendisini koruyun.
- Günlük hak (55 km) ve tüketim (8,2 L/100 km) değerleri `app/page.tsx` dosyasının başında sabit olarak durur.
