(function(){
var R=document.documentElement,still=matchMedia("(prefers-reduced-motion:reduce)").matches;
var st=document.createElement("style");st.textContent=
".row{gap:10px;margin-bottom:12px}.row>.card{margin:0!important;min-width:0}.row>.ctl{margin:0;gap:6px;flex:none}"+
"@media(max-width:560px){.row{flex-direction:column;align-items:stretch;margin-bottom:18px}.row>.ctl{justify-content:flex-end}}"+
".l3d{display:block;position:relative;transform-style:preserve-3d;cursor:grab;touch-action:pan-y;user-select:none}.l3d:active{cursor:grabbing}"+
".l3d img{-webkit-user-drag:none}"+
"@media(pointer:coarse){*,*::before,*::after{-webkit-backdrop-filter:none!important;backdrop-filter:none!important}}"+
"@media(pointer:coarse){.l3d.sway{animation:l3dSway 3.5s ease-in-out infinite alternate}}@keyframes l3dSway{from{transform:perspective(700px) rotateY(-28deg) rotateX(5deg)}to{transform:perspective(700px) rotateY(28deg) rotateX(-5deg)}}"+
".ld{position:relative}.ld:before{content:'';position:absolute;inset:0;z-index:2;pointer-events:none;border-radius:16px;background:linear-gradient(90deg,#1f4a2e 25%,#2f6a43 37%,#1f4a2e 63%);background-size:400% 100%;animation:skm 1.3s ease infinite}"+
":root[data-theme=light] .ld:before{background-image:linear-gradient(90deg,#dbeadf 25%,#f1f8f2 37%,#dbeadf 63%)}"+
".ld:empty,.vw.ld,.bd.ld{min-height:220px}";
document.head.appendChild(st);

/* latar titik tersambung (lembut) */
var touch=matchMedia("(pointer:coarse)").matches,odd=0;
var c=document.getElementById("net"),gl=still||touch?null:c.getContext("webgl"),o=gl?document.createElement("canvas"):c,x=o.getContext("2d"),P=[],E=[],W,H,M={x:-999,y:-999};
/* lapisan air: titik dibiaskan + pinggiran berkilau */
var D=[],B=new Float32Array(48),U={};
if(gl){var pr=gl.createProgram();
 [[35633,"attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}"],[35632,
 "precision mediump float;uniform sampler2D t;uniform vec2 S;uniform float K,T,L;uniform vec3 b[16];"+
 "void main(){vec2 p=vec2(gl_FragCoord.x/K,S.y-gl_FragCoord.y/K);float f=0.;vec2 g=vec2(0.);"+
 "for(int i=0;i<16;i++){vec2 d=p-b[i].xy;float s=b[i].z,R=24.+38.*s,h=s*exp(-dot(d,d)/(R*R));f+=h;g+=-2.*h*d/(R*R);}"+
 "f+=.035*sin(p.x*.035+T*2.)*sin(p.y*.04-T*1.6)*smoothstep(.05,.4,f);"+
 "float m=smoothstep(.3,.5,f),e=exp(-pow((f-.4)/.14,2.));vec2 q=clamp(g*700.,-26.,26.)*smoothstep(.05,.4,f);"+
 "vec4 col=texture2D(t,(p+q)/S);"+
 "gl_FragColor=col;}"]].forEach(function(v){var h=gl.createShader(v[0]);gl.shaderSource(h,v[1]);gl.compileShader(h);gl.attachShader(pr,h)});
 gl.linkProgram(pr);
 if(gl.getProgramParameter(pr,gl.LINK_STATUS)){gl.useProgram(pr);
  gl.bindBuffer(34962,gl.createBuffer());gl.bufferData(34962,new Float32Array([-1,-1,3,-1,-1,3]),35044);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,5126,false,0,0);
  gl.bindTexture(3553,gl.createTexture());gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);
  [[10242,33071],[10243,33071],[10241,9729],[10240,9729]].forEach(function(v){gl.texParameteri(3553,v[0],v[1])});
  ["S","K","T","L","b"].forEach(function(n){U[n]=gl.getUniformLocation(pr,n)})}
 else{var nc=c.cloneNode();c.replaceWith(nc);c=o=nc;x=c.getContext("2d");gl=null}}
function ratio(){return Math.min(devicePixelRatio||1,touch?1:1.5)}
function fit(){var r=ratio();c.width=o.width=W*r;c.height=o.height=H*r;x.setTransform(r,0,0,r,0,0);if(gl)gl.viewport(0,0,c.width,c.height)}
function drop(a,b,s){D.push({x:a,y:b,s:s,t:Date.now()});if(D.length>16)D.shift()}
function water(now,L){if(!gl)return;D=D.filter(function(d){return now-d.t<1300});B.fill(0);
 D.forEach(function(d,i){var k=(now-d.t)/1300;B[i*3]=d.x;B[i*3+1]=d.y;B[i*3+2]=d.s*Math.pow(1-k,1.5)*Math.min(1,.3+k*6)});
 gl.texImage2D(3553,0,6408,6408,5121,o);gl.uniform2f(U.S,W,H);gl.uniform1f(U.K,ratio());gl.uniform1f(U.T,(now%100000)/1000);gl.uniform1f(U.L,L?1:0);gl.uniform3fv(U.b,B);gl.drawArrays(4,0,3)}
function dot(a,b,born){var g=Math.random()*6.283,v=born?1.6:.16;return{x:a,y:b,bx:Math.cos(g)*.14,by:Math.sin(g)*.14,vx:Math.cos(g)*v,vy:Math.sin(g)*v,r:1.4+Math.random()*1.2,born:born||0,n:0}}
function size(){W=innerWidth;H=innerHeight;fit();
 P=[];for(var i=0,n=Math.max(16,Math.min(touch?22:38,Math.round(W*H/32000)));i<n;i++)P.push(dot(Math.random()*W,Math.random()*H));if(still||touch)draw()}
function line(a,b,al,col){x.strokeStyle="rgba("+col+","+al+")";x.beginPath();x.moveTo(a.x,a.y);x.lineTo(b.x,b.y);x.stroke()}
function draw(){var L=R.getAttribute("data-theme")==="light",col=L?"72,160,112":"214,240,170",al=L?.22:.17,now=Date.now();
 x.clearRect(0,0,W,H);x.lineWidth=1;
 P=P.filter(function(p){return!p.born||now-p.born<4000});
 P.forEach(function(p){p.n=0;p.f=p.born?Math.max(0,Math.min(1,(now-p.born)/300,(4000-(now-p.born))/1500)):1;if(still)return;
  var dx=M.x-p.x,dy=M.y-p.y,d=Math.hypot(dx,dy);
  if(d<150&&d>50){p.vx+=dx/d*.012;p.vy+=dy/d*.012}
  p.vx+=(p.bx-p.vx)*.02;p.vy+=(p.by-p.vy)*.02;p.x+=p.vx;p.y+=p.vy;
  if(p.x<-10)p.x=W+10;if(p.x>W+10)p.x=-10;if(p.y<-10)p.y=H+10;if(p.y>H+10)p.y=-10});
 P.forEach(function(p,i){
  for(var j=i+1;j<P.length&&p.n<3;j++){var q=P[j],d=Math.hypot(p.x-q.x,p.y-q.y);
   if(d<125&&q.n<3){p.n++;q.n++;line(p,q,al*(1-d/125)*Math.min(p.f,q.f),col)}}
  var m=Math.hypot(p.x-M.x,p.y-M.y),h=Math.max(0,1-m/150);if(h)line(p,M,al*1.6*h*p.f,col);
  x.fillStyle="rgba("+col+","+((L?.4:.35)+h*.35)*p.f+")";x.beginPath();x.arc(p.x,p.y,p.r+h*1.2,0,7);x.fill()});
 E=E.filter(function(e){var k=(now-e.t)/800;if(k>=1)return false;x.strokeStyle="rgba("+col+","+(.3*(1-k))+")";x.beginPath();x.arc(e.x,e.y,6+k*40,0,7);x.stroke();return true});water(now,L)}
function loop(){odd^=1;if(!document.hidden&&!(touch&&(odd||window.lpGulir)))draw();requestAnimationFrame(loop)}
addEventListener("resize",function(){if(innerWidth!==W)size();else{H=innerHeight;fit();if(still||touch)draw()}});
var last={x:-999,y:-999};
addEventListener("pointermove",function(e){M={x:e.clientX,y:e.clientY};if(Math.hypot(M.x-last.x,M.y-last.y)>22){drop(M.x,M.y,.48);last=M}});
function away(e){if(e.pointerType!=="mouse")M={x:-999,y:-999}}
addEventListener("pointerup",away);addEventListener("pointercancel",away);
addEventListener("pointerdown",function(e){if(still)return;var now=Date.now();
 for(var i=0;i<3;i++)P.push(dot(e.clientX,e.clientY,now));
 var t=P.filter(function(p){return p.born});if(t.length>9)P.splice(P.indexOf(t[0]),t.length-9);
 drop(e.clientX,e.clientY,.85);E.push({x:e.clientX,y:e.clientY,t:now})});
size();if(!still)loop();
if(touch)new MutationObserver(function(){draw()}).observe(R,{attributes:true,attributeFilter:["data-theme"]});

/* logo 3D: seret untuk memutar, lepas kembali */
function logo(img){
 if(img.closest(".l3d"))return;
 var w=document.createElement("span");w.className=still?"l3d":"l3d sway";var st2;
 function ayun(){clearTimeout(st2);st2=setTimeout(function(){if(!still&&!s)w.classList.add("sway")},1600)}img.parentNode.insertBefore(w,img);w.appendChild(img);
 img.style.position="relative";img.style.transform="translateZ(1px)";img.style.backfaceVisibility="hidden";
 for(var i=1;i<=7;i++){var k=img.cloneNode();k.setAttribute("aria-hidden","true");k.draggable=false;
  k.style.cssText="position:absolute;left:0;top:0;width:100%;pointer-events:none;transform:translateZ("+(-i*2)+"px)";
  k.style.setProperty("filter","brightness("+(.72-i*.04)+")","important");w.insertBefore(k,img)}
 var bk=img.cloneNode();bk.setAttribute("aria-hidden","true");bk.draggable=false;
 bk.style.cssText="position:absolute;left:0;top:0;width:100%;pointer-events:none;backface-visibility:hidden;transform:translateZ(-16px) rotateY(180deg)";w.appendChild(bk);
 var s=null;
 function set(a,b,t){w.style.transition=t||"none";w.style.transform="perspective(700px) rotateY("+a+"deg) rotateX("+b+"deg)"}
 var A=0,back="transform .9s cubic-bezier(.3,1.25,.5,1)";
 function home(){var n=Math.round(A/360)*360;set(n,0,back);A=0;setTimeout(function(){if(!s)set(0,0)},950)}
 function end(e){if(!s)return;var tap=Math.abs(e.clientX-s.x)<5&&e.type==="pointerup";s=null;
  if(tap&&!still){set(360,0,"transform 1.1s cubic-bezier(.45,.05,.3,1)");setTimeout(function(){if(!s)set(0,0)},1150)}else home();ayun()}
 w.addEventListener("pointerdown",function(e){s={x:e.clientX,y:e.clientY};A=0;clearTimeout(st2);w.classList.remove("sway");w.setPointerCapture(e.pointerId)});
 w.addEventListener("pointermove",function(e){if(!s)return;A=(e.clientX-s.x)*1.2;set(A,Math.max(-20,Math.min(20,(s.y-e.clientY)*.25)))});
 w.addEventListener("pointerup",end);w.addEventListener("pointercancel",end)}

/* skeleton untuk iframe dan gambar */
function skeleton(m){
 if(m._sk)return;m._sk=1;var b=m.parentElement;if(!b||(m.tagName==="IMG"&&m.complete))return;
 if(!b.matches(".vw,.bd,.sg"))return;
 b.classList.add("ld");var off=function(){b.classList.remove("ld")};
 m.addEventListener("load",off);m.addEventListener("error",off);setTimeout(off,12000)}
function scan(){document.querySelectorAll(".hero>img.mark").forEach(logo);
 document.querySelectorAll(".vw>iframe,.vw>img,.pv-m .bd>iframe,.pv-m .bd>img").forEach(skeleton)}
new MutationObserver(scan).observe(document.body,{childList:true,subtree:true});scan();
var mn=document.getElementById("main");if(mn&&!mn.children.length)mn.innerHTML="<div class='sk skc'></div><div class='sk skc'></div><div class='sk skc'></div>";
})();
