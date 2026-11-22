# Shuffler — kendi barındırmanla çalışan sürüm

Bu klasördeki `index.html` tek başına, hiçbir sunucuya (Vercel, KV, vs.)
ihtiyaç duymadan çalışır. Yükleme, karıştırma, çalma zaten tamamen istemci
tarafında (IndexedDB) yapılıyordu; ShufflerShare (cihazlar arası paylaşım)
artık ücretsiz, genel bir aracı sunucu (PeerJS bulut sunucusu) üzerinden
tarayıcıdan tarayıcıya bağlanıyor — kendi `api/` fonksiyonun ya da Vercel KV
kurulumun gerekmiyor.

## Nasıl kullanılır

- **En basiti:** `index.html` dosyasını doğrudan çift tıklayıp tarayıcıda aç.
  İki farklı cihazda (veya aynı cihazda iki sekmede) açarsan ShufflerShare da
  çalışır.
- **İstersen** bu klasörü Vercel, Netlify, GitHub Pages gibi herhangi bir
  statik barındırmaya da yükleyebilirsin — hiçbir ek ayar gerekmez (framework
  "Other"/"Static" seçmen yeterli, ortam değişkeni ya da veritabanı yok).

## Notlar

- ShufflerShare, aynı Wi-Fi'de en güvenilir şekilde çalışır (sadece STUN
  kullanılıyor, TURN sunucusu yok). Çok kısıtlayıcı NAT'lı farklı ağlarda
  bağlantı kurulamayabilir.
- Paylaşım kodu, o anki oturum için PeerJS'in genel sunucusunda geçici bir
  kimlik olarak kullanılır; pencereyi kapattığında otomatik temizlenir.
- Aynı `index.html` claude.ai'de Artifact olarak açıldığında otomatik olarak
  claude.ai'nin kendi "room" özelliğini kullanır; başka hiçbir yerde
  (kendi bilgisayarında, kendi sitende) açıldığında otomatik olarak PeerJS
  üzerinden bağlanır. Tek kod tabanı, her ortamda çalışır.
