# Yağız İletişim — başlangıç projesi

Bu paket müşteri tarafı PWA arayüzünü, yönetim panelinin temelini ve Supabase bağlantısını içerir.

## İçerik
- Müşteri ana sayfası, servis talebi, servis takibi, ürün kataloğu, hesap ekranı
- Yönetici ekranı: servisleri görüntüleme/durum güncelleme ve ürün ekleme
- Supabase Auth bağlantısı
- PWA manifest ve service worker
- Kullanıcının gönderdiği orijinal Yağız İletişim logosu (`assets/yagiz-iletisim-logo.jpeg`)
- Supabase tablo/RLS kurulum SQL'i

## İlk kurulum
1. `supabase_setup.sql` dosyasını Supabase SQL Editor'de açıp çalıştırın. Var olan `user_roles` ve `service_requests` tablolarını silmez.
2. `index.html` dosyasını yayınlayacağınız statik hosting alanına yükleyin (ör. GitHub Pages veya Vercel).
3. Uygulamayı açıp **İlk Kurulum / Bağlantı ayarları** bölümüne girin.
4. Supabase Project URL ve yalnızca Publishable (veya eski anon public) key girin.
5. Supabase Authentication ayarlarında e-posta doğrulama ve Site URL ayarlarını yayın adresinize göre düzenleyin.
6. Yönetici olmak için ilk kullanıcı hesabıyla kayıt olun. Supabase SQL Editor'de şu komutu, kendi kullanıcı UID'niz ile çalıştırın:
   `insert into public.user_roles (user_id, role) values ('KULLANICI-UUID', 'admin') on conflict (user_id) do update set role='admin';`

## Önemli güvenlik notları
- `service_role` / Secret key asla tarayıcıya veya bu projeye konulmaz.
- Yönetici yetkisi sadece `user_roles` tablosundaki admin rolüyle verilir.
- RLS politikaları müşteri servis kayıtlarını yalnızca kendi hesabına sınırlar.
- Yayına almadan önce RLS ve Auth akışını test edin.
- Bu sürüm başlangıç MVP'sidir. Sipariş, stok hareketleri, kupon kullanımı, puan kazanım/harcama ve push bildirimleri henüz tam iş akışına bağlanmamıştır.
- Orijinal logo, gönderildiği hali korunarak üst menüye eklenmiştir.
