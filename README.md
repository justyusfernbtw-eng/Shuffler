# 🎚️ Shuffler

Kendi müziklerini yükleyip karıştırabildiğin, kaset temalı, tamamen **sunucusuz ve yerel** çalışan bir müzik karıştırıcı.

## ✨ Özellikler

- **Dosya / klasör yükleme** — mp3, m4a, wav gibi ses dosyalarını tek tek ya da tüm bir klasörü sürükleyip bırak.
- **Gerçek kaset görünümü** — dönen makaralar, eğimli kasetçalar efekti, dokunmatik etkileşim.
- **Akıllı karıştırma modları** — farklı shuffle algoritmaları ile her seferinde taze bir dinleme sırası.
- **Playlist yönetimi** — listeler oluştur, yeniden adlandır, yeniden karıştır, şarkı ekle/çıkar.
- **Tamamen yerel ve çevrimdışı** — tüm şarkıların ve playlistlerin tarayıcının kendi deposunda (IndexedDB) tutulur; hiçbir şey dışarıya yüklenmez.

## 📡 ShufflerShare — Cihazlar Arası Paylaşım

Bir playlist'i, dosya yüklemeden, doğrudan arkadaşının cihazına aktarabilirsin:

1. Paylaşmak istediğin playlistte **paylaş** butonuna bas → bir QR kod ve kısa bir kod belirir.
2. Arkadaşın, boş ekrandaki **"ShuffleShare ile şarkı al"** butonuna basıp kodu girer.
3. İki tarafta da senkron, kasetlerin birleştiği şık bir animasyon oynar.
4. Transfer bitince pencereler otomatik ve yumuşakça kapanır — arkadaşının cihazında playlist artık kendi yüklediği bir liste gibi, sıfır manuel dosya işlemiyle hazırdır.

Bağlantı, ücretsiz genel bir sinyalleşme sunucusu üzerinden cihazdan cihaza (P2P) kurulur — **hiçbir özel backend veya veritabanı gerekmez.**

## 🚀 Kurulum

Tek dosya, hiçbir bağımlılık yok:

- `index.html`'i doğrudan tarayıcında aç, **ya da**
- Bu repoyu Vercel / Netlify / GitHub Pages gibi herhangi bir statik barındırmaya yükle — ekstra ayar gerekmez.

Aynı kod tabanı; claude.ai'de Artifact olarak açıldığında kendi altyapısını, başka her yerde ise ücretsiz P2P sinyalleşmeyi otomatik kullanır.

## 🔒 Gizlilik

Şarkıların, playlistlerin ve tüm verilerin yalnızca kendi cihazında saklanır. Hiçbir şey bir sunucuya yüklenmez.
