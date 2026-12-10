(function(){var c=document.getElementById('scene');if(!c||!window.THREE)return;var R=matchMedia('(prefers-reduced-motion: reduce)').matches;
var r=new THREE.WebGLRenderer({canvas:c,alpha:true,antialias:true});r.setPixelRatio(Math.min(devicePixelRatio,2));
var s=new THREE.Scene(),cam=new THREE.PerspectiveCamera(38,1,.1,100);cam.position.set(0,2.2,11);cam.lookAt(0,1.2,0);
var g=new THREE.Group(),bars=[],H=[1,1.7,2.3,3.2,4.4,5.6];
H.forEach(function(h,i){var m=new THREE.MeshStandardMaterial({color:i>3?0xc6ff3d:0x2f6bff,metalness:.5,roughness:.25,emissive:i>3?0x4a6600:0x0a1f66,emissiveIntensity:.6});
var b=new THREE.Mesh(new THREE.BoxGeometry(.8,1,.8),m);b.userData={h:h,i:i};b.position.x=(i-2.5)*1.1;g.add(b);bars.push(b)});
var grid=new THREE.GridHelper(14,14,0x2f6bff,0x16318a);grid.position.y=-.01;g.add(grid);
var pts=[];for(var i=0;i<H.length;i++)pts.push(new THREE.Vector3((i-2.5)*1.1,H[i]+.3,0));
var line=new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts),new THREE.LineBasicMaterial({color:0xffffff}));g.add(line);
s.add(g);s.add(new THREE.AmbientLight(0x88aaff,.7));var l=new THREE.PointLight(0xffffff,2.4,60);l.position.set(4,8,8);s.add(l);
var mx=0,my=0,tx=0,ty=0,t=0;addEventListener('pointermove',function(e){mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5});
function size(){var w=c.clientWidth,h=c.clientHeight;r.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();g.position.x=w<700?0:-1.2;g.scale.setScalar(w<700?.7:1)}
addEventListener('resize',size);size();
function f(){if(!R)t+=.012;tx+=(mx-tx)*.05;ty+=(my-ty)*.05;g.rotation.y=-.5+tx*.6+Math.sin(t*.4)*.1;g.rotation.x=ty*.25;
bars.forEach(function(b){var k=R?1:Math.min(1,Math.max(0,t*.9-b.userData.i*.18));var e=1-Math.pow(1-k,3),h=Math.max(.01,b.userData.h*e);b.scale.y=h;b.position.y=h/2});
r.render(s,cam);requestAnimationFrame(f)}f()})();