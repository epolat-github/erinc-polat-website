import re
R="/private/tmp/claude-501/s/833519749587/scratchpad/c/project/"
CSS="""#about .kt{view-timeline-name:--kt;view-timeline-axis:block}#about .kt,#about .kt h2{color:#1D1D1F!important}
@media(prefers-reduced-motion:no-preference){@supports(animation-timeline:view()){#about .kw{animation:kw linear both;animation-timeline:--kt;animation-range:cover calc(20% + var(--k)*1.35%) cover calc(26% + var(--k)*1.35%)}}}
@keyframes kw{from{opacity:.16}to{opacity:1}}
"""
for f in("Tum-sayfa","Tum-sayfa-telefon"):
    x=open(R+f+".dc.html").read();i=x.index('<section id="about"');a=x.index('<div style="max-width: 980px',i);b=x.index("</p></div>",a)+10;s=x[a:b];n=[0]
    def w(t):
        o=[]
        for q in t.split(" "):
            if q: o.append(f'<span class="kw" style="--k: {n[0]}">{q}</span>');n[0]+=1
        return " ".join(o)
    s=re.sub(r"(<h2[^>]*>)(.*?)(</h2>)",lambda m:m[1]+w(m[2])+m[3],s);s=re.sub(r"(<p[^>]*>)(.*?)(</p>)",lambda m:m[1]+w(m[2])+m[3],s)
    s=s.replace('<div style="max-width: 980px','<div class="kt" style="max-width: 980px',1)
    x=x[:a]+s+x[b:];x=x.replace("</style>",CSS+"</style>",1);open(R+f+".dc.html","w").write(x);print(f,n[0])
