window.KJG_BILDER={"datenschutz-zela-2027-1":["jpg","d44e41f2",[640,1280,1600]],"zela-1":["jpg","d15af792",[640,1280,1600]],"zela-3":["JPG","14f4e449",[640,1280,2048]],"zela-4":["JPG","8c489cc8",[640,1280,2048]],"zela-6":["jpeg","1055fc27",[640,1280,1600]],"zela-7":["JPG","e66e8caf",[640,1280,2048]],"zela-zeit-1":["jpeg","c8566a2d",[640,1280,2048]],"zela-zeit-2":["jpeg","b0f387c7",[640,1200]],"zela-zeit-3":["JPG","e679bbdd",[640,1280,2048]],"zela-zeit-4":["JPG","061c7fbd",[640,1280,2048]],"zela-zeit-5":["JPG","c047e2e1",[640,1280,1800]]},window.kjgBild=function(c){if(c.hasAttribute("srcset")){c.removeAttribute("srcset"),c.removeAttribute("sizes"),c.setAttribute("data-try","-1"),c.src=c.getAttribute("data-base")+"."+c.getAttribute("data-e");return}var d=["jpg","jpeg","png","webp","JPG","JPEG","PNG","WEBP"],s=Number(c.getAttribute("data-try")||0)+1;if(s<d.length)c.setAttribute("data-try",s),c.src=c.getAttribute("data-base")+"."+d[s];else{var $=c.parentNode;$&&$.classList.add("fehlt"),c.remove()}},function(){"use strict";document.documentElement.classList.add("js");const c=document.documentElement.lang==="en",d=c?"../":"",s=(e,t)=>c?t:e,$="kjg.mainzgonsenheim@gmail.com",f="https://www.instagram.com/kjg_gonsenheim",M="https://www.facebook.com/",z="https://www.google.com/maps/search/?api=1&query=Pfarrer-Grimm-Strasse+1%2C+55124+Mainz",n=e=>String(e==null?"":e).replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;"),l=(e,t,a)=>e.hasAttribute(t)?e.getAttribute(t):a,u=e=>{const t=document.createElement("template");return t.innerHTML=e,t.content},v=e=>e.id?` id="${n(e.id)}"`:"",g={runter:`<img class="down" src="${d}icons/pfeil-unten.svg" width="14" height="16" alt="">`,runterGross:`<img class="down" src="${d}icons/pfeil-sprung.svg" width="16" height="26" alt="">`,klein:`<img class="pfeil" src="${d}icons/pfeil-rechts-klein.svg" width="14" height="10" alt="">`,rechts:`<img class="right" src="${d}icons/pfeil-rechts.svg" width="22" height="12" alt="">`,chevron:`<img class="chev" src="${d}icons/chevron-unten.svg" width="22" height="13" alt="">`,menuChevron:`<img class="mn-chev" src="${d}icons/chevron-unten-weiss.svg" width="22" height="13" alt="">`},x=[["zela-2027.html","Zela 2027","Zela 2027"],["events.html","Angebote","Activities"],["soziale-aktionen.html","Soziales","Social"],["team.html","Team","Team"],["faq.html","FAQ","FAQ"]],k=[{titel:["Angebote","Activities"],alle:["events.html","Alle Angebote","All activities"],punkte:[["zela-2027.html","Zela 2027","Zela 2027"],["gruppenstunde.html","Gruppenstunde","Group Meetings"],["mowo.html","MoWo","MoWo"],["trainee-wochenende.html","Trainee-Wochenende","Trainee Weekend"]]},{titel:["Soziales","Social"],alle:["soziale-aktionen.html","Alle sozialen Aktionen","All social projects"],punkte:[["72h-aktion.html","72h-Aktion","72-Hour Project"],["tansania.html","Hilfe f\xFCr Tansania","Help for Tanzania"],["aktion.html","Hilfe im Stadtteil","Help in the Neighbourhood"],["klamottenspende.html","Klamottenspende","Clothing Donation"]]},{titel:["Material ausleihen","Borrow equipment"],alle:["ausleihen.html","Alles zum Ausleihen","Everything to borrow"],punkte:[["bubble-ball.html","Bubble Ball","Bubble Ball"],["zeltverleih.html","Zelte ausleihen","Borrow tents"]]}],G=e=>`<a href="${e[0]}">${s(e[1],e[2])}</a>`,A=e=>`
    <details class="mn-group">
      <summary><a class="mn-titel" href="${e.alle[0]}">${s(...e.titel)}</a>${g.menuChevron}</summary>
      <div class="mn-sub">
        <a class="mn-alle" href="${e.alle[0]}">${s(e.alle[1],e.alle[2])}</a>
        ${e.punkte.map(G).join(`
        `)}
      </div>
    </details>`;function E(e){const t=l(e,"seite","startseite.html"),a=l(e,"aktiv",""),i=x.map(r=>`<a href="${r[0]}"${r[0]===a?' aria-current="page"':""}>${s(r[1],r[2])}</a>`).join(`
      `),o=c?`<a href="../${t}" class="de" lang="de" hreflang="de">DE</a><span class="sep"></span><a href="${t}" class="en active" lang="en" hreflang="en" aria-current="true">EN</a>`:`<a href="${t}" class="de active" lang="de" hreflang="de" aria-current="true">DE</a><span class="sep"></span><a href="en/${t}" class="en" lang="en" hreflang="en">EN</a>`;return u(`<header class="site-header">
  <div class="bar">
    <a class="logo" href="startseite.html" aria-label="${s("KjG Mainz-Gonsenheim \u2013 Startseite","KjG Mainz-Gonsenheim \u2013 Home")}"><img src="${d}assets/img/logo-header.svg" width="250" height="49" alt="${s("KjG \u2013 Katholische junge Gemeinde","KjG \u2013 Catholic Young Community")}"></a>
    <nav class="main-nav" aria-label="${s("Hauptnavigation","Main navigation")}">
      ${i}
    </nav>
    <div class="lang">${o}</div>
    <button class="menu-toggle" aria-label="${s("Men\xFC \xF6ffnen","Open menu")}" aria-expanded="false"><span class="bar1"></span><span class="bar2"></span></button>
  </div>
  <nav class="mobile-nav" aria-label="${s("Mobile Navigation","Mobile navigation")}">
    <a href="zela-2027.html">Zela 2027</a>${A(k[0])}
    ${A(k[1])}
    ${A(k[2])}
    <a href="faq.html">FAQ</a>
    <a href="team.html">Team</a>
    <a href="ueber-uns.html">${s("\xDCber uns","About us")}</a>
  </nav>
</header>`)}function L(){const e=(a,i)=>`<a href="${a}" target="_blank" rel="noopener">${i}</a>`,t=`<a href="mailto:${$}"><span class="z">kjg.mainzgonsenheim@</span><span class="z">gmail.com</span></a>`;return u(`<footer class="site-footer">
  <div class="grid">
    <div class="brand"><a href="startseite.html"><img class="footer-logo" src="${d}assets/img/logo-icon.svg" width="192" height="190" alt="${s("KjG Logo \u2013 zur Startseite","KjG logo \u2013 to the home page")}"></a></div>
    <div class="col col-adresse">
      <h3>${e(z,s("Adresse","Address"))}</h3>
      <ul><li><a class="adr" href="${z}" target="_blank" rel="noopener"><span>Pfarrer-Grimm-Strasse 1</span> <span>55124 Mainz</span></a></li></ul>
    </div>
    <div class="col">
      <h3>${s("Kontakt","Contact")}</h3>
      <ul>
        <li>${t}</li>
        <li><a href="kontakt.html">${s("Kontaktformular","Contact form")}</a></li>
        <li>${e(f,"Instagram")}</li>
        <li>${e(M,"Facebook")}</li>
      </ul>
    </div>
    <div class="col">
      <h3>${s("Quicklinks","Quick links")}</h3>
      <ul>
        <li>${e(f,"Instagram")}</li>
        <li>${t}</li>
      </ul>
    </div>
    <div class="col col-faq">
      <h3>FAQ</h3>
      <ul>
        <li><a href="faq.html">${s("H\xE4ufig gestellte Fragen","Frequently asked questions")}</a></li>
        <li><a href="impressum.html">${s("Impressum","Legal notice")}</a></li>
        <li><a href="datenschutz.html">${s("Datenschutz","Privacy policy")}</a></li>
        <li><a href="datenschutz-zela-2027.html">${s("Datenschutzerkl\xE4rung Zela 2027","Privacy policy Zela 2027")}</a></li>
      </ul>
    </div>
  </div>
</footer>`)}function T(e){const t=l(e,"name",""),a=e.hasAttribute("eager")?"":' loading="lazy"',i=n(l(e,"klasse","media")),o=window.KJG_BILDER,r=o?o[t]:"jpg",p=Array.isArray(r)?r[0]:r,h=Array.isArray(r)&&r[1]?r[2].map(S=>`${d}assets/bilder/${n(t)}-${S}-${r[1]}.webp ${S}w`):null,m=h?` src="${h[Math.min(1,h.length-1)].split(" ")[0]}" srcset="${h.join(",")}" sizes="${a?"auto, ":""}100vw" data-e="${n(p)}"`:` src="${d}bilder/${n(t)}.${p}"`,U=p?`<img${m} data-base="${d}bilder/${n(t)}" alt="${n(l(e,"alt",""))}"${a} decoding="async" onload="this.parentNode.classList.add('geladen')" onerror="kjgBild(this)">`:"";return u(`<div class="${i}${p?"":" fehlt"}" data-bild><span class="ph-label">bilder/${n(t)}.jpg</span>${U}</div>`)}const b=(e,t)=>`<kjg-bild name="${n(l(e,"bild",""))}" alt="${n(l(e,"bild-alt",""))}"${t?" eager":""}></kjg-bild>`;function H(e){const t=l(e,"variante","unter"),a=[...e.querySelectorAll(":scope > a")],i=r=>`<a href="${n(r.getAttribute("href"))}">${t==="start"?g.runterGross:g.runter}<span>${r.innerHTML}</span></a>`,o=s("Inhalt","Contents");return u(t==="start"?`<nav class="jump" aria-label="${o}">
  <div class="wrap">
    <ul>
${a.map(r=>`      <li class="r${r.getAttribute("r")}" style="--x:${r.getAttribute("x")}px">${i(r)}</li>`).join(`
`)}
    </ul>
  </div>
</nav>`:t==="zela"?`<nav class="z-jump" aria-label="${o}">
  <ul>
${a.map(r=>`      <li>${i(r)}</li>`).join(`
`)}
  </ul>
</nav>`:`<section class="jump-section ${n(l(e,"klasse",""))}">
  <div class="container">
    <ul class="jumplinks">
${a.map(r=>`      <li>${i(r)}</li>`).join(`
`)}
    </ul>
  </div>
</section>`)}function y(e,t,a){const i=u(e);return i.querySelector(a).prepend(...t.childNodes),i}function N(e){const t=y(`<section class="${n(l(e,"klasse","tile"))}"${v(e)}><div class="text"></div>${b(e)}</section>`.replace('<div class="text">','<div class="text">'),e,".text");return t.querySelectorAll(".text br").forEach(a=>a.replaceWith(" ")),t.querySelector(".text").insertAdjacentHTML("beforeend",`
    <a class="tile-link" href="${n(e.getAttribute("href"))}">${g.klein}<span>${l(e,"link",s("genauere infos","more info"))}</span></a>`),t}function P(e){const t=y(`<article class="${n(l(e,"klasse","event-tile"))}"${v(e)}><div class="text"></div>${b(e)}</article>`,e,".text");return t.querySelector(".text").insertAdjacentHTML("beforeend",`
      <a class="more" href="${n(e.getAttribute("href"))}">${g.klein}<span>${l(e,"link",s("genauere Infos","more info"))}</span></a>`),t}function I(e){const t=e.querySelector(":scope > h3"),a=[...e.querySelectorAll(":scope > p")],i=u(`<article class="card">${b(e)}<h3></h3><div class="card-text"></div><a class="more-link" href="${n(e.getAttribute("href"))}">${g.rechts}<span>${l(e,"link",s("Weitere Informationen","More information"))}</span></a></article>`);return i.querySelector("h3").replaceWith(t),i.querySelector(".card-text").append(...a),i}function C(e){const t=e.querySelector(":scope > h2"),a=[...e.children].filter(o=>o.matches("p, table")),i=u(`<section class="${n(l(e,"klasse","feature"))}"${v(e)}><div class="text"><div class="body"></div></div>${e.hasAttribute("bild")?b(e):""}</section>`);return i.querySelector(".body").append(...a),i.querySelector(".text").prepend(t),i}function K(e){const t=e.querySelector(":scope > p"),a=e.querySelector(":scope > strong"),i=e.querySelector(":scope > span"),o=e.hasAttribute("bild")?`<div class="circle"><kjg-bild name="${n(e.getAttribute("bild"))}" alt="${n(e.getAttribute("bild-alt"))}" klasse="media round"></kjg-bild></div>`:"",r=u(`<section class="z-quote ${n(l(e,"klasse",e.hasAttribute("bild")?"circle-left":"ohne-bild"))}"><div class="z-quote-inner">${o}<blockquote><footer></footer></blockquote></div></section>`);return r.querySelector("footer").append(a," ",i),r.querySelector("blockquote").prepend(t),r}function B(e){const t=e.querySelector(":scope > span"),a=[...e.children].filter(o=>o!==t),i=u(`<details class="faq-item"><summary>${g.chevron}</summary><div class="answer"></div></details>`);return i.querySelector("summary").prepend(t),i.querySelector(".answer").append(...a),i}function F(e){const t=u(`<section class="${n(l(e,"klasse","hero-simple"))}"><kjg-bild name="${n(e.getAttribute("bild"))}" alt="${n(e.getAttribute("bild-alt"))}" klasse="hero-bg" eager></kjg-bild></section>`);return t.querySelector("section").append(e.querySelector(":scope > h1")),t}function Z(e){const t=u(`<section class="${n(l(e,"klasse","hero-split"))}"><kjg-bild name="${n(e.getAttribute("bild"))}" alt="${n(e.getAttribute("bild-alt"))}" eager></kjg-bild><div class="content"></div></section>`);return t.querySelector(".content").append(...e.childNodes),t}let J=0;function D(e){const t=l(e,"art","schaetzen"),a="rs"+ ++J,i=e.querySelector(":scope > p").innerHTML,o=[...e.querySelectorAll(":scope > span")],r=t==="quiz"?"":o[0]?o[0].textContent:"",p=t==="quiz"?`<div class="rs-antworten" role="group" aria-labelledby="${a}-f">${o.map((h,m)=>`<button type="button" class="rs-antwort" data-i="${m+1}">${h.innerHTML}</button>`).join("")}</div>`:`<div class="rs-regler"><output class="rs-wert" for="${a}-r">${n(l(e,"start",""))}</output><span class="rs-einheit">${n(r)}</span></div>
      <input type="range" id="${a}-r" class="rs-range" min="${n(l(e,"min","0"))}" max="${n(l(e,"max","100"))}" step="${n(l(e,"schritt","1"))}" aria-labelledby="${a}-f">
      <button type="button" class="btn rs-los">${s("Aufl\xF6sen","Reveal")}</button>`;return u(`<section class="ratespiel" data-art="${n(t)}" data-start="${n(l(e,"start",""))}" data-loesung="${n(l(e,t==="quiz"?"richtig":"loesung",""))}" data-einheit="${n(r)}" aria-labelledby="${a}-t">
  <div class="rs-box">
    <h2 id="${a}-t">${t==="quiz"?s("Mini-Quiz","Mini quiz"):s("Sch\xE4tz mal!","Have a guess!")}</h2>
    <p class="rs-frage" id="${a}-f">${i}</p>
    ${p}
    <p class="rs-ergebnis" role="status" aria-live="polite" hidden></p>
  </div>
</section>`)}const j={uhr:["stat-uhr",44,44],haus:["stat-haus",44,44],herz:["stat-herz",44,44],shirt:["stat-shirt",44,44],stern:["stat-stern",44,44],kalender:["stat-kalender",44,44],gruppenleiter:["team-gruppenleiter",48,36],zelt:["team-zelte",42,33],gruppe:["team-dioezesanverbaende",44,44],kjg:["team-kjg-seit",45,44]};function O(e){const t=[...e.querySelectorAll(":scope > span")],a=1240/t.length,i=t.map((o,r)=>{const[p,h,m]=j[o.getAttribute("icon")]||j.stern;return`<li style="left:${(a*(r+.5)-150).toFixed(1)}px"><img class="icon" src="${d}icons/${p}.svg" width="${h}" height="${m}" alt="" style="left:${((300-h)/2).toFixed(1)}px;top:${(32+(44-m)/2).toFixed(1)}px"><span class="num">${n(o.getAttribute("zahl"))}</span><span class="label">${o.innerHTML}</span></li>`});return u(`<section class="stats stats-${t.length}" aria-label="${s("Zahlen","Figures")}">
  <ul>
    ${i.join(`
    `)}
  </ul>
</section>`)}function W(e){const t=e&&e.querySelector(":scope > h2"),a=e&&e.querySelector(":scope > p"),i=t?t.innerHTML:s("Habt ihr Fragen oder wollt mitmachen?","Questions, or want to join in?"),o=a?a.innerHTML:s("Schreibt uns eine Mail oder meldet euch \xFCber Instagram \u2013 wir antworten gern und helfen euch weiter.","Send us an email or get in touch on Instagram \u2013 we are happy to answer and help.");return u(`<section class="kontakt-band" aria-labelledby="kontakt-titel">
  <div class="kontakt-inner">
    <h2 id="kontakt-titel">${i}</h2>
    <p>${o}</p>
    <div class="kontakt-btns">
      <a class="btn" href="${n(l(e,"formular","kontakt.html"))}">${s("Kontaktformular","Contact form")}</a>
      ${e&&e.hasAttribute("nur-formular")?"":`<a class="btn" href="mailto:${$}">${s("E-Mail","Email")}</a>
      <a class="btn" href="${f}" target="_blank" rel="noopener">Instagram</a>`}
    </div>
  </div>
</section>`)}function Q(){return u(`<button type="button" class="scroll-hinweis"><span>${s("\xDCberspringen","Skip")}</span><img src="${d}icons/pfeil-unten-weiss.svg" width="22" height="25" alt=""></button>`)}const w={"kjg-header":E,"kjg-footer":L,"kjg-bild":T,"kjg-sprung":H,"kjg-kachel":N,"kjg-eventkachel":P,"kjg-karte":I,"kjg-abschnitt":C,"kjg-zitat":K,"kjg-zahlen":O,"kjg-ratespiel":D,"kjg-kontakt":W,"kjg-scrollhinweis":Q,"kjg-frage":B,"kjg-hero":F,"kjg-hero-split":Z},_=Object.keys(w).join(",");function R(){for(let e=0;e<6;e++){const t=document.querySelectorAll(_);if(!t.length)break;t.forEach(a=>{a.isConnected&&a.replaceWith(w[a.localName](a))})}}function q(){R(),document.documentElement.classList.add("bereit")}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",q):q()}();
