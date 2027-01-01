import json,sys
S="/private/tmp/claude-501/s/833519749587/scratchpad/"
L=json.load(open("/Users/erincpolat/Desktop/projects/erinc-polat-website/src/locales/tr.json"))
w,p,c,k=L["who_am_i_section"],L["process_section"],L["contact_header"],L["my_works_section"]
s=open(S+"gen7.py").read()
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a); s=s.replace(a,b)
r('"Hizmetler"','"Hakkımda"')
r("Tasarım, geliştirme, sunucu kurulumu ve yayın tek elden yürür. Yayından sonra da bakım ve yeni özelliklerle destek sürer.",w["development_description"])
r("Ürününüze, kullanıcıların işini kolaylaştıran yapay zekâ özellikleri eklenir; tekrarlayan işler otomatik akışlara bırakılır.",w["ai_products_description"])
r("AI araçları ve kodlama ajanları geliştirme sürecini hızlandırır. Mimari kararlar, kod incelemesi ve kalite kontrolü ise geliştiricide kalır.",w["agentic_coding_description"])
own=w["introduction"].split(". ",1)[1]
r("Polat Software yeni ürünler geliştirir, mevcut platformları iyileştirir. Kullanıcı ihtiyaçlarını, teknik gereksinimleri ve mevcut sistemlerinizi birlikte ele alır.",own)
r("Erinç Polat, kurucu</span><br>Her projeyi ilk görüşmeden yayına kadar bizzat yürütür.","Erinç Polat</span><br>"+L["structured_data"]["job_title"])
r("Tasarımdan yayına,<br>yayından sonrasına.","Tasarımdan yayına,<br>"+p["title_bold"])
r("İhtiyaçlar ve kullanıcı beklentileri sizinle birlikte netleştirilir. Arayüzler marka kimliğinize uygun ve kolay kullanılacak şekilde tasarlanır.",p["design_card_description"])
r("Tasarım çalışan bir ürüne dönüşür. Web veya mobil uygulama geliştirilir, sunucu altyapısı kurulur ve mevcut sistemlerinizle entegre edilir.",p["development_card_description"])
r("Yayın ve iyileştirme",p["improvement_card_title"])
r("Ürün yayına alınır, analitik araçları kurulur. Bakım, yeni özellikler ve arama görünürlüğü çalışmaları yayından sonra da devam eder.",p["improvement_card_description"])
r("Uçtan uca tasarlanıp geliştirilen mobil uygulamalar ve web platformları.",k["description"])
r("Fikrinizi ve ihtiyaçlarınızı paylaşın, size uygun yol haritasını birlikte çıkaralım.",c["subtitle"])
r("Kurucunun özgeçmişi",L["contact_form"]["resume_text"])
r("© 2027 Polat Software.","© 2027 Erinç Polat.")
r('"Polat Software web ve mobil ürünler tasarlar, geliştirir ve yayına alır."',"a")
r('"Tum-sayfa-Kurumsal.dc.html","Tüm sayfa, kurumsal dil"','"Tum-sayfa.dc.html","Tüm sayfa"')
r("Tum-sayfa-Kurumsal-telefon","Tum-sayfa-telefon")
exec(compile(s,"g","exec"))
