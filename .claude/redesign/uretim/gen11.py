import re,sys
S="/private/tmp/claude-501/s/833519749587/scratchpad/"
src=open(S+"gen8.py").read()
CLOSE='''
B["kapanis"]="494f252c08e85cba872d73388cd5c68d";json.dump(B,open(S+"blobs4.json","w"))
CCSS="""
.cl{position:relative;background:#fff;color:#F5F5F7;view-timeline-name:--cl;view-timeline-axis:block}
.clp{position:relative;overflow:clip;background:#07060D;clip-path:inset(0 max(12px,calc(50% - 560px)) round 28px)}
.cli{position:absolute;inset:-80px;filter:blur(24px) saturate(1.2) brightness(1.3)}
.cli img{display:block;width:100%;height:100%;object-fit:cover}
.cg{position:relative;box-sizing:border-box;max-width:1120px;margin:0 auto;padding:56px;display:grid;grid-template-columns:5fr 6fr;gap:56px 64px}
.cg ::placeholder{color:#C3C2D2}
.cg a:focus-visible,.cg :focus-visible{outline-color:#fff}
.ch input{position:absolute;opacity:0;width:1px;height:1px}
.ch span{display:inline-flex;align-items:center;min-height:44px;box-sizing:border-box;padding:0 16px;border-radius:999px;border:1px solid rgba(255,255,255,.42);font-size:15px;font-weight:500;letter-spacing:-0.008em;cursor:pointer}
.ch span:hover{background:rgba(255,255,255,.1)}
.ch input:checked+span{background:#fff;border-color:#fff;color:#111827}
.ch input:focus-visible+span{outline:3px solid #fff;outline-offset:3px}
@media(max-width:860px){.cg{grid-template-columns:minmax(0,1fr);padding:52px 32px 40px;gap:36px}.lf{display:contents!important}.lk{order:3}.two{grid-template-columns:minmax(0,1fr)!important}.gf{padding:0!important;border:0!important;background:none!important}.ft{flex-direction:column!important;align-items:center!important}}
@media(prefers-reduced-motion:no-preference){@supports(animation-timeline:view()){
.clp{animation:cl-in linear both;animation-timeline:--cl;animation-range:entry 15% entry 85%}
.cli{animation:cl-blur linear both;animation-timeline:--cl;animation-range:entry 15% entry 65%}
.rv{animation:cl-txt linear both;animation-timeline:view();animation-range:cover 4% cover 23%}
.rv:focus-within{animation:none}
}}
@keyframes cl-in{from{clip-path:inset(0 0 round 0px)}}
@keyframes cl-blur{from{filter:blur(0px) saturate(1) brightness(1);transform:scale(1.14)}}
@keyframes cl-txt{from{opacity:0;filter:blur(14px)}}
"""
FI="width: 100%; box-sizing: border-box; border: 1px solid rgba(255,255,255,.42); border-radius: 12px; background: rgba(255,255,255,.07); color: #fff; font: inherit; font-size: 16px; letter-spacing: -0.008em; padding: 0 16px"
LW="rgba(255,255,255,.24)"
cl=lambda h,x:f\'<a href="{h}" style="color: #fff; text-decoration: none; font-size: 16px; font-weight: 500; letter-spacing: -0.01em; min-height: 44px; display: flex; align-items: center; justify-content: space-between; border-bottom: 1px solid {LW}; padding: 4px 0">{x}{ARR}</a>\'
CH="".join(f\'<label><input type="radio" name="konu" value="{x}"><span>{x}</span></label>\' for x in ("Web sitesi","Mobil uygulama","Entegrasyon","Yapay zekâ","Henüz net değil"))
CONT=f\'\'\'<section id="contact" aria-labelledby="co" class="cl"><div class="clp"><div class="cli" aria-hidden="true"><img src="{U("kapanis")}" alt=""></div>
<div aria-hidden="true" style="position: absolute; inset: 0; background: rgba(7,6,13,.42)"></div>
<div class="cg"><div class="lf" style="display: flex; flex-direction: column; justify-content: space-between; gap: 44px"><div class="rv" style="display: flex; flex-direction: column; gap: 16px"><h2 id="co" style="{H2}">Projeniz hakkında konuşalım.</h2><p style="margin: 0; font-size: 20px; line-height: 1.45; letter-spacing: -0.012em; color: #E4E3EE; text-wrap: pretty">{L["contact_header"]["subtitle"]}</p></div>
<div class="rv lk" style="border-top: 1px solid {LW}">{cl("mailto:erinc.polat@gmail.com","erinc.polat@gmail.com")}{cl("https://www.linkedin.com/in/erinç-polat-4bb7bb192","LinkedIn")}{cl("https://www.instagram.com/erincpolat","Instagram")}{cl("https://github.com/epolat-github","GitHub")}{cl("#ozgecmis","Özgeçmişim")}</div></div>
<form class="gf rv" aria-labelledby="co" style="background: rgba(10,9,20,.46); border: 1px solid rgba(255,255,255,.14); border-radius: 20px; padding: 30px; display: flex; flex-direction: column; gap: 20px">
<fieldset class="ch" style="border: 0; margin: 0; padding: 0; min-width: 0"><legend style="padding: 0; margin-bottom: 10px; font-size: 15px; font-weight: 550; letter-spacing: -0.008em">Ne geliştirmek istiyorsunuz?</legend><div style="display: flex; flex-wrap: wrap; gap: 8px">{CH}</div></fieldset>
<div class="two" style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 20px 14px">{fl("n","İsim",f\'<input id="n" type="text" autocomplete="name" placeholder="İsminiz" style="{FI}; height: 50px">\')}
{fl("e","E-posta adresi",f\'<input id="e" type="email" autocomplete="email" placeholder="E-posta adresiniz" style="{FI}; height: 50px">\')}</div>
{fl("m","Mesaj",f\'<textarea id="m" rows="4" placeholder="Ne geliştiriyorsunuz, hangi konuda desteğe ihtiyacınız var?" style="{FI}; padding: 13px 16px; line-height: 1.5; resize: vertical; display: block"></textarea>\')}
<button type="button" style="align-self: flex-start; background: #3CCF91; color: #fff; border: 0; font: inherit; font-size: 16px; font-weight: 550; letter-spacing: -0.01em; min-height: 48px; padding: 0 26px; border-radius: 999px; cursor: pointer">Mesaj gönderin</button></form></div></div></section>\'\'\'
FOOT=f\'\'\'<footer style="background: #fff; color: #6E6E73; font-size: 14px"><div class="ft" style="max-width: 1168px; box-sizing: border-box; margin: 0 auto; padding: 26px 24px 28px; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 0 32px"><p style="margin: 0">© 2027 Erinç Polat. Tüm hakları saklıdır.</p><div style="display: flex; flex-wrap: wrap; gap: 0 26px">{fa("#cerez","Çerez ayarları")}{fa("#gizlilik","Gizlilik politikası")}</div></div></footer>\'\'\'
exec(open(S+"proc.py").read(),globals())
CSS=CSS.replace("</style>",CCSS+"</style>")
'''
src=src.replace('exec(compile(s,"g","exec"))','s=s.replace("def mk(f,title,w,h):",CLOSE+"def mk(f,title,w,h):").replace(\'"body{background:#F5F5F7}"\',"")\nexec(compile(s,"g","exec"))')
exec(compile(src,"g8","exec"))
for f in ("Tum-sayfa.dc.html","Tum-sayfa-telefon.dc.html"):
    x=open(R+f).read().replace("body{background:#F5F5F7}","body{background:#fff}");open(R+f,"w").write(x)
x=open(R+"Tum-sayfa.dc.html").read()
art=re.findall(r'<article class="wd".*?</article>',x,re.S)[-1];con=re.search(r'<section id="contact".*?</section>',x,re.S).group(0);foo=re.search(r'<footer.*?</footer>',x,re.S).group(0)
x=x.replace("<title>Tüm sayfa</title>","<title>İletişim</title>")
a,b=x.split("</helmet>",1);tail=b[b.index("</x-dc>"):]
x=a+'</helmet>\n<div class="scr" tabindex="0" aria-label="Kaydırma alanı" style="height: 800px; overflow-y: auto; overscroll-behavior: contain; background: #fff; color: #1D1D1F; font-family: Inter, system-ui, sans-serif; font-optical-sizing: auto; -webkit-font-smoothing: antialiased"><div style="max-width: 1168px; box-sizing: border-box; margin: 0 auto; padding: 40px 24px 84px">'+art+'</div>'+con+foo+'</div>\n'+tail
open(R+"Kapanis-kaydirin.dc.html","w").write(re.sub(r'"height":\d+','"height":800',x))
