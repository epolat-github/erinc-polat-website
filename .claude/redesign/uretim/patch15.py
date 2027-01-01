import re,json
S="/private/tmp/claude-501/s/833519749587/scratchpad/";R=S+"c/project/";B=json.load(open(S+"blobs4.json"));U=lambda k:"/_blob/"+B[k]
f4=open(R+"Surec-4-Yeni.dc.html").read()
css=re.search(r"<style>\n(.*)\n</style>",f4,re.S).group(1);sec=re.search(r'<section class="wr sc4".*?</section>',f4,re.S).group(0);js=re.search(r"class Component.*(?=\n</script>)",f4,re.S).group(0)
css=re.sub(r"^body\{.*?\n\.scr\{.*?\n","",css,flags=re.S)
kf=[];i=0
while (i:=css.find("@keyframes"))>=0:
    d=0;j=css.index("{",i)
    while True:
        d+=(css[j]=="{")-(css[j]=="}");j+=1
        if d==0: break
    kf.append(css[i:j]);css=css[:i]+css[j:]
css="#process{\n"+css.replace(".sc4{padding:40px 24px 0;",".sc4{padding:120px 24px 128px;").replace(".sc4{padding:40px 20px 0}",".sc4{padding:72px 20px}")+"\n.stg{margin-top:48px}@media(max-width:860px){.stg{margin-top:28px}}\n}\n"+"\n".join(kf)
sec=sec.replace('<section class="wr sc4" id="process" aria-labelledby="pr">','<section id="process" aria-labelledby="pr" style="background: #F5F5F7; color: #1D1D1F"><div class="wr sc4">').replace("</section>","</div></section>")
SH="border-radius: 15.5% / 7.4%; filter: drop-shadow(0 24px 44px rgba(20,16,60,.24))"
im=lambda k,a,w,mt,c="":f'<img class="{c}" src="{U(k)}" alt="{a}" style="width: {w}px; height: auto; flex: none; margin-top: {mt}px; {SH}">'
vd=lambda k,a,c,st:f'<video class="{c}" src="{U(k+"_v")}" poster="{U(k+"_p")}" autoPlay="{{{{play}}}}" muted="{{{{yes}}}}" loop="{{{{yes}}}}" playsInline="{{{{yes}}}}" aria-label="{a}" style="display: block; {st}"></video>'
fc=lambda k,a,c:f'<div class="fc {c}" style="position: absolute; border-radius: 14px; overflow: hidden; box-shadow: 0 0 0 1px rgba(20,16,60,.05), 0 18px 44px rgba(20,16,60,.22)"><img src="{U(k)}" alt="{a}" style="display: block; width: 100%; height: auto"></div>'
W={"fitnlit":im("f_th","Fit&amp;Lit antrenman günü",252,92,"p1")+vd("onbp","Fit&amp;Lit tanıtım ekranları","mv",f"width: 252px; height: auto; flex: none; margin-top: 52px; {SH}")+im("f_nu","Fit&amp;Lit beslenme hedefi",252,92,"p3"),
"actio":im("ahm","Actio etkinlikler ekranı",226,56)+im("ae","Actio etkinlik ayrıntısı",226,112),
"quartiers":im("qd","Quartiers cihazlar ekranı",226,112)+im("qh","Quartiers ev kontrol ekranı",226,56),
"jourlay":vd("jlist","Jourlay’de villa sıralama, villa sayfası ve müsaitlik takvimi","jv","width: 860px; height: auto; flex: none; margin-top: 52px; border-radius: 12px; box-shadow: 0 0 0 1px rgba(0,0,0,.08), 0 24px 60px rgba(90,45,10,.2)")}
MC=""".hf .st{position:relative}.fc.bn{left:calc(50% - 126px);top:134px;width:340px}.fc.ac{left:28px;bottom:38px;width:226px}.fc.sw{left:calc(50% - 118px);top:204px;width:330px}.fc.lv{left:26px;bottom:34px;width:204px}@media(max-width:860px){.st .mv{width:210px!important;margin-top:44px!important}.hf .st img.one{width:196px!important;margin-top:40px!important}.hf .st .fc img{width:100%!important;margin:0!important}.fc.bn{left:calc(50% - 92px)!important;top:98px!important;width:236px!important}.fc.ac{left:10px!important;bottom:22px!important;width:150px!important}.fc.sw{left:calc(50% - 88px)!important;top:150px!important;width:232px!important}.fc.lv{left:10px!important;bottom:20px!important;width:140px!important}}
"""
for f in("Tum-sayfa.dc.html","Tum-sayfa-telefon.dc.html"):
    x=open(R+f).read()
    x=re.sub(r'<section id="process".*?</section>',lambda m:sec,x,flags=re.S)
    for k,v in W.items():
        i=x.index(f'href="#{k}"');a=x.rindex('<div class="st"',0,i);b=x.index(">",a)+1;c=x.index('</div>\n<div class="wt"',b);x=x[:b]+v+x[c:]
    x=x.replace("</style>",css+"\n"+MC+"</style>",1)
    x=re.sub(r"class Component.*(?=\n</script>)",lambda m:js,x,flags=re.S)
    open(R+f,"w").write(x)
