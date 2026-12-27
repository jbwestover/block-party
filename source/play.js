/* Sky Dash: the player's own turn between questions. Run, steer, jump and grab coins.
   K is the toolkit from games.js. K.want(x,range) is how hard the player pushes left or right, from -1 to 1. */
import {T,V,rng,box,std,tex} from './world.js';
const {clamp,lerp}=T.MathUtils;
const CT={Sky:{sky:['#2f86dc','#cfe8f8','#fff0d4','#8fb8d8'],c:['#e5484d','#ffc21a','#3b82f6','#22a559']},Candy:{sky:['#c04a94','#ffb8d8','#fff0dc','#e88ab8'],c:['#ff4fa0','#3fcfb4','#ffd92e','#a56bff']},Space:{sky:['#080a24','#2a2058','#d8d8ff','#141032'],c:['#7c5cff','#22d3ee','#f472b6','#a3e635']},Jungle:{sky:['#4a9ad0','#d8ecc8','#fff2c4','#4a7a3c'],c:['#4f9a3c','#a5763f','#6fb04c','#c98a4b']}};
/* one shared coin shape */
export function coin(mesh){const g=new T.Group(),m=std('#ffc21a',{metalness:.55,roughness:.25,emissive:'#b06a00',emissiveIntensity:.45});const c=mesh(new T.CylinderGeometry(.36,.36,.1,28),m,0,0,0,g);c.rotation.x=1.571;const i=mesh(new T.CylinderGeometry(.22,.22,.13,5),std('#ffe58a',{metalness:.4,roughness:.3}),0,0,0,g);i.rotation.x=1.571;return g}
export function play(K){
  const {stage,mesh,actor,burst,view,wide,cloudSea,on,still}=K;
  const dash=(n,save)=>{
    const C=CT[save.theme]||CT.Sky,sp=save.theme==='Space',r=rng(Math.random()*999|0),SPEED=still.matches?6:8;
    stage({top:C.sky[0],hor:C.sky[1],sun:C.sky[2],dir:[.5,.75,.45],floor:C.sky[3],fog:sp?.004:.008,cloud:sp?0:.55,shade:15,stars:sp});if(!sp)cloudSea(-14,save.theme==='Candy'?'#ffd8ea':'#ffffff',30);
    const B=[],H=[],O=[],put=(x,y,z)=>{const m=coin(mesh);m.position.set(x,y,z);K.sc.add(m);O.push({m,x,y,z})};
    const wood=new T.MeshStandardMaterial({map:tex('wood.jpg'),color:'#c98a50',roughness:.7}),mats=C.c.map(c=>std(c,{roughness:.5})),trim=std('#ffffff',{roughness:.5});
    let z=4;for(let i=0;z>-300;i++){const L=i?9+r()*5:16,z1=z-L;mesh(box(7,.9,L,.2),mats[i%4],0,-.45,z-L/2);for(const s of[-1,1])mesh(box(.22,.16,L-.3,.06),trim,s*3.3,.06,z-L/2);B.push([z,z1]);
      const lane=[-2,0,2][r()*3|0];if(i){for(let k=0;k<3;k++)put(lane,.75,z-3-k*1.7);if(i>1&&r()<.75){const x=[-1.7,1.7,0][r()*3|0],hz=z1+2.6;const h=mesh(new T.CylinderGeometry(.42,.42,3,18),wood,x,.42,hz);h.rotation.z=1.571;H.push({x,z:hz,m:h})}}
      const gap=2.5+Math.min(1,i*.12)*r();for(let k=0;k<3;k++)put(i?0:lane*.5,1.55+(k===1?.5:0),z1-gap*(k*.45+.05));z=z1-gap}
    const me=K.me=actor(K.look(),0,0,0);me.yaw=Math.PI;let go=false,vy=0,vx=0,air=0,buf=-9,trip=-9,down=0,t0=0;
    const under=z=>B.find(([a,b])=>z<a+.25&&z>b-.25);
    return{ask(){},right:()=>0,wrong(){},end(){},tags:()=>['',''],act(){buf=K.time},play(v){go=v;t0=K.time;if(!v){me.v=0;if(!under(me.p.z)||down){const b=B.find(b=>b[0]<me.p.z+2)||B[0];me.p.z=b[0]-1.5}me.p.y=0;me.mode='cheer';me.yaw=0;burst(me.p.clone().add(V(0,2.2,0)),['#ffc21a','#ef4444','#22c55e','#3b82f6'],60,6)}},
      live(dt){const t=K.time;for(const o of O)if(o.m.visible)o.m.rotation.y=t*3+o.z;
        if(go){const w=K.want(me.p.x,3.1);vx=lerp(vx,w*7,1-Math.exp(-dt*12));me.p.x=clamp(me.p.x+vx*dt,-3.05,3.05);const sl=t-trip<.6?.35:Math.min(1,.4+(t-t0));
          if(down){me.p.y+=(vy-=24*dt)*dt;me.J.face('wow');if(t-down>.85){down=0;vy=0;const b=B.find(b=>b[0]<me.p.z+1.2)||B[0];me.p.set(0,3.2,b[0]-1.4);air=1}}
          else{me.p.z-=SPEED*sl*dt;const g=under(me.p.z);vy-=22*dt;me.p.y+=vy*dt;if(g&&me.p.y<=0&&me.p.y>-.7){me.p.y=0;vy=0;air=0}else air+=dt;
            if(t-buf<.18&&air<.14){vy=8.4;air=1;buf=-9;on.hop&&on.hop()}if(me.p.y<-1.1&&!down)down=t;
            for(const h of H)if(!h.hit&&me.p.y<.65&&Math.abs(h.z-me.p.z)<.55&&Math.abs(h.x-me.p.x)<1.75){h.hit=1;trip=me.wob=t;on.thud&&on.thud(false)}
            for(const o of O)if(o.m.visible&&Math.abs(o.z-me.p.z)<.85&&Math.abs(o.x-me.p.x)<1&&Math.abs(o.y-me.p.y-.8)<1.25){o.m.visible=false;burst(V(o.x,o.y,o.z),['#ffb514','#ffe27a'],6,3,.06);K.got()}}
          me.v=SPEED;me.mode=air>.1||down?'air':'';me.yaw=Math.PI-vx*.07}
        const q=wide();if(go||me.mode!=='cheer')view(V(me.p.x*.55,q?4:4.6,me.p.z+(q?6.6:7.6)),V(me.p.x*.65,.9,me.p.z-4.5),go?9:4,dt);else view(V(me.p.x+1.2,2,me.p.z+5.6),V(me.p.x,1.2,me.p.z),4,dt)},
      sun:()=>me.p}};
  return{dash}}
