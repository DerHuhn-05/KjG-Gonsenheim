window.KJG_BILDER={"zela-1":"jpg","zela-3":"JPG","zela-4":"JPG","zela-6":"jpeg","zela-7":"JPG","zela-zeit-1":"jpeg","zela-zeit-2":"jpeg","zela-zeit-3":"JPG","zela-zeit-4":"JPG","zela-zeit-5":"JPG"},window.kjgBild=function(h){var c=["jpg","jpeg","png","webp","JPG","JPEG","PNG","WEBP"],a=Number(h.getAttribute("data-try")||0)+1;if(a<c.length)h.setAttribute("data-try",a),h.src=h.getAttribute("data-base")+"."+c[a];else{var g=h.parentNode;g&&g.classList.add("fehlt"),h.remove()}},function(){"use strict";document.documentElement.classList.add("js");const h=document.documentElement.lang==="en",c=h?"../":"",a=(e,t)=>h?t:e,g="kjg.mainzgonsenheim@gmail.com",m="https://www.instagram.com/kjg_gonsenheim",q="https://www.facebook.com/",v="https://www.google.com/maps/search/?api=1&query=Pfarrer-Grimm-Strasse+1%2C+55124+Mainz",l=e=>String(e==null?"":e).replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;"),r=(e,t,n)=>e.hasAttribute(t)?e.getAttribute(t):n,o=e=>{const t=document.createElement("template");return t.innerHTML=e,t.content},$=e=>e.id?` id="${l(e.id)}"`:"",d={runter:`<img class="down" src="${c}icons/pfeil-unten.svg" width="14" height="16" alt="">`,runterGross:`<img class="down" src="${c}icons/pfeil-sprung.svg" width="16" height="26" alt="">`,klein:`<img class="pfeil" src="${c}icons/pfeil-rechts-klein.svg" width="14" height="10" alt="">`,rechts:`<img class="right" src="${c}icons/pfeil-rechts.svg" width="22" height="12" alt="">`,chevron:`<img class="chev" src="${c}icons/chevron-unten.svg" width="22" height="13" alt="">`,menuChevron:`<img class="mn-chev" src="${c}icons/chevron-unten-weiss.svg" width="22" height="13" alt="">`},G=[["zela-2027.html","Zela 2027","Zela 2027"],["events.html","Angebote","Activities"],["soziale-aktionen.html","Soziales","Social"],["team.html","Team","Team"],["faq.html","FAQ","FAQ"]],f=[{titel:["Angebote","Activities"],alle:["events.html","Alle Angebote","All activities"],punkte:[["zela-2027.html","Zela 2027","Zela 2027"],["gruppenstunde.html","Gruppenstunde","Group Meetings"],["mowo.html","MoWo","MoWo"],["trainee-wochenende.html","Trainee-Wochenende","Trainee Weekend"]]},{titel:["Soziales","Social"],alle:["soziale-aktionen.html","Alle sozialen Aktionen","All social projects"],punkte:[["72h-aktion.html","72h-Aktion","72-Hour Project"],["tansania.html","Hilfe f\xFCr Tansania","Help for Tanzania"],["aktion.html","Hilfe im Stadtteil","Help in the Neighbourhood"],["klamottenspende.html","Klamottenspende","Clothing Donation"]]},{titel:["Material ausleihen","Borrow equipment"],alle:["ausleihen.html","Alles zum Ausleihen","Everything to borrow"],punkte:[["bubble-ball.html","Bubble Ball","Bubble Ball"],["zeltverleih.html","Zelte ausleihen","Borrow tents"]]}],M=e=>`<a href="${e[0]}">${a(e[1],e[2])}</a>`,b=e=>`
    <details class="mn-group">
      <summary><a class="mn-titel" href="${e.alle[0]}">${a(...e.titel)}</a>${d.menuChevron}</summary>
      <div class="mn-sub">
        <a class="mn-alle" href="${e.alle[0]}">${a(e.alle[1],e.alle[2])}</a>
        ${e.punkte.map(M).join(`
        `)}
      </div>
    </details>`;function x(e){const t=r(e,"seite","startseite.html"),n=r(e,"aktiv",""),s=G.map(i=>`<a href="${i[0]}"${i[0]===n?' aria-current="page"':""}>${a(i[1],i[2])}</a>`).join(`
      `),u=h?`<a href="../${t}" class="de" lang="de" hreflang="de">DE</a><span class="sep"></span><a href="${t}" class="en active" lang="en" hreflang="en" aria-current="true">EN</a>`:`<a href="${t}" class="de active" lang="de" hreflang="de" aria-current="true">DE</a><span class="sep"></span><a href="en/${t}" class="en" lang="en" hreflang="en">EN</a>`;return o(`<header class="site-header">
  <div class="bar">
    <a class="logo" href="startseite.html" aria-label="${a("KjG Mainz-Gonsenheim \u2013 Startseite","KjG Mainz-Gonsenheim \u2013 Home")}"><img src="${c}assets/img/logo-header.svg" width="250" height="49" alt="${a("KjG \u2013 Katholische junge Gemeinde","KjG \u2013 Catholic Young Community")}"></a>
    <nav class="main-nav" aria-label="${a("Hauptnavigation","Main navigation")}">
      ${s}
    </nav>
    <div class="lang">${u}</div>
    <button class="menu-toggle" aria-label="${a("Men\xFC \xF6ffnen","Open menu")}" aria-expanded="false"><span class="bar1"></span><span class="bar2"></span></button>
  </div>
  <nav class="mobile-nav" aria-label="${a("Mobile Navigation","Mobile navigation")}">
    <a href="zela-2027.html">Zela 2027</a>${b(f[0])}
    ${b(f[1])}
    ${b(f[2])}
    <a href="faq.html">FAQ</a>
    <a href="team.html">Team</a>
    <a href="ueber-uns.html">${a("\xDCber uns","About us")}</a>
  </nav>
</header>`)}function E(){const e=(n,s)=>`<a href="${n}" target="_blank" rel="noopener">${s}</a>`,t=`<a href="mailto:${g}"><span class="z">kjg.mainzgonsenheim@</span><span class="z">gmail.com</span></a>`;return o(`<footer class="site-footer">
  <div class="grid">
    <div class="brand"><a href="startseite.html"><img class="footer-logo" src="${c}assets/img/logo-icon.svg" width="192" height="190" alt="${a("KjG Logo \u2013 zur Startseite","KjG logo \u2013 to the home page")}"></a></div>
    <div class="col col-adresse">
      <h3>${e(v,a("Adresse","Address"))}</h3>
      <ul><li><a class="adr" href="${v}" target="_blank" rel="noopener"><span>Pfarrer-Grimm-Strasse 1</span> <span>55124 Mainz</span></a></li></ul>
    </div>
    <div class="col">
      <h3>${a("Kontakt","Contact")}</h3>
      <ul>
        <li>${t}</li>
        <li><a href="kontakt.html">${a("Kontaktformular","Contact form")}</a></li>
        <li>${e(m,"Instagram")}</li>
        <li>${e(q,"Facebook")}</li>
      </ul>
    </div>
    <div class="col">
      <h3>${a("Quicklinks","Quick links")}</h3>
      <ul>
        <li>${e(m,"Instagram")}</li>
        <li>${t}</li>
      </ul>
    </div>
    <div class="col col-faq">
      <h3>FAQ</h3>
      <ul>
        <li><a href="faq.html">${a("H\xE4ufig gestellte Fragen","Frequently asked questions")}</a></li>
        <li><a href="impressum.html">${a("Impressum","Legal notice")}</a></li>
        <li><a href="datenschutz.html">${a("Datenschutz","Privacy policy")}</a></li>
        <li><a href="datenschutz-zela-2027.html">${a("Datenschutzerkl\xE4rung Zela 2027","Privacy policy Zela 2027")}</a></li>
      </ul>
    </div>
  </div>
</footer>`)}function L(e){const t=r(e,"name",""),n=e.hasAttribute("eager")?"":' loading="lazy"',s=l(r(e,"klasse","media")),u=window.KJG_BILDER,i=u?u[t]:"jpg",k=i?`<img src="${c}bilder/${l(t)}.${i}" data-base="${c}bilder/${l(t)}" alt="${l(r(e,"alt",""))}"${n} decoding="async" onload="this.parentNode.classList.add('geladen')" onerror="kjgBild(this)">`:"";return o(`<div class="${s}${i?"":" fehlt"}" data-bild><span class="ph-label">bilder/${l(t)}.jpg</span>${k}</div>`)}const p=(e,t)=>`<kjg-bild name="${l(r(e,"bild",""))}" alt="${l(r(e,"bild-alt",""))}"${t?" eager":""}></kjg-bild>`;function T(e){const t=r(e,"variante","unter"),n=[...e.querySelectorAll(":scope > a")],s=i=>`<a href="${l(i.getAttribute("href"))}">${t==="start"?d.runterGross:d.runter}<span>${i.innerHTML}</span></a>`,u=a("Inhalt","Contents");return o(t==="start"?`<nav class="jump" aria-label="${u}">
  <div class="wrap">
    <ul>
${n.map(i=>`      <li class="r${i.getAttribute("r")}" style="--x:${i.getAttribute("x")}px">${s(i)}</li>`).join(`
`)}
    </ul>
  </div>
</nav>`:t==="zela"?`<nav class="z-jump" aria-label="${u}">
  <ul>
${n.map(i=>`      <li>${s(i)}</li>`).join(`
`)}
  </ul>
</nav>`:`<section class="jump-section ${l(r(e,"klasse",""))}">
  <div class="container">
    <ul class="jumplinks">
${n.map(i=>`      <li>${s(i)}</li>`).join(`
`)}
    </ul>
  </div>
</section>`)}function j(e,t,n){const s=o(e);return s.querySelector(n).prepend(...t.childNodes),s}function N(e){const t=j(`<section class="${l(r(e,"klasse","tile"))}"${$(e)}><div class="text"></div>${p(e)}</section>`.replace('<div class="text">','<div class="text">'),e,".text");return t.querySelectorAll(".text br").forEach(n=>n.replaceWith(" ")),t.querySelector(".text").insertAdjacentHTML("beforeend",`
    <a class="tile-link" href="${l(e.getAttribute("href"))}">${d.klein}<span>${r(e,"link",a("genauere infos","more info"))}</span></a>`),t}function P(e){const t=j(`<article class="${l(r(e,"klasse","event-tile"))}"${$(e)}><div class="text"></div>${p(e)}</article>`,e,".text");return t.querySelector(".text").insertAdjacentHTML("beforeend",`
      <a class="more" href="${l(e.getAttribute("href"))}">${d.klein}<span>${r(e,"link",a("genauere Infos","more info"))}</span></a>`),t}function H(e){const t=e.querySelector(":scope > h3"),n=[...e.querySelectorAll(":scope > p")],s=o(`<article class="card">${p(e)}<h3></h3><div class="card-text"></div><a class="more-link" href="${l(e.getAttribute("href"))}">${d.rechts}<span>${r(e,"link",a("Weitere Informationen","More information"))}</span></a></article>`);return s.querySelector("h3").replaceWith(t),s.querySelector(".card-text").append(...n),s}function I(e){const t=e.querySelector(":scope > h2"),n=[...e.querySelectorAll(":scope > p")],s=o(`<section class="${l(r(e,"klasse","feature"))}"${$(e)}><div class="text"><div class="body"></div></div>${e.hasAttribute("bild")?p(e):""}</section>`);return s.querySelector(".body").append(...n),s.querySelector(".text").prepend(t),s}function C(e){const t=e.querySelector(":scope > p"),n=e.querySelector(":scope > strong"),s=e.querySelector(":scope > span"),u=e.hasAttribute("bild")?`<div class="circle"><kjg-bild name="${l(e.getAttribute("bild"))}" alt="${l(e.getAttribute("bild-alt"))}" klasse="media round"></kjg-bild></div>`:"",i=o(`<section class="z-quote ${l(r(e,"klasse",e.hasAttribute("bild")?"circle-left":"ohne-bild"))}"><div class="z-quote-inner">${u}<blockquote><footer></footer></blockquote></div></section>`);return i.querySelector("footer").append(n," ",s),i.querySelector("blockquote").prepend(t),i}function K(e){const t=e.querySelector(":scope > span"),n=e.querySelector(":scope > p"),s=o(`<details class="faq-item"><summary>${d.chevron}</summary><div class="answer"></div></details>`);return s.querySelector("summary").prepend(t),s.querySelector(".answer").append(n),s}function B(e){const t=o(`<section class="${l(r(e,"klasse","hero-simple"))}"><kjg-bild name="${l(e.getAttribute("bild"))}" alt="${l(e.getAttribute("bild-alt"))}" klasse="hero-bg" eager></kjg-bild></section>`);return t.querySelector("section").append(e.querySelector(":scope > h1")),t}function F(e){const t=o(`<section class="${l(r(e,"klasse","hero-split"))}"><kjg-bild name="${l(e.getAttribute("bild"))}" alt="${l(e.getAttribute("bild-alt"))}" eager></kjg-bild><div class="content"></div></section>`);return t.querySelector(".content").append(...e.childNodes),t}const A={uhr:["stat-uhr",44,44],haus:["stat-haus",44,44],herz:["stat-herz",44,44],shirt:["stat-shirt",44,44],stern:["stat-stern",44,44],kalender:["stat-kalender",44,44],gruppenleiter:["team-gruppenleiter",48,36],zelt:["team-zelte",42,33],gruppe:["team-dioezesanverbaende",44,44],kjg:["team-kjg-seit",45,44]};function J(e){const t=[...e.querySelectorAll(":scope > span")],n=1240/t.length,s=t.map((u,i)=>{const[k,w,S]=A[u.getAttribute("icon")]||A.stern;return`<li style="left:${(n*(i+.5)-150).toFixed(1)}px"><img class="icon" src="${c}icons/${k}.svg" width="${w}" height="${S}" alt="" style="left:${((300-w)/2).toFixed(1)}px;top:${(32+(44-S)/2).toFixed(1)}px"><span class="num">${l(u.getAttribute("zahl"))}</span><span class="label">${u.innerHTML}</span></li>`});return o(`<section class="stats stats-${t.length}" aria-label="${a("Zahlen","Figures")}">
  <ul>
    ${s.join(`
    `)}
  </ul>
</section>`)}function Z(e){const t=e&&e.querySelector(":scope > h2"),n=e&&e.querySelector(":scope > p"),s=t?t.innerHTML:a("Habt ihr Fragen oder wollt mitmachen?","Questions, or want to join in?"),u=n?n.innerHTML:a("Schreibt uns eine Mail oder meldet euch \xFCber Instagram \u2013 wir antworten gern und helfen euch weiter.","Send us an email or get in touch on Instagram \u2013 we are happy to answer and help.");return o(`<section class="kontakt-band" aria-labelledby="kontakt-titel">
  <div class="kontakt-inner">
    <h2 id="kontakt-titel">${s}</h2>
    <p>${u}</p>
    <div class="kontakt-btns">
      <a class="btn" href="${l(r(e,"formular","kontakt.html"))}">${a("Kontaktformular","Contact form")}</a>
      ${e&&e.hasAttribute("nur-formular")?"":`<a class="btn" href="mailto:${g}">${a("E-Mail","Email")}</a>
      <a class="btn" href="${m}" target="_blank" rel="noopener">Instagram</a>`}
    </div>
  </div>
</section>`)}function D(){return o(`<button type="button" class="scroll-hinweis"><span>${a("\xDCberspringen","Skip")}</span><img src="${c}icons/pfeil-unten-weiss.svg" width="22" height="25" alt=""></button>`)}const y={"kjg-header":x,"kjg-footer":E,"kjg-bild":L,"kjg-sprung":T,"kjg-kachel":N,"kjg-eventkachel":P,"kjg-karte":H,"kjg-abschnitt":I,"kjg-zitat":C,"kjg-zahlen":J,"kjg-kontakt":Z,"kjg-scrollhinweis":D,"kjg-frage":K,"kjg-hero":B,"kjg-hero-split":F},O=Object.keys(y).join(",");function W(){for(let e=0;e<6;e++){const t=document.querySelectorAll(O);if(!t.length)break;t.forEach(n=>{n.isConnected&&n.replaceWith(y[n.localName](n))})}}function z(){W(),document.documentElement.classList.add("bereit")}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",z):z()}();
