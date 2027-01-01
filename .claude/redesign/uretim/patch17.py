import re
S="/private/tmp/claude-501/s/833519749587/scratchpad/";R=S+"c/project/"
g=open(R+"Giris-duvar.dc.html").read();e=open(R+"Giris-duvar-son.dc.html").read()
def cut(t):
    i=t.index("\n.in{position:relative");return t[i:t.index("</style>",i)]
css=cut(g);end=cut(e);END=end[end.index(".gr{transform:scale"):end.index("@keyframes")].strip()
kf=[]
while (i:=css.find("@keyframes"))>=0:
    d=0;j=css.index("{",i)
    while True:
        d+=(css[j]=="{")-(css[j]=="}");j+=1
        if d==0: break
    kf.append(css[i:j]);css=css[:i]+css[j:]
a="@media(prefers-reduced-motion:no-preference){@supports";assert css.count(a)==1
css=css.replace(a,"@media(prefers-reduced-motion:no-preference) and (max-height:1600px){@supports").replace(".in{height:2200px}.pin{position:sticky;top:0}",".in{height:calc(100vh + 1400px)}.pin{position:sticky;top:0;height:100vh;min-height:640px}")
assert "100vh + 1400px" in css
CSS="#giris{"+css+"}\n#giris .still{display:none}@media(min-height:1601px){#giris .still{display:block}}\n#giris .still{"+END+"}\n"+"\n".join(kf)+"\n"
i=g.index('<div class="in">');j=g.index('<section id="about"');intro=g[i:j]
gr=intro[intro.index('<div class="gr">'):intro.rindex("</div></div>")]
still='<div class="in still" aria-hidden="true"><div class="pin">'+gr.replace("<main ","<div ").replace("</main>","</div>")+"</div></div>"
for f in("Tum-sayfa","Tum-sayfa-telefon"):
    x=open(R+f+".dc.html").read();i=x.index('<div class="hr"');j=x.index('<section id="about"')
    x=x[:i]+'<div id="giris">'+intro+still+"</div>\n"+x[j:]
    x=x.replace("</style>",CSS+"</style>",1);open(R+f+".dc.html","w").write(x)
    b=x[x.index("</helmet>"):x.index("</x-dc>")];print(f,b.count("<div"),b.count("</div>"),b.count("<main"),b.count("</main>"))
