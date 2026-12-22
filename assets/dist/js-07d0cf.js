window.KJG_BILDER={"datenschutz-zela-2027-1":["jpg","d44e41f2",[640,1280,1600]],"zela-1":["jpg","d15af792",[640,1280,1600]],"zela-3":["JPG","14f4e449",[640,1280,2048]],"zela-4":["JPG","8c489cc8",[640,1280,2048]],"zela-6":["jpeg","1055fc27",[640,1280,1600]],"zela-7":["JPG","e66e8caf",[640,1280,2048]],"zela-zeit-1":["jpeg","c8566a2d",[640,1280,2048]],"zela-zeit-2":["jpeg","b0f387c7",[640,1200]],"zela-zeit-3":["JPG","e679bbdd",[640,1280,2048]],"zela-zeit-4":["JPG","061c7fbd",[640,1280,2048]],"zela-zeit-5":["JPG","c047e2e1",[640,1280,1800]]},window.kjgBild=function(c){if(c.hasAttribute("srcset")){c.removeAttribute("srcset"),c.removeAttribute("sizes"),c.setAttribute("data-try","-1"),c.src=c.getAttribute("data-base")+"."+c.getAttribute("data-e");return}var h=["jpg","jpeg","png","webp","JPG","JPEG","PNG","WEBP"],n=Number(c.getAttribute("data-try")||0)+1;if(n<h.length)c.setAttribute("data-try",n),c.src=c.getAttribute("data-base")+"."+h[n];else{var m=c.parentNode;m&&m.classList.add("fehlt"),c.remove()}},function(){"use strict";document.documentElement.classList.add("js");const c=document.documentElement.lang==="en",h=c?"../":"",n=(e,t)=>c?t:e,m="kjg.mainzgonsenheim@gmail.com",f="https://www.instagram.com/kjg_gonsenheim",x="https://www.facebook.com/",y="https://www.google.com/maps/search/?api=1&query=Pfarrer-Grimm-Strasse+1%2C+55124+Mainz",a=e=>String(e==null?"":e).replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;"),l=(e,t,s)=>e.hasAttribute(t)?e.getAttribute(t):s,u=e=>{const t=document.createElement("template");return t.innerHTML=e,t.content},v=e=>e.id?` id="${a(e.id)}"`:"",d={runter:`<img class="down" src="${h}icons/pfeil-unten.svg" width="14" height="16" alt="">`,runterGross:`<img class="down" src="${h}icons/pfeil-sprung.svg" width="16" height="26" alt="">`,klein:`<img class="pfeil" src="${h}icons/pfeil-rechts-klein.svg" width="14" height="10" alt="">`,rechts:`<img class="right" src="${h}icons/pfeil-rechts.svg" width="22" height="12" alt="">`,chevron:`<img class="chev" src="${h}icons/chevron-unten.svg" width="22" height="13" alt="">`,menuChevron:`<img class="mn-chev" src="${h}icons/chevron-unten-weiss.svg" width="22" height="13" alt="">`},M=[["zela-2027.html","Zela 2027","Zela 2027"],["events.html","Angebote","Activities"],["soziale-aktionen.html","Soziales","Social"],["team.html","Team","Team"],["faq.html","FAQ","FAQ"]],k=[{titel:["Angebote","Activities"],alle:["events.html","Alle Angebote","All activities"],punkte:[["zela-2027.html","Zela 2027","Zela 2027"],["gruppenstunde.html","Gruppenstunde","Group Meetings"],["mowo.html","MoWo","MoWo"],["trainee-wochenende.html","Trainee-Wochenende","Trainee Weekend"]]},{titel:["Soziales","Social"],alle:["soziale-aktionen.html","Alle sozialen Aktionen","All social projects"],punkte:[["72h-aktion.html","72h-Aktion","72-Hour Project"],["tansania.html","Hilfe f\xFCr Tansania","Help for Tanzania"],["aktion.html","Hilfe im Stadtteil","Help in the Neighbourhood"],["klamottenspende.html","Klamottenspende","Clothing Donation"]]},{titel:["Material ausleihen","Borrow equipment"],alle:["ausleihen.html","Alles zum Ausleihen","Everything to borrow"],punkte:[["bubble-ball.html","Bubble Ball","Bubble Ball"],["zeltverleih.html","Zelte ausleihen","Borrow tents"]]}],G=e=>`<a href="${e[0]}">${n(e[1],e[2])}</a>`,A=e=>`
    <details class="mn-group">
      <summary><a class="mn-titel" href="${e.alle[0]}">${n(...e.titel)}</a>${d.menuChevron}</summary>
      <div class="mn-sub">
        <a class="mn-alle" href="${e.alle[0]}">${n(e.alle[1],e.alle[2])}</a>
        ${e.punkte.map(G).join(`
        `)}
      </div>
    </details>`;function E(e){const t=l(e,"seite","startseite.html"),s=l(e,"aktiv",""),i=M.map(r=>`<a href="${r[0]}"${r[0]===s?' aria-current="page"':""}>${n(r[1],r[2])}</a>`).join(`
      `),o=c?`<a href="../${t}" class="de" lang="de" hreflang="de">DE</a><span class="sep"></span><a href="${t}" class="en active" lang="en" hreflang="en" aria-current="true">EN</a>`:`<a href="${t}" class="de active" lang="de" hreflang="de" aria-current="true">DE</a><span class="sep"></span><a href="en/${t}" class="en" lang="en" hreflang="en">EN</a>`;return u(`<header class="site-header">
  <div class="bar">
    <a class="logo" href="startseite.html" aria-label="${n("KjG Mainz-Gonsenheim \u2013 Startseite","KjG Mainz-Gonsenheim \u2013 Home")}"><img src="${h}assets/img/logo-header.svg" width="250" height="49" alt="${n("KjG \u2013 Katholische junge Gemeinde","KjG \u2013 Catholic Young Community")}"></a>
    <nav class="main-nav" aria-label="${n("Hauptnavigation","Main navigation")}">
      ${i}
    </nav>
    <div class="lang">${o}</div>
    <button class="menu-toggle" aria-label="${n("Men\xFC \xF6ffnen","Open menu")}" aria-expanded="false"><span class="bar1"></span><span class="bar2"></span></button>
  </div>
  <nav class="mobile-nav" aria-label="${n("Mobile Navigation","Mobile navigation")}">
    <a href="zela-2027.html">Zela 2027</a>${A(k[0])}
    ${A(k[1])}
    ${A(k[2])}
    <a href="faq.html">FAQ</a>
    <a href="team.html">Team</a>
    <a href="ueber-uns.html">${n("\xDCber uns","About us")}</a>
  </nav>
</header>`)}function L(){const e=(s,i)=>`<a href="${s}" target="_blank" rel="noopener">${i}</a>`,t=`<a href="mailto:${m}"><span class="z">kjg.mainzgonsenheim@</span><span class="z">gmail.com</span></a>`;return u(`<footer class="site-footer">
  <div class="grid">
    <div class="brand"><a href="startseite.html"><img class="footer-logo" src="${h}assets/img/logo-icon.svg" width="192" height="190" alt="${n("KjG Logo \u2013 zur Startseite","KjG logo \u2013 to the home page")}"></a></div>
    <div class="col col-adresse">
      <h3>${e(y,n("Adresse","Address"))}</h3>
      <ul><li><a class="adr" href="${y}" target="_blank" rel="noopener"><span>Pfarrer-Grimm-Strasse 1</span> <span>55124 Mainz</span></a></li></ul>
    </div>
    <div class="col">
      <h3>${n("Kontakt","Contact")}</h3>
      <ul>
        <li>${t}</li>
        <li><a href="kontakt.html">${n("Kontaktformular","Contact form")}</a></li>
        <li>${e(f,"Instagram")}</li>
        <li>${e(x,"Facebook")}</li>
      </ul>
    </div>
    <div class="col">
      <h3>${n("Quicklinks","Quick links")}</h3>
      <ul>
        <li>${e(f,"Instagram")}</li>
        <li>${t}</li>
      </ul>
    </div>
    <div class="col col-faq">
      <h3>FAQ</h3>
      <ul>
        <li><a href="faq.html">${n("H\xE4ufig gestellte Fragen","Frequently asked questions")}</a></li>
        <li><a href="impressum.html">${n("Impressum","Legal notice")}</a></li>
        <li><a href="datenschutz.html">${n("Datenschutz","Privacy policy")}</a></li>
        <li><a href="datenschutz-zela-2027.html">${n("Datenschutzerkl\xE4rung Zela 2027","Privacy policy Zela 2027")}</a></li>
      </ul>
    </div>
  </div>
</footer>`)}function T(e){const t=l(e,"name",""),s=e.hasAttribute("eager")?"":' loading="lazy"',i=a(l(e,"klasse","media")),o=window.KJG_BILDER,r=o?o[t]:"jpg",g=Array.isArray(r)?r[0]:r,p=Array.isArray(r)&&r[1]?r[2].map(q=>`${h}assets/bilder/${a(t)}-${q}-${r[1]}.webp ${q}w`):null,b=p?` src="${p[Math.min(1,p.length-1)].split(" ")[0]}" srcset="${p.join(",")}" sizes="${s?"auto, ":""}100vw" data-e="${a(g)}"`:` src="${h}bilder/${a(t)}.${g}"`,U=g?`<img${b} data-base="${h}bilder/${a(t)}" alt="${a(l(e,"alt",""))}"${s} decoding="async" onload="this.parentNode.classList.add('geladen')" onerror="kjgBild(this)">`:"";return u(`<div class="${i}${g?"":" fehlt"}" data-bild><span class="ph-label">bilder/${a(t)}.jpg</span>${U}</div>`)}const $=(e,t)=>`<kjg-bild name="${a(l(e,"bild",""))}" alt="${a(l(e,"bild-alt",""))}"${t?" eager":""}></kjg-bild>`;function H(e){const t=l(e,"variante","unter"),s=[...e.querySelectorAll(":scope > a")],i=r=>`<a href="${a(r.getAttribute("href"))}">${t==="start"?d.runterGross:d.runter}<span>${r.innerHTML}</span></a>`,o=n("Inhalt","Contents");return u(t==="start"?`<nav class="jump" aria-label="${o}">
  <div class="wrap">
    <ul>
${s.map(r=>`      <li class="r${r.getAttribute("r")}" style="--x:${r.getAttribute("x")}px">${i(r)}</li>`).join(`
`)}
    </ul>
  </div>
</nav>`:t==="zela"?`<nav class="z-jump" aria-label="${o}">
  <ul>
${s.map(r=>`      <li>${i(r)}</li>`).join(`
`)}
  </ul>
</nav>`:`<section class="jump-section ${a(l(e,"klasse",""))}">
  <div class="container">
    <ul class="jumplinks">
${s.map(r=>`      <li>${i(r)}</li>`).join(`
`)}
    </ul>
  </div>
</section>`)}function j(e,t,s){const i=u(e);return i.querySelector(s).prepend(...t.childNodes),i}function N(e){const t=j(`<section class="${a(l(e,"klasse","tile"))}"${v(e)}><div class="text"></div>${$(e)}</section>`.replace('<div class="text">','<div class="text">'),e,".text");return t.querySelectorAll(".text br").forEach(s=>s.replaceWith(" ")),t.querySelector(".text").insertAdjacentHTML("beforeend",`
    <a class="tile-link" href="${a(e.getAttribute("href"))}">${d.klein}<span>${l(e,"link",n("genauere infos","more info"))}</span></a>`),t}function P(e){const t=j(`<article class="${a(l(e,"klasse","event-tile"))}"${v(e)}><div class="text"></div>${$(e)}</article>`,e,".text");return t.querySelector(".text").insertAdjacentHTML("beforeend",`
      <a class="more" href="${a(e.getAttribute("href"))}">${d.klein}<span>${l(e,"link",n("genauere Infos","more info"))}</span></a>`),t}function I(e){const t=e.querySelector(":scope > h3"),s=[...e.querySelectorAll(":scope > p")],i=u(`<article class="card">${$(e)}<h3></h3><div class="card-text"></div><a class="more-link" href="${a(e.getAttribute("href"))}">${d.rechts}<span>${l(e,"link",n("Weitere Informationen","More information"))}</span></a></article>`);return i.querySelector("h3").replaceWith(t),i.querySelector(".card-text").append(...s),i}function C(e){const t=e.querySelector(":scope > h2"),s=[...e.children].filter(o=>o.matches("p, table")),i=u(`<section class="${a(l(e,"klasse","feature"))}"${v(e)}><div class="text"><div class="body"></div></div>${e.hasAttribute("bild")?$(e):""}</section>`);return i.querySelector(".body").append(...s),i.querySelector(".text").prepend(t),i}function K(e){const t=e.querySelector(":scope > p"),s=e.querySelector(":scope > strong"),i=e.querySelector(":scope > span"),o=e.hasAttribute("bild")?`<div class="circle"><kjg-bild name="${a(e.getAttribute("bild"))}" alt="${a(e.getAttribute("bild-alt"))}" klasse="media round"></kjg-bild></div>`:"",r=u(`<section class="z-quote ${a(l(e,"klasse",e.hasAttribute("bild")?"circle-left":"ohne-bild"))}"><div class="z-quote-inner">${o}<blockquote><footer></footer></blockquote></div></section>`);return r.querySelector("footer").append(s," ",i),r.querySelector("blockquote").prepend(t),r}function B(e){const t=e.querySelector(":scope > span"),s=[...e.children].filter(o=>o!==t),i=u(`<details class="faq-item"><summary>${d.chevron}</summary><div class="answer"></div></details>`);return i.querySelector("summary").prepend(t),i.querySelector(".answer").append(...s),i}function F(e){const t=u(`<section class="${a(l(e,"klasse","hero-simple"))}"><kjg-bild name="${a(e.getAttribute("bild"))}" alt="${a(e.getAttribute("bild-alt"))}" klasse="hero-bg" eager></kjg-bild></section>`);return t.querySelector("section").append(e.querySelector(":scope > h1")),t}function Z(e){const t=u(`<section class="${a(l(e,"klasse","hero-split"))}"><kjg-bild name="${a(e.getAttribute("bild"))}" alt="${a(e.getAttribute("bild-alt"))}" eager></kjg-bild><div class="content"></div></section>`);return t.querySelector(".content").append(...e.childNodes),t}let J=0;function D(e){const t="rs"+ ++J,s=e.querySelector(":scope > p").innerHTML,i=e.querySelector(":scope > span")?e.querySelector(":scope > span").textContent:"";return u(`<section class="ratespiel" data-start="${a(l(e,"start",""))}" data-loesung="${a(l(e,"loesung",""))}" data-einheit="${a(i)}" aria-labelledby="${t}-t">
  <div class="rs-box">
    <h2 id="${t}-t">${n("Sch\xE4tz mal!","Have a guess!")}</h2>
    <p class="rs-frage" id="${t}-f">${s}</p>
    <div class="rs-regler"><output class="rs-wert" for="${t}-r"></output><span class="rs-einheit">${a(i)}</span></div>
    <input type="range" id="${t}-r" class="rs-range" min="${a(l(e,"min","0"))}" max="${a(l(e,"max","100"))}" step="${a(l(e,"schritt","1"))}" aria-labelledby="${t}-f">
    <button type="button" class="btn rs-los">${n("Aufl\xF6sen","Reveal")}</button>
    <p class="rs-ergebnis" role="status" aria-live="polite" hidden></p>
  </div>
</section>`)}const z={uhr:["stat-uhr",44,44],haus:["stat-haus",44,44],herz:["stat-herz",44,44],shirt:["stat-shirt",44,44],stern:["stat-stern",44,44],kalender:["stat-kalender",44,44],gruppenleiter:["team-gruppenleiter",48,36],zelt:["team-zelte",42,33],gruppe:["team-dioezesanverbaende",44,44],kjg:["team-kjg-seit",45,44]};function O(e){const t=[...e.querySelectorAll(":scope > span")],s=1240/t.length,i=t.map((o,r)=>{const[g,p,b]=z[o.getAttribute("icon")]||z.stern;return`<li style="left:${(s*(r+.5)-150).toFixed(1)}px"><img class="icon" src="${h}icons/${g}.svg" width="${p}" height="${b}" alt="" style="left:${((300-p)/2).toFixed(1)}px;top:${(32+(44-b)/2).toFixed(1)}px"><span class="num">${a(o.getAttribute("zahl"))}</span><span class="label">${o.innerHTML}</span></li>`});return u(`<section class="stats stats-${t.length}" aria-label="${n("Zahlen","Figures")}">
  <ul>
    ${i.join(`
    `)}
  </ul>
</section>`)}function W(e){const t=e&&e.querySelector(":scope > h2"),s=e&&e.querySelector(":scope > p"),i=t?t.innerHTML:n("Habt ihr Fragen oder wollt mitmachen?","Questions, or want to join in?"),o=s?s.innerHTML:n("Schreibt uns eine Mail oder meldet euch \xFCber Instagram \u2013 wir antworten gern und helfen euch weiter.","Send us an email or get in touch on Instagram \u2013 we are happy to answer and help.");return u(`<section class="kontakt-band" aria-labelledby="kontakt-titel">
  <div class="kontakt-inner">
    <h2 id="kontakt-titel">${i}</h2>
    <p>${o}</p>
    <div class="kontakt-btns">
      <a class="btn" href="${a(l(e,"formular","kontakt.html"))}">${n("Kontaktformular","Contact form")}</a>
      ${e&&e.hasAttribute("nur-formular")?"":`<a class="btn" href="mailto:${m}">${n("E-Mail","Email")}</a>
      <a class="btn" href="${f}" target="_blank" rel="noopener">Instagram</a>`}
    </div>
  </div>
</section>`)}function Q(){return u(`<button type="button" class="scroll-hinweis"><span>${n("\xDCberspringen","Skip")}</span><img src="${h}icons/pfeil-unten-weiss.svg" width="22" height="25" alt=""></button>`)}const w={"kjg-header":E,"kjg-footer":L,"kjg-bild":T,"kjg-sprung":H,"kjg-kachel":N,"kjg-eventkachel":P,"kjg-karte":I,"kjg-abschnitt":C,"kjg-zitat":K,"kjg-zahlen":O,"kjg-ratespiel":D,"kjg-kontakt":W,"kjg-scrollhinweis":Q,"kjg-frage":B,"kjg-hero":F,"kjg-hero-split":Z},_=Object.keys(w).join(",");function R(){for(let e=0;e<6;e++){const t=document.querySelectorAll(_);if(!t.length)break;t.forEach(s=>{s.isConnected&&s.replaceWith(w[s.localName](s))})}}function S(){R(),document.documentElement.classList.add("bereit")}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",S):S()}();
