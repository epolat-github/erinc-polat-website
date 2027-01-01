import re,json
S="/private/tmp/claude-501/s/833519749587/scratchpad/";R=S+"c/project/"
B=json.load(open(S+"blobs4.json"));B.update(logo_k="b076c1ca26bc2ffe7a72a8a2561292ae",logo_o="1c2d804467b8b3c00b0349efbf9fcbcb");json.dump(B,open(S+"blobs4.json","w"))
U=lambda k:"/_blob/"+B[k]
AR='<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="m20 12-1.410-1.410L13 16.170V4h-2v12.170l-5.580-5.590L4 12l8 8z"/></svg>'
T="Projenizi anlatın"
def nav(c):
    ln="".join(f'<a href="{h}">{t}</a>' for h,t in(("#about","Hakkımda"),("#process","Süreç"),("#works","Projeler"),("#contact","İletişim")))
    i=' aria-hidden="true"' if c=="nbs" else ""
    return f'''<header class="nb {c}"{i}><div class="nc"><div class="nl"><a class="lo" href="#giris" aria-label="Ana sayfaya dönün"><img class="lk" src="{U("logo_k")}" alt=""><img class="ld" src="{U("logo_o")}" alt=""></a><span class="sl" aria-hidden="true">/</span><nav aria-label="Ana menü">{ln}</nav></div><div class="nr"><a class="lng" href="#en" lang="en" aria-label="English">TR</a><a class="cta" href="#contact"><span class="c1x">{T}</span><span class="c2x" aria-hidden="true">{T}{AR}</span></a><button class="mb" type="button" aria-label="Menüyü açın"><i></i><i></i><i></i></button></div></div></header>'''
CSS=""".pg{timeline-scope:--in}
.nb{position:absolute;left:0;right:0;top:16px;z-index:60;padding:0 24px;display:flex;justify-content:center;pointer-events:none;font-family:"Barlow Semi Condensed",Inter,sans-serif}
.nb .nc{pointer-events:auto;width:100%;max-width:1120px;height:64px;box-sizing:border-box;display:flex;align-items:center;justify-content:space-between;border:1px solid transparent;border-radius:16px;color:rgba(255,255,255,.78)}
.nl,.nr{display:flex;align-items:center}.nr{gap:12px}.lo{position:relative;display:block;width:125px;height:45px}.lo img{position:absolute;inset:0;width:100%;height:100%}.ld{opacity:0}
.sl{margin:0 16px;font:300 22px/1.5 Inter,sans-serif;opacity:.45}.nb nav{display:flex;gap:4px}.nb nav a{display:inline-flex;align-items:center;min-height:36px;box-sizing:border-box;padding:6px 12px;border-radius:12px;color:inherit;text-decoration:none;font-size:14px;font-weight:600;letter-spacing:.04em;white-space:nowrap;border:1px solid transparent}.nb nav a:hover{opacity:1;color:#3CCF91;background:rgba(160,175,200,.16);border-color:rgba(160,175,200,.24)}
.lng{display:inline-flex;align-items:center;justify-content:center;width:44px;height:44px;color:inherit;text-decoration:none;font:600 14px Inter,sans-serif}
.cta{position:relative;isolation:isolate;overflow:hidden;display:inline-flex;align-items:center;box-sizing:border-box;min-height:36px;padding:6px 16px;border-radius:999px;background:#fff;color:#B94E3A;border:1px solid #B94E3A;font-size:14px;font-weight:600;letter-spacing:.6px;line-height:1.5;white-space:nowrap;text-decoration:none}.nb a.cta:hover{opacity:1}
.cta::before{content:"";position:absolute;left:16px;top:calc(50% - 4px);width:8px;height:8px;border-radius:50%;background:#B94E3A;transition:transform 550ms cubic-bezier(.4,0,.2,1)}.c1x{position:relative;padding-left:14px;transition:transform 400ms cubic-bezier(.4,0,.2,1),opacity 250ms ease}.c2x{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;gap:6px;color:#fff;opacity:0;transform:translateX(32px);transition:transform 450ms cubic-bezier(.16,1,.3,1),opacity 250ms ease}
.cta:hover::before,.cta:focus-visible::before{transform:scale(45);animation:none}.cta:hover .c1x,.cta:focus-visible .c1x{transform:translateX(48px);opacity:0}.cta:hover .c2x,.cta:focus-visible .c2x{transform:none;opacity:1;transition-delay:150ms}
.mb{display:none;width:44px;height:44px;padding:13px;box-sizing:border-box;border-radius:12px;background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.24);color:#fff;flex-direction:column;justify-content:center;gap:4px}.mb i{display:block;height:1.5px;border-radius:1px;background:currentColor}
.nbs{top:816px}.nbs .nc{max-width:1080px;padding:0 12px 0 20px;background:rgba(255,255,255,.72);border-color:rgba(216,222,232,.7);box-shadow:0 8px 32px rgba(17,24,39,.08);backdrop-filter:blur(24px) saturate(1.4);color:#5E6673}.nbs .lk{opacity:0}.nbs .ld{opacity:1}.nbs .lng{color:#111827}.nbs .mb{background:rgba(240,243,246,.8);border-color:rgba(216,222,232,.6);color:#111827}
@media(max-width:899px){.nb{padding:0 16px}.sl,.nb nav,.lng{display:none}.lo{width:75px;height:25px}.mb{display:flex}.nr{gap:8px}.cta{min-height:44px;font-size:12px;padding:6px 12px}.cta::before{left:12px}.nbs .nc{padding:0 8px 0 12px}}
@media(max-height:1600px){.nbs{display:none}.nba{position:fixed}}
@media(prefers-reduced-motion:no-preference){.cta::before{animation:np 2s ease-in-out infinite}}
@media(prefers-reduced-motion:no-preference) and (max-height:1600px){@supports(timeline-scope:--a){.nba .nc,.nba .lk,.nba .ld,.nba .lng,.nba .mb{animation:n-c linear both;animation-timeline:--in;animation-range:contain 18% contain 25%}.nba .lk{animation-name:n-o}.nba .ld{animation-name:n-i}.nba .lng{animation-name:n-g}.nba .mb{animation-name:n-m}}}
@keyframes np{0%,100%{scale:1;opacity:1}50%{scale:1.3;opacity:.65}}
@keyframes n-c{to{max-width:1080px;padding:0 var(--pr,12px) 0 var(--pl,20px);background:rgba(255,255,255,.72);border-color:rgba(216,222,232,.7);box-shadow:0 8px 32px rgba(17,24,39,.08);backdrop-filter:blur(24px) saturate(1.4);color:#5E6673}}
@keyframes n-o{to{opacity:0}}@keyframes n-i{to{opacity:1}}@keyframes n-g{to{color:#111827}}@keyframes n-m{to{background:rgba(240,243,246,.8);border-color:rgba(216,222,232,.6);color:#111827}}
"""
for f in("Tum-sayfa","Tum-sayfa-telefon"):
    x=open(R+f+".dc.html").read()
    x,n=re.subn(r'<header class="hd">.*?</header>',"",x,flags=re.S);assert n==1,n
    a='<div id="giris">';assert x.count(a)==1
    i=x.index(a);j=x.rindex("<div style=",0,i);k=x.index(">",j);x=x[:j]+x[j:k].replace("<div ",'<div class="pg" ',1).replace('style="','style="position: relative; ',1)+x[k:]
    x=x.replace(a,nav("nba")+nav("nbs")+a,1)
    x=x.replace("family=Inter:opsz","family=Barlow+Semi+Condensed:wght@600&amp;family=Inter:opsz",1);assert "Barlow+Semi" in x
    x=x.replace("</style>",CSS+"</style>",1);open(R+f+".dc.html","w").write(x)
