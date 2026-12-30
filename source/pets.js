/* Blocky pets that hatch from eggs, grow through 10 levels and learn a trick at each one. petMesh(key,level) builds one, live(mesh,time,moving) keeps it breathing, hopping and wagging. */
import {T,box,std,fab} from './world.js';
export const PETS=[
 {id:'pup',name:'Biscuit the Puppy',c:'#c98a4b',b:'#f4e2c8',ears:'flop',tail:'wag',nose:1},
 {id:'cat',name:'Pixel the Cat',c:'#59606e',b:'#e8eaee',ears:'point',tail:'long',nose:1},
 {id:'bun',name:'Clover the Bunny',c:'#f3eee8',b:'#ffffff',ears:'tall',tail:'puff',nose:1},
 {id:'fox',name:'Ember the Fox',c:'#e0702a',b:'#fff3e2',ears:'point',tail:'brush',nose:1},
 {id:'frog',name:'Lily the Frog',c:'#58b445',b:'#dff0b4',ears:'eyes',tail:''},
 {id:'chick',name:'Peep the Chick',c:'#ffd23f',b:'#ffe88a',ears:'tuft',tail:'',beak:1,two:1},
 {id:'panda',name:'Bao the Panda',c:'#f4f4f2',b:'#ffffff',ears:'round',tail:'puff',nose:1,legs:'#24262c',ec:'#24262c',mask:1},
 {id:'pen',name:'Waddles the Penguin',c:'#2b3550',b:'#ffffff',ears:'',tail:'',beak:1,two:1},
 {id:'turtle',name:'Shelly the Turtle',c:'#79b356',b:'#e6dba0',ears:'',tail:'nub',shell:1},
 {id:'uni',name:'Star the Unicorn',c:'#f7f1fb',b:'#ffffff',ears:'point',tail:'rain',horn:1},
 {id:'drag',name:'Zap the Dragon',c:'#7b4fc9',b:'#f4c84a',ears:'horns',tail:'spike',wings:1},
 {id:'bot',name:'Bleep the Robot Pup',c:'#b9c4d0',b:'#59d8ff',ears:'ant',tail:'wag',metal:1}];
export const petKey=k=>({p:PETS.find(x=>x.id===k.replace('*',''))||PETS[0],gold:k.endsWith('*')});
export const petName=k=>{const{p,gold}=petKey(k);return(gold?'Golden ':'')+p.name};
/* growing up: points come from right answers while the pet is the player's buddy */
export const NEED=[0,6,16,30,50,75,105,140,185,240];
export const petLevel=x=>{let l=1;NEED.forEach((n,i)=>{if((x||0)>=n)l=i+1});return l};
export const petAge=l=>l<4?'Baby':l<7?'Junior':l<10?'Grown-up':'Legend';
export const TRICKS=[['sit','Sit'],['spin','Spin'],['hop','Big hop'],['roll','Roll over'],['dance','Dance'],['flip','Backflip'],['moon','Moonwalk'],['fly','Fly'],['magic','Magic'],['star','Superstar']];
const LONG={sit:1.8,spin:1.1,hop:1.2,roll:1.5,dance:2.4,flip:1.1,moon:2.4,fly:2.6,magic:1.8,star:2.8},TAU=Math.PI*2,mid=f=>Math.sin(f*Math.PI);
/* each trick moves the whole pet (A), turns it around its middle (M) and may pose its body (J) */
const MOVE={
 sit(A,M,J,f){const k=Math.min(1,f*6,(1-f)*6);M.rotation.x=-.5*k;A.position.y=-.03*k;J.head.rotation.x=.45*k},
 spin(A,M,J,f){M.rotation.y=f*TAU*2;A.position.y=mid(f)*.15},
 hop(A,M,J,f){const g=f*2%1;A.position.y=mid(g)*.75;A.scale.y*=1-.22*Math.max(0,1-g*7);J.legs.forEach(l=>l.rotation.x=.5*mid(g))},
 roll(A,M,J,f){M.rotation.z=f*TAU;A.position.y=mid(f)*.08-.06*mid(f);A.position.x=Math.sin(f*TAU)*.35},
 dance(A,M,J,f,t){const s=Math.sin(t*11);M.rotation.set(0,Math.sin(t*5.5)*.6,s*.22);A.position.set(Math.sin(t*5.5)*.16,Math.abs(s)*.14,0);J.legs.forEach((l,i)=>l.rotation.x=(i%2?s:-s)*.6);J.head.rotation.z=-s*.3},
 flip(A,M,J,f){M.rotation.x=-TAU*Math.min(1,Math.max(0,f*1.3-.12));A.position.y=mid(f)*.95},
 moon(A,M,J,f,t){A.position.z=-Math.sin(f*Math.PI)*.7;M.rotation.x=.1;M.rotation.y=f>.5?Math.min(1,(f-.5)*6)*TAU:0;J.legs.forEach((l,i)=>l.rotation.x=Math.sin(t*9+(i%2)*3.1)*.75)},
 fly(A,M,J,f,t){const k=Math.min(1,f*4,(1-f)*4);A.position.set(Math.sin(f*TAU)*.55*k,k*(.95+Math.sin(t*5)*.08),0);M.rotation.set(.25*k,Math.cos(f*TAU)*.5*k,-Math.cos(f*TAU)*.35*k);J.legs.forEach(l=>l.rotation.x=.9*k);J.ears.forEach(([e,s])=>e.rotation.z=-s*(.1+Math.abs(Math.sin(t*22))*.32))},
 magic(A,M,J,f,t){const k=mid(f);A.position.y=k*.35;A.scale.multiplyScalar(1+.35*k*Math.abs(Math.sin(t*7)));M.rotation.y=f*f*TAU*3},
 star(A,M,J,f,t){if(f<.45){const g=f/.45;M.rotation.x=-TAU*g;A.position.y=mid(g)*1.2}else{const g=(f-.45)/.55;M.rotation.y=g*TAU*3;A.position.y=mid(g)*.6;A.scale.multiplyScalar(1+.25*mid(g))}}};
export function doTrick(m,n){if(m&&MOVE[n])m.userData.tr={n,t:-1}}
export const busy=m=>!!(m&&m.userData.tr);
export function petMesh(k,lv=1,hero){
  const{p,gold}=petKey(k),G=new T.Group(),A=new T.Group(),M0=new T.Group(),body=new T.Group(),in0=new T.Group(),J={tail:null,legs:[],ears:[],A,M:M0,size:.76+.046*(lv-1)};G.add(A);A.add(M0);M0.position.y=.35;M0.add(in0);in0.position.y=-.35;in0.add(body);
  const gm={metalness:.35,roughness:.28,emissive:"#7a4a00",emissiveIntensity:.35},M=c=>gold?std('#f2b92c',gm):p.metal?std(c,{metalness:.7,roughness:.3}):fab(c),main=M(p.c),bel=gold?std('#ffe08a',gm):p.metal?std(p.b,{emissive:p.b,emissiveIntensity:.5}):fab(p.b),ec=p.ec?M(p.ec):main,blk=std('#15161a',{roughness:.2}),wh=std('#ffffff');
  const add=(o,g,m,x=0,y=0,z=0)=>{const q=new T.Mesh(g,m);q.position.set(x,y,z);q.castShadow=q.receiveShadow=true;o.add(q);return q},piv=(o,x,y,z)=>{const g=new T.Group();g.position.set(x,y,z);o.add(g);return g};
  const by=p.two?.3:.32;
  add(body,box(.42,.36,p.two?.4:.56,.12),main,0,by,-.06);add(body,box(.3,.22,.06,.03),bel,0,by-.03,p.two?.13:.21);
  const h=J.head=piv(body,0,p.two?.56:.55,p.two?.02:.2);add(h,box(.48,.42,.42,.13),main,0,.1,0);
  if(!p.beak&&!p.shell)add(h,box(.24,.15,.1,.05),bel,0,.01,.22);
  for(const s of[-1,1]){if(p.mask)add(h,box(.14,.15,.03,.05),ec,s*.12,.14,.2);const y=p.ears==='eyes'?.33:.14,z=p.ears==='eyes'?.09:.212;if(p.ears==='eyes')add(h,new T.SphereGeometry(.1,16,12),main,s*.14,.32,.03);add(h,new T.SphereGeometry(.052,16,12),blk,s*.12,y,z);const g=add(h,new T.SphereGeometry(.017,8,6),wh,s*.12+.018,y+.02,z+.045);g.castShadow=false}
  if(p.nose)add(h,box(.07,.05,.04,.02),gold?blk:std('#3a2424'),0,.06,.275);
  if(p.beak)add(h,new T.ConeGeometry(.07,.15,4),std('#f08a24'),0,.06,.26).rotation.x=1.57;
  for(const s of[-1,1]){let e;
    if(p.ears==='flop'){e=piv(h,s*.24,.24,0);add(e,box(.09,.28,.18,.04),M('#8f5a2c'),s*.02,-.1,0)}
    if(p.ears==='point'){e=piv(h,s*.15,.28,-.02);add(e,new T.ConeGeometry(.1,.22,4),main,0,.09,0).rotation.y=.78}
    if(p.ears==='tall'){e=piv(h,s*.12,.28,-.04);add(e,box(.11,.42,.07,.035),main,0,.2,0);add(e,box(.05,.3,.02,.01),fab('#f3b8b8'),0,.2,.035)}
    if(p.ears==='round'){e=piv(h,s*.2,.3,-.02);add(e,new T.SphereGeometry(.09,16,12),ec)}
    if(p.ears==='horns'){e=piv(h,s*.14,.3,-.06);add(e,new T.ConeGeometry(.05,.22,8),bel,0,.08,0).rotation.x=-.4}
    if(p.ears==='ant'&&s>0){e=piv(h,0,.3,0);add(e,new T.CylinderGeometry(.012,.012,.18,6),blk,0,.08,0);add(e,new T.SphereGeometry(.04,12,8),std('#ff5147',{emissive:'#ff2a1f',emissiveIntensity:1}),0,.19,0)}
    if(e)J.ears.push([e,s]);
    if(p.wings){const w=piv(body,s*.2,.46,-.1);add(w,box(.42,.03,.26,.01),bel,s*.2,.05,0).rotation.z=s*.5;J.ears.push([w,s*3])}
    if(p.two){const w=piv(body,s*.22,.4,-.04);add(w,box(.06,.24,.2,.03),main,s*.02,-.1,0);J.ears.push([w,s])}}
  if(p.ears==='tuft')for(let i=0;i<3;i++)add(h,new T.ConeGeometry(.03,.13,5),main,(i-1)*.05,.35,0).rotation.z=(1-i)*.4;
  if(p.horn)add(h,new T.ConeGeometry(.05,.3,10),std('#ffcf4a',{metalness:.6,roughness:.25}),0,.42,.1).rotation.x=.3;
  if(p.shell){const s=add(body,new T.SphereGeometry(.36,24,14,0,6.3,0,1.57),gold?main:fab('#7a5a34'),0,.34,-.1);s.scale.set(1,.85,1.15);for(let i=0;i<5;i++)add(body,box(.13,.03,.13,.02),gold?bel:fab('#a07f4a'),Math.sin(i*1.256)*.2,.57,-.1+Math.cos(i*1.256)*.22);add(body,box(.13,.03,.13,.02),gold?bel:fab('#a07f4a'),0,.65,-.1)}
  const lm=p.beak?std('#f08a24'):p.legs?M(p.legs):main;for(const[x,z]of p.two?[[-.1,0],[.1,0]]:[[-.14,.12],[.14,.12],[-.14,-.24],[.14,-.24]]){const l=piv(body,x,.18,z);add(l,box(.13,p.two?.14:.2,p.two?.2:.14,.05),lm,0,-.09,p.two?.03:0);J.legs.push(l)}
  if(p.tail){const t=J.tail=piv(body,0,.4,-.34);if(p.tail==='puff')add(t,new T.SphereGeometry(.09,14,10),fab('#ffffff'));else if(p.tail==='rain')['#ff6b6b','#ffd166','#4ecdc4','#8b7bff'].forEach((c,i)=>add(t,box(.05,.4,.06,.02),gold?main:fab(c),-.075+i*.05,-.12,-.05));else if(p.tail==='nub')add(t,box(.08,.08,.14,.03),main,0,-.12,0);
    else{const n=p.tail==='brush'?.17:.09,L=p.tail==='long'?.42:.3,m=add(t,box(n,L,n,n/2.2),main,0,L/2-.04,-.05);m.rotation.x=-.5;if(p.tail==='brush'||p.tail==='spike')add(t,p.tail==='spike'?new T.ConeGeometry(.08,.16,4):box(.14,.12,.14,.05),bel,0,L*.88,-.2)}}
  /* what a pet wears shows how far it has come */
  const ny=p.two?.45:.44,nz=p.two?-.02:.14;if(lv>=3){const c=add(body,new T.TorusGeometry(.2,.032,8,28),fab(lv>=6?'#2563eb':'#d8352c'),0,ny,nz);c.rotation.x=1.3;add(body,new T.SphereGeometry(.05,14,10),std('#f2b92c',{metalness:.5,roughness:.25}),0,ny-.05,nz+.22)}
  if(hero){add(h,box(.45,.15,.05,.02),std('#2456c9',{roughness:.5}),0,.14,.195);for(const s of[-1,1])add(h,box(.05,.13,.4,.02),std('#2456c9',{roughness:.5}),s*.232,.14,0)}
  if(lv>=5&&lv<10&&!hero){const b=piv(h,.2,.34,.06);for(const s of[-1,1])add(b,new T.ConeGeometry(.075,.14,4),fab('#ec4899'),s*.075,0,0).rotation.z=s*1.571;add(b,new T.SphereGeometry(.035,10,8),fab('#ffffff'))}
  if(lv>=7){const cp=J.cape=piv(body,0,.52,p.two?-.2:-.05),g=add(cp,box(.46,.025,.62,.012),std(lv>=10?'#7c3aed':'#e0402f',{roughness:.7}),0,0,-.3);g.castShadow=true}
  if(lv>=10){const cr=piv(h,0,.34,0),au=std('#f2b92c',{metalness:.5,roughness:.2,emissive:'#8a5a00',emissiveIntensity:.4});add(cr,new T.CylinderGeometry(.17,.16,.09,24),au,0,.03,0);for(let i=0;i<5;i++){const a=i*1.256;add(cr,new T.ConeGeometry(.045,.13,4),au,Math.sin(a)*.14,.12,Math.cos(a)*.14)}}
  J.head.scale.setScalar(1.22-.027*(lv-1));A.scale.setScalar(J.size);
  G.userData=J;J.body=body;return G}
export function live(m,t,mv){const J=m.userData,o=m.id*1.7,w=mv?13:2.4;J.body.position.y=mv?Math.abs(Math.sin(t*w))*.16:0;J.body.scale.y=1+Math.sin(t*3+o)*.018;J.head.rotation.set(Math.sin(t*1.3+o)*.08,Math.sin(t*.6+o)*.3,Math.sin(t*.9+o)*.06);
  J.legs.forEach((l,i)=>l.rotation.x=mv?Math.sin(t*w+(i%3?3.1:0))*.7:0);J.ears.forEach(([e,s])=>e.rotation.z=-s*(.06+Math.abs(Math.sin(t*(mv?9:2)+o))*.1));if(J.tail)J.tail.rotation.set(0,Math.sin(t*(mv?14:7)+o)*.45,0);if(J.cape)J.cape.rotation.x=(mv?.45:.16)+Math.sin(t*(mv?12:3)+o)*.07-.55;
  J.A.position.set(0,0,0);J.A.scale.setScalar(J.size);J.M.rotation.set(0,0,0);if(J.tr){if(J.tr.t<0)J.tr.t=t;const f=(t-J.tr.t)/LONG[J.tr.n];if(f>=1||f<0)J.tr=null;else MOVE[J.tr.n](J.A,J.M,J,f,t)}}
