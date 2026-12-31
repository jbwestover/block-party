/* The 18 dinosaurs that hatch in Dino Egg Dash. dino(id,h) gives one that is h tall, with userData.live(t,moving). */
import {T,box,std,fab} from './world.js';
import {kit,trike,rex,neck,raptor} from './dinos.js';
const cone=(r,h,n=4)=>new T.ConeGeometry(r,h,n),PI=Math.PI;
const on=(o,g,m,x,y,z,rx=0,ry=0,rz=0)=>{const q=new T.Mesh(g,m);q.position.set(x,y,z);q.rotation.set(rx,ry,rz);q.castShadow=q.receiveShadow=true;o.add(q);return q};
/* a plant eater on four legs: the body the plated, armored and crested ones share */
function walker(c,c2,o={}){const K=kit(),{G,add,piv,eye}=K,m=fab(c),d=fab(c2),bel=fab('#f0e6c4'),B=piv(G,0,0,0),L=[],w=o.w||.7,hh=o.h||.6;
  add(B,box(w,hh,1.15,.2),m,0,.72,-.1);add(B,box(w*.72,.2,.9,.09),bel,0,.72-hh/2+.02,-.08);for(const s of[-1,1])for(const z of[.28,-.48]){const l=piv(B,s*w*.32,.5,z);add(l,box(.22,.5,.24,.07),m,0,-.22,0);add(l,box(.24,.08,.28,.03),d,0,-.46,.03);L.push(l)}
  const h=piv(B,0,o.hy||.78,.55);add(h,box(.36,.34,.44,.11),m,0,.06,.16);add(h,box(.26,.2,.26,.08),bel,0,0,.42);for(const s of[-1,1])eye(h,s*.13,.15,.35,.06);
  const t=piv(B,0,.76,-.66);let q=t;for(let i=0;i<4;i++){add(q,box(.36-i*.08,.32-i*.07,.34,.09),m,0,0,-.13);q=piv(q,0,-.03,-.26)}
  G.userData.live=(t0,mv)=>{const w2=mv?11:2.2;B.position.y=Math.abs(Math.sin(t0*w2*.5))*(mv?.1:.02);h.rotation.set(Math.sin(t0*1.2)*.08,Math.sin(t0*.7)*.28,0);t.rotation.y=Math.sin(t0*2.2)*.3;L.forEach((l,i)=>l.rotation.x=mv?Math.sin(t0*w2+(i%3?0:PI))*.55:0)};
  return{...K,B,h,t,tip:q,m,d,bel}}
function stego(){const k=walker('#6fae4a','#4a7a32',{h:.72});const p=fab('#f08a3c');for(let i=0;i<6;i++)for(const s of[-1,1]){const z=.4-i*.2,y=1.16-Math.abs(i-2.2)*.05,r=.24-Math.abs(i-2.2)*.035,q=on(k.B,cone(r,r*2).rotateY(PI/4),p,s*.1,y+r*.5,z,0,0,s*-.16);q.scale.x=.3}for(const s of[-1,1])for(const z of[-.02,-.16])on(k.tip,cone(.05,.34,8),std('#f5ecd2'),s*.14,.12,z+.12,0,0,s*-1);return k.G}
function ankylo(){const k=walker('#b08a4e','#7a5c30',{w:1,h:.5,hy:.7}),sp=std('#f3e4bd',{roughness:.5});for(let i=0;i<5;i++)for(let j=-1;j<=1;j++)on(k.B,box(.22,.12,.18,.05),k.d,j*.3,1.0-Math.abs(j)*.04,.32-i*.22);for(let i=0;i<5;i++)for(const s of[-1,1])on(k.B,cone(.07,.26,8),sp,s*.56,.76,.32-i*.22,0,0,s*-1.571);for(const s of[-1,1])on(k.h,cone(.05,.16,8),sp,s*.2,.24,.04,0,0,s*-.7);on(k.tip,box(.46,.26,.32,.12),k.d,0,.02,.02);return k.G}
function para(){const k=walker('#d9743f','#9c4a24',{h:.7,hy:1.05});on(k.B,box(.3,.55,.32,.1),k.m,0,.98,.44,.35);const c=on(k.h,box(.12,.14,.74,.05),fab('#3f6fd0'),0,.36,-.24,.45);c.castShadow=true;on(k.h,box(.3,.08,.22,.03),k.d,0,.02,.52);return k.G}
function ptera(c,c2,crest,long){const{G,add,piv,eye}=kit(),m=fab(c),d=fab(c2),bel=fab('#f6ecd0'),B=piv(G,0,.62,0),W=[];add(B,box(.34,.42,.5,.14),m,0,.1,0);add(B,box(.24,.26,.2,.08),bel,0,.06,.2);for(const s of[-1,1]){add(G,box(.09,.4,.1,.03),m,s*.12,.22,-.05);add(G,box(.16,.06,.24,.02),d,s*.12,.03,.02)}
  let n=piv(B,0,.3,.14);if(long)for(let i=0;i<4;i++){add(n,box(.17,.34,.17,.06),m,0,.13,0);n=piv(n,0,.27,.02)}const h=n;add(h,box(.26,.26,.32,.09),m,0,.1,.06);const b=add(h,cone(.1,.62,8),fab('#ffc75a'),0,.06,.5);b.rotation.x=PI/2;for(const s of[-1,1])eye(h,s*.1,.16,.2,.055);const cr=add(h,cone(.1,.5),fab(crest),0,.3,-.2);cr.rotation.x=-1.0;
  const sh=new T.Shape();sh.moveTo(0,.18);sh.lineTo(.62,.34);sh.lineTo(1.55,.05);sh.quadraticCurveTo(1,-.02,.7,-.22);sh.quadraticCurveTo(.4,-.14,0,-.26);sh.lineTo(0,.18);const g=new T.ExtrudeGeometry(sh,{depth:.03,bevelEnabled:false}),wm=std(c2,{roughness:.8,side:T.DoubleSide});for(const s of[-1,1]){const w=piv(B,s*.15,.2,0),q=add(w,g,wm);q.rotation.x=-PI/2;q.scale.x=s;w.userData.s=s;W.push(w)}
  G.userData.live=(t0,mv)=>{const f=Math.sin(t0*(mv?12:3.2));W.forEach(w=>{w.rotation.z=w.userData.s*(.25+f*.42)});B.position.y=.62+Math.max(0,-f)*.05;h.rotation.y=Math.sin(t0*.8)*.3};return G}
const horn=()=>std('#f5ecd2',{roughness:.5});
const MAKE={
  trike:()=>trike('#4fae8b'),stego,para,ankylo,raptor:()=>raptor('#c98a3c'),diplo:()=>neck(1),
  allo(){const g=rex('#4d8f86'),h=g.userData.h;for(const s of[-1,1])on(h,cone(.1,.24),fab('#e8553a'),s*.3,.74,.42);return g},
  styra(){const g=trike('#c9703c',1,'#8a3f5c'),h=g.userData.h;for(let i=0;i<5;i++){const a=-1.1+i*.55;on(h,cone(.06,.46,10),horn(),Math.sin(a)*.6,.24+Math.cos(a)*.56,-.04,0,0,-a)}on(h,cone(.07,.34,10),horn(),0,.22,.58,.35);return g},
  brachio:()=>neck(0,'#6aa84f','#3f7431'),
  pachy(){const g=raptor('#8a6fc0'),h=g.userData.h;on(h,new T.SphereGeometry(.19,20,14),fab('#f2b45a'),0,.2,0);for(let i=0;i<5;i++)on(h,cone(.03,.09,6),horn(),(i-2)*.07,.16,-.18,-.9);return g},
  ptera:()=>ptera('#d8694a','#8f3b2a','#ffd23f'),
  ovi(){const g=raptor('#3f9fc4'),h=g.userData.h;const c=on(h,cone(.12,.3),fab('#ff7a3c'),0,.3,.06);c.scale.x=.4;for(const s of[-1,1])for(let i=0;i<4;i++)on(g.userData.B,box(.04,.22,.1,.02),fab(i%2?'#ffd23f':'#ffffff'),s*.24,.06-i*.03,.2-i*.09,-.6);return g},
  rex:()=>rex('#c2553a'),
  spino(){const g=rex('#4f7f5c'),B=g.userData.B,h=g.userData.h,sail=fab('#e2683a');for(let i=0;i<7;i++){const H=1.15-Math.abs(i-2.6)*.24;on(B,box(.09,H,.24,.04),sail,0,1.0-i*.14+H*.34,.12-i*.2,-.25)}on(h,box(.5,.3,.6,.12),fab('#4f7f5c'),0,.12,.92);return g},
  utah(){const g=raptor('#b8452f');for(const l of g.userData.L)on(l,cone(.05,.22,8),horn(),0,-.46,.24,.9);return g},
  carno(){const g=rex('#a5452f'),h=g.userData.h;for(const s of[-1,1])on(h,cone(.12,.4,10),horn(),s*.36,.72,.34,0,0,s*-.5);g.userData.arms.forEach(a=>a.scale.setScalar(.6));return g},
  theri(){const g=raptor('#7a9a4a'),B=g.userData.B;on(B,box(.42,.46,.5,.16),fab('#7a9a4a'),0,.04,-.04);for(const s of[-1,1])for(let i=0;i<3;i++)on(B,cone(.028,.46,8),horn(),s*.2+(i-1)*.055,-.12,.5,2.0);return g},
  quetz:()=>ptera('#e8dcc0','#5a6f96','#e5484d',1)};
export const DINO_IDS=Object.keys(MAKE);
export function dino(id,h=1){const g=(MAKE[id]||MAKE.trike)();g.userData.live(0,false);const b=new T.Box3().setFromObject(g),s=h/(b.max.y-b.min.y),w=Math.max(b.max.x-b.min.x,(b.max.z-b.min.z)*.8)*s,k=s*Math.min(1,h*2.7/w);g.scale.multiplyScalar(k);const o=new T.Group();g.position.y=-b.min.y*k;o.add(g);o.userData.live=g.userData.live;return o}
