import { Project } from "@/types/project.type";

const projects: Project[] = [
    {
        slug: "fitnlit",
        seoDescription: "Fit&Lit fitness ve beslenme uygulamasını inceleyin: React Native ile antrenman programları, öğün takibi, vücut ölçüleri ve günlük hedefler.",
        title: "Fit&Lit - Fitness ve Beslenme Uygulaması",
        name: "Fit&Lit",
        role: "Sıfırdan tasarım ve geliştirme",
        stack: ["React Native", "Expo", "TypeScript"],
        summary:
            "Antrenman programlarını, öğünleri, vücut ölçülerini ve günlük hedefleri takip etmek için bir fitness ve beslenme uygulaması.",
        featuredImages: [
            {
                url: "/projects/fitnlit/fitlit-trio-overview.webp",
                alt: "Fit&Lit ana ekranı, beslenme ekranı ve egzersiz oynatıcısı",
            },
        ],
        tags: ["React Native", "iOS", "Android", "Özel Tasarım"],
        paragraphs: [
            "Fit&Lit; antrenman programlarını, öğün planını, vücut ölçülerini ve günlük hedefleri bir araya getiren bir fitness ve beslenme uygulamasıdır. Kullanıcılar program satın alabilir, egzersizleri video ve dinlenme sayacıyla yapabilir, öğünlerini işaretleyerek kalori ve makrolarını izleyebilir.",
            "Kalori hesabı için tabağın fotoğrafını çekmek yeter. Fit&Lit fotoğrafı inceler, tabaktaki yemeğin kalorisini, karbonhidratını, yağını, proteinini ve lifini çıkarır; besin etiketleri fotoğrafın üzerinde belirip formdaki yerlerine uçar. Kullanıcı değerlere göz atar, isterse düzeltir ve öğününü birkaç saniyede kaydeder.",
            "Ölçü geçmişinde kilo bir tartı kadranında, bel gibi ölçüler bir mezurada okunur; birinden diğerine geçerken kadran düzleşip mezuraya dönüşür. Dinlenme sayacı uygulama arka plandayken de işler ve süre dolunca bildirim gelir. Bağlantı koptuğunda su ve adım kayıtları iki kez sayılmaz.",
            "Fit&Lit’i React Native, Expo ve TypeScript ile sıfırdan tasarlayıp geliştirdim. Uygulama içi satın alma, bildirimler ve iki dilli arayüz dahil tüm UI/UX ve mobil geliştirme işlerini ben yürüttüm.",
        ],
        assetRows: [
            {
                type: "VIDEO",
                video: {
                    url: "/projects/fitnlit/fitnlit-showcase.mp4",
                    poster: "/projects/fitnlit/fitnlit-showcase-poster.webp",
                    mobile: {
                        url: "/projects/fitnlit/fitnlit-showcase-mobile.mp4",
                        poster: "/projects/fitnlit/fitnlit-showcase-mobile-poster.webp",
                    },
                    label: "Fit&Lit tanıtım videosu: ana ekran, program satın alma, antrenman ve dinlenme sayacı, beslenme takibi, fotoğraftan kalori hesaplama, vücut ölçüsü ekleme ve günlük hedefler",
                    hasSound: true,
                    fullVideoId: "ZimFF7cSusk",
                },
            },
            {
                type: "SINGLE",
                image: {
                    url: "/projects/fitnlit/fitlit-trio-overview.webp",
                    alt: "Fit&Lit ana ekranı, beslenme ekranı ve egzersiz oynatıcısı",
                },
            },
            {
                type: "CLIPS",
                clips: [
                    {
                        url: "/projects/fitnlit/fitlit-scale-to-tape.mp4",
                        poster: "/projects/fitnlit/fitlit-scale-to-tape-poster.webp",
                        label: "Fit&Lit: tartı kadranı bel sekmesine geçince mezuraya dönüşüyor",
                    },
                    {
                        url: "/projects/fitnlit/fitlit-meal-photo.mp4",
                        poster: "/projects/fitnlit/fitlit-meal-photo-poster.webp",
                        label: "Fit&Lit: fotoğraftan kalori ve besin değeri tahmini",
                    },
                ],
            },
            {
                type: "SINGLE",
                image: {
                    url: "/projects/fitnlit/fitlit-trio-workout.webp",
                    alt: "Fit&Lit program ayrıntısı, antrenman günü ve dinlenme sayacı",
                },
            },
            {
                type: "MULTIPLE",
                images: [
                    {
                        url: "/projects/fitnlit/fitlit-measurements.webp",
                        alt: "Fit&Lit ölçülerim ekranı: kilo grafiği ve vücut ölçüsü kartları",
                    },
                    {
                        url: "/projects/fitnlit/fitlit-progress-photos.webp",
                        alt: "Fit&Lit ölçüm kaydı ve ilerleme fotoğrafları",
                    },
                ],
            },
            {
                type: "CLIPS",
                clips: [
                    {
                        url: "/projects/fitnlit/fitlit-onboarding-parallax.mp4",
                        poster: "/projects/fitnlit/fitlit-onboarding-parallax-poster.webp",
                        label: "Fit&Lit: katmanlı kayan altı tanıtım sayfası",
                    },
                    {
                        url: "/projects/fitnlit/fitlit-signup-success.mp4",
                        poster: "/projects/fitnlit/fitlit-signup-success-poster.webp",
                        label: "Fit&Lit: kayıt sonunda çizilen madalya ve kayan yıldızlar",
                    },
                ],
            },
            {
                type: "SINGLE",
                image: {
                    url: "/projects/fitnlit/fitlit-trio-goals.webp",
                    alt: "Fit&Lit hedefler, su hedefi ve beslenme hedefi ekranları",
                },
            },
        ],
    },
    {
        slug: "jourlay",
        seoDescription: "700'den fazla ilanı olan çok dilli villa kiralama ve rezervasyon platformu Jourlay'i inceleyin: Next.js, Payload CMS, PostgreSQL ve Redis.",
        title: "Jourlay - Villa Kiralama ve Rezervasyon Platformu",
        name: "Jourlay",
        role: "Uçtan uca tasarım ve geliştirme",
        highlight: "700+ ilan",
        stack: ["Next.js", "Payload CMS", "PostgreSQL"],
        summary:
            "İlanları aramak, müsaitliği görmek ve kartla ya da taksitle çevrimiçi rezervasyon yapmak için çok dilli bir villa kiralama platformu.",
        projectUrl: "https://www.jourlay.com",
        featuredImages: [
            {
                url: "/projects/jourlay/jourlay-home.webp",
                alt: "Villa aramalı Jourlay ana sayfası",
            },
        ],
        tags: ["NextJS", "Payload CMS", "PostgreSQL", "Redis", "Website"],
        paragraphs: [
            "Jourlay; Kaş, Kalkan ve Fethiye'deki villa tatilleri için çok dilli bir konaklama ve rezervasyon platformudur. Ziyaretçiler villaları konuma, tarihe ve kişi sayısına göre arayabilir, bütçe ve hizmetlere göre filtreleyebilir ve çevrimiçi rezervasyon yapabilir.",
            "Jourlay'i uçtan uca tasarlayıp geliştirdim: Next.js arayüzü ve PostgreSQL ile Redis kullanan özel bir Payload CMS altyapısı; dinamik fiyatlandırma, müsaitlik yönetimi ve rezervasyon akışları da buna dahil. Platform 700'den fazla ilanı destekliyor.",
            "Kredi kartı ve taksitli ödeme akışlarını, müşteri hesaplarını ve rezervasyon sorgulamayı, Cloudflare Images üzerinde çalışan görsel altyapısını ve container tabanlı canlı ortam altyapısını da ben geliştirdim.",
        ],
        assetRows: [
            {
                type: "VIDEO",
                video: {
                    url: "/projects/jourlay/jourlay-showcase.mp4",
                    poster: "/projects/jourlay/jourlay-showcase-poster.webp",
                    label: "Jourlay tanıtım videosu: fiyata göre sıralanan villa araması, müsaitlik takvimi ve haritasıyla Villa Nova sayfası, tarih seçimi, rezervasyon formu ve Hakkımızda sayfası",
                },
            },
            {
                type: "SINGLE",
                image: {
                    url: "/projects/jourlay/jourlay-home.webp",
                    alt: "Villa aramalı Jourlay ana sayfası",
                },
            },
            {
                type: "SINGLE",
                image: {
                    url: "/projects/jourlay/jourlay-search.webp",
                    alt: "Filtreli Jourlay konaklama arama sonuçları",
                },
            },
            {
                type: "SINGLE",
                image: {
                    url: "/projects/jourlay/jourlay-villa.webp",
                    alt: "Fotoğraf galerili Jourlay villa detay sayfası",
                },
            },
            {
                type: "SINGLE",
                image: {
                    url: "/projects/jourlay/jourlay-villa-booking.webp",
                    alt: "Rezervasyon paneli ve fiyat özetiyle Jourlay villa detayları",
                },
            },
            {
                type: "SINGLE",
                image: {
                    url: "/projects/jourlay/jourlay-availability.webp",
                    alt: "Günlük fiyatlı Jourlay müsaitlik takvimi",
                },
            },
            {
                type: "SINGLE",
                image: {
                    url: "/projects/jourlay/jourlay-reservation.webp",
                    alt: "Ödeme dökümüyle Jourlay ön rezervasyon talebi",
                },
            },
            {
                type: "SINGLE",
                image: {
                    url: "/projects/jourlay/jourlay-about.webp",
                    alt: "Jourlay hakkımızda sayfası",
                },
            },
            {
                type: "SINGLE",
                image: {
                    url: "/projects/jourlay/jourlay-about-philosophy.webp",
                    alt: "Jourlay hakkımızda sayfasındaki felsefe bölümü",
                },
            },
        ],
    },
    {
        slug: "actio",
        seoDescription: "Actio etkinlik yönetimi uygulamasını inceleyin: React Native, QR kod ile çevrimdışı giriş, bildirimler, anketler ve etkinlik paylaşımları.",
        title: "Actio - Etkinlik Yönetimi",
        name: "Actio",
        role: "Uçtan uca tasarım ve geliştirme",
        highlight: "100+ etkinlikte kullanıldı",
        stack: ["React Native", "Expo", "SQLite"],
        summary:
            "Etkinliklere katılmak, hatırlatma almak, paylaşım ve anketlere katılmak için bir etkinlik uygulaması.",
        projectUrl: "https://actioevents.com",
        featuredImages: [
            {
                url: "/projects/actio/Actio Multiple.webp",
                alt: "Actio uygulamasından ekranlar",
            },
        ],
        tags: [
            "React Native",
            "iOS",
            "Android",
            "Çevrimdışı Desteği",
            "Push Notifikasyon",
            "QR Kod",
        ],
        paragraphs: [
            "Actio, kurumsal etkinlikler için bir etkinlik yönetim sistemidir. Kullanıcılar etkinlikleri görüntüleyebilir, kaydolabilir ve katılabilir; takvim entegrasyonu, hatırlatıcılar ve bildirimler de bulunur.",
            "Kullanıcılar, etkinlik sırasında fotoğraf, belge ve bilgi içeren paylaşımlar yapabilir, etkinlik öncesi, sırasında ve sonrasında anketler ve bilgi formları ile etkileşime girebilir. Sistem, internet olmayan ortamlarda bile etkinlik girişlerini QR kod ile yapmanızı sağlar ve kullanıcıların favori organizatörlerini takip ederek gelecek etkinliklerden haberdar olmalarını sağlar.",
            "Actio’yu React Native, Expo ve TypeScript ile uçtan uca tasarlayıp geliştirdim; SQLite ile çevrimdışı çalışma, Sentry ve EAS ile izleme ve yayın süreçleri de bu kapsamdaydı. Uygulama 100’den fazla etkinlikte kullanıldı ve 4.000 katılımcıya kadar etkinlikleri destekledi.",
        ],
        assetRows: [
            {
                type: "SINGLE",
                image: {
                    url: "/projects/actio/Actio Multiple.webp",
                    alt: "Actio uygulamasından ekranlar",
                },
            },
            {
                type: "SINGLE",
                image: {
                    url: "/projects/actio/Actio Infograph.webp",
                    alt: "Actio uygulamasını tanıtan infografik",
                },
            },
            {
                type: "MULTIPLE",
                images: [
                    {
                        url: "/projects/actio/Actio Home.webp",
                        alt: "Actio ana ekranı",
                    },
                    {
                        url: "/projects/actio/Actio Event Details.webp",
                        alt: "Actio etkinlik ayrıntıları",
                    },
                ],
            },
            {
                type: "MULTIPLE",
                images: [
                    {
                        url: "/projects/actio/Actio Onboarding 1.webp",
                        alt: "Actio karşılama ekranı",
                    },
                    {
                        url: "/projects/actio/Actio Notifications.webp",
                        alt: "Actio bildirimler ekranı",
                    },
                ],
            },
        ],
    },
    {
        slug: "quartiers",
        seoDescription: "Quartiers akıllı tesis yönetimi projesini inceleyin: mobil uygulamada IoT cihaz kontrolü, enerji takibi, akıllı kilitler ve erişim yönetimi.",
        title: "Quartiers - Akıllı Tesis Yönetimi",
        name: "Quartiers",
        role: "Uçtan uca: uygulama, backend ve mağaza yayını",
        stack: ["React Native", "Expo", "Node.js"],
        summary:
            "Cihazları kontrol etmek, enerji kullanımını takip etmek ve hizmet talep etmek için bir akıllı ev ve tesis uygulaması.",
        featuredImages: [
            {
                url: "/projects/quartiers/Quartiers Multiple.webp",
                alt: "Quartiers uygulamasından ekranlar",
            },
        ],
        tags: [
            "React Native",
            "iOS",
            "Android",
            "Özel Tasarım",
            "Akıllı Cihazlar",
            "Güvenlik ve Kilit",
        ],
        paragraphs: [
            "Quartiers, evinizi yönetmeniz için geliştirilmiş bir akıllı tesis yönetimi uygulamasıdır. Tesis yönetimine sorun bildirerek destek talebi oluşturabilir veya fotoğraf yükleyebilir, akıllı ev cihazlarınızı senaryolar oluşturarak ve planlayarak kontrol edebilirsiniz. Senaryolar bağlı sensörlerle de tetiklenebilir.",
            "Aylık enerji kullanımınızı detaylı grafiklerle takip edebilir ve temizlikçi veya kuaför gibi hizmet sağlayıcıları uygulama üzerinden kiralayabilirsiniz. Akıllı kilitlerinizi yöneterek geçici veya kalıcı erişim verebilir ve tek bir platformdan birden fazla evi kolayca kontrol edebilirsiniz.",
            "Quartiers’i uçtan uca tasarlayıp geliştirdim: React Native ve Expo uygulaması, Docker üzerinde çalışan Node.js mikroservisleri, App Store ve Google Play yayınları ve OTA güncellemeleri.",
        ],
        assetRows: [
            {
                type: "SINGLE",
                image: {
                    url: "/projects/quartiers/Quartiers Multiple.webp",
                    alt: "Quartiers uygulamasından ekranlar",
                },
            },
            {
                type: "MULTIPLE",
                images: [
                    {
                        url: "/projects/quartiers/Quartiers Login.webp",
                        alt: "Quartiers giriş ekranı",
                    },
                    {
                        url: "/projects/quartiers/Quartiers Home.webp",
                        alt: "Quartiers ana ekranı",
                    },
                ],
            },
            {
                type: "MULTIPLE",
                images: [
                    {
                        url: "/projects/quartiers/Quartiers Home Control.webp",
                        alt: "Quartiers ev kontrol ekranı",
                    },
                    {
                        url: "/projects/quartiers/Quartiers Devices.webp",
                        alt: "Quartiers cihazlar ekranı",
                    },
                ],
            },
        ],
    },
    {
        slug: "construction-surveillance",
        seoDescription: "İnşaat sahaları için geliştirilen gözetim sistemini inceleyin: Dahua ve Instar kameralar, OpenWeather entegrasyonu, kayıtlar ve alarm takibi.",
        title: "İnşaat Alanı Gözetim Sistemi",
        name: "İnşaat Alanı Gözetim Sistemi",
        role: "Uçtan uca geliştirme ve kurulum",
        highlight: "50+ lokasyon, 200 kamera",
        stack: ["React", "Node.js", "MongoDB"],
        summary:
            "Almanya’daki inşaat sahaları için Dahua ve Instar kameralardan canlı izleme ve kayıt erişimi sunan, OpenWeather verilerini de kullanan bir gözetim sistemi. Thelen Holding’e bağlı SV Gebäudeautomation ve connect2 ile birlikte geliştirildi.",
        projectUrl: "https://surveillance.svg-solutions.com",
        featuredImages: [
            {
                url: "/projects/construction-surveillance/Surveillance Home.webp",
                alt: "İnşaat alanı gözetim sisteminin ana ekranı",
            },
        ],
        tags: ["React", "NodeJS", "MongoDB", "Dahua", "Instar"],
        paragraphs: [
            "Bu proje, Almanya’daki inşaat sahaları için Dahua ve Instar kameralarını OpenWeather verileriyle entegre eden bir gözetim sistemidir. Thelen Holding bünyesindeki SV Gebäudeautomation ve connect2 ile iş birliği içinde geliştirilen sistem, güvenliği ve operasyonel verimliliği artırır. Kullanıcılar, inşaat alanlarını sisteme ekleyerek beş günlük hava tahminlerini görüntüleyebilir ve çalışma koşullarını buna göre planlayabilirler.",
            "Sistem, günlük hava durumu verilerini kaydederek işçi koşullarının ve şantiye durumunun izlenmesine olanak tanır. Zaman çizelgesi özelliği, geçmiş kamera kayıtlarının görüntülenmesini ve indirilmesini sağlarken, konum bazlı hava durumu verileri Excel formatında dışa aktarılabilir. Ayrıca, gözetim kulelerinden gelen alarm bildirimlerinden oluşturulan kayıtlar takip edilip indirilebilir, böylece güvenlik olaylarının düzgün şekilde belgelenmesi sağlanır.",
            "Platformu uçtan uca geliştirip yayına aldım. Sistem hâlâ 50’den fazla lokasyonda, 200 kamerayla kullanılıyor.",
        ],
        assetRows: [
            {
                type: "SINGLE",
                image: {
                    url: "/projects/construction-surveillance/Surveillance Home.webp",
                    alt: "İnşaat alanı gözetim sisteminin ana ekranı",
                },
            },
            {
                type: "SINGLE",
                image: {
                    url: "/projects/construction-surveillance/Surveillance Weather.webp",
                    alt: "İnşaat alanı gözetim sisteminde hava durumu",
                },
            },
            {
                type: "SINGLE",
                image: {
                    url: "/projects/construction-surveillance/Surveillance Timeline.webp",
                    alt: "İnşaat alanı gözetim sisteminde zaman çizelgesi",
                },
            },
            {
                type: "SINGLE",
                image: {
                    url: "/projects/construction-surveillance/Surveillance Alert Tickets.webp",
                    alt: "İnşaat alanı gözetim sisteminde uyarı kayıtları",
                },
            },
        ],
    },
    {
        slug: "building-deficiency-management",
        seoDescription: "PlanRadar ve EVVA akıllı kilit entegrasyonu projesini inceleyin: bina sorun takibi, teknisyen erişim izinleri ve Stripe ödeme entegrasyonu.",
        title: "Bina Hata Yönetim Sistemi",
        name: "Bina Hata Yönetim Sistemi",
        role: "Mimari, teslim ve ekip liderliği",
        highlight: "3.000+ kullanıcı, 300 kilit",
        stack: ["React", "Node.js", "MongoDB"],
        summary:
            "EVVA’nın akıllı kilitlerini entegre eden, atanan görevlerin gerçek zamanlı takibini ve bakım personeli için kontrollü erişimi sağlayan bir bina sorun bildirim sistemi.",
        projectUrl: "https://accessportal.svg-solutions.com",
        featuredImages: [
            {
                url: "/projects/building-deficiency-management/Plan Radar Login.webp",
                alt: "Bina hata yönetim sisteminin giriş ekranı",
            },
        ],
        tags: [
            "React",
            "NodeJS",
            "MongoDB",
            "EVVA",
            "Plan Radar",
            "Akıllı Kilitler",
        ],
        paragraphs: [
            "Bu sistem, PlanRadar’ın bina sorun bildirim platformunu EVVA’nın akıllı kilitleriyle entegre ederek, sorunların ve atanan personelin gerçek zamanlı takibini sağlar. Erişim izinleri, özel kapı yapılandırmasına göre dinamik olarak verilir ve yalnızca yetkili teknisyenlerin belirlenen alanlara girişine izin verilir. Sorun çözüldüğünde erişim otomatik olarak iptal edilir.",
            "Teknisyenler, kapıları telefon veya RFID çipi kullanarak açabilir, bu da güvenliği ve verimliliği artırır. SV Gebäudeautomation, EVVA GmbH ve PlanRadar ile iş birliği içinde geliştirilen sistem, kullanım kredilerini yönetmek için Stripe destekli çevrimiçi ödeme entegrasyonuna sahiptir.",
            "Bu sistem, SV Gebäudeautomation için React, Node.js, MongoDB ve EVVA AirKey ile tasarlayıp teslim ettiğim erişim yönetimi platformlarından biridir. Bu platformlar birlikte 3.000’den fazla kullanıcıyı ve 300 bağlı kilidi destekliyor. Bu süreçte 3 ila 10 kişilik ekiplere liderlik ettim; sunucu kurulumu, yayın süreçleri ve canlı ortam operasyonları da bendeydi.",
        ],
        assetRows: [
            {
                type: "SINGLE",
                image: {
                    url: "/projects/building-deficiency-management/Plan Radar Login.webp",
                    alt: "Bina hata yönetim sisteminin giriş ekranı",
                },
            },
            {
                type: "SINGLE",
                image: {
                    url: "/projects/building-deficiency-management/plan radar and evva websites.webp",
                    alt: "PlanRadar ve EVVA web siteleri",
                },
            },
            {
                type: "SINGLE",
                image: {
                    url: "/projects/building-deficiency-management/Plan Radar Superuser.webp",
                    alt: "Bina hata yönetim sisteminin yönetici ekranı",
                },
            },
            {
                type: "SINGLE",
                image: {
                    url: "/projects/building-deficiency-management/Plan Radar Project Manager Cart.webp",
                    alt: "Bina hata yönetim sisteminde proje yöneticisinin sepeti",
                },
            },
            {
                type: "SINGLE",
                image: {
                    url: "/projects/building-deficiency-management/Plan Radar Project Manager Checkout.webp",
                    alt: "Bina hata yönetim sisteminde sipariş tamamlama",
                },
            },
        ],
    },
    {
        slug: "zeynep-dikdus-website",
        seoDescription: "Psikoterapist Zeynep Dikdüş için Next.js ile geliştirilen kişisel web sitesi: özgün çizimler, özel arayüz tasarımı ve içerik yönetim sistemi.",
        title: "Kişisel Web Sitesi - Terapist Zeynep Dikdüş",
        name: "Zeynep Dikdüş",
        stack: ["Next.js", "CMS"],
        summary:
            "Psikoterapist Zeynep Dikdüş için kendi çizim ve illüstrasyonları üzerine tasarlanmış bir kişisel web sitesi.",
        projectUrl: "https://zeynepdikdus.com",
        featuredImages: [
            {
                url: "/projects/zeynep-dikdus-website/Zeynep Website Home.webp",
                alt: "Zeynep Dikdüş web sitesinin ana sayfası",
            },
        ],
        tags: ["NextJS", "Website", "Özel Tasarım"],
        paragraphs: [
            "Psikoterapist Zeynep Dikdüş’ün kişisel web sitesi. Kendi çizimleri ve illüstrasyonlarıyla özel olarak tasarlandı. Verilerin kolayca değiştirilip düzenlenebilmesi için küçük bir CMS sistemi ile destekleniyor.",
            "Next.js ile geliştirilen site, etkili SEO optimizasyonu sayesinde maksimum görünürlük sağlamak üzere tasarlandı.",
        ],
        assetRows: [
            {
                type: "SINGLE",
                image: {
                    url: "/projects/zeynep-dikdus-website/Zeynep Website Home.webp",
                    alt: "Zeynep Dikdüş web sitesinin ana sayfası",
                },
            },
            {
                type: "SINGLE",
                image: {
                    url: "/projects/zeynep-dikdus-website/Zeynep Website About.webp",
                    alt: "Zeynep Dikdüş web sitesinin hakkımda sayfası",
                },
            },
            {
                type: "SINGLE",
                image: {
                    url: "/projects/zeynep-dikdus-website/Zeynep Website Psychotherapy.webp",
                    alt: "Zeynep Dikdüş web sitesinin psikoterapi sayfası",
                },
            },
            {
                type: "SINGLE",
                image: {
                    url: "/projects/zeynep-dikdus-website/Zeynep Website Gallery.webp",
                    alt: "Zeynep Dikdüş web sitesinin galerisi",
                },
            },
            {
                type: "SINGLE",
                image: {
                    url: "/projects/zeynep-dikdus-website/Zeynep Website Contents.webp",
                    alt: "Zeynep Dikdüş web sitesinin içerikler sayfası",
                },
            },
            {
                type: "SINGLE",
                image: {
                    url: "/projects/zeynep-dikdus-website/Zeynep Website Contact.webp",
                    alt: "Zeynep Dikdüş web sitesinin iletişim sayfası",
                },
            },
        ],
    },
    {
        slug: "atolye-ankara-website",
        seoDescription: "Atölye Ankara için Gatsby ve Strapi ile geliştirilen kurumsal web sitesini inceleyin: içerik yönetimi, atölye talepleri ve etkinlik katılımı.",
        title: "Kurumsal Web Sitesi - Atölye Ankara",
        name: "Atölye Ankara",
        role: "Tasarım ve geliştirme",
        stack: ["Gatsby", "Strapi"],
        summary:
            "Ankara Kalkınma Ajansı desteğiyle gençlere FabLab hizmetlerine ve ileri teknoloji eğitimine ücretsiz erişim sağlayan, istihdam edilebilirliklerini artırmayı amaçlayan Atölye Ankara projesinin CMS web sitesi.",
        featuredImages: [
            {
                url: "/projects/atolye-ankara/atolye-ankara-home.webp",
                alt: "Atölye Ankara web sitesinin ana sayfası",
            },
        ],
        tags: ["Gatsby", "Strapi", "CMS Sistemi"],
        paragraphs: [
            "Ankara Kalkınma Ajansı tarafından desteklenen “Atölye Ankara” projesi, gençleri güçlendirmek için ileri teknoloji eğitimi sunarak ve FabLab hizmetlerine ücretsiz erişim sağlayarak inovasyonu teşvik etmeyi amaçlamaktadır. Bu girişim, Ankaralıların fikirlerini prototiplere dönüştürmesine olanak tanıyarak topluluk içinde yaratıcılığı ve inovasyonu desteklemektedir.",
            "Web sitesini Gatsby ve Strapi ile tasarlayıp geliştirdim. Ziyaretçiler atölye talebi gönderebiliyor ve etkinliklere kaydolabiliyor.",
        ],
        assetRows: [
            {
                type: "SINGLE",
                image: {
                    url: "/projects/atolye-ankara/atolye-ankara-home.webp",
                    alt: "Atölye Ankara web sitesinin ana sayfası",
                },
            },
            {
                type: "SINGLE",
                image: {
                    url: "/projects/atolye-ankara/atolye-ankara-information.webp",
                    alt: "Atölye Ankara web sitesinin bilgi sayfası",
                },
            },
            {
                type: "SINGLE",
                image: {
                    url: "/projects/atolye-ankara/atolye-ankara-events.webp",
                    alt: "Atölye Ankara web sitesinin etkinlikler sayfası",
                },
            },
        ],
    },
];

export default projects;
