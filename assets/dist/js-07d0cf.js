window.KJG_BILDER={"ausleihen-1":["svg","",[]],"bubble-ball-1":["jpg","dfa98615",[640,1280,2e3]],"datenschutz-1":["svg","",[]],"datenschutz-zela-2027-1":["jpg","e1751dde",[640,1280,1848]],"faq-1":["svg","",[]],"gruppenstunde-1":["jpg","75169b23",[640,1280,2048]],"impressum-1":["svg","",[]],"kontakt-1":["svg","",[]],"mowo-1":["svg","",[]],"mowo-2":["svg","",[]],"mowo-3":["jpg","f6b086b9",[640,1280,1600]],"mowo-ersatz":["jpg","73370376",[640,1280,2048]],"trainee-wochenende-1":["jpg","c97a9a70",[640,1280,1440]],"trainee-wochenende-3":["jpg","7992ab37",[640,1280,2048]],"ueber-uns-1":["svg","",[]],"ueber-uns-2":["jpg","c97a9a70",[640,1280,1440]],"ueber-uns-4":["svg","",[]],"zela-1":["jpg","d15af792",[640,1280,1600]],"zela-2":["jpg","eb60475d",[640,1280,2048]],"zela-3":["JPG","14f4e449",[640,1280,2048]],"zela-4":["JPG","8c489cc8",[640,1280,2048]],"zela-6":["jpeg","1055fc27",[640,1280,1600]],"zela-7":["JPG","e66e8caf",[640,1280,2048]],"zela-zeit-1":["jpeg","c8566a2d",[640,1280,2048]],"zela-zeit-2":["jpeg","b0f387c7",[640,1200]],"zela-zeit-3":["JPG","e679bbdd",[640,1280,2048]],"zela-zeit-4":["JPG","061c7fbd",[640,1280,2048]],"zela-zeit-5":["JPG","c047e2e1",[640,1280,1800]],"zeltverleih-1":["jpg","d44e41f2",[640,1280,1600]]},window.KJG_SOZIALES=!1,window.kjgBild=function(c){if(c.hasAttribute("srcset")){c.removeAttribute("srcset"),c.removeAttribute("sizes"),c.setAttribute("data-try","-1"),c.src=c.getAttribute("data-base")+"."+c.getAttribute("data-e");return}var u=["jpg","jpeg","png","webp","JPG","JPEG","PNG","WEBP"],n=Number(c.getAttribute("data-try")||0)+1;if(n<u.length)c.setAttribute("data-try",n),c.src=c.getAttribute("data-base")+"."+u[n];else{var f=c.parentNode;f&&f.classList.add("fehlt"),c.remove()}},function(){"use strict";document.documentElement.classList.add("js");const c=document.documentElement.lang==="en",u=c?"../":"",n=(e,t)=>c?t:e,f="kjg.mainzgonsenheim@gmail.com",v="https://www.instagram.com/kjg_gonsenheim",M="https://www.facebook.com/",j="https://www.google.com/maps/search/?api=1&query=Pfarrer-Grimm-Strasse+1%2C+55124+Mainz",r=e=>String(e==null?"":e).replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;"),o=(e,t,a)=>e.hasAttribute(t)?e.getAttribute(t):a,d=e=>{const t=document.createElement("template");return t.innerHTML=e,t.content},k=e=>e.id?` id="${r(e.id)}"`:"",p={runter:`<img class="down" src="${u}icons/pfeil-unten.svg" width="14" height="16" alt="">`,runterGross:`<img class="down" src="${u}icons/pfeil-sprung.svg" width="16" height="26" alt="">`,klein:`<img class="pfeil" src="${u}icons/pfeil-rechts-klein.svg" width="14" height="10" alt="">`,rechts:`<img class="right" src="${u}icons/pfeil-rechts.svg" width="22" height="12" alt="">`,chevron:`<img class="chev" src="${u}icons/chevron-unten.svg" width="22" height="13" alt="">`,menuChevron:`<img class="mn-chev" src="${u}icons/chevron-unten-weiss.svg" width="22" height="13" alt="">`},y=window.KJG_SOZIALES!==!1,G=[["zela-2027.html","Zela 2027","Zela 2027"],["events.html","Angebote","Activities"],["soziale-aktionen.html","Soziales","Social"],["team.html","Team","Team"],["faq.html","FAQ","FAQ"]].filter(e=>y||e[0]!=="soziale-aktionen.html"),A=[{titel:["Angebote","Activities"],alle:["events.html","Alle Angebote","All activities"],punkte:[["zela-2027.html","Zela 2027","Zela 2027"],["trainee-wochenende.html","Trainee-Wochenende","Trainee Weekend"],["mowo.html","MoWo","MoWo"],["gruppenstunde.html","Gruppenstunde","Group Meetings"]]},{titel:["Soziales","Social"],alle:["soziale-aktionen.html","Alle sozialen Aktionen","All social projects"],punkte:[["72h-aktion.html","72h-Aktion","72-Hour Project"],["tansania.html","Hilfe f\xFCr Tansania","Help for Tanzania"],["aktion.html","Hilfe im Stadtteil","Help in the Neighbourhood"],["klamottenspende.html","Klamottenspende","Clothing Donation"]]},{titel:["Material ausleihen","Borrow equipment"],alle:["ausleihen.html","Alles zum Ausleihen","Everything to borrow"],punkte:[["bubble-ball.html","Bubble Ball","Bubble Ball"],["zeltverleih.html","Zelte ausleihen","Borrow tents"]]}],L=e=>`<a href="${e[0]}">${n(e[1],e[2])}</a>`,w=e=>`
    <details class="mn-group">
      <summary><a class="mn-titel" href="${e.alle[0]}">${n(...e.titel)}</a>${p.menuChevron}</summary>
      <div class="mn-sub">
        <a class="mn-alle" href="${e.alle[0]}">${n(e.alle[1],e.alle[2])}</a>
        ${e.punkte.map(L).join(`
        `)}
      </div>
    </details>`;function I(e){const t=o(e,"seite","startseite.html"),a=o(e,"aktiv",""),s=G.map(i=>`<a href="${i[0]}"${i[0]===a?' aria-current="page"':""}>${n(i[1],i[2])}</a>`).join(`
      `),l=c?`<a href="../${t}" class="de" lang="de" hreflang="de">DE</a><span class="sep"></span><a href="${t}" class="en active" lang="en" hreflang="en" aria-current="true">EN</a>`:`<a href="${t}" class="de active" lang="de" hreflang="de" aria-current="true">DE</a><span class="sep"></span><a href="en/${t}" class="en" lang="en" hreflang="en">EN</a>`;return d(`<header class="site-header">
  <div class="bar">
    <a class="logo" href="startseite.html" aria-label="${n("KjG Mainz-Gonsenheim \u2013 Startseite","KjG Mainz-Gonsenheim \u2013 Home")}"><img src="${u}assets/img/logo-header.svg" width="250" height="49" alt="${n("KjG \u2013 Katholische junge Gemeinde","KjG \u2013 Catholic Young Community")}"></a>
    <nav class="main-nav" aria-label="${n("Hauptnavigation","Main navigation")}">
      ${s}
    </nav>
    <div class="lang">${l}</div>
    <button class="menu-toggle" aria-label="${n("Men\xFC \xF6ffnen","Open menu")}" aria-expanded="false"><span class="bar1"></span><span class="bar2"></span></button>
  </div>
  <nav class="mobile-nav" aria-label="${n("Mobile Navigation","Mobile navigation")}">
    <a href="startseite.html">${n("Startseite","Home")}</a>
    <a href="zela-2027.html">Zela 2027</a>${w(A[0])}
    ${y?w(A[1]):""}
    ${w(A[2])}
    <a href="faq.html">FAQ</a>
    <a href="team.html">Team</a>
    <a href="ueber-uns.html">${n("\xDCber uns","About us")}</a>
  </nav>
</header>`)}function N(){const e=(a,s)=>`<a href="${a}" target="_blank" rel="noopener">${s}</a>`,t=`<a href="mailto:${f}"><span class="z">kjg.mainzgonsenheim@</span><span class="z">gmail.com</span></a>`;return d(`<footer class="site-footer">
  <div class="grid">
    <div class="brand"><a href="startseite.html"><img class="footer-logo" src="${u}assets/img/logo-icon.svg" width="192" height="190" alt="${n("KjG Logo \u2013 zur Startseite","KjG logo \u2013 to the home page")}"></a></div>
    <div class="col col-adresse">
      <h3>${e(j,n("Adresse","Address"))}</h3>
      <ul><li><a class="adr" href="${j}" target="_blank" rel="noopener"><span>Pfarrer-Grimm-Strasse 1</span> <span>55124 Mainz</span></a></li></ul>
    </div>
    <div class="col">
      <h3>${n("Kontakt","Contact")}</h3>
      <ul>
        <li>${t}</li>
        <li><a href="kontakt.html">${n("Kontaktformular","Contact form")}</a></li>
        <li>${e(v,"Instagram")}</li>
        <li>${e(M,"Facebook")}</li>
      </ul>
    </div>
    <div class="col">
      <h3>${n("Quicklinks","Quick links")}</h3>
      <ul>
        <li>${e(v,"Instagram")}</li>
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
</footer>`)}function T(e){const t=o(e,"name",""),a=e.hasAttribute("eager")?"":' loading="lazy"',s=r(o(e,"klasse","media")),l=window.KJG_BILDER,i=l?l[t]:"jpg",g=Array.isArray(i)?i[0]:i,h=Array.isArray(i)&&i[1]?i[2].map(E=>`${u}assets/bilder/${r(t)}-${E}-${i[1]}.webp ${E}w`):null,m=h?` src="${h[Math.min(1,h.length-1)].split(" ")[0]}" srcset="${h.join(",")}" sizes="${a?"auto, ":""}100vw" data-e="${r(g)}"`:` src="${u}bilder/${r(t)}.${g}"`,b=g?`<img${m} data-base="${u}bilder/${r(t)}" alt="${r(o(e,"alt",""))}"${a} decoding="async" onload="this.parentNode.classList.add('geladen')" onerror="kjgBild(this)">`:"";return d(`<div class="${s}${g?"":" fehlt"}${g==="svg"?" grafik":""}" data-bild><span class="ph-label">bilder/${r(t)}.jpg</span>${b}</div>`)}const $=(e,t)=>`<kjg-bild name="${r(o(e,"bild",""))}" alt="${r(o(e,"bild-alt",""))}"${t?" eager":""}></kjg-bild>`;function P(e){const t=e.querySelector("img");if(!t||!window.fetch||!e.attachShadow||!("IntersectionObserver"in window))return;let a=null,s=!1;new IntersectionObserver(async l=>{const i=l[l.length-1];if(a){a.classList.toggle("pause",!i.isIntersecting);return}if(!(!i.isIntersecting||s)){s=!0;try{const g=await fetch(t.src);if(!g.ok)return;const h=document.importNode(new DOMParser().parseFromString(await g.text(),"image/svg+xml").documentElement,!0);if(h.nodeName!=="svg")return;h.setAttribute("width","100%"),h.setAttribute("height","100%"),h.hasAttribute("viewBox")&&h.setAttribute("preserveAspectRatio",getComputedStyle(t).objectFit==="contain"?"xMidYMax meet":"xMidYMid slice");const m=document.createElement("style");m.textContent="svg{display:block}.pause *{animation-play-state:paused!important}";const b=document.createElement("span");b.className="grafik-live",b.setAttribute("role","img"),b.setAttribute("aria-label",t.alt),b.attachShadow({mode:"open"}).append(m,h),e.append(b),t.style.visibility="hidden",a=h}catch{}}},{rootMargin:"200px"}).observe(e)}function H(e){const t=o(e,"variante","unter"),a=[...e.querySelectorAll(":scope > a")],s=i=>`<a href="${r(i.getAttribute("href"))}">${t==="start"?p.runterGross:p.runter}<span>${i.innerHTML}</span></a>`,l=n("Inhalt","Contents");return d(t==="start"?`<nav class="jump" aria-label="${l}">
  <div class="wrap">
    <ul>
${a.map(i=>`      <li class="r${i.getAttribute("r")}" style="--x:${i.getAttribute("x")}px">${s(i)}</li>`).join(`
`)}
    </ul>
  </div>
</nav>`:t==="zela"?`<nav class="z-jump" aria-label="${l}">
  <ul>
${a.map(i=>`      <li>${s(i)}</li>`).join(`
`)}
  </ul>
</nav>`:`<section class="jump-section ${r(o(e,"klasse",""))}">
  <div class="container">
    <ul class="jumplinks">
${a.map(i=>`      <li>${s(i)}</li>`).join(`
`)}
    </ul>
  </div>
</section>`)}function z(e,t,a){const s=d(e);return s.querySelector(a).prepend(...t.childNodes),s}function C(e){const t=z(`<section class="${r(o(e,"klasse","tile"))}"${k(e)}><div class="text"></div>${$(e)}</section>`.replace('<div class="text">','<div class="text">'),e,".text");return t.querySelectorAll(".text br").forEach(a=>a.replaceWith(" ")),t.querySelector(".text").insertAdjacentHTML("beforeend",`
    <a class="tile-link" href="${r(e.getAttribute("href"))}">${p.klein}<span>${o(e,"link",n("genauere infos","more info"))}</span></a>`),t}function K(e){const t=z(`<article class="${r(o(e,"klasse","event-tile"))}"${k(e)}><div class="text"></div>${$(e)}</article>`,e,".text");return t.querySelector(".text").insertAdjacentHTML("beforeend",`
      <a class="more" href="${r(e.getAttribute("href"))}">${p.klein}<span>${o(e,"link",n("genauere Infos","more info"))}</span></a>`),t}function F(e){const t=e.querySelector(":scope > h3"),a=[...e.querySelectorAll(":scope > p")],s=d(`<article class="card">${$(e)}<h3></h3><div class="card-text"></div><a class="more-link" href="${r(e.getAttribute("href"))}">${p.rechts}<span>${o(e,"link",n("Weitere Informationen","More information"))}</span></a></article>`);return s.querySelector("h3").replaceWith(t),s.querySelector(".card-text").append(...a),s}function O(e){const t=e.querySelector(":scope > h2"),a=[...e.children].filter(l=>l.matches("p, table")),s=d(`<section class="${r(o(e,"klasse","feature"))}"${k(e)}><div class="text"><div class="body"></div></div>${e.hasAttribute("bild")?$(e):""}</section>`);return s.querySelector(".body").append(...a),s.querySelector(".text").prepend(t),s}function B(e){const t=e.querySelector(":scope > p"),a=e.querySelector(":scope > strong"),s=e.querySelector(":scope > span"),l=e.hasAttribute("bild")?`<div class="circle"><kjg-bild name="${r(e.getAttribute("bild"))}" alt="${r(e.getAttribute("bild-alt"))}" klasse="media round"></kjg-bild></div>`:"",i=d(`<section class="z-quote ${r(o(e,"klasse",e.hasAttribute("bild")?"circle-left":"ohne-bild"))}"><div class="z-quote-inner">${l}<blockquote><footer></footer></blockquote></div></section>`);return i.querySelector("footer").append(a," ",s),i.querySelector("blockquote").prepend(t),i}function Z(e){const t=e.querySelector(":scope > span"),a=[...e.children].filter(l=>l!==t),s=d(`<details class="faq-item"><summary>${p.chevron}</summary><div class="answer"></div></details>`);return s.querySelector("summary").prepend(t),s.querySelector(".answer").append(...a),s}function J(e){const t=d(`<section class="${r(o(e,"klasse","hero-simple"))}"><kjg-bild name="${r(e.getAttribute("bild"))}" alt="${r(e.getAttribute("bild-alt"))}" klasse="hero-bg" eager></kjg-bild></section>`);return t.querySelector("section").append(e.querySelector(":scope > h1")),t}function D(e){const t=d(`<section class="${r(o(e,"klasse","hero-split"))}"><kjg-bild name="${r(e.getAttribute("bild"))}" alt="${r(e.getAttribute("bild-alt"))}" eager></kjg-bild><div class="content"></div></section>`);return t.querySelector(".content").append(...e.childNodes),t}const S={uhr:["stat-uhr",44,44],haus:["stat-haus",44,44],herz:["stat-herz",44,44],shirt:["stat-shirt",44,44],stern:["stat-stern",44,44],kalender:["stat-kalender",44,44],gruppenleiter:["team-gruppenleiter",48,36],zelt:["team-zelte",42,33],gruppe:["team-dioezesanverbaende",44,44],kjg:["team-kjg-seit",45,44]};function W(e){const t=[...e.querySelectorAll(":scope > span")],a=1240/t.length,s=t.map((l,i)=>{const[g,h,m]=S[l.getAttribute("icon")]||S.stern;return`<li${l.hasAttribute("nur-computer")?' class="nur-computer"':""} style="left:${(a*(i+.5)-150).toFixed(1)}px"><img class="icon" src="${u}icons/${g}.svg" width="${h}" height="${m}" alt="" style="left:${((300-h)/2).toFixed(1)}px;top:${(32+(44-m)/2).toFixed(1)}px"><span class="num">${r(l.getAttribute("zahl"))}</span><span class="label">${l.innerHTML}</span></li>`});return d(`<section class="stats stats-${t.length}" aria-label="${n("Zahlen","Figures")}">
  <ul>
    ${s.join(`
    `)}
  </ul>
</section>`)}function _(e){const t=e&&e.querySelector(":scope > h2"),a=e&&e.querySelector(":scope > p"),s=t?t.innerHTML:n("Habt ihr Fragen oder wollt mitmachen?","Questions, or want to join in?"),l=a?a.innerHTML:n("Schreibt uns eine Mail oder meldet euch \xFCber Instagram \u2013 wir antworten gern und helfen euch weiter.","Send us an email or get in touch on Instagram \u2013 we are happy to answer and help.");return d(`<section class="kontakt-band" aria-labelledby="kontakt-titel">
  <div class="kontakt-inner">
    <h2 id="kontakt-titel">${s}</h2>
    <p>${l}</p>
    <div class="kontakt-btns">
      <a class="btn" href="${r(o(e,"formular","kontakt.html"))}">${n("Kontaktformular","Contact form")}</a>
      ${e&&e.hasAttribute("nur-formular")?"":`<a class="btn" href="mailto:${f}">${n("E-Mail","Email")}</a>
      <a class="btn" href="${v}" target="_blank" rel="noopener">Instagram</a>`}
    </div>
  </div>
</section>`)}function Q(){return d(`<button type="button" class="scroll-hinweis"><span>${n("\xDCberspringen","Skip")}</span><img src="${u}icons/pfeil-unten-weiss.svg" width="22" height="25" alt=""></button>`)}const q={"kjg-header":I,"kjg-footer":N,"kjg-bild":T,"kjg-sprung":H,"kjg-kachel":C,"kjg-eventkachel":K,"kjg-karte":F,"kjg-abschnitt":O,"kjg-zitat":B,"kjg-zahlen":W,"kjg-kontakt":_,"kjg-scrollhinweis":Q,"kjg-frage":Z,"kjg-hero":J,"kjg-hero-split":D},R=Object.keys(q).join(",");function U(){for(let e=0;e<6;e++){const t=document.querySelectorAll(R);if(!t.length)break;t.forEach(a=>{a.isConnected&&a.replaceWith(q[a.localName](a))})}}function x(){U(),document.querySelectorAll("[data-bild].grafik").forEach(P),document.documentElement.classList.add("bereit")}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",x):x()}();
