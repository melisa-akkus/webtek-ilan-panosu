# Staj ve İş İlanı Panosu

ISE-201 Web Teknolojileri, 2026-2027 Güz dönem ödevi.

- **Hazırlayan:** Melisa Akkuş
- **Site:** https://melisa-akkus.github.io/webtek-ilan-panosu/

## Adımlar

- **Adım 0, depo ve yayın:** `webtek-ilan-panosu` adında herkese açık bir depo açtım, içine başlıktan oluşan bir `index.html` koydum ve GitHub Pages'i `main` dalı / kök dizinden açtım.
- **Adım 1, anlamsal iskelet:** Sayfayı `header`, `nav`, `main`, iki `section` ve `footer` ile kurdum. İlanlar bölümüne `#durum` ve `#ilanlar` öğelerini koydum.
- **Adım 2, başvuru formu:** `#basvuru` formunu `required`, `type="email"`, `type="url"` ve telefon için `pattern="05[0-9]{9}"` ile doğruladım. `form.js` gönderimi `preventDefault()` ile durdurup "Başvurunuz alındı." yazıyor ve formu temizliyor.
- **Adım 3, tema:** `stil.css` içinde `--ton` değişkenini kendi tonumla tanımladım; `--ana` rengi `hsl(var(--ton) 60% 35%)` ile bu tondan üretiliyor ve başlık, bağlantı, düğmelerde kullanılıyor.
- **Adım 4, duyarlı ızgara:** `#ilanlar` listesini mobile-first Grid yaptım: telefonda tek sütun, `@media (min-width: 700px)` ile iki, `@media (min-width: 1000px)` ile üç sütun.
- **Adım 5, veriden kartlar:** `app.js`'teki iki boşluğu doldurdum: yanıt `ok` değilse durum koduyla hata fırlatılıyor, gövde `await yanit.json()` ile okunuyor. `ilanlar.json`'a 9 ve 10 numaralı iki hayali ilan ekledim.
- **Adım 6, süzgeç ve arama:** `#alan` seçimi ve `#arama` kutusu `filter` zinciriyle birlikte çalışıyor; büyük/küçük harf farkı gözetilmiyor, sonuç yoksa durum `bos` oluyor.
- **Adım 7, başvuracaklarım:** Her kartta `.basvur` düğmesi var. Liste `localStorage`'da `basvuracaklarim` anahtarıyla id dizisi olarak saklanıyor, `#liste-sayisi` sayıyı gösteriyor. Tıklamalar `#ilanlar` üzerinde tek dinleyiciyle (olay delegasyonu) yakalanıyor.
- **Adım 8, modüller:** Veriyi getiren kodu `veri.js`'e taşıyıp `ilanlariGetir` olarak `export` ettim; `app.js` onu `import` ediyor ve sayfaya `type="module"` ile bağlı.

## Yapay zekâ kullanımı

Ödevi yaparken Claude'dan yardım aldım. Adımları anlamak, kodların ne işe yaradığını öğrenmek, hazır kod parçaları almak ve takıldığım yerlerdeki hataları çözmek için kullandım.. ilanlar.json'daki 9 ve 10 numaralı ilanları da Claude hazırladı. Kodları adım adım kendim ekledim, her adımı Live Server ve DevTools ile deneyip kontrol ettim.
