import re,json
S="/private/tmp/claude-501/s/833519749587/scratchpad/";R=S+"c/project/";B=json.load(open(S+"blobs4.json"));U=lambda k:"/_blob/"+B[k]
x=open(R+"Tum-sayfa.dc.html").read()
head=re.search(r"<header.*?</header>",x,re.S).group(0)
main=re.search(r'<main style="position: relative; flex: 1.*?</main>',x,re.S).group(0)
i=main.index('<div class="tr"');txt=main[main.index("\n")+1:i];stage=main[i:main.rindex("</main>")]
about=re.search(r'<section id="about".*?</section>',x,re.S).group(0)
head=head.replace('style="position: relative; z-index: 4; border-bottom: 1px solid rgba(255,255,255,.1); background: rgba(0,0,0,.6); color: #F5F5F7"','class="hd"').replace('filter: brightness(0) invert(1)"','" class="lg"').replace("color: #A1A1A6;","color: inherit;")
assert 'class="hd"' in head and 'class="lg"' in head
stage=stage.replace('<div class="cp"','<div class="cp cpf"')
ph=lambda k,a,c="":f'<img class="p {c}" src="{U(k)}" alt="{a}">'
br=lambda k,a:f'<img class="b" src="{U(k)}" alt="{a}">'
g=lambda c,d:f"radial-gradient(80% 90% at 50% 100%, {c}, {d} 70%)"
T=[(-1,-1,g("#C0DCC6","#EAF3EC"),ph("qd","Quartiers cihazlar ekranı","q")),
(0,-1,g("#FFCFA6","#FFF1E5"),br("jres","Jourlay ön rezervasyon formu")),
(1,-1,"#EFEAFF",f'<video class="d" src="{U("dial_v")}" poster="{U("dial_p")}" autoPlay="{{{{play}}}}" muted="{{{{yes}}}}" loop="{{{{yes}}}}" playsInline="{{{{yes}}}}" aria-label="Fit&amp;Lit ölçü kadranı"></video>'),
(-1,0,g("#CFC4FF","#F0ECFF"),ph("fl2","Fit&amp;Lit egzersiz oynatıcısı")+ph("fl1","Fit&amp;Lit beslenme ekranı","q")),
(1,0,g("#B5E0FB","#E8F5FE"),ph("ahm","Actio etkinlikler ekranı")+ph("a_qr","Actio karekodla giriş","q")),
(-1,1,g("#E8D5C8","#F7F0EB"),br("zeynep","Zeynep Dikdüş sitesi")),
(0,1,g("#BFD4F7","#EBF2FD"),br("atolye","Atölye Ankara sitesi")),
(1,1,g("#B9C7DA","#E8EDF4"),br("portal","Akıllı kilit erişim portalı"))]
tiles="".join(f'<div class="t {("lc","","rc")[a+1]}" style="left: calc((100% + var(--g)) * {a}); top: calc((100% + var(--g)) * {b}); background: {c}">{d}</div>' for a,b,c,d in T)
CSS="""
.in{position:relative;height:800px;background:#fff;view-timeline-name:--in;view-timeline-axis:block;--z:.42;--g:58px;--up:-84px;--sz:1.16}
.pin{position:relative;height:800px;overflow:clip}
.gr{position:absolute;inset:0;transform-origin:50% 50%}
.t{position:absolute;width:100%;height:100%;border-radius:57px;overflow:clip;display:flex;justify-content:center;align-items:flex-start;gap:56px}
.t .p{width:340px;height:auto;flex:none;margin-top:190px;border-radius:15.5% / 7.4%;filter:drop-shadow(0 40px 70px rgba(20,16,60,.26))}
.t .q{margin-top:96px}
.t .b{width:1040px;height:auto;flex:none;margin-top:120px;border-radius:18px;box-shadow:0 0 0 2px rgba(0,0,0,.07),0 40px 90px rgba(20,16,60,.2)}
.t .d{width:100%;height:100%;object-fit:cover;object-position:50% 40%;mix-blend-mode:multiply;display:block}
.lc{justify-content:flex-end;padding-right:110px;box-sizing:border-box}.rc{justify-content:flex-start;padding-left:110px;box-sizing:border-box}.rc .d{margin-left:-110px;width:calc(100% + 110px);flex:none}
.sg::after{content:"";position:absolute;left:0;right:0;bottom:-3px;height:16px;background:#000;z-index:5}
.hero{background:#000;color:#F5F5F7;border-radius:0;z-index:2;display:block}
.sg{position:absolute;left:0;right:0;bottom:0;display:flex;justify-content:center;transform-origin:50% 100%}
.tx{position:absolute;left:24px;right:24px;top:110px;z-index:3;color:#F5F5F7}
.hd{position:absolute;left:0;right:0;top:0;z-index:5;color:#F5F5F7;border-bottom:1px solid rgba(255,255,255,.1)}
.lg{filter:brightness(0) invert(1)}
@media(max-width:860px){.in{--z:.54;--g:30px;--up:-130px;--sz:1.12}.t{border-radius:44px;gap:28px}.t.hero{border-radius:0}.lc{padding-right:34px}.rc{padding-left:34px}.rc .d{margin-left:-34px;width:calc(100% + 34px)}.lc .q{display:block!important;margin-top:150px}.lc .p:not(.q){display:none}.sg{padding:0 24px}.t .p{width:290px;margin-top:150px}.t .q{display:none}.t .b{width:760px;margin-top:150px}.t:has(.b){justify-content:flex-start;padding-left:34px;box-sizing:border-box}.lc:has(.b){justify-content:flex-end;padding-left:0}}
LIVE
@keyframes i-gr{to{transform:scale(var(--z))}}
@keyframes i-rd{to{border-radius:57px}}
@keyframes i-sg{to{transform:translateY(var(--up)) scale(var(--sz))}}
@keyframes i-tx{to{opacity:0;transform:translateY(-46px);filter:blur(10px);visibility:hidden}}
@keyframes i-cp{to{opacity:0}}
@keyframes i-hd{to{color:#1D1D1F;background:rgba(255,255,255,.9);border-color:rgba(0,0,0,.1)}}
@keyframes i-lg{from{filter:brightness(0) invert(1)}to{filter:brightness(0) invert(0)}}
"""
LIVE="""@media(prefers-reduced-motion:no-preference){@supports(animation-timeline:view()){
.in{height:2200px}.pin{position:sticky;top:0}
.gr,.hero,.sg,.tx,.cpf,.hd,.lg{animation:i-gr linear both;animation-timeline:--in;animation-range:contain 4% contain 82%}
.hero{animation-name:i-rd;animation-range:contain 0% contain 12%}.sg{animation-name:i-sg;animation-range:contain 10% contain 82%}
.tx{animation-name:i-tx;animation-range:contain 2% contain 30%}.cpf{animation-name:i-cp;animation-range:contain 2% contain 24%}
.hd{animation-name:i-hd;animation-range:contain 12% contain 17%}.lg{animation-name:i-lg;animation-range:contain 12% contain 17%}
}}"""
END=""".gr{transform:scale(var(--z))}.t.hero{border-radius:57px}.sg{transform:translateY(var(--up)) scale(var(--sz))}.tx,.cpf{display:none!important}.hd{color:#1D1D1F;background:rgba(255,255,255,.88);border-color:rgba(0,0,0,.1)}.lg{filter:brightness(0)}"""
intro=f'<div class="in"><div class="pin">{head}<div class="tx">{txt}</div><div class="gr">{tiles}<main class="t hero"><div class="sg">{stage}</div></main></div></div></div>'
def mk(f,title,live,w,more):
    a,b=x.split("</helmet>",1);tail=b[b.index("</x-dc>"):]
    a=a.replace("<title>Tüm sayfa</title>",f"<title>{title}</title>").replace("</style>",CSS.replace("LIVE",LIVE if live else END)+"</style>")
    o=a+f'</helmet>\n<div class="scr" tabindex="0" aria-label="Giriş" style="height: 800px; overflow-y: {"auto" if live else "hidden"}; overflow-x: hidden; background: #fff; color: #1D1D1F; font-family: Inter, system-ui, sans-serif; font-optical-sizing: auto; -webkit-font-smoothing: antialiased">'+intro+(about if more else "")+'</div>\n'+tail
    open(R+f,"w").write(re.sub(r'"width":\d+,"height":\d+',f'"width":{w},"height":800',o))
mk("Giris-duvar.dc.html","Giriş, duvar",True,1280,True)
mk("Giris-duvar-son.dc.html","Giriş, kaydırınca",False,1280,False)
mk("Giris-duvar-telefon.dc.html","Giriş, telefonda",True,390,True)
