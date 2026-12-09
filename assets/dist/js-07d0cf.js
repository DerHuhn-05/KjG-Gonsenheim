window.KJG_BILDER={"datenschutz-zela-2027-1":"jpg","zela-1":"jpg","zela-3":"JPG","zela-4":"JPG","zela-6":"jpeg","zela-7":"JPG","zela-zeit-1":"jpeg","zela-zeit-2":"jpeg","zela-zeit-3":"JPG","zela-zeit-4":"JPG","zela-zeit-5":"JPG"},window.kjgBild=function(h){var u=["jpg","jpeg","png","webp","JPG","JPEG","PNG","WEBP"],a=Number(h.getAttribute("data-try")||0)+1;if(a<u.length)h.setAttribute("data-try",a),h.src=h.getAttribute("data-base")+"."+u[a];else{var g=h.parentNode;g&&g.classList.add("fehlt"),h.remove()}},function(){"use strict";document.documentElement.classList.add("js");const h=document.documentElement.lang==="en",u=h?"../":"",a=(e,t)=>h?t:e,g="kjg.mainzgonsenheim@gmail.com",m="https://www.instagram.com/kjg_gonsenheim",q="https://www.facebook.com/",v="https://www.google.com/maps/search/?api=1&query=Pfarrer-Grimm-Strasse+1%2C+55124+Mainz",i=e=>String(e==null?"":e).replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;"),r=(e,t,n)=>e.hasAttribute(t)?e.getAttribute(t):n,c=e=>{const t=document.createElement("template");return t.innerHTML=e,t.content},f=e=>e.id?` id="${i(e.id)}"`:"",d={runter:`<img class="down" src="${u}icons/pfeil-unten.svg" width="14" height="16" alt="">`,runterGross:`<img class="down" src="${u}icons/pfeil-sprung.svg" width="16" height="26" alt="">`,klein:`<img class="pfeil" src="${u}icons/pfeil-rechts-klein.svg" width="14" height="10" alt="">`,rechts:`<img class="right" src="${u}icons/pfeil-rechts.svg" width="22" height="12" alt="">`,chevron:`<img class="chev" src="${u}icons/chevron-unten.svg" width="22" height="13" alt="">`,menuChevron:`<img class="mn-chev" src="${u}icons/chevron-unten-weiss.svg" width="22" height="13" alt="">`},G=[["zela-2027.html","Zela 2027","Zela 2027"],["events.html","Angebote","Activities"],["soziale-aktionen.html","Soziales","Social"],["team.html","Team","Team"],["faq.html","FAQ","FAQ"]],$=[{titel:["Angebote","Activities"],alle:["events.html","Alle Angebote","All activities"],punkte:[["zela-2027.html","Zela 2027","Zela 2027"],["gruppenstunde.html","Gruppenstunde","Group Meetings"],["mowo.html","MoWo","MoWo"],["trainee-wochenende.html","Trainee-Wochenende","Trainee Weekend"]]},{titel:["Soziales","Social"],alle:["soziale-aktionen.html","Alle sozialen Aktionen","All social projects"],punkte:[["72h-aktion.html","72h-Aktion","72-Hour Project"],["tansania.html","Hilfe f\xFCr Tansania","Help for Tanzania"],["aktion.html","Hilfe im Stadtteil","Help in the Neighbourhood"],["klamottenspende.html","Klamottenspende","Clothing Donation"]]},{titel:["Material ausleihen","Borrow equipment"],alle:["ausleihen.html","Alles zum Ausleihen","Everything to borrow"],punkte:[["bubble-ball.html","Bubble Ball","Bubble Ball"],["zeltverleih.html","Zelte ausleihen","Borrow tents"]]}],M=e=>`<a href="${e[0]}">${a(e[1],e[2])}</a>`,b=e=>`
    <details class="mn-group">
      <summary><a class="mn-titel" href="${e.alle[0]}">${a(...e.titel)}</a>${d.menuChevron}</summary>
      <div class="mn-sub">
        <a class="mn-alle" href="${e.alle[0]}">${a(e.alle[1],e.alle[2])}</a>
        ${e.punkte.map(M).join(`
        `)}
      </div>
    </details>`;function x(e){const t=r(e,"seite","startseite.html"),n=r(e,"aktiv",""),s=G.map(l=>`<a href="${l[0]}"${l[0]===n?' aria-current="page"':""}>${a(l[1],l[2])}</a>`).join(`
      `),o=h?`<a href="../${t}" class="de" lang="de" hreflang="de">DE</a><span class="sep"></span><a href="${t}" class="en active" lang="en" hreflang="en" aria-current="true">EN</a>`:`<a href="${t}" class="de active" lang="de" hreflang="de" aria-current="true">DE</a><span class="sep"></span><a href="en/${t}" class="en" lang="en" hreflang="en">EN</a>`;return c(`<header class="site-header">
  <div class="bar">
    <a class="logo" href="startseite.html" aria-label="${a("KjG Mainz-Gonsenheim \u2013 Startseite","KjG Mainz-Gonsenheim \u2013 Home")}"><img src="${u}assets/img/logo-header.svg" width="250" height="49" alt="${a("KjG \u2013 Katholische junge Gemeinde","KjG \u2013 Catholic Young Community")}"></a>
    <nav class="main-nav" aria-label="${a("Hauptnavigation","Main navigation")}">
      ${s}
    </nav>
    <div class="lang">${o}</div>
    <button class="menu-toggle" aria-label="${a("Men\xFC \xF6ffnen","Open menu")}" aria-expanded="false"><span class="bar1"></span><span class="bar2"></span></button>
  </div>
  <nav class="mobile-nav" aria-label="${a("Mobile Navigation","Mobile navigation")}">
    <a href="zela-2027.html">Zela 2027</a>${b($[0])}
    ${b($[1])}
    ${b($[2])}
    <a href="faq.html">FAQ</a>
    <a href="team.html">Team</a>
    <a href="ueber-uns.html">${a("\xDCber uns","About us")}</a>
  </nav>
</header>`)}function E(){const e=(n,s)=>`<a href="${n}" target="_blank" rel="noopener">${s}</a>`,t=`<a href="mailto:${g}"><span class="z">kjg.mainzgonsenheim@</span><span class="z">gmail.com</span></a>`;return c(`<footer class="site-footer">
  <div class="grid">
    <div class="brand"><a href="startseite.html"><img class="footer-logo" src="${u}assets/img/logo-icon.svg" width="192" height="190" alt="${a("KjG Logo \u2013 zur Startseite","KjG logo \u2013 to the home page")}"></a></div>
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
</footer>`)}function L(e){const t=r(e,"name",""),n=e.hasAttribute("eager")?"":' loading="lazy"',s=i(r(e,"klasse","media")),o=window.KJG_BILDER,l=o?o[t]:"jpg",k=l?`<img src="${u}bilder/${i(t)}.${l}" data-base="${u}bilder/${i(t)}" alt="${i(r(e,"alt",""))}"${n} decoding="async" onload="this.parentNode.classList.add('geladen')" onerror="kjgBild(this)">`:"";return c(`<div class="${s}${l?"":" fehlt"}" data-bild><span class="ph-label">bilder/${i(t)}.jpg</span>${k}</div>`)}const p=(e,t)=>`<kjg-bild name="${i(r(e,"bild",""))}" alt="${i(r(e,"bild-alt",""))}"${t?" eager":""}></kjg-bild>`;function T(e){const t=r(e,"variante","unter"),n=[...e.querySelectorAll(":scope > a")],s=l=>`<a href="${i(l.getAttribute("href"))}">${t==="start"?d.runterGross:d.runter}<span>${l.innerHTML}</span></a>`,o=a("Inhalt","Contents");return c(t==="start"?`<nav class="jump" aria-label="${o}">
  <div class="wrap">
    <ul>
${n.map(l=>`      <li class="r${l.getAttribute("r")}" style="--x:${l.getAttribute("x")}px">${s(l)}</li>`).join(`
`)}
    </ul>
  </div>
</nav>`:t==="zela"?`<nav class="z-jump" aria-label="${o}">
  <ul>
${n.map(l=>`      <li>${s(l)}</li>`).join(`
`)}
  </ul>
</nav>`:`<section class="jump-section ${i(r(e,"klasse",""))}">
  <div class="container">
    <ul class="jumplinks">
${n.map(l=>`      <li>${s(l)}</li>`).join(`
`)}
    </ul>
  </div>
</section>`)}function j(e,t,n){const s=c(e);return s.querySelector(n).prepend(...t.childNodes),s}function N(e){const t=j(`<section class="${i(r(e,"klasse","tile"))}"${f(e)}><div class="text"></div>${p(e)}</section>`.replace('<div class="text">','<div class="text">'),e,".text");return t.querySelectorAll(".text br").forEach(n=>n.replaceWith(" ")),t.querySelector(".text").insertAdjacentHTML("beforeend",`
    <a class="tile-link" href="${i(e.getAttribute("href"))}">${d.klein}<span>${r(e,"link",a("genauere infos","more info"))}</span></a>`),t}function P(e){const t=j(`<article class="${i(r(e,"klasse","event-tile"))}"${f(e)}><div class="text"></div>${p(e)}</article>`,e,".text");return t.querySelector(".text").insertAdjacentHTML("beforeend",`
      <a class="more" href="${i(e.getAttribute("href"))}">${d.klein}<span>${r(e,"link",a("genauere Infos","more info"))}</span></a>`),t}function H(e){const t=e.querySelector(":scope > h3"),n=[...e.querySelectorAll(":scope > p")],s=c(`<article class="card">${p(e)}<h3></h3><div class="card-text"></div><a class="more-link" href="${i(e.getAttribute("href"))}">${d.rechts}<span>${r(e,"link",a("Weitere Informationen","More information"))}</span></a></article>`);return s.querySelector("h3").replaceWith(t),s.querySelector(".card-text").append(...n),s}function I(e){const t=e.querySelector(":scope > h2"),n=[...e.children].filter(o=>o.matches("p, table")),s=c(`<section class="${i(r(e,"klasse","feature"))}"${f(e)}><div class="text"><div class="body"></div></div>${e.hasAttribute("bild")?p(e):""}</section>`);return s.querySelector(".body").append(...n),s.querySelector(".text").prepend(t),s}function C(e){const t=e.querySelector(":scope > p"),n=e.querySelector(":scope > strong"),s=e.querySelector(":scope > span"),o=e.hasAttribute("bild")?`<div class="circle"><kjg-bild name="${i(e.getAttribute("bild"))}" alt="${i(e.getAttribute("bild-alt"))}" klasse="media round"></kjg-bild></div>`:"",l=c(`<section class="z-quote ${i(r(e,"klasse",e.hasAttribute("bild")?"circle-left":"ohne-bild"))}"><div class="z-quote-inner">${o}<blockquote><footer></footer></blockquote></div></section>`);return l.querySelector("footer").append(n," ",s),l.querySelector("blockquote").prepend(t),l}function K(e){const t=e.querySelector(":scope > span"),n=[...e.children].filter(o=>o!==t),s=c(`<details class="faq-item"><summary>${d.chevron}</summary><div class="answer"></div></details>`);return s.querySelector("summary").prepend(t),s.querySelector(".answer").append(...n),s}function B(e){const t=c(`<section class="${i(r(e,"klasse","hero-simple"))}"><kjg-bild name="${i(e.getAttribute("bild"))}" alt="${i(e.getAttribute("bild-alt"))}" klasse="hero-bg" eager></kjg-bild></section>`);return t.querySelector("section").append(e.querySelector(":scope > h1")),t}function F(e){const t=c(`<section class="${i(r(e,"klasse","hero-split"))}"><kjg-bild name="${i(e.getAttribute("bild"))}" alt="${i(e.getAttribute("bild-alt"))}" eager></kjg-bild><div class="content"></div></section>`);return t.querySelector(".content").append(...e.childNodes),t}const z={uhr:["stat-uhr",44,44],haus:["stat-haus",44,44],herz:["stat-herz",44,44],shirt:["stat-shirt",44,44],stern:["stat-stern",44,44],kalender:["stat-kalender",44,44],gruppenleiter:["team-gruppenleiter",48,36],zelt:["team-zelte",42,33],gruppe:["team-dioezesanverbaende",44,44],kjg:["team-kjg-seit",45,44]};function J(e){const t=[...e.querySelectorAll(":scope > span")],n=1240/t.length,s=t.map((o,l)=>{const[k,w,S]=z[o.getAttribute("icon")]||z.stern;return`<li style="left:${(n*(l+.5)-150).toFixed(1)}px"><img class="icon" src="${u}icons/${k}.svg" width="${w}" height="${S}" alt="" style="left:${((300-w)/2).toFixed(1)}px;top:${(32+(44-S)/2).toFixed(1)}px"><span class="num">${i(o.getAttribute("zahl"))}</span><span class="label">${o.innerHTML}</span></li>`});return c(`<section class="stats stats-${t.length}" aria-label="${a("Zahlen","Figures")}">
  <ul>
    ${s.join(`
    `)}
  </ul>
</section>`)}function Z(e){const t=e&&e.querySelector(":scope > h2"),n=e&&e.querySelector(":scope > p"),s=t?t.innerHTML:a("Habt ihr Fragen oder wollt mitmachen?","Questions, or want to join in?"),o=n?n.innerHTML:a("Schreibt uns eine Mail oder meldet euch \xFCber Instagram \u2013 wir antworten gern und helfen euch weiter.","Send us an email or get in touch on Instagram \u2013 we are happy to answer and help.");return c(`<section class="kontakt-band" aria-labelledby="kontakt-titel">
  <div class="kontakt-inner">
    <h2 id="kontakt-titel">${s}</h2>
    <p>${o}</p>
    <div class="kontakt-btns">
      <a class="btn" href="${i(r(e,"formular","kontakt.html"))}">${a("Kontaktformular","Contact form")}</a>
      ${e&&e.hasAttribute("nur-formular")?"":`<a class="btn" href="mailto:${g}">${a("E-Mail","Email")}</a>
      <a class="btn" href="${m}" target="_blank" rel="noopener">Instagram</a>`}
    </div>
  </div>
</section>`)}function D(){return c(`<button type="button" class="scroll-hinweis"><span>${a("\xDCberspringen","Skip")}</span><img src="${u}icons/pfeil-unten-weiss.svg" width="22" height="25" alt=""></button>`)}const A={"kjg-header":x,"kjg-footer":E,"kjg-bild":L,"kjg-sprung":T,"kjg-kachel":N,"kjg-eventkachel":P,"kjg-karte":H,"kjg-abschnitt":I,"kjg-zitat":C,"kjg-zahlen":J,"kjg-kontakt":Z,"kjg-scrollhinweis":D,"kjg-frage":K,"kjg-hero":B,"kjg-hero-split":F},O=Object.keys(A).join(",");function W(){for(let e=0;e<6;e++){const t=document.querySelectorAll(O);if(!t.length)break;t.forEach(n=>{n.isConnected&&n.replaceWith(A[n.localName](n))})}}function y(){W(),document.documentElement.classList.add("bereit")}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",y):y()}();
