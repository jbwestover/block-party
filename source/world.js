/* The 3D world: eight courses, natural materials, and the blocky characters.
   makeWorld(canvas) gives: build(stage,n,step) jump(a,b,ms) wobble() cheer() skin({char,shirt,hat}) height() shot(skin,w,h) */
import * as T from 'three';
import {RoundedBoxGeometry} from './lib/RoundedBoxGeometry.js';

const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),{lerp,clamp,smoothstep:ss}=T.MathUtils;
/* repeatable random and smooth noise */
const rng=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const hash=(x,y,z)=>{const n=Math.sin(x*127.1+y*311.7+z*74.7)*43758.5453;return n-Math.floor(n)};
function noise(x,y,z=0){const a=Math.floor(x),b=Math.floor(y),c=Math.floor(z),f=t=>t*t*(3-2*t),u=f(x-a),v=f(y-b),w=f(z-c),L=(k)=>lerp(lerp(hash(a,b,k),hash(a+1,b,k),u),lerp(hash(a,b+1,k),hash(a+1,b+1,k),u),v);return lerp(L(c),L(c+1),w)*2-1}
const fbm=(x,y,o=4)=>{let s=0,a=.5;for(let i=0;i<o;i++){s+=a*noise(x,y,i*7.3);x*=2.03;y*=2.03;a*=.5}return s};

/* tablets and phones have little memory to spare: smaller shadows and a softer picture there */
export const TOUCH=(navigator.maxTouchPoints||0)>1,SHADOW=TOUCH?1024:2048;
/* turn = how the path bends, y = height of each block in metres */
export const COURSES=[
 {name:'Green Valley',kind:'pillar',ground:'grass',rock:'rock',rt:'#b3a898',gt:'#ffffff',top:'#2f74c8',hor:'#cfe3f2',sun:'#fff1d8',dir:[.62,.62,.5],power:3.4,fog:.009,cloud:.55,water:'#2b6f78',amp:15,trees:'leaf',grass:1,gap:4.3,turn:i=>Math.sin(i*.9)*.45,y:i=>4+Math.sin(i*1.1)*1.6+i*.35},
 {name:'Pine Lake',kind:'log',ground:'grass',rock:'rock',rt:'#8f8f8a',gt:'#b9c7a8',top:'#4a86c0',hor:'#e6dcc8',sun:'#ffe2b0',dir:[-.75,.5,.4],power:3.5,fog:.012,cloud:.6,water:'#1f4f5e',amp:22,trees:'pine',grass:.6,gap:4.2,turn:i=>(i%4<2?.55:-.55),y:i=>2.2+(i%2)*1.9+(i%5===4?2.2:0)},
 {name:'Red Canyon',kind:'mesa',ground:'sand',rock:'strata',rt:'#ffffff',gt:'#f0b48a',top:'#2c78c9',hor:'#f3d6b4',sun:'#ffe6c4',dir:[.7,.5,.3],power:3.8,fog:.006,cloud:.25,amp:30,mesa:1,gap:4.8,turn:i=>Math.sin(i*1.7)*.6,y:i=>13+[0,2.6,5.6,3,6.4,9.6,6,9,12.6,8.6,12,15.4,18][i%13]},
 {name:'Frozen Peak',kind:'pillar',ground:'snow',rock:'rock',rt:'#7d8796',gt:'#ffffff',top:'#3f7fc4',hor:'#dfe9f3',sun:'#fff4e4',dir:[-.5,.42,.5],power:3.1,fog:.013,cloud:.5,amp:44,peaks:1,trees:'pine',snowy:1,fall:'snow',gap:4.5,turn:i=>i%6<3?.4:-.5,y:i=>7+i*3.1+(i%3===1?-1:0)},
 {name:'Jungle Temple',kind:'ruin',ground:'grass',rock:'brick',rt:'#ffffff',gt:'#8fb070',top:'#5f9fc0',hor:'#d5e2c8',sun:'#fff0c0',dir:[.35,.75,.3],power:3.2,fog:.019,cloud:.6,water:'#30584a',amp:14,trees:'leaf',dense:1,grass:1,fall:'fly',gap:4.2,turn:i=>.58-.034*Math.min(i,14),y:i=>4+i*2.5},
 {name:'Fire Mountain',kind:'basalt',ground:'rock',rock:'rock',rt:'#4b4446',gt:'#575052',top:'#1c1420',hor:'#a8442a',sun:'#ff9a5c',dir:[-.6,.5,.5],power:2.6,fog:.014,cloud:.9,lava:1,amp:34,peaks:1,fall:'ember',gap:4.7,turn:i=>Math.sin(i*2.1)*.75,y:i=>9+[6,3,0,3.4,1,4.6,8,5,8.6,12,9,13,16.4][i%13]},
 {name:'Cloud Islands',kind:'isle',ground:'grass',rock:'rock',rt:'#a8937c',gt:'#e8f0c8',top:'#3b5fae',hor:'#ffc9a0',sun:'#ffc48a',dir:[-.85,.36,.1],power:3.6,fog:.005,cloud:.7,sea:1,trees:'leaf',grass:1,gap:5,turn:i=>i%2?.75:-.6,y:i=>120+[0,4,1,5.2,9.4,6,10.6,15,11,16,20.6,17,22][i%13]},
 {name:'Moon Base',kind:'pad',ground:'rock',rock:'metal',rt:'#cfd6e2',gt:'#b9bac2',top:'#02030a',hor:'#070a16',sun:'#ffffff',dir:[.6,.45,.4],power:4.4,fog:.0015,cloud:0,stars:1,moon:1,amp:20,crater:1,gap:6.2,turn:i=>Math.sin(i*.8)*.5,y:i=>8+[0,4.6,2,6.6,11,7,11.8,16.4,12,17,21.6,18,23][i%13]}
];
export const courseOf=stage=>COURSES[(stage-1)%COURSES.length];

const loader=new T.TextureLoader(),texs={};
function tex(n,rep=1,flat){return texs[n]||(texs[n]=(()=>{const t=loader.load('tex/'+n);t.wrapS=t.wrapT=flat?T.ClampToEdgeWrapping:T.RepeatWrapping;t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t})())}

/* ground on flat parts, rock on steep parts; bumps come from the texture's own light and dark */
function landMat(c,o={}){
  const m=new T.MeshStandardMaterial({map:tex(c.ground+'.jpg'),roughness:c.kind==='pad'&&o.pad?.45:.95,metalness:c.kind==='pad'&&o.pad?.5:0});
  const u={uR:{value:tex(c.rock+'.jpg')},uGT:{value:new T.Color(c.gt)},uRT:{value:new T.Color(c.rt)},uS:{value:o.scale||.3},uK:{value:o.snow||0}};
  m.onBeforeCompile=s=>{Object.assign(s.uniforms,u);
    s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vP;varying vec3 vN;').replace('#include <begin_vertex>','#include <begin_vertex>\nvP=(modelMatrix*vec4(position,1.)).xyz;vN=normalize(mat3(modelMatrix)*normal);');
    s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vP;varying vec3 vN;uniform sampler2D uR;uniform vec3 uGT,uRT;uniform float uS,uK;float gH;')
    .replace('#include <map_fragment>',`vec3 n=normalize(vN),w=pow(abs(n),vec3(4.));w/=w.x+w.y+w.z;
      vec3 g=texture2D(map,vP.xz*uS).rgb;g=mix(g,texture2D(map,vP.zx*uS*.23).rgb,.4)*uGT;
      vec3 r=texture2D(uR,vP.zy*uS).rgb*w.x+texture2D(uR,vP.xy*uS).rgb*w.z+texture2D(uR,vP.xz*uS).rgb*w.y;
      r=mix(r,texture2D(uR,(abs(n.x)>abs(n.z)?vP.zy:vP.xy)*uS*.27).rgb,.35)*uRT;
      float k=smoothstep(.62,.84,n.y+(r.g-.5)*.35);vec3 cc=mix(r,g,k);gH=dot(cc,vec3(.33));
      diffuseColor.rgb*=cc*(1.-.45*smoothstep(0.,-1.,n.y));`)
    .replace('#include <normal_fragment_maps>',`{vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition);vec3 r1=cross(sy,normal),r2=cross(normal,sx);float dt=dot(sx,r1);
      float fade=clamp(1.-length(vViewPosition)/45.,0.,1.)*.09;vec3 gr=sign(dt)*(dFdx(gH)*r1+dFdy(gH)*r2)*fade;normal=normalize(abs(dt)*normal-gr);}`)};
  m.customProgramCacheKey=()=>'land';return m;
}
/* leaves that sway, lit as one soft volume */
const wind={value:0};
function leafMat(n,tint,snowy){const m=new T.MeshStandardMaterial({map:tex(n+'.webp',1,1),alphaTest:.45,side:T.DoubleSide,roughness:.8,color:tint});
  m.onBeforeCompile=s=>{s.uniforms.uT=wind;s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nuniform float uT;').replace('#include <begin_vertex>','#include <begin_vertex>\n#ifdef USE_INSTANCING\nvec3 ip=instanceMatrix[3].xyz;transformed.x+=sin(uT*1.6+ip.x+position.y)*.035*max(0.,position.y);\n#endif');
    s.fragmentShader=s.fragmentShader.replace('#include <normal_fragment_begin>','#include <normal_fragment_begin>\nnormal=normalize(vNormal);').replace('#include <map_fragment>','#include <map_fragment>\n'+(snowy?'diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.93,.96,1.),smoothstep(.35,.7,vMapUv.y)*.75);':''))};
  m.customProgramCacheKey=()=>'leaf'+!!snowy;return m}

function merge(list){let p=[],n=[],u=[],ix=[],o=0;for(const g of list){p.push(...g.attributes.position.array);n.push(...g.attributes.normal.array);u.push(...g.attributes.uv.array);const c=g.attributes.position.count;if(g.index)for(const i of g.index.array)ix.push(i+o);else for(let i=0;i<c;i++)ix.push(i+o);o+=c}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('normal',new T.Float32BufferAttribute(n,3));g.setAttribute('uv',new T.Float32BufferAttribute(u,2));g.setIndex(ix);return g}
function crown(){const r=rng(5),L=[];for(let i=0;i<46;i++){const g=new T.PlaneGeometry(1.5,1.5),d=V(r()*2-1,r()*1.7-.7,r()*2-1).normalize().multiplyScalar(.55+r()*.6);d.y*=.8;g.rotateX(r()*6);g.rotateY(r()*6);g.translate(d.x*1.25,d.y*1.2+3,d.z*1.25);const p=g.attributes.position,n=g.attributes.normal;for(let k=0;k<4;k++){const q=V(p.getX(k),p.getY(k)-2.5,p.getZ(k)).normalize();n.setXYZ(k,q.x,q.y,q.z)}L.push(g)}return merge(L)}
function pineTop(){const L=[],r=rng(9);for(let t=0;t<9;t++){const y=.9+t*.52,s=1.75*(1-t/10);for(let k=0;k<6;k++){const g=new T.PlaneGeometry(s*.95,s*1.25);g.translate(0,s*.6,0);g.rotateX(1.95);g.rotateY(k/6*6.283+t*.7+r()*.3);g.translate(0,y+.35,0);const p=g.attributes.position,n=g.attributes.normal;for(let q=0;q<4;q++){const v=V(p.getX(q),.55,p.getZ(q)).normalize();n.setXYZ(q,v.x,v.y,v.z)}L.push(g)}}return merge(L)}
function tuft(){const L=[];for(let k=0;k<3;k++){const g=new T.PlaneGeometry(.55,.36);g.translate(0,.17,0);g.rotateY(k*1.05);const n=g.attributes.normal;for(let q=0;q<4;q++)n.setXYZ(q,0,1,0);L.push(g)}return merge(L)}

/* a rock column with an uneven side and a flat top at y=0 */
function pillar(r,h,seed,o={}){
  const seg=30,rings=Math.max(8,Math.min(26,Math.round(h/.55))),P=[],U=[],I=[];
  const rad=(a,y)=>{let q=r*(1+(o.taper||.02)*-y*(o.isle?0:1));if(o.isle)q=r*Math.pow(Math.max(0,1+y/h),.62)*(1+.12*noise(y*1.3,seed));const c=Math.cos(a),s=Math.sin(a);q*=1+(o.rough??.16)*noise(c*1.7+seed,y*.55,s*1.7)+.05*noise(c*5+seed,y*2.2,s*5);if(o.strata)q*=1+.07*Math.sign(noise(y*1.15,seed,3))*Math.min(1,-y);return Math.max(.02,q)};
  P.push(0,.02,0);U.push(0,0);for(const t of[.45,.86,1])for(let i=0;i<seg;i++){const a=i/seg*6.2832,q=rad(a,0)*t;P.push(Math.cos(a)*q,t===1?-.07:.02*(1-t),Math.sin(a)*q);U.push(0,0)}
  for(let k=1;k<=rings;k++)for(let i=0;i<seg;i++){const a=i/seg*6.2832,y=-Math.pow(k/rings,1.15)*h-.07,q=rad(a,y)*(k===1?1.03:1);P.push(Math.cos(a)*q,y,Math.sin(a)*q);U.push(0,0)}
  for(let i=0;i<seg;i++)I.push(0,1+(i+1)%seg,1+i);
  for(let k=0;k<rings+2;k++)for(let i=0;i<seg;i++){const a=1+k*seg+i,b=1+k*seg+(i+1)%seg;I.push(a,b,a+seg,b,b+seg,a+seg)}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));g.setIndex(I);g.computeVertexNormals();return g}
function boulder(s){const g=new T.IcosahedronGeometry(1,3),p=g.attributes.position;for(let i=0;i<p.count;i++){const v=V().fromBufferAttribute(p,i);v.multiplyScalar(1+.35*noise(v.x*1.3+s,v.y*1.3,v.z*1.3)+.1*noise(v.x*4,v.y*4+s,v.z*4));v.y*=.7;p.setXYZ(i,v.x,v.y,v.z)}g.computeVertexNormals();return g}

const SKY=`varying vec3 d;uniform vec3 top,hor,sun,dir;uniform float cl,st,t;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*n(p);p=p*2.03+7.1;a*=.5;}return s;}
void main(){vec3 v=normalize(d);float y=max(v.y,0.),m=max(dot(v,dir),0.);vec3 c=mix(hor,top,pow(y,.5));c+=sun*(pow(m,9.)*.22+pow(m,60.)*.35+smoothstep(.9993,.9997,m)*7.);
if(st>0.){vec2 g=v.xz/(1.+abs(v.y))*170.;float s=h(floor(g));c+=vec3(step(.985,s)*smoothstep(.42,.05,length(fract(g)-.5))*s*1.5);}
if(cl>0.&&v.y>0.){vec2 p=v.xz/(v.y+.16)*1.3+t*.006;float a=fb(p),b=fb(p+dir.xz*.16);float k=smoothstep(.72-cl*.36,.95-cl*.2,a)*smoothstep(0.,.14,v.y);c=mix(c,mix(hor*.72,vec3(1.)*mix(sun,vec3(1),.55),clamp(.75+(a-b)*4.,0.,1.)),k*.92);}
gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`;

/* ---------- characters ---------- */
export const CHARS=[
 {id:'ace',own:'#c8402f',name:'Ace',cost:0,skin:'#e0ac80',pants:'#33507c',hair:'#4a2d1a',style:'swoop',shoe:'#f2f2f0',eye:'#5a3a1e'},
 {id:'nova',own:'#1f9a94',name:'Nova',cost:0,skin:'#8a5638',pants:'#22242c',hair:'#1c1310',style:'puffs',shoe:'#f4c531',eye:'#2d1a10'},
 {id:'kai',own:'#e07b28',name:'Kai',cost:10,skin:'#edc19a',pants:'#5b5f52',hair:'#15161c',style:'spikes',shoe:'#c2352e',eye:'#23160e',phones:1},
 {id:'ruby',own:'#7d56b5',name:'Ruby',cost:10,skin:'#f3cdb0',pants:'#3d6d8f',hair:'#b2481e',style:'pony',shoe:'#7a52b8',eye:'#2f7d5a',freckles:1},
 {id:'rex',own:'#5b9a3a',name:'Rex',cost:25,skin:'#e0ac80',suit:1,pants:null,style:'dino',shoe:null,eye:'#5a3a1e'},
 {id:'bolt',own:'#e8b02a',name:'Bolt',cost:35,skin:'#c9d2dc',pants:'#8b96a3',style:'robot',shoe:'#59636f',metal:1},
 {id:'shade',own:'#2b2e3b',name:'Shade',cost:40,skin:'#c98f63',pants:'#1a1c24',style:'ninja',shoe:'#1a1c24',eye:'#1d1208'},
 {id:'orbit',own:'#e6e9ee',name:'Orbit',cost:50,skin:'#e0ac80',pants:'#eceff3',style:'astro',shoe:'#aeb6c1',eye:'#35546f'}];

const box=(w,h,d,r=.05)=>new RoundedBoxGeometry(w,h,d,4,Math.min(r,w/2.01,h/2.01,d/2.01));
let cloth=null;
function clothTex(){if(cloth)return cloth;const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d'),r=rng(3);g.fillStyle='#808080';g.fillRect(0,0,128,128);for(let y=0;y<128;y+=4)for(let x=0;x<128;x+=4){const v=100+r()*50|0;g.fillStyle=`rgb(${v},${v},${v})`;g.fillRect(x+(y/4%2)*2,y,2,3)}cloth=new T.CanvasTexture(c);cloth.wrapS=cloth.wrapT=T.RepeatWrapping;cloth.repeat.set(4,4);return cloth}
const fab=c=>new T.MeshStandardMaterial({color:c,roughness:.88,bumpMap:clothTex(),bumpScale:.6});
const std=(c,o)=>new T.MeshStandardMaterial({color:c,roughness:.5,...o});
function face(ch,mood){
  const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');
  if(ch.style==='robot'){g.fillStyle='#07131c';g.beginPath();g.roundRect(22,48,212,160,34);g.fill();g.fillStyle=g.strokeStyle='#4fe3ff';g.shadowColor='#4fe3ff';g.shadowBlur=16;g.lineWidth=11;g.lineCap='round';
    if(mood==='shut'){for(const x of[82,174]){g.beginPath();g.moveTo(x-20,112);g.lineTo(x+20,112);g.stroke()}}else for(const x of[82,174]){g.beginPath();g.roundRect(x-16,86,32,46,14);g.fill()}
    g.beginPath();g.arc(128,146,32,.35,Math.PI-.35);g.stroke()}
  else{
    for(const x of[80,176]){
      if(mood==='shut'){g.strokeStyle='#2a1a12';g.lineWidth=7;g.lineCap='round';g.beginPath();g.arc(x,108,19,.25,Math.PI-.25);g.stroke();continue}
      g.fillStyle='#fff';g.beginPath();g.ellipse(x,114,23,28,0,0,7);g.fill();g.save();g.clip();const q=g.createRadialGradient(x,118,4,x,118,18);q.addColorStop(0,'#000');q.addColorStop(.45,'#120a06');q.addColorStop(.5,ch.eye);q.addColorStop(1,ch.eye);g.fillStyle=q;g.beginPath();g.arc(x,118,18,0,7);g.fill();g.fillStyle='rgba(0,0,0,.22)';g.fillRect(x-30,80,60,13);g.restore();
      g.fillStyle='#fff';g.beginPath();g.arc(x+7,110,5.5,0,7);g.fill();g.strokeStyle='#2a1a12';g.lineWidth=5;g.beginPath();g.ellipse(x,114,24,29,0,Math.PI*1.08,Math.PI*1.92);g.stroke()}
    if(ch.style!=='ninja'){g.strokeStyle=ch.hair||'#4a2d1a';g.lineWidth=9;g.lineCap='round';for(const s of[-1,1]){g.beginPath();g.moveTo(128+s*70,73);g.quadraticCurveTo(128+s*48,60,128+s*28,71);g.stroke()}
      g.fillStyle='rgba(225,95,80,.2)';for(const x of[52,204]){g.beginPath();g.arc(x,158,19,0,7);g.fill()}
      if(ch.freckles){g.fillStyle='rgba(150,80,45,.6)';for(const[x,y]of[[50,152],[62,160],[74,151],[182,151],[194,160],[206,152]]){g.beginPath();g.arc(x,y,3.2,0,7);g.fill()}}
      g.fillStyle='rgba(90,40,20,.22)';g.beginPath();g.ellipse(128,148,11,5,0,0,7);g.fill();
      if(mood==='wow'){g.fillStyle='#5d1f1b';g.beginPath();g.ellipse(128,184,17,20,0,0,7);g.fill()}
      else{g.fillStyle='#6b231e';g.beginPath();g.moveTo(94,170);g.quadraticCurveTo(128,184,162,170);g.quadraticCurveTo(150,208,128,208);g.quadraticCurveTo(106,208,94,170);g.fill();g.save();g.clip();g.fillStyle='#fff';g.fillRect(90,166,76,17);g.fillStyle='#e0726b';g.beginPath();g.ellipse(128,206,20,10,0,0,7);g.fill();g.restore()}}}
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t}

function buildHero(ch,shirt,hat){
  shirt=shirt||ch.own;
  const root=new T.Group(),body=new T.Group(),J={};root.add(body);
  const add=(par,geo,mat,x=0,y=0,z=0)=>{const m=new T.Mesh(geo,mat);m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;par.add(m);return m};
  const piv=(par,x,y,z)=>{const g=new T.Group();g.position.set(x,y,z);par.add(g);return g};
  const mt=ch.metal?{metalness:.75,roughness:.32}:0,top=mt?std(shirt,{metalness:.35,roughness:.3}):fab(shirt),dark=mt?top:fab(new T.Color(shirt).multiplyScalar(.72));
  const skin=std(ch.skin,mt||{roughness:.55}),pants=ch.suit?top:mt?std(ch.pants,mt):fab(ch.pants),shoe=ch.suit?dark:std(ch.shoe,{roughness:.45}),white=std('#f5f5f2'),black=std('#17181c');
  const hips=J.hips=piv(body,0,.78,0),torso=J.torso=piv(hips,0,0,0);
  add(hips,box(.56,.2,.34,.07),pants,0,0,0);
  add(torso,box(.62,.62,.38,.1),top,0,.38,0);
  if(ch.style==='astro'){const pk=add(torso,box(.5,.56,.22,.08),std('#dfe4ea'),0,.42,-.28);add(torso,box(.3,.18,.05,.02),std('#3a4350'),0,.42,.2);for(const[x,c]of[[-.08,'#ff4a3d'],[0,'#ffd23a'],[.08,'#3ddc84']])add(torso,new T.SphereGeometry(.025,12,8),std(c,{emissive:c,emissiveIntensity:.7}),x,.43,.23)}
  else if(ch.style==='robot'){add(torso,box(.36,.24,.05,.03),std('#27313c',{metalness:.6}),0,.42,.18);const l=add(torso,new T.CylinderGeometry(.07,.07,.03,24),std('#4fe3ff',{emissive:'#27c8f0',emissiveIntensity:1.6}),0,.42,.215);l.rotation.x=1.571}
  else if(ch.style==='ninja'){add(torso,box(.64,.09,.4,.03),std('#a3271f',{roughness:.8}),0,.14,0);const s=add(torso,box(.09,.5,.03,.01),std('#a3271f',{roughness:.8}),.16,.22,-.24);s.rotation.x=.3;s.rotation.z=.2}
  else if(ch.style==='dino'){add(torso,box(.4,.48,.05,.06),fab('#f3e6b8'),0,.36,.175);const tl=J.tail=piv(torso,0,.12,-.16);let p=tl;for(let i=0;i<4;i++){add(p,box(.3-i*.06,.26-i*.05,.26,.09),top,0,0,-.12);add(p,new T.ConeGeometry(.06-i*.01,.14,4),fab('#f0a030'),0,.17-i*.03,-.12);p=piv(p,0,-.01,-.22)}}
  else{add(torso,box(.5,.16,.09,.04),dark,0,.24,.165);const hd=add(torso,new T.TorusGeometry(.2,.065,10,24),dark,0,.7,-.03);hd.rotation.x=1.35;hd.scale.set(1,.9,1);for(const x of[-.07,.07])add(torso,new T.CylinderGeometry(.011,.011,.18,6),white,x,.56,.2);add(torso,box(.635,.07,.395,.03),dark,0,.1,0)}
  add(torso,new T.CylinderGeometry(.1,.11,.12,16),skin,0,.71,0);
  /* head */
  const head=J.head=piv(torso,0,.75,0);const hs=.6;
  add(head,box(hs,.56,.54,.15),ch.style==='ninja'?fab(shirt):ch.style==='robot'?std('#c9d2dc',mt):skin,0,.29,0);
  const F={};for(const k of['ok','shut','wow'])F[k]=face(ch,k);
  const fm=new T.MeshStandardMaterial({map:F.ok,transparent:true,roughness:.5,polygonOffset:true,polygonOffsetFactor:-2});if(ch.style==='robot'){fm.emissive=new T.Color('#fff');fm.emissiveMap=F.ok;fm.emissiveIntensity=.9}
  if(ch.style==='ninja')add(head,box(.47,.17,.03,.06),skin,0,.33,.262);
  const fp=add(head,new T.PlaneGeometry(.5,.5),fm,0,.27,ch.style==='ninja'?.281:.273);fp.castShadow=false;J.face=m=>{if(fm.map!==F[m]){fm.map=F[m];if(fm.emissiveMap)fm.emissiveMap=F[m]}};
  if(!['robot','ninja','astro','dino'].includes(ch.style))for(const s of[-1,1])add(head,box(.07,.14,.12,.03),skin,s*.315,.27,-.01);
  const hair=ch.hair&&std(ch.hair,{roughness:.62}),up=piv(head,0,0,0),tall=!hat||hat==='none';
  if(hair){
    add(head,box(.645,.4,.36,.13),hair,0,.38,-.125);add(up,box(.65,.16,.58,.075),hair,0,.55,-.01);
    if(ch.style==='swoop'&&tall)for(let i=0;i<5;i++){const m=add(up,box(.2,.12,.3,.05),hair,-.23+i*.115,.61-Math.abs(i-1.5)*.012,.17);m.rotation.set(.35,.3,-.18+i*.05)}
    if(ch.style==='spikes'&&tall)for(let i=0;i<13;i++){const m=add(up,new T.ConeGeometry(.1,.26,5),hair,-.22+(i%5)*.11,.67,-.2+(i/5|0)*.19);m.rotation.set(-.35+(i/5|0)*.4,i,(2-i%5)*.16)}
    if(ch.style==='puffs')for(const s of[-1,1]){const m=add(head,new T.IcosahedronGeometry(.17,3),hair,s*.31,.62,-.12),p=m.geometry.attributes.position;for(let i=0;i<p.count;i++){const v=V().fromBufferAttribute(p,i).multiplyScalar(1+.1*hash(p.getX(i),p.getY(i),p.getZ(i)));p.setXYZ(i,v.x,v.y,v.z)}m.geometry.computeVertexNormals();add(head,new T.TorusGeometry(.085,.025,8,16),std('#f4c531'),s*.25,.55,-.11).rotation.set(1.2,0,s*.7)}
    if(ch.style==='pony'){add(up,box(.6,.13,.1,.05),hair,0,.5,.255);const t=J.tail=piv(head,0,.46,-.3);add(t,new T.SphereGeometry(.06,12,8),std('#36b3a8'),0,0,-.02);add(t,box(.2,.44,.16,.08),hair,0,-.2,-.09).rotation.x=.25}
  }
  if(ch.phones){const p='#d5342b';const a=add(head,new T.TorusGeometry(.36,.028,8,24,Math.PI),black,0,.33,0);for(const s of[-1,1])add(head,new T.CylinderGeometry(.11,.11,.09,20),std(p),s*.35,.29,0).rotation.z=1.571}
  if(ch.style==='dino'){add(head,box(.7,.3,.62,.14),top,0,.5,-.03);add(head,box(.7,.6,.36,.14),top,0,.29,-.16);for(const s of[-1,1]){add(head,box(.1,.5,.3,.05),top,s*.31,.28,.02);add(head,new T.SphereGeometry(.075,16,12),white,s*.18,.66,.17);add(head,new T.SphereGeometry(.036,12,8),black,s*.18,.67,.235)}for(let i=0;i<5;i++)add(head,new T.ConeGeometry(.03,.07,4),white,-.2+i*.1,.385,.27).rotation.x=Math.PI;for(let i=0;i<3;i++)add(up,new T.ConeGeometry(.075,.17,4),fab('#f0a030'),0,.7-i*.13,-.12-i*.12).rotation.x=-.4-i*.5}
  if(ch.style==='robot'&&tall){add(up,new T.CylinderGeometry(.015,.015,.18,8),std('#6d7885',mt),0,.64,0);add(up,new T.SphereGeometry(.05,16,12),std('#ff5147',{emissive:'#ff2a1f',emissiveIntensity:1.2}),0,.75,0)}
  if(ch.style==='robot')for(const s of[-1,1])add(head,new T.CylinderGeometry(.09,.09,.08,20),std('#6d7885',mt),s*.33,.29,0).rotation.z=1.571;
  if(ch.style==='ninja'){add(head,box(.63,.09,.57,.03),std('#a3271f',{roughness:.8}),0,.47,0);const t=J.tail=piv(head,.05,.47,-.29);for(const s of[-1,1]){const m=add(t,box(.08,.36,.02,.008),std('#a3271f',{roughness:.8}),s*.06,-.16,-.04);m.rotation.z=s*.25}}
  if(ch.style==='astro'){const h=add(head,new T.SphereGeometry(.47,40,28),new T.MeshPhysicalMaterial({color:'#dff1ff',transparent:true,opacity:.2,roughness:.03,metalness:0,clearcoat:1}),0,.3,0);h.castShadow=false;h.renderOrder=3;add(head,new T.TorusGeometry(.33,.06,12,32),std('#dfe4ea'),0,-.02,0).rotation.x=1.571;add(head,box(.62,.2,.5,.1),std('#4a2d1a'),0,.52,-.03)}
  /* hats */
  const hy=ch.style==='astro'?.74:ch.style==='dino'?.66:.6,H=piv(head,0,hy,0);
  if(hat==='cap'){const c=fab('#d8352c'),d=add(H,new T.SphereGeometry(.345,32,16,0,6.3,0,1.571),c);d.scale.set(1,.72,.94);const b=add(H,new T.CylinderGeometry(.27,.27,.035,32),c,0,.02,.27);b.scale.z=.95;b.rotation.x=.12;add(H,new T.SphereGeometry(.03,10,8),c,0,.25,0)}
  if(hat==='top'){const m=std('#1b1c22',{roughness:.4});add(H,new T.CylinderGeometry(.46,.46,.035,40),m,0,.02,0);add(H,new T.CylinderGeometry(.31,.28,.46,40),m,0,.25,0);add(H,new T.CylinderGeometry(.287,.285,.09,40),std('#b3261e'),0,.09,0)}
  if(hat==='crown'){const m=std('#f2b92c',{metalness:1,roughness:.22,side:T.DoubleSide}),s=new T.CylinderGeometry(.35,.32,.26,40,1,true),p=s.attributes.position;for(let i=0;i<p.count;i++)if(p.getY(i)>0)p.setY(i,.05+.13*Math.abs(((i%40)/40*8)%1*2-1));s.computeVertexNormals();add(H,s,m,0,.12,0);for(let i=0;i<8;i++){const a=i/8*6.283;add(H,new T.SphereGeometry(.03,12,10),std(i%2?'#e0263c':'#2a6be0',{roughness:.08}),Math.sin(a)*.335,.06,Math.cos(a)*.335)}}
  if(hat==='viking'){add(H,new T.SphereGeometry(.36,32,16,0,6.3,0,1.571),std('#9aa3ad',{metalness:.9,roughness:.35})).scale.y=.8;add(H,new T.TorusGeometry(.35,.035,10,40),std('#9c7a3c',{metalness:.8}),0,.02,0).rotation.x=1.571;for(const s of[-1,1]){const cv=new T.CatmullRomCurve3([V(s*.31,.1,0),V(s*.5,.14,0),V(s*.6,.34,0),V(s*.54,.5,0)]);for(let i=0;i<14;i++){const q=cv.getPoint(i/13);add(H,new T.SphereGeometry(.075*(1-i/15),12,8),std('#f1e8d2'),q.x,q.y,q.z)}}}
  if(hat==='wizard'){const m=fab('#4b2a9c');add(H,new T.CylinderGeometry(.55,.55,.03,40),m,0,.02,0);const c=new T.ConeGeometry(.34,.85,32,10),p=c.attributes.position;for(let i=0;i<p.count;i++){const y=p.getY(i)+.43;p.setZ(i,p.getZ(i)-y*y*.25);p.setX(i,p.getX(i)+y*y*.12)}c.computeVertexNormals();add(H,c,m,0,.44,0);add(H,new T.CylinderGeometry(.33,.345,.08,32),std('#f2b92c',{metalness:.6}),0,.07,0)}
  /* won from bosses, never sold */
  if(hat==='slime'){const m=std('#5fd04a',{roughness:.12,transparent:true,opacity:.9});const d=add(H,new T.SphereGeometry(.38,32,16,0,6.3,0,1.571),m,0,-.02,0);d.scale.y=.85;for(let i=0;i<9;i++){const a=i*.698,l=.1+(i*7%5)*.035;add(H,box(.11,l,.09,.045),m,Math.sin(a)*.34,-l/2+.03,Math.cos(a)*.33)}for(const s of[-1,1]){add(H,new T.SphereGeometry(.085,16,12),std('#ffffff'),s*.12,.3,.14);add(H,new T.SphereGeometry(.04,12,8),std('#15161a'),s*.12,.31,.21)}}
  if(hat==='flower'){for(let i=0;i<9;i++){const a=i*.698,x=Math.sin(a)*.34,z=Math.cos(a)*.34,c=fab(['#ff7eb6','#ffd23f','#ffffff'][i%3]);for(let k=0;k<5;k++)add(H,new T.SphereGeometry(.05,10,8),c,x+Math.cos(k*1.256)*.06*Math.cos(a),.05+Math.sin(k*1.256)*.06,z-Math.cos(k*1.256)*.06*Math.sin(a));add(H,new T.SphereGeometry(.035,10,8),fab(i%3===1?'#e8762a':'#ffb514'),x*1.12,.05,z*1.12)}add(H,new T.TorusGeometry(.33,.035,8,36),fab('#3f8a34'),0,.02,0).rotation.x=1.571}
  if(hat==='pizza'){const sh=new T.CylinderGeometry(.62,.62,.07,20,1,false,-.42,.84),g=piv(H,0,.5,-.32);g.rotation.x=1.05;g.scale.setScalar(1.1);add(g,sh,std('#f6c445',{roughness:.5}));const cr=add(g,new T.TorusGeometry(.62,.06,10,16,.84),std('#c9803a'));cr.rotation.set(1.571,0,1.571-.42);for(const[x,z]of[[0,.42],[-.13,.52],[.13,.5],[0,.24]])add(g,new T.CylinderGeometry(.055,.055,.03,16),std('#b8321f'),x,.045,z);add(H,new T.CylinderGeometry(.3,.33,.12,28),std('#f6c445',{roughness:.5}),0,.06,0)}
  if(hat==='robo'){const m=std('#b9c4d0',{metalness:.75,roughness:.28});add(H,new T.SphereGeometry(.38,32,16,0,6.3,0,1.571),m).scale.y=.8;add(H,new T.TorusGeometry(.37,.03,10,40),std('#4b5563',{metalness:.7}),0,.02,0).rotation.x=1.571;add(H,new T.CylinderGeometry(.018,.018,.3,8),m,0,.42,0);add(H,new T.SphereGeometry(.06,16,12),std('#ff5147',{emissive:'#ff2a1f',emissiveIntensity:1.4}),0,.58,0);for(const s of[-1,1])add(H,new T.CylinderGeometry(.1,.1,.08,20),std('#59d8ff',{emissive:'#1fa8e0',emissiveIntensity:.8}),s*.38,.05,0).rotation.z=1.571}
  if(hat==='snow'){const w=fab('#ffffff');add(H,new T.SphereGeometry(.36,32,16,0,6.3,0,1.571),fab('#4aa3e0')).scale.y=.95;const b=add(H,new T.TorusGeometry(.35,.075,12,40),w,0,.02,0);b.rotation.x=1.571;add(H,new T.SphereGeometry(.12,18,14),w,0,.4,0);for(const s of[-1,1]){add(H,box(.05,.34,.08,.025),fab('#4aa3e0'),s*.37,-.17,0);add(H,new T.SphereGeometry(.07,14,10),w,s*.37,-.36,0)}}
  if(hat==='pirate'){const m=std('#23242c',{roughness:.6}),au=std('#f2b92c',{metalness:.7,roughness:.3});add(H,new T.SphereGeometry(.35,32,16,0,6.3,0,1.571),m).scale.y=.8;const b=add(H,box(1,.34,.09,.045),m,0,.17,.24);b.rotation.x=-.12;const c=add(H,box(.8,.3,.09,.045),m,0,.17,-.26);c.rotation.x=.12;add(H,box(1.02,.045,.1,.02),au,0,.34,.22);add(H,new T.SphereGeometry(.075,16,12),fab('#ffffff'),0,.2,.29);for(const s of[-1,1])add(H,box(.24,.035,.03,.015),fab('#ffffff'),0,.11,.3).rotation.z=s*.5}
  if(hat==='lava'){const m=std('#2b2320',{roughness:.8}),f=std('#ff7a1a',{emissive:'#ff4a00',emissiveIntensity:1.6});add(H,new T.TorusGeometry(.34,.06,10,30),m,0,.03,0).rotation.x=1.571;for(let i=0;i<8;i++){const a=i*.785,h=i%2?.28:.44;const c=add(H,new T.ConeGeometry(.09,h,7),i%2?m:f,Math.sin(a)*.32,h/2+.04,Math.cos(a)*.32);c.rotation.set(Math.cos(a)*.2,0,-Math.sin(a)*.2)}}
  if(hat==='dragon'){const m=fab('#7b4fc9'),g=std('#f4c84a',{roughness:.4});add(H,new T.SphereGeometry(.39,32,16,0,6.3,0,1.571),m,0,-.02,0).scale.y=.95;add(H,box(.42,.14,.3,.06),m,0,.06,.36);for(const s of[-1,1]){add(H,new T.ConeGeometry(.07,.4,10),g,s*.2,.42,-.05).rotation.set(-.4,0,-s*.25);add(H,new T.SphereGeometry(.07,14,10),std('#ffffff'),s*.14,.25,.26);add(H,new T.SphereGeometry(.035,10,8),std('#15161a'),s*.14,.26,.32)}for(let i=0;i<4;i++)add(H,new T.ConeGeometry(.06,.18,4),g,0,.42-i*.13,-.12-i*.11).rotation.x=-.5-i*.3}
  /* limbs */
  for(const s of[-1,1]){const k=s<0?'R':'L';
    const a=J['a'+k]=piv(torso,s*.4,.6,0);add(a,box(.19,.4,.22,.08),top,0,-.15,0);const e=J['e'+k]=piv(a,0,-.33,0);add(e,box(.175,.26,.2,.07),mt?skin:top,0,-.1,0);add(e,box(.185,.06,.21,.025),dark,0,-.2,0);add(e,box(.165,.16,.19,.065),ch.style==='astro'||ch.style==='ninja'?dark:ch.suit?dark:skin,0,-.29,0);add(e,box(.06,.1,.07,.03),ch.style==='astro'||ch.style==='ninja'||ch.suit?dark:skin,-s*.06,-.27,.1);
    const l=J['l'+k]=piv(hips,s*.155,-.05,0);add(l,box(.25,.4,.29,.08),pants,0,-.16,0);const n=J['k'+k]=piv(l,0,-.35,0);add(n,box(.235,.34,.27,.07),pants,0,-.12,0);add(n,box(.26,.14,.4,.06),shoe,0,-.31,.05);add(n,box(.27,.045,.42,.02),ch.suit||mt?black:white,0,-.36,.05)}
  root.userData=J;return root}

/* joint poses for running, jumping, landing */
function pose(J,p,k=1){const z=(o,x=0,y=0,q=0)=>{if(!o)return;o.rotation.x=lerp(o.rotation.x,x,k);o.rotation.y=lerp(o.rotation.y,y,k);o.rotation.z=lerp(o.rotation.z,q,k)};
  z(J.torso,p.t||0,p.ty||0,p.tz||0);z(J.head,p.h||0,p.hy||0,p.hz||0);z(J.aL,p.aL||0,0,p.sL??.1);z(J.aR,p.aR||0,0,-(p.sR??.1));z(J.eL,p.eL??-.25);z(J.eR,p.eR??-.25);z(J.lL,p.lL||0);z(J.lR,p.lR||0);z(J.kL,p.kL||0);z(J.kR,p.kR||0);J.hips.position.y=lerp(J.hips.position.y,.78+(p.y||0),k)}

/* ---------- world ---------- */
export{T,V,rng,fbm,hash,tex,landMat,leafMat,crown,pineTop,tuft,boulder,wind,box,std,fab,buildHero,pose,SKY};
export function makeWorld(cv,{still}){
  const R=new T.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'high-performance'});
  R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1;R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;
  let ratio=Math.min(window.devicePixelRatio||1,TOUCH?1.4:1.75);R.setPixelRatio(ratio);
  const cam=new T.PerspectiveCamera(46,2,.1,900),pm=new T.PMREMGenerator(R);
  let sc=new T.Scene(),C=COURSES[0],P=[],D=[],n=8,step=0,seed=1,hero=null,env=null,envT=null,sky=null,sun=null,gems=[],liquid=null,parts=null,flag=null,conf=null,ground=0,moving=[];
  let look={char:'ace',shirt:null,hat:'none'},act=null,wob=-9,joy=-9,ct=V(),cp=V(),first=true,yaw=0,blink=2,time=0;
  const free=o=>o.traverse(x=>{if(x.geometry)x.geometry.dispose();if(x.material)[].concat(x.material).forEach(m=>{const keep=Object.values(texs);for(const k in m){const t=m[k];if(t&&t.isTexture&&k!=='envMap'&&!keep.includes(t))t.dispose()}if(m.uniforms)for(const k in m.uniforms){const t=m.uniforms[k].value;if(t&&t.isTexture&&!keep.includes(t))t.dispose()}m.dispose()});if(x.isInstancedMesh)x.dispose();if(x.isLight&&x.shadow&&x.shadow.map)x.shadow.dispose()});

  function route(stage){
    n=route.n;const loop=Math.min(2,(stage-1)/COURSES.length|0),k=1+loop*.14;P=[];let a=0,x=0,z=0;const y0=C.y(0);
    for(let i=0;i<=n;i++){P.push(V(x,y0+(C.y(i)-y0)*k,z));const g=C.gap*(1+loop*.06);x+=Math.sin(a)*g;z-=Math.cos(a)*g;a+=C.turn(i)*(loop%2?-1:1)}
    D=P.map((p,i)=>{const q=P[Math.min(n,i+1)],o=P[Math.max(0,i-1)];return V().subVectors(i<n?q:p,i<n?p:o).setY(0).normalize()});ground=C.sea?90:0}
  const near=(x,z)=>{let d=1e9;for(let i=0;i<n;i++){const a=P[i],b=P[i+1],dx=b.x-a.x,dz=b.z-a.z,t=clamp(((x-a.x)*dx+(z-a.z)*dz)/(dx*dx+dz*dz),0,1);d=Math.min(d,Math.hypot(x-a.x-dx*t,z-a.z-dz*t))}return d};
  function land(x,z){const d=near(x,z),s=seed*13.7,m=ss(d,9,62);let h=fbm(x*.045+s,z*.045)*2.4*(.5+m)-1.1;
    if(C.mesa){const q=clamp(fbm(x*.022+s,z*.022,3)*1.7+.55,0,1);h+=m*C.amp*(Math.floor(q*4)+ss(q*4%1,.55,.95))/4+ss(d,8,14)*.8}
    else if(C.peaks){const q=1-Math.abs(fbm(x*.017+s,z*.017,5))*2.1;h+=m*C.amp*Math.max(0,q)**1.7}
    else if(C.crater){h+=m*C.amp*.6*(fbm(x*.02+s,z*.02,3)+.3);const cx=Math.round(x/26)*26+hash(Math.round(x/26),Math.round(z/26),1)*8-4,cz=Math.round(z/26)*26+hash(Math.round(x/26),Math.round(z/26),2)*8-4,r=Math.hypot(x-cx,z-cz)/7;h+=r<1?-2.2+r*r*3.2:Math.max(0,1-(r-1)*2.2)}
    else h+=m*C.amp*(fbm(x*.018+s,z*.018,5)+.42)+ss(d,7,15)*2.4;
    return h}

  function build(stage,steps,at){
    if(pal)pal.m.removeFromParent();free(sc);sc=new T.Scene();C=courseOf(stage);seed=stage;route.n=steps;route(stage);step=at;gems=[];moving=[];act=null;first=true;const r=rng(stage*77+5);
    const mid=P.reduce((a,b)=>a.add(b),V()).divideScalar(P.length),dir=V(...C.dir).normalize();
    /* sky and light */
    const lin=c=>new T.Color(c);sky=new T.Mesh(new T.SphereGeometry(600,48,32),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,fog:false,uniforms:{top:{value:lin(C.top)},hor:{value:lin(C.hor)},sun:{value:lin(C.sun)},dir:{value:dir},cl:{value:C.cloud},st:{value:C.stars?1:0},t:{value:0}},vertexShader:'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:SKY}));
    if(envT)envT.dispose();{const e=new T.Scene();e.add(sky);const fl=new T.Mesh(new T.CircleGeometry(500,24),new T.MeshBasicMaterial({color:lin(C.lava?'#7a2408':C.sea?'#e9cdb8':C.ground==='snow'?'#c3d0de':C.ground==='sand'?'#a8704a':C.moon?'#3a3a3e':'#4c5a38')}));fl.rotation.x=-1.571;fl.position.y=-30;e.add(fl);envT=pm.fromScene(e,.02,.1,1200);env=envT.texture;fl.geometry.dispose();fl.material.dispose()}
    sc.add(sky);sc.environment=env;sc.environmentIntensity=C.moon?.5:C.lava?1.1:.75;sc.fog=new T.FogExp2(C.hor,C.fog);
    sun=new T.DirectionalLight(C.sun,C.power);sun.castShadow=true;sun.shadow.mapSize.set(SHADOW,SHADOW);Object.assign(sun.shadow.camera,{left:-15,right:15,top:15,bottom:-15,near:1,far:90});sun.shadow.bias=-.0004;sun.shadow.normalBias=.03;sun.userData.d=dir;sc.add(sun,sun.target);
    if(C.lava)sc.add(new T.HemisphereLight('#8a5a5a','#ff6a24',2));if(C.moon)sc.add(new T.HemisphereLight('#7f93c0','#4a4a50',.55));
    /* land */
    if(!C.sea){const S=330,q=170,g=new T.PlaneGeometry(S,S,q,q);g.rotateX(-1.571);const p=g.attributes.position;for(let i=0;i<p.count;i++){const x=Math.sign(p.getX(i))*Math.pow(Math.abs(p.getX(i))/165,1.35)*165+mid.x,z=Math.sign(p.getZ(i))*Math.pow(Math.abs(p.getZ(i))/165,1.35)*165+mid.z;p.setXYZ(i,x,land(x,z),z)}g.computeVertexNormals();const m=new T.Mesh(g,landMat(C.kind==='ruin'?{...C,rock:'rock',rt:'#7a7a68'}:C.moon?{...C,rock:'rock',rt:'#77777c'}:C,{scale:.17}));m.receiveShadow=true;sc.add(m)}
    /* water or lava */
    if(C.water||C.lava){const g=new T.PlaneGeometry(330,330);g.rotateX(-1.571);const L=C.lava,m=L?new T.MeshStandardMaterial({color:'#000',emissive:'#fff',emissiveMap:tex('lava.jpg'),emissiveIntensity:1.7,roughness:.6}):new T.MeshPhysicalMaterial({color:C.water,roughness:.06,metalness:.05,transparent:true,opacity:.86});
      m.onBeforeCompile=s=>{s.uniforms.uT=wind;s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vQ;').replace('#include <begin_vertex>','#include <begin_vertex>\nvQ=(modelMatrix*vec4(position,1.)).xyz;');
        s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vQ;uniform float uT;float wh(vec2 p){float s=0.;for(int i=0;i<5;i++){float f=float(i);vec2 d=vec2(cos(f*2.4),sin(f*2.4));s+=sin(dot(p,d)*(1.+f*.85)+uT*(1.+f*.33)+f*1.7+sin(dot(p,d.yx)*.8+f))/(1.6+f);}return s;}');
        if(L)s.fragmentShader=s.fragmentShader.replace('#include <emissivemap_fragment>','vec2 q=vQ.xz*.085+vec2(sin(vQ.z*.2+uT*.22),cos(vQ.x*.2+uT*.18))*.05;totalEmissiveRadiance*=pow(texture2D(emissiveMap,q+uT*.004).rgb,vec3(1.25))*(1.+.25*sin(uT*.9+vQ.x*.3));');
        else s.fragmentShader=s.fragmentShader.replace('#include <normal_fragment_maps>','{vec2 e=vec2(.05,0.);float a=wh(vQ.xz),k=.045/(1.+length(vViewPosition)*.03);vec3 wn=normalize(vec3(-(wh(vQ.xz+e)-a)/.05*k,1.,-(wh(vQ.xz+e.yx)-a)/.05*k));normal=normalize((viewMatrix*vec4(wn,0.)).xyz);}')};
      m.customProgramCacheKey=()=>'liq'+!!L;liquid=new T.Mesh(g,m);liquid.position.set(mid.x,L?.1:-.25,mid.z);liquid.receiveShadow=!L;sc.add(liquid)}
    /* blocks to jump on */
    const mat=landMat(C,{scale:.42,pad:1}),wood=C.kind==='log'&&new T.MeshStandardMaterial({map:tex('wood.jpg'),roughness:.85}),bark=wood&&landMat({...C,ground:'rock',rock:'rock',gt:'#6b4c34',rt:'#6b4c34'},{scale:.8});
    const put=(g,m,p,x=0,y=0,z=0)=>{const o=new T.Mesh(g,m);o.position.set(p.x+x,p.y+y,p.z+z);o.castShadow=o.receiveShadow=true;sc.add(o);solid.push(o);return o};solid=[];views=[];placed=false;floor=C.sea?()=>-1e9:land;
    P.forEach((p,i)=>{const last=i===n,h=p.y-ground+3,w=(last?1.95:1.42)*(1-Math.min(.16,(stage-1)*.01));
      if(C.kind==='log'){const g=pillar(w*.92,h,i*3.1+seed,{rough:.05,taper:.012});put(g,bark,p,0,-.06,0);const t=put(new T.CylinderGeometry(w*.86,w*.9,.1,40),wood,p,0,-.04,0);t.rotation.y=i;for(let k=0;k<3;k++){const e=put(new T.TorusGeometry(w*(.25+k*.22),.012,5,40),bark,p,0,.012,0);e.rotation.x=1.571;e.castShadow=false}}
      else if(C.kind==='ruin'){put(box(w*2,.5,w*2,.09),mat,p,0,-.25,0).rotation.y=i*.6;put(box(w*1.55,h,w*1.55,.1),mat,p,0,-.5-h/2,0).rotation.y=i*.6;for(let y=2.6;y<h-1;y+=2.6)put(box(w*1.8,.32,w*1.8,.08),mat,p,0,-y-.3,0).rotation.y=i*.6}
      else if(C.kind==='basalt'){for(let k=0;k<19;k++){const ring=k?k<7?1:2:0,a=ring===1?(k-1)/6*6.283:(k-7)/12*6.283,q=ring*.62*(ring===2&&k%2?.9:1),dn=ring<2?0:r()*1.6+.25,m=put(new T.CylinderGeometry(.36,.38,h,6),mat,p,Math.cos(a)*q,-h/2-dn,Math.sin(a)*q);m.rotation.y=.52}}
      else if(C.kind==='pad'){put(new T.CylinderGeometry(w*1.05,w*.95,.3,8),mat,p,0,-.15,0).rotation.y=.39;put(new T.CylinderGeometry(.3,.42,h,16),mat,p,0,-.3-h/2,0);const e=put(new T.TorusGeometry(w*1.03,.045,8,8),std('#5fd4ff',{emissive:'#29b8ff',emissiveIntensity:2.4}),p,0,-.16,0);e.rotation.set(1.571,0,.39+.3927*0);put(new T.CylinderGeometry(w*.62,.35,.7,8),mat,p,0,-.62,0)}
      else put(pillar(w,C.sea?4.2+r()*2:h,i*3.1+seed,{isle:C.sea,strata:C.mesa,taper:C.mesa?.018:.022}),mat,p);
      if(i&&!last||i===n&&0){const g=new T.Mesh(new T.OctahedronGeometry(.27,0),new T.MeshPhysicalMaterial({color:'#ffb514',emissive:'#ff8a00',emissiveIntensity:.35,roughness:.04,metalness:.15,clearcoat:1,flatShading:true}));g.scale.y=1.35;g.position.set(p.x,p.y+1.05,p.z);g.castShadow=true;g.visible=i>step;g.userData={i,y:p.y+1.05};sc.add(g);gems.push(g)}});
    /* finish flag */
    {const p=P[n],q=D[n],sx=-q.z,sz=q.x;const pole=put(new T.CylinderGeometry(.045,.055,3.4,16),std('#dfe3e8',{metalness:.8,roughness:.3}),p,sx*1.05+q.x*.5,1.7,sz*1.05+q.z*.5);put(new T.SphereGeometry(.09,16,12),std('#f2b92c',{metalness:1,roughness:.2}),p,sx*1.05+q.x*.5,3.45,sz*1.05+q.z*.5);
      const c=document.createElement('canvas');c.width=192;c.height=128;const g=c.getContext('2d');for(let y=0;y<4;y++)for(let x=0;x<6;x++){g.fillStyle=(x+y)%2?'#15161a':'#f7f7f5';g.fillRect(x*32,y*32,32,32)}const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;const fg=new T.PlaneGeometry(1.5,1,18,8);fg.translate(.75,0,0);flag=new T.Mesh(fg,new T.MeshStandardMaterial({map:t,side:T.DoubleSide,roughness:.8}));flag.castShadow=true;flag.position.set(pole.position.x,p.y+2.85,pole.position.z);flag.rotation.y=Math.atan2(-q.x,-q.z)+Math.PI;sc.add(flag)}
    /* plants, stones */
    const M=new T.Matrix4(),Q=new T.Quaternion(),E=new T.Euler();
    const inst=(g,m,L,cast=true)=>{if(!L.length)return;const o=new T.InstancedMesh(g,m,L.length);L.forEach(([x,y,z,s,ry,rx=0,sy=s],i)=>o.setMatrixAt(i,M.compose(V(x,y,z),Q.setFromEuler(E.set(rx,ry,0)),V(s,sy,s))));o.castShadow=cast;o.receiveShadow=true;o.frustumCulled=false;sc.add(o)};
    const slope=(x,z)=>Math.hypot(land(x+.7,z)-land(x-.7,z),land(x,z+.7)-land(x,z-.7))/1.4;
    const spot=(lo,hi,min)=>{for(let k=0;k<14;k++){const p=P[r()*P.length|0],a=r()*6.283,d=lo+r()*r()*(hi-lo),x=p.x+Math.cos(a)*d,z=p.z+Math.sin(a)*d;if(near(x,z)<lo)continue;const y=land(x,z);if(y<min||slope(x,z)>.75)continue;return[x,y,z]}};
    if(!C.sea){const S=[];for(let i=0;i<70;i++){const q=spot(3.4,60,-3);if(q)S.push([q[0],q[1],q[2],.25+r()*r()*1.9,r()*6,r()*.5])}inst(boulder(seed),landMat(C.kind==='ruin'?{...C,rock:'rock',rt:'#8a8a78'}:C.moon?{...C,rock:'rock',rt:'#88888e'}:C,{scale:.35}),S);
      if(C.trees){const A=[];for(let i=0;i<(C.dense?210:150);i++){const q=spot(C.dense?6.5:8.5,80,.35);if(q)A.push([q[0],q[1]-.1,q[2],(C.trees==='pine'?1.5:1.15)+r()*1.1,r()*6])}
        const pine=C.trees==='pine',tr=new T.CylinderGeometry(pine?.05:.12,pine?.15:.24,pine?4.6:3,9);tr.translate(0,pine?2.2:1.4,0);inst(tr,landMat({...C,ground:'rock',rock:'rock',gt:'#6e5440',rt:'#6e5440'},{scale:.9}),A);
        inst(pine?pineTop():crown(),leafMat(C.trees,C.snowy?'#dfe8ea':pine?'#c4d6b4':C.dense?'#cfe6a0':'#ffffff',C.snowy),A)}
      if(C.grass){const G=[];for(let i=0;i<2600*C.grass;i++){const q=spot(2.5,34,0);if(q)G.push([q[0],q[1]-.03,q[2],1.2+r()*1.5,r()*6])}inst(tuft(),leafMat('tuft','#d6e8b0'),G,false)}}
    if(C.grass&&C.kind!=='log'){const G=[];P.forEach((p,i)=>{for(let k=0;k<34;k++){const a=r()*6.283,d=.72+r()*.55;if(C.kind==='ruin'&&k>9)break;G.push([p.x+Math.cos(a)*d,p.y-.03,p.z+Math.sin(a)*d,.42+r()*.42,r()*6])}});inst(tuft(),leafMat('tuft','#e2f0bc'),G,false)}
    if(C.sea){/* sea of cloud, and far islands */
      const g=new T.PlaneGeometry(1,1),m=new T.MeshBasicMaterial({map:tex('cloud.webp',1,1),transparent:true,depthWrite:false,color:'#ffe9dc',opacity:.8,fog:true});for(let i=0;i<150;i++){const s=new T.Sprite(new T.SpriteMaterial({map:tex('cloud.webp',1,1),transparent:true,depthWrite:false,opacity:.9,color:new T.Color('#ffc9b4').lerp(new T.Color('#fff'),r())}));const a=r()*6.283,d=12+r()*190;s.position.set(mid.x+Math.cos(a)*d,103+r()*9-d*.03,mid.z+Math.sin(a)*d);s.scale.set(34+r()*46,15+r()*16,1);sc.add(s);moving.push([s,.12+r()*.25])}g.dispose();m.dispose();
      const A=[];for(let i=0;i<16;i++){const a=r()*6.283,d=26+r()*75,x=mid.x+Math.cos(a)*d,z=mid.z+Math.sin(a)*d,y=112+r()*32,w=2.5+r()*6;put(pillar(w,w*1.9,i*5+2,{isle:1}),mat,V(x,y,z)).castShadow=false;for(let k=0;k<w*1.2;k++){const b=r()*6.283,e=r()*w*.65;A.push([x+Math.cos(b)*e,y-.1,z+Math.sin(b)*e,.7+r()*.7,r()*6])}}
      const tr=new T.CylinderGeometry(.12,.24,3,9);tr.translate(0,1.4,0);inst(tr,landMat({...C,ground:'rock',gt:'#6e5440',rt:'#6e5440'},{scale:.9}),A,false);inst(crown(),leafMat('leaf','#f0f0b0'),A,false)}
    if(C.moon){const c=document.createElement('canvas');c.width=512;c.height=256;const g=c.getContext('2d'),I=g.createImageData(512,256);for(let y=0;y<256;y++)for(let x=0;x<512;x++){const a=x/512*6.283,u=y/256*3.1416,X=Math.sin(u)*Math.cos(a),Y=Math.cos(u),Z=Math.sin(u)*Math.sin(a);let h=0,q=.5,f=1.7;for(let k=0;k<5;k++){h+=q*noise(X*f+3,Y*f+1,Z*f);f*=2;q*=.5}let cl=0;q=.5;f=2.6;for(let k=0;k<5;k++){cl+=q*noise(X*f+9,Y*f*1.7,Z*f+4);f*=2;q*=.5}cl=ss(cl,.05,.4);let b=h>.06?(Math.abs(Y)>.82?[235,240,245]:h>.3?[126,108,74]:[62,104,52]):[18,58,120];if(Math.abs(Y)>.93)b=[238,243,248];const o=(y*512+x)*4;for(let k=0;k<3;k++)I.data[o+k]=b[k]*(1-cl)+248*cl;I.data[o+3]=255}g.putImageData(I,0,0);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;const e=new T.Mesh(new T.SphereGeometry(38,48,32),new T.MeshStandardMaterial({map:t,roughness:.7,fog:false,envMapIntensity:0}));const d=V().subVectors(P[n],P[0]).normalize();e.position.copy(P[0]).add(V(d.x*300-d.z*60,95,d.z*300+d.x*60));sc.add(e);moving.push([e,0,.02])}
    /* drifting snow, sparks or fireflies */
    parts=null;if(C.fall){const N=C.fall==='snow'?900:C.fall==='ember'?260:140,a=new Float32Array(N*3);for(let i=0;i<N*3;i++)a[i]=(r()-.5)*(i%3===1?16:30);const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(a,3));const c=document.createElement('canvas');c.width=c.height=32;const x=c.getContext('2d'),q=x.createRadialGradient(16,16,0,16,16,16);q.addColorStop(0,'#fff');q.addColorStop(.4,'rgba(255,255,255,.7)');q.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=q;x.fillRect(0,0,32,32);parts=new T.Points(g,new T.PointsMaterial({map:new T.CanvasTexture(c),size:C.fall==='snow'?.09:C.fall==='ember'?.08:.11,transparent:true,depthWrite:false,color:C.fall==='snow'?'#fff':C.fall==='ember'?new T.Color(5,1.6,.3):new T.Color(3,3,.9),blending:C.fall==='snow'?T.NormalBlending:T.AdditiveBlending,fog:false}));parts.frustumCulled=false;sc.add(parts)}
    /* confetti */
    {const g=new T.PlaneGeometry(.09,.14);conf=new T.InstancedMesh(g,new T.MeshStandardMaterial({side:T.DoubleSide,roughness:.4}),130);conf.visible=false;conf.frustumCulled=false;const cs=['#ffc21a','#ef4444','#22c55e','#3b82f6','#ec4899'];for(let i=0;i<130;i++)conf.setColorAt(i,new T.Color(cs[i%5]));sc.add(conf)}
    dress();cv.dataset.course=C.name}
  function dress(){if(hero){sc.remove(hero);free(hero)}hero=buildHero(CHARS.find(c=>c.id===look.char)||CHARS[0],look.shirt,look.hat);yaw=Math.atan2(D[step].x,D[step].z);hero.rotation.y=yaw;hero.position.copy(P[step]);sc.add(hero)}

  function size(){const w=cv.clientWidth,h=cv.clientHeight;if(!w||!h)return;R.setPixelRatio(ratio);R.setSize(w,h,false);cam.aspect=w/h;cam.fov=w/h<1.25?56:46;cam.updateProjectionMatrix()}
  const ro=new ResizeObserver(size);ro.observe(cv);

  let last=0,slow=0,cnt=0;const W3=V();
  let paused=false,pal=null;
  /* drop sharpness on slow devices */
  function perf(raw){if(raw<.5){slow+=raw;if(++cnt===50){if(slow/50>.034&&ratio>.7){ratio=Math.max(.7,ratio*.8);if(ratio<1&&sun)sun.shadow.mapSize.set(1024,1024);size()}slow=cnt=0}}}
  /* pick a camera angle for each step with no rock between the camera and the player */
  let placed=false,solid=[],views=[],floor=()=>-1e9;const RC=new T.Raycaster(),VW=[[1,1,0],[-1,1,0],[1,.8,.7],[-1,.8,.7],[1.5,.7,.4],[-1.5,.7,.4],[1,.8,2.2],[-1,.8,2.2],[.3,.7,3],[-.3,.7,3],[.6,.45,2.4],[-.6,.45,2.4],[.2,.4,4.5],[1.5,.35,.3],[-1.5,.35,.3],[1.7,.1,.2],[-1.7,.1,.2],[1.3,.2,1.5],[-1.3,.2,1.5],[1.6,-.3,.4],[-1.6,-.3,.4]];
  function hits(a,b){const d=b.clone().sub(a),l=d.length();RC.set(a,d.divideScalar(l));RC.near=0;RC.far=l;return RC.intersectObjects(solid,false).length>0}
  function eye(i,p,v){const dv=D[i],wide=cam.aspect>1.25,back=(wide?5.4:6.2)*v[1],side=2.15*v[0],rise=P[Math.min(n,i+1)].y-P[i].y;return V(p.x-dv.x*back+dv.z*side,Math.max(ground-90+.9,p.y+2.35-Math.max(0,rise)*.18+Math.max(0,-rise)*.12+v[2]),p.z-dv.z*back-dv.x*side)}
  function clear(i,p,v,ahead){const e=eye(i,p,v),h=V(p.x,p.y+1.1,p.z),dv=D[i];if(e.y<floor(e.x,e.z)+.5)return 0;for(const q of[0,-.6,.6])if(hits(h,V(e.x-dv.z*q,e.y,e.z+dv.x*q)))return 0;if(ahead&&hits(V(ahead.x,ahead.y+.7,ahead.z),e))return .5;return 1}
  function view(i){const k=i*2+(cam.aspect>1.25?1:0);if(views[k])return views[k];if(!placed){placed=true;for(const o of solid)o.updateMatrixWorld(true)}let best=VW[0],bc=1e9;const b=P[Math.min(n,i+1)],m=V((P[i].x+b.x)/2,Math.max(P[i].y,b.y)+1,(P[i].z+b.z)/2);
    VW.forEach((v,j)=>{if(bc<=j*.3)return;const c=j*.3+(1-clear(i,P[i],v,b))*20+(1-clear(i,m,v))*4+(1-clear(i,b,v))*6;if(c<bc){bc=c;best=v}});return views[k]=best}
  function tick(ms){requestAnimationFrame(tick);if(paused||document.hidden||!hero||!cv.clientWidth)return;const raw=(ms-last)/1000;last=ms;const dt=Math.min(.05,Math.max(.001,raw));time+=dt;const t=wind.value=time,J=hero.userData;
    perf(raw);
    let pos=P[step],K=1-Math.exp(-dt*12);
    if(act){const q=Math.min(1,(performance.now()-act.t0)/act.ms),a=P[act.a],b=P[act.b],dv=D[act.a],want=Math.atan2(dv.x,dv.z);
      const run=.2,crouch=.3,air=.82;let u=0,y=a.y;const edge=.17;
      if(q<run){u=edge*(q/run)*.8;const s=Math.sin(q/run*Math.PI*3);pose(J,{t:.25,aL:s,aR:-s,eL:-1.2,eR:-1.2,lL:-s*.9,lR:s*.9,kL:.5+s*.4,kR:.5-s*.4,y:Math.abs(s)*.03},.6)}
      else if(q<crouch){u=edge*(.8+.2*(q-run)/(crouch-run));pose(J,{t:.55,h:-.35,aL:1.1,aR:1.1,lL:-.95,lR:-.95,kL:1.35,kR:1.35,y:-.17},.45)}
      else if(q<air){const f=(q-crouch)/(air-crouch);u=lerp(edge,1,f);const top=Math.max(a.y,b.y)+(C.moon?2.4:1.35),A=2*(a.y-top)*1,h1=Math.sqrt(top-a.y),h2=Math.sqrt(top-b.y),pk=h1/(h1+h2),e=(f-pk)*(h1+h2);y=top-e*e;
        if(f<.45)pose(J,{t:-.05,aL:-2.7,aR:-2.7,sL:.35,sR:.35,eL:-.2,eR:-.2,lL:-.95,lR:.45,kL:1.15,kR:.6},.3);else pose(J,{t:.15,h:.1,aL:-1.7,aR:-1.7,sL:.75,sR:.75,lL:-.75,lR:-.55,kL:.45,kR:.35},.16);J.face('wow')}
      else{u=1;y=b.y;const f=(q-air)/(1-air),s=Math.sin(Math.min(1,f*1.3)*Math.PI);pose(J,{t:.5*s,h:-.3*s,aL:-.5*s,aR:-.5*s,sL:.1+.6*s,sR:.1+.6*s,lL:-.85*s,lR:-.85*s,kL:1.25*s,kR:1.25*s,y:-.15*s},.5);J.face('ok')}
      pos=W3.set(lerp(a.x,b.x,u),y,lerp(a.z,b.z,u));yaw+=Math.atan2(Math.sin(want-yaw),Math.cos(want-yaw))*Math.min(1,dt*14);
      for(const g of gems)if(g.userData.i===act.b&&q>.74)g.userData.got=g.userData.got||t;
      if(q>=1){act=null;pos=P[step]}}
    else{const dv=D[step],want=Math.atan2(dv.x,dv.z),w=t-wob,c=t-joy,df=Math.atan2(Math.sin(want-yaw),Math.cos(want-yaw));
      if(joy>=0){yaw+=df*Math.min(1,dt*5);const s=Math.sin(c*9);pose(J,{aL:-2.8+s*.25,aR:-2.8-s*.25,sL:.35,sR:.35,eL:-.3,eR:-.3,lL:-.2-Math.abs(s)*.3,lR:-.2-Math.abs(s)*.3,kL:.4*(1-Math.abs(s)),kR:.4*(1-Math.abs(s)),y:Math.abs(s)*.22-.03,tz:s*.08},K);J.face('ok')}
      else{yaw+=df*Math.min(1,dt*5);const b=Math.sin(t*2.1);
        if(w<1){const f=1-w,s=Math.sin(w*19);pose(J,{t:.15*s*f,tz:.32*s*f,aL:-1.4*f+s*.6*f,aR:-1.4*f-s*.6*f,sL:.1+1.2*f,sR:.1+1.2*f,lL:-.3*s*f,lR:.3*s*f,kL:.25*f,kR:.25*f},.5);J.face(w<.7?'wow':'ok')}
        else{pose(J,{t:b*.015,h:Math.sin(t*.7)*.05,hy:Math.sin(t*.43)*.35,aL:b*.05,aR:-b*.05,sL:.1+b*.02,sR:.1+b*.02,y:-.004+b*.006},K);blink-=dt;if(blink<0){J.face('shut');if(blink<-.13){J.face('ok');blink=2+Math.random()*3}}}}}
    if(J.tail)J.tail.rotation.set(Math.sin(t*2)*.08+(act?-.5:0),Math.sin(t*2.6)*.16,0);
    hero.position.copy(pos);hero.rotation.y=yaw;
    if(pal){const m=pal.m;if(m.parent!==sc)sc.add(m);const c=Math.cos(yaw),q=Math.sin(yaw);m.position.set(pos.x+c*.78-q*.25,pos.y,pos.z-q*.78-c*.25);m.rotation.y=yaw;pal.live(m,t,act?1:0)}
    for(const g of gems){const d=g.userData;if(!g.visible)continue;g.rotation.y=t*1.6+d.i;g.position.y=d.y+Math.sin(t*2+d.i)*.07;if(d.got){const f=(t-d.got)/.45;g.position.y+=f*1.4;g.rotation.y+=f*12;g.scale.set(1-f,1.35*(1-f),1-f);if(f>=1)g.visible=false}}
    if(flag){const p=flag.geometry.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i);p.setZ(i,Math.sin(x*4-t*5+p.getY(i))*.1*x)}p.needsUpdate=true;flag.geometry.computeVertexNormals()}
    for(const[o,v,ry]of moving){o.position.x+=v*dt;if(ry)o.rotation.y+=ry*dt}
    if(parts){const a=parts.geometry.attributes.position,k=C.fall;parts.position.copy(hero.position);for(let i=0;i<a.count;i++){let y=a.getY(i)+(k==='snow'?-1.1:k==='ember'?1.3:.12*Math.sin(t+i))*dt*(.6+i%7*.12);if(y<-8)y=8;if(y>8)y=-8;a.setY(i,y);a.setX(i,a.getX(i)+Math.sin(t*.8+i)*dt*.35)}a.needsUpdate=true}
    if(conf.visible){const m=new T.Matrix4(),e=new T.Euler(),q=new T.Quaternion(),c=t-joy,o=P[n];for(let i=0;i<130;i++){const a=hash(i,1,1)*6.283,s=1+hash(i,2,1)*2.2,v=5+hash(i,3,1)*3.5,l=1-Math.exp(-c*1.6);m.compose(V(o.x+Math.cos(a)*s*l*1.5,Math.max(o.y+.03,o.y+1+v*l*.8-c*c*.75),o.z+Math.sin(a)*s*l*1.5),q.setFromEuler(e.set(c*5+i,c*4+i,i)),V(1,1,1));conf.setMatrixAt(i,m)}conf.instanceMatrix.needsUpdate=true}
    /* chase camera: behind, above, off to one side, looking at the next block */
    const dv=D[act?act.a:step],nx=P[Math.min(n,step+1)],sx=-dv.z,sz=dv.x,wide=cam.aspect>1.25,vw=view(act?act.a:step),back=joy>=0?-4.6:(wide?5.4:6.2)*vw[1],side=joy>=0?1.4:2.15*vw[0],rise=nx.y-P[step].y;
    const tp=V(pos.x-dv.x*back-sx*side,Math.max(ground-90+.9,lerp(pos.y,Math.max(pos.y,P[step].y),.5)+(joy>=0?1.7:2.35-Math.max(0,rise)*.18+Math.max(0,-rise)*.12+vw[2])),pos.z-dv.z*back-sz*side);
    const tl=V(pos.x+dv.x*(joy>=0?0:2.2)+sx*(joy>=0?0:.35),pos.y+(joy>=0?1.05:.95+clamp(rise,-3,4)*.3),pos.z+dv.z*(joy>=0?0:2.2)+sz*(joy>=0?0:.35));tp.y+=Math.sin(t*.5)*.05;
    const k=first||still.matches?1:1-Math.exp(-dt*3.4);cp.lerp(tp,k);ct.lerp(tl,k);first=false;cam.position.copy(cp);cam.lookAt(ct);
    sky.position.copy(cam.position);sky.material.uniforms.t.value=t;sun.target.position.copy(hero.position);sun.position.copy(hero.position).addScaledVector(sun.userData.d,45);
    R.render(sc,cam)}
  requestAnimationFrame(tick);

  /* small portraits for the shop */
  let R2=null,s2,c2,r2t=0;const drop2=()=>{if(R2){R2.dispose();R2.forceContextLoss();R2=null}};function shot(l,w,h){clearTimeout(r2t);r2t=setTimeout(drop2,5000);if(!R2){const c=document.createElement('canvas');R2=new T.WebGLRenderer({canvas:c,antialias:true,alpha:true,preserveDrawingBuffer:true});R2.toneMapping=T.ACESFilmicToneMapping;s2=new T.Scene();const a=new T.DirectionalLight('#fff4e2',3);a.position.set(2,3,4);const b=new T.DirectionalLight('#a8cfff',1.6);b.position.set(-3,2,-2);s2.add(a,b,new T.HemisphereLight('#fff','#9fb0c8',1.7));c2=new T.PerspectiveCamera(26,1,.1,30)}
    const o=l.obj||buildHero(CHARS.find(c=>c.id===l.char)||CHARS[0],l.shirt,l.hat);o.rotation.y=l.turn??-.4;if(!l.obj)pose(o.userData,{aL:-.15,aR:.1,sL:.16,sR:.16,lL:.06,lR:-.06});s2.add(o);R2.setPixelRatio(2);R2.setSize(w,h,false);c2.aspect=w/h;if(l.obj){c2.position.set(0,1,3);c2.lookAt(0,.5,0)}else{c2.position.set(0,1.45,l.bust?3.7:6.6);c2.lookAt(0,l.bust?1.72:1.24,0)}c2.updateProjectionMatrix();R2.render(s2,c2);const u=R2.domElement.toDataURL();s2.remove(o);free(o);return u}

  return{audit(){let t=performance.now();const o=[];for(let i=0;i<=n;i++){const v=view(i);o.push([i,VW.indexOf(v),clear(i,P[i],VW[0],P[Math.min(n,i+1)]),clear(i,P[i],v,P[Math.min(n,i+1)]),clear(i,P[Math.min(n,i+1)],v)])}return[C.name,Math.round(performance.now()-t),o]},build,shot,R,cam,perf,pm,free,size,clear(){if(!hero)return;if(pal)pal.m.removeFromParent();free(sc);sc=new T.Scene();hero=sky=sun=liquid=parts=flag=conf=null;gems=[];moving=[];solid=[];views=[];act=null;if(envT)envT.dispose();env=envT=null;R.renderLists.dispose()},pause(b){paused=b;if(!b)first=true},buddy(b){if(pal)pal.m.removeFromParent();pal=b},
    jump(a,b,ms){step=b;act={a,b,ms:C.moon?ms*1.12:ms,t0:performance.now()};joy=-9},
    wobble(){wob=time},cheer(){joy=time;conf.visible=true},calm(){joy=-9;if(conf)conf.visible=false},
    skin(l){look={...look,...l};if(P.length)dress()},
    height:i=>Math.round(P[i]?P[i].y+(C.sea?0:.2):0),name:()=>C.name,
    info:()=>({calls:R.info.render.calls,tri:R.info.render.triangles,ratio})}
}
