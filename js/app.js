(function(){
"use strict";
var LF=window.L, S=window.SITE, T=window.I18N;
var lang=(location.search.match(/[?&]lang=(en|ar)/)||[])[1]||localStorage.getItem("lang")||"en"; if(!T[lang]) lang="en";
var $=function(s,r){return (r||document).querySelector(s)}, $$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function L(o){return o[lang]}
function t(){return T[lang]}
var state={filter:"all",q:"",skill:"sw"};
var map=null, anim=null, lbList=[], lbIdx=0;
function img(n,thumb){return "img/"+n+(thumb?"-t":"")+".webp"}

/* ---------- shell ---------- */
function applyLang(){
  document.documentElement.lang=lang; document.documentElement.dir=lang==="ar"?"rtl":"ltr";
  $("#skip").textContent=t().skipLink;
  $("#menu").innerHTML=["map","about","skills","projects","experience","certs","services","contact"].map(function(k){return '<a href="#/'+k+'" data-k="'+k+'">'+t().nav[k]+'</a>'}).join("");
  var lb=$("#langBtn"); lb.textContent=t().lang; lb.setAttribute("aria-label",t().langLabel);
  $("#foot").textContent=t().footer; $("#toTop").textContent=t().top+" ↑";
  $("#lbClose").setAttribute("aria-label",t().lb.close);
  $("#lbPrev").setAttribute("aria-label",t().lb.prev); $("#lbNext").setAttribute("aria-label",t().lb.next);
  document.title=lang==="ar"?"أحمد حسام | محلل نظم معلومات جغرافية":"Ahmed Hossam | GIS Analyst & Spatial Data Specialist";
}

/* ---------- home ---------- */
function projectCard(p){
  var cat=S.categories.filter(function(c){return c.id===p.cat})[0];
  var cover=p.cover?'<img loading="lazy" src="'+img(p.cover,1)+'" alt="'+esc(L(p.title))+'">':'<div class="ph"><span>'+esc(L(cat))+'</span><small>'+t().detail.placeholder+'</small></div>';
  return '<article class="card pcard"><a class="pimg" href="#/project/'+p.slug+'" tabindex="-1" aria-hidden="true">'+cover+'<span class="pn">'+String(p.n).padStart(2,"0")+'</span></a>'+
   '<div class="pbody"><span class="chip">'+esc(L(cat))+'</span><h3><a href="#/project/'+p.slug+'">'+esc(L(p.title))+'</a></h3>'+
   '<p class="meta">'+esc(L(p.location))+' · '+esc(L(p.date))+'</p><p>'+esc(L(p.overview))+'</p>'+
   '<div class="tags">'+p.tools.map(function(x){return '<span>'+esc(x)+'</span>'}).join("")+'</div>'+
   '<a class="btn sm" href="#/project/'+p.slug+'">'+t().projects.view+' <i class="arr">→</i></a></div></article>';
}
function filtered(){
  var q=state.q.trim().toLowerCase();
  return S.projects.filter(function(p){
    if(state.filter!=="all"&&p.cat!==state.filter) return false;
    if(!q) return true;
    var hay=[p.title.en,p.title.ar,p.location.en,p.location.ar,p.tools.join(" "),p.overview.en,p.overview.ar].join(" ").toLowerCase();
    return hay.indexOf(q)>-1;
  });
}
function renderGrid(){
  var list=filtered();
  $("#grid").innerHTML=list.length?list.map(projectCard).join(""):'<p class="none">'+t().projects.none+'</p>'; if(current==="home"&&window.__fx)reobserve();
  $("#pcount").textContent=list.length+" "+t().projects.count;
}
function skillsBody(){
  var sk=S.skills.filter(function(s){return s.id===state.skill})[0];
  $("#skillBody").innerHTML='<h3>'+esc(L(sk.title))+'</h3><ul class="pills">'+L(sk.items).map(function(i,n){return '<li style="--i:'+n+'">'+esc(i)+'</li>'}).join("")+'</ul>';
  $$("#skillTabs button").forEach(function(b){var on=b.dataset.id===state.skill;b.classList.toggle("on",on);b.setAttribute("aria-selected",on)});
}
function renderHome(){
  var H=t().hero, A=t().about, C=t().contact;
  var h='';
  h+='<section class="hero" id="top"><canvas id="geo" aria-hidden="true"></canvas><div class="hero-in"><div class="hero-txt">'+
   '<p class="eyebrow">'+esc(H.hello)+'</p><h1>'+esc(H.role)+'</h1><p class="tag">'+esc(H.tag)+'</p><p class="lead">'+esc(H.intro)+'</p>'+
   '<div class="cta"><a class="btn" href="#/projects">'+H.b1+'</a><a class="btn ghost" href="'+S.cv+'" download>'+H.b2+' <i>↓</i></a><a class="btn ghost" href="#/contact">'+H.b3+'</a></div></div>'+
   '<div class="hero-photo"><div class="ring"><span class="orb"></span><img src="img/profile.webp" alt="Ahmed Hossam" width="450" height="450"></div></div></div>'+
   '<div class="stats">'+H.stats.map(function(s){return '<div class="stat"><b>'+esc(s[0])+'</b><span>'+esc(s[1])+'</span></div>'}).join("")+'</div></section>';
  h+='<section class="sec alt" id="map"><div class="wrap"><header class="sh"><h2>'+t().map.h+'</h2><p>'+t().map.sub+'</p></header><div class="card mapbox"><div id="lmap" role="region" aria-label="'+t().map.h+'"></div></div></div></section>';
  h+='<section class="sec" id="about"><div class="wrap"><header class="sh"><h2>'+A.h+'</h2><p>'+A.sub+'</p></header><div class="about"><div>'+A.p.map(function(x){return '<p>'+esc(x)+'</p>'}).join("")+'</div>'+
   '<aside class="card facts"><dl><dt>'+A.edu+'</dt><dd>'+esc(A.eduV)+'</dd><dt>'+A.loc+'</dt><dd>'+esc(A.locV)+'</dd><dt>'+A.langs+'</dt><dd>'+esc(A.langsV)+'</dd></dl></aside></div></div></section>';
  h+='<section class="sec alt" id="skills"><div class="wrap"><header class="sh"><h2>'+t().skills.h+'</h2><p>'+t().skills.sub+'</p></header>'+
   '<div class="skills"><div class="tabs" id="skillTabs" role="tablist">'+S.skills.map(function(s){return '<button role="tab" data-id="'+s.id+'"><i>'+s.icon+'</i>'+esc(L(s.title))+'<em>'+L(s.items).length+'</em></button>'}).join("")+'</div><div class="card sbody" id="skillBody" role="tabpanel"></div></div></div></section>';
  h+='<section class="sec" id="projects"><div class="wrap"><header class="sh"><h2>'+t().projects.h+'</h2><p>'+t().projects.sub+'</p></header>'+
   '<div class="filters"><div class="chips" id="chips"><button data-f="all">'+t().projects.all+'</button>'+S.categories.map(function(c){return '<button data-f="'+c.id+'">'+esc(L(c))+'</button>'}).join("")+'</div>'+
   '<div class="search"><input id="q" type="search" placeholder="'+t().projects.search+'" aria-label="'+t().projects.search+'"><span id="pcount"></span></div></div><div class="grid" id="grid"></div></div></section>';
  h+='<section class="sec" id="extra"><div class="wrap"><header class="sh"><h2>'+t().extra.h+'</h2><p>'+t().extra.sub+'</p></header><div class="gal" id="xgal"></div></div></section>';
  h+='<section class="sec alt" id="experience"><div class="wrap"><header class="sh"><h2>'+t().exp.h+'</h2></header><ol class="timeline">'+
   S.experience.map(function(e){return '<li><div class="dot"></div><div class="card"><h3>'+esc(L(e.role))+'</h3>'+e.orgs.map(function(o){return '<p class="org">'+esc(L(o))+'</p>'}).join("")+'<ul>'+L(e.items).map(function(i){return '<li>'+esc(i)+'</li>'}).join("")+'</ul></div></li>'}).join("")+'</ol></div></section>';
  h+='<section class="sec" id="certs"><div class="wrap"><header class="sh"><h2>'+t().certs.h+'</h2></header><div class="certs">'+
   S.certs.map(function(c,i){return '<div class="card cert"><span class="cn">0'+(i+1)+'</span><h3>'+esc(L(c.t))+'</h3><p>'+esc(L(c.o))+'</p><p class="meta">'+esc(L(c.d))+'</p></div>'}).join("")+'</div></div></section>';
  h+='<section class="sec alt" id="services"><div class="wrap"><header class="sh"><h2>'+t().services.h+'</h2><p>'+t().services.sub+'</p></header><ul class="pills big">'+L(S.services).map(function(x){return '<li>'+esc(x)+'</li>'}).join("")+'</ul></div></section>';
  var soc='<a class="soc" href="mailto:'+S.email+'">✉ '+C.direct+': '+S.email+'</a><a class="soc" href="'+S.linkedin+'" target="_blank" rel="noopener noreferrer">in '+C.linkedin+'</a><a class="soc" href="tel:'+S.phone.replace(/\s/g,"")+'" dir="ltr">☎ '+S.phone+'</a>'+(S.youtube?'<a class="soc" href="'+S.youtube+'" target="_blank" rel="noopener noreferrer">▶ '+C.youtube+'</a>':'');
  h+='<section class="sec" id="contact"><div class="wrap contact"><div><h2>'+C.h+'</h2><p>'+C.p+'</p><div class="socs">'+soc+'</div></div>'+
   '<form class="card form" id="form" novalidate><input type="text" name="_honey" tabindex="-1" autocomplete="off" class="hp" aria-hidden="true">'+
   ['name:text','email:email','subject:text'].map(function(f){var a=f.split(":");return '<label>'+C[a[0]]+'<input name="'+a[0]+'" type="'+a[1]+'" required autocomplete="'+(a[0]==="name"?"name":a[0]==="email"?"email":"off")+'"><small class="err"></small></label>'}).join("")+
   '<label>'+C.message+'<textarea name="message" rows="5" required></textarea><small class="err"></small></label><button class="btn" type="submit" id="sendBtn">'+C.send+'</button><p class="status" id="status" role="status" aria-live="polite"></p></form></div></section>';
  $("#main").innerHTML=h;
  renderGrid(); skillsBody(); renderExtra();
  $$("#chips button").forEach(function(b){b.classList.toggle("on",b.dataset.f===state.filter);b.onclick=function(){state.filter=b.dataset.f;$$("#chips button").forEach(function(x){x.classList.toggle("on",x===b)});renderGrid()}});
  var q=$("#q"); q.value=state.q; q.oninput=function(){state.q=q.value;renderGrid()};
  $$("#skillTabs button").forEach(function(b){b.onclick=function(){state.skill=b.dataset.id;skillsBody()}});
  $("#form").addEventListener("submit",submitForm);
  initHero(); initMap(); initFx(); window.__fx=1;
}
function renderExtra(){
  $("#xgal").innerHTML=S.extraGallery.map(function(g,i){return '<button class="gi" data-i="'+i+'"><img loading="lazy" src="'+img(g.img,1)+'" alt="'+esc(L(g))+'"><span>'+esc(L(g))+'</span></button>'}).join("");
  $$("#xgal .gi").forEach(function(b){b.onclick=function(){openLb(S.extraGallery,+b.dataset.i)}});
}

/* ---------- effects ---------- */
var io=null;
function initFx(){
  if(io) io.disconnect();
  if(!("IntersectionObserver" in window)){return}
  io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");$$(".sh",e.target).forEach(function(x){x.classList.add("in")});io.unobserve(e.target)}})},{threshold:.08});
  $$(".sec .wrap, .stats").forEach(function(e){e.classList.add("rv");io.observe(e)});
  ["#grid > .pcard",".stat",".certs .cert",".timeline > li","#xgal .gi",".skills .tabs button",".about p",".socs .soc"].forEach(function(sel){
    $$(sel).forEach(function(e,i){e.style.setProperty("--i",i%6);e.classList.add("rv-i");io.observe(e)});
  });
}
function reobserve(){ $$("#grid > .pcard").forEach(function(e,i){e.style.setProperty("--i",i%6);e.classList.add("rv-i");requestAnimationFrame(function(){e.classList.add("in")})}) }
document.addEventListener("pointermove",function(e){var c=e.target.closest&&e.target.closest(".card");if(c){var r=c.getBoundingClientRect();c.style.setProperty("--mx",(e.clientX-r.left)+"px");c.style.setProperty("--my",(e.clientY-r.top)+"px")}},{passive:true});
var bar=document.createElement("div");bar.className="progress";document.body.appendChild(bar);
window.addEventListener("scroll",function(){var h=document.documentElement.scrollHeight-innerHeight;bar.style.transform="scaleX("+(h>0?scrollY/h:0)+")"},{passive:true});

document.addEventListener("pointerdown",function(e){var b=e.target.closest&&e.target.closest(".btn,.chips button,.tabs button");if(!b||matchMedia("(prefers-reduced-motion: reduce)").matches)return;var r=b.getBoundingClientRect(),d=Math.max(r.width,r.height)/3,s=document.createElement("span");s.className="ripple";s.style.cssText="width:"+d+"px;height:"+d+"px;left:"+(e.clientX-r.left-d/2)+"px;top:"+(e.clientY-r.top-d/2)+"px";if(getComputedStyle(b).position==="static")b.style.position="relative";b.style.overflow="hidden";b.appendChild(s);setTimeout(function(){s.remove()},650)});
var tt=document.createElement("button");tt.className="totop";tt.type="button";tt.setAttribute("aria-label","Back to top");tt.textContent="↑";document.body.appendChild(tt);tt.onclick=function(){window.scrollTo({top:0,behavior:"smooth"})};
window.addEventListener("scroll",function(){tt.classList.toggle("show",scrollY>700);
  var y=scrollY,hp=document.querySelector(".hero-photo");if(hp&&y<900&&!matchMedia("(prefers-reduced-motion: reduce)").matches)hp.style.marginTop=(-y*0.06)+"px";
  var cur=null;["map","about","skills","projects","experience","certs","services","contact"].forEach(function(k){var el=document.getElementById(k);if(el&&el.getBoundingClientRect().top<140)cur=k});
  $$("#menu a").forEach(function(a){a.classList.toggle("act",a.dataset.k===cur)})},{passive:true});

/* ---------- hero canvas ---------- */
function initHero(){
  var c=$("#geo"); if(!c) return; var x=c.getContext("2d"), w,h,t0=0;
  var reduce=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function size(){var r=c.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);w=r.width;h=r.height;c.width=w*d;c.height=h*d;x.setTransform(d,0,0,d,0,0)}
  size(); window.addEventListener("resize",size);
  function f(px,py,t){return Math.sin(px*0.006+t*0.25)+Math.cos(py*0.008-t*0.2)+Math.sin((px+py)*0.004+t*0.15)}
  function draw(ts){
    var t=(ts||0)/1000; x.clearRect(0,0,w,h);
    x.lineWidth=1; x.strokeStyle="rgba(56,189,248,.10)";
    var g=60, off=reduce?0:(t*6)%g;
    for(var i=-g;i<w+g;i+=g){x.beginPath();x.moveTo(i+off,0);x.lineTo(i+off,h);x.stroke()}
    for(var j=-g;j<h+g;j+=g){x.beginPath();x.moveTo(0,j+off);x.lineTo(w,j+off);x.stroke()}
    // contour lines via marching squares (coarse)
    var s=18,cols=Math.ceil(w/s)+1,rows=Math.ceil(h/s)+1,v=[];
    for(var r=0;r<rows;r++){v[r]=[];for(var q=0;q<cols;q++)v[r][q]=f(q*s,r*s,t)}
    x.strokeStyle="rgba(34,211,238,.16)";
    [-1.2,-0.4,0.4,1.2].forEach(function(L0){
      x.beginPath();
      for(var r=0;r<rows-1;r++)for(var q=0;q<cols-1;q++){
        var a=v[r][q],b=v[r][q+1],c2=v[r+1][q+1],d=v[r+1][q],pts=[];
        function lerp(p1,p2,x1,y1,x2,y2){var k=(L0-p1)/(p2-p1);return [x1+(x2-x1)*k,y1+(y2-y1)*k]}
        var X=q*s,Y=r*s;
        if((a<L0)!==(b<L0))pts.push(lerp(a,b,X,Y,X+s,Y));
        if((b<L0)!==(c2<L0))pts.push(lerp(b,c2,X+s,Y,X+s,Y+s));
        if((d<L0)!==(c2<L0))pts.push(lerp(d,c2,X,Y+s,X+s,Y+s));
        if((a<L0)!==(d<L0))pts.push(lerp(a,d,X,Y,X,Y+s));
        if(pts.length>=2){x.moveTo(pts[0][0],pts[0][1]);x.lineTo(pts[1][0],pts[1][1])}
      }
      x.stroke();
    });
    if(!reduce) anim=requestAnimationFrame(draw);
  }
  cancelAnimationFrame(anim); draw(0);
}

/* ---------- map ---------- */
function initMap(){
  var el=$("#lmap"); if(!el||!LF) return;
  if(map){map.remove();map=null}
  map=LF.map(el,{scrollWheelZoom:false}).setView([28,20],2);
  LF.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png",{attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',maxZoom:18,className:"dark-tiles"}).addTo(map);
  var b=[];
  S.projects.forEach(function(p){
    if(!p.geo) return;
    var pts=p.geo.multi?p.geo.multi.map(function(m){return [m[0],m[1],m[2]]}):[[p.geo.lat,p.geo.lng,null]];
    pts.forEach(function(pt){
      var ic=LF.divIcon({className:"mk"+(p.geo.approx?" approx":""),html:"<span>"+p.n+"</span>",iconSize:[28,28],iconAnchor:[14,14]});
      var m=LF.marker([pt[0],pt[1]],{icon:ic,title:L(p.title)}).addTo(map);
      m.bindPopup('<strong>'+esc(L(p.title))+'</strong><br>'+esc(L(p.geo))+(p.geo.approx?'<br><em>'+t().map.regional+'</em>':'')+'<br><a href="#/project/'+p.slug+'">'+t().map.open+' →</a>');
      b.push([pt[0],pt[1]]);
    });
  });
  map.on("focus",function(){map.scrollWheelZoom.enable()}); map.on("blur",function(){map.scrollWheelZoom.disable()});
  setTimeout(function(){map.invalidateSize()},200);
}

/* ---------- project detail ---------- */
function list(items){return '<ul class="chk">'+items.map(function(i){return '<li>'+esc(i)+'</li>'}).join("")+'</ul>'}
function renderProject(slug){
  var i=S.projects.findIndex(function(p){return p.slug===slug}), p=S.projects[i], D=t().detail;
  if(!p){$("#main").innerHTML='<section class="sec"><div class="wrap" style="padding-top:120px"><p>'+D.notfound+'</p><a class="btn" href="#/projects">'+D.back+'</a></div></section>';return}
  var cat=S.categories.filter(function(c){return c.id===p.cat})[0];
  var h='<section class="detail"><div class="wrap"><a class="back" href="#/projects">← '+D.back+'</a><span class="chip">'+esc(L(cat))+'</span><h1>'+esc(L(p.title))+'</h1>'+
   '<dl class="facts4"><div><dt>'+D.loc+'</dt><dd>'+esc(L(p.location))+'</dd></div><div><dt>'+D.date+'</dt><dd>'+esc(L(p.date))+'</dd></div><div><dt>'+D.tools+'</dt><dd>'+p.tools.map(esc).join(", ")+'</dd></div>'+(p.institution?'<div><dt>'+D.inst+'</dt><dd>'+esc(L(p.institution))+'</dd></div>':'')+'</dl>';
  if(p.compare) h+='<div class="block"><h2>'+D.compare+'</h2><div class="ba" id="ba"><img src="img/'+p.compare.after+'.webp" alt="2025"><div class="ba-b"><img src="img/'+p.compare.before+'.webp" alt="2011"></div><span class="lab l1">'+D.before+'</span><span class="lab l2">'+D.after+'</span><div class="ba-h" id="baH"></div><input type="range" min="0" max="100" value="50" id="baR" aria-label="'+D.compare+'"></div></div>';
  else if(p.gallery.length) h+='<div class="block"><button class="hero-img" id="mainImg"><img src="img/'+p.gallery[0].img+'.webp" alt="'+esc(L(p.gallery[0]))+'"></button></div>';
  h+='<div class="block"><h2>'+D.overview+'</h2><p class="lead2">'+esc(L(p.overview))+'</p></div>'+
   '<div class="cols"><div class="block"><h2>'+D.method+'</h2>'+list(L(p.method))+'</div><div><div class="block"><h2>'+D.analyses+'</h2>'+list(L(p.analyses))+'</div><div class="block"><h2>'+D.outputs+'</h2>'+list(L(p.outputs))+'</div></div></div>';
  if(p.video) h+='<div class="block"><h2>'+D.video+'</h2><video controls preload="none" playsinline poster="img/'+p.video.poster+'.jpg" src="'+p.video.src+'"></video><p class="meta">'+esc(L(p.video))+'</p></div>';
  if(p.gallery.length) h+='<div class="block"><h2>'+D.gallery+'</h2><div class="gal" id="pgal">'+p.gallery.map(function(g,k){return '<button class="gi" data-i="'+k+'"><img loading="lazy" src="'+img(g.img,1)+'" alt="'+esc(L(g))+'"><span>'+esc(L(g))+'</span></button>'}).join("")+'</div></div>';
  else h+='<div class="block"><div class="ph wide"><span>'+esc(L(cat))+'</span><small>'+D.placeholder+'</small></div></div>';
  var pv=S.projects[(i+S.projects.length-1)%S.projects.length], nx=S.projects[(i+1)%S.projects.length];
  h+='<nav class="pn2"><a href="#/project/'+pv.slug+'">← '+D.prev+': '+esc(L(pv.title))+'</a><a href="#/project/'+nx.slug+'">'+D.next+': '+esc(L(nx.title))+' →</a></nav></div></section>';
  $("#main").innerHTML=h; window.scrollTo(0,0);
  $$("#pgal .gi").forEach(function(b){b.onclick=function(){openLb(p.gallery,+b.dataset.i)}});
  var mi=$("#mainImg"); if(mi) mi.onclick=function(){openLb(p.gallery,0)};
  var r=$("#baR"); if(r){var upd=function(){var v=r.value;$(".ba-b").style.width=v+"%";$("#baH").style.left=v+"%"; $(".ba-b img").style.width=$("#ba").offsetWidth+"px"};r.oninput=upd;window.addEventListener("resize",upd);setTimeout(upd,50);$("#ba img").addEventListener("load",upd);$(".ba-b img").addEventListener("load",upd)}
}

/* ---------- lightbox ---------- */
function openLb(l,i){lbList=l;lbIdx=i;showLb();$("#lb").hidden=false;document.body.classList.add("noscroll");$("#lbClose").focus()}
function showLb(){var g=lbList[lbIdx];$("#lbImg").src=img(g.img);$("#lbImg").alt=L(g);$("#lbCap").textContent=L(g)+" ("+(lbIdx+1)+"/"+lbList.length+")";$("#lbPrev").style.visibility=$("#lbNext").style.visibility=lbList.length>1?"visible":"hidden"}
function closeLb(){$("#lb").hidden=true;document.body.classList.remove("noscroll")}
function step(d){lbIdx=(lbIdx+d+lbList.length)%lbList.length;showLb()}
$("#lbClose").onclick=closeLb;$("#lbPrev").onclick=function(){step(-1)};$("#lbNext").onclick=function(){step(1)};
$("#lb").addEventListener("click",function(e){if(e.target.id==="lb")closeLb()});
document.addEventListener("keydown",function(e){if($("#lb").hidden)return;if(e.key==="Escape")closeLb();var rtl=lang==="ar";if(e.key==="ArrowRight")step(rtl?-1:1);if(e.key==="ArrowLeft")step(rtl?1:-1)});

/* ---------- form ---------- */
function submitForm(e){
  e.preventDefault();
  var f=e.target, C=t().contact, ok=true, d={};
  $$("input,textarea",f).forEach(function(el){
    if(el.name==="_honey"){d._honey=el.value;return}
    var v=el.value.trim(), err=el.parentNode.querySelector(".err"), m="";
    if(!v) m=C.req; else if(el.name==="email"&&!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) m=C.badEmail; else if(el.name==="message"&&v.length<10) m=C.short;
    err.textContent=m; el.classList.toggle("bad",!!m); el.setAttribute("aria-invalid",!!m); if(m)ok=false; d[el.name]=v;
  });
  var st=$("#status"); st.className="status"; st.textContent="";
  if(!ok){var fe=$(".bad",f); if(fe)fe.focus(); return}
  if(d._honey){st.className="status good";st.textContent=C.ok;return}
  var btn=$("#sendBtn"); btn.disabled=true; btn.textContent=C.sending;
  var C2=C;
  function fallback(msg){
    var body=d.message+"\n\n"+d.name+" <"+d.email+">";
    var href="mailto:"+S.email+"?subject="+encodeURIComponent("Portfolio contact: "+d.subject)+"&body="+encodeURIComponent(body);
    st.className="status bad"; st.textContent=msg+" ";
    var a=document.createElement("a"); a.href=href; a.className="btn"; a.style.marginTop="10px"; a.textContent=C2.mailto; st.appendChild(document.createElement("br")); st.appendChild(a);
    btn.disabled=false; btn.textContent=C2.send;
  }
  if(!S.web3formsKey){fallback(C.fail);return}
  fetch(S.formEndpoint,{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify({access_key:S.web3formsKey,name:d.name,email:d.email,subject:"Portfolio contact: "+d.subject,message:d.message,botcheck:""})})
   .then(function(r){return r.json().then(function(j){if(!r.ok||j.success!==true)throw new Error(j.message||"fail");return j})})
   .then(function(){st.className="status good";st.textContent=C.ok;f.reset();btn.disabled=false;btn.textContent=C.send})
   .catch(function(){fallback(C.fail)});
}

/* ---------- router ---------- */
var sections=["map","about","skills","projects","experience","certs","services","contact","extra"];
var current=null;
function route(){
  var h=location.hash.replace(/^#\/?/,""); var m=h.match(/^project\/(.+)$/);
  if(m){current="project";renderProject(decodeURIComponent(m[1]));return}
  var needHome=current!=="home"; 
  if(needHome){current="home";renderHome()}
  var tgt=sections.indexOf(h)>-1?document.getElementById(h):null;
  if(tgt) setTimeout(function(){tgt.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"})},needHome?50:0);
  else if(needHome) window.scrollTo(0,0);
  else if(h==="") window.scrollTo({top:0,behavior:"smooth"});
  $("#menu").classList.remove("open"); $("#burger").setAttribute("aria-expanded","false");
}
window.addEventListener("hashchange",route);
$("#langBtn").onclick=function(){lang=lang==="en"?"ar":"en";localStorage.setItem("lang",lang);applyLang();var c=current;current=null;route()};
$("#burger").onclick=function(){var o=$("#menu").classList.toggle("open");this.setAttribute("aria-expanded",o)};
window.addEventListener("scroll",function(){$("#nav").classList.toggle("solid",scrollY>20)},{passive:true});
document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest('a[href="#top"]');if(a){e.preventDefault();location.hash="#/";window.scrollTo({top:0,behavior:"smooth"})}});
applyLang(); route();
})();
