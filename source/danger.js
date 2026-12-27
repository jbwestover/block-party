/* Floor is Lava and Dragon Chase. K is the toolkit from games.js. */
import {T,V,rng,box,std,tex} from './world.js';
import {coin} from './play.js';
const {clamp,lerp}=T.MathUtils,PI=Math.PI,turn=(a,b,k)=>a+Math.atan2(Math.sin(b-a),Math.cos(b-a))*k;
export const FEET=12,TALL=FEET*.3048;

/* Cinder: 12 feet from claws to horn tips, facing +z */
export function dragonMesh(){
  const g=new T.Group(),red=std('#d6382c',{roughness:.55}),dark=std('#8f1f22',{roughness:.6}),bel=std('#ffc766',{roughness:.6}),bone=std('#fff1d2',{roughness:.45}),wh=std('#ffffff',{roughness:.2}),blk=std('#17131c',{roughness:.2}),sp=(r)=>new T.SphereGeometry(r,26,18);
  const add=(q,m,x,y,z,o=g)=>{const e=new T.Mesh(q,m);e.position.set(x,y,z);e.castShadow=e.receiveShadow=true;o.add(e);return e};
  const body=add(sp(.95),red,0,1.42,0);body.scale.set(1,.98,1.35);const bl=add(sp(.86),bel,0,1.32,.18);bl.scale.set(.86,.98,1.3);
  const legs=[];for(const[x,z]of[[-.62,.72],[.62,.72],[-.66,-.72],[.66,-.72]]){const l=new T.Group();l.position.set(x,1.05,z);g.add(l);const th=add(sp(.42),red,0,0,0,l);th.scale.set(.85,1.2,1);add(new T.CylinderGeometry(.24,.28,.75,14),red,0,-.55,0,l);const f=add(box(.6,.3,.75,.12),dark,0,-.9,.12,l);for(const c of[-.18,0,.18]){const q=add(new T.ConeGeometry(.075,.22,8),bone,c,-.95,.55,l);q.rotation.x=1.571}legs.push(l)}
  const neck=new T.Group();neck.position.set(0,1.9,.85);g.add(neck);[[.1,.05,.56],[.42,.24,.48],[.74,.38,.43]].forEach(([y,z,r])=>{add(sp(r),red,0,y,z,neck);const b=add(sp(r*.86),bel,0,y-.05,z+r*.32,neck);b.scale.set(.75,1,.8)});
  const head=new T.Group();head.position.set(0,1.02,.5);neck.add(head);add(box(1.02,.78,.95,.24),red,0,.12,.1,head);add(box(.82,.4,.85,.18),red,0,.03,.78,head);const jaw=new T.Group();jaw.position.set(0,-.14,.3);head.add(jaw);add(box(.74,.2,1.02,.09),dark,0,-.08,.5,jaw);add(box(.4,.06,.7,.03),std('#ff6f91',{roughness:.5}),0,.04,.5,jaw);
  for(const s of[-1,1]){add(sp(.07),blk,s*.2,.2,1.18,head);for(let i=0;i<4;i++){const t=add(new T.ConeGeometry(.055,.17,8),bone,s*.35,-.2,.55+i*.19,head);t.rotation.x=PI}
    const e=add(sp(.2),wh,s*.34,.42,.44,head);add(sp(.105),blk,s*.02,.02,.13,e);add(sp(.035),wh,s*.05,.07,.22,e);const br=add(box(.42,.11,.2,.04),dark,s*.33,.63,.5,head);br.rotation.z=s*.32;
    const h=add(new T.ConeGeometry(.13,.72,12),bone,s*.32,.78,-.16,head);h.rotation.set(-.42,0,s*-.16);const er=add(new T.ConeGeometry(.16,.5,4),dark,s*.6,.2,-.1,head);er.rotation.z=s*-1.25}
  const ridge=(o,x,y,z,s)=>{const c=add(new T.ConeGeometry(.17*s,.42*s,4),bel,x,y,z,o);c.rotation.x=-.35;return c};ridge(g,0,2.44,.35,1);ridge(g,0,2.45,-.25,1.1);ridge(g,0,2.2,-.85,1);ridge(neck,0,.62,-.1,.8);ridge(neck,0,.98,.05,.8);
  const tail=[];let o=g,pz=-1.1,py=1.3;for(let i=0;i<7;i++){const t=new T.Group();t.position.set(0,i?-.09:py,i?-.42:pz);o.add(t);add(sp(.5-i*.055),red,0,0,0,t);ridge(t,0,.46-i*.045,0,.75-i*.07);tail.push(t);o=t}const tip=add(new T.ConeGeometry(.3,.6,4),dark,0,0,-.38,o);tip.rotation.x=-1.571;
  const sh=new T.Shape();sh.moveTo(0,0);sh.lineTo(.5,1.15);sh.lineTo(2.3,1.5);sh.quadraticCurveTo(1.9,.95,2,.45);sh.quadraticCurveTo(1.45,.55,1.3,0);sh.quadraticCurveTo(.8,.2,.55,-.35);sh.lineTo(0,0);const wg=new T.ShapeGeometry(sh,10),wm=std('#ff8a4c',{side:T.DoubleSide,roughness:.7}),wings=[];
  for(const s of[-1,1]){const w=new T.Group();w.position.set(s*.6,2.05,-.1);g.add(w);const m=add(wg,wm,0,0,0,w);m.scale.x=s;for(const[a,b]of[[[0,0],[.5,1.15]],[[.5,1.15],[2.3,1.5]],[[.5,1.15],[2,.45]],[[.5,1.15],[1.3,0]]]){const d=Math.hypot(b[0]-a[0],b[1]-a[1]),c=add(new T.CylinderGeometry(.045,.06,d,8),dark,s*(a[0]+b[0])/2,(a[1]+b[1])/2,0,w);c.rotation.z=-s*Math.atan2(b[0]-a[0],b[1]-a[1])}w.userData.s=s;wings.push(w)}
  /* stand on the ground and be exactly 12 feet tall */
  tail.forEach(t=>t.updateMatrixWorld());const hold=wings.map(w=>w.visible);wings.forEach(w=>g.remove(w));const b=new T.Box3().setFromObject(g);wings.forEach((w,i)=>{g.add(w);w.visible=hold[i]});const k=TALL/(b.max.y-b.min.y);const top=new T.Group();g.scale.setScalar(k);g.position.y=-b.min.y*k;top.add(g);
  top.userData={legs,neck,head,jaw,tail,wings,ph:0,roar:-9};return top}
/* v = walking speed, roar = when she last roared */
export function dragonLive(m,t,dt,v=0){const u=m.userData,q=t-u.roar,r=q<1.1?Math.sin(clamp(q/1.1,0,1)*PI):0;u.ph+=dt*(1.6+v*1.25);const s=Math.sin(u.ph)*Math.min(1,v/2);u.legs.forEach((l,i)=>{l.rotation.x=(i===0||i===3?s:-s)*.6});
  u.neck.rotation.x=.06*Math.sin(t*1.7)+s*.04-r*.3;u.head.rotation.set(.1+r*.05-u.neck.rotation.x*.6,Math.sin(t*.9)*.12*(1-r),0);u.jaw.rotation.x=.12+.06*Math.sin(t*3)+r*.6;u.tail.forEach((x,i)=>{x.rotation.y=Math.sin(t*2.2-i*.55)*.16;x.rotation.x=i?.03:.12});
  u.wings.forEach(w=>{w.rotation.z=w.userData.s*(.12+Math.sin(t*(3+v*.6))*.16+r*.35);w.rotation.y=w.userData.s*(.55-r*.3)});m.children[0].rotation.z=s*.02}

export function danger(K){
  const {stage,mesh,actor,hop,burst,view,wide,walkTo,on,still}=K,GOLD=['#ffb514','#ffe27a','#ff8a00'],PARTY=['#ffc21a','#ef4444','#22c55e','#3b82f6','#ec4899'],FIRE=['#ff5a1f','#ffb02e','#ffe27a'];
  const lavaMat=n=>{const m=new T.MeshStandardMaterial({color:'#000',emissive:'#d2410c',emissiveIntensity:1.05,roughness:.6});m.userData.n=n;return m};
  const flow=m=>{const b=tex('lava.jpg');if(!m.emissiveMap){if(!b.image||!b.image.width)return;const t=b.clone();t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(m.userData.n,m.userData.n);t.needsUpdate=true;m.emissiveMap=t;m.emissive.set('#ffffff');m.needsUpdate=true}m.emissiveMap.offset.set(Math.sin(K.time*.09)*.06,K.time*.012)};
  /* move any way: the stick, the arrow keys, or drag a finger on the picture */
  const roam=()=>K.steer()||K.drag();

  /* ================= Floor is Lava: cross the room on the furniture ================= */
  const lava=(n,save={})=>{
    stage({top:'#3a2a6a',hor:'#ff9a5c',sun:'#ffe2c0',dir:[.45,.8,.5],floor:'#c2410c',fog:.012,cloud:.2,shade:13,env:.9});
    const LV=mesh(new T.PlaneGeometry(150,150),lavaMat(11),0,0,0);LV.rotation.x=-1.571;LV.castShadow=false;const room=new T.Group(),ar=new T.Group();K.sc.add(room,ar);ar.visible=false;
    const glow=new T.PointLight('#ff6a24',30,26,1.6);K.sc.add(glow);const r=rng(5+(Math.random()*99|0)),wood=new T.MeshStandardMaterial({map:tex('wood.jpg'),color:'#c98a50',roughness:.7}),wht=std('#fdf6e8',{roughness:.6}),C=c=>std(c,{roughness:.65});
    const put=(g,m,x,y,z,o,ry=0)=>{const e=mesh(g,m,x,y,z,o);e.rotation.y=ry;return e},leg=(o,x,z,h,m=wood)=>put(new T.CylinderGeometry(.1,.08,h+3,10),m,x,-1.5+h/2,z,o);
    /* every piece is about 3 wide with a flat top at height h */
    const F={
      sofa(o,c){const h=.95;put(box(3.3,.7,2.2,.2),C(c),0,h-.35,0,o);put(box(3.3,1.5,.5,.2),C(c),0,h+.15,-1.05,o);for(const s of[-1,1])put(box(.5,1.05,2.2,.2),C(c),s*1.65,h-.05,0,o);put(box(3.2,3,2,.2),C('#5b3a29'),0,h-2.1,0,o);return h},
      table(o){const h=1.15;put(new T.CylinderGeometry(1.65,1.65,.2,40),wood,0,h-.1,0,o);for(const a of[.8,2.4,3.9,5.5])leg(o,Math.cos(a)*1.1,Math.sin(a)*1.1,h);return h},
      bed(o,c){const h=1.05;put(box(3,.55,2.9,.18),wht,0,h-.28,0,o);put(box(3.04,.5,1.9,.18),C(c),0,h-.235,.52,o);for(const s of[-.75,.75])put(box(1.1,.28,.6,.13),wht,s,h+.1,-1.05,o);put(box(3.2,1.9,.2,.08),wood,0,h+.1,-1.5,o);put(box(3,3,2.8,.1),wood,0,h-2.05,0,o);return h},
      books(o){const h=1.5;['#e5484d','#3b82f6','#ffc21a','#22a559'].forEach((c,i)=>{const w=3.1-(i%2)*.2,y=h-.24-i*.5,a=(i%2?-.08:.07)*(i?1:0);put(box(w,.46,2.3,.07),C(c),0,y,0,o,a);put(box(w-.16,.34,2.34,.03),wht,.07,y,0,o,a)});put(box(3,3,2.2,.07),C('#a855f7'),0,h-3.5,0,o);return h},
      chair(o,c){const h=.9;put(new T.CylinderGeometry(1.5,1.4,.75,36),C(c),0,h-.38,0,o);put(new T.CylinderGeometry(1.55,1.55,1.5,36,1,false,PI*.62,PI*.76),C(c),0,h,-.02,o).scale.set(1.02,1,1.02);put(new T.CylinderGeometry(1.3,1.3,3,30),C('#5b3a29'),0,h-2.2,0,o);return h},
      chest(o){const h=1.2;put(box(3,.95,2,.1),C('#3b82f6'),0,h-.62,0,o);put(box(3.1,.22,2.1,.08),C('#ffc21a'),0,h-.11,0,o);for(const x of[-.9,0,.9])put(new T.CircleGeometry(.3,5),C('#fff'),x,h-.62,1.02,o);put(box(2.9,3,1.9,.1),C('#2c62b8'),0,h-2.4,0,o);return h},
      piano(o){const h=1.35;put(box(3.2,1.2,2.1,.1),C('#20222c'),0,h-.6,0,o);put(box(3,.1,.55,.03),wht,0,h-.38,1.22,o);for(let i=0;i<9;i++)put(box(.14,.1,.34,.02),C('#15161a'),-1.2+i*.3,h-.31,1.14,o);put(box(3,3,2,.1),C('#15161a'),0,h-2.6,0,o);return h},
      drum(o){const h=1.1;put(new T.CylinderGeometry(1.55,1.55,.9,40),C('#e5484d'),0,h-.5,0,o);put(new T.CylinderGeometry(1.6,1.6,.12,40),wht,0,h-.06,0,o);put(new T.CylinderGeometry(1.62,1.62,.1,40),C('#ffc21a'),0,h-.9,0,o);put(new T.CylinderGeometry(1.4,1.4,3,30),C('#8f1f22'),0,h-2.4,0,o);return h}};
    const order=['sofa','table','bed','drum','books','chair','chest','piano'],col=['#3b82f6','#a855f7','#22a559','#ec4899'],P=[];
    for(let i=0;i<=n;i++){const o=new T.Group();o.position.set(i?[1.5,-1.5][i%2]+(r()-.5)*.5:0,0,-i*3.9);room.add(o);let h;if(i===n){h=1.7;put(box(4.6,.5,3,.1),wood,0,h-.25,0,o);put(box(4.4,4,2.8,.1),C('#6b4c34'),0,h-2.5,0,o);put(box(1.7,2.9,.25,.08),C('#22a559'),0,h+1.45,-1.3,o);put(new T.SphereGeometry(.1,14,10),C('#ffc21a'),.6,h+1.4,-1.12,o)}else h=F[order[(i+(save.from||0))%8]](o,col[i%4]);P.push({o,h,x:o.position.x,z:o.position.z,sink:0,w:-9})}
    /* the room around them: walls, windows, pictures, a lamp */
    const L=n*3.9+9,mid=-n*3.9/2,wall=C('#6d5bd0'),tr=wht;for(const s of[-1,1]){put(box(.4,9,L+8,.05),wall,s*7.2,3.5,mid,room);put(box(.5,.35,L+8,.05),tr,s*7.1,.9,mid,room);for(let i=0;i<n/2;i++){const z=-2-i*7.8-(s>0?3.6:0);if(i%2){put(box(.2,2.4,3,.05),tr,s*6.95,4,z,room);put(new T.PlaneGeometry(2.6,2),std('#8fd0ff',{emissive:'#5aa8e8',emissiveIntensity:.7}),s*6.83,4,z,room,-s*1.571)}else{put(box(.2,2,2,.05),wood,s*6.95,4,z,room);put(new T.PlaneGeometry(1.6,1.6),C(['#ffc21a','#ec4899','#22c55e'][i%3]),s*6.83,4,z,room,-s*1.571)}}}
    put(box(15,9,.4,.05),wall,0,3.5,-L+3.6,room);
    const pop=[];for(let i=0;i<9;i++){const b=mesh(new T.SphereGeometry(.34,16,12),std('#ff7a1f',{emissive:'#ff5a10',emissiveIntensity:1.2,roughness:.4}));b.castShadow=false;pop.push({b,t:i*.37,x:0,z:0})}
    const me=K.me=actor(K.look(),.55,P[0].h,.25);me.yaw=PI;const pal=actor({char:save.pal},P[1].x+.7,P[1].h,P[1].z+.2);pal.yaw=0;let k=0,over=0,pl=null;
    const side=i=>i===n?-1.15:.7,spot=(i,s)=>V(P[i].x+s,P[i].h+P[i].o.position.y,P[i].z+(i===n?.55:.25));
    /* your turn: cushions that sink, and a jump button */
    const S=2.55,T5=box(1.95,.6,1.95,.25);
    const under=p=>pl.F.find(q=>q.st<2&&Math.abs(p.x-q.x)<1.15&&Math.abs(p.z-q.z)<1.15),safe=()=>{const l=pl.F.filter(q=>!q.st);return l[Math.random()*l.length|0]||pl.F[0]};
    function survive(dt){const t=K.time;
      if(t>pl.next&&t-pl.t0>1.6){pl.next=t+Math.max(.55,1-(t-pl.t0)*.02);const l=pl.F.filter(q=>!q.st);if(l.length>10){const near=l.slice().sort((a,b)=>Math.hypot(a.x-me.p.x,a.z-me.p.z)-Math.hypot(b.x-me.p.x,b.z-me.p.z))[0],q=Math.random()<.4?near:l[Math.random()*l.length|0];q.st=1;q.t=t}}
      if(t>pl.coin){pl.coin=t+.6;if(pl.O.length<7){const q=safe();if(!pl.O.some(o=>o.q===q)&&under(me.p)!==q){const m=coin(mesh);ar.add(m);m.position.set(q.x,1.5,q.z);pl.O.push({m,q})}}}
      for(const q of pl.F){const f=t-q.t;let y=.35;if(q.st===1){q.m.position.x=q.x+Math.sin(t*45)*.04;q.m.material=pl.hot;if(f>1.25){q.st=2;q.t=t}}else if(q.st===2){y=.35-f*2.2;if(f>.8){q.st=3;q.t=t}}else if(q.st===3){y=-1.5;if(f>2){q.st=4;q.t=t;q.m.material=q.mat;q.m.position.x=q.x}}else if(q.st===4){y=lerp(-1.5,.35,Math.min(1,f*2.5));if(f>.4)q.st=0}q.m.position.y=y+(q.st===0?Math.sin(t*2+q.x+q.z)*.03:0)}
      pl.O=pl.O.filter(o=>{o.m.rotation.y=t*3;const hit=!pl.ouch&&Math.hypot(me.p.x-o.q.x,me.p.z-o.q.z)<1&&me.p.y<1.9;if(hit){burst(o.m.position,GOLD,8,3,.06);K.got()}if(hit||o.q.st>1){ar.remove(o.m);return false}return true});
      if(pl.fly){pl.fly=me.hop?1:0;if(!pl.fly){pl.vy=0;pl.air=0;pl.ouch=0;me.mode=''}}
      if(!me.hop){const s=roam();if(s){me.v=5.8;me.yaw=turn(me.yaw,Math.atan2(s.x,s.z),1-Math.exp(-dt*14));me.p.x=clamp(me.p.x+s.x*5.8*dt,-6.4,6.4);me.p.z=clamp(me.p.z+s.z*5.8*dt,-6.4,6.4)}else me.v=0;
        const q=under(me.p),top=.65;pl.vy-=23*dt;me.p.y+=pl.vy*dt;if(q&&me.p.y<=top&&me.p.y>top-.75&&pl.vy<=0){me.p.y=top;pl.vy=0;pl.air=0}else pl.air+=dt;
        if(t-pl.buf<.2&&pl.air<.16){pl.vy=8.6;pl.air=1;pl.buf=-9;on.hop&&on.hop()}me.mode=pl.air>.1?'air':'';
        if(me.p.y<.12){/* hot hot hot: shoot up and land on a safe cushion */const q=safe();pl.ouch=pl.fly=1;me.v=0;burst(me.p.clone().add(V(0,.3,0)),FIRE,26,5,.1);on.thud&&on.thud(false);me.p.y=.2;hop(me,V(q.x,.65,q.z),850,()=>{});me.hop.up=3.4;q.st=0;q.t=t}}
      if(!pal.hop&&t>pl.bot){pl.bot=t+.7+Math.random()*.9;const l=pl.F.filter(q=>!q.st&&Math.hypot(q.x-pal.p.x,q.z-pal.p.z)<4&&Math.hypot(q.x-pal.p.x,q.z-pal.p.z)>.5);if(l.length){const q=l[Math.random()*l.length|0];hop(pal,V(q.x+.3,.65,q.z),480)}}}
    function arena(v){if(v){room.visible=false;ar.visible=true;if(K.pal)K.pal.visible=false;pl={F:[],O:[],t0:K.time,next:0,coin:0,bot:K.time+1,vy:0,air:0,buf:-9,ouch:0,fly:0,hot:std('#ff3b30',{emissive:'#b01808',emissiveIntensity:.8})};const ms=['#3b82f6','#ffc21a','#22a559','#ec4899'].map(C);for(let i=0;i<5;i++)for(let j=0;j<5;j++){const x=(i-2)*S,z=(j-2)*S,mat=ms[(i*2+j)%4],m=mesh(T5,mat,x,.35,z,ar);pl.F.push({x,z,st:0,t:0,mat,m})}me.hop=pal.hop=null;me.mode=pal.mode='';me.p.set(0,.65,S);me.yaw=PI;pal.p.set(S,.65,0);me.v=0}
      else{ar.visible=false;room.visible=true;ar.clear();pl=null;if(K.pal)K.pal.visible=true;for(const a of[me,pal]){a.hop=null;a.mode='';a.v=0}me.p.copy(spot(k,.55));me.yaw=PI;const j=Math.min(n,k+1);pal.p.copy(spot(j,side(j)));pal.yaw=0}cut=true}
    let cut=false;
    return{play:arena,act(){if(pl)pl.buf=K.time},ask(){},
      right(o={}){const a=P[k];for(let i=k;i<(o.k||0)-1;i++)P[i].gone=K.time;k=Math.min(n,o.k||k+1);const b=Math.min(n,k+1);a.gone=K.time;if(b>k)setTimeout(()=>{if(over||pl||K.sc!==room.parent)return;hop(pal,spot(b,side(b)),620,()=>{pal.yaw=0;P[b].w=K.time})},120);me.mode='';hop(me,spot(k,.55),760,()=>{me.yaw=PI;P[k].w=K.time;burst(me.p.clone().add(V(0,.4,0)),GOLD,14,3,.07)});me.hop.up=2;on.hop&&on.hop();return 1250},
      wrong(){const q=P[k];q.sink=Math.min(.5,q.sink+.17);q.w=me.wob=K.time;burst(V(q.x+1.2,.3,q.z+1.4),FIRE,22,4,.1);on.thud&&on.thud(false)},
      end(){over=K.time;me.mode=pal.mode='cheer';me.yaw=.2;pal.yaw=-.2;burst(V(P[n].x,P[n].h+2.4,P[n].z),PARTY,90,7)},
      live(dt){const t=K.time;flow(LV.material);glow.position.set(me.p.x+2,1.6,me.p.z-1);glow.intensity=26+Math.sin(t*7)*5;
        for(const o of pop){const f=(t+o.t*3)%1.6;if(f<dt*1.5||!o.x){const a=Math.random()*TAU2,d=2.8+Math.random()*3.5;o.x=me.p.x+Math.cos(a)*d;o.z=me.p.z+Math.sin(a)*d}o.b.position.set(o.x,-.3+Math.sin(Math.min(1,f/1.1)*PI)*.42,o.z);o.b.scale.setScalar(f<1.1?.5+f*.6:.01)}
        if(pl){survive(dt);if(!pl)return;const w=wide();if(cut){view(V(0,9,9),V(0,0,-1),99,1);cut=false}view(V(me.p.x*.3,w?8.6:10.6,(w?8.2:9.6)+me.p.z*.25),V(me.p.x*.25,-.4,me.p.z*.25-.9),4,dt);return}
        P.forEach((q,i)=>{let y=-q.sink;if(q.gone&&i<k)y-=Math.pow(Math.max(0,t-q.gone-.7),2)*.8;const w=t-q.w;if(w<.6)y-=Math.sin(w/.6*PI)*.14;q.o.position.y=Math.max(-4,y);q.o.rotation.z=w<.8&&q.sink?Math.sin(w*24)*.03*(1-w/.8):0});
        if(!me.hop&&!over)me.p.y=P[k].h+P[k].o.position.y;
        const w=wide();if(cut){view(V(me.p.x*.5+1.6,me.p.y+3.3,me.p.z+6.6),V(me.p.x,me.p.y,me.p.z-3),99,1);cut=false}
        if(over)view(V(me.p.x+.4,me.p.y+1.9,me.p.z+(w?6:7)),V(P[n].x,P[n].h+1.1,P[n].z),2.5,dt);else view(V(me.p.x*.45+1.7,me.p.y+(w?3.1:3.7),me.p.z+(w?5.6:7.2)),V(lerp(me.p.x,P[Math.min(n,k+1)].x,.45),me.p.y+.35,me.p.z-2.6),3.2,dt)},
      tags:()=>['Floor is Lava',k>=n?'Safe!':(n-k)+(n-k===1?' jump to go':' jumps to go')],sun:()=>me.p}};
  const TAU2=PI*2;

  /* ================= Dragon Chase: run off with her gold ================= */
  const dragon=(n,save={})=>{
    stage({top:'#1a1440',hor:'#7a4a86',sun:'#ffd0a0',dir:[.5,.75,.55],floor:'#3a2a4a',fog:.016,cloud:.35,shade:13,env:.85,stars:true});
    const hall=new T.Group(),yard=new T.Group();K.sc.add(hall,yard);yard.visible=false;const brick=new T.MeshStandardMaterial({map:tex('brick.jpg'),color:'#b9a9c9',roughness:.9}),slab=['#8d84a0','#7d7592'].map(c=>std(c,{roughness:.9})),stone=std('#a79fba',{roughness:.85}),rug=std('#b3263a',{roughness:.9}),gold=std('#ffc21a',{metalness:.7,roughness:.25,emissive:'#a86400',emissiveIntensity:.35}),flame=std('#ffb02e',{emissive:'#ff8a1f',emissiveIntensity:2.2});
    const seg=[],heap=[],SL=6,NS=11,r=rng(3),flat=(...a)=>{const m=mesh(...a);m.castShadow=false;return m};for(let i=0;i<NS;i++){const g=new T.Group();hall.add(g);for(const s of[-1,1])for(let a=0;a<2;a++)flat(box(5.94,.5,2.94,.06),slab[(a+i+(s>0?1:0))%2],s*3,-.25,-1.5+a*3,g);flat(box(2.6,.06,6,.02),rug,0,.03,0,g);
      for(const s of[-1,1]){mesh(box(.5,2.2,6,.05),brick,s*6.1,1.1,0,g);mesh(new T.CylinderGeometry(.45,.52,6.4,18),stone,s*5.5,3.2,-3,g);flat(box(1.3,.4,1.3,.08),stone,s*5.5,6.5,-3,g);if((i+(s>0?1:0))%2){mesh(new T.CylinderGeometry(.06,.05,.8,8),std('#4a3426'),s*4.95,2.7,-3,g);const f=mesh(new T.ConeGeometry(.16,.5,10),flame,s*4.95,3.3,-3,g);f.castShadow=false}else{mesh(box(.06,2.6,1.3,.02),std(['#e5484d','#ffc21a','#3b82f6'][i%3],{roughness:.8}),s*4.94,4.4,-3,g)}
        for(let q=0;q<5;q++)heap.push([i,s*(3.4+r()*1.3),.05+q*.02,-2+r()*4])}seg.push(g)}
    const cg=new T.CylinderGeometry(.2,.2,.07,16),coins=new T.InstancedMesh(cg,gold,heap.length),M4=new T.Matrix4();coins.frustumCulled=false;hall.add(coins);
    const lampA=new T.PointLight('#ff9a4a',40,22,1.5);lampA.position.set(-3,4,-3);K.sc.add(lampA);
    const dr=dragonMesh();K.sc.add(dr);const me=K.me=actor(K.look(),.8,0,0);me.yaw=0;
    const bag=mesh(new T.SphereGeometry(.34,18,14),std('#c98a4b',{roughness:.8}),0,0,0);const bt=mesh(new T.ConeGeometry(.2,.25,12),std('#c98a4b'),0,.34,0,bag);bt.rotation.x=PI;for(let i=0;i<4;i++)mesh(new T.CylinderGeometry(.13,.13,.05,14),gold,(i-1.5)*.13,.42+(i%2)*.05,0,bag).rotation.set(1.2,i,0);
    /* her fire: a fan of glowing puffs */
    const puff=[];for(let i=0;i<22;i++){const m=mesh(new T.IcosahedronGeometry(.32,1),std(FIRE[i%3],{emissive:FIRE[i%3],emissiveIntensity:1.6,transparent:true,opacity:.9}),0,-9,0);m.castShadow=m.receiveShadow=false;puff.push(m)}let fire=null;
    function blow(from,to,wide_,ms=700){fire={a:from,b:to,w:wide_,t0:K.time,ms:ms/1000}}
    function fan(){if(!fire){return}const f=(K.time-fire.t0)/fire.ms,d=fire.b.clone().sub(fire.a),sx=-d.z,sz=d.x,l=Math.hypot(sx,sz)||1;puff.forEach((m,i)=>{const q=f*1.5-i/22*.5;if(q<=0||q>=1){m.position.y=-9;return}const o=((i*7%11)/11-.5)*2*fire.w*q;m.position.set(fire.a.x+d.x*q+sx/l*o,fire.a.y+d.y*q+Math.sin(i*3)*.25*q,fire.a.z+d.z*q+sz/l*o);m.scale.setScalar(.6+q*1.9);m.material.opacity=.95*(1-q*q)});if(f>=1){fire=null;puff.forEach(m=>m.position.y=-9)}}
    const FAR=6;let gap=save.gap||3,show=gap,k=0,caught=0,over=0,dash=-9,trip=-9,scroll=0,pl=null,cut=false,near=-9;const dist=g=>-(2.7+g*1.15),mouth=()=>dr.localToWorld(V(0,2.75,2.3));
    /* the yard for your turn: a round court with a wall, gold, and Cinder */
    {const fl=mesh(new T.CylinderGeometry(12,12,.5,56),new T.MeshStandardMaterial({color:'#8d84a0',roughness:.9}),0,-.25,0,yard);fl.castShadow=false;for(let i=0;i<3;i++){const q=mesh(new T.RingGeometry(2.6+i*3.4,2.9+i*3.4,56),std('#6f6786',{roughness:.9}),0,.012,0,yard);q.rotation.x=-1.571;q.castShadow=false}
      for(let i=0;i<22;i++){const a=i/22*PI*2;const w=mesh(box(3.3,1.5,.8,.08),brick,Math.cos(a)*11.8,.75,Math.sin(a)*11.8,yard);w.rotation.y=-a+1.571;if(i%2){const w2=mesh(box(1.4,.7,.85,.06),brick,Math.cos(a)*11.8,1.8,Math.sin(a)*11.8,yard);w2.rotation.y=-a+1.571}}
      for(const a of[.6,2.3,3.9,5.5]){const x=Math.cos(a)*10,z=Math.sin(a)*10;const h=mesh(new T.ConeGeometry(1.3,.9,24),gold,x,.45,z,yard);h.rotation.y=a}}
    const cone=(()=>{const s=new T.Shape();s.moveTo(0,0);s.absarc(0,0,6,-.42,.42,false);s.lineTo(0,0);const m=mesh(new T.ShapeGeometry(s,16),new T.MeshBasicMaterial({color:'#ff2a1f',transparent:true,opacity:.45,depthWrite:false,side:T.DoubleSide}),0,.05,0);m.rotation.x=-1.571;m.rotation.order='YXZ';m.castShadow=m.receiveShadow=false;m.visible=false;return m})();
    function knock(){const t=K.time;pl.safe=t+2;me.v=0;on.thud&&on.thud(false);burst(me.p.clone().add(V(0,1,0)),FIRE,20,4,.1);let a=Math.atan2(me.p.z-pl.d.z,me.p.x-pl.d.x),x=me.p.x+Math.cos(a)*4,z=me.p.z+Math.sin(a)*4;if(Math.hypot(x,z)>9){a+=PI/2;x=pl.d.x+Math.cos(a)*6;z=pl.d.z+Math.sin(a)*6;const l=Math.hypot(x,z);if(l>8.6){x*=8.6/l;z*=8.6/l}}hop(me,V(x,0,z),620)}
    function chase(dt){const t=K.time,d=pl.d,dx=me.p.x-d.x,dz=me.p.z-d.z,far=Math.hypot(dx,dz),want=Math.atan2(dx,dz),off=Math.abs(Math.atan2(Math.sin(want-pl.yaw),Math.cos(want-pl.yaw)));let v=0;
      if(!me.hop){const s=roam();if(s){me.v=5.9;me.yaw=turn(me.yaw,Math.atan2(s.x,s.z),1-Math.exp(-dt*14));me.p.x+=s.x*5.9*dt;me.p.z+=s.z*5.9*dt;const l=Math.hypot(me.p.x,me.p.z);if(l>10.2){me.p.x*=10.2/l;me.p.z*=10.2/l}}else me.v=0}
      if(pl.aim){const f=t-pl.aim;cone.visible=f<1;cone.material.opacity=.28+.25*Math.abs(Math.sin(f*11));if(f>1&&!pl.shot){pl.shot=1;dr.userData.roar=t-.25;const a=V(d.x+Math.sin(pl.yaw)*1.9,2.4,d.z+Math.cos(pl.yaw)*1.9);blow(a,V(d.x+Math.sin(pl.yaw)*7.6,.5,d.z+Math.cos(pl.yaw)*7.6),2.6)}
        if(f>1.05&&f<1.55&&t>pl.safe&&!me.hop&&far<7.7&&off<.47)knock();if(f>1.9){pl.aim=0;pl.shot=0;pl.cool=t+1.6}}
      else if(t-pl.t0>1){pl.yaw=turn(pl.yaw,want,1-Math.exp(-dt*2.2));v=Math.min(4.1,2.7+(t-pl.t0)*.07)*(off>1?.45:1);if(far>1.7){d.x+=Math.sin(pl.yaw)*v*dt;d.z+=Math.cos(pl.yaw)*v*dt}const l=Math.hypot(d.x,d.z);if(l>9){d.x*=9/l;d.z*=9/l}if(far<6&&far>2.6&&off<.35&&t>pl.cool){pl.aim=t;cone.rotation.y=pl.yaw-1.571;cone.position.set(d.x+Math.sin(pl.yaw)*1.7,.06,d.z+Math.cos(pl.yaw)*1.7)}
        if(far<1.75&&t>pl.safe&&!me.hop){dr.userData.roar=t;knock();pl.cool=t+1}}
      dr.position.set(d.x,0,d.z);dr.rotation.y=pl.yaw;dragonLive(dr,t,dt,v);
      if(t>pl.coin){pl.coin=t+.55;if(pl.O.length<8){const a=Math.random()*PI*2,q=1.5+Math.random()*7.5,m=coin(mesh);yard.add(m);m.position.set(Math.cos(a)*q,.8,Math.sin(a)*q);pl.O.push(m)}}
      pl.O=pl.O.filter(m=>{m.rotation.y=t*3;if(!me.hop&&Math.hypot(m.position.x-me.p.x,m.position.z-me.p.z)<1){burst(m.position,GOLD,8,3,.06);yard.remove(m);K.got();return false}return true})}
    return{ask(){},walk(){},
      play(v){cut=true;fire=null;puff.forEach(m=>m.position.y=-9);cone.visible=false;if(v){hall.visible=bag.visible=false;yard.visible=true;pl={t0:K.time,d:V(0,0,-6.5),yaw:0,cool:K.time+2.5,safe:0,coin:0,aim:0,shot:0,O:[]};me.p.set(0,0,3);me.yaw=PI;me.v=0;dr.userData.roar=K.time}else{pl.O.forEach(m=>yard.remove(m));pl=null;hall.visible=bag.visible=true;yard.visible=false;me.hop=null;me.mode='';me.p.set(.8,0,0);me.yaw=0}},
      right({first}={}){k++;dash=K.time;gap=Math.min(FAR,gap+(first?1:.5));setTimeout(()=>{if(K.sc===dr.parent&&!over&&!pl)burst(me.p.clone().add(V(0,1.6,.5)),GOLD,20,4,.08)},250);return 1200},
      wrong(){const t=K.time;trip=t;gap-=1;dr.userData.roar=t;setTimeout(()=>{if(K.sc!==dr.parent||pl||over)return;const a=mouth();blow(a,V(me.p.x,1,me.p.z-1.1),1.1,650);on.thud&&on.thud(false)},260);if(gap<=0){caught++;near=t;gap=3;show=.1;setTimeout(()=>{if(K.sc!==dr.parent||pl||over)return;burst(me.p.clone().add(V(0,1.5,0)),['#5b5566','#8d84a0','#ffb02e'],40,4,.13);hop(me,V(.8,0,0),900);me.hop.up=2.6},700)}},
      caught:()=>caught,
      end(){over=K.time;me.mode='cheer';me.v=0;gap=5;burst(V(.4,3,0),PARTY,90,7)},
      live(dt){const t=K.time;fan();if(pl){chase(dt);if(!pl)return;const w=wide();lampA.position.set(0,6,0);const c=V(me.p.x*.62+pl.d.x*.22,0,me.p.z*.62+pl.d.z*.22);if(cut){view(V(c.x,10,c.z+10),c,99,1);cut=false}view(V(c.x,w?6.4:8.6,c.z+(w?8.2:9.6)),V(c.x,.9,c.z-1),4,dt);return}
        const d=t-dash,b=d<1.1?Math.sin(d/1.1*PI):0,sp=over?0:6+b*9;scroll+=sp*dt;seg.forEach((g,i)=>{let z=(i*SL-scroll)%(NS*SL);if(z<0)z+=NS*SL;g.position.z=z-NS*SL+14});heap.forEach(([i,x,y,z],j)=>coins.setMatrixAt(j,M4.makeTranslation(x,y,seg[i].position.z+z)));coins.instanceMatrix.needsUpdate=true;
        show=lerp(show,gap,1-Math.exp(-dt*2));const ty=t-trip;if(!me.hop&&!over){me.v=5+b*4;me.p.z=b*.8;me.p.x=.8+Math.sin(t*.8)*.25;me.yaw=Math.cos(t*.8)*.06;me.wob=ty<.7?trip:-9}
        dr.position.set(-1.25+Math.sin(t*.6)*.3,0,over?-6.4:dist(show));dr.rotation.y=over?.2:Math.sin(t*.6)*.04+.16;dragonLive(dr,t,dt,over?0:3.6);if(over&&t-over<3)dr.userData.head.rotation.x=.45;lampA.position.set(-2.5,4.2,dr.position.z+3.4);
        bag.position.set(me.p.x+.5,1.5+me.p.y+Math.abs(Math.sin(t*9))*.05,me.p.z-.2);
        const w=wide(),y=ty<.6?Math.sin(ty*60)*.05*(1-ty/.6):0;if(cut){view(V(.1,2,6),V(-.2,1.7,-2.6),99,1);cut=false}view(V(w?.1:.05,w?1.9:2.1,w?5:6.4),V(w?-.35:-.2,1.75,-2.6),3,dt);K.cam.position.x+=y;K.cam.position.y+=y},
      tags:()=>['Cinder: '+FEET+' feet tall',over?'You got away!':gap>=5?'Far behind':gap>=3?'Behind you':gap>=1.5?'Close!':'Very close!'],sun:()=>pl?V(0,0,0):V(0,0,-2.5)}};
  return{lava,dragon}}
