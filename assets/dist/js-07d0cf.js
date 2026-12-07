window.KJG_BILDER={"zela-1":"jpg","zela-3":"JPG","zela-4":"JPG","zela-6":"jpeg","zela-7":"JPG","zela-zeit-1":"jpeg","zela-zeit-2":"jpeg","zela-zeit-3":"JPG","zela-zeit-4":"JPG","zela-zeit-5":"JPG"},window.kjgBild=function(h){var u=["jpg","jpeg","png","webp","JPG","JPEG","PNG","WEBP"],a=Number(h.getAttribute("data-try")||0)+1;if(a<u.length)h.setAttribute("data-try",a),h.src=h.getAttribute("data-base")+"."+u[a];else{var g=h.parentNode;g&&g.classList.add("fehlt"),h.remove()}},function(){"use strict";document.documentElement.classList.add("js");const h=document.documentElement.lang==="en",u=h?"../":"",a=(e,t)=>h?t:e,g="kjg.mainzgonsenheim@gmail.com",p="https://www.instagram.com/kjg_gonsenheim",q="https://www.facebook.com/",v="https://www.google.com/maps/search/?api=1&query=Pfarrer-Grimm-Strasse+1%2C+55124+Mainz",i=e=>String(e==null?"":e).replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;"),r=(e,t,n)=>e.hasAttribute(t)?e.getAttribute(t):n,o=e=>{const t=document.createElement("template");return t.innerHTML=e,t.content},$=e=>e.id?` id="${i(e.id)}"`:"",d={runter:`<img class="down" src="${u}icons/pfeil-unten.svg" width="14" height="16" alt="">`,klein:`<img class="pfeil" src="${u}icons/pfeil-rechts-klein.svg" width="14" height="10" alt="">`,rechts:`<img class="right" src="${u}icons/pfeil-rechts.svg" width="22" height="12" alt="">`,chevron:`<img class="chev" src="${u}icons/chevron-unten.svg" width="22" height="13" alt="">`,menuChevron:`<img class="mn-chev" src="${u}icons/chevron-unten-weiss.svg" width="22" height="13" alt="">`},M=[["zela-2027.html","Zela 2027","Zela 2027"],["events.html","Angebote","Activities"],["soziale-aktionen.html","Soziales","Social"],["team.html","Team","Team"],["faq.html","FAQ","FAQ"]],f=[{titel:["Angebote","Activities"],alle:["events.html","Alle Angebote","All activities"],punkte:[["zela-2027.html","Zela 2027","Zela 2027"],["gruppenstunde.html","Gruppenstunde","Group Meetings"],["mowo.html","MoWo","MoWo"],["trainee-wochenende.html","Trainee-Wochenende","Trainee Weekend"]]},{titel:["Soziales","Social"],alle:["soziale-aktionen.html","Alle sozialen Aktionen","All social projects"],punkte:[["72h-aktion.html","72h-Aktion","72-Hour Project"],["tansania.html","Hilfe f\xFCr Tansania","Help for Tanzania"],["aktion.html","Hilfe im Stadtteil","Help in the Neighbourhood"],["klamottenspende.html","Klamottenspende","Clothing Donation"]]},{titel:["Material ausleihen","Borrow equipment"],alle:["ausleihen.html","Alles zum Ausleihen","Everything to borrow"],punkte:[["bubble-ball.html","Bubble Ball","Bubble Ball"],["zeltverleih.html","Zelte ausleihen","Borrow tents"]]}],x=e=>`<a href="${e[0]}">${a(e[1],e[2])}</a>`,b=e=>`
    <details class="mn-group">
      <summary><a class="mn-titel" href="${e.alle[0]}">${a(...e.titel)}</a>${d.menuChevron}</summary>
      <div class="mn-sub">
        <a class="mn-alle" href="${e.alle[0]}">${a(e.alle[1],e.alle[2])}</a>
        ${e.punkte.map(x).join(`
        `)}
      </div>
    </details>`;function E(e){const t=r(e,"seite","startseite.html"),n=r(e,"aktiv",""),s=M.map(l=>`<a href="${l[0]}"${l[0]===n?' aria-current="page"':""}>${a(l[1],l[2])}</a>`).join(`
      `),c=h?`<a href="../${t}" class="de" lang="de" hreflang="de">DE</a><span class="sep"></span><a href="${t}" class="en active" lang="en" hreflang="en" aria-current="true">EN</a>`:`<a href="${t}" class="de active" lang="de" hreflang="de" aria-current="true">DE</a><span class="sep"></span><a href="en/${t}" class="en" lang="en" hreflang="en">EN</a>`;return o(`<header class="site-header">
  <div class="bar">
    <a class="logo" href="startseite.html" aria-label="${a("KjG Mainz-Gonsenheim \u2013 Startseite","KjG Mainz-Gonsenheim \u2013 Home")}"><img src="${u}assets/img/logo-header.svg" width="250" height="49" alt="${a("KjG \u2013 Katholische junge Gemeinde","KjG \u2013 Catholic Young Community")}"></a>
    <nav class="main-nav" aria-label="${a("Hauptnavigation","Main navigation")}">
      ${s}
    </nav>
    <div class="lang">${c}</div>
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
</header>`)}function G(){const e=(n,s)=>`<a href="${n}" target="_blank" rel="noopener">${s}</a>`,t=`<a href="mailto:${g}">kjg.mainzgonsenheim@<br>gmail.com</a>`;return o(`<footer class="site-footer">
  <div class="grid">
    <div class="brand"><a href="startseite.html"><img class="footer-logo" src="${u}assets/img/logo-icon.svg" width="192" height="190" alt="${a("KjG Logo \u2013 zur Startseite","KjG logo \u2013 to the home page")}"></a></div>
    <div class="col col-adresse">
      <h3>${e(v,a("Adresse","Address"))}</h3>
      <ul><li><a class="adr" href="${v}" target="_blank" rel="noopener">Pfarrer-Grimm-Strasse 1<br>55124 Mainz</a></li></ul>
    </div>
    <div class="col">
      <h3>${a("Kontakt","Contact")}</h3>
      <ul>
        <li>${t}</li>
        <li><a href="kontakt.html">${a("Kontaktformular","Contact form")}</a></li>
        <li>${e(p,"Instagram")}</li>
        <li>${e(q,"Facebook")}</li>
      </ul>
    </div>
    <div class="col">
      <h3>${a("Quicklinks","Quick links")}</h3>
      <ul>
        <li>${e(p,"Instagram")}</li>
        <li>${t}</li>
      </ul>
    </div>
    <div class="col col-faq">
      <h3>FAQ</h3>
      <ul>
        <li><a href="faq.html">${a("H\xE4ufig gestellte Fragen","Frequently asked questions")}</a></li>
        <li><a href="impressum.html">${a("Impressum","Legal notice")}</a></li>
        <li><a href="datenschutz.html">${a("Datenschutz","Privacy policy")}</a></li>
      </ul>
    </div>
  </div>
</footer>`)}function L(e){const t=r(e,"name",""),n=e.hasAttribute("eager")?"":' loading="lazy"',s=i(r(e,"klasse","media")),c=window.KJG_BILDER,l=c?c[t]:"jpg",k=l?`<img src="${u}bilder/${i(t)}.${l}" data-base="${u}bilder/${i(t)}" alt="${i(r(e,"alt",""))}"${n} decoding="async" onload="this.parentNode.classList.add('geladen')" onerror="kjgBild(this)">`:"";return o(`<div class="${s}${l?"":" fehlt"}" data-bild><span class="ph-label">bilder/${i(t)}.jpg</span>${k}</div>`)}const m=(e,t)=>`<kjg-bild name="${i(r(e,"bild",""))}" alt="${i(r(e,"bild-alt",""))}"${t?" eager":""}></kjg-bild>`;function T(e){const t=r(e,"variante","unter"),n=[...e.querySelectorAll(":scope > a")],s=l=>`<a href="${i(l.getAttribute("href"))}">${d.runter}<span>${l.innerHTML}</span></a>`,c=a("Inhalt","Contents");return o(t==="start"?`<nav class="jump" aria-label="${c}">
  <div class="wrap">
    <ul>
${n.map(l=>`      <li class="r${l.getAttribute("r")}" style="--x:${l.getAttribute("x")}px">${s(l)}</li>`).join(`
`)}
    </ul>
  </div>
</nav>`:t==="zela"?`<nav class="z-jump" aria-label="${c}">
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
</section>`)}function j(e,t,n){const s=o(e);return s.querySelector(n).prepend(...t.childNodes),s}function N(e){const t=j(`<section class="${i(r(e,"klasse","tile"))}"${$(e)}><div class="text"></div>${m(e)}</section>`.replace('<div class="text">','<div class="text">'),e,".text");return t.querySelector(".text").insertAdjacentHTML("beforeend",`
    <a class="tile-link" href="${i(e.getAttribute("href"))}">${d.klein}<span>${r(e,"link",a("genauere infos","more info"))}</span></a>`),t}function H(e){const t=j(`<article class="${i(r(e,"klasse","event-tile"))}"${$(e)}><div class="text"></div>${m(e)}</article>`,e,".text");return t.querySelector(".text").insertAdjacentHTML("beforeend",`
      <a class="more" href="${i(e.getAttribute("href"))}">${d.klein}<span>${r(e,"link",a("genauere Infos","more info"))}</span></a>`),t}function I(e){const t=e.querySelector(":scope > h3"),n=[...e.querySelectorAll(":scope > p")],s=o(`<article class="card">${m(e)}<h3></h3><div class="card-text"></div><a class="more-link" href="${i(e.getAttribute("href"))}">${d.rechts}<span>${r(e,"link",a("Weitere Informationen","More information"))}</span></a></article>`);return s.querySelector("h3").replaceWith(t),s.querySelector(".card-text").append(...n),s}function P(e){const t=e.querySelector(":scope > h2"),n=[...e.querySelectorAll(":scope > p")],s=o(`<section class="${i(r(e,"klasse","feature"))}"${$(e)}><div class="text"><div class="body"></div></div>${e.hasAttribute("bild")?m(e):""}</section>`);return s.querySelector(".body").append(...n),s.querySelector(".text").prepend(t),s}function K(e){const t=e.querySelector(":scope > p"),n=e.querySelector(":scope > strong"),s=e.querySelector(":scope > span"),c=e.hasAttribute("bild")?`<div class="circle"><kjg-bild name="${i(e.getAttribute("bild"))}" alt="${i(e.getAttribute("bild-alt"))}" klasse="media round"></kjg-bild></div>`:"",l=o(`<section class="z-quote ${i(r(e,"klasse",e.hasAttribute("bild")?"circle-left":"ohne-bild"))}"><div class="z-quote-inner">${c}<blockquote><footer></footer></blockquote></div></section>`);return l.querySelector("footer").append(n," ",s),l.querySelector("blockquote").prepend(t),l}function C(e){const t=e.querySelector(":scope > span"),n=e.querySelector(":scope > p"),s=o(`<details class="faq-item"><summary>${d.chevron}</summary><div class="answer"></div></details>`);return s.querySelector("summary").prepend(t),s.querySelector(".answer").append(n),s}function B(e){const t=o(`<section class="${i(r(e,"klasse","hero-simple"))}"><kjg-bild name="${i(e.getAttribute("bild"))}" alt="${i(e.getAttribute("bild-alt"))}" klasse="hero-bg" eager></kjg-bild></section>`);return t.querySelector("section").append(e.querySelector(":scope > h1")),t}function F(e){const t=o(`<section class="${i(r(e,"klasse","hero-split"))}"><kjg-bild name="${i(e.getAttribute("bild"))}" alt="${i(e.getAttribute("bild-alt"))}" eager></kjg-bild><div class="content"></div></section>`);return t.querySelector(".content").append(...e.childNodes),t}const A={uhr:["stat-uhr",44,44],haus:["stat-haus",44,44],herz:["stat-herz",44,44],shirt:["stat-shirt",44,44],stern:["stat-stern",44,44],kalender:["stat-kalender",44,44],gruppenleiter:["team-gruppenleiter",48,36],zelt:["team-zelte",42,33],gruppe:["team-dioezesanverbaende",44,44],kjg:["team-kjg-seit",45,44]};function J(e){const t=[...e.querySelectorAll(":scope > span")],n=1240/t.length,s=t.map((c,l)=>{const[k,w,S]=A[c.getAttribute("icon")]||A.stern;return`<li style="left:${(n*(l+.5)-150).toFixed(1)}px"><img class="icon" src="${u}icons/${k}.svg" width="${w}" height="${S}" alt="" style="left:${((300-w)/2).toFixed(1)}px;top:${(32+(44-S)/2).toFixed(1)}px"><span class="num">${i(c.getAttribute("zahl"))}</span><span class="label">${c.innerHTML}</span></li>`});return o(`<section class="stats stats-${t.length}" aria-label="${a("Zahlen","Figures")}">
  <ul>
    ${s.join(`
    `)}
  </ul>
</section>`)}function O(e){const t=e&&e.querySelector(":scope > h2"),n=e&&e.querySelector(":scope > p"),s=t?t.innerHTML:a("Habt ihr Fragen oder wollt mitmachen?","Questions, or want to join in?"),c=n?n.innerHTML:a("Schreibt uns eine Mail oder meldet euch \xFCber Instagram \u2013 wir antworten gern und helfen euch weiter.","Send us an email or get in touch on Instagram \u2013 we are happy to answer and help.");return o(`<section class="kontakt-band" aria-labelledby="kontakt-titel">
  <div class="kontakt-inner">
    <h2 id="kontakt-titel">${s}</h2>
    <p>${c}</p>
    <div class="kontakt-btns">
      <a class="btn" href="${i(r(e,"formular","kontakt.html"))}">${a("Kontaktformular","Contact form")}</a>
      ${e&&e.hasAttribute("nur-formular")?"":`<a class="btn" href="mailto:${g}">${a("E-Mail","Email")}</a>
      <a class="btn" href="${p}" target="_blank" rel="noopener">Instagram</a>`}
    </div>
  </div>
</section>`)}function W(){return o(`<div class="scroll-hinweis" aria-hidden="true"><span>${a("Weiter scrollen","Keep scrolling")}</span><img src="${u}icons/pfeil-unten-weiss.svg" width="14" height="16" alt=""></div>`)}const y={"kjg-header":E,"kjg-footer":G,"kjg-bild":L,"kjg-sprung":T,"kjg-kachel":N,"kjg-eventkachel":H,"kjg-karte":I,"kjg-abschnitt":P,"kjg-zitat":K,"kjg-zahlen":J,"kjg-kontakt":O,"kjg-scrollhinweis":W,"kjg-frage":C,"kjg-hero":B,"kjg-hero-split":F},D=Object.keys(y).join(",");function Z(){for(let e=0;e<6;e++){const t=document.querySelectorAll(D);if(!t.length)break;t.forEach(n=>{n.isConnected&&n.replaceWith(y[n.localName](n))})}}function z(){Z(),document.documentElement.classList.add("bereit")}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",z):z()}();
