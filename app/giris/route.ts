import { NextResponse, type NextRequest } from 'next/server';
import {
  OTURUM_CEREZI, OTURUM_SURESI_SN, esitMi, oturumAnahtari, siteSifresi,
} from '@/lib/oturum';

export const dynamic = 'force-dynamic';

// Giriş sayfası düz HTML'dir: uygulamanın hiçbir parçasını yüklemez.
function sayfa(mesaj = '', kurulmadi = false, durum = 200) {
  const govde = kurulmadi
    ? `<p class="uyari">Giriş henüz ayarlanmadı. Vercel'de SITE_PASSWORD eklenince açılır.</p>`
    : `<form method="post" action="/giris">
        <label for="sifre">Şifre</label>
        <input id="sifre" name="sifre" type="password" autocomplete="current-password" required autofocus>
        ${mesaj ? `<p class="hata">${mesaj}</p>` : ''}
        <button type="submit">Giriş yap</button>
      </form>`;

  const html = `<!DOCTYPE html>
<html lang="tr"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>KM Takip · Giriş</title>
<style>
  *{box-sizing:border-box}
  body{margin:0;min-height:100vh;display:grid;place-items:center;background:#f1f5f9;font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;color:#1e293b;padding:20px}
  .kart{width:100%;max-width:340px;background:#fff;border:1px solid #e4e9f0;border-radius:20px;padding:26px;box-shadow:0 8px 22px #1528470d}
  .logo{width:44px;height:44px;border-radius:13px;background:#1e3150;color:#fff;display:grid;place-items:center;font-size:22px;margin-bottom:14px}
  h1{font-size:18px;margin:0 0 4px;font-weight:850}
  .alt{font-size:12px;color:#64748b;margin:0 0 20px}
  label{display:block;font-size:11px;font-weight:750;color:#475569;margin-bottom:6px}
  input{width:100%;padding:12px;border:1px solid #dfe4ec;border-radius:11px;font-size:15px}
  button{width:100%;margin-top:14px;min-height:47px;border:0;border-radius:12px;background:#285ed0;color:#fff;font-size:14px;font-weight:850}
  .hata{color:#b42318;font-size:12px;margin:10px 0 0}
  .uyari{color:#8a5a00;background:#fff7e6;border:1px solid #f5dfae;border-radius:11px;padding:12px;font-size:12px}
</style></head>
<body><main class="kart">
  <div class="logo">🚗</div>
  <h1>KM Kontrol</h1>
  <p class="alt">Ortak şirket aracı takibi</p>
  ${govde}
</main></body></html>`;

  return new NextResponse(html, {
    status: durum,
    headers: {
      'content-type': 'text/html; charset=utf-8',
      'cache-control': 'no-store',
      'x-robots-tag': 'noindex, nofollow',
    },
  });
}

export async function GET() {
  return sayfa('', !siteSifresi());
}

export async function POST(req: NextRequest) {
  const sifre = siteSifresi();
  if (!sifre) return sayfa('', true, 503);

  const form = await req.formData();
  const girilen = String(form.get('sifre') ?? '');

  if (!esitMi(await oturumAnahtari(girilen), await oturumAnahtari(sifre))) {
    await new Promise(r => setTimeout(r, 800)); // art arda tahmini yavaşlat
    return sayfa('Şifre hatalı.', false, 401);
  }

  const yanit = NextResponse.redirect(new URL('/', req.url), 303);
  yanit.cookies.set(OTURUM_CEREZI, await oturumAnahtari(sifre), {
    httpOnly: true,
    secure: true,
    sameSite: 'lax',
    path: '/',
    maxAge: OTURUM_SURESI_SN,
  });
  return yanit;
}
