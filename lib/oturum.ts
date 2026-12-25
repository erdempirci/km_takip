// Site geneli giriş: şifre Vercel'de SITE_PASSWORD ortam değişkeninde durur,
// tarayıcıya hiç gönderilmez. Oturum çerezi şifreden türetilmiş bir özettir;
// şifre değişince bütün oturumlar kendiliğinden düşer.

export const OTURUM_CEREZI = 'km_oturum';
export const OTURUM_SURESI_SN = 60 * 60 * 24 * 30; // 30 gün

export function siteSifresi(): string {
  return process.env.SITE_PASSWORD || '';
}

export async function oturumAnahtari(sifre: string): Promise<string> {
  const veri = new TextEncoder().encode(`km-takip|oturum|${sifre}`);
  const ozet = await crypto.subtle.digest('SHA-256', veri);
  return Array.from(new Uint8Array(ozet))
    .map(b => b.toString(16).padStart(2, '0'))
    .join('');
}

// Sabit süreli karşılaştırma, tahmin denemelerinde zaman farkı vermesin diye.
export function esitMi(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let fark = 0;
  for (let i = 0; i < a.length; i++) fark |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return fark === 0;
}
