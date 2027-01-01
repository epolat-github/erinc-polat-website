S="/private/tmp/claude-501/s/833519749587/scratchpad/"
exec(open(S+"gen4.py").read().split("# 1 YAKIN PLAN")[0])
page0=page
def page(f,*a,**k):
    page0(f,*a,**k);t=open(R+f).read()
    t=t.replace("family=Mona+Sans:wdth,wght@75..125,200..900","family=Inter:opsz,wght@14..32,400..700").replace("'Mona Sans', sans-serif","Inter, system-ui, sans-serif; font-optical-sizing: auto; -webkit-font-smoothing: antialiased")
    open(R+f,"w").write(t)
def bar(c,line,bg,flt="none",cta="#3CCF91"):
    L="".join(f'<a href="{h}" style="color: inherit; text-decoration: none; display: flex; align-items: center; min-height: 44px">{x}</a>' for h,x in(("#about","Hakkımda"),("#process","Süreç"),("#works","Projeler"),("#contact","İletişim")))
    return f'<header style="position: relative; z-index: 4; border-bottom: 1px solid {line}; background: {bg}; color: {c}"><div style="max-width: 1168px; box-sizing: border-box; margin: 0 auto; padding: 8px 24px; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 0 28px; font-size: 14px; font-weight: 450"><img src="{U("logo")}" alt="Polat Software" style="width: 88px; height: auto; filter: {flt}"><nav aria-label="Ana menü" style="display: flex; flex-wrap: wrap; gap: 0 26px">{L}</nav></div></header>'
H1="margin: 0; font-weight: 600; letter-spacing: -0.035em; line-height: 1.06; text-wrap: balance"
def pill(x,h="#contact",r=999): return f'<a href="{h}" style="background: #3CCF91; color: #fff; text-decoration: none; font-size: 16px; font-weight: 550; letter-spacing: -0.01em; min-height: 44px; padding: 0 22px; border-radius: {r}px; display: inline-flex; align-items: center">{x}</a>'
def more(c,x="Projeleri inceleyin"): return f'<a href="#works" style="color: {c}; text-decoration: none; font-size: 16px; font-weight: 500; letter-spacing: -0.01em; min-height: 44px; display: inline-flex; align-items: center; gap: 6px">{x}<svg aria-hidden="true" width="7" height="12" viewBox="0 0 7 12" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M1 1l5 5-5 5"></path></svg></a>'
SUB="Web ve mobil ürünleri tasarlıyor, geliştiriyor ve yayına alıyorum."
def laptop(inner,w): return f'''<div style="width: {w}; position: relative"><div style="margin: 0 7.5%; padding: 1.1% 1.1% 1.5%; border-radius: 2.6% / 4% 4% 0 0; border-radius: 18px 18px 0 0; background: #0A0A0C; box-shadow: inset 0 0 0 1px #3A3B40, 0 0 0 1px #B9BDC4"><div style="aspect-ratio: 1.6; overflow: hidden; border-radius: 6px 6px 0 0; background: #fff">{inner}</div></div><div aria-hidden="true" style="height: 15px; border-radius: 2px 2px 14px 14px; background: linear-gradient(#E9EBEE, #C3C7CD 55%, #8E939B); position: relative"><div style="position: absolute; left: 50%; top: 0; width: 15%; height: 6px; transform: translateX(-50%); border-radius: 0 0 7px 7px; background: linear-gradient(90deg, #9EA3AA, #CDD0D5 20% 80%, #9EA3AA)"></div></div></div>'''
JV=vid("jour","Jourlay sitesi","width: 100%; height: 100%; object-fit: cover; object-position: top")

# 1 DIZILIM
def prod(w,obj,n,d,cl): return f'<a href="#works" class="{cl}" style="width: {w}; flex: none; display: flex; flex-direction: column; align-items: center; text-decoration: none; color: #1D1D1F"><span style="display: block; width: 100%; position: relative"><span aria-hidden="true" style="position: absolute; left: 4%; right: 4%; bottom: -12px; height: 24px; border-radius: 50%; background: rgba(29,29,31,.28); filter: blur(13px)"></span><span style="position: relative; display: block">{obj}</span></span><span style="margin-top: 34px; font-size: 17px; font-weight: 600; letter-spacing: -0.015em">{n}</span><span style="margin-top: 4px; font-size: 15px; color: #6E6E73; white-space: nowrap">{d}</span></a>'
pimg=lambda k,a:f'<img src="{U(k)}" alt="{a}" style="display: block; width: 100%; height: auto; border-radius: 15.5% / 7.4%">'
page("Sade-1-Dizilim.dc.html","Dizilim",800,f'''{bar("#1D1D1F","rgba(0,0,0,.08)","rgba(255,255,255,.8)")}
<main style="flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: space-between; gap: 44px; padding: 52px 24px 34px">
<div style="display: flex; flex-direction: column; align-items: center; text-align: center; gap: 14px"><h1 style="{H1}; font-size: clamp(40px, 5vw, 72px)">Fikrinizden çalışan ürüne.</h1><p style="margin: 0; max-width: 620px; font-size: 20px; line-height: 1.45; letter-spacing: -0.012em; color: #6E6E73">{SUB}</p><div style="display: flex; flex-wrap: wrap; justify-content: center; gap: 4px 26px; margin-top: 8px">{pill("Projenizi anlatın")}{more("#1D1D1F")}</div></div>
<div class="row" style="display: flex; align-items: flex-end; justify-content: center; gap: 60px; width: 100%">
{prod("178px",pimg("fl0","Fit&amp;Lit uygulaması"),"Fit&amp;Lit","Fitness ve beslenme","a")}
{prod("min(640px, 88vw)",laptop(JV,"100%"),"Jourlay","Villa kiralama ve rezervasyon","b")}
{prod("178px",pimg("actio","Actio uygulaması"),"Actio","Etkinlik uygulaması","c")}
</div></main>''',root="background: linear-gradient(#FFFFFF, #F5F5F7 62%)",css="@media(max-width:1040px){.row{flex-wrap:wrap;gap:48px 32px!important}.b{order:-1}.a,.c{width:150px!important}}")

# 2 PANO
LN="rgba(255,255,255,.08)"
P=[("Fit&Lit","Mobil","#8B7CFF","Sıfırdan tasarım ve geliştirme",["React Native","Expo","TypeScript"],"","Antrenman, öğün, vücut ölçüsü ve günlük hedef takibi.",["fl0","fl1","fl2"]),
("Actio","Mobil","#3DB8FF","Uçtan uca tasarım ve geliştirme",["React Native","Expo","SQLite"],"100+ etkinlikte kullanıldı","Etkinliklere katılım, hatırlatma, paylaşım ve anketler.",["actio","ac0","ac1"]),
("Quartiers","Mobil","#6FAF8C","Uygulama, backend ve mağaza yayını",["React Native","Expo","Node.js"],"","Akıllı ev cihazları, enerji takibi ve hizmet talepleri.",["qu0","qu1","qu2"]),
("Jourlay","Web","#FF8A3D","Uçtan uca tasarım ve geliştirme",["Next.js","Payload CMS","PostgreSQL"],"700+ ilan","Villa arama, müsaitlik ve kartla ya da taksitle rezervasyon.",[]),
("Atölye Ankara","Web","#5B8DEF","Tasarım ve geliştirme",["Gatsby","Strapi"],"","Gençlere ücretsiz FabLab ve teknoloji eğitimi sunan projenin sitesi.",["atolye"]),
("Zeynep Dikdüş","Web","#D9D9DE","",["Next.js","CMS"],"","Kendi çizimleri üzerine tasarlanan kişisel web sitesi.",["zeynep"])]
data=json.dumps([dict(n=a,g=b,c=c,r=r,s=s,h=h,d=d,a=(U(i[0]) if len(i)==3 else ""),b=(U(i[1]) if len(i)==3 else ""),e=(U(i[2]) if len(i)==3 else ""),w=(U(i[0]) if len(i)==1 else "")) for a,b,c,r,s,h,d,i in P],ensure_ascii=False)
side=lambda l,t:f'<div style="display: flex; flex-direction: column; gap: 1px"><span style="font-size: 13px; color: #8A8F98; padding: 0 10px 7px">{t}</span><sc-for list="{{{{{l}}}}}" as="p" hint-placeholder-count="3"><button type="button" onClick="{{{{p.pick}}}}" aria-pressed="{{{{p.on}}}}" style="appearance: none; border: 0; font: inherit; font-size: 14px; font-weight: 500; letter-spacing: -0.01em; text-align: left; cursor: pointer; min-height: 34px; padding: 0 10px; border-radius: 7px; display: flex; align-items: center; gap: 10px; background: {{{{p.bg}}}}; color: {{{{p.fg}}}}"><span aria-hidden="true" style="width: 9px; height: 9px; border-radius: 3px; background: {{{{p.c}}}}; flex: none"></span>{{{{p.n}}}}</button></sc-for></div>'
fld=lambda t,v:f'<div style="display: flex; flex-direction: column; gap: 5px"><span style="font-size: 13px; color: #8A8F98">{t}</span>{v}</div>'
pp=lambda k,mt:f'<img src="{{{{x.{k}}}}}" alt="" style="width: 27.5%; height: auto; display: block; margin-top: {mt}px; border-radius: 4.3% / 2%">'
page("Sade-2-Pano.dc.html","Pano",800,f'''{bar("#D0D6E0",LN,"rgba(8,9,10,.8)",WHITE)}
<main style="flex: 1; display: flex; flex-direction: column; gap: 44px; max-width: 1168px; width: 100%; margin: 0 auto; box-sizing: border-box; padding: 60px 24px 0">
<div style="display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: space-between; gap: 24px 40px"><h1 style="{H1}; font-weight: 550; font-size: clamp(36px, 4.2vw, 56px); color: #F7F8F8">Fikrinizden çalışan ürüne.<br><span style="color: #8A8F98">Tasarım, geliştirme, yayın ve sonrası.</span></h1>{pill("Projenizi anlatın",r=9)}</div>
<div class="pn" style="position: relative; flex: 1; min-height: 510px; display: flex; border: 1px solid rgba(255,255,255,.11); border-bottom: 0; border-radius: 14px 14px 0 0; background: #0F1011; overflow: hidden; box-shadow: 0 -40px 120px -40px rgba(190,205,255,.13), inset 0 1px 0 rgba(255,255,255,.07)">
<div class="sd" style="width: 188px; flex: none; box-sizing: border-box; padding: 18px 10px; display: flex; flex-direction: column; gap: 22px; border-right: 1px solid {LN}">{side("mob","Mobil uygulamalar")}{side("web","Web siteleri")}</div>
<div style="flex: 1; min-width: 0; display: flex; flex-direction: column"><div style="height: 50px; flex: none; display: flex; align-items: center; gap: 9px; padding: 0 20px; border-bottom: 1px solid {LN}; font-size: 14px; font-weight: 500; color: #F7F8F8"><span style="color: #8A8F98; font-weight: 450">{{{{x.g}}}}</span><span aria-hidden="true" style="color: #5A5F68">/</span>{{{{x.n}}}}</div>
<div style="flex: 1; position: relative; overflow: hidden; background: radial-gradient(90% 75% at 50% 0, #1E2024, #0F1011)">
<sc-if value="{{{{isV}}}}" hint-placeholder-val="{{{{true}}}}"><div style="position: absolute; left: 28px; right: 28px; top: 28px; border-radius: 10px; overflow: hidden; box-shadow: 0 0 0 1px rgba(255,255,255,.1), 0 24px 60px rgba(0,0,0,.5)">{vid("jour","Jourlay sitesi","width: 100%; height: auto")}</div></sc-if>
<sc-if value="{{{{isW}}}}" hint-placeholder-val="{{{{false}}}}"><div style="position: absolute; left: 28px; right: 28px; top: 28px; border-radius: 10px; overflow: hidden; box-shadow: 0 0 0 1px rgba(255,255,255,.1), 0 24px 60px rgba(0,0,0,.5)"><img src="{{{{x.w}}}}" alt="{{{{x.n}}}}" style="display: block; width: 100%; height: auto"></div></sc-if>
<sc-if value="{{{{isP}}}}" hint-placeholder-val="{{{{false}}}}"><div style="position: absolute; left: 28px; right: 28px; top: 34px; display: flex; justify-content: center; gap: 5%">{pp("a",0)}{pp("b",0)}{pp("e",0)}</div></sc-if>
</div></div>
<div class="pr" style="width: 228px; flex: none; box-sizing: border-box; padding: 20px 20px; border-left: 1px solid {LN}; display: flex; flex-direction: column; gap: 22px; font-size: 14px; line-height: 1.45; color: #E3E5E9; letter-spacing: -0.006em">
<div style="display: flex; flex-direction: column; gap: 8px"><span style="font-size: 19px; font-weight: 600; letter-spacing: -0.02em; color: #F7F8F8">{{{{x.n}}}}</span><span style="color: #A5AAB3">{{{{x.d}}}}</span></div>
<sc-if value="{{{{hasR}}}}" hint-placeholder-val="{{{{true}}}}">{fld("Rolüm","<span>{{x.r}}</span>")}</sc-if>
<sc-if value="{{{{hasH}}}}" hint-placeholder-val="{{{{true}}}}">{fld("Ölçek","<span>{{x.h}}</span>")}</sc-if>
{fld("Teknoloji",'<div style="display: flex; flex-wrap: wrap; gap: 6px; padding-top: 2px"><sc-for list="{{x.s}}" as="q" hint-placeholder-count="3"><span style="border: 1px solid rgba(255,255,255,.13); border-radius: 6px; padding: 3px 8px; font-size: 13px">{{q}}</span></sc-for></div>')}
</div>
<div aria-hidden="true" style="position: absolute; left: 0; right: 0; bottom: 0; height: 90px; background: linear-gradient(rgba(8,9,10,0), #08090A); pointer-events: none"></div>
</div></main>''',root="background: #08090A; color: #F7F8F8",css="body{background:#08090A}\n@media(max-width:860px){.pn{flex-direction:column;border-bottom:1px solid rgba(255,255,255,.11)!important;border-radius:14px!important;margin-bottom:32px}.sd,.pr{width:100%!important;border:0!important}.pn>div:nth-child(2){min-height:330px}.pr{padding-bottom:60px!important}}",
state="state = { i: 3 };",js=f'''const P = {data};
const x = P[this.state.i]; const it = P.map((p, k) => ({{ n: p.n, c: p.c, g: p.g, on: k === this.state.i, bg: k === this.state.i ? 'rgba(255,255,255,.08)' : 'transparent', fg: k === this.state.i ? '#F7F8F8' : '#B4B9C2', pick: () => this.setState({{ i: k }}) }}));
return {{ yes, play, x, mob: it.filter((p) => p.g === 'Mobil'), web: it.filter((p) => p.g === 'Web'), isV: x.n === 'Jourlay', isW: !!x.w, isP: !!x.a, hasR: !!x.r, hasH: !!x.h }};''')

# 3 TEK ISIK
page("Sade-3-Tek-isik.dc.html","Tek ışık",800,f'''<div aria-hidden="true" style="position: absolute; left: 50%; top: 300px; width: 1100px; height: 760px; margin-left: -550px; background: radial-gradient(closest-side, rgba(112,82,255,.42), rgba(70,48,190,.16) 55%, rgba(0,0,0,0)); pointer-events: none"></div>
{bar("#F5F5F7","rgba(255,255,255,.1)","rgba(0,0,0,.6)",WHITE)}
<main style="position: relative; flex: 1; display: flex; flex-direction: column; align-items: center; gap: 46px; padding: 60px 24px 0">
<div style="display: flex; flex-direction: column; align-items: center; text-align: center; gap: 14px"><h1 style="{H1}; font-size: clamp(40px, 5vw, 72px); color: #F5F5F7">Fikrinizden çalışan ürüne.</h1><p style="margin: 0; max-width: 620px; font-size: 20px; line-height: 1.45; letter-spacing: -0.012em; color: #A1A1A6">{SUB}</p><div style="display: flex; flex-wrap: wrap; justify-content: center; gap: 4px 26px; margin-top: 8px">{pill("Projenizi anlatın")}{more("#F5F5F7")}</div></div>
<div class="tr" style="position: relative; width: 100%; max-width: 1120px; height: 476px; display: flex; justify-content: center; clip-path: inset(-120px -400px 0 -400px)">
<img class="l" src="{U("fl2")}" alt="" style="position: absolute; left: 50%; top: 92px; width: 300px; height: auto; margin-left: -452px; border-radius: 15.5% / 7.4%; filter: brightness(.42)">
<img class="r" src="{U("fl1")}" alt="" style="position: absolute; left: 50%; top: 92px; width: 300px; height: auto; margin-left: 152px; border-radius: 15.5% / 7.4%; filter: brightness(.42)">
<img class="m" src="{U("fl0")}" alt="Fit&amp;Lit uygulamasının ana ekranı" style="position: relative; width: 384px; height: 797px; flex: none; border-radius: 60px; box-shadow: 0 0 0 1px rgba(200,188,255,.35), 0 0 90px rgba(96,64,255,.45)">
<div aria-hidden="true" style="position: absolute; left: -400px; right: -400px; bottom: 0; height: 190px; background: linear-gradient(rgba(0,0,0,0), rgba(0,0,0,.86) 62%, #000)"></div>
<p style="position: absolute; left: 0; right: 0; bottom: 24px; margin: 0; text-align: center; font-size: 15px; line-height: 1.45; color: #A1A1A6"><span style="color: #F5F5F7; font-weight: 600">Fit&amp;Lit</span>&nbsp;&nbsp;Fitness ve beslenme uygulaması</p>
</div></main>''',root="background: #000; color: #F5F5F7",css="body{background:#000}\n@media(max-width:860px){.l,.r{display:none!important}.m{width:300px!important;height:623px!important;border-radius:47px!important}}")

# 3B / 3C: same light, different products
def glow(x,c,w=760): return f'<div aria-hidden="true" style="position: absolute; left: calc(50% + {x}px); top: 40px; width: {w}px; height: 640px; margin-left: -{w//2}px; background: radial-gradient(closest-side, {c}, rgba(0,0,0,0)); pointer-events: none"></div>'
def nm(n,d,cl="",st=""): return f'<p class="{cl}" style="margin: 0; text-align: center; font-size: 15px; line-height: 1.4; color: #A1A1A6; {st}"><span style="color: #F5F5F7; font-weight: 600">{n}</span><br>{d}</p>'
def tek(f,title,stage,caps,css):
    page(f,title,800,f'''{bar("#F5F5F7","rgba(255,255,255,.1)","rgba(0,0,0,.6)",WHITE)}
<main style="position: relative; flex: 1; display: flex; flex-direction: column; align-items: center; gap: 42px; padding: 50px 24px 0">
<div style="position: relative; z-index: 2; display: flex; flex-direction: column; align-items: center; text-align: center; gap: 14px"><h1 style="{H1}; font-size: clamp(40px, 5vw, 72px); color: #F5F5F7">Fikrinizden çalışan ürüne.</h1><p style="margin: 0; max-width: 620px; font-size: 20px; line-height: 1.45; letter-spacing: -0.012em; color: #A1A1A6">{SUB}</p><div style="display: flex; flex-wrap: wrap; justify-content: center; gap: 4px 26px; margin-top: 8px">{pill("Projenizi anlatın")}{more("#F5F5F7")}</div></div>
<div class="tr" style="position: relative; width: 100%; max-width: 1120px; height: 462px; clip-path: inset(-160px -600px 0 -600px)">{stage}
<div aria-hidden="true" style="position: absolute; z-index: 3; left: -600px; right: -600px; bottom: -4px; height: 204px; background: linear-gradient(rgba(0,0,0,0), rgba(0,0,0,.88) 60%, #000 96%)"></div>
<div class="cp" style="position: absolute; z-index: 4; left: 50%; bottom: 22px; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); {caps}</div>
</div></main>''',root="background: #000; color: #F5F5F7",css="body{background:#000}\n"+css)
def ph3(k,a,x,y,w,rim,lit,cl,z=1): return f'<img class="{cl}" src="{U(k)}" alt="{a}" style="position: absolute; z-index: {z}; left: calc(50% + {x}px); top: {y}px; width: {w}px; height: auto; margin-left: -{w//2}px; border-radius: 15.5% / 7.4%; box-shadow: 0 0 0 1px {rim[0]}, 0 0 80px {rim[1]}; filter: brightness({lit})">'
VI=("rgba(200,188,255,.35)","rgba(96,64,255,.42)");TE=("rgba(150,230,210,.28)","rgba(40,170,140,.28)");BL=("rgba(160,215,255,.28)","rgba(30,140,255,.30)")
z2=lambda s:f'<div style="position: absolute; inset: 0">{s}</div>'
tek("Sade-3b-Uc-urun.dc.html","Tek ışık, üç uygulama",
 glow(-330,"rgba(36,160,130,.30)")+glow(330,"rgba(30,130,240,.30)")+glow(0,"rgba(104,74,255,.42)",900)+ph3("qu2","Quartiers uygulaması",-345,70,316,TE,.78,"l")+ph3("actio","Actio uygulaması",345,70,316,BL,.78,"r")+ph3("fl0","Fit&amp;Lit uygulaması",0,0,372,VI,1,"m",2),
 f'width: 1036px; margin-left: -518px">{nm("Quartiers","Akıllı ev ve tesis","s")}{nm("Fit&amp;Lit","Fitness ve beslenme")}{nm("Actio","Etkinlik uygulaması","s")}',
 "@media(max-width:1100px){.l{margin-left:-90px!important}.r{margin-left:-226px!important}}\n@media(max-width:860px){.m{width:232px!important;margin-left:-116px!important}.l,.r{width:196px!important;top:54px!important}.l{left:0!important;margin-left:-70px!important}.r{left:auto!important;right:-70px!important;margin:0!important}.tr{height:400px!important}.cp{width:100%!important;margin:0!important;left:0!important}.cp p{font-size:13px!important}}")
tek("Sade-3c-Web-ve-mobil.dc.html","Tek ışık, web ve mobil",
 glow(-380,"rgba(104,74,255,.36)")+glow(380,"rgba(30,130,240,.32)")+glow(0,"rgba(90,170,230,.26)",1100)+f'<div class="w" style="position: absolute; left: 50%; top: 0; width: 780px; margin-left: -390px; border-radius: 14px; overflow: hidden; box-shadow: 0 0 0 1px rgba(200,225,255,.30), 0 0 90px rgba(70,150,230,.34)">{vid("jour","Jourlay sitesi","width: 100%; height: auto")}</div>'+ph3("fl0","Fit&amp;Lit uygulaması",-400,86,262,VI,1,"l",2)+ph3("actio","Actio uygulaması",400,86,262,BL,.94,"r",2),
 f'width: 1200px; margin-left: -600px; max-width: 100vw">{nm("Fit&amp;Lit","Fitness ve beslenme")}{nm("Jourlay","Villa kiralama")}{nm("Actio","Etkinlik uygulaması")}',
 "@media(max-width:1100px){.l{left:0!important;margin-left:0!important}.r{left:auto!important;right:0;margin-left:0!important}.cp{width:100%!important;left:0!important;margin:0!important}}\n@media(max-width:860px){.w{width:calc(100% + 24px)!important;margin-left:0!important;left:-12px!important}.l,.r{width:150px!important;top:120px!important}.tr{height:400px!important}.cp p{font-size:13px!important}}")
