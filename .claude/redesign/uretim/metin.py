import json
R="/private/tmp/claude-501/s/833519749587/scratchpad/c/project/"
L=json.load(open("/Users/erincpolat/Desktop/projects/erinc-polat-website/src/locales/tr.json"));w=L["who_am_i_section"];p=L["process_section"]
IY="Ürününüzü yayına alıyor, analitik araçlarını kuruyorum. Yayından sonra bakım, yeni özellikler ve arama görünürlüğüyle destek oluyor, ürününüze yapay zekâ özellikleri ekliyorum."
P=[(p["improvement_card_description"],IY),
(w["ai_products_description"],"Sesi, belgeyi ve fotoğrafı veriye dönüştüren, tekrarlayan işleri azaltan ürünler ve otomasyonlar geliştiriyorum."),
(w["agentic_coding_title"],"Mevcut ürününüze yapay zekâ"),
(w["agentic_coding_description"],"Çalışan sitenize veya uygulamanıza yapay zekâ özellikleri ekliyor, mevcut sistemlerinizle entegre ediyorum.")]
for f in("Tum-sayfa","Tum-sayfa-telefon","Surec-4-Yeni","Giris-duvar","Giris-duvar-telefon"):
    x=open(R+f+".dc.html").read();n=[x.count(a) for a,_ in P]
    for a,b in P: x=x.replace(a,b)
    open(R+f+".dc.html","w").write(x);print(f,n,"agentic" in x.lower())
