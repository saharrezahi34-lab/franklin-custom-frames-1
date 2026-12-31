(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))r(n);new MutationObserver(n=>{for(const o of n)if(o.type==="childList")for(const c of o.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&r(c)}).observe(document,{childList:!0,subtree:!0});function a(n){const o={};return n.integrity&&(o.integrity=n.integrity),n.referrerPolicy&&(o.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?o.credentials="include":n.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function r(n){if(n.ep)return;n.ep=!0;const o=a(n);fetch(n.href,o)}})();const ie=4,se=40,be=1,Se=4,he=1e-8;function W(t,e){if(t===""||t===null||t===void 0||!Number.isFinite(Number(t)))throw new Error(`${e} must be a valid number.`);return Number(t)}function K(t){return Math.abs(t*4-Math.round(t*4))<he}function q({photoWidth:t,photoHeight:e,matWidth:a=0,mat:r="none",frameWidth:n=1.25}={}){if(t=W(t,"Picture width"),e=W(e,"Picture height"),a=W(a,"Mat width"),n=W(n,"Frame width"),t<ie||t>se||e<ie||e>se)throw new Error("Picture dimensions must be between 4 and 40 inches.");if(!K(t)||!K(e))throw new Error("Picture dimensions must use 1/4-inch increments.");if(!["none","single","double"].includes(r))throw new Error("Choose a valid mat option.");if(a<0||r!=="none"&&(a<be||a>Se))throw new Error("Mat width must be between 1 and 4 inches.");if(r!=="none"&&!K(a))throw new Error("Mat width must use 1/4-inch increments.");if(n<=0||n>4)throw new Error("Frame width must be greater than 0 and no more than 4 inches.");const o=r==="none"?0:a+(r==="double"?.25:0),c=t+o*2,d=e+o*2,h=c+n*2,u=d+n*2;return{glassWidth:c,glassHeight:d,outsideWidth:h,outsideHeight:u,woodLength:2*(h+u)}}function S(t){const e=W(t,"Measurement");if(e<0)throw new Error("Measurement cannot be negative.");const a=Math.round((e+he)*8),r=Math.floor(a/8),n=a%8;if(!n)return`${r} in`;const o=(h,u)=>u?o(u,h%u):h,c=o(n,8),d=`${n/c}/${8/c}`;return`${r?`${r} `:""}${d} in`}const z=[["Sunday",null,null],["Monday",null,null],["Tuesday",600,1050],["Wednesday",600,1050],["Thursday",600,1050],["Friday",600,900],["Saturday",600,840]],Ee=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],re={600:"10:00 am",840:"2:00 pm",900:"3:00 pm",1050:"5:30 pm"};function Ce(t=new Date){const e=new Intl.DateTimeFormat("en-US",{timeZone:"America/Kentucky/Louisville",weekday:"long",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).formatToParts(t),a=d=>{var h;return(h=e.find(u=>u.type===d))==null?void 0:h.value},r=a("weekday"),n=Number(a("hour"))*60+Number(a("minute")),o=Ee.indexOf(r),c=z[o];if(c[1]!==null&&n>=c[1]&&n<c[2])return`Open now – closes at ${re[c[2]]}`;for(let d=1;d<=7;d++){const h=z[(o+d)%7];if(h[1]!==null)return`Closed – opens ${h[0]} at ${re[h[1]]}`}return"Closed"}const E=[{id:"walnut",name:"Classic walnut",width:1.25,color:"#6B4226",edge:"#A77A50"},{id:"ebony",name:"Deep ebony",width:1.25,color:"#22252A",edge:"#55585B"},{id:"burgundy",name:"Heritage burgundy",width:1.25,color:"#7A1F2B",edge:"#B35A62"},{id:"antique-gold",name:"Antique gold",width:1.25,color:"#B8892B",edge:"#E0C477"},{id:"gallery-white",name:"Gallery white",width:1.25,color:"#E9E4DA",edge:"#FFFFFF"},{id:"espresso",name:"Dark espresso",width:1.25,color:"#3A2922",edge:"#76513C"},{id:"natural-oak",name:"Natural oak",width:1.25,color:"#B58A5A",edge:"#D8B98A"},{id:"slate",name:"Soft slate",width:1.25,color:"#626A6D",edge:"#A7ADAE"}],X=["Ivory","#F3EEE4","Warm white","#FAF8F2","Stone","#D8D0C3","Charcoal","#303237","Burgundy","#7A1F2B","Sage","#A8B0A0","Dusty blue","#8B9DA7","Sand","#CBB99F","Black","#1C1C1C","Soft grey","#B8B8B3"],pe=[{name:"Warm stone",color:"#D9D1C5"},{name:"Soft ivory",color:"#E9E5DE"},{name:"Muted sage",color:"#AEB8B2"},{name:"Deep charcoal",color:"#34383B"},{name:"Natural sand",color:"#B9A18A"}];function R(t,e=0){const a=Number(t);return Number.isFinite(a)?a:e}function ke(t,e,a,r,n,o){const c={one:{sky:"#B9C4B8",land:"#6F887A",accent:"#D9B66F"},two:{sky:"#D8B9A8",land:"#76564F",accent:"#E6C58B"},three:{sky:"#C7C6B3",land:"#59666B",accent:"#EEE4D1"}},d=c[o]||c.one;t.fillStyle=d.sky,t.fillRect(e,a,r,n),t.fillStyle=d.land,t.beginPath(),o==="two"?(t.moveTo(e,a+n*.8),t.bezierCurveTo(e+r*.2,a+n*.35,e+r*.55,a+n*.9,e+r,a+n*.42),t.lineTo(e+r,a+n),t.lineTo(e,a+n)):o==="three"?(t.moveTo(e,a+n),t.lineTo(e+r*.15,a+n*.25),t.lineTo(e+r*.42,a+n*.68),t.lineTo(e+r*.65,a+n*.18),t.lineTo(e+r,a+n*.75),t.lineTo(e+r,a+n)):(t.moveTo(e,a+n),t.lineTo(e+r*.32,a+n*.36),t.lineTo(e+r*.52,a+n*.62),t.lineTo(e+r*.72,a+n*.28),t.lineTo(e+r,a+n*.72),t.lineTo(e+r,a+n)),t.closePath(),t.fill(),t.fillStyle=d.accent,t.beginPath(),t.arc(e+r*(o==="two"?.25:.73),a+n*(o==="three"?.22:.23),Math.max(1,Math.min(r,n)*.07),0,Math.PI*2),t.fill()}function P(t,e,a,r,n,o){t.beginPath(),t.moveTo(e+o,a),t.lineTo(e+r-o,a),t.lineTo(e+r,a+o),t.lineTo(e+r,a+n-o),t.lineTo(e+r-o,a+n),t.lineTo(e+o,a+n),t.lineTo(e,a+n-o),t.lineTo(e,a+o),t.closePath()}function V(t,e={}){if(!t||typeof t.getContext!="function")return;const a=t.getContext("2d");if(!a)return;const r=Math.max(1,R(globalThis.devicePixelRatio,1)),n=Math.max(1,R(t.clientWidth,700)),o=Math.max(1,R(t.clientHeight,520));t.width=Math.round(n*r),t.height=Math.round(o*r),a.setTransform(r,0,0,r,0,0),a.clearRect(0,0,n,o),a.fillStyle=e.wall||"#D9D1C5",a.fillRect(0,0,n,o);let c;try{c=q({photoWidth:e.width??16,photoHeight:e.height??20,matWidth:e.matWidth??2.5,mat:e.mat||"none",frameWidth:e.frameWidth??1.25})}catch{return}const d=n*.68,h=o*.72,u=Math.min(d/c.outsideWidth,h/c.outsideHeight);if(!Number.isFinite(u)||u<=0)return;const i=c.outsideWidth*u,l=c.outsideHeight*u,m=(n-i)/2,g=(o-l)/2,p=Math.max(1,e.frameWidth*u),w=Math.min(p*.42,i*.035,l*.035);a.save(),a.shadowColor="rgba(25,18,12,.32)",a.shadowBlur=24,a.shadowOffsetY=13,P(a,m,g,i,l,w),a.fillStyle=e.frameColor||e.frame||"#6B4226",a.fill(),a.restore(),a.save(),P(a,m,g,i,l,w);const N=Math.min(w*.55,p*.3);P(a,m+p,g+p,i-p*2,l-p*2,N),a.fillStyle=e.frameColor||"#6B4226",a.fill("evenodd"),a.strokeStyle=e.frameEdge||"#A77A50",a.lineWidth=1,P(a,m,g,i,l,w),a.stroke(),a.restore();const f=e.mat==="none"?0:Math.max(0,R(e.matWidth,2.5))*u,y=e.mat==="double"?.25*u:0,T=m+p+f+y,H=g+p+f+y,M=i-(p+f+y)*2,O=l-(p+f+y)*2,ee=m+p,te=g+p,ae=i-p*2,oe=l-p*2;if(a.save(),P(a,m+p,g+p,i-p*2,l-p*2,N),a.clip(),f>0&&(a.fillStyle=e.matColor||"#F3EEE4",a.fillRect(ee,te,ae,oe),y>0&&(a.fillStyle=e.mat2||"#B8892B",a.fillRect(ee+f,te+f,ae-f*2,oe-f*2))),M<=0||O<=0){a.restore();return}if(a.save(),a.beginPath(),a.rect(T,H,M,O),a.clip(),e.image&&e.image.complete&&e.image.naturalWidth>0&&e.image.naturalHeight>0){const C=e.image,ne=Math.max(M/C.naturalWidth,O/C.naturalHeight),Y=Math.min(C.naturalWidth,M/ne),j=Math.min(C.naturalHeight,O/ne),fe=Math.max(0,C.naturalWidth-Y),ve=Math.max(0,C.naturalHeight-j),we=Math.max(0,Math.min(fe,(C.naturalWidth-Y)/2+R(e.offsetX))),ye=Math.max(0,Math.min(ve,(C.naturalHeight-j)/2+R(e.offsetY)));a.drawImage(C,we,ye,Y,j,T,H,M,O)}else ke(a,T,H,M,O,e.sample||"one");a.restore(),a.restore()}const A={width:16,height:20,frame:"walnut",mat:"single",matWidth:2.5,matColor:"#F3EEE4",wall:"#D9D1C5"};function G(t,e,a){return Number.isFinite(t)&&t>=e&&t<=a&&Math.abs(t*4-Math.round(t*4))<1e-8}function Le(t=""){const e=new URLSearchParams(t),[a,r]=(e.get("size")||"16x20").split("x").map(Number),n=Number(e.get("matwidth")),o=e.get("frame"),c=e.get("mat"),d=e.get("matcolor"),h=e.get("wall");return{width:G(a,4,40)?a:A.width,height:G(r,4,40)?r:A.height,frame:E.some(u=>u.id===o)?o:A.frame,mat:["none","single","double"].includes(c)?c:A.mat,matWidth:G(n,1,4)?n:A.matWidth,matColor:X.some((u,i)=>i%2===1&&u===d)?d:A.matColor,wall:pe.some(u=>u.color===h)?h:A.wall}}const Te="franklin-frame-designs",$="designs",Ae=1;let I;function Ie(){return"indexedDB"in globalThis?I||(I=new Promise((t,e)=>{const a=indexedDB.open(Te,Ae);a.onupgradeneeded=()=>{const r=a.result;r.objectStoreNames.contains($)||r.createObjectStore($,{keyPath:"id"})},a.onsuccess=()=>{const r=a.result;r.onversionchange=()=>{r.close(),I=void 0},t(r)},a.onerror=()=>{I=void 0,e(a.error||new Error("Could not open the design library."))},a.onblocked=()=>{I=void 0,e(new Error("The design library is busy in another tab. Close the other tab and try again."))}}),I):Promise.reject(new Error("This browser does not support IndexedDB."))}function Q(t,e){return Ie().then(a=>new Promise((r,n)=>{let o,c;try{c=a.transaction($,t),o=e(c.objectStore($))}catch(d){n(d);return}c.oncomplete=()=>r(o==null?void 0:o.result),c.onerror=()=>n(c.error||new Error("The design could not be saved.")),c.onabort=()=>n(c.error||new Error("The design operation was cancelled."))}))}async function ge(){const t=await Q("readonly",e=>e.getAll());return(Array.isArray(t)?t:[]).sort((e,a)=>(a.updated||0)-(e.updated||0))}async function U(t){if(!t||typeof t!="object"||typeof t.id!="string"||!t.id.trim())throw new TypeError("A design with a valid ID is required.");return await Q("readwrite",e=>e.put(t)),t}async function Me(t){if(typeof t!="string"||!t.trim())throw new TypeError("A valid design ID is required.");await Q("readwrite",e=>e.delete(t))}const Z=document.body.dataset.page||"home",Oe=[["Home","index.html","home"],["Frame Designer","designer.html","designer"],["My Designs","designs.html","designs"],["What We Frame","services.html","services"],["About & Visit","visit.html","visit"]],Re=()=>`
<header class="site-header">
  <a class="brand" href="index.html">
    <span class="brand-corner"></span>
    <span>
      <strong>Franklin Custom Frames</strong>
      <small>LOUISVILLE Â· SINCE 1984</small>
    </span>
  </a>
  <button class="menu-toggle" aria-expanded="false" aria-controls="main-nav" aria-label="Open navigation">â˜°</button>
  <nav id="main-nav" class="main-nav">
    ${Oe.map(([t,e,a])=>`<a href="${e}" ${Z===a?'aria-current="page"':""}>${t}</a>`).join("")}
    <span class="header-status" id="header-status">Shop hours</span>
    <a class="nav-cta" href="designer.html">Design your frame â†—</a>
  </nav>
</header>`,Fe=()=>`
<footer class="site-footer">
  <div class="footer-main">
    <div>
      <a class="brand footer-brand" href="index.html">
        <span class="brand-corner"></span>
        <span>
          <strong>Franklin Custom Frames</strong>
          <small>LOUISVILLE Â· SINCE 1984</small>
        </span>
      </a>
      <p>Thoughtful framing for the things worth keeping.</p>
    </div>
    <div>
      <h3>Visit the shop</h3>
      <p>2232 Bardstown Road<br>Louisville, KY 40205</p>
      <a href="tel:+15024540123">(502) 454-0123</a>
    </div>
    <div>
      <h3>Explore</h3>
      <a href="designer.html">Frame Designer</a>
      <a href="designs.html">My Designs</a>
      <a href="services.html">What We Frame</a>
      <a href="visit.html">About & Visit</a>
    </div>
  </div>
  <div class="footer-bottom">
    <span>Â© <span id="year"></span> Franklin Custom Frames Â· Louisville, Kentucky</span>
    <span>Concept design prepared by Pooya Ai Agency. Not the official Franklin Custom Frames website.</span>
  </div>
</footer>`,le={home:()=>`
<section class="hero">
  <div class="hero-copy">
    <span class="eyebrow light">LOUISVILLE, KENTUCKY Â· FAMILY-OWNED SINCE 1984</span>
    <h1>Give the things you love <em>a place to belong.</em></h1>
    <p>Custom framing, thoughtful details and personal service. Work directly with Frank and Kathy to find the right frame for what matters to you.</p>
    <div class="hero-actions">
      <a class="button button-gold" href="designer.html">Explore the frame designer â†—</a>
      <a class="text-link light-link" href="services.html">Discover what we frame</a>
    </div>
    <div class="hero-note">
      <span class="status-dot"></span>
      <span id="open-status">Checking shop hoursâ€¦</span>
    </div>
  </div>
  <div class="hero-art">
    <img src="./assets/images/classic-art-gallery.webp" alt="Elegant fine-art gallery interior, shown as general framing inspiration and not as the Franklin shop">
    <div class="hero-art-shade"></div>
    <div class="hero-art-caption">THE ART OF KEEPING<br><b>WHAT MATTERS.</b></div>
    <span class="hero-art-index">A QUIETER KIND OF BEAUTY</span>
  </div>
  <div class="hero-index">01 â€” MADE TO MEAN MORE</div>
</section>

<section class="section-pad intro-section">
  <div class="section-kicker">01 / THE FRANKLIN DIFFERENCE</div>
  <div class="intro-grid">
    <h2>Some things deserve <em>more than ordinary.</em></h2>
    <div>
      <p class="lead">A family keepsake. A favorite print. A piece of history. The right frame helps tell its story.</p>
      <p>Since 1984, Franklin Custom Frames has helped Louisville customers find thoughtful ways to preserve and display the things they treasure. With more than 1,000 frame samples in the shop, there is room to find a look that feels just right.</p>
      <a class="under-link" href="visit.html">Meet us and plan a visit â†’</a>
    </div>
  </div>
</section>

<section class="editorial-gallery section-pad">
  <div class="editorial-copy">
    <span class="eyebrow">THE FINISH MATTERS</span>
    <h2>Let the details <em>tell the story.</em></h2>
    <p>From a clean gallery wall to an ornate profile, the right frame gives artwork a thoughtful setting. Explore these visual references as inspirationâ€”not as photographs of Franklin customer projects.</p>
    <a class="under-link" href="designer.html">Explore frame combinations â†’</a>
  </div>
  <div class="editorial-images">
    <figure>
      <img src="./assets/images/framed-art-living-room.webp" alt="Framed artwork displayed above a fireplace in a refined living room">
      <figcaption>ART IN THE HOME Â· INSPIRATION</figcaption>
    </figure>
    <figure>
      <img src="./assets/images/portrait-gallery-display.webp" alt="A gallery wall with portraits in decorative frames">
      <figcaption>FRAME DETAILS Â· INSPIRATION</figcaption>
    </figure>
  </div>
</section>

<section class="process-section section-pad">
  <div class="section-heading">
    <div>
      <span class="eyebrow">A PERSONAL PROCESS</span>
      <h2>Made around <em>your piece.</em></h2>
    </div>
    <p>Good framing starts with a conversation. Bring your piece in and explore the possibilities with Frank and Kathy.</p>
  </div>
  <div class="process-grid">
    <article><span>01</span><h3>Design</h3><p>Explore a frame and mat combination with the online designer.</p></article>
    <article><span>02</span><h3>Print the sheet</h3><p>Bring your design and example measurements to the shop.</p></article>
    <article><span>03</span><h3>Visit Frank & Kathy</h3><p>Review your piece and confirm the right framing approach together.</p></article>
  </div>
</section>

<section class="feature-band">
  <div>
    <span class="eyebrow light">A LOUISVILLE FAMILY BUSINESS</span>
    <h2>Personal attention. <em>Since 1984.</em></h2>
    <p>Work directly with Frank and Kathy, the people behind the shop.</p>
    <a class="button button-outline" href="visit.html">Get to know the shop</a>
  </div>
  <div class="feature-stats">
    <div><strong>1984</strong><span>Established</span></div>
    <div><strong>1,000+</strong><span>Frame samples in shop</span></div>
  </div>
</section>

<section class="closing-cta section-pad">
  <span class="eyebrow">YOUR IDEA, YOUR FRAME</span>
  <h2>Ready to see the <em>possibilities?</em></h2>
  <p>Start exploring frame combinations, then bring your piece to the shop for personal guidance.</p>
  <a class="button button-dark" href="designer.html">Open the frame designer â†—</a>
</section>`,designer:()=>`
<section class="page-hero">
  <span class="eyebrow light">MAKE IT PERSONAL</span>
  <h1>Frame <em>Designer</em></h1>
  <p>Build a considered starting point for your artwork. Confirm all final measurements and materials in the shop.</p>
</section>

<section class="designer-layout section-pad">
  <div class="designer-controls">
    <div class="step-title">
      <span>01</span>
      <div><h2>Your picture</h2><p>Choose a sample or upload a photo from your device.</p></div>
    </div>

    <div class="sample-row">
      <button class="sample-choice selected" data-sample="one">Sample 01</button>
      <button class="sample-choice" data-sample="two">Sample 02</button>
      <button class="sample-choice" data-sample="three">Sample 03</button>
    </div>

    <label class="upload-control" for="photo-upload">
      Upload your picture
      <input type="file" id="photo-upload" accept="image/jpeg,image/png,image/webp">
    </label>
    <p class="privacy-note">Your photo stays on your device. JPG, PNG or WebP Â· up to 15 MB.</p>

    <div class="control-pair">
      <label>Picture width (in)<input id="photo-width" type="number" min="4" max="40" step=".25" value="16"></label>
      <label>Picture height (in)<input id="photo-height" type="number" min="4" max="40" step=".25" value="20"></label>
    </div>

    <div class="quick-sizes">
      <span>Quick sizes</span>
      ${["8x10","11x14","16x20","24x36"].map(t=>`<button data-size="${t}">${t.replace("x"," Ã— ")}</button>`).join("")}
    </div>

    <label class="field-label" for="frame-choice">Frame style</label>
    <select id="frame-choice">
      ${E.map(t=>`<option value="${t.id}">${t.name}</option>`).join("")}
    </select>

    <label class="field-label" for="mat-choice">Mat option</label>
    <select id="mat-choice">
      <option value="none">No mat</option>
      <option value="single" selected>Single mat</option>
      <option value="double">Double mat</option>
    </select>

    <label class="field-label" for="mat-width">Mat width (inches)</label>
    <input id="mat-width" type="number" min="1" max="4" step=".25" value="2.5">

    <label class="field-label" for="mat-color">Mat color</label>
    <select id="mat-color">
      ${Array.from({length:10},(t,e)=>`<option value="${X[e*2+1]}">${X[e*2]}</option>`).join("")}
    </select>

    <label class="field-label" for="wall-choice">Wall color</label>
    <select id="wall-choice">
      ${pe.map(t=>`<option value="${t.color}">${t.name}</option>`).join("")}
    </select>

    <label class="field-label" for="design-name">Design name</label>
    <input id="design-name" type="text" maxlength="80" value="My frame design">

    <div class="designer-actions">
      <button class="button button-dark" id="save-design">Save design</button>
      <button class="button button-outline-dark" id="undo-design" disabled>Undo</button>
      <button class="button button-outline-dark" id="redo-design" disabled>Redo</button>
    </div>
    <p id="designer-message" class="form-message" aria-live="polite"></p>
  </div>

  <div class="preview-column">
    <div class="preview-label"><span>LIVE PREVIEW</span><span>EXAMPLE ONLY</span></div>
    <div class="canvas-wrap">
      <canvas id="frame-canvas" aria-label="Live frame preview. Use arrow keys to reposition your uploaded photo." tabindex="0"></canvas>
      <p class="canvas-hint">Drag your photo to adjust the crop Â· Arrow keys also work</p>
    </div>

    <div class="measurement-card">
      <h3>Your design</h3>
      <p id="measurement-summary">16 Ã— 20 in picture Â· Single mat Â· Classic walnut frame</p>
      <div class="measurement-grid">
        <div><span>Glass size</span><strong id="glass-size">21 Ã— 25 in</strong></div>
        <div><span>Outside size</span><strong id="outside-size">23 1/2 Ã— 27 1/2 in</strong></div>
        <div><span>Frame wood length</span><strong id="wood-length">102 in</strong></div>
      </div>
      <small>Example only â€“ the shop will measure your picture.</small>
    </div>

    <p class="sample-disclaimer">Example frames. Over 1,000 real samples are waiting in the shop.</p>

    <div class="export-actions">
      <button class="button button-outline-dark" id="download-design">Download PNG</button>
      <button class="button button-outline-dark" id="share-design">Copy share link</button>
      <button class="button button-outline-dark" id="print-sheet">Print design sheet</button>
    </div>
  </div>
</section>`,designs:()=>`
<section class="page-hero">
  <span class="eyebrow light">YOUR IDEAS, KEPT CLOSE</span>
  <h1>My <em>Designs</em></h1>
  <p>Your saved designs stay in this browser on this device. Photos are never uploaded.</p>
</section>
<section class="section-pad saved-section">
  <div class="section-heading">
    <div><span class="eyebrow">YOUR COLLECTION</span><h2>Ideas worth <em>returning to.</em></h2></div>
    <a class="button button-dark" href="designer.html">Create a design â†—</a>
  </div>
  <div id="saved-designs" class="saved-grid"><p>Loading your saved designsâ€¦</p></div>
</section>`,services:()=>`
<section class="page-hero">
  <span class="eyebrow light">MADE TO HOLD MEANING</span>
  <h1>What We <em>Frame</em></h1>
  <p>From a favorite print to an object with a story, thoughtful framing gives meaningful pieces a place to belong.</p>
</section>

<section class="section-pad services-section">
  <div class="service-grid">
    <article><span class="service-number">01</span><div class="service-art"><img src="./assets/images/gallery-wall-prints.webp" alt="A carefully arranged gallery wall of framed prints"><span>INSPIRATION Â· NOT CLIENT WORK</span></div><h3>Prints & posters</h3><p>Give favorite prints, posters and works on paper a considered finish.</p></article>
    <article><span class="service-number">02</span><div class="service-art"><img src="./assets/images/fine-art-gallery-wall.webp" alt="Paintings displayed in a fine-art gallery"><span>INSPIRATION Â· NOT CLIENT WORK</span></div><h3>Oil paintings</h3><p>Frame paintings with materials and details selected for the piece.</p></article>
    <article><span class="service-number">03</span><div class="service-art"><img src="./assets/images/framed-heirloom-embroidery.webp" alt="Decorative needlework preserved in a wooden frame"><span>INSPIRATION Â· NOT CLIENT WORK</span></div><h3>Family heirlooms</h3><p>Preserve treasured photographs, documents and keepsakes.</p></article>
    <article><span class="service-number">04</span><div class="service-art"><img src="./assets/images/medal-shadowbox-inspiration.webp" alt="Military medals arranged in a framed shadow box"><span>INSPIRATION Â· NOT CLIENT WORK</span></div><h3>Shadow boxes</h3><p>Display baby clothes, military and police medals, and sports memorabilia.</p></article>
    <article><span class="service-number">05</span><div class="service-art"><img src="./assets/images/framing-workshop-inspiration.webp" alt="A craftsperson carefully preparing a custom frame in a workshop"><span>WORKSHOP INSPIRATION Â· NOT FRANKLIN</span></div><h3>Unusual projects</h3><p>Distinctive past project types include car axles and helicopter props.</p></article>
    <article><span class="service-number">06</span><div class="service-art"><img src="./assets/images/ornate-gold-frame-detail.webp" alt="Close detail of an ornate gold decorative frame"><span>FRAME DETAIL Â· INSPIRATION</span></div><h3>Mirrors</h3><p>Custom mirror framing for personal and commercial accounts.</p></article>
  </div>

  <div class="service-list">
    <h2>Additional services</h2>
    <ul>
      <li>Replacing broken glass</li>
      <li>Shrink-wrap</li>
      <li>Dry-mounting</li>
      <li>Museum-quality materials</li>
      <li>Commercial and personal accounts</li>
    </ul>
  </div>

  <div class="review-note">
    <span class="eyebrow">CUSTOMER STORIES</span>
    <div class="review-cards">
      <article>[Real customer review â€“ confirm with client]</article>
      <article>[Real customer review â€“ confirm with client]</article>
      <article>[Real customer review â€“ confirm with client]</article>
    </div>
  </div>

  <p class="photo-disclaimer">All photographs on this page are illustrative references only. They are not Franklin Custom Frames projects, customer work or photographs of the shop. Finished-work photography: [Photo of finished work â€“ ask client].</p>
</section>`,visit:()=>`
<section class="page-hero">
  <span class="eyebrow light">COME SEE THE POSSIBILITIES</span>
  <h1>About <em>& Visit</em></h1>
  <p>A neighborhood framing shop with a personal approach, serving Louisville since 1984.</p>
</section>

<section class="section-pad story-section">
  <div><span class="eyebrow">OUR STORY</span><h2>Local roots. <em>Personal attention.</em></h2></div>
  <div>
    <p class="lead">Franklin Custom Frames was established in 1984 and is one of Louisville's oldest family-owned custom frame shops.</p>
    <p>Customers work directly with owners Frank and Kathy. Visit the shop to explore more than 1,000 frame samples and discuss framing for artwork, keepsakes and special objects.</p>
    <div class="client-photo-placeholder">[Photo of Frank and Kathy â€“ ask client]</div>
  </div>
</section>

<section class="visit-section">
  <div class="visit-info">
    <span class="eyebrow light">FIND THE SHOP</span>
    <h2>We'd love to <em>see you.</em></h2>
    <p>2232 Bardstown Road<br>Louisville, KY 40205</p>
    <a class="phone-link" href="tel:+15024540123">(502) 454-0123</a>
    <a class="button button-gold" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=2232+Bardstown+Road+Louisville+KY+40205">Get directions â†—</a>
  </div>

  <div class="hours-panel">
    <span class="eyebrow">SHOP HOURS</span>
    <h3>Plan your visit</h3>
    <div class="hours-list">
      ${z.map(([t,e,a])=>`
        <div data-day="${t}">
          <span>${t}</span>
          <strong>${e===null?"Closed":e===600&&a===1050?"10:00 am â€“ 5:30 pm":e===600&&a===900?"10:00 am â€“ 3:00 pm":"10:00 am â€“ 2:00 pm"}</strong>
        </div>
      `).join("")}
    </div>
    <p class="hours-note">Holiday hours: [Confirm with client]. Parking details: [Confirm with client].</p>
    <p id="visit-status" class="visit-status" aria-live="polite"></p>
  </div>
</section>

<section class="map-section">
  <div>
    <span class="eyebrow">FIND YOUR WAY</span>
    <h2>Visit us on <em>Bardstown Road.</em></h2>
    <p>2232 Bardstown Road, Louisville, KY 40205</p>
    <a class="under-link" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=2232+Bardstown+Road+Louisville+KY+40205">Open directions in Google Maps â†—</a>
  </div>
  <div class="map-panel">
    <iframe title="Map showing 2232 Bardstown Road, Louisville, Kentucky" loading="lazy" src="https://www.google.com/maps?q=2232+Bardstown+Road+Louisville+KY+40205&output=embed"></iframe>
    <small>Map is unavailable offline. Use the address above for directions.</small>
  </div>
</section>

<section class="section-pad contact-section">
  <div>
    <span class="eyebrow">A QUICK QUESTION?</span>
    <h2>Get in <em>touch.</em></h2>
    <p>This browser-only concept form validates your message locally. Nothing is sent.</p>
  </div>
  <form id="contact-form" class="contact-form">
    <label for="contact-name">Your name</label>
    <input id="contact-name" name="name" required maxlength="80">
    <label for="contact-phone">Phone number</label>
    <input id="contact-phone" name="phone" inputmode="tel" placeholder="10-digit US phone number" required>
    <label for="contact-message">How can we help?</label>
    <textarea id="contact-message" name="message" rows="4" required maxlength="1000"></textarea>
    <button class="button button-dark" type="submit">Prepare message</button>
    <p id="contact-result" aria-live="polite"></p>
  </form>
</section>`,"not-found":()=>`
<section class="not-found section-pad">
  <div class="empty-frame large"></div>
  <span class="eyebrow">404 / PAGE NOT FOUND</span>
  <h1>This frame is <em>empty.</em></h1>
  <p>The page you're looking for may have moved.</p>
  <div>
    <a class="button button-dark" href="index.html">Back to home</a>
    <a class="button button-outline-dark" href="designer.html">Open frame designer</a>
  </div>
</section>`};document.querySelector("#app").innerHTML=Re()+`<main id="main">${(le[Z]||le["not-found"])()}</main>`+Fe();document.querySelector("#year").textContent=new Date().getFullYear();const F=document.querySelector(".menu-toggle"),_=document.querySelector(".main-nav");F.addEventListener("click",()=>{const t=F.getAttribute("aria-expanded")!=="true";F.setAttribute("aria-expanded",String(t)),F.setAttribute("aria-label",t?"Close navigation":"Open navigation"),_.classList.toggle("is-open",t)});document.addEventListener("keydown",t=>{t.key==="Escape"&&_.classList.contains("is-open")&&(_.classList.remove("is-open"),F.setAttribute("aria-expanded","false"),F.focus())});const De=Ce();["open-status","header-status","visit-status"].forEach(t=>{const e=document.getElementById(t);e&&(e.textContent=De)});const Ne=new Intl.DateTimeFormat("en-US",{timeZone:"America/Kentucky/Louisville",weekday:"long"}).format(new Date);var me;(me=document.querySelector(`[data-day="${Ne}"]`))==null||me.classList.add("today");let s={width:16,height:20,frame:"walnut",frameColor:"#6B4226",frameWidth:1.25,frameEdge:"#A77A50",mat:"single",matWidth:2.5,matColor:"#F3EEE4",mat2:"#B8892B",wall:"#D9D1C5",image:null,photoBlob:null,offsetX:0,offsetY:0},b=[],D=[];const v=document.querySelector("#frame-canvas");function B(){return{...s}}function L(){if(v)try{const t=E.find(a=>a.id===s.frame)||E[0],e=q({photoWidth:s.width,photoHeight:s.height,matWidth:s.matWidth,mat:s.mat,frameWidth:s.frameWidth});V(v,s),document.querySelector("#measurement-summary").textContent=`${s.width} Ã— ${s.height} in picture Â· ${s.mat==="none"?"No mat":s.mat+" mat"} Â· ${t.name}`,document.querySelector("#glass-size").textContent=`${S(e.glassWidth)} Ã— ${S(e.glassHeight)}`,document.querySelector("#outside-size").textContent=`${S(e.outsideWidth)} Ã— ${S(e.outsideHeight)}`,document.querySelector("#wood-length").textContent=S(e.woodLength),document.querySelector("#undo-design").disabled=!b.length,document.querySelector("#redo-design").disabled=!D.length}catch(t){const e=document.querySelector("#designer-message");e&&(e.textContent=t.message||"Unable to update the preview.")}}function x(t){b.push(B()),b.length>25&&b.shift(),D=[],Object.assign(s,t),L()}function ce(){const t=E.find(a=>a.id===document.querySelector("#frame-choice").value)||E[0],e={width:Number(document.querySelector("#photo-width").value),height:Number(document.querySelector("#photo-height").value),frame:t.id,frameWidth:t.width,frameEdge:t.edge,frameColor:t.color,mat:document.querySelector("#mat-choice").value,matWidth:Number(document.querySelector("#mat-width").value),matColor:document.querySelector("#mat-color").value,wall:document.querySelector("#wall-choice").value};q({photoWidth:e.width,photoHeight:e.height,matWidth:e.matWidth,mat:e.mat,frameWidth:e.frameWidth}),x(e)}if(v){const t=document.querySelector("#frame-choice"),e=document.querySelector("#designer-message");t.value=E.some(i=>i.id==="walnut")?"walnut":E[0].id;const a=i=>{e.textContent=i.message||"Please check your settings."};document.querySelectorAll('.designer-controls select, .designer-controls input[type="number"]').forEach(i=>{i.addEventListener("change",()=>{try{ce(),e.textContent=""}catch(l){a(l)}})}),document.querySelectorAll("[data-size]").forEach(i=>{i.addEventListener("click",()=>{const[l,m]=i.dataset.size.split("x").map(Number);document.querySelector("#photo-width").value=l,document.querySelector("#photo-height").value=m;try{ce(),e.textContent=""}catch(g){a(g)}})}),document.querySelectorAll("[data-sample]").forEach(i=>{i.addEventListener("click",()=>{document.querySelectorAll("[data-sample]").forEach(l=>{l.classList.toggle("selected",l===i)}),x({image:null,photoBlob:null,offsetX:0,offsetY:0,sample:i.dataset.sample}),e.textContent=""})});const r=document.querySelector("#photo-upload"),n=document.querySelector(".upload-control"),o=i=>{if(!i)return;if(!["image/jpeg","image/png","image/webp"].includes(i.type)||i.size>15*1024*1024){e.textContent="Choose a JPG, PNG or WebP image no larger than 15 MB.",r.value="";return}const m=new Image,g=URL.createObjectURL(i);m.onload=()=>{const p=Math.min(1,2e3/Math.max(m.width,m.height)),w=document.createElement("canvas");w.width=Math.round(m.width*p),w.height=Math.round(m.height*p);const N=w.getContext("2d");if(!N){URL.revokeObjectURL(g),e.textContent="Your browser could not prepare this image.";return}N.drawImage(m,0,0,w.width,w.height),w.toBlob(f=>{if(URL.revokeObjectURL(g),!f){e.textContent="This image could not be prepared. Please try another file.";return}const y=new Image,T=URL.createObjectURL(f);y.onload=()=>{x({image:y,photoBlob:f,sample:"upload",offsetX:0,offsetY:0}),e.textContent="Your photo is ready. It stays on this device.",URL.revokeObjectURL(T)},y.onerror=()=>{URL.revokeObjectURL(T),e.textContent="This image could not be opened."},y.src=T},"image/webp",.88)},m.onerror=()=>{URL.revokeObjectURL(g),e.textContent="This image could not be opened. Please choose another file."},m.src=g};r.addEventListener("change",i=>{var l;o((l=i.target.files)==null?void 0:l[0])}),["dragenter","dragover"].forEach(i=>{n.addEventListener(i,l=>{l.preventDefault(),n.classList.add("is-dragging")})}),["dragleave","drop"].forEach(i=>{n.addEventListener(i,l=>{l.preventDefault(),n.classList.remove("is-dragging")})}),n.addEventListener("drop",i=>{var l,m;o((m=(l=i.dataTransfer)==null?void 0:l.files)==null?void 0:m[0])}),document.querySelector("#undo-design").onclick=()=>{b.length&&(D.push(B()),s=b.pop(),L())},document.querySelector("#redo-design").onclick=()=>{D.length&&(b.push(B()),s=D.pop(),L())},document.addEventListener("keydown",i=>{(i.ctrlKey||i.metaKey)&&i.key.toLowerCase()==="z"&&(i.preventDefault(),(i.shiftKey?document.querySelector("#redo-design"):document.querySelector("#undo-design")).click())});let c=null;v.addEventListener("pointerdown",i=>{s.image&&(c={x:i.clientX,y:i.clientY,ox:s.offsetX,oy:s.offsetY},v.setPointerCapture(i.pointerId))}),v.addEventListener("pointermove",i=>{if(!c||!s.image)return;const l=q({photoWidth:s.width,photoHeight:s.height,matWidth:s.matWidth,mat:s.mat,frameWidth:s.frameWidth}),m=Math.min(v.clientWidth*.68/l.outsideWidth,v.clientHeight*.72/l.outsideHeight),g=s.image.naturalWidth/Math.max(1,s.width*m),p=s.image.naturalHeight/Math.max(1,s.height*m);s.offsetX=c.ox-(i.clientX-c.x)*g,s.offsetY=c.oy-(i.clientY-c.y)*p,L()});const d=()=>{c&&(b.push({...B(),offsetX:c.ox,offsetY:c.oy}),b.length>25&&b.shift(),D=[],c=null,L())};v.addEventListener("pointerup",d),v.addEventListener("pointercancel",d),v.addEventListener("keydown",i=>{if(!s.image)return;const l={ArrowLeft:[12,0],ArrowRight:[-12,0],ArrowUp:[0,12],ArrowDown:[0,-12]};if(!l[i.key])return;i.preventDefault();const[m,g]=l[i.key];x({offsetX:s.offsetX+m,offsetY:s.offsetY+g})}),L();const h=new URLSearchParams(location.search).get("load");if(h&&ge().then(i=>{const l=i.find(m=>m.id===h);if(!l){e.textContent="The saved design could not be found.";return}if(Object.assign(s,l.settings||{}),l.photo){s.photoBlob=l.photo;const m=new Image,g=URL.createObjectURL(l.photo);m.onload=()=>{s.image=m,URL.revokeObjectURL(g),L()},m.onerror=()=>{URL.revokeObjectURL(g),e.textContent="The saved photo could not be loaded."},m.src=g}document.querySelector("#design-name").value=l.name||"My frame design",document.querySelector("#photo-width").value=s.width,document.querySelector("#photo-height").value=s.height,document.querySelector("#frame-choice").value=s.frame,document.querySelector("#mat-choice").value=s.mat,document.querySelector("#mat-width").value=s.matWidth,document.querySelector("#mat-color").value=s.matColor,document.querySelector("#wall-choice").value=s.wall,L()}).catch(()=>{e.textContent="Could not load this saved design."}),document.querySelector("#save-design").onclick=async()=>{try{const i=document.querySelector("#design-name").value.trim()||"My frame design",l={id:crypto.randomUUID(),name:i,updated:Date.now(),settings:{...s,image:null,photoBlob:null},preview:v.toDataURL("image/png"),photo:s.photoBlob||null};await U(l),e.textContent="Design saved on this device."}catch{e.textContent="Could not save this design. Please check browser storage settings."}},document.querySelector("#download-design").onclick=()=>{try{const i=document.createElement("canvas");Object.defineProperty(i,"clientWidth",{value:1600}),Object.defineProperty(i,"clientHeight",{value:1200}),V(i,s);const l=document.createElement("a");l.download="franklin-frame-design.png",l.href=i.toDataURL("image/png"),l.click()}catch{e.textContent="The design image could not be downloaded."}},document.querySelector("#share-design").onclick=async()=>{const i=new URLSearchParams({size:`${s.width}x${s.height}`,frame:s.frame,mat:s.mat,matwidth:String(s.matWidth),matcolor:s.matColor,wall:s.wall}),l=`${location.origin}${location.pathname}?${i}`;try{await navigator.clipboard.writeText(l),e.textContent="Share link copied. The recipient will see a sample image, not your private photo."}catch{e.textContent=l}},document.querySelector("#print-sheet").onclick=()=>{try{const i=q({photoWidth:s.width,photoHeight:s.height,matWidth:s.matWidth,mat:s.mat,frameWidth:s.frameWidth}),l=document.createElement("canvas");Object.defineProperty(l,"clientWidth",{value:1600}),Object.defineProperty(l,"clientHeight",{value:1200}),V(l,s);const m=window.open("","_blank");if(!m){e.textContent="Allow the print window in your browser to print this design sheet.";return}m.document.write(`
        <title>Franklin design sheet</title>
        <style>
          body{font:16px Arial;padding:35px;color:#222}
          h1{font:36px Georgia;color:#7A1F2B}
          img{width:520px;max-width:100%}
          p{line-height:1.7}
        </style>
        <h1>Franklin Custom Frames</h1>
        <img src="${l.toDataURL("image/png")}">
        <h2>Bring this sheet to the shop</h2>
        <p>
          Picture: ${s.width} Ã— ${s.height} in<br>
          Glass: ${S(i.glassWidth)} Ã— ${S(i.glassHeight)}<br>
          Outside: ${S(i.outsideWidth)} Ã— ${S(i.outsideHeight)}<br>
          Frame wood: ${S(i.woodLength)}
        </p>
        <p>2232 Bardstown Road, Louisville, KY 40205 Â· (502) 454-0123</p>
        <p>Tuesdayâ€“Thursday 10:00 amâ€“5:30 pm Â· Friday 10:00 amâ€“3:00 pm Â· Saturday 10:00 amâ€“2:00 pm</p>
        <script>window.onload=()=>window.print()<\/script>
      `),m.document.close()}catch{e.textContent="The design sheet could not be prepared for printing."}},new URLSearchParams(location.search).has("size"))try{const i=Le(location.search);Object.assign(s,i);const l=E.find(m=>m.id===s.frame)||E[0];s.frameWidth=l.width,s.frameEdge=l.edge,s.frameColor=l.color,t.value=s.frame,document.querySelector("#photo-width").value=s.width,document.querySelector("#photo-height").value=s.height,document.querySelector("#mat-choice").value=s.mat,document.querySelector("#mat-width").value=s.matWidth,document.querySelector("#mat-color").value=s.matColor,document.querySelector("#wall-choice").value=s.wall,L()}catch{e.textContent="This shared design link is invalid."}}if(Z==="designs"){const t=document.querySelector("#saved-designs");let e=null,a;async function r(){const n=await ge();if(!n.length){t.innerHTML=`
        <div class="empty-state">
          <div class="empty-frame"></div>
          <h3>Your collection starts here.</h3>
          <p>Save a frame design to find it here whenever you return.</p>
          <a class="button button-dark" href="designer.html">Create your first design</a>
        </div>`;return}t.innerHTML=n.map(o=>`
      <article class="saved-card">
        <img
          src="${String(o.preview||"").startsWith("data:image/png;base64,")?o.preview:""}"
          alt="Preview of ${k(o.name)}"
        >
        <div>
          <h3>${k(o.name)}</h3>
          <p>${new Date(o.updated).toLocaleDateString()}</p>
          <div class="saved-actions">
            <button data-open="${k(o.id)}">Open</button>
            <button data-rename="${k(o.id)}">Rename</button>
            <button data-copy="${k(o.id)}">Copy</button>
            <button data-delete="${k(o.id)}">Delete</button>
            <label><input type="checkbox" data-compare="${k(o.id)}"> Compare</label>
          </div>
        </div>
      </article>
    `).join("")+`
      <div id="compare-output" class="compare-output" aria-live="polite"></div>`,t.querySelectorAll("[data-open]").forEach(o=>{o.onclick=()=>{location.href=`designer.html?load=${encodeURIComponent(o.dataset.open)}`}}),t.querySelectorAll("[data-rename]").forEach(o=>{o.onclick=()=>{const d=o.closest(".saved-card").querySelector("h3"),h=document.createElement("input");h.type="text",h.maxLength=80,h.value=d.textContent,h.setAttribute("aria-label","New design name"),d.replaceWith(h),o.textContent="Save name",o.onclick=async()=>{try{const u=n.find(i=>i.id===o.dataset.rename);if(!u)return;u.name=h.value.trim().slice(0,80)||u.name,u.updated=Date.now(),await U(u),await r()}catch{o.textContent="Could not save"}}}}),t.querySelectorAll("[data-copy]").forEach(o=>{o.onclick=async()=>{try{const c=n.find(d=>d.id===o.dataset.copy);if(!c)return;await U({...c,id:crypto.randomUUID(),name:(c.name+" â€” Copy").slice(0,80),updated:Date.now()}),await r()}catch{o.textContent="Copy failed"}}}),t.querySelectorAll("[data-delete]").forEach(o=>{o.onclick=async()=>{try{const c=n.find(h=>h.id===o.dataset.delete);if(!c)return;e=c,await Me(c.id),await r();const d=document.createElement("div");d.className="undo-toast",d.innerHTML="Design deleted. <button>Undo</button>",t.append(d),d.querySelector("button").onclick=async()=>{clearTimeout(a),e&&(await U(e),e=null),d.remove(),await r()},a=setTimeout(()=>d.remove(),6e3)}catch{o.textContent="Delete failed"}}}),t.querySelectorAll("[data-compare]").forEach(o=>{o.onchange=()=>{const c=[...t.querySelectorAll("[data-compare]:checked")];if(c.length>2){o.checked=!1;return}const d=c.map(u=>n.find(i=>i.id===u.dataset.compare)).filter(Boolean),h=t.querySelector("#compare-output");h.innerHTML=d.length?d.map(u=>`
              <figure>
                <img
                  src="${String(u.preview||"").startsWith("data:image/png;base64,")?u.preview:""}"
                  alt="${k(u.name)}"
                >
                <figcaption>${k(u.name)}</figcaption>
              </figure>
            `).join("")+(d.length===2?"<p>Side-by-side design comparison</p>":"<p>Select one more design to compare.</p>"):""}})}r().catch(()=>{t.textContent="Your browser could not open its local design library."})}function k(t){return String(t).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e])}var ue;(ue=document.querySelector("#contact-form"))==null||ue.addEventListener("submit",t=>{t.preventDefault();const e=document.querySelector("#contact-phone").value.replace(/\D/g,""),a=document.querySelector("#contact-result");if(e.length!==10){a.textContent="Please enter a valid 10-digit US phone number.";return}a.textContent="Your message is ready. This concept form does not send or store contact information."});const J=()=>{const t=document.querySelector(".map-panel small");t&&(t.textContent=navigator.onLine?"Map provided by Google Maps. Use the address above for directions.":"Map is unavailable offline. Use 2232 Bardstown Road, Louisville, KY 40205 for directions.")};window.addEventListener("online",J);window.addEventListener("offline",J);J();"serviceWorker"in navigator&&location.protocol!=="file:"&&window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").then(t=>{t.waiting&&de(),t.addEventListener("updatefound",()=>{const e=t.installing;e==null||e.addEventListener("statechange",()=>{e.state==="installed"&&navigator.serviceWorker.controller&&de()})})}).catch(()=>{})});function de(){if(document.querySelector(".update-bar"))return;const t=document.createElement("div");t.className="update-bar",t.innerHTML="New version ready â€“ <button>Refresh</button>",t.querySelector("button").onclick=()=>location.reload(),document.body.append(t)}
