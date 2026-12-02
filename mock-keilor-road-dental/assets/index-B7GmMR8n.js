(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))o(s);new MutationObserver(s=>{for(const l of s)if(l.type==="childList")for(const i of l.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&o(i)}).observe(document,{childList:!0,subtree:!0});function a(s){const l={};return s.integrity&&(l.integrity=s.integrity),s.referrerPolicy&&(l.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?l.credentials="include":s.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function o(s){if(s.ep)return;s.ep=!0;const l=a(s);fetch(s.href,l)}})();const g=window.matchMedia("(prefers-reduced-motion: reduce)").matches,C=[{key:"invisalign",name:"Invisalign",tag:"Straighten up without brackets",topic:"Invisalign",plain:"Clear plastic trays that nudge your teeth into line a little at a time. No wires, no brackets, and most people will not notice them.",steps:[["Plan","We scan your teeth and map the whole move before anything starts."],["Trays","You wear a series of clear trays. Each one pushes a fraction."],["Settle","Teeth reach their new spots. A retainer helps them stay put."]],note:"Dr Peter Caretti has a particular interest in Invisalign."},{key:"whiten",name:"Whitening",tag:"Lift the stain",topic:"Cosmetic dentistry",plain:"Tea, coffee and time dull teeth. Whitening lifts the stains and takes the shade up a few steps.",steps:[["Check","We check your teeth and gums first, so we know whitening suits them."],["Gel","A gel goes on and works into the enamel, with a light to help it along."],["Lift","Stains fade and the shade steps up."]],note:"Some people get sensitive teeth for a few days. Tell us and we will adjust."},{key:"crown",name:"Crowns and bridges",tag:"Cover it and rebuild it",topic:"Crowns and bridges",plain:"A crown is a tooth shaped cap for a tooth that is cracked, worn or full of old filling. A bridge uses crowns to cover a gap.",steps:[["Spot","We find the weak tooth: cracks, wear or a big old filling."],["Shape","The tooth is shaped so a cap can fit snugly over it."],["Fit","The new crown is fitted and polished. It looks like a tooth and chews like one."]],note:"A bridge joins a false tooth to the crowns on either side of a gap."},{key:"implant",name:"Dental implants",tag:"Replace a missing tooth",topic:"Dental implants",plain:"An implant is a small titanium post that does the job of a tooth root. A crown goes on top.",steps:[["Out","A tooth that cannot be saved is taken out."],["Post","A titanium post goes into the jawbone. Bone grows around it over time."],["Crown","A connector and a crown finish the job."]],note:"The bone needs time to grip the post, so it is done in stages."},{key:"root",name:"Root canal treatment",tag:"Save the tooth, stop the ache",topic:"Root canal treatment",plain:"When the nerve inside a tooth is infected or damaged, the canals are cleaned out and sealed so you can keep the tooth.",steps:[["Look","On the x-ray the nerve is inflamed. That is the toothache."],["Clean","Fine files clean out the canals."],["Seal","The canals are filled and sealed, and the tooth is capped."]],note:"The treatment is what ends the pain, not what causes it. If the ache is keeping you up, ring us."},{key:"tmj",name:"Grinding, TMJ and bite",tag:"Calm the jaw",topic:"Grinding, TMJ or bite",plain:"Grinding or clenching, or a bite that does not quite meet, wears teeth and tires the jaw joint (the TMJ). A splint takes the load while we work out why.",steps:[["Grind","Teeth grind against each other, often while you sleep."],["Splint","A clear splint sits between them."],["Settle","The jaw relaxes, wear slows, and we check your bite."]],note:"A sore jaw or headaches in the morning are a classic sign."},{key:"gums",name:"Gum infections",tag:"Calm angry gums",topic:"Gum problems",plain:"Gum disease starts quietly with red, puffy or bleeding gums. Left alone it can loosen teeth.",steps:[["Spot","Plaque builds up at the gum line and the gums swell."],["Clean","A thorough clean gets under the edge, where the brush cannot."],["Heal","Gums settle back, pink and snug around the tooth."]],note:"Bleeding when you brush is a reason to book, not a reason to brush less."}],v=[0,1800,3800],S=6300,O="M210 190 C210 120 245 92 275 100 C290 104 295 118 300 118 C305 118 310 104 325 100 C355 92 390 120 390 190 C390 240 378 275 372 310 C368 360 360 440 342 470 C334 484 320 480 318 462 C314 420 310 370 300 345 C290 370 286 420 282 462 C280 480 266 484 258 470 C240 440 232 360 228 310 C222 275 210 240 210 190 Z",P="M-62 90 C-62 30 -30 -2 0 8 C30 -2 62 30 62 90 C62 130 56 165 52 200 C48 250 42 300 28 330 C22 342 10 340 8 326 C6 290 4 250 0 230 C-4 250 -6 290 -8 326 C-10 340 -22 342 -28 330 C-42 300 -48 250 -52 200 C-56 165 -62 130 -62 90Z",j="M204 190 C204 112 243 84 275 92 C290 96 295 110 300 110 C305 110 310 96 325 92 C357 84 396 112 396 190 C396 245 384 285 378 316 L222 316 C216 285 204 245 204 190 Z",D="M244 150 C250 124 275 120 300 128 C325 120 350 124 356 150 C362 200 356 270 366 316 L234 316 C244 270 238 200 244 150Z",N="M0 -14 C1 -4 4 -1 14 0 C4 1 1 4 0 14 C-1 4 -4 1 -14 0 C-4 -1 -1 -4 0 -14Z";function r(e,t,a,o,s,l){return`<g transform="translate(${t} ${a}) scale(${o})"><use href="#${e}-sp" class="${l}" style="--i:${s}"/></g>`}function B(e,t={}){const a=!!t.hero,o=a?"130 -10 340 520":"0 -20 600 600",s=(c,h,u)=>`
    <g class="part ${c}" clip-path="url(#${e}-${h})">
      <use href="#${e}-tp" class="dentine" fill="#dcebfa"/>
      <use href="#${e}-tp" class="enamel-fill" fill="url(#${e}-enamel)"/>
      ${u||""}
      <use href="#${e}-tp" class="outline"/>
    </g>`,l=(c,h)=>`
    <g transform="translate(${c} 112)"><g class="nbx ${h}">
      <use href="#${e}-nb" fill="url(#${e}-enamel)" stroke="#0d2145" stroke-width="5" stroke-linejoin="round"/>
    </g></g>`,i=P.replace(/(-?\d+) (-?\d+)/g,(c,h,u)=>`${h} ${-Number(u)}`),x=c=>`
    <g transform="translate(${c} 106)">
      <path d="${i}" fill="url(#${e}-enamel)" stroke="#0d2145" stroke-width="5" stroke-linejoin="round"/>
    </g>`,w=(c,h,u)=>`
    <g transform="translate(${c} ${h})"><g class="germ" style="--i:${u}">
      <circle r="9" fill="#6f7fae" stroke="#0d2145" stroke-width="3"/>
      <circle r="14" fill="none" stroke="#6f7fae" stroke-width="4" stroke-dasharray="2 6" stroke-linecap="round"/>
      <circle cx="-3.5" cy="-2" r="2" fill="#fff"/><circle cx="3.5" cy="-2" r="2" fill="#fff"/>
    </g></g>`;return`
<svg class="tsvg ${a?"tsvg--hero":""}" viewBox="${o}" role="img" aria-label="${a?"A squeaky clean, smiling tooth with sparkles":"A friendly tooth in a cutaway of gum and jawbone, with neighbouring teeth"}">
  <defs>
    <path id="${e}-tp" d="${O}"/>
    <path id="${e}-nb" d="${P}"/>
    <path id="${e}-sp" d="${N}"/>
    <clipPath id="${e}-crown"><rect x="0" y="-100" width="600" height="412"/></clipPath>
    <clipPath id="${e}-root"><rect x="0" y="306" width="600" height="300"/></clipPath>
    <clipPath id="${e}-tooth"><use href="#${e}-tp"/></clipPath>
    <clipPath id="${e}-capclip"><path d="${j}"/></clipPath>
    <clipPath id="${e}-screw"><path d="M280 332 L320 332 L317 438 Q300 476 283 438 Z"/></clipPath>
    <linearGradient id="${e}-enamel" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#ffffff"/>
      <stop offset=".55" stop-color="#f0f7ff"/>
      <stop offset="1" stop-color="#c9ddf3"/>
    </linearGradient>
    <linearGradient id="${e}-steel" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#dbe6f3"/>
      <stop offset=".5" stop-color="#a9bdd5"/>
      <stop offset="1" stop-color="#8aa2c0"/>
    </linearGradient>
  </defs>

  <g class="plate">
    <rect class="bone" x="-1600" y="360" width="3800" height="400" fill="#dde9f6"/>
    <g class="speck" fill="#c3d7ee">
      <circle cx="60" cy="450" r="5"/><circle cx="110" cy="520" r="7"/><circle cx="170" cy="480" r="4"/>
      <circle cx="420" cy="500" r="6"/><circle cx="500" cy="450" r="5"/><circle cx="540" cy="530" r="8"/>
      <circle cx="380" cy="440" r="4"/><circle cx="230" cy="535" r="5"/><circle cx="35" cy="560" r="6"/>
    </g>
    <path class="gum" fill="#f6c9cf" stroke="#0d2145" stroke-width="4" stroke-linejoin="round"
      d="M-1600 322 L0 322 C50 322 90 316 136 314 C170 312 190 296 204 288 C214 296 222 306 228 312 L372 312 C378 306 386 296 396 288 C410 296 430 312 464 314 C510 316 550 322 600 322 L2200 322 L2200 402 L600 402 C500 408 420 396 300 404 C180 410 90 398 0 402 L-1600 402 Z"/>
  </g>

  <g class="nbs">${l(136,"nb-l")}${l(464,"nb-r")}</g>

  <g class="opp"><g class="opp-g">${x(136)}${x(300)}${x(464)}</g></g>

  <use class="socket" href="#${e}-tp" clip-path="url(#${e}-root)" fill="#c3d5ea" stroke="#7ea6d8" stroke-width="3" stroke-dasharray="7 6"/>

  <g class="implant">
    <ellipse class="halo" cx="300" cy="400" rx="46" ry="86"/>
    <g class="screw-g">
      <path class="abut" d="M286 300 H314 L318 336 H282 Z" fill="#8aa2c0" stroke="#0d2145" stroke-width="4" stroke-linejoin="round"/>
      <path d="M280 332 L320 332 L317 438 Q300 476 283 438 Z" fill="url(#${e}-steel)"/>
      <path clip-path="url(#${e}-screw)" d="M270 350 H330 M270 366 H330 M270 382 H330 M270 398 H330 M270 414 H330 M270 430 H330" stroke="#0d2145" stroke-width="3" fill="none"/>
      <path d="M280 332 L320 332 L317 438 Q300 476 283 438 Z" fill="none" stroke="#0d2145" stroke-width="4" stroke-linejoin="round"/>
    </g>
  </g>

  <g class="tooth-all">
    <g class="drop-crown" clip-path="url(#${e}-crown)"><use class="drop" href="#${e}-tp" transform="translate(10 12)" fill="#a9c8ea"/></g>
    <g class="drop-root" clip-path="url(#${e}-root)"><use class="drop" href="#${e}-tp" transform="translate(10 12)" fill="#a9c8ea"/></g>
    ${s("part-root","root")}
    ${s("part-crown","crown",`<use href="#${e}-tp" class="dull" fill="#b5c9e0"/><use href="#${e}-tp" class="stain" fill="#e8bf55"/>
       <g class="stain-dots" fill="#b99452"><circle cx="248" cy="238" r="6"/><circle cx="352" cy="262" r="8"/><circle cx="268" cy="276" r="5"/><circle cx="338" cy="140" r="5"/><circle cx="240" cy="150" r="4"/></g>`)}
    <path class="peg" d="${D}" fill="#f2e6c9" stroke="#0d2145" stroke-width="5" stroke-linejoin="round"/>
    <g class="decay">
      <path class="crack" pathLength="1" d="M236 140 L250 160 L238 178 L252 198" fill="none" stroke="#33415c" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
      <path class="blob" d="M342 238 C354 228 372 236 366 254 C362 270 342 270 336 256 C332 248 336 242 342 238Z" fill="#8a7867"/>
      <path class="blob b2" d="M242 262 C250 256 262 262 258 274 C254 284 240 282 238 272 C236 268 238 264 242 262Z" fill="#8a7867"/>
    </g>
    <g class="gel">
      <path class="gel-blob" d="M214 190 C214 124 246 98 276 106 C292 110 296 124 300 124 C304 124 308 110 324 106 C354 98 386 124 386 190 C386 240 376 280 370 310 L230 310 C224 280 214 240 214 190Z" fill="#bfe0ff" fill-opacity=".6" stroke="#7db6f0" stroke-width="3"/>
      <g fill="none" stroke="#fff" stroke-width="3">
        <circle class="bub" cx="250" cy="260" r="7" style="--i:0"/><circle class="bub" cx="340" cy="230" r="5" style="--i:1"/>
        <circle class="bub" cx="290" cy="280" r="6" style="--i:2"/><circle class="bub" cx="360" cy="280" r="4" style="--i:3"/>
      </g>
    </g>
  </g>

  <g class="shine-clip" clip-path="url(#${e}-tooth)"><g class="shine"><rect x="0" y="-40" width="56" height="620" fill="#fff" fill-opacity=".85" transform="skewX(-18)"/></g></g>

  <g class="pulp">
    <ellipse class="pu pu-ch" cx="300" cy="278" rx="30" ry="20"/>
    <path class="pu pu-canal" d="M284 296 C270 340 264 395 268 455"/>
    <path class="pu pu-canal" d="M316 296 C330 340 336 395 332 455"/>
    <path class="fl" pathLength="1" d="M268 455 C264 395 270 340 284 296"/>
    <path class="fl fl2" pathLength="1" d="M332 455 C336 395 330 340 316 296"/>
    <ellipse class="seal" cx="300" cy="276" rx="30" ry="19" fill="#2f6fd0"/>
  </g>

  <g class="cap">
    <path d="${j}" fill="url(#${e}-enamel)" stroke="#0d2145" stroke-width="5" stroke-linejoin="round"/>
    <path d="M219 300 C250 306 350 306 381 300" fill="none" stroke="#9ec5ee" stroke-width="5" stroke-linecap="round"/>
    <g clip-path="url(#${e}-capclip)"><g class="glint"><rect x="0" y="60" width="44" height="300" fill="#fff" fill-opacity=".9" transform="skewX(-18)"/></g></g>
  </g>

  <g class="face">
    <ellipse cx="266" cy="198" rx="11" ry="7" fill="#a9cdf1" fill-opacity=".75"/>
    <ellipse cx="334" cy="198" rx="11" ry="7" fill="#a9cdf1" fill-opacity=".75"/>
    <g class="eye"><ellipse cx="272" cy="168" rx="8" ry="11" fill="#0d2145"/><circle cx="275" cy="163" r="3" fill="#fff"/></g>
    <g class="eye"><ellipse cx="328" cy="168" rx="8" ry="11" fill="#0d2145"/><circle cx="331" cy="163" r="3" fill="#fff"/></g>
    <path d="M282 190 Q300 224 318 190 Z" fill="#0d2145" stroke="#0d2145" stroke-width="4" stroke-linejoin="round"/>
    <path d="M291 205 Q300 197 309 205 Q300 214 291 205Z" fill="#f08fa0"/>
  </g>

  <g class="gum-fx">
    <g class="swell" fill="#ee7f8a" stroke="#0d2145" stroke-width="4">
      <ellipse cx="222" cy="306" rx="24" ry="28"/><ellipse cx="378" cy="306" rx="24" ry="28"/>
    </g>
    ${w(214,348,0)}${w(386,350,1)}${w(246,368,2)}${w(356,372,3)}
    <g class="scaler"><g transform="translate(300 338)">
      <rect x="8" y="-4" width="130" height="8" rx="3" fill="#8aa2c0" stroke="#0d2145" stroke-width="3"/>
      <path d="M10 -4 L-2 6 L10 4" fill="#8aa2c0" stroke="#0d2145" stroke-width="3" stroke-linejoin="round"/>
      <rect x="136" y="-10" width="70" height="20" rx="9" fill="#0d2145"/>
      <circle cx="-10" cy="-14" r="4" fill="#7db6f0"/><circle cx="-14" cy="12" r="5" fill="#7db6f0"/><circle cx="6" cy="22" r="3.5" fill="#7db6f0"/>
    </g></g>
  </g>

  <g class="files">
    <g transform="translate(268 190)"><g class="file file-a"><path d="M0 -170 V0" stroke="#8aa2c0" stroke-width="5" stroke-linecap="round"/><path d="M0 -26 l4 5 l-8 5 l8 5 l-8 5 l8 5" fill="none" stroke="#0d2145" stroke-width="2.5" stroke-linejoin="round"/><rect x="-7" y="-210" width="14" height="44" rx="6" fill="#0d2145"/></g></g>
    <g transform="translate(332 190)"><g class="file file-b"><path d="M0 -170 V0" stroke="#8aa2c0" stroke-width="5" stroke-linecap="round"/><path d="M0 -26 l4 5 l-8 5 l8 5 l-8 5 l8 5" fill="none" stroke="#0d2145" stroke-width="2.5" stroke-linejoin="round"/><rect x="-7" y="-210" width="14" height="44" rx="6" fill="#0d2145"/></g></g>
  </g>

  <g class="tray">
    <path class="tray-body" d="M62 190 C62 120 130 92 205 98 C240 100 262 88 300 88 C338 88 360 100 395 98 C470 92 538 120 538 190 L538 316 L62 316 Z"/>
    <path class="tray-hl" d="M92 190 C92 140 140 116 200 114" fill="none"/>
    <g clip-path="url(#${e}-trayclip)"><g class="tray-shine"><rect x="0" y="60" width="40" height="280" fill="#fff" fill-opacity=".55" transform="skewX(-18)"/></g></g>
  </g>
  <clipPath id="${e}-trayclip"><path d="M62 190 C62 120 130 92 205 98 C240 100 262 88 300 88 C338 88 360 100 395 98 C470 92 538 120 538 190 L538 316 L62 316 Z"/></clipPath>

  <g class="guard"><path d="M150 100 C170 80 240 76 300 78 C360 76 430 80 450 100 L450 112 C400 108 350 112 300 112 C250 112 200 108 150 112 Z"/></g>
  <g class="stress" fill="none" stroke="#f0806e" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">
    <path d="M232 92 l-10 -12 l8 0 l-8 -12"/><path d="M300 84 l-6 -14 l8 0 l-6 -14"/><path d="M368 92 l10 -12 l-8 0 l8 -12"/>
  </g>

  <g class="uv">
    <rect x="236" y="-18" width="128" height="30" rx="15" fill="#0d2145"/>
    <g class="rays" stroke="#7db6f0" stroke-width="6" stroke-linecap="round"><path d="M262 28 V74"/><path d="M300 28 V74"/><path d="M338 28 V74"/></g>
  </g>
  <g class="shade">
    <text x="416" y="-4" font-size="14" font-weight="700" fill="#0d2145" letter-spacing="1.5">SHADE</text>
    <g stroke="#0d2145" stroke-width="3">
      <rect x="416" y="4" width="26" height="26" rx="6" fill="#ffffff"/>
      <rect x="448" y="4" width="26" height="26" rx="6" fill="#f5f0e0"/>
      <rect x="480" y="4" width="26" height="26" rx="6" fill="#ede0bd"/>
      <rect x="512" y="4" width="26" height="26" rx="6" fill="#e0cc96"/>
      <rect x="544" y="4" width="26" height="26" rx="6" fill="#d3b873"/>
    </g>
    <path class="marker" d="M557 38 l9 14 h-18 Z" fill="#2f6fd0" stroke="#0d2145" stroke-width="3" stroke-linejoin="round"/>
  </g>

  <g class="burst">
    ${r(e,232,120,1.3,0,"sw")}${r(e,372,110,1.6,1,"sw")}${r(e,410,210,1.1,2,"sw")}
    ${r(e,200,230,1,3,"sw")}${r(e,300,70,1.4,4,"sw")}${r(e,360,300,1,5,"sw")}
  </g>

  <g class="amb">
    ${r(e,196,120,1.5,0,"tw")}${r(e,412,96,2,1,"tw")}${r(e,424,250,1.1,2,"tw")}
    ${r(e,184,290,1.2,3,"tw")}${r(e,300,40,1.2,4,"tw")}
  </g>
</svg>`}const d=document.getElementById("hero-tooth");d.innerHTML=B("h",{hero:!0});const p=d.querySelector("svg");p.classList.add("enter");function f(e,t){e.classList.remove(t),e.getBoundingClientRect(),e.classList.add(t)}function Z(e){f(e,"sweep"),f(e,"fire")}d.addEventListener("click",()=>Z(p));d.addEventListener("pointerenter",()=>{g||f(p,"sweep")});d.setAttribute("tabindex","0");d.setAttribute("role","button");d.setAttribute("aria-label","Polish the tooth");d.addEventListener("keydown",e=>{(e.key==="Enter"||e.key===" ")&&(e.preventDefault(),Z(p))});g||(setTimeout(()=>f(p,"sweep"),1700),setInterval(()=>{document.hidden||f(p,"sweep")},8e3));const n=document.getElementById("stage"),E=document.getElementById("stage-art"),q=document.getElementById("stage-title"),H=document.getElementById("rail"),L=document.getElementById("stage-live"),y=document.getElementById("acc"),G=document.getElementById("chips"),V=document.getElementById("topic");E.innerHTML=B("s");const W=E.querySelector("svg");let b=[],m=null,M=!1;function F(){b.forEach(clearTimeout),b=[]}function k(e,t){document.querySelectorAll(".acc-panel .steps li").forEach(s=>s.classList.remove("on","done"));const a=[...H.children],o=document.querySelectorAll(`#panel-${e.key} .steps li`);[...a,...o].forEach((s,l)=>{const i=l%3;s.classList.toggle("on",i===t),s.classList.toggle("done",t===99||i<t)}),t===99?L.textContent="Done. Press replay to watch again.":t<0?L.textContent="":L.textContent=`${t+1}. ${e.steps[t][0]}: ${e.steps[t][1]}`}function $(e){const t=C.find(a=>a.key===e);if(m=t,F(),q.textContent=t.name,H.innerHTML=t.steps.map((a,o)=>`<li style="--dur:${((v[o+1]||S)-v[o])/1e3}s"><i></i><b>${o+1}</b><span>${a[0]}</span></li>`).join(""),n.classList.remove("go"),n.classList.add("reset"),n.dataset.proc=e,n.offsetWidth,n.classList.remove("reset"),g){n.classList.add("go"),k(t,99);return}k(t,-1),requestAnimationFrame(()=>{n.classList.add("go"),v.forEach((a,o)=>b.push(setTimeout(()=>k(t,o),a+30))),b.push(setTimeout(()=>k(t,99),S))})}y.innerHTML=C.map((e,t)=>`
  <div class="acc-item" data-key="${e.key}">
    <h3>
      <button type="button" class="acc-btn" aria-expanded="false" aria-controls="panel-${e.key}" id="btn-${e.key}">
        <span class="acc-n">${String(t+1).padStart(2,"0")}</span>
        <span class="acc-name">${e.name}<small>${e.tag}</small></span>
        <svg class="acc-plus" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>
      </button>
    </h3>
    <div class="acc-panel" id="panel-${e.key}" role="region" aria-labelledby="btn-${e.key}">
      <div class="acc-inner">
        <p class="plain">${e.plain}</p>
        <ol class="steps">
          ${e.steps.map(a=>`<li><b>${a[0]}</b><span>${a[1]}</span></li>`).join("")}
        </ol>
        <p class="note">${e.note}</p>
        <div class="acc-actions">
          <button type="button" class="btn btn--small btn--ghost replay">Replay</button>
          <a class="btn btn--small btn--primary ask" href="#contact" data-topic="${e.topic}">Ask about this</a>
        </div>
      </div>
    </div>
  </div>`).join("");G.innerHTML=C.map(e=>`<li><button type="button" class="chip" data-go="${e.key}">${e.name.replace(" treatment","")}</button></li>`).join("");function A(e,{run:t=!0,scroll:a=!1}={}){if(y.querySelectorAll(".acc-item").forEach(o=>{const s=o.dataset.key===e;o.classList.toggle("open",s),o.querySelector(".acc-btn").setAttribute("aria-expanded",String(s))}),t?(M=!0,$(e)):(m=C.find(o=>o.key===e),q.textContent=m.name),a){const o=window.matchMedia("(max-width: 900px)").matches,l=(o?n:document.getElementById("explain")).getBoundingClientRect().top+window.scrollY-(o?90:70);window.scrollTo({top:l,behavior:g?"auto":"smooth"})}}y.addEventListener("click",e=>{const t=e.target.closest(".acc-btn");if(t){const s=t.closest(".acc-item").dataset.key;if(m&&m.key===s&&n.classList.contains("go"))$(s);else if(A(s),window.matchMedia("(max-width: 900px)").matches){const l=n.getBoundingClientRect().top+window.scrollY-90;(n.getBoundingClientRect().top<40||n.getBoundingClientRect().top>window.innerHeight*.5)&&window.scrollTo({top:l,behavior:g?"auto":"smooth"})}return}const a=e.target.closest(".replay");a&&$(a.closest(".acc-item").dataset.key);const o=e.target.closest(".ask");o&&(V.value=o.dataset.topic)});y.addEventListener("keydown",e=>{if(e.key!=="ArrowDown"&&e.key!=="ArrowUp")return;const t=[...y.querySelectorAll(".acc-btn")],a=t.indexOf(document.activeElement);a<0||(e.preventDefault(),t[(a+(e.key==="ArrowDown"?1:t.length-1))%t.length].focus())});G.addEventListener("click",e=>{const t=e.target.closest(".chip");t&&A(t.dataset.go,{scroll:!0})});E.addEventListener("click",()=>{f(W,"sweep")});A("invisalign",{run:!1});new IntersectionObserver((e,t)=>{e.forEach(a=>{a.isIntersecting&&!M&&(M=!0,$("invisalign"),t.disconnect())})},{threshold:.45}).observe(n);const R=new IntersectionObserver(e=>{e.forEach(t=>{t.isIntersecting&&(t.target.classList.add("in"),R.unobserve(t.target))})},{threshold:.15,rootMargin:"0px 0px -6% 0px"});document.querySelectorAll(".rv, .reveal-clip, .ex-head, .den").forEach(e=>R.observe(e));const Q=new IntersectionObserver(e=>{e.forEach(t=>t.target.classList.toggle("lit",t.isIntersecting))},{rootMargin:"-38% 0px -38% 0px"});document.querySelectorAll(".aim-line").forEach(e=>Q.observe(e));if(!g){const e=document.querySelector(".hero-art");let t=!1;window.addEventListener("scroll",()=>{t||(t=!0,requestAnimationFrame(()=>{const a=Math.min(window.scrollY,900);e.style.setProperty("--py",`${a*-.08}px`),e.style.setProperty("--pr",`${a*.012}deg`),t=!1}))},{passive:!0})}const T=document.getElementById("appt"),I=document.getElementById("form-note");T.addEventListener("submit",e=>{e.preventDefault();const t=new FormData(T),a=String(t.get("name")||"").trim(),o=String(t.get("phone")||"").trim();if(!a||!o){I.textContent="Add your name and a phone number so we can ring you back.";return}const s=encodeURIComponent(`Appointment request: ${t.get("topic")}`),l=encodeURIComponent(`Hi Keilor Road Dental Group,

I would like to book a time.

Name: ${a}
Phone: ${o}
About: ${t.get("topic")}
`);window.location.href=`mailto:alitay@bigpond.net.au?subject=${s}&body=${l}`,I.textContent="Opening your email app. Prefer to talk? Ring (03) 9374 4444."});
