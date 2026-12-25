import { createClient } from '@supabase/supabase-js';

// Önizleme ortamında Supabase değişkenleri yoksa derleme çökmesin diye
// geçici bir adres kullanılır; o durumda kayıtlar yüklenmez, uygulama açılır.
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://ayarlanmadi.supabase.co';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'ayarlanmadi';

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: false,
  },
});
