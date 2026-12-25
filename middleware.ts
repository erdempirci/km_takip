import { NextResponse, type NextRequest } from 'next/server';
import { OTURUM_CEREZI, esitMi, oturumAnahtari, siteSifresi } from '@/lib/oturum';

// Giriş yapılmadan sayfa, JavaScript dosyaları ve veritabanı bilgisi gönderilmez.
export async function middleware(req: NextRequest) {
  const sifre = siteSifresi();
  const cerez = req.cookies.get(OTURUM_CEREZI)?.value || '';

  if (sifre && cerez && esitMi(cerez, await oturumAnahtari(sifre))) {
    return NextResponse.next();
  }

  const url = req.nextUrl.clone();
  url.pathname = '/giris';
  url.search = '';
  return NextResponse.redirect(url);
}

export const config = {
  // /giris dışındaki her şey korunur, _next/static dosyaları dahil.
  matcher: ['/((?!giris$|giris/).*)'],
};
