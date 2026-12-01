# Erinç Polat — Portfolio

Erinç Polat'ın Türkçe ve İngilizce kişisel portfolyosu. Hizmetler, seçili web/mobil projeleri, proje galerileri ve e-posta iletişim formunu içerir.

## Yerel geliştirme

Node.js 20.9 veya üzeri ve Yarn 1.22.22 kullanılır. Bağımlılık sürümleri `yarn.lock` ile sabitlenir.

```bash
yarn install --frozen-lockfile
```

Proje kökünde `.env.local` oluşturun:

```dotenv
RESEND_API_KEY=your_resend_api_key
```

Gerçek anahtarları kaynak dosyalarına veya sürüm kontrolüne eklemeyin. İletişim formu Resend kullanır; gönderici (`SENDER`, `contact@erincpolat.com`) ve alıcı (`RECIPIENT`) `src/app/actions/sendEmail.ts` içindedir. Gönderici alan adı (`erincpolat.com`) Resend hesabında doğrulanmış olmalıdır. Konu satırı ziyaretçinin adını içerir ("Website message from …"); yanıtlar `replyTo` ile ziyaretçiye gider.

```bash
yarn dev
```

Siteyi `http://localhost:3000/en` veya `http://localhost:3000/tr` adresinde açın. Varsayılan dil İngilizcedir.

## Komutlar ve doğrulama

| Komut | Amaç |
| --- | --- |
| `yarn dev` | Geliştirme sunucusu |
| `yarn lint` | ESLint denetimi |
| `yarn tsc --noEmit` | TypeScript denetimi |
| `yarn test:seo` | Çalışan localhost:3000 üzerinde 22 sayfanın SEO HTTP/HTML sözleşmelerini ve sitemap tarihlerinin güncelliğini denetler; farklı adres için `yarn test:seo http://localhost:3001` |
| `yarn test:brand` | Marka renklerinin testleri |
| `yarn test:brand-assets` | Marka görsellerinin doğrulanması |
| `yarn images:share` | Proje paylaşım görsellerini (1200×630 `share.jpg`) yeniden üretir; dosyaları değiştirir |
| `yarn content:dates` | Sitemap tarihlerini içerik parmak izlerine göre günceller; `yarn dev` öncesinde otomatik çalışır |
| `yarn brand:assets` | Marka görsellerini yeniden renklendirir; dosyaları değiştirir |
| `yarn build` | Üretim derlemesi |
| `yarn start` | Derlenmiş uygulamanın sunucusu |

`next.config.mjs` şu anda `typescript.ignoreBuildErrors` kullanır; başarılı bir build tek başına tip doğrulaması sayılmaz. `yarn tsc --noEmit` ayrıca çalıştırılmalıdır. Google fontları `next/font` üzerinden yüklenir; ilk derleme font sağlayıcısına ağ erişimi gerektirebilir.

## Kaynak yapısı

- `src/app/[locale]`: yerelleştirilmiş ana sayfa, proje listesi ve proje detay rotaları.
- `src/app/actions/sendEmail.ts`: Resend sunucu aksiyonu.
- `src/components`: ortak arayüz bileşenleri ve sayfa bölümleri.
- `src/data/projects.en.ts`, `src/data/projects.tr.ts`: dile göre proje içerikleri ve galeri açıklamaları.
- `src/locales`: İngilizce/Türkçe arayüz mesajları.
- `src/i18n` ve `src/proxy.ts`: dil doğrulama, yönlendirme ve mesaj yükleme.
- `src/utils`: tema, renkler, fontlar ve boşluk değerleri.
- `public`: proje görselleri, ikonlar ve özgeçmiş.

Arayüz Next.js App Router, React, TypeScript, MUI, Framer Motion ve next-intl kullanır. Tasarım kuralları ve yeniden kullanılabilir bileşenlerin kullanım örnekleri `DESIGN.md` içindedir. Yeni UI çalışmasında önce mevcut bileşenleri kontrol edin.

## Loglama ve kod hijyeni

- Üretim kodunda geçici `console.log`, başarı logları ve form verisi dökümleri kullanılmaz. Beklenen doğrulama hataları kullanıcıya yerelleştirilmiş mesajlarla gösterilir.
- Operasyonel hatalar sunucuda `console.error`, uyarılar gerektiğinde `console.warn` ile kaydedilir. Loglara isim, e-posta, mesaj, API anahtarı veya ham sağlayıcı hata nesnesi eklenmez; sabit olay metni ve gerektiğinde hata kodu yeterlidir.
- E-posta aksiyonu istemciye yalnızca tipli bir sonuç döndürür; ham hata nesnelerini iletmez.
- Aktif portfolyo kodunda `any` ve TypeScript hata bastırmaları ESLint ile engellenir. Eski AR/3B uygulaması (`marifet-ar`, `Spinner3d`) bu P3 temizliğinin kapsamı dışındadır ve ayrı değerlendirilir.
- Kullanılmayan importları ve yorumlanmış eski uygulamaları temizleyin; davranışın nedenini açıklayan yorumları ve lisans atıflarını koruyun.

Google Analytics yapılandırması yerelleştirilmiş layout içinde bulunur. GA ve Consent Mode varsayılan betiği yalnızca `VERCEL_ENV=production` olduğunda yüklenir; localhost, `yarn start` ve Vercel preview ortamları veri göndermez. Anahtarlar ve kullanıcı mesajları loglama ya da analitik olaylarına eklenmemelidir.

## SEO yapılandırması

`src/utils/seo.ts` canonical, EN/TR/x-default alternatifleri ve Open Graph/Twitter alanlarını aynı sayfa yolundan üretir. Ana sayfa metadata metinleri yerel mesaj dosyalarında, proje açıklamaları `projects.en.ts` / `projects.tr.ts` içindeki `seoDescription` alanındadır. Proje paylaşım görselleri, ilk `featuredImages` görselinin klasöründeki 1200×630 `share.jpg` dosyasıdır; `yarn images:share` bu dosyaları ilk featured görselden yeniden üretir. Proje görseli değişirse komut tekrar çalıştırılmalıdır. `src/proxy.ts` otomatik HTTP hreflang başlıklarını kapatır; alternatifler sayfa HTML’inde ve sitemap içinde tanımlanır. x-default aynı sayfanın İngilizce sürümüdür.

`src/app/sitemap.ts` iki dilde ana sayfa, proje listesi ve proje detaylarını listeler; Marifet/AR bu portfolyo sitemap kapsamının dışındadır. `src/app/robots.ts` taramaya izin verir ve sitemap adresini bildirir; Marifet/AR rotaları kendi `layout.tsx` dosyalarında `noindex, nofollow` döner. Sitemap'teki `lastModified` tarihleri `src/data/content-dates.json` dosyasından gelir. `yarn content:dates` her sayfanın içeriğinden (yerel metinler ve proje verisi; navbar/footer gibi ortak parçalar hariç) bir parmak izi çıkarır ve yalnızca parmak izi değişen sayfanın tarihini bugüne çeker. Komut `yarn dev` başlarken otomatik çalışır; güncellenen JSON dosyası değişiklikle birlikte commit edilmelidir. `yarn test:seo` dosya güncel değilse ve sitemap tarihleri dosyayla uyuşmuyorsa hata verir. Yeni bir portfolyo sayfası eklenirken metadata ve sitemap kapsamı birlikte güncellenmelidir. Üretim alan adı `siteUrl` sabitinde tutulur.
