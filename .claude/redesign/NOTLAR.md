# Ana sayfa yeniden tasarımı: uygulama notları (2027-01-01)

- Onaylı tasarım: `.claude/redesign/tasarim.html` (tarayıcıda açılır, kaydırılır). Canvas: https://claude.ai/artifact/UCHjCyVkULNwFmc2QMKfvS , sayfa "Tüm sayfa" (masaüstü + telefon).
- Görseller ve videolar: `.claude/redesign/assets/`. Üretim betikleri: `uretim/` (yalnız kesim/ölçü referansı; yollar eski scratchpad'e bakar).
- Dal: çalışma yalnız `V2`. `V1` = dokunulmamış mevcut site. Her git komutu için önce kullanıcıdan onay (AGENTS.md).
- Yalnız ana sayfa değişir. Proje listesi/detay sayfaları şimdilik eski tarzda kalır (kullanıcıya söylendi).

## Bölümler ve ilgili dosyalar
| Bölüm | Bileşen | Özet |
|---|---|---|
| Navbar | `src/components/Navbar` | KORUNACAK. Sadece siyah hero üstünde açık renk hali eklenir (`assets/logo_k.webp`, açık linkler); siyah kare altından çekilince mevcut kapsüle döner. Diğer sayfalarda değişmez. |
| Giriş | `src/components/WelcomeSection` | Siyah hero: h1 "Fikrinizden çalışan ürüne."; Jourlay videosu + Fit&Lit + Actio. Sticky sahne, yaklaşık 1400px fazladan kaydırma: hero 3x3 duvarın ortasına küçülür (ölçek .42, telefonda .54), yazı bulanıklaşıp kaybolur, çevrede 8 kare. Zemin beyaz. |
| Hakkımda | `src/components/WhoAmISection` | Büyük yazı kaydırdıkça KELİME KELİME koyulaşır (opacity .16 -> 1), telefonda da. Küçük yuvarlak portre + ad + unvan. 3 madde. FlowPattern ve leke biçimli portre kalkar. |
| Süreç | `src/components/ProcessSection` | 3 sekmeli tek sahne, kendiliğinden 7 sn'de bir geçer, tıklanır; geçişler hızlı (.28-.55 sn). Tasarım / Geliştirme / İyileştirme. Zemin #F5F5F7. |
| Projeler | `src/components/MyWorksSection` | Fit&Lit geniş, Actio + Quartiers yan yana, Jourlay geniş. Renkli sahneler, NORMAL ekranlar (taşan parça yok). Proje metinleri `src/data/projects.*.ts`. |
| İletişim | `src/components/ContactSection` | Renkli tablo paneli: kaydırdıkça daralır ve bulanıklaşır, form netleşir. "Ne geliştirmek istiyorsunuz?" seçimi: Web sitesi, Mobil uygulama, Entegrasyon, Yapay zekâ, Henüz net değil. Seçim e-postaya da eklenmeli (`src/app/actions/sendEmail.ts`, `ContactEmailTemplate`). Telefonda form bağlantılardan önce. |
| Footer | `src/components/Footer` | Panelin altında tek sade satır: telif, çerez ayarları, gizlilik. |

## Değişen Türkçe metinler (EN karşılıkları yazılacak, yayından önce kullanıcıya gösterilecek)
- Hero alt yazı: "Web ve mobil ürünleri tasarlıyor, geliştiriyor ve yayına alıyorum."
- Hakkımda: başlık "İşinizin ihtiyaçlarına göre."; eski başlık ve girişin ilk cümlesi kalktı.
- Madde 2 açıklaması: "Sesi, belgeyi ve fotoğrafı veriye dönüştüren, tekrarlayan işleri azaltan ürünler ve otomasyonlar geliştiriyorum."
- Madde 3: "Mevcut ürününüze yapay zekâ" / "Çalışan sitenize veya uygulamanıza yapay zekâ özellikleri ekliyor, mevcut sistemlerinizle entegre ediyorum." (Agentic coding maddesi kalktı; llms.txt ve structuredData'da geçiyorsa oralar da.)
- Süreç başlığı: "Tasarımdan yayına, birlikte ilerleyelim."
- İyileştirme: "Ürününüzü yayına alıyor, analitik araçlarını kuruyorum. Yayından sonra bakım, yeni özellikler ve arama görünürlüğüyle destek oluyor, ürününüze yapay zekâ özellikleri ekliyorum."
- "Aklınızda bir proje mi var?" satırı kalktı.

## Kararlar
- Dil: birinci tekil şahıs ("ben"). Stüdyo/"biz" dili reddedildi.
- Yapay zekâ: ürün tarafı öne çıkar; agentic coding/kodlama ajanı gösterilmez ("ucuz ve hızlı iş" izlenimi).
- İyileştirme kartları (sesten ilana, belgeden veriye, fotoğraftan kaloriye) için kullanıcı onayı var. Değerler örnek veridir.
- Beğenilen ekranlar: Quartiers Home Control, Actio iç ekranları, Jourlay ana sayfası. Beğenilmeyen: Quartiers altıgen ana ekranı, Jourlay villa detayı.
- Yazı tipi: Inter (opsz). Navbar'da Barlow Semi Condensed kalır. Yeşil #3CCF91, yeşil butonda beyaz yazı, butonlarda gölge yok.

## Uygulama kuralları
- Çizimdeki CSS `animation-timeline` her tarayıcıda yok: sitede Framer Motion (`useScroll`/`useTransform`) kullan. `prefers-reduced-motion` için sabit hal.
- Videolar ekrana yaklaşınca yüklensin, poster olsun; ekranda değilken sekme zamanlayıcısı dursun. Bitince sayfa hızını ölç.
- SEO: h1 artık ad değil; ad `title`, yapılandırılmış veri ve Hakkımda'da kalmalı. Mevcut `data-analytics-*` öznitelikleri korunmalı.
- Bileşen değişince `DESIGN.md` girişini güncelle (AGENTS.md). TR ve EN anahtarları birlikte.
- Sunucu kaydındaki görsel uyarıları: `/welcomeSectionAssets/ihrhaus.webp` en/boy, logo `quality=100` `images.qualities` içinde yok.
- Geliştirme sunucusu: `.claude/launch.json` içindeki `site-3002` (3000/3001 başka projelerin).
- Kontrol: 1280, 1680, 820, 390 genişlik; TR ve EN; klavye odağı; `tsc` ve `eslint`.
