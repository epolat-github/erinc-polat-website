import json,re
S="/private/tmp/claude-501/s/833519749587/scratchpad/";R=S+"c/project/"
B=json.load(open(S+"blobs4.json"));B.update(logos="5a0518481a50b7367a393c3b75d5e361",fgoals="ff779ed32b3fb9f557af9ed57e2c6f8d",jvilla="e52b22b3269b4a169b8a4f706c8f1564");json.dump(B,open(S+"blobs4.json","w"))
U=lambda k:"/_blob/"+B[k]
t=open(R+"Sade-3c-Gecis-A.dc.html").read()
INK,MUT,MUT2,LN="#1D1D1F","#6E6E73","#5E5E63","rgba(0,0,0,.14)"
H2="margin: 0; font-size: clamp(32px, 4vw, 52px); font-weight: 600; letter-spacing: -0.034em; line-height: 1.1; text-wrap: balance"
BODY="margin: 0; font-size: 16px; line-height: 1.55; letter-spacing: -0.008em; text-wrap: pretty"
ARR='<svg aria-hidden="true" width="7" height="12" viewBox="0 0 7 12" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M1 1l5 5-5 5"></path></svg>'
def sec(i,lab,bg,inner,pad="136px 24px 136px",gap=72): return f'<section id="{i}" aria-labelledby="{lab}" style="background: {bg}; color: {INK}"><div class="sec" style="max-width: 1168px; box-sizing: border-box; margin: 0 auto; padding: {pad}; display: flex; flex-direction: column; gap: {gap}px">{inner}</div></section>'
def link(h,x,c=INK): return f'<a href="{h}" style="color: {c}; text-decoration: none; font-size: 16px; font-weight: 500; letter-spacing: -0.01em; min-height: 44px; display: inline-flex; align-items: center; gap: 7px; white-space: nowrap">{x}{ARR}</a>'
# ---- header
NAV=(("#about","Hizmetler"),("#process","Süreç"),("#works","Projeler"),("#contact","İletişim"))
na=lambda h,x:f'<a href="{h}" style="color: inherit; text-decoration: none; display: flex; align-items: center; min-height: 44px">{x}</a>'
HEAD=f'''<header style="position: relative; z-index: 4; border-bottom: 1px solid rgba(255,255,255,.1); background: rgba(0,0,0,.6); color: #F5F5F7"><div style="max-width: 1168px; box-sizing: border-box; margin: 0 auto; padding: 8px 24px; display: flex; align-items: center; justify-content: space-between; gap: 28px; font-size: 14px; font-weight: 450"><img src="{U("logo")}" alt="Polat Software" style="width: 88px; height: auto; filter: brightness(0) invert(1)"><div style="display: flex; align-items: center; gap: 26px"><nav class="nv" aria-label="Ana menü" style="display: flex; gap: 26px">{"".join(na(*n) for n in NAV)}</nav><a href="#en" lang="en" aria-label="English" style="color: #A1A1A6; text-decoration: none; display: flex; align-items: center; justify-content: center; min-width: 24px; min-height: 44px">EN</a><button class="mn" type="button" aria-label="Menüyü açın" style="display: none; width: 44px; height: 44px; margin-right: -12px; padding: 0; border: 0; background: none; color: inherit; align-items: center; justify-content: center"><svg aria-hidden="true" width="20" height="10" viewBox="0 0 20 10" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M1 1h18M1 9h18"></path></svg></button></div></div></header>'''
# ---- services
SV=(("Uçtan uca geliştirme","Tasarım, geliştirme, sunucu kurulumu ve yayın tek elden yürür. Yayından sonra da bakım ve yeni özelliklerle destek sürer."),
("AI destekli ürünler ve otomasyonlar","Ürününüze, kullanıcıların işini kolaylaştıran yapay zekâ özellikleri eklenir; tekrarlayan işler otomatik akışlara bırakılır."),
("Agentic coding ile geliştirme","AI araçları ve kodlama ajanları geliştirme sürecini hızlandırır. Mimari kararlar, kod incelemesi ve kalite kontrolü ise geliştiricide kalır."))
li="".join(f'<li style="border-top: 1px solid {LN}; padding-top: 22px; display: flex; flex-direction: column; gap: 8px"><h3 style="margin: 0; font-size: 19px; font-weight: 600; letter-spacing: -0.018em; line-height: 1.35">{a}</h3><p style="{BODY}; color: {MUT}">{b}</p></li>' for a,b in SV)
ABOUT=sec("about","ab","#fff",f'''
<div style="display: flex; flex-direction: column; gap: 40px"><div style="max-width: 980px; font-size: clamp(27px, 3.25vw, 42px); font-weight: 600; line-height: 1.2; letter-spacing: -0.03em; color: {MUT}"><h2 id="ab" style="display: inline; margin: 0; font: inherit; letter-spacing: inherit; color: {INK}">İşinizin ihtiyaçlarına göre.</h2> <p style="display: inline; margin: 0">Polat Software yeni ürünler geliştirir, mevcut platformları iyileştirir. Kullanıcı ihtiyaçlarını, teknik gereksinimleri ve mevcut sistemlerinizi birlikte ele alır.</p></div>
<div style="display: flex; align-items: center; gap: 14px"><img src="{U("face")}" alt="Erinç Polat’ın portresi" style="width: 52px; height: 52px; flex: none; border-radius: 50%; object-fit: cover; object-position: 50% 13%; display: block"><p style="margin: 0; font-size: 16px; line-height: 1.4; letter-spacing: -0.01em; color: {MUT}; text-wrap: pretty"><span style="color: {INK}; font-weight: 600">Erinç Polat, kurucu</span><br>Her projeyi ilk görüşmeden yayına kadar bizzat yürütür.</p></div></div>
<ul class="cap" style="list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 40px 36px">{li}</ul>
''',gap=88)
# ---- process
SH="box-shadow: 0 0 0 1px rgba(0,0,0,.1), 0 20px 50px rgba(0,0,0,.14)"
txt=lambda h,d:f'<div class="ct" style="padding: 36px 36px 0; display: flex; flex-direction: column; gap: 10px"><h3 style="margin: 0; font-size: 26px; font-weight: 600; letter-spacing: -0.026em; line-height: 1.2">{h}</h3><p style="{BODY}; color: {MUT2}">{d}</p></div>'
CARD="background: #fff; border-radius: 24px; overflow: hidden; display: flex; flex-direction: column; gap: 34px"
PROC=sec("process","pr","#F5F5F7",f'''
<h2 id="pr" style="{H2}; text-align: center">Tasarımdan yayına,<br>yayından sonrasına.</h2>
<div class="pc" style="display: grid; grid-template-columns: 5fr 7fr; grid-template-rows: 470px 352px; gap: 20px">
<div class="c1" style="grid-row: 1 / 3; {CARD}">{txt("Tasarım","İhtiyaçlar ve kullanıcı beklentileri sizinle birlikte netleştirilir. Arayüzler marka kimliğinize uygun ve kolay kullanılacak şekilde tasarlanır.")}<img src="{U("fgoals")}" alt="Fit&amp;Lit hedefler ekranı" style="width: 336px; max-width: 84%; height: auto; align-self: center; margin-top: 10px; border-radius: 15.5% / 7.4%; filter: drop-shadow(0 20px 40px rgba(0,0,0,.18))"></div>
<div style="{CARD}">{txt("Geliştirme","Tasarım çalışan bir ürüne dönüşür. Web veya mobil uygulama geliştirilir, sunucu altyapısı kurulur ve mevcut sistemlerinizle entegre edilir.")}<img class="sh" src="{U("zeynep")}" alt="Zeynep Dikdüş sitesi" style="width: calc(100% - 72px); height: auto; margin: 0 36px; border-radius: 10px; {SH}"></div>
<div class="c3" style="{CARD}; justify-content: space-between">{txt("Yayın ve iyileştirme","Ürün yayına alınır, analitik araçları kurulur. Bakım, yeni özellikler ve arama görünürlüğü çalışmaları yayından sonra da devam eder.")}<img src="{U("logos")}" alt="Docker, Google Play, Google Analytics, NGINX, Sentry ve App Store logoları" style="width: 330px; max-width: 76%; height: auto; margin: 0 0 32px 36px"></div>
</div>''')
# ---- works
ph=lambda k,a,w,mt,c="":f'<img class="{c}" src="{U(k)}" alt="{a}" style="width: {w}px; height: auto; flex: none; margin-top: {mt}px; border-radius: 15.5% / 7.4%; filter: drop-shadow(0 24px 44px rgba(20,16,60,.24))">'
def work(slug,name,role,desc,stage,h,bg,wide):
    d="display: grid; grid-template-columns: minmax(0, 4fr) minmax(0, 6fr) auto; gap: 12px 36px; align-items: start" if wide else "display: flex; flex-direction: column; gap: 10px"
    return f'''<article class="{"wd" if wide else "hf"}" style="{"grid-column: 1 / -1; " if wide else ""}display: flex; flex-direction: column; gap: 24px; min-width: 0"><div class="st" style="height: {h}px; border-radius: 24px; overflow: hidden; background: {bg}; display: flex; justify-content: center; align-items: flex-start; gap: {36 if wide else 24}px">{stage}</div>
<div class="wt" style="{d}"><div><h3 style="margin: 0; font-size: 24px; font-weight: 600; letter-spacing: -0.024em; line-height: 1.25">{name}</h3><p style="{BODY}; color: {INK}; font-weight: 500">{role}</p></div><p style="{BODY}; color: {MUT}">{desc}</p><div style="{"margin-top: -9px" if wide else "margin-top: -6px"}">{link("#"+slug,f'Projeyi inceleyin<span style="position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%)">: {name}</span>')}</div></div></article>'''
WORKS=sec("works","wr","#fff",f'''
<div style="display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: space-between; gap: 16px 40px"><div style="display: flex; flex-direction: column; gap: 14px; max-width: 640px"><h2 id="wr" style="{H2}">Seçili projeler</h2><p style="margin: 0; font-size: 20px; line-height: 1.45; letter-spacing: -0.012em; color: {MUT}; text-wrap: pretty">Uçtan uca tasarlanıp geliştirilen mobil uygulamalar ve web platformları.</p></div>{link("#projects","Tüm projeleri inceleyin")}</div>
<div class="wk" style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 72px 24px">
{work("fitnlit","Fit&amp;Lit","Sıfırdan tasarım ve geliştirme","Antrenman programlarını, öğünleri, vücut ölçülerini ve günlük hedefleri takip etmek için bir fitness ve beslenme uygulaması.",ph("fl2","Fit&amp;Lit egzersiz oynatıcısı",252,92,"p1")+ph("fl0","Fit&amp;Lit ana ekranı",252,52)+ph("fl1","Fit&amp;Lit beslenme ekranı",252,92,"p3"),520,"radial-gradient(70% 90% at 50% 100%, #CFC4FF, #ECE8FF 62%, #F3F1FF)",True)}
{work("actio","Actio","Uçtan uca tasarım ve geliştirme · 100+ etkinlikte kullanıldı","Etkinliklere katılmak, hatırlatma almak, paylaşım ve anketlere katılmak için bir etkinlik uygulaması.",ph("actio","Actio karşılama ekranı",226,56)+ph("ac1","Actio etkinlik ayrıntıları",226,112),460,"radial-gradient(90% 90% at 50% 100%, #B5E0FB, #E1F2FD 62%, #ECF7FE)",False)}
{work("quartiers","Quartiers","Uygulama, backend ve mağaza yayını","Cihazları kontrol etmek, enerji kullanımını takip etmek ve hizmet talep etmek için bir akıllı ev ve tesis uygulaması.",ph("qu0","Quartiers ana ekranı",226,112)+ph("qu2","Quartiers ev kontrol ekranı",226,56),460,"radial-gradient(90% 90% at 50% 100%, #C0DCC6, #E4EFE6 62%, #EFF5F0)",False)}
{work("jourlay","Jourlay","Uçtan uca tasarım ve geliştirme · 700+ ilan","İlanları aramak, müsaitliği görmek ve kartla ya da taksitle çevrimiçi rezervasyon yapmak için çok dilli bir villa kiralama platformu.",f'<img class="jv" src="{U("jvilla")}" alt="Jourlay villa sayfası" style="width: 860px; height: auto; flex: none; margin-top: 52px; border-radius: 12px; box-shadow: 0 0 0 1px rgba(0,0,0,.08), 0 24px 60px rgba(90,45,10,.2)">',520,"radial-gradient(70% 90% at 50% 100%, #FFCFA6, #FFEBD9 62%, #FFF3E8)",True)}
</div>''')
# ---- contact
FI="width: 100%; box-sizing: border-box; border: 1px solid #C7C7CC; border-radius: 12px; background: #fff; color: #1D1D1F; font: inherit; font-size: 16px; letter-spacing: -0.008em; padding: 0 16px"
fl=lambda i,l,e:f'<div style="display: flex; flex-direction: column; gap: 8px"><label for="{i}" style="font-size: 15px; font-weight: 550; letter-spacing: -0.008em">{l}</label>{e}</div>'
cl=lambda h,x:f'<a href="{h}" style="color: {INK}; text-decoration: none; font-size: 16px; font-weight: 500; letter-spacing: -0.01em; min-height: 44px; display: flex; align-items: center; justify-content: space-between; border-bottom: 1px solid {LN}; padding: 4px 0">{x}{ARR}</a>'
CONT=sec("contact","co","#F5F5F7",f'''<div class="cn" style="display: grid; grid-template-columns: 5fr 6fr; gap: 56px 80px; align-items: start">
<div style="display: flex; flex-direction: column; gap: 44px"><div style="display: flex; flex-direction: column; gap: 16px"><h2 id="co" style="{H2}">Projeniz hakkında konuşalım.</h2><p style="margin: 0; font-size: 20px; line-height: 1.45; letter-spacing: -0.012em; color: {MUT2}; text-wrap: pretty">Fikrinizi ve ihtiyaçlarınızı paylaşın, size uygun yol haritasını birlikte çıkaralım.</p></div>
<div style="border-top: 1px solid {LN}">{cl("mailto:erinc.polat@gmail.com","erinc.polat@gmail.com")}{cl("https://www.linkedin.com/in/erinç-polat-4bb7bb192","LinkedIn")}{cl("https://www.instagram.com/erincpolat","Instagram")}{cl("https://github.com/epolat-github","GitHub")}{cl("#ozgecmis","Kurucunun özgeçmişi")}</div></div>
<form class="fm" aria-labelledby="co" style="background: #fff; border-radius: 24px; padding: 36px; display: flex; flex-direction: column; gap: 22px">
{fl("n","İsim",f'<input id="n" type="text" autocomplete="name" placeholder="İsminiz" style="{FI}; height: 52px">')}
{fl("e","E-posta adresi",f'<input id="e" type="email" autocomplete="email" placeholder="E-posta adresiniz" style="{FI}; height: 52px">')}
{fl("m","Mesaj",f'<textarea id="m" rows="6" placeholder="Ne geliştiriyorsunuz, hangi konuda desteğe ihtiyacınız var?" style="{FI}; padding: 14px 16px; line-height: 1.5; resize: vertical; display: block"></textarea>')}
<button type="button" style="align-self: flex-start; background: #3CCF91; color: #fff; border: 0; font: inherit; font-size: 16px; font-weight: 550; letter-spacing: -0.01em; min-height: 48px; padding: 0 26px; border-radius: 999px; cursor: pointer">Mesaj gönderin</button></form></div>''')
fa=lambda h,x:f'<a href="{h}" style="color: inherit; text-decoration: none; display: inline-flex; align-items: center; min-height: 44px">{x}</a>'
FOOT=f'''<footer style="background: #000; color: #A1A1A6; font-size: 14px"><div style="max-width: 1168px; box-sizing: border-box; margin: 0 auto; padding: 56px 24px 32px; display: flex; flex-direction: column; gap: 36px"><div style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 20px 40px"><img src="{U("logo")}" alt="Polat Software" style="width: 112px; height: auto; filter: brightness(0) invert(1)"><nav aria-label="Alt menü" style="display: flex; flex-wrap: wrap; gap: 0 26px; color: #F5F5F7">{"".join(fa(*n) for n in NAV)}</nav></div><div style="border-top: 1px solid rgba(255,255,255,.14); padding-top: 14px; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 4px 40px"><p style="margin: 0">© 2027 Polat Software. Tüm hakları saklıdır.</p><div style="display: flex; flex-wrap: wrap; gap: 0 26px">{fa("#gizlilik","Gizlilik politikası")}{fa("#cerez","Çerez ayarları")}</div></div></div></footer>'''
CSS='''input::placeholder,textarea::placeholder{color:#6E6E73;opacity:1}
@media(max-width:860px){.nv{display:none!important}.mn{display:flex!important}.sec{padding:72px 24px!important;gap:44px!important}.cap,.pc,.wk,.cn{grid-template-columns:minmax(0,1fr)!important}.pc{grid-template-rows:none!important}.c1{grid-row:auto!important;height:490px}.ct{padding:28px 24px 0!important}.sh{width:calc(100% - 48px)!important;margin:0 24px 32px!important}.c3 img{margin:0 0 30px 24px!important}.wk{gap:52px!important}.wd{grid-column:auto!important}.wt{display:flex!important;flex-direction:column!important;gap:10px!important}.wt>div:last-child{margin-top:-6px!important}.st{height:350px!important;gap:16px!important}.st .p1,.st .p3{display:none}.st img{width:210px!important;margin-top:44px!important}.hf .st img{width:172px!important}.hf .st img:nth-child(2){margin-top:80px!important}.st .jv{width:560px!important;margin:44px 0 0 24px!important}.wd .st:has(.jv){justify-content:flex-start!important}.fm{padding:28px 24px!important}.hr{min-height:0!important}}
@media(max-width:480px){.hf .st{gap:12px!important}.hf .st img{width:147px!important}.hf .st{height:310px!important}}
</style>'''
def mk(f,title,w,h):
    x=t.replace("<title>Geçiş A, beyaza kesim</title>",f"<title>{title}</title>")
    x=re.sub(r"@media\(max-width:860px\)\{\.sec\{.*\n</style>",lambda m:CSS,x); assert ".nv{" in x
    x=re.sub(r"<header.*?</header>",lambda m:HEAD,x,flags=re.S)
    a="Web ve mobil ürünleri tasarlıyor, geliştiriyor ve yayına alıyorum."; assert a in x
    x=x.replace(a,"Polat Software web ve mobil ürünler tasarlar, geliştirir ve yayına alır.").replace("max-width: 620px; font-size: 20px","max-width: 680px; font-size: 20px")
    x=x.replace("inset(-160px -600px 0 -600px)","inset(-160px -600px 2px -600px)").replace("bottom: -4px; height: 204px","bottom: 0; height: 204px").replace("#000 96%","#000 92%")
    x=re.sub(r'<section id="about".*</section>',lambda m:ABOUT+PROC+WORKS+CONT+FOOT,x,flags=re.S)
    x=re.sub(r'"width":1280,"height":\d+',f'"width":{w},"height":{h}',x)
    a='<div style="min-height: 840px'; assert a in x
    x=x.replace(a,'<div class="hr" style="min-height: 840px')
    open(R+f,"w").write(x)
    v=re.sub(r"<[^>]+>"," ",x.split("</helmet>")[1].split("</x-dc>")[0])
    print(f,re.findall(r"\w+(?:yorum|ıyorum|[ae]y[ıi]m|d[ıi]m)\b|\b[Bb]en\b|\b[Bb]iz\b",v))
import sys
D,M=(json.load(open(S+"hh.json")) if len(sys.argv)>1 else (6000,9000))
mk("Tum-sayfa-Kurumsal.dc.html","Tüm sayfa, kurumsal dil",1280,D);mk("Tum-sayfa-Kurumsal-telefon.dc.html","Tüm sayfa, telefon",390,M)
