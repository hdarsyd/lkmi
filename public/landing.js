/* Landing page LKMI: navbar, slideshow, animasi scroll, popup login, zoom foto. */
(function(){
  var gate=document.getElementById("gate");if(!gate)return;
  var doc=document.documentElement,nav=document.getElementById("lpNav"),bar=document.getElementById("lpBar"),
      modal=document.getElementById("lpModal"),zoom=document.getElementById("lpZoom"),fPw=document.getElementById("fPw"),
      ringan=window.matchMedia("(pointer:coarse)").matches,
      still=window.matchMedia("(prefers-reduced-motion: reduce)").matches,lastFocus=null,timers={};
  function all(q){return [].slice.call(gate.querySelectorAll(q))}

  // selama layar digulir, pekerjaan hiasan dijeda
  var tg;window.addEventListener("scroll",function(){if(!window.lpGulir){window.lpGulir=true;doc.classList.add("lp-gulir")}clearTimeout(tg);tg=setTimeout(function(){window.lpGulir=false;doc.classList.remove("lp-gulir")},200)},{passive:true});

  // muncul bertahap saat digulir
  if("IntersectionObserver" in window){
    doc.classList.add("lp-js");
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("lp-in");io.unobserve(e.target);count(e.target)}})},{threshold:.12});
    all(".lp .lprv").forEach(function(el){var i=[].indexOf.call(el.parentNode.children,el);el.style.setProperty("--d",(i%4)*.09+"s");io.observe(el)});
  }
  function count(el){
    if(still)return;
    [].forEach.call(el.querySelectorAll("[data-count]"),function(n){var to=+n.dataset.count,from=to>1000?to-60:0,t0=0;
      requestAnimationFrame(function step(t){t0=t0||t;var p=Math.min(1,(t-t0)/1200);n.textContent=Math.round(from+(to-from)*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(step)})})}

  // navbar & progres
  function onScroll(){if(gate.hidden)return;var y=window.scrollY,h=doc.scrollHeight-innerHeight;nav.classList.toggle("solid",y>30);bar.style.transform="scaleX("+(h>0?y/h:0)+")"}
  window.addEventListener("scroll",onScroll,{passive:true});onScroll();

  // foto dari folder Drive: BESAR untuk latar & kotak besar, KECIL untuk kotak kecil
  var BESAR="img/foto-a.webp img/foto-b.webp img/foto-c.webp img/foto-d.webp 18jh12DS-OofbrB3jqyCOPO3u0kLaJc2b img/foto-f.webp img/foto-g.webp img/foto-h.webp 1WSh1W3WV8IkA-tBu27qvcdB1BnhKNouI 1lmlahUh9GdxEGyZMHyVVeP3cF0HrMsSv 1fyUV5akuBmnddEm67EMLJBLRdFrj75VT 1klLSECDfLZixOqvfF0rqzIr1TwKKVBNx 1Wsunel1UHscpHA67ZF3L1Ch-SqBY_2bR 1YAE2ljK018MIVGXxKssAEI6QIbxa6kur 1SxaMA-93XFANitkwuVLSaZudkaxlCE2e 1XhIUAk59DLMYjceUk3uatC_MGT_4QiHV".split(" "),
      KECIL="1iJ45SSap4nE54I2PvIs9vqcjot6m2uTZ 1ZaVdZBSNGSrk7cKkuKZG-E-tb26xgTIP 1U8zQxMPe0I2GPW4AcOjOYdUyt1OFHvCs 1E2-l5G8Siwf7OFXDIco2Ko_a2WAqm1IU 1yXWKF2Imj1PCYBvqIhZ_kdpgnzz5BIeh 16U5pRZU_izojs49ynOZ75hVHH2Ie96yM 1boAAR9FRP0Pz2wbM58SAbgFWO66WcBvj 1ZQNN1WAxx-C6ySKvyuQ7D2flLIg06d7z 1jXQU4FV0J1l0QLKD_dhNvIWlL1D1S4zB 1jm9USNS_ea7G-qmccS4U2ScMrGwZawsZ 1GGtLja-KjpXUe3a3SSKeNzpH5qjqQhAx 1Mlw8tmka6EKI-HvZQICckGGNY4flkKRr 1m5ObioAEF276pAPFg-FqRhY8D0tamfd6 1tb4eOf0KuP03oZrMkDBEuEp0cdaWHOU4 1vvO3Hco2bgeI0SBQrvWzsBMDDMzqUKHZ 1n1qWkEOegq0bsGiVXL-CWh7AkdgoLxu6 1YDVA1XNOhukqMHo02Ev_se4ZwfJ8RN7C 1s6oyhW_14xpK5hfhVDDl5fgvp3JDmatB 16ZGGMmRL-FkK-hErXm_Uu45EGvrGMAVP 1H85k8k8DE1JlrtoQBJx8yem2dycnYkoh 1NETRCBQYXuHznXC__Dtu1YCgYdvP_dQb 1UyspTctSC6aAZwS2pd6pWsGK1XTmYcu6 1bociPvXsEkk8BJagNox9FCO8HUEQHyP0 1AOcUqa5q0HP6JI64AN9T1EJgaYzk5PWm".split(" ");
  var GALERI="1s6oyhW_14xpK5hfhVDDl5fgvp3JDmatB 1UyspTctSC6aAZwS2pd6pWsGK1XTmYcu6 1bociPvXsEkk8BJagNox9FCO8HUEQHyP0 1AOcUqa5q0HP6JI64AN9T1EJgaYzk5PWm".split(" ");
  var AH="img/foto-a.webp img/foto-b.webp img/foto-c.webp img/foto-d.webp 18jh12DS-OofbrB3jqyCOPO3u0kLaJc2b img/foto-f.webp img/foto-g.webp img/foto-h.webp".split(" "); // A.jpg - H.jpg
  function drive(id,w){return id.indexOf("/")>=0?id:"/api/foto/"+id+"?w="+w}

  // latar: ganti hanya bila foto tajam (lebar >= 1000 dan mendatar); gagal dimuat = dilewati
  var LATAR="a d f b c h khitan tim cek posyandu warga kunjungan".split(" ").map(function(n){return"img/"+(n.length===1?"foto-":"")+n+".webp"})
        ;
  LATAR=LATAR.concat(BESAR.filter(function(i){return LATAR.indexOf(i)<0&&i!=="img/foto-g.webp"}));
  var
      POSISI={"img/foto-b.webp":"center 35%","img/foto-g.webp":"center 60%","img/foto-h.webp":"center 68%","img/kunjungan.webp":"center 62%"};
  var slides=all("#lpSlides>div"),cur=0,bg=0,busy=false;
  var miss=0;
  function ganti(){
    if(gate.hidden||document.hidden||busy||window.lpGulir||slides[0].parentNode.getBoundingClientRect().bottom<=0)return;
    var n=(cur+1)%slides.length,p=new Image(),id=LATAR[bg++%LATAR.length],u=drive(id,ringan?1200:1920);busy=true;
    function lewati(){busy=false;if(++miss<LATAR.length)ganti()}
    p.onload=function(){busy=false;miss=0;
      slides[n].style.backgroundImage="url('"+u+"')";slides[n].style.backgroundPosition=POSISI[u]||"center 40%";slides[cur].classList.remove("on");slides[n].classList.add("on");cur=n};
    p.onerror=lewati;p.src=u}
  setInterval(ganti,4000);
  var col=document.getElementById("lpCollage");
  if(!still&&window.matchMedia("(pointer:fine)").matches){
    col.addEventListener("pointermove",function(e){var r=col.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;[].forEach.call(col.children,function(f,i){f.style.transform="translate("+x*(i+1)*9+"px,"+y*(i+1)*9+"px)"})});
    col.addEventListener("pointerleave",function(){[].forEach.call(col.children,function(f){f.style.transform=""})});
  }
  // galeri: foto baru memudar di atas foto lama
  var grid=gate.querySelector(".lp-grid"),nb=0,ns=0,giliran=0;
  // foto hanya diganti bila bagiannya sedang terlihat di layar
  function siap(im,f){if(im.decode)im.decode().then(f,f);else f()}
  function tampak(el){var r=el.getBoundingClientRect();return r.bottom>0&&r.top<innerHeight}
  function baru(box){
    var im=new Image(),besar=/\b(big|wide)\b/.test(box.className);
    im.alt="Dokumentasi kegiatan LKMI Surakarta";
    im.onload=function(){siap(im,function(){im.className="lp-new";box.appendChild(im);setTimeout(function(){while(box.firstElementChild!==im&&box.contains(im))box.removeChild(box.firstElementChild);im.className=""},1100)})};
    im.src=besar?drive(BESAR[nb++%BESAR.length],ringan?1200:1600):drive(KECIL[ns++%KECIL.length],800)}
  setInterval(function(){
    if(gate.hidden||document.hidden||window.lpGulir||!tampak(grid))return;
    if(ringan){baru(grid.children[giliran++%grid.children.length]);return}
    [].forEach.call(grid.children,function(box,i){setTimeout(function(){baru(box)},i*120)})},ringan?1300:2500);

  // foto "Siapa kami": dua bingkai berganti bergiliran
  var frames=all(".lp-collage .c1,.lp-collage .c2"),
      turn=0,pick=13;
  setInterval(function(){
    if(gate.hidden||document.hidden||window.lpGulir||!tampak(frames[0].parentNode))return;
    (ringan?[frames[turn++%frames.length]]:frames).forEach(function(box){var im=new Image();
    im.alt="Dokumentasi kegiatan LKMI Surakarta";
    im.onload=function(){siap(im,function(){im.className="lp-new";box.appendChild(im);setTimeout(function(){while(box.children.length>1)box.removeChild(box.firstElementChild);im.className=""},1900)})};
    while(GALERI.indexOf(KECIL[pick%KECIL.length])>=0)pick++; // foto ini khusus galeri
      im.src=drive(KECIL[pick++%KECIL.length],800)})},ringan?2500:4000);

  // efek: pembuka bergeser saat digulir, kartu miring mengikuti kursor, riak saat tombol ditekan
  if(!still&&!window.matchMedia("(pointer:coarse)").matches){
    var copy=gate.querySelector(".lp-copy"),orb=gate.querySelector(".lp-orbit");
    window.addEventListener("scroll",function(){
      if(gate.hidden)return;var y=Math.min(window.scrollY,innerHeight);
      copy.style.translate="0 "+y*.22+"px";copy.style.opacity=1-y/innerHeight*.9;orb.style.translate="0 "+y*.1+"px"},{passive:true});
    if(window.matchMedia("(pointer:fine)").matches)all(".lp-bidang article").forEach(function(c){
      c.addEventListener("pointermove",function(e){var r=c.getBoundingClientRect();
        c.style.setProperty("--ry",((e.clientX-r.left)/r.width-.5)*10+"deg");c.style.setProperty("--rx",(.5-(e.clientY-r.top)/r.height)*10+"deg")});
      c.addEventListener("pointerleave",function(){c.style.removeProperty("--rx");c.style.removeProperty("--ry")})});
    gate.addEventListener("pointerdown",function(e){
      var b=e.target.closest(".lp-btn");if(!b)return;var r=b.getBoundingClientRect(),o=document.createElement("span");
      o.className="lp-rip";o.style.left=e.clientX-r.left+"px";o.style.top=e.clientY-r.top+"px";b.appendChild(o);setTimeout(function(){o.remove()},650)});
  }

  // sorotan mengikuti kursor di kartu bidang
  all(".lp-bidang article").forEach(function(c){c.addEventListener("pointermove",function(e){var r=c.getBoundingClientRect();c.style.setProperty("--x",e.clientX-r.left+"px");c.style.setProperty("--y",e.clientY-r.top+"px")})});

  // layar sentuh: ketuk kartu bidang untuk memunculkan sorotan (pengganti kursor)
  if(window.matchMedia("(pointer:coarse)").matches)all(".lp-bidang article").forEach(function(c){var t;
    c.addEventListener("click",function(){clearTimeout(t);c.classList.add("lp-hit");t=setTimeout(function(){c.classList.remove("lp-hit")},1800)})});

  // skeleton selama foto belum termuat
  all(".lp-shot,.lp-collage figure,.lp-orbit button").forEach(function(box){
    var im=box.querySelector("img");if(im.complete&&im.naturalWidth)return;
    box.classList.add("lp-sk");var done=function(){box.classList.remove("lp-sk")};
    im.addEventListener("load",done);im.addEventListener("error",done)});
  var first=slides[0],fp=new Image();first.parentNode.classList.add("lp-sk");
  fp.onload=fp.onerror=function(){first.parentNode.classList.remove("lp-sk")};fp.src="/api/foto/1XhIUAk59DLMYjceUk3uatC_MGT_4QiHV?w="+(ringan?1200:1920);

  // logo 3D mengikuti kursor / sentuhan
  var orbit=gate.querySelector(".lp-orbit"),tri=orbit.querySelector(".lp-3d");
  if(!still){
    orbit.addEventListener("pointermove",function(e){var r=orbit.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;tri.style.transform="rotateY("+x*42+"deg) rotateX("+-y*42+"deg)"});
    orbit.addEventListener("pointerleave",function(){tri.style.transform=""});
  }
  // layar sentuh: logo berayun sendiri, bisa digeser ke samping dengan jari
  if(!still&&window.matchMedia("(pointer:coarse)").matches){var ta;tri.classList.add("sway");
    function lepas(){clearTimeout(ta);ta=setTimeout(function(){tri.style.transform="";tri.classList.add("sway")},900)}
    orbit.addEventListener("pointerdown",function(){clearTimeout(ta);tri.classList.remove("sway")});
    ["pointerup","pointercancel","pointerleave"].forEach(function(n){orbit.addEventListener(n,lepas)});
    // foto: membesar saat disentuh (pengganti sorotan kursor)
    all(".lp-shot").forEach(function(b){var t;b.addEventListener("pointerdown",function(){clearTimeout(t);b.classList.add("lp-tekan");t=setTimeout(function(){b.classList.remove("lp-tekan")},900)})});
  }
  // klik logo bidang: gulir ke kartunya lalu sorot
  orbit.addEventListener("click",function(e){var bt=e.target.closest("button");if(!bt)return;
    var c=all(".lp-bidang article")[+bt.dataset.b];c.scrollIntoView({behavior:still?"auto":"smooth",block:"center"});
    c.classList.add("lp-hit");setTimeout(function(){c.classList.remove("lp-hit")},2200)});

  // halaman pertama selalu pas selayar, juga saat ukuran tampilan diperbesar/diperkecil
  var hero=gate.querySelector(".lp-hero");
  var lebar=0,sentuh=window.matchMedia("(pointer:coarse)").matches;
  function fit(){if(sentuh&&innerWidth===lebar)return;lebar=innerWidth;var z=parseFloat(getComputedStyle(doc).zoom)||1;hero.style.minHeight=Math.ceil(innerHeight/z)+"px"}
  window.addEventListener("resize",fit);fit();

  // overlay (login & zoom foto)
  function open(el){clearTimeout(timers[el.id]);lastFocus=document.activeElement;el.hidden=false;void el.offsetWidth;el.classList.add("open");doc.classList.add("lm-open")}
  function close(el){if(el.hidden)return;el.classList.remove("open");doc.classList.remove("lm-open");timers[el.id]=setTimeout(function(){el.hidden=true},350);
    if(lastFocus&&lastFocus.focus)lastFocus.focus({preventScroll:true})}
  function openLogin(){open(modal);setTimeout(function(){var i=document.getElementById(fPw.hidden?"lu":"np1");if(i&&window.matchMedia("(pointer:fine)").matches)i.focus()},250)}

  gate.addEventListener("click",function(e){
    var t=e.target;
    var go=t.closest("[data-go]");if(go){e.preventDefault();document.getElementById(go.dataset.go).scrollIntoView({behavior:still?"auto":"smooth"});return}
    if(t.closest("[data-login]")){if(gate.dataset.in){location.hash="#/";return}return openLogin()}
    var sh=t.closest(".lp-shot");if(sh){var im=zoom.querySelector("img");im.src=sh.querySelector("img").src;im.alt=sh.dataset.cap;zoom.querySelector("figcaption").textContent=sh.dataset.cap;return open(zoom)}
    if(t===modal||t.closest("#lpX"))return close(modal);
    if(t.closest("#lpZoom"))return close(zoom);
  });
  document.addEventListener("keydown",function(e){
    if(gate.hidden)return;
    if(e.key==="Escape"){close(modal);close(zoom)}
    if(e.key==="Enter"&&!modal.hidden&&e.target.tagName==="INPUT"&&e.target.id==="lu"){document.getElementById("lp").focus()}
  });

  // wajib ganti password → popup terbuka sendiri; keluar dari gate → bersihkan overlay
  new MutationObserver(function(){
    if(gate.hidden){[modal,zoom].forEach(function(m){if(!m.hidden){m.classList.remove("open");m.hidden=true}});doc.classList.remove("lm-open");return}
    if(!fPw.hidden&&modal.hidden)openLogin();
    onScroll();
  }).observe(gate,{attributes:true,subtree:true,attributeFilter:["hidden"]});
  if(!gate.hidden&&!fPw.hidden)openLogin();
})();

/* kutipan: mulai dari Khairun nas saat pertama terlihat, ganti tiap 5 detik */
(function(){var box=document.getElementById('lpQuote');if(!box)return;var q=box.querySelectorAll('figure'),i=0,t=null;
function next(){q[i].classList.remove('on');i=(i+1)%q.length;q[i].classList.add('on')}
function run(v){if(v&&!t)t=setInterval(next,5000);else if(!v&&t){clearInterval(t);t=null}}
if(!('IntersectionObserver' in window)){run(true);return}
new IntersectionObserver(function(e){run(e[e.length-1].isIntersecting)},{threshold:.6}).observe(box)})();
