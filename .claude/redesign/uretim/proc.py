B.update(onbp_v="300ca836be1f49c718db8d5575007d46",mealp_v="8e4e8ca7e6261ec3bdb848ae71e933ab",jlist_v="a2f18b38ff4197f15b375cf416de2b95",onbp_p="90fb35baa577f8a84a7d1094823a0aed",mealp_p="cab64084cf597075a7e6c77446887181",jlist_p="71902fb4c49ed6aa07d481c15034ee41",strip="eb99c2ad23545a105f7d6105813b1aa5",zart1="1100449a443debae3ab85335f9add058");json.dump(B,open(S+"blobs4.json","w"))
pv=lambda k,a,st,c="":f'<video class="{c}" src="{U(k+"_v")}" poster="{U(k+"_p")}" autoPlay="{{{{play}}}}" muted="{{{{yes}}}}" loop="{{{{yes}}}}" playsInline="{{{{yes}}}}" aria-label="{a}" style="display: block; {st}"></video>'
P_=L["process_section"]
PHR="border-radius: 15.5% / 7.4%; box-shadow: 0 0 0 1px rgba(0,0,0,.12), 0 16px 36px rgba(20,16,60,.28)"
PROC=sec("process","pr","#F5F5F7",f'''
<h2 id="pr" style="{H2}; text-align: center">Tasarımdan yayına,<br>{P_["title_bold"]}</h2>
<div class="pc" style="display: grid; grid-template-columns: 5fr 7fr; grid-template-rows: 500px 322px; gap: 20px">
<div class="c1" style="grid-row: 1 / 3; {CARD}; gap: 28px">{txt("Tasarım",P_["design_card_description"])}
<div class="mz" style="flex: 1; min-height: 0; margin: 0 16px 16px; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); grid-template-rows: minmax(0, 50fr) minmax(0, 25fr) minmax(0, 25fr); gap: 12px">
<div class="tl" style="grid-column: 1 / -1; background: #EFEAFF">{pv("dial","Fit&amp;Lit’te tartı kadranının mezuraya dönüşmesi","width: 100%; height: 100%; object-fit: cover; object-position: 50% 46%; mix-blend-mode: multiply")}</div>
<div class="tl" style="grid-row: 2 / 4; background: linear-gradient(#D9D0FF, #F0ECFF); display: flex; justify-content: center; align-items: flex-start">{pv("onbp","Fit&amp;Lit tanıtım ekranları",f"width: 80%; height: auto; margin-top: 20px; {PHR}")}</div>
<div class="tl" style="background: #E6F0E8"><img class="pan" src="{U("m_hex")}" alt="Quartiers menü ikonları" style="display: block; width: 100%; height: 100%; object-fit: cover; object-position: 50% 6%; mix-blend-mode: multiply"></div>
<div class="tl" style="background: #E3F2FD"><img src="{U("m_act")}" alt="Actio karşılama çizimi" style="position: absolute; inset: 0; width: 100%; height: 100%; object-fit: contain; padding: 12px; box-sizing: border-box; mix-blend-mode: multiply"><img class="xf" src="{U("zart1")}" alt="Zeynep Dikdüş sitesinden bir çizim" style="position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: 50% 62%"></div>
</div></div>
<div class="c2" style="{CARD}">{txt("Geliştirme",P_["development_card_description"])}
<div class="dv" style="position: relative; flex: 1; min-height: 0; margin: 0 36px"><div style="height: 100%; border-radius: 12px 12px 0 0; overflow: hidden; box-shadow: 0 0 0 1px rgba(0,0,0,.1), 0 20px 50px rgba(0,0,0,.14)">{pv("jlist","Jourlay’de villaları sıralama, villa sayfası ve müsaitlik takvimi","width: 100%; height: 100%; object-fit: cover; object-position: 0 0")}</div>{pv("mealp","Fit&amp;Lit’te fotoğraftan kalori hesaplama",f"position: absolute; right: -8px; top: 34px; width: 25%; height: auto; {PHR}","mp")}</div></div>
<div class="c3" style="{CARD}; justify-content: space-between">{txt(P_["improvement_card_title"],P_["improvement_card_description"])}
<div role="img" aria-label="Docker, Google Play, Google Analytics, NGINX, Sentry ve App Store" style="overflow: hidden; margin-bottom: 48px; -webkit-mask-image: linear-gradient(90deg, transparent, #000 9%, #000 91%, transparent); mask-image: linear-gradient(90deg, transparent, #000 9%, #000 91%, transparent)"><div class="mq" style="display: flex; width: max-content"><img src="{U("strip")}" alt="" style="display: block; height: 52px; width: auto; flex: none"><img src="{U("strip")}" alt="" style="display: block; height: 52px; width: auto; flex: none"></div></div></div>
</div>''')
CCSS+="""
.tl{position:relative;border-radius:16px;overflow:hidden;min-width:0;min-height:0;isolation:isolate}
@media(max-width:860px){.pc .c1{height:auto!important}.mz{flex:none!important;height:600px;margin:0 14px 14px!important}.pc .dv{flex:none!important;margin:0 24px!important;height:190px}.pc .c3 .mq img{margin:0!important}.pc .mp{width:32%!important;top:30px!important}}
@media(min-width:600px) and (max-width:860px){.mz{height:820px}.pc .dv{height:370px}}
@media(prefers-reduced-motion:no-preference){.mq{animation:mq 32s linear infinite}.c3:hover .mq{animation-play-state:paused}.pan{animation:pan 13s ease-in-out infinite alternate}.xf{animation:xf 10s ease-in-out infinite}}
@keyframes mq{to{transform:translateX(-50%)}}
@keyframes pan{from{object-position:50% 4%}to{object-position:50% 78%}}
@keyframes xf{0%,40%{opacity:1}50%,90%{opacity:0}100%{opacity:1}}
"""
