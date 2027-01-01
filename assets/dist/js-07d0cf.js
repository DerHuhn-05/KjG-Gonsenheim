window.KJG_BILDER={"ausleihen-1":["svg","",[]],"bubble-ball-1":["jpg","dfa98615",[640,1280,2e3]],"datenschutz-1":["svg","",[]],"datenschutz-zela-2027-1":["jpg","e1751dde",[640,1280,1848]],"faq-1":["svg","",[]],"gruppenstunde-1":["jpg","75169b23",[640,1280,2048]],"impressum-1":["svg","",[]],"kontakt-1":["svg","",[]],"mowo-1":["svg","",[]],"mowo-2":["svg","",[]],"mowo-3":["jpg","d8a97d7a",[640,1280,1600]],"mowo-ersatz":["jpg","73370376",[640,1280,2048]],"trainee-wochenende-1":["jpg","c97a9a70",[640,1280,1440]],"trainee-wochenende-3":["jpg","7992ab37",[640,1280,2048]],"ueber-uns-1":["svg","",[]],"ueber-uns-2":["jpg","c97a9a70",[640,1280,1440]],"ueber-uns-4":["svg","",[]],"zela-1":["jpg","d15af792",[640,1280,1600]],"zela-2":["jpg","eb60475d",[640,1280,2048]],"zela-3":["JPG","14f4e449",[640,1280,2048]],"zela-4":["JPG","8c489cc8",[640,1280,2048]],"zela-6":["jpeg","1055fc27",[640,1280,1600]],"zela-7":["JPG","e66e8caf",[640,1280,2048]],"zela-zeit-1":["jpeg","c8566a2d",[640,1280,2048]],"zela-zeit-2":["jpeg","b0f387c7",[640,1200]],"zela-zeit-3":["JPG","e679bbdd",[640,1280,2048]],"zela-zeit-4":["JPG","061c7fbd",[640,1280,2048]],"zela-zeit-5":["JPG","c047e2e1",[640,1280,1800]],"zeltverleih-1":["jpg","d44e41f2",[640,1280,1600]]},window.KJG_SOZIALES=!1,window.kjgBild=function(c){if(c.hasAttribute("srcset")){c.removeAttribute("srcset"),c.removeAttribute("sizes"),c.setAttribute("data-try","-1"),c.src=c.getAttribute("data-base")+"."+c.getAttribute("data-e");return}var u=["jpg","jpeg","png","webp","JPG","JPEG","PNG","WEBP"],n=Number(c.getAttribute("data-try")||0)+1;if(n<u.length)c.setAttribute("data-try",n),c.src=c.getAttribute("data-base")+"."+u[n];else{var m=c.parentNode;m&&m.classList.add("fehlt"),c.remove()}},function(){"use strict";document.documentElement.classList.add("js");const c=document.documentElement.lang==="en",u=c?"../":"",n=(e,t)=>c?t:e,m="kjg.mainzgonsenheim@gmail.com",$="https://www.instagram.com/kjg_gonsenheim",G="https://www.facebook.com/",A="https://www.google.com/maps/search/?api=1&query=Pfarrer-Grimm-Strasse+1%2C+55124+Mainz",i=e=>String(e==null?"":e).replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;"),r=(e,t,a)=>e.hasAttribute(t)?e.getAttribute(t):a,h=e=>{const t=document.createElement("template");return t.innerHTML=e,t.content},v=e=>e.id?` id="${i(e.id)}"`:"",d={runter:`<img class="down" src="${u}icons/pfeil-unten.svg" width="14" height="16" alt="">`,runterGross:`<img class="down" src="${u}icons/pfeil-sprung.svg" width="16" height="26" alt="">`,klein:`<img class="pfeil" src="${u}icons/pfeil-rechts-klein.svg" width="14" height="10" alt="">`,rechts:`<img class="right" src="${u}icons/pfeil-rechts.svg" width="22" height="12" alt="">`,chevron:`<img class="chev" src="${u}icons/chevron-unten.svg" width="22" height="13" alt="">`,menuChevron:`<img class="mn-chev" src="${u}icons/chevron-unten-weiss.svg" width="22" height="13" alt="">`},z=window.KJG_SOZIALES!==!1,M=[["zela-2027.html","Zela 2027","Zela 2027"],["events.html","Angebote","Activities"],["soziale-aktionen.html","Soziales","Social"],["team.html","Team","Team"],["faq.html","FAQ","FAQ"]].filter(e=>z||e[0]!=="soziale-aktionen.html"),k=[{titel:["Angebote","Activities"],alle:["events.html","Alle Angebote","All activities"],punkte:[["zela-2027.html","Zela 2027","Zela 2027"],["trainee-wochenende.html","Trainee-Wochenende","Trainee Weekend"],["mowo.html","MoWo","MoWo"],["gruppenstunde.html","Gruppenstunde","Group Meetings"]]},{titel:["Soziales","Social"],alle:["soziale-aktionen.html","Alle sozialen Aktionen","All social projects"],punkte:[["72h-aktion.html","72h-Aktion","72-Hour Project"],["tansania.html","Hilfe f\xFCr Tansania","Help for Tanzania"],["aktion.html","Hilfe im Stadtteil","Help in the Neighbourhood"],["klamottenspende.html","Klamottenspende","Clothing Donation"]]},{titel:["Material ausleihen","Borrow equipment"],alle:["ausleihen.html","Alles zum Ausleihen","Everything to borrow"],punkte:[["bubble-ball.html","Bubble Ball","Bubble Ball"],["zeltverleih.html","Zelte ausleihen","Borrow tents"]]}],x=e=>`<a href="${e[0]}">${n(e[1],e[2])}</a>`,j=e=>`
    <details class="mn-group">
      <summary><a class="mn-titel" href="${e.alle[0]}">${n(...e.titel)}</a>${d.menuChevron}</summary>
      <div class="mn-sub">
        <a class="mn-alle" href="${e.alle[0]}">${n(e.alle[1],e.alle[2])}</a>
        ${e.punkte.map(x).join(`
        `)}
      </div>
    </details>`;function L(e){const t=r(e,"seite","startseite.html"),a=r(e,"aktiv",""),s=M.map(l=>`<a href="${l[0]}"${l[0]===a?' aria-current="page"':""}>${n(l[1],l[2])}</a>`).join(`
      `),o=c?`<a href="../${t}" class="de" lang="de" hreflang="de">DE</a><span class="sep"></span><a href="${t}" class="en active" lang="en" hreflang="en" aria-current="true">EN</a>`:`<a href="${t}" class="de active" lang="de" hreflang="de" aria-current="true">DE</a><span class="sep"></span><a href="en/${t}" class="en" lang="en" hreflang="en">EN</a>`;return h(`<header class="site-header">
  <div class="bar">
    <a class="logo" href="startseite.html" aria-label="${n("KjG Mainz-Gonsenheim \u2013 Startseite","KjG Mainz-Gonsenheim \u2013 Home")}"><img src="${u}assets/img/logo-header.svg" width="250" height="49" alt="${n("KjG \u2013 Katholische junge Gemeinde","KjG \u2013 Catholic Young Community")}"></a>
    <nav class="main-nav" aria-label="${n("Hauptnavigation","Main navigation")}">
      ${s}
    </nav>
    <div class="lang">${o}</div>
    <button class="menu-toggle" aria-label="${n("Men\xFC \xF6ffnen","Open menu")}" aria-expanded="false"><span class="bar1"></span><span class="bar2"></span></button>
  </div>
  <nav class="mobile-nav" aria-label="${n("Mobile Navigation","Mobile navigation")}">
    <a href="zela-2027.html">Zela 2027</a>${j(k[0])}
    ${z?j(k[1]):""}
    ${j(k[2])}
    <a href="faq.html">FAQ</a>
    <a href="team.html">Team</a>
    <a href="ueber-uns.html">${n("\xDCber uns","About us")}</a>
  </nav>
</header>`)}function I(){const e=(a,s)=>`<a href="${a}" target="_blank" rel="noopener">${s}</a>`,t=`<a href="mailto:${m}"><span class="z">kjg.mainzgonsenheim@</span><span class="z">gmail.com</span></a>`;return h(`<footer class="site-footer">
  <div class="grid">
    <div class="brand"><a href="startseite.html"><img class="footer-logo" src="${u}assets/img/logo-icon.svg" width="192" height="190" alt="${n("KjG Logo \u2013 zur Startseite","KjG logo \u2013 to the home page")}"></a></div>
    <div class="col col-adresse">
      <h3>${e(A,n("Adresse","Address"))}</h3>
      <ul><li><a class="adr" href="${A}" target="_blank" rel="noopener"><span>Pfarrer-Grimm-Strasse 1</span> <span>55124 Mainz</span></a></li></ul>
    </div>
    <div class="col">
      <h3>${n("Kontakt","Contact")}</h3>
      <ul>
        <li>${t}</li>
        <li><a href="kontakt.html">${n("Kontaktformular","Contact form")}</a></li>
        <li>${e($,"Instagram")}</li>
        <li>${e(G,"Facebook")}</li>
      </ul>
    </div>
    <div class="col">
      <h3>${n("Quicklinks","Quick links")}</h3>
      <ul>
        <li>${e($,"Instagram")}</li>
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
</footer>`)}function T(e){const t=r(e,"name",""),a=e.hasAttribute("eager")?"":' loading="lazy"',s=i(r(e,"klasse","media")),o=window.KJG_BILDER,l=o?o[t]:"jpg",g=Array.isArray(l)?l[0]:l,p=Array.isArray(l)&&l[1]?l[2].map(E=>`${u}assets/bilder/${i(t)}-${E}-${l[1]}.webp ${E}w`):null,f=p?` src="${p[Math.min(1,p.length-1)].split(" ")[0]}" srcset="${p.join(",")}" sizes="${a?"auto, ":""}100vw" data-e="${i(g)}"`:` src="${u}bilder/${i(t)}.${g}"`,R=g?`<img${f} data-base="${u}bilder/${i(t)}" alt="${i(r(e,"alt",""))}"${a} decoding="async" onload="this.parentNode.classList.add('geladen')" onerror="kjgBild(this)">`:"";return h(`<div class="${s}${g?"":" fehlt"}${g==="svg"?" grafik":""}" data-bild><span class="ph-label">bilder/${i(t)}.jpg</span>${R}</div>`)}const b=(e,t)=>`<kjg-bild name="${i(r(e,"bild",""))}" alt="${i(r(e,"bild-alt",""))}"${t?" eager":""}></kjg-bild>`;function N(e){const t=r(e,"variante","unter"),a=[...e.querySelectorAll(":scope > a")],s=l=>`<a href="${i(l.getAttribute("href"))}">${t==="start"?d.runterGross:d.runter}<span>${l.innerHTML}</span></a>`,o=n("Inhalt","Contents");return h(t==="start"?`<nav class="jump" aria-label="${o}">
  <div class="wrap">
    <ul>
${a.map(l=>`      <li class="r${l.getAttribute("r")}" style="--x:${l.getAttribute("x")}px">${s(l)}</li>`).join(`
`)}
    </ul>
  </div>
</nav>`:t==="zela"?`<nav class="z-jump" aria-label="${o}">
  <ul>
${a.map(l=>`      <li>${s(l)}</li>`).join(`
`)}
  </ul>
</nav>`:`<section class="jump-section ${i(r(e,"klasse",""))}">
  <div class="container">
    <ul class="jumplinks">
${a.map(l=>`      <li>${s(l)}</li>`).join(`
`)}
    </ul>
  </div>
</section>`)}function w(e,t,a){const s=h(e);return s.querySelector(a).prepend(...t.childNodes),s}function P(e){const t=w(`<section class="${i(r(e,"klasse","tile"))}"${v(e)}><div class="text"></div>${b(e)}</section>`.replace('<div class="text">','<div class="text">'),e,".text");return t.querySelectorAll(".text br").forEach(a=>a.replaceWith(" ")),t.querySelector(".text").insertAdjacentHTML("beforeend",`
    <a class="tile-link" href="${i(e.getAttribute("href"))}">${d.klein}<span>${r(e,"link",n("genauere infos","more info"))}</span></a>`),t}function H(e){const t=w(`<article class="${i(r(e,"klasse","event-tile"))}"${v(e)}><div class="text"></div>${b(e)}</article>`,e,".text");return t.querySelector(".text").insertAdjacentHTML("beforeend",`
      <a class="more" href="${i(e.getAttribute("href"))}">${d.klein}<span>${r(e,"link",n("genauere Infos","more info"))}</span></a>`),t}function K(e){const t=e.querySelector(":scope > h3"),a=[...e.querySelectorAll(":scope > p")],s=h(`<article class="card">${b(e)}<h3></h3><div class="card-text"></div><a class="more-link" href="${i(e.getAttribute("href"))}">${d.rechts}<span>${r(e,"link",n("Weitere Informationen","More information"))}</span></a></article>`);return s.querySelector("h3").replaceWith(t),s.querySelector(".card-text").append(...a),s}function C(e){const t=e.querySelector(":scope > h2"),a=[...e.children].filter(o=>o.matches("p, table")),s=h(`<section class="${i(r(e,"klasse","feature"))}"${v(e)}><div class="text"><div class="body"></div></div>${e.hasAttribute("bild")?b(e):""}</section>`);return s.querySelector(".body").append(...a),s.querySelector(".text").prepend(t),s}function B(e){const t=e.querySelector(":scope > p"),a=e.querySelector(":scope > strong"),s=e.querySelector(":scope > span"),o=e.hasAttribute("bild")?`<div class="circle"><kjg-bild name="${i(e.getAttribute("bild"))}" alt="${i(e.getAttribute("bild-alt"))}" klasse="media round"></kjg-bild></div>`:"",l=h(`<section class="z-quote ${i(r(e,"klasse",e.hasAttribute("bild")?"circle-left":"ohne-bild"))}"><div class="z-quote-inner">${o}<blockquote><footer></footer></blockquote></div></section>`);return l.querySelector("footer").append(a," ",s),l.querySelector("blockquote").prepend(t),l}function F(e){const t=e.querySelector(":scope > span"),a=[...e.children].filter(o=>o!==t),s=h(`<details class="faq-item"><summary>${d.chevron}</summary><div class="answer"></div></details>`);return s.querySelector("summary").prepend(t),s.querySelector(".answer").append(...a),s}function Z(e){const t=h(`<section class="${i(r(e,"klasse","hero-simple"))}"><kjg-bild name="${i(e.getAttribute("bild"))}" alt="${i(e.getAttribute("bild-alt"))}" klasse="hero-bg" eager></kjg-bild></section>`);return t.querySelector("section").append(e.querySelector(":scope > h1")),t}function J(e){const t=h(`<section class="${i(r(e,"klasse","hero-split"))}"><kjg-bild name="${i(e.getAttribute("bild"))}" alt="${i(e.getAttribute("bild-alt"))}" eager></kjg-bild><div class="content"></div></section>`);return t.querySelector(".content").append(...e.childNodes),t}const y={uhr:["stat-uhr",44,44],haus:["stat-haus",44,44],herz:["stat-herz",44,44],shirt:["stat-shirt",44,44],stern:["stat-stern",44,44],kalender:["stat-kalender",44,44],gruppenleiter:["team-gruppenleiter",48,36],zelt:["team-zelte",42,33],gruppe:["team-dioezesanverbaende",44,44],kjg:["team-kjg-seit",45,44]};function O(e){const t=[...e.querySelectorAll(":scope > span")],a=1240/t.length,s=t.map((o,l)=>{const[g,p,f]=y[o.getAttribute("icon")]||y.stern;return`<li style="left:${(a*(l+.5)-150).toFixed(1)}px"><img class="icon" src="${u}icons/${g}.svg" width="${p}" height="${f}" alt="" style="left:${((300-p)/2).toFixed(1)}px;top:${(32+(44-f)/2).toFixed(1)}px"><span class="num">${i(o.getAttribute("zahl"))}</span><span class="label">${o.innerHTML}</span></li>`});return h(`<section class="stats stats-${t.length}" aria-label="${n("Zahlen","Figures")}">
  <ul>
    ${s.join(`
    `)}
  </ul>
</section>`)}function D(e){const t=e&&e.querySelector(":scope > h2"),a=e&&e.querySelector(":scope > p"),s=t?t.innerHTML:n("Habt ihr Fragen oder wollt mitmachen?","Questions, or want to join in?"),o=a?a.innerHTML:n("Schreibt uns eine Mail oder meldet euch \xFCber Instagram \u2013 wir antworten gern und helfen euch weiter.","Send us an email or get in touch on Instagram \u2013 we are happy to answer and help.");return h(`<section class="kontakt-band" aria-labelledby="kontakt-titel">
  <div class="kontakt-inner">
    <h2 id="kontakt-titel">${s}</h2>
    <p>${o}</p>
    <div class="kontakt-btns">
      <a class="btn" href="${i(r(e,"formular","kontakt.html"))}">${n("Kontaktformular","Contact form")}</a>
      ${e&&e.hasAttribute("nur-formular")?"":`<a class="btn" href="mailto:${m}">${n("E-Mail","Email")}</a>
      <a class="btn" href="${$}" target="_blank" rel="noopener">Instagram</a>`}
    </div>
  </div>
</section>`)}function W(){return h(`<button type="button" class="scroll-hinweis"><span>${n("\xDCberspringen","Skip")}</span><img src="${u}icons/pfeil-unten-weiss.svg" width="22" height="25" alt=""></button>`)}const S={"kjg-header":L,"kjg-footer":I,"kjg-bild":T,"kjg-sprung":N,"kjg-kachel":P,"kjg-eventkachel":H,"kjg-karte":K,"kjg-abschnitt":C,"kjg-zitat":B,"kjg-zahlen":O,"kjg-kontakt":D,"kjg-scrollhinweis":W,"kjg-frage":F,"kjg-hero":Z,"kjg-hero-split":J},_=Object.keys(S).join(",");function Q(){for(let e=0;e<6;e++){const t=document.querySelectorAll(_);if(!t.length)break;t.forEach(a=>{a.isConnected&&a.replaceWith(S[a.localName](a))})}}function q(){Q(),document.documentElement.classList.add("bereit")}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",q):q()}();
