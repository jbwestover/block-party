/* Dino Egg Dash and Football Drive. K is the toolkit from games.js. */
import {T,V,rng,box,std,fab,tex,tuft,leafMat,boulder} from './world.js';
import {coin} from './play.js';
import {rex,raptor,trike,ball} from './dinos.js';
import {dino} from './dinos2.js';
const {clamp,lerp}=T.MathUtils,PI=Math.PI,ease=q=>q*q*(3-2*q),turn=(a,b,k)=>a+Math.atan2(Math.sin(b-a),Math.cos(b-a))*k;
const GOLD=['#ffb514','#ffe27a','#ff8a00'],PARTY=['#ffc21a','#ef4444','#22c55e','#3b82f6','#ec4899'];
const text=(s,c,px=150)=>{const a=document.createElement('canvas');a.width=a.height=256;const g=a.getContext('2d');g.font=`700 ${px}px Fredoka,system-ui,sans-serif`;g.textAlign='center';g.textBaseline='middle';g.lineWidth=18;g.strokeStyle='rgba(20,20,40,.75)';g.strokeText(s,128,134);g.fillStyle=c;g.fillText(s,128,134);const t=new T.CanvasTexture(a);t.colorSpace=T.SRGBColorSpace;return new T.Sprite(new T.SpriteMaterial({map:t,transparent:true,depthWrite:false}))};

export function quest(K){
  const {stage,mesh,inst,actor,hop,burst,view,wide,on}=K,roam=()=>K.steer()||K.drag();
  const cyl=(a,b,h,n=20)=>new T.CylinderGeometry(a,b,h,n),flat=(...a)=>{const m=mesh(...a);m.castShadow=false;return m};

  /* ================= Dino Egg Dash: tiptoe to the nest, take an egg, bring it home ================= */
  const ZONE=[{sky:{top:'#2f86dc',hor:'#d8ecd0',sun:'#fff0d0',floor:'#6f8f4a'},g:'grass.jpg',gc:'#cfe0b0',leaf:'#4f9a3c',rock:'#8d9096',egg:['#f3ead2','#6fae4a'],rex:'#c2553a'},
    {sky:{top:'#4a78c8',hor:'#ffc48a',sun:'#ffd9a8',floor:'#a8693c'},g:'sand.jpg',gc:'#f0b078',leaf:'#8a9a48',rock:'#b5683c',egg:['#8fc7ff','#7a3fd0'],rex:'#7a5fc0'},
    {sky:{top:'#2a1836',hor:'#d8603a',sun:'#ffc09a',floor:'#3a2628'},g:'rock.jpg',gc:'#8a7078',leaf:'#6a4a3a',rock:'#4a3a42',egg:['#ffc21a','#fff3b0'],rex:'#4f9a8b'}];
  const eggTex=(a,b)=>{const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d');g.fillStyle=a;g.fillRect(0,0,128,128);g.fillStyle=b;const r=rng(7);for(let i=0;i<16;i++){g.beginPath();g.ellipse(r()*128,20+r()*88,5+r()*7,6+r()*7,0,0,7);g.fill()}const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t};
  const eggs=(n,save={})=>{
    const zi=save.zone||0,Z=ZONE[zi];stage({...Z.sky,dir:[.45,.75,.5],fog:.012,cloud:zi===2?.8:.5,shade:15,env:.85});
    const gr=flat(new T.PlaneGeometry(130,130),new T.MeshStandardMaterial({map:tex(Z.g,26,26),color:Z.gc,roughness:.95}),0,0,-8);gr.rotation.x=-PI/2;
    const r=rng(11+zi),path=new T.Group(),yard=new T.Group();K.sc.add(path,yard);yard.visible=false;const far=[];for(let i=0;i<70;i++){const a=r()*PI*2,d=17+r()*26;far.push([Math.cos(a)*d,0,Math.sin(a)*d-5,.8+r()*.9,r()*6])}
    /* trees, rocks and ferns outside both the path and the yard */
    if(zi<2){inst(cyl(.16,.26,3.4,8),std('#6e4a2c',{roughness:.95}),far.map(([x,y,z,s,a])=>[x,1.6*s,z,s,a]));for(const[dy,q]of[[3.6,1.5],[4.5,1.05]])inst(new T.IcosahedronGeometry(q,1),std(Z.leaf,{roughness:.9,flatShading:true}),far.map(([x,y,z,s,a])=>[x+Math.sin(a+dy)*.3,dy*s,z,s,a]))}
    else for(const[x,z,s]of[[-19,-30,1.3],[14,-38,1.7],[31,-20,1]]){mesh(cyl(2.6*s,9*s,11*s,10),std('#3a2c34',{roughness:.95,flatShading:true}),x,5.2*s,z);flat(cyl(2.4*s,2.4*s,.3,20),std('#ff7a1f',{emissive:'#ff5a10',emissiveIntensity:1.8}),x,10.6*s,z)}
    inst(boulder(4),std(Z.rock,{roughness:.95}),Array.from({length:zi===2?46:24},()=>{const a=r()*PI*2,d=13.5+r()*18;return[Math.cos(a)*d,0,Math.sin(a)*d-5,.5+r()*1.3,r()*6]}));
    if(zi<2){const G=[];for(let i=0;i<260;i++){const x=(r()-.5)*26,z=9-r()*30;if(Math.abs(x)<2.4)continue;G.push([x,-.02,z,.7+r()*.9,r()*6])}const q=inst(tuft(),leafMat('tuft',zi?'#d8b878':'#a8c890'),G,false);K.sc.remove(q);path.add(q)}
    const eg=new T.SphereGeometry(.3,24,18);eg.scale(1,1.28,1);const em=new T.MeshStandardMaterial({map:eggTex(...Z.egg),roughness:.35,...(zi===2?{metalness:.35,emissive:'#7a4a00',emissiveIntensity:.35}:{})}),egg=o=>mesh(eg,em,0,0,0,o);
    const nest=(x,z,s,o)=>{const g=new T.Group();g.position.set(x,0,z);g.scale.setScalar(s);o.add(g);const st=std('#8a6236',{roughness:1}),q=rng(5);flat(cyl(.95,1.05,.18,24),st,0,.09,0,g);for(let i=0;i<34;i++){const a=i/34*PI*2,m=mesh(cyl(.035,.035,.95,5),i%2?st:std('#b58a4e',{roughness:1}),Math.cos(a)*.95,.16+q()*.24,Math.sin(a)*.95,g);m.rotation.set(1.571+(q()-.5)*.5,0,a+(q()-.5)*.5)}return g};
    /* steps: 0 to n/2 go up to the nest, the rest come back */
    const half=n/2,Zs=k=>k<=half?4-k*(11.2/half):4-(n-k)*(11.2/half),at=k=>V(k>=n||!k?0:Math.sin(k*2.1)*.5,0,Zs(k));
    const home=nest(1.5,4.1,.85,path),big=nest(-.1,-9.2,1.25,path),E=[[-.35,.1],[.35,.15],[0,-.35]].map(([x,z])=>{const e=egg(big);e.position.set(x,.5,z);e.rotation.z=x*.5;return e});
    for(const s of[-1,1]){const b=mesh(new T.IcosahedronGeometry(1.15,2),std(zi===2?'#5a4a48':Z.leaf,{roughness:.95,flatShading:true}),s*3.5,.55,-1.5-(s>0?3:0),path);b.scale.y=.8}
    const R=rex(Z.rex,1.95),U=R.userData,lids=[-1,1].map(s=>{const l=mesh(box(.27,.26,.06,.05),fab(Z.rex),s*.3,.46,.76,U.h);l.castShadow=false;return l});R.position.set(.5,0,-12.6);R.rotation.y=-.05;K.sc.add(R);
    const zz=[0,1,2].map(i=>{const s=text('Z','#ffffff');K.sc.add(s);return s}),bang=text('!','#ff4a3d',210);bang.scale.setScalar(1.6);bang.visible=false;K.sc.add(bang);
    let up=0,want=0,k=0,stir=0,over=0,eye=-9,roar=-9,mv=null,pl=null,cut=false,baby=null,hatch=0;const me=K.me=actor(K.look(),0,0,4);me.yaw=PI;const mine=egg(K.sc);mine.visible=false;
    /* up = 0 asleep on the ground, 1 standing */
    function rexLive(t,moving){const s=1-up;U.live(t*(s>.5?.55:1));U.B.position.y=1.05-s*.62;U.h.rotation.x=lerp(U.h.rotation.x,.5+Math.sin(t*1.4)*.03,s);if(s>.5){U.h.rotation.y*=.2;U.j.rotation.x=0;U.B.scale.setScalar(1+Math.sin(t*1.5)*.015)}else{U.B.scale.setScalar(1);const q=t-roar;if(q<1.1)U.j.rotation.x=.75*Math.sin(clamp(q/1.1,0,1)*PI);if(moving){U.B.rotation.z=Math.sin(t*9)*.07;U.B.position.y+=Math.abs(Math.sin(t*9))*.08}}
      const peek=t-eye<1.5;lids[0].visible=s>.5&&!peek;lids[1].visible=s>.5;const hx=R.position.x+Math.sin(R.rotation.y)*2,hz=R.position.z+Math.cos(R.rotation.y)*2;zz.forEach((q,i)=>{const f=(t*.38+i/3)%1;q.visible=s>.6&&!peek;q.position.set(hx+.5+f*.9,3+f*2.1,hz);q.scale.setScalar(.5+f*.8);q.material.opacity=Math.min(1,(1-f)*2)})}
    const say=()=>{const a=me.p.clone();return V(a.x+Math.sin(me.yaw)*.42,a.y+1.02+Math.abs(Math.sin(K.time*8))*(me.v>.3?.05:0),a.z+Math.cos(me.yaw)*.42)};
    /* your turn: carry eggs home while he sleeps */
    const HOME=V(0,0,7),hn=nest(0,7,1.15,yard),pool=[];{const q=flat(new T.RingGeometry(2.25,2.5,48),new T.MeshBasicMaterial({color:'#ffd21a',transparent:true,opacity:.95}),0,.03,7,yard);q.rotation.x=-PI/2;for(let i=0;i<20;i++){const a=i/20*PI*2;mesh(boulder(3),std(Z.rock,{roughness:.95}),Math.cos(a)*12,0,Math.sin(a)*12,yard).scale.setScalar(.75+(i%3)*.2)}}
    const lay=()=>{let x,z,i=0;do{const a=Math.random()*PI*2,d=2+Math.random()*7.5;x=Math.cos(a)*d;z=Math.sin(a)*d}while(++i<20&&(z>2.5||pl.E.some(e=>Math.hypot(e.x-x,e.z-z)<2.4)||Math.hypot(R.position.x-x,R.position.z-z)<2.2));const m=egg(yard);m.scale.setScalar(1.35);m.position.set(x,.5,z);pl.E.push({m,x,z})};
    function dash(dt){const t=K.time,d=pl.d;let going=false;
      if(!me.hop){const s=roam(),sp=pl.c?5.1:6.1;if(s){me.v=sp;me.yaw=turn(me.yaw,Math.atan2(s.x,s.z),1-Math.exp(-dt*14));me.p.x+=s.x*sp*dt;me.p.z+=s.z*sp*dt;const l=Math.hypot(me.p.x,me.p.z);if(l>10.6){me.p.x*=10.6/l;me.p.z*=10.6/l}}else me.v=0}
      const safe=me.p.distanceTo(HOME)<2.5,dx=me.p.x-d.x,dz=me.p.z-d.z,dist=Math.hypot(dx,dz);
      if(!pl.c&&!me.hop){const e=pl.E.find(e=>Math.hypot(e.x-me.p.x,e.z-me.p.z)<.95);if(e){pl.c=e;pl.E.splice(pl.E.indexOf(e),1);burst(e.m.position,GOLD,8,3,.06)}}
      if(pl.c){pl.c.m.position.copy(say());if(safe){const m=pl.c.m;pl.c=null;m.position.set((pl.n%3-1)*.42,.55,7+(pl.n%2)*.35);pl.H.push(m);if(pl.H.length>6)yard.remove(pl.H.shift());pl.n++;burst(V(0,1.2,7),PARTY,30,5,.09);K.got(3)}}
      if(pl.E.length<4&&t>pl.lay){pl.lay=t+.7;lay()}
      if(t>pl.until){if(pl.st==='zzz'){pl.st='wake';pl.until=t+1;roar=t+.2}else if(pl.st==='wake'){pl.st='hunt';pl.until=t+4.2}else{pl.st='zzz';pl.until=t+3.2+Math.random()*1.6}}
      want=pl.st==='zzz'?0:1;bang.visible=pl.st==='wake';bang.position.set(d.x,6.4+Math.sin(t*14)*.1,d.z);
      if(pl.st==='hunt'){const tx=safe?0:me.p.x,tz=safe?-2:me.p.z,a=Math.atan2(tx-d.x,tz-d.z),l=Math.hypot(tx-d.x,tz-d.z);pl.yaw=turn(pl.yaw,a,1-Math.exp(-dt*3));if(l>1.2){going=true;const v=Math.min(4.3,3.3+(t-pl.t0)*.05);d.x+=Math.sin(pl.yaw)*v*dt;d.z+=Math.cos(pl.yaw)*v*dt}
        if(!safe&&dist<2&&t>pl.safe&&!me.hop){pl.safe=t+2;roar=t;on.thud&&on.thud(false);if(pl.c){const m=pl.c.m;burst(m.position,Z.egg,16,4,.08);yard.remove(m);pl.c=null}burst(me.p.clone().add(V(0,1,0)),['#fff','#d9c8a0'],18,4,.1);me.v=0;hop(me,V(HOME.x+(Math.random()-.5),0,HOME.z-1),850);me.hop.up=3;pl.until=t+.7}}
      R.position.set(d.x,0,d.z);R.rotation.y=pl.yaw;return going}
    const clear=()=>{if(baby){K.sc.remove(baby);K.free(baby);baby=null}};
    /* the dino book: one hatched dinosaur on a rock */
    let rockTop=null,bookOn=false;const flip=id=>{if(!rockTop){rockTop=mesh(cyl(1.5,1.8,.6,9),std(Z.rock,{roughness:.95,flatShading:true}),0,.3,1.2);bookOn=true;me.p.set(-2.3,0,2);me.yaw=.6;me.v=0;R.visible=false;home.visible=big.visible=false;zz.forEach(q=>q.material.opacity=0);cut=true}clear();baby=dino(id,2.3);baby.position.set(0,.6,1.2);K.sc.add(baby);hatch=K.time;burst(V(0,1.8,1.2),GOLD,16,4,.07)};if(save.show)flip(save.show);
    return{flip,where:()=>pl&&{me:me.p,rex:pl.d,st:pl.st,c:!!pl.c,E:pl.E},ask(){},
      play(v){cut=true;if(v){path.visible=false;yard.visible=true;mine.visible=false;pl={t0:K.time,d:V(0,0,-2.5),yaw:0,st:'zzz',until:K.time+4,E:[],H:[],n:0,c:null,lay:0,safe:0};for(let i=0;i<4;i++)lay();mv=null;me.hop=null;me.mode='';me.p.set(0,0,7);me.yaw=PI;me.v=0;up=want=0}
        else{for(const e of pl.E)yard.remove(e.m);pl.H.forEach(m=>yard.remove(m));if(pl.c)yard.remove(pl.c.m);pl=null;bang.visible=false;path.visible=true;yard.visible=false;R.position.set(.5,0,-12.6);R.rotation.y=-.05;up=want=0;me.hop=null;me.mode='';me.v=0;me.p.copy(at(k));me.yaw=k<half?PI:0;mine.visible=k>=half}},
      right(o={}){stir=0;want=0;const a=me.p.clone();k=Math.min(n,o.k||k+1);const b=at(k);if(mv&&mv.then)mv.then();me.yaw=b.z<a.z?PI:0;mv={a,b,t0:K.time,s:k>half?1.05:1.35,then:k===half?()=>{mine.visible=true;E[2].visible=false;burst(V(-.1,1,-9),GOLD,30,5,.08);me.yaw=0}:null};return k===half?1700:1350},
      wrong(){const t=K.time;stir++;me.wob=t;if(stir<3){eye=t;return}/* three misses in a row: he sits up, you duck, and he goes back to sleep */stir=0;want=1;roar=t+.35;on.thud&&on.thud(false);const p=me.p.clone();setTimeout(()=>{if(K.sc!==R.parent||pl||over)return;hop(me,V(p.x-.9,0,p.z+.4),420)},500);setTimeout(()=>{if(K.sc!==R.parent||pl||over)return;want=0;if(!mv)hop(me,p,420,()=>{me.yaw=k<half?PI:0})},2300)},
      end(){over=K.time;me.v=0;me.yaw=.5;me.mode='cheer'},
      live(dt){const t=K.time,w=wide();let going=false;up=lerp(up,want,1-Math.exp(-dt*(want?5:2)));
        if(bookOn){baby.userData.live(t,false);const q=clamp((t-hatch)/.35,0,1);baby.scale.setScalar(.3+.7*ease(q));baby.rotation.y=.55+Math.sin((t-hatch)*.7)*.6;if(cut){view(V(.3,2.4,8),V(-.2,1.4,1),99,1);cut=false}view(V(.3,2.4,w?7:8.4),V(w?-.3:-.1,1.55,1),3,dt);return}
        if(pl){going=dash(dt);rexLive(t,going);if(!pl)return;if(cut){view(V(0,12,14),V(0,0,1),99,1);cut=false}view(V(me.p.x*.55,w?9.4:12,me.p.z*.55+(w?8.8:10.2)),V(me.p.x*.55,.3,me.p.z*.55-1),4,dt);return}
        rexLive(t,false);
        if(mv){const q=clamp((t-mv.t0)/mv.s,0,1);me.p.lerpVectors(mv.a,mv.b,ease(q));me.v=k>half?5:1.6;if(q>=1){const f=mv.then;mv=null;me.v=0;if(f)f()}}
        if(over){const q=t-over;if(q<.5){mine.position.lerp(V(1.5,.62,4.1),.2)}else if(q<1.35){mine.position.set(1.5+Math.sin(q*48)*.05,.62+Math.abs(Math.sin(q*24))*.06,4.1);mine.rotation.z=Math.sin(q*40)*.16}else if(!baby){mine.visible=false;baby=dino(save.dino||'trike',1.25);baby.position.set(1.5,.3,4.1);K.sc.add(baby);burst(V(1.5,1,4.1),Z.egg.concat(PARTY),80,6,.09)}
          if(baby){const f=clamp((q-1.35)/.4,0,1);baby.scale.setScalar(Math.max(.05,ease(f)*(1+Math.sin(f*PI)*.25)));baby.userData.live(t,q<3);baby.rotation.y=.1+Math.sin(t)*.35}
          view(V(1.1,1.9,w?9:10.2),V(.8,.95,4),2.6,dt);return}
        if(mine.visible)mine.position.copy(say());
        if(cut){view(V(1.9,3,me.p.z+7),V(0,1.2,me.p.z-3),99,1);cut=false}
        const back=k>=half&&!mv||k>half;view(V(back?-1.3:1.7,w?2.7:3.4,me.p.z+(w?5.6:7)),V(back?.5:-.1,w?1.25:1.4,me.p.z-(back?3:4.5)),2.8,dt)},
      tags:()=>['Dino Egg Dash',bookOn?'Dino book':over||k>=n?'Safe at home!':k<half?(half-k)+(half-k===1?' step to the nest':' steps to the nest'):(n-k)+(n-k===1?' step to home':' steps to home')],sun:()=>pl?V(0,0,0):bookOn?V(0,0,0):V(0,0,me.p.z-3)}};

  /* ================= Football Drive: every right answer moves the ball ================= */
  const Y=5;/* metres for 10 yards on the field */
  const drive=(n,save={})=>{
    stage({top:'#1f5fc0',hor:'#ffd9a8',sun:'#fff0d4',dir:[.5,.7,.45],floor:'#4f8a3c',fog:.006,cloud:.45,shade:16,env:.85});
    const field=(()=>{const c=document.createElement('canvas');c.width=512;c.height=2048;const g=c.getContext('2d'),q=2048/60,y=z=>(z+5)*q;for(let i=0;i<12;i++){g.fillStyle=i===0?'#2f62c8':i===11?'#c8402f':i%2?'#4c9a3c':'#57a945';g.fillRect(0,i*5*q,512,5*q+1)}g.fillStyle='#fff';for(let i=0;i<=10;i++)g.fillRect(20,y(i*5)-3,472,6);for(let i=0;i<50;i++)for(const x of[180,320])g.fillRect(x,y(i)-1.5,14,3);g.fillRect(16,0,7,2048);g.fillRect(489,0,7,2048);g.font='700 52px Fredoka,system-ui,sans-serif';g.textAlign='center';g.textBaseline='middle';for(let i=1;i<10;i++){const s=String((i<6?i:10-i)*10);g.fillText(s,90,y(i*5));g.fillText(s,422,y(i*5))}g.font='700 100px Fredoka,system-ui,sans-serif';g.fillText('DINOS',256,y(52.5));g.fillText('HOME',256,y(-2.5));
      /* the picture is drawn with your own end first, so turn it to match the field */const o=document.createElement('canvas');o.width=512;o.height=2048;const h=o.getContext('2d');const row=(a,b)=>{const H=5*q;h.drawImage(c,0,a*H,512,H,0,b*H,512,H)};for(let i=0;i<12;i++)row(i,11-i);
      const t=new T.CanvasTexture(o);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t})();
    const gr=flat(new T.PlaneGeometry(150,170),new T.MeshStandardMaterial({map:tex('grass.jpg',30,34),color:'#a8c890',roughness:.95}),0,-.02,-25);gr.rotation.x=-PI/2;const F=flat(new T.PlaneGeometry(18,60),new T.MeshStandardMaterial({map:field,roughness:.9}),0,.01,-25);F.rotation.x=-PI/2;
    const yel=std('#ffd23f',{roughness:.35}),posts=z=>{mesh(cyl(.14,.16,2.4),yel,0,1.2,z);mesh(box(5.2,.2,.2,.08),yel,0,2.4,z);for(const s of[-1,1])mesh(cyl(.1,.11,5),yel,s*2.55,4.9,z)};posts(-55.4);posts(5.4);
    /* the stands and the crowd */
    const seat=std('#8f97a8',{roughness:.9}),r=rng(9),fans=[[],[]];for(const s of[-1,1])for(let i=0;i<4;i++){flat(box(1.7,.9+i*.9,58,.05),seat,s*(12.3+i*1.7),.45+i*.45,-25);for(let j=0;j<32;j++)if(r()<.86)fans[(i+j)%2].push([s*(12.3+i*1.7),1.25+i*.9,2.6-j*1.78+(r()-.5)*.5,1,s>0?-1.57:1.57])}
    const crowd=fans.map(L=>{const g=new T.Group();K.sc.add(g);const b=inst(box(.62,.7,.42,.1),std('#ffffff',{roughness:.8}),L,false),h=inst(box(.4,.4,.38,.1),std('#ffffff',{roughness:.8}),L.map(([x,y,z,s,a])=>[x,y+.55,z,s,a]),false),c=new T.Color();L.forEach((_,i)=>{b.setColorAt(i,c.set(PARTY[(r()*5)|0]));h.setColorAt(i,c.set(['#f2c9a0','#c98e62','#8d5a3a','#6b4028'][(r()*4)|0]))});for(const m of[b,h]){m.receiveShadow=false;K.sc.remove(m);g.add(m)}return g});
    const zOf=k=>-Y*(1+k)-(k>=n?1.7:0),others=[0,1].map(i=>(save.team||['nova','rex'])[i]);
    const me=K.me=actor(K.look(),0,0,zOf(0)+1.6);me.yaw=PI;const qb=actor({char:others[0]},-1.5,0,zOf(0)+3),bl=actor({char:others[1]},1.7,0,zOf(0)+.9);qb.yaw=bl.yaw=PI;const mates=[qb,bl],MX=[-1.5,1.7],MZ=[3,.9];
    const D=[[raptor('#c2553a',1.35),-2.6],[trike('#7a5fc0',1.25),.7],[raptor('#d99a2c',1.35),3.3]].map(([m,x],i)=>{K.sc.add(m);m.position.set(x,0,zOf(0)-2.2);return{m,x,a:0,i}});
    const B=ball('foot',.17);K.sc.add(B);const line=flat(box(17.4,.02,.12,.005),new T.MeshBasicMaterial({color:'#ffd23f'}),0,.03,zOf(0));
    let k=0,mv=null,bad=null,over=0,cut=false,pl=null,kind='run',cheer=-9;const tuck=()=>V(me.p.x+Math.cos(me.yaw)*-.34,me.p.y+1.0,me.p.z+Math.sin(me.yaw)*.34+Math.cos(me.yaw)*.22);
    const row=dt=>{const z=zOf(k),q=1-Math.exp(-dt*3.5);D.forEach(d=>{const tz=z-(k>=n?1.6:2.2),x=d.x+Math.sin(K.time*.9+d.i*2)*.25,go=Math.abs(d.m.position.z-tz)>.4;d.m.position.x=lerp(d.m.position.x,x,q);d.m.position.z=lerp(d.m.position.z,tz,q);d.m.rotation.set(0,turn(d.m.rotation.y,0,q),0);d.m.userData.live(K.time+d.i,go)});mates.forEach((a,i)=>{const w=V(MX[i],0,z+MZ[i]);if(a.p.distanceTo(w)>.15){K.walkTo(a,w,dt,8,.12)}else{a.v=0;a.yaw=turn(a.yaw,PI,q)}})};
    /* your turn, part one: run the whole field and dodge */
    const lane=z=>{const x=(Math.random()-.5)*11;return{x,z,dir:Math.random()<.5?-1:1}};
    function field1(){pl.O.forEach(o=>K.sc.remove(o));pl.O=[];for(let i=0;i<7;i++){const x=(Math.random()-.5)*10;for(let j=0;j<3;j++){const m=coin(mesh);K.sc.add(m);m.position.set(x,.8,-6-i*6.3-j*1.5);pl.O.push(m)}}D.forEach((d,i)=>{const q=lane(-13-i*12);d.m.position.set(q.x,0,q.z);d.hit=0});me.p.set(0,0,0);me.yaw=PI;pl.td=0}
    function run(dt){const t=K.time;if(pl.td){me.v=0;me.mode='cheer';if(t-pl.td>1.1){me.mode='';field1();cut=true}}
      else{const w=K.want(me.p.x,7.8),sl=t-pl.trip<.7?.3:Math.min(1,.4+(t-pl.t0));pl.vx=lerp(pl.vx,w*7.5,1-Math.exp(-dt*11));me.p.x=clamp(me.p.x+pl.vx*dt,-8,8);me.p.z-=8.2*sl*dt;me.v=8.2;me.yaw=PI-pl.vx*.08;if(me.p.z<-51.5){pl.td=cheer=t;burst(me.p.clone().add(V(0,2,0)),PARTY,70,6);K.got(3)}}
      pl.O=pl.O.filter(m=>{m.rotation.y=t*3;if(Math.abs(m.position.z-me.p.z)<.8&&Math.abs(m.position.x-me.p.x)<1){burst(m.position,GOLD,6,3,.06);K.sc.remove(m);K.got();return false}return true});
      D.forEach(d=>{const p=d.m.position,dz=me.p.z-p.z;if(d.hit){const f=Math.min(1,(t-d.hit)/.5);d.m.rotation.z=f*1.4;return}d.m.rotation.z=0;if(!pl.td&&dz<13&&dz>-1){p.x+=clamp(me.p.x-p.x,-1,1)*3.4*dt;p.z+=1.6*dt;d.m.rotation.y=Math.atan2(me.p.x-p.x,Math.max(.4,dz));d.m.userData.live(t+d.i,true);if(Math.hypot(me.p.x-p.x,dz)<1&&t>pl.trip+1.2){pl.trip=me.wob=t;d.hit=t;on.thud&&on.thud(false);burst(me.p.clone().add(V(0,1,0)),['#fff','#7fc46a'],14,4,.08)}}else d.m.userData.live(t+d.i,false)});
      B.position.copy(tuck());B.rotation.set(0,me.yaw+PI/2,.3)}
    /* part two: field goals. The arrow swings, tap to kick */
    const arrow=(()=>{const g=new T.Group(),m=new T.MeshBasicMaterial({color:'#ffd23f',transparent:true,opacity:.95}),a=flat(box(.26,.03,2.2,.01),m,0,0,-1.5,g),b=flat(new T.CircleGeometry(.55,3),m,0,.01,-2.9,g);b.rotation.set(-PI/2,0,PI/2);K.sc.add(g);g.visible=false;return g})();
    const spotK=()=>V(0,0,-55.4+pl.d);
    const tee=()=>{const p=spotK();B.position.set(0,.26,p.z);B.rotation.set(0,0,PI/2);me.p.set(.9,0,p.z+1.5);me.yaw=PI-.35;me.v=0;me.mode='';pl.k=0;arrow.position.set(0,.06,p.z)};
    function kick(dt){const t=K.time,p=spotK();if(!pl.k){pl.a=Math.sin((t-pl.t0)*2.1)*.5;arrow.rotation.y=-pl.a;arrow.visible=true;B.position.set(0,.26,p.z)}
      else{arrow.visible=false;const q=(t-pl.k)/.95;me.p.x=lerp(.9,.25,Math.min(1,q*5));me.p.z=p.z+lerp(1.5,.5,Math.min(1,q*5));if(q<1.25){const f=Math.max(0,q-.12);B.position.set(Math.tan(pl.a)*pl.d*f/.88,.26+Math.sin(Math.min(1,f/1.25)*PI)*5.2,p.z-pl.d*f/.88);B.rotation.x=-t*14}
        if(q>1&&!pl.done){pl.done=1;if(Math.abs(Math.tan(pl.a)*pl.d)<2.45){pl.good++;cheer=t;me.mode='cheer';me.yaw=PI;burst(V(0,5,-55),PARTY,60,6);K.got(3);pl.next=Math.min(27,pl.d+3)}else{me.wob=t;on.thud&&on.thud(false);pl.next=Math.max(13,pl.d-2)}}
        if(q>1.75){pl.d=pl.next;pl.done=0;tee()}}
      D.forEach(d=>d.m.userData.live(t+d.i,false))}
    const reset=()=>{const z=zOf(k);me.p.set(0,0,z+1.6);me.yaw=PI;me.v=0;me.mode='';me.hop=null;D.forEach(d=>{d.m.position.set(d.x,0,z-2.2);d.m.rotation.set(0,0,0);d.hit=0});mates.forEach((a,i)=>{a.p.set(MX[i],0,z+MZ[i]);a.yaw=PI;a.v=0;a.m.visible=true})};
    return{kind(v){kind=v},ask(){},act(){if(pl&&pl.kick&&!pl.k&&K.time-pl.t0>.4){pl.k=K.time;pl.done=0;on.hop&&on.hop()}},
      play(v){cut=true;mv=bad=null;if(v){line.visible=false;mates.forEach(a=>a.m.visible=false);pl={t0:K.time,kick:kind==='kick',O:[],trip:-9,vx:0,td:0,d:14,good:0,k:0,a:0};if(K.pal)K.pal.visible=!pl.kick;me.hop=null;me.mode='';if(pl.kick){D.forEach((d,i)=>{d.m.position.set((i-1)*3.4,0,-53.5);d.m.rotation.set(0,0,0)});tee()}else field1()}
        else{pl.O.forEach(o=>K.sc.remove(o));pl=null;arrow.visible=false;line.visible=true;if(K.pal)K.pal.visible=true;reset()}},
      /* o.play is 1 run, 2 pass, 3 long pass; o.k is where the ball ends up */
      right(o={}){bad=null;const a=me.p.clone(),k0=k;k=Math.min(n,o.k||k+1);const b=V(0,0,zOf(k)+(k>=n?0:1.6)),p=o.play||1,s=p===1?1.35:p===2?1.6:1.95;mv={a,b,p,t0:K.time,s,from:qb.p.clone().add(V(0,1.6,0)),w:(k0%2?1:-1)*(p===1?2.4:3.4)};if(p>1){qb.mode='throw';qb.thr=K.time}line.visible=false;on.hop&&on.hop();return s*1000+250},
      wrong(){const t=K.time;bad={t0:t,p:save.p||1};me.wob=t;D[1].hop=t},
      end(){over=cheer=K.time;me.v=0;me.mode='cheer';me.yaw=0;mates.forEach(a=>a.mode='cheer');burst(me.p.clone().add(V(0,2.5,0)),PARTY,110,7)},
      call(p){save.p=p},
      live(dt){const t=K.time,w=wide(),j=t-cheer<2.6;crowd.forEach((g,i)=>g.position.y=Math.max(0,Math.sin(t*(j?11:2.2)+i*PI))*(j?.38:.05));
        if(pl){if(pl.kick)kick(dt);else run(dt);if(!pl)return;if(pl.kick){const z=spotK().z;if(cut){view(V(0,4,z+8),V(0,2.4,z-9),99,1);cut=false}view(V(.2,w?2.9:3.4,z+(w?6:7.4)),V(0,w?2.6:3,-55),4,dt)}else{if(cut){view(V(0,5,me.p.z+9),V(0,.6,me.p.z-6),99,1);cut=false}view(V(me.p.x*.6,w?4.5:5.4,me.p.z+(w?7:8.4)),V(me.p.x*.7,.8,me.p.z-5),pl.td?3:9,dt)}return}
        if(mv){const q=clamp((t-mv.t0)/mv.s,0,1),e=mv.p===1?q:ease(q);const x=Math.sin(q*PI)*mv.w,oz=me.p.z,ox=me.p.x;me.p.set(lerp(mv.a.x,mv.b.x,q)+x,0,lerp(mv.a.z,mv.b.z,e));me.v=8;const dx=me.p.x-ox,dz=me.p.z-oz;if(Math.abs(dx)+Math.abs(dz)>.002)me.yaw=turn(me.yaw,Math.atan2(dx,dz),.3);
          const catchQ=.72;if(mv.p>1&&q<catchQ){const f=clamp((q-.14)/(catchQ-.14),0,1),to=tuck();B.position.lerpVectors(mv.from,to,f);B.position.y+=Math.sin(f*PI)*(mv.p===3?6:3.4);B.rotation.set(0,PI/2,t*12)}else{B.position.copy(tuck());B.rotation.set(0,me.yaw+PI/2,.3)}
          D.forEach(d=>{const p=d.m.position;p.x+=clamp(me.p.x-p.x,-1,1)*2.6*dt;p.z+=clamp(me.p.z-.6-p.z,-1,1)*(d.i===1?2.2:4.6)*dt;if(Math.hypot(p.x-me.p.x,p.z-me.p.z)<2.3)p.x+=(p.x<me.p.x||d.i===0?-1:1)*7*dt;d.m.rotation.y=turn(d.m.rotation.y,Math.atan2(me.p.x-p.x,me.p.z-p.z),.12);d.m.userData.live(t+d.i,true)});
          if(q>=1){mv=null;me.v=0;me.yaw=PI;line.position.z=zOf(k);line.visible=k<n;burst(me.p.clone().add(V(0,2,0)),GOLD,16,4,.07);if(qb.mode==='throw')qb.mode=''}}
        else{row(dt);if(bad&&bad.p>1&&t-bad.t0<1.1){/* the pass falls short */const f=Math.min(1,(t-bad.t0)/.8),z=zOf(k);B.position.set(lerp(-1.5,1.2,f),1.6*(1-f)+Math.sin(f*PI)*1.6+.17+Math.abs(Math.sin(f*9))*(f>.7?.2:0),lerp(z+3,z-1.2,f));B.rotation.x=t*10}else{if(bad&&t-bad.t0<.5)D[1].m.position.z+=dt*2.6;B.position.copy(tuck());B.rotation.set(0,me.yaw+PI/2,.3)}}
        if(over){B.position.set(me.p.x+.6,.2+Math.abs(Math.sin((t-over)*6))*Math.max(0,1.6-(t-over)*.6),me.p.z+.5);if(cut)cut=false;view(V(1.1,2,me.p.z+(w?5.4:6.6)),V(0,1.5,me.p.z-1),2.6,dt);return}
        const z=me.p.z;if(cut){view(V(2,3.6,z+7),V(0,1,z-4),99,1);cut=false}view(V(me.p.x*.5+(w?2.1:1.4),w?3:3.8,z+(w?5.8:7.4)),V(me.p.x*.6,1,z-4.4),mv?5:3,dt)},
      tags:()=>['Football Drive',over?'Touchdown!':(n-k)*10+' yards to go'],sun:()=>V(0,0,me.p.z-3)}};
  return{eggs,drive}}
