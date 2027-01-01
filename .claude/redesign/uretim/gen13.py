import re,json
from PIL import Image
S="/private/tmp/claude-501/s/833519749587/scratchpad/";R=S+"c/project/";B=json.load(open(S+"blobs4.json"));U=lambda k:"/_blob/"+B[k]
L=json.load(open("/Users/erincpolat/Desktop/projects/erinc-polat-website/src/locales/tr.json"))["process_section"]
x=open(R+"Tum-sayfa.dc.html").read()
ST=[(L[k+"_card_title"],L[k+"_card_description"]) for k in("design","development","improvement")]
H='Tasarımdan yayına,<br>'+L["title_bold"];H1L='Tasarımdan yayına, '+L["title_bold"]
v=lambda k,a,c="":f'<video class="{c}" src="{U(k+"_v")}" poster="{U(k+"_p")}" autoPlay="{{{{play}}}}" muted="{{{{yes}}}}" loop="{{{{yes}}}}" playsInline="{{{{yes}}}}" aria-label="{a}"></video>'
im=lambda k,a,c="":f'<img class="{c}" src="{U(k)}" alt="{a}">'
# logolari seritten tek tek goster
st=Image.open(S+"img/strip.webp").convert("RGBA").getchannel("A").point(lambda q:255 if q>20 else 0);cols=[q for q in range(st.width) if st.crop((q,0,q+1,132)).getbbox()]
seg=[];s0=p0=cols[0]
for q in cols[1:]:
    if q-p0>80: seg.append((s0,p0));s0=q
    p0=q
seg.append((s0,p0));NM=["Docker","Google Play","Google Analytics","NGINX","Sentry","App Store"];print(seg)
def chip(i,h=46,c=""):
    a,b=seg[i];k=h/132;return f'<span class="chip {c}" role="img" aria-label="{NM[i]}"><i style="width: {round((b-a+4)*k)}px; height: {h}px; background: url({U("strip")}) -{round((a-2)*k)}px 0 / auto {h}px no-repeat"></i></span>'
BASE="""body{margin:0;background:#fff}a{color:inherit}:focus-visible{outline:3px solid #3CCF91;outline-offset:3px}
.scr{height:800px;overflow:hidden auto;font-family:Inter,system-ui,sans-serif;font-optical-sizing:auto;-webkit-font-smoothing:antialiased;color:#1D1D1F;background:#fff}
h2{margin:0;font-weight:600;letter-spacing:-0.036em;line-height:1.08;font-size:clamp(32px,4vw,52px)}h3{margin:0;font-weight:600;letter-spacing:-0.026em;line-height:1.2;font-size:26px}
p{margin:0;font-size:17px;line-height:1.5;letter-spacing:-0.011em;color:#6E6E73;text-wrap:pretty}
img,video{display:block}.wr{max-width:1120px;margin:0 auto;box-sizing:border-box}
.phone{border-radius:15.5% / 7.4%;box-shadow:0 0 0 1px rgba(0,0,0,.14),0 24px 60px rgba(20,16,60,.3);height:auto}
.win{border-radius:12px;box-shadow:0 0 0 1px rgba(0,0,0,.1),0 24px 60px rgba(20,16,60,.2);height:auto}
.chip{display:inline-flex;align-items:center;justify-content:center;background:#fff;border-radius:18px;padding:14px 20px;box-sizing:border-box}.chip i{display:block}
.tile{border-radius:22px;overflow:hidden;position:relative;isolation:isolate}.mul{mix-blend-mode:multiply}
"""
def mk(f,title,css,body,js=""):
    a,b=x.split("</helmet>",1);a=a.replace("<title>Tüm sayfa</title>",f"<title>{title}</title>")
    a=re.sub(r"<style>.*</style>",lambda m:"<style>\n"+BASE+css+"\n</style>",a,flags=re.S);t=b[b.index("</x-dc>"):]
    if js: t=re.sub(r"class Component.*?\n\}\n(?=</script>)",lambda m:js+"\n",t,flags=re.S);assert js in t
    t=re.sub(r'"width":\d+,"height":\d+','"width":1280,"height":800',t)
    open(R+f,"w").write(a+"</helmet>\n"+body+"\n"+t)
steps="".join(f'<li class="s s{i+1}"><h3>{a}</h3><p>{b}</p></li>' for i,(a,b) in enumerate(ST))
ON="@media(prefers-reduced-motion:no-preference){@supports(animation-timeline:view()){%s}}"
STEP=""".s{animation:on linear both,off linear forwards;animation-timeline:--t,--t}
.s1{animation-name:none,off;animation-range:normal,contain 27% contain 34%}.s2{animation-range:contain 30% contain 37%,contain 61% contain 68%}.s3{animation-name:on,none;animation-range:contain 64% contain 71%,normal}"""
KF="@keyframes on{from{opacity:var(--dim)}to{opacity:1}}@keyframes off{from{opacity:1}to{opacity:var(--dim)}}"
# ---------- 1 sabit sahne
mk("Surec-1-Sabit-sahne.dc.html","Sabit sahne",f"""
.tk{{position:relative;height:800px;view-timeline:--t block;--dim:.42}}.g h2{{font-size:clamp(32px,3.5vw,44px)}}.pin{{height:800px;overflow:clip;position:relative}}
.g{{height:100%;padding:0 24px;max-width:1168px;display:grid;grid-template-columns:400px minmax(0,1fr);gap:72px;align-items:center}}
ol{{list-style:none;margin:44px 0 0;padding:0 0 0 26px;position:relative;display:flex;flex-direction:column;gap:30px}}
ol::before,.bar{{content:"";position:absolute;left:0;top:4px;bottom:4px;width:2px;border-radius:2px;background:#E3E3E8}}.bar{{background:#1D1D1F;transform-origin:0 0;transform:scaleY(.3)}}
.s{{display:flex;flex-direction:column;gap:6px}}.s p{{font-size:16px}}.s2,.s3{{opacity:var(--dim)}}
.stg{{position:relative;height:664px;border-radius:32px;overflow:hidden;container-type:size}}.ly{{position:absolute;inset:0;overflow:hidden}}
.l1{{background:linear-gradient(160deg,#D5CBFF,#F1EDFF)}}.l2{{background:linear-gradient(200deg,#FFD2AC,#FFF0E3)}}.l3{{background:#07060D}}.l2,.l3{{clip-path:inset(100% 0 0 0)}}
.l1 .phone{{position:absolute;left:7cqw;top:12cqh;width:40cqw}}.l1 .tile{{position:absolute;right:7cqw;width:39cqw}}.l1 .a{{top:9cqh;height:40cqh;background:#fff}}.l1 .b{{top:52cqh;height:39cqh;background:#E6F0E8}}
.tile>img,.tile>video{{width:100%;height:100%;object-fit:cover}}.a video{{object-position:50% 40%}}
.l2 .win{{position:absolute;left:8cqw;top:13cqh;width:118cqw}}.l2 .phone{{position:absolute;right:8cqw;top:37cqh;width:33cqw}}
.l3 .art{{position:absolute;inset:-60px;filter:blur(22px) saturate(1.2) brightness(1.25)}}.art img{{width:100%;height:100%;object-fit:cover}}
.l3 .win{{position:absolute;left:12cqw;top:9cqh;width:76cqw}}.l3 .q{{position:absolute;left:8cqw;top:30cqh;width:27cqw}}.l3 .r{{position:absolute;right:8cqw;top:30cqh;width:27cqw}}
.lg{{position:absolute;left:0;right:0;bottom:5cqh;display:flex;flex-wrap:wrap;justify-content:center;gap:8px;z-index:3}}.lg .chip{{padding:10px 16px;border-radius:14px}}
@media(max-width:860px){{.g{{grid-template-columns:minmax(0,1fr);grid-template-rows:auto 380px 1fr;gap:22px;padding:44px 20px 0;align-items:start}}.g>div:first-child{{display:contents}}h2{{order:0}}.stg{{order:1;height:380px;border-radius:24px}}ol{{order:2;display:grid;margin:0;padding:0}}ol::before,.bar{{display:none}}.s{{grid-area:1/1}}.tk{{--dim:0}}.lg .chip:nth-child(n+4){{display:none}}}}
"""+ON%(""".tk{height:2700px}.pin{position:sticky;top:0}.bar{animation:bar linear both;animation-timeline:--t;animation-range:contain 0% contain 78%}
.l2,.l3{animation:rv linear both;animation-timeline:--t}.l2{animation-range:contain 25% contain 40%}.l3{animation-range:contain 59% contain 74%}"""+STEP)+KF+"@keyframes bar{from{transform:scaleY(.3)}to{transform:scaleY(1)}}@keyframes rv{from{clip-path:inset(100% 0 0 0 round 32px)}to{clip-path:inset(0 0 0 0 round 0px)}}",
f'''<div class="scr" tabindex="0" aria-label="Süreç"><section class="tk" id="process" aria-labelledby="pr"><div class="pin"><div class="wr g"><div><h2 id="pr">{H}</h2><ol><span class="bar" aria-hidden="true"></span>{steps}</ol></div>
<div class="stg"><div class="ly l1">{v("onbp","Fit&amp;Lit tanıtım ekranları","phone")}<div class="tile a">{v("dial","Fit&amp;Lit ölçü kadranı")}</div><div class="tile b">{im("m_hex","Quartiers ikonları","mul")}</div></div>
<div class="ly l2">{v("jlist","Jourlay villa arama","win")}{v("mealp","Fit&amp;Lit fotoğraftan kalori hesaplama","phone")}</div>
<div class="ly l3"><div class="art">{im("kapanis","")}</div>{im("jvilla","Jourlay villa sayfası","win")}{im("qu2","Quartiers uygulaması","phone q")}{im("actio","Actio uygulaması","phone r")}<div class="lg">{"".join(chip(i,30) for i in(1,5,2,4))}</div></div></div></div></div></section></div>''')
# ---------- 2 taslaktan urune
r=lambda X,Y,W,HH,q=14,e="":f'<rect x="{X}" y="{Y}" width="{W}" height="{HH}" rx="{q}" {e}/>'
ln=lambda a,b,c,d:f'<path d="M{a} {b}L{c} {d}"/>'
days="".join(r(72+95*i,282,48,20,8)+r(80+95*i,338,32,26,8) for i in range(7))
ring="".join(f'<circle cx="{c}" cy="720" r="60"/>'+r(c-32,618,64,20,8)+r(c-24,688,48,18,7)+r(c-28,734,56,18,7) for c in(123,296,469,641))
meal="".join(r(54,y,657,224,20)+r(64,y+12,194,200,16)+ln(64,y+12,258,y+212)+ln(258,y+12,64,y+212)+r(280,y+28,230,26,8)+r(280,y+64,96,20,8)+f'<circle cx="667" cy="{y+45}" r="20"/>'+r(280,y+154,410,9,4)+r(280,y+182,120,18,7)+r(434,y+182,90,18,7)+r(560,y+182,128,18,7) for y in(970,1235))
nav="".join(f'<circle cx="{c}" cy="1446" r="17"/>'+r(c-34,1475,68,15,6) for c in(141,250,359,492,624))
WF=f'''<svg class="wf" viewBox="0 0 760 1577" role="img" aria-label="Aynı ekranın tel çizimi" fill="none" stroke="#8C7CF0" stroke-width="3"><rect x="6" y="6" width="748" height="1565" rx="116" fill="#fff" stroke="#1D1D1F" stroke-width="9"/><clipPath id="ci"><rect x="32" y="28" width="700" height="1521" rx="96"/></clipPath><rect x="32" y="28" width="700" height="1521" rx="96" stroke="#C9C9D2"/><g clip-path="url(#ci)"><path d="M54 28V1549M711 28V1549" stroke="#FF7AB8" stroke-width="2" stroke-dasharray="8 10"/>{r(273,52,218,64,32)}<circle cx="98" cy="174" r="38"/><circle cx="666" cy="174" r="38"/>{r(322,160,120,28,8)}{r(339,258,86,136,43)}{days}<path d="M32 470a48 48 0 0 1 48-48H684a48 48 0 0 1 48 48"/>{r(54,470,60,20,7)}{r(54,502,152,34,8)}{r(664,470,46,20,7)}{r(555,502,156,34,8)}{r(54,554,657,18,9)}{ring}{r(54,822,657,84,20)}{r(66,834,62,62,14)}{r(150,852,206,26,8)}{meal}<rect x="68" y="1412" width="628" height="100" rx="50" fill="#fff"/>{nav}</g></svg>'''
FL=[(1,"l","9%"),(5,"r","6%"),(2,"l","46%"),(4,"r","42%"),(0,"l","78%"),(3,"r","75%")]
mk("Surec-2-Taslaktan-urune.dc.html","Taslaktan ürüne",f"""
.tk{{position:relative;height:800px;view-timeline:--t block;--dim:0}}.pin{{height:800px;overflow:clip;position:relative}}
.g{{height:100%;padding:0 24px;max-width:1168px;display:grid;grid-template-columns:420px minmax(0,1fr);gap:60px;align-items:center}}
ol{{list-style:none;margin:56px 0 0;padding:0;display:grid}}.s{{grid-area:1/1;display:flex;flex-direction:column;gap:10px}}.s h3{{font-size:30px}}.s p{{font-size:19px}}.s2,.s3{{opacity:0}}
.sg{{display:flex;gap:8px;margin-top:40px}}.sg i{{display:block;width:56px;height:3px;border-radius:3px;background:#E3E3E8;overflow:hidden}}.sg i::after{{content:"";display:block;height:100%;background:#1D1D1F;transform-origin:0 0;transform:scaleX(0)}}.sg i:first-child::after{{transform:scaleX(.4)}}
.rt{{position:relative;height:100%;display:flex;align-items:center;justify-content:center}}.rt::before{{content:"";position:absolute;width:820px;height:820px;background:radial-gradient(closest-side,rgba(124,100,255,.26),rgba(124,100,255,0))}}
.ph{{position:relative;width:338px;aspect-ratio:760/1577}}.ph>*{{position:absolute;inset:0;width:100%;height:100%}}.wf{{filter:drop-shadow(0 24px 50px rgba(40,30,110,.16))}}
.rl{{clip-path:inset(0 0 56% 0)}}.vd{{opacity:0;border-radius:15.5% / 7.4%;object-fit:cover}}
.ph .sc{{inset:auto;left:-34px;right:-34px;width:auto;top:44%;height:2px;background:#6B4DFF;box-shadow:0 0 22px 5px rgba(107,77,255,.45)}}
.ph .chip{{inset:auto;width:auto;height:auto;opacity:0;box-shadow:0 0 0 1px rgba(0,0,0,.06),0 18px 44px rgba(20,16,60,.16)}}
@media(max-width:860px){{.g{{grid-template-columns:minmax(0,1fr);grid-template-rows:auto 1fr;gap:20px;padding:40px 24px 0}}ol{{margin-top:22px}}.s h3{{font-size:24px}}.s p{{font-size:16px}}.sg{{margin-top:20px}}.rt{{align-items:flex-start;margin:0 -24px;overflow:clip}}.ph{{width:210px}}.ph .chip{{transform:scale(.5)}}}}
"""+ON%(""".tk{height:2900px}.pin{position:sticky;top:0}.rl,.sc,.vd,.ph .chip,.sg i::after{animation:rl linear both;animation-timeline:--t}
.rl{animation-range:contain 0% contain 24%}.sc{animation-name:sc;animation-range:contain 0% contain 24%}.vd{animation-name:fi;animation-range:contain 30% contain 38%}
.ph .chip{animation-name:ch;animation-range:contain calc(63% + var(--i)*2.2%) contain calc(73% + var(--i)*2.2%)}
.sg i::after{animation-name:sx}.sg i:nth-child(1)::after{animation-range:contain 0% contain 30%;animation-name:sx1}.sg i:nth-child(2)::after{animation-range:contain 32% contain 64%}.sg i:nth-child(3)::after{animation-range:contain 66% contain 96%}"""+STEP)+KF+"@keyframes rl{to{clip-path:inset(0 0 0 0)}}@keyframes sc{0%{top:44%}92%{top:99%;opacity:1}100%{top:100%;opacity:0}}@keyframes fi{to{opacity:1}}@keyframes sx{to{transform:scaleX(1)}}@keyframes sx1{from{transform:scaleX(.4)}to{transform:scaleX(1)}}@keyframes ch{from{opacity:0;translate:var(--dx) 30px;scale:.7}to{opacity:1;translate:0 0;scale:1}}",
f'''<div class="scr" tabindex="0" aria-label="Süreç"><section class="tk" id="process" aria-labelledby="pr"><div class="pin"><div class="wr g"><div><h2 id="pr">{H}</h2><ol>{steps}</ol><div class="sg" aria-hidden="true"><i></i><i></i><i></i></div></div>
<div class="rt"><div class="ph">{WF}{im("fl1","Fit&amp;Lit beslenme ekranı","rl")}{v("mealp","Fit&amp;Lit fotoğraftan kalori hesaplama","vd")}<div class="sc" aria-hidden="true"></div>{"".join(chip(i,40).replace('style="',f'data-k="{n}" style="',1).replace('<span class="chip "',f'<span class="chip " style="{"right: 87%; transform-origin: 100% 50%" if a=="l" else "left: 87%; transform-origin: 0 50%"}; top: {b}; --i: {n}; --dx: {"90px" if a=="l" else "-90px"}"') for n,(i,a,b) in enumerate(FL))}</div></div></div></div></section></div>''')
# ---------- 3 film seridi
tx=lambda i:f'<div class="tx"><h3>{ST[i][0]}</h3><p>{ST[i][1]}</p></div>'
fr=lambda w,bg,inner,c="":f'<div class="tile f {c}" style="width: {w}px; background: {bg}">{inner}</div>'
strip=tx(0)+fr(470,"#EFEAFF",v("dial","Fit&amp;Lit ölçü kadranı","cv mul"))+fr(330,"linear-gradient(#CFC4FF,#EFEAFF)",v("onbp","Fit&amp;Lit tanıtım ekranları","phone ip"))+fr(300,"#E6F0E8",im("m_hex","Quartiers ikonları","cv mul"))+fr(380,"#E9E4DA",im("zart1","Zeynep Dikdüş sitesinden çizim","cv"))+tx(1)+fr(880,"#fff",v("jlist","Jourlay villa arama","cv tl"))+fr(330,"linear-gradient(#2A2350,#0E0B20)",v("mealp","Fit&amp;Lit fotoğraftan kalori hesaplama","phone ip"))+tx(2)+fr(400,"#fff",'<div class="lgs">'+"".join(chip(i,44) for i in(1,5,2,4,0,3))+"</div>")+fr(760,"linear-gradient(#FFCFA6,#FFF0E3)",im("jvilla","Jourlay villa sayfası","win iw"))+fr(330,"linear-gradient(#C0DCC6,#EAF3EC)",im("qu2","Quartiers uygulaması","phone ip"))+fr(330,"linear-gradient(#B5E0FB,#E8F5FE)",im("actio","Actio uygulaması","phone ip"))
mk("Surec-3-Film-seridi.dc.html","Film şeridi",f"""
.scr{{background:#F5F5F7}}.tk{{position:relative;height:800px;view-timeline:--t block}}.pin{{height:800px;overflow:clip;position:relative;container-type:inline-size}}
.hd{{display:flex;align-items:flex-end;justify-content:space-between;gap:40px;padding:72px 24px 0;max-width:1168px}}.pg{{width:180px;height:3px;border-radius:3px;background:#DCDCE2;overflow:hidden;flex:none;margin-bottom:12px}}.pg i{{display:block;height:100%;background:#1D1D1F;transform-origin:0 0;transform:scaleX(.12)}}
.sp{{display:flex;gap:20px;width:max-content;height:500px;margin-top:52px;padding:0 max(24px,calc(50cqw - 560px));box-sizing:border-box}}
.f{{flex:none;height:100%}}.cv{{width:100%;height:100%;object-fit:cover}}.cv.tl{{object-position:0 0}}.ip{{width:74%;margin:44px auto 0}}.iw{{width:86%;margin:52px auto 0}}
.tx{{flex:none;width:300px;display:flex;flex-direction:column;justify-content:flex-end;gap:10px;padding:0 34px 6px 0;box-sizing:content-box}}.tx:not(:first-child){{padding-left:44px}}.tx h3{{font-size:34px}}
.lgs{{height:100%;display:grid;grid-template-columns:1fr 1fr;align-content:center;justify-items:center;gap:18px 6px}}.lgs .chip{{padding:12px}}
@media(max-width:860px){{.hd{{padding-top:56px}}.pg{{display:none}}.sp{{height:440px;margin-top:40px;gap:14px}}.tx{{width:236px;padding-right:20px}}.tx:not(:first-child){{padding-left:20px}}.tx h3{{font-size:28px}}.tx p{{font-size:16px}}}}
@media(prefers-reduced-motion:reduce){{.pin{{overflow-x:auto}}}}
"""+ON%(""".tk{height:4600px}.pin{position:sticky;top:0}.sp,.pg i{animation:mv linear both;animation-timeline:--t;animation-range:contain 2% contain 98%}.pg i{animation-name:px}""")+"@keyframes mv{to{transform:translateX(calc(-100% + 100cqw))}}@keyframes px{to{transform:scaleX(1)}}",
f'''<div class="scr" tabindex="0" aria-label="Süreç"><section class="tk" id="process" aria-labelledby="pr"><div class="pin"><div class="wr hd"><h2 id="pr">{H}</h2><div class="pg" aria-hidden="true"><i></i></div></div><div class="sp">{strip}</div></div></section></div>''')
# ---------- 4 tek sahne uc bolum
tabs="".join(f'<button type="button" onClick="{{{{g{i}}}}}" aria-pressed="{{{{p{i}}}}}" class="tb" style="opacity: {{{{d{i}}}}}"><span class="br"><i style="animation: {{{{b{i}}}}}"></i></span><span class="h">{a}</span><span class="d">{b}</span></button>' for i,(a,b) in enumerate(ST))
mk("Surec-4-Tek-sahne.dc.html","Tek sahne, üç bölüm",f"""
.sc4{{padding:48px 24px 0;max-width:1168px}}.sc4 h2{{text-align:center;text-wrap:balance;font-size:clamp(30px,3.6vw,46px)}}
.stg{{position:relative;height:430px;margin-top:32px;border-radius:32px;overflow:hidden}}.ly{{position:absolute;inset:0;display:flex;justify-content:center;align-items:flex-start;gap:24px;transition:opacity .7s ease,scale .9s cubic-bezier(.2,.7,.2,1)}}
.l1{{background:radial-gradient(70% 110% at 50% 100%,#C4B7FF,#EAE5FF 70%)}}.l2{{background:radial-gradient(70% 110% at 50% 100%,#FFC796,#FFEDDC 70%)}}.l3{{background:#07060D}}
.l1 .tile{{height:330px;margin-top:62px;flex:none}}.l1 .tile>*{{width:100%;height:100%;object-fit:cover}}.l1 .phone{{width:226px;margin-top:40px;flex:none}}
.l2 .win{{width:800px;margin:46px 0 0 -90px;flex:none}}.l2 .phone{{width:216px;margin:84px 0 0 -130px;flex:none;z-index:2}}
.art{{position:absolute;inset:-60px;filter:blur(22px) saturate(1.2) brightness(1.25)}}.art img{{width:100%;height:100%;object-fit:cover}}
.l3 .win{{width:660px;margin-top:44px;flex:none;position:relative}}.l3 .phone{{width:200px;margin-top:86px;flex:none;position:relative;z-index:2}}.l3 .q{{margin-right:-130px}}.l3 .r{{margin-left:-130px}}.lg{{position:absolute;left:0;right:0;bottom:22px;display:flex;justify-content:center;gap:8px;z-index:4}}.lg .chip{{padding:10px 16px;border-radius:14px}}
.tbs{{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:28px;margin-top:26px}}.tb{{all:unset;box-sizing:border-box;cursor:pointer;display:flex;flex-direction:column;gap:7px;transition:opacity .4s}}.tb:focus-visible{{outline:3px solid #3CCF91;outline-offset:6px;border-radius:8px}}
.br{{display:block;height:3px;border-radius:3px;background:#DCDCE2;overflow:hidden;margin-bottom:12px}}.br i{{display:block;height:100%;background:#1D1D1F;transform:scaleX(0);transform-origin:0 0}}.h{{font-size:21px;font-weight:600;letter-spacing:-0.022em}}.d{{font-size:15px;line-height:1.5;letter-spacing:-0.008em;color:#5E5E63;text-wrap:pretty}}
@keyframes gr{{from{{transform:scaleX(0)}}to{{transform:scaleX(1)}}}}
@media(max-width:860px){{.sc4{{padding:44px 20px 0}}.stg{{height:330px;border-radius:24px;margin-top:28px}}.l1 .tile{{display:none}}.l1 .tile.k{{display:block;width:150px!important;height:230px}}.l1 .phone{{width:150px}}.l1{{gap:14px!important}}.l2 .win{{position:absolute;left:24px;top:34px;margin:0;width:480px}}.l2 .phone{{position:absolute;right:22px;top:84px;margin:0;width:134px}}.l3 .win{{width:300px}}.l3 .phone{{width:120px}}.l3 .q{{margin-right:-90px}}.l3 .r{{margin-left:-90px}}.ly.l3{{gap:0}}.lg .chip:nth-child(n+3){{display:none}}.tbs{{grid-template-columns:minmax(0,1fr);gap:16px;margin-top:22px}}.br{{margin-bottom:6px}}.d{{font-size:14px}}}}
""",f'''<div class="scr"><section class="wr sc4" id="process" aria-labelledby="pr"><h2 id="pr">{H1L}</h2><div class="stg">
<div class="ly l1" style="opacity: {{{{o0}}}}; scale: {{{{z0}}}}"><div class="tile" style="width: 190px; background: #E6F0E8">{im("m_hex","Quartiers ikonları","mul")}</div><div class="tile k" style="width: 330px; background: #fff">{v("dial","Fit&amp;Lit ölçü kadranı")}</div>{v("onbp","Fit&amp;Lit tanıtım ekranları","phone")}<div class="tile" style="width: 250px">{im("zart1","Zeynep Dikdüş sitesinden çizim")}</div></div>
<div class="ly l2" style="opacity: {{{{o1}}}}; scale: {{{{z1}}}}">{v("jlist","Jourlay villa arama","win")}{v("mealp","Fit&amp;Lit fotoğraftan kalori hesaplama","phone")}</div>
<div class="ly l3" style="opacity: {{{{o2}}}}; scale: {{{{z2}}}}"><div class="art">{im("kapanis","")}</div>{im("qu2","Quartiers uygulaması","phone q")}{im("jvilla","Jourlay villa sayfası","win")}{im("actio","Actio uygulaması","phone r")}<div class="lg">{"".join(chip(i,30) for i in(1,5,2,4))}</div></div>
</div><div class="tbs">{tabs}</div></section></div>''',"""class Component extends DCLogic {
state = { a: 0 };
componentDidMount() { this.still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches; this.arm(); }
componentWillUnmount() { clearTimeout(this.t); }
arm() { clearTimeout(this.t); if (!this.still) this.t = setTimeout(() => this.go((this.state.a + 1) % 3), 8000); }
go(a) { this.setState({ a }); this.arm(); }
renderVals() {
const yes = true; const play = !(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
const r = { yes, play };
[0, 1, 2].forEach(i => { const on = this.state.a === i; r['g' + i] = () => this.go(i); r['p' + i] = on; r['o' + i] = on ? 1 : 0; r['z' + i] = on ? 1 : 1.05; r['d' + i] = on ? 1 : .62; r['b' + i] = on ? 'gr 8s linear both' : 'none'; });
return r;
}
}""")
# ---------- 5 cizgiler
W="rgba(255,255,255,.62)";W2="rgba(255,255,255,.26)"
D1=f'''<svg viewBox="0 0 320 270" aria-hidden="true" fill="none" stroke="{W2}" stroke-width="1.3"><path d="M30 40H290M30 230H290M60 20V250M260 20V250" stroke-dasharray="3 6"/><rect x="108" y="30" width="104" height="212" rx="20" stroke="{W}"/><rect x="146" y="38" width="28" height="7" rx="3.5" stroke="{W}"/><rect x="120" y="58" width="80" height="62" rx="9" class="a1"/><rect x="120" y="130" width="36" height="36" rx="8"/><rect x="164" y="130" width="36" height="36" rx="8"/><path d="M120 182H200M120 194H176"/><rect x="120" y="208" width="80" height="20" rx="10" stroke="{W}"/><path class="dr a1" d="M126 108C142 108 146 72 162 72S182 96 196 78" stroke-width="2.2"/><path d="M162 72H232" class="a1"/><circle cx="162" cy="72" r="4" fill="#08080C" class="a1"/><circle cx="232" cy="72" r="4" fill="#9B8BFF" class="a1"/><g class="cur"><path d="M0 0L0 17L4.6 13L7.6 19.6L10.6 18.2L7.7 11.8L13.6 11.3Z" fill="#fff" stroke="#08080C"/></g></svg>'''
iso=lambda y,c,inn:f'<g transform="translate(140 {y})"><path d="M0 -42L104 0L0 42L-104 0Z" fill="#0D0E16" stroke="{c}"/>{inn}</g>'
D2=f'''<svg viewBox="0 0 320 270" aria-hidden="true" fill="none" stroke="{W2}" stroke-width="1.3">{iso(212,W,'<ellipse cx="0" cy="-3" rx="34" ry="13"/><path d="M-34 -3V5C-34 12 -19 18 0 18S34 12 34 5V-3"/>')}<path class="fl" d="M36 62V212M244 62V212M140 104V254" stroke="#4CA8FF" stroke-dasharray="3 7"/>{iso(137,W,'<path d="M-46 0L-6 16M-30 -7L26 15M-12 -14L44 8" stroke="#4CA8FF"/>')}{iso(62,W,'<path d="M-62 0L-20 -17L22 0L-20 17Z" stroke="#4CA8FF"/><path d="M4 -24L56 -3M16 20L62 2"/>')}<g stroke="none" fill="#A9ABB8" font-size="12.5" font-family="Inter,system-ui,sans-serif"><text x="254" y="66">Arayüz</text><text x="254" y="141">Sunucu</text><text x="254" y="216">Veri</text></g></svg>'''
D3=f'''<svg viewBox="0 0 320 270" aria-hidden="true" fill="none" stroke="{W2}" stroke-width="1.3"><circle cx="160" cy="135" r="84" stroke="{W}"/><circle cx="160" cy="135" r="54" stroke-dasharray="3 7"/><path class="dr2" d="M124 154L146 140L164 147L196 112" stroke="#3CCF91" stroke-width="2.2"/><path d="M184 112H196V124" stroke="#3CCF91" stroke-width="2.2"/><g fill="#08080C" stroke="{W}"><circle cx="160" cy="51" r="5"/><circle cx="244" cy="135" r="5"/><circle cx="160" cy="219" r="5"/><circle cx="76" cy="135" r="5"/></g><g class="orb"><circle cx="160" cy="51" r="6" fill="#3CCF91" stroke="none"/><path d="M160 51A84 84 0 0 0 100.600 75.600" stroke="#3CCF91" stroke-width="2.200" opacity=".6"/></g><g stroke="none" fill="#A9ABB8" font-size="12.5" font-family="Inter,system-ui,sans-serif" text-anchor="middle"><text x="160" y="34">Yayın</text><text x="160" y="246">Yeni özellik</text><text x="284" y="139">Ölçüm</text><text x="38" y="139">Bakım</text></g></svg>'''
col="".join(f'<li><div class="dg" style="--c: {c}">{d}</div><h3>{a}</h3><p>{b}</p></li>' for (a,b),d,c in zip(ST,(D1,D2,D3),("120,96,255","50,140,255","60,207,145")))
mk("Surec-5-Cizgiler.dc.html","Çizgiler",f"""
body,.scr{{background:#08080C!important}}.scr{{color:#F5F5F7}}.w5{{padding:84px 24px 0;max-width:1168px}}ul{{list-style:none;margin:52px 0 0;padding:0;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));border-top:1px solid rgba(255,255,255,.12)}}
li{{padding:22px 34px 0;border-left:1px solid rgba(255,255,255,.12);display:flex;flex-direction:column;gap:9px}}li:first-child{{border-left:0;padding-left:0}}li:last-child{{padding-right:0}}h3{{font-size:22px}}p{{font-size:16px;color:#A1A1AA}}
.dg{{position:relative;height:300px;display:flex;align-items:center;justify-content:center;margin-bottom:12px;background:radial-gradient(50% 50% at 50% 52%,rgba(var(--c),.22),rgba(var(--c),0))}}.dg svg{{width:100%;max-width:330px;height:auto;overflow:visible}}
.a1{{stroke:#9B8BFF}}.cur{{transform:translate(234px,74px)}}.orb{{transform-origin:160px 135px}}
@media(max-width:860px){{.w5{{padding:60px 24px 40px}}ul{{grid-template-columns:minmax(0,1fr);margin-top:32px}}li,li:first-child,li:last-child{{padding:10px 0 34px;border-left:0;border-bottom:1px solid rgba(255,255,255,.12)}}li:last-child{{border-bottom:0}}.dg{{height:250px}}.dg svg{{max-width:290px}}}}
@media(prefers-reduced-motion:no-preference){{.dr{{stroke-dasharray:120;animation:dr 6s ease-in-out infinite}}.cur{{animation:cur 6s ease-in-out infinite}}.fl{{animation:fl 1.6s linear infinite}}.orb{{animation:orb 9s linear infinite}}.dr2{{stroke-dasharray:96;animation:dr2 9s ease-in-out infinite}}}}
@keyframes dr{{0%{{stroke-dashoffset:120}}35%,85%{{stroke-dashoffset:0}}100%{{stroke-dashoffset:-120}}}}@keyframes cur{{0%{{transform:translate(128px,110px)}}35%{{transform:translate(198px,80px)}}55%,85%{{transform:translate(234px,74px)}}100%{{transform:translate(128px,110px)}}}}@keyframes fl{{to{{stroke-dashoffset:-20}}}}@keyframes orb{{to{{transform:rotate(360deg)}}}}@keyframes dr2{{0%,10%{{stroke-dashoffset:96}}45%,90%{{stroke-dashoffset:0}}100%{{stroke-dashoffset:-96}}}}
""",f'''<div class="scr"><section class="wr w5" id="process" aria-labelledby="pr"><h2 id="pr">{H}</h2><ul>{col}</ul></section></div>''')
