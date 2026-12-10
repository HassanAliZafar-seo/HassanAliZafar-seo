(function(){
document.querySelectorAll('.card').forEach(function(c){c.addEventListener('pointermove',function(e){var r=c.getBoundingClientRect();c.style.setProperty('--x',(e.clientX-r.left)+'px');c.style.setProperty('--y',(e.clientY-r.top)+'px')})});
var R=matchMedia('(prefers-reduced-motion: reduce)').matches;
var ns=document.querySelectorAll('[data-n]');
function done(el){el.textContent=el.dataset.n+(el.dataset.s||'')}
if(R||!('IntersectionObserver' in window)){ns.forEach(done)}else{var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;io.unobserve(e.target);var el=e.target,n=+el.dataset.n,t0=performance.now();(function f(t){var k=Math.min(1,(t-t0)/1400);el.textContent=Math.round(n*(1-Math.pow(1-k,3)))+(el.dataset.s||'');if(k<1)requestAnimationFrame(f)})(t0)})},{threshold:.5});ns.forEach(function(el){io.observe(el)})}
var c=document.getElementById('scene');if(!c||!window.THREE)return;
var r=new THREE.WebGLRenderer({canvas:c,alpha:true,antialias:true});r.setPixelRatio(Math.min(devicePixelRatio,2));
var s=new THREE.Scene(),cam=new THREE.PerspectiveCamera(38,1,.1,100);cam.position.set(0,2.4,11);cam.lookAt(0,2.4,0);
var g=new THREE.Group(),bars=[],H=[.7,1.2,1.7,2.3,3,3.7];
H.forEach(function(h,i){var hot=i>3;var m=new THREE.MeshStandardMaterial({color:hot?0xc6ff3d:0x4d7bff,metalness:.4,roughness:.3,transparent:true,opacity:.92,emissive:hot?0x4a6600:0x0a1f66,emissiveIntensity:.7});
var b=new THREE.Mesh(new THREE.BoxGeometry(.6,1,.6),m);b.userData={h:h,i:i};b.position.x=(i-2.5)*.85;g.add(b);bars.push(b)});
var gr=new THREE.GridHelper(6,6,0x4d7bff,0x1b3a9a);gr.position.y=-.01;g.add(gr);
var pts=H.map(function(h,i){return new THREE.Vector3((i-2.5)*.85,h+.35,0)});
g.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts),new THREE.LineBasicMaterial({color:0xffffff})));
g.scale.setScalar(.68);g.position.set(1.15,-1.1,0);s.add(g);
s.add(new THREE.AmbientLight(0x99b4ff,.8));var l=new THREE.PointLight(0xffffff,2.2,60);l.position.set(4,8,8);s.add(l);
var mx=0,my=0,tx=0,ty=0,t=0;addEventListener('pointermove',function(e){mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5});
function size(){var w=c.clientWidth,h=c.clientHeight;r.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()}
addEventListener('resize',size);size();
function f(){if(!R)t+=.012;tx+=(mx-tx)*.05;ty+=(my-ty)*.05;g.rotation.y=-.45+tx*.5;g.rotation.x=ty*.2;
bars.forEach(function(b){var k=R?1:Math.min(1,Math.max(0,t*.8-b.userData.i*.16));var e=1-Math.pow(1-k,3),h=Math.max(.01,b.userData.h*e);b.scale.y=h;b.position.y=h/2});
r.render(s,cam);requestAnimationFrame(f)}f()})();