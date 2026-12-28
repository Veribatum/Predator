import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js';

const $=id=>document.getElementById(id);
const scene=new THREE.Scene();scene.background=new THREE.Color(0x0b1111);scene.fog=new THREE.FogExp2(0x0b1111,.017);
const camera=new THREE.PerspectiveCamera(64,innerWidth/innerHeight,.1,260);
const renderer=new THREE.WebGLRenderer({antialias:true,powerPreference:'high-performance'});
renderer.setPixelRatio(Math.min(devicePixelRatio,1.7));renderer.setSize(innerWidth,innerHeight);
renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.4;$('game').appendChild(renderer.domElement);
scene.add(new THREE.HemisphereLight(0x719999,0x231b19,2.2));
const moon=new THREE.DirectionalLight(0xd3d0b2,2.5);moon.position.set(-25,55,-35);moon.castShadow=true;moon.shadow.mapSize.set(2048,2048);moon.shadow.camera.left=-65;moon.shadow.camera.right=65;moon.shadow.camera.top=65;moon.shadow.camera.bottom=-65;scene.add(moon);
const redLight=new THREE.PointLight(0xe04b29,30,38);redLight.position.set(23,12,-28);scene.add(redLight);
const greenLight=new THREE.PointLight(0x4bd7a5,17,35);greenLight.position.set(-23,9,19);scene.add(greenLight);
const mat=(color,metalness=0,roughness=.8,emissive=0)=>new THREE.MeshStandardMaterial({color,metalness,roughness,emissive,emissiveIntensity:emissive?.7:0});
const stone=mat(0x39413a),stone2=mat(0x292f2c),groundMat=mat(0x313d36),armor=mat(0x343e43,.8,.28),steel=mat(0x78837c,.9,.28),skin=mat(0x806d50),dark=mat(0x171b19),bone=mat(0xc4b18a),glow=mat(0x96faad,.2,.25,0x4dda8e),eyeMat=mat(0xe7bc59,.1,.2,0xe39a31),bloodMat=mat(0x85db65,0,.5,0x226d26);
const box=(w,h,d,m,parent=scene,x=0,y=0,z=0)=>{const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;parent.add(o);return o};
const ball=(r,m,parent=scene,x=0,y=0,z=0,seg=10)=>{const o=new THREE.Mesh(new THREE.IcosahedronGeometry(r,seg>8?1:0),m);o.position.set(x,y,z);o.castShadow=true;parent.add(o);return o};
const cyl=(rt,rb,h,m,parent=scene,x=0,y=0,z=0,n=9)=>{const o=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,n),m);o.position.set(x,y,z);o.castShadow=true;parent.add(o);return o};
const link=(a,b,r,m,parent)=>{const d=new THREE.Vector3().subVectors(b,a);const mesh=new THREE.Mesh(new THREE.CylinderGeometry(r,r*.85,d.length(),7),m);mesh.position.copy(a).addScaledVector(d,.5);mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize());mesh.castShadow=true;parent.add(mesh);return mesh};
const terrain=new THREE.Mesh(new THREE.PlaneGeometry(330,330,65,65),groundMat);terrain.rotation.x=-Math.PI/2;terrain.receiveShadow=true;scene.add(terrain);
function rand(i){let x=Math.sin(i*127.1+31.7)*43758.5453123;return x-Math.floor(x)}
function pebble(x,z,s){const r=ball(s,rand(x*z)>.5?stone:stone2,scene,x,s*.38,z);r.scale.set(1.5,.5,1.1);r.rotation.y=rand(x+z)*6}
for(let i=0;i<310;i++){const a=rand(i+10)*Math.PI*2,r=8+Math.sqrt(rand(i+300))*126,x=Math.cos(a)*r,z=Math.sin(a)*r;if(r<13)continue;pebble(x,z,.3+rand(i+700)*2)}
function spire(x,z,s){const g=new THREE.Group();g.position.set(x,0,z);scene.add(g);cyl(s*.8,s*1.2,s*3,stone2,g,0,s*1.45,0,6).rotation.z=.08;const tip=cyl(0,s*.72,s*2,stone,g,0,s*3.9,0,5);tip.rotation.z=.18;for(let i=0;i<3;i++){const a=i*2.094;const d=box(s*.48,s*1.4,s*.55,stone,g,Math.sin(a)*s*1.15,s*.7,Math.cos(a)*s*1.15);d.rotation.y=a}return g}
[[-32,-22,3],[-36,5,4],[33,-18,3.7],[25,29,3.2],[-4,-43,5],[49,14,5],[-56,-14,5],[10,58,7]].forEach(v=>spire(...v));
function tree(x,z,s){const g=new THREE.Group();g.position.set(x,0,z);scene.add(g);cyl(.13*s,.3*s,2.3*s,dark,g,0,1.1*s,0,5);for(let j=0;j<5;j++){const a=j*1.25;const t=link(new THREE.Vector3(0,2*s,0),new THREE.Vector3(Math.sin(a)*s*1.4,3.5*s,Math.cos(a)*s*1.4),.1*s,dark,g);ball(.45*s,stone2,g,Math.sin(a)*s*1.5,3.5*s,Math.cos(a)*s*1.5,5)}}
for(let i=0;i<95;i++){let a=rand(i+500)*Math.PI*2,r=17+rand(i+800)*100;tree(Math.cos(a)*r,Math.sin(a)*r,.5+rand(i+170)*1.2)}
function ruins(x,z){const g=new THREE.Group();g.position.set(x,0,z);scene.add(g);for(let k=0;k<4;k++){const a=k*Math.PI/2;const p=box(2,5+rand(k+x)*3,2,stone2,g,Math.sin(a)*6,2.5,Math.cos(a)*6);p.rotation.y=a}box(14,.8,1.5,stone,g,0,6.7,0);const b=ball(1.5,glow,g,0,1.7,0);b.scale.y=.4}
ruins(-17,-29);ruins(31,18);
const stars=new THREE.BufferGeometry(),pts=[];for(let i=0;i<500;i++){const a=rand(i+1900)*6.28,t=rand(i+2200)*1.3,r=145;pts.push(Math.sin(a)*r,25+t*115,Math.cos(a)*r)}stars.setAttribute('position',new THREE.Float32BufferAttribute(pts,3));scene.add(new THREE.Points(stars,new THREE.PointsMaterial({color:0x9db9ae,size:.65,sizeAttenuation:true})));
const avatar=new THREE.Group();scene.add(avatar);const body=new THREE.Group();avatar.add(body);
const pelvis=ball(.52,armor,body,0,1.2,0);pelvis.scale.set(1.1,.7,.62);
const torso=ball(.73,skin,body,0,2.18,0);torso.scale.set(1.25,1.15,.65);
box(.99,.67,.26,armor,body,0,2.43,-.44);
for(let i=-1;i<=1;i++){const plate=box(.25,.44,.17,steel,body,i*.37,2.48,-.59);plate.rotation.z=i*.15}
for(let j=0;j<5;j++)box(.7-j*.075,.055,.16,dark,body,0,2.04-j*.14,-.47);
cyl(.22,.3,.24,skin,body,0,2.95,0);
const head=new THREE.Group();head.position.set(0,3.2,-.05);body.add(head);
ball(.42,skin,head,0,0,0).scale.set(1,.9,.9);
const mask=ball(.44,armor,head,0,.04,-.18);mask.scale.set(.97,1.08,.64);
box(.35,.21,.18,steel,head,0,-.19,-.46);
for(let i=-1;i<=1;i++){const o=box(.19,.065,.075,eyeMat,head,i*.2,.14,-.47);o.rotation.z=-i*.24}
for(let s of [-1,1]){const jaw=ball(.17,bone,head,s*.28,-.28,-.31);jaw.scale.set(.65,1.1,.7);const fang=cyl(.02,.075,.23,bone,head,s*.31,-.44,-.43,5);fang.rotation.z=s*.2}
for(let i=0;i<18;i++){const a=i/18*6.28;const start=new THREE.Vector3(Math.sin(a)*.33,.1,Math.cos(a)*.31);const end=new THREE.Vector3(Math.sin(a)*(.56+rand(i)*.16),-.65-rand(i+50)*.45,Math.cos(a)*(.49+rand(i)*.3)+.18);link(start,end,.07,dark,head);ball(.08,bone,head,end.x,end.y,end.z,5)}
const legs=[],arms=[];
for(let s of [-1,1]){const leg=new THREE.Group();leg.position.set(s*.34,1.25,0);body.add(leg);legs.push(leg);ball(.27,skin,leg,0,-.16,0);link(new THREE.Vector3(0,-.1,0),new THREE.Vector3(s*.08,-.72,.09),.19,skin,leg);box(.38,.39,.42,armor,leg,s*.03,-.5,-.08);link(new THREE.Vector3(s*.08,-.73,.09),new THREE.Vector3(s*.06,-1.07,-.06),.14,skin,leg);box(.34,.41,.34,armor,leg,s*.06,-.98,-.12);box(.35,.18,.61,dark,leg,s*.06,-1.19,-.19);
 const arm=new THREE.Group();arm.position.set(s*.77,2.65,0);body.add(arm);arms.push(arm);ball(.32,armor,arm,s*.06,-.12,0);link(new THREE.Vector3(0,-.16,0),new THREE.Vector3(s*.08,-.73,-.06),.2,skin,arm);link(new THREE.Vector3(s*.08,-.73,-.06),new THREE.Vector3(s*.07,-1.25,-.15),.15,skin,arm);box(.32,.62,.38,armor,arm,s*.08,-1,-.16);ball(.17,skin,arm,s*.06,-1.38,-.18);
 if(s===1){for(let b=0;b<3;b++){const blade=box(.055,.75,.11,steel,arm,-.09+b*.1,-1.61,-.38);blade.rotation.x=-.17}const emitter=ball(.17,glow,arm,.06,-.98,-.44);emitter.scale.z=.6}
 else {const gauntlet=box(.42,.18,.45,steel,arm,0,-1,-.23);gauntlet.rotation.z=.08}
}
const shoulder=ball(.35,armor,body,.82,2.7,0);shoulder.scale.set(1.3,.66,1.1);
const cannon=new THREE.Group();cannon.position.set(.97,2.92,-.12);body.add(cannon);box(.25,.33,.78,steel,cannon,0,.16,-.18);cyl(.16,.19,.45,armor,cannon,0,.14,-.55).rotation.x=Math.PI/2;ball(.13,glow,cannon,0,.14,-.83);
for(let i=-1;i<=1;i++){const belt=box(.17,.13,.4,bone,body,i*.27,1.44,-.33);belt.rotation.z=i*.13}const trophy=ball(.17,bone,body,-.52,1.25,-.38);trophy.scale.set(.8,1.15,.7);
// Layered biomask, segmented chest armor and hunter trophies.
const trim=mat(0x92958b,.88,.26),black=mat(0x111918,.55,.32),brass=mat(0x98734e,.8,.3);
for(const side of [-1,1]){
 const plate=ball(.42,armor,body,side*.36,2.42,-.55);plate.scale.set(1,.6,.5);
 const collar=box(.46,.085,.09,trim,body,side*.38,2.75,-.47);collar.rotation.z=side*.23;
 for(let k=0;k<3;k++){const rib=box(.32,.09,.15,steel,body,side*.45,2.1-k*.17,-.51);rib.rotation.z=side*.12}
 const kneePlate=box(.4,.39,.22,armor,legs[side===-1?0:1],0,-.5,-.26);kneePlate.rotation.z=-side*.14;
 box(.35,.45,.13,trim,legs[side===-1?0:1],0,-.95,-.3);
 const bracer=box(.36,.32,.39,trim,arms[side===-1?0:1],0,-1,-.2);
 for(let k=0;k<3;k++)box(.29,.04,.08,brass,arms[side===-1?0:1],0,-.85-k*.18,-.42);
 const brow=box(.32,.1,.12,black,head,side*.18,.26,-.42);brow.rotation.z=side*.25;
 const cheek=ball(.12,trim,head,side*.38,-.18,-.29);cheek.scale.set(.5,1.5,.6);
 const fang=box(.08,.2,.11,bone,head,side*.18,-.4,-.54);fang.rotation.z=side*.27;
}
box(.14,.4,.11,trim,head,0,.19,-.53);
for(let k=0;k<5;k++)box(.68-k*.08,.07,.11,black,body,0,1.97-k*.12,-.5);
for(let k=0;k<8;k++){const bead=ball(.075,k%2?bone:brass,head,Math.sin(k*2.4)*.55,-.55-rand(k+90)*.5,.3+Math.cos(k*2.4)*.48);bead.scale.y=.6}
for(let k=0;k<5;k++){const trophy=cyl(0,.07,.24,bone,body,-.62+k*.09,1.05+k*.06,-.45,5);trophy.rotation.z=.35}
const blades=[];body.traverse(o=>{if(o.isMesh)blades.push({mesh:o,material:o.material})});
const enemies=[],effects=[],projectiles=[];let health=100,energy=100,kills=0,wave=0,active=false,paused=true,dead=false,weapon=0,vision=0,cloaked=false,attackCd=0,dodgeCd=0,jumpV=0,grounded=true,hurtCd=0,spawnTimer=0,clock=new THREE.Clock(),elapsed=0,shake=0,attackAnim=0,attackStyle=0,combo=0,attackLength=.58,attackResolved=true,attackDamage=47,attackWindow=.27;const corpses=[];
const keys={},joy={x:0,y:0},look={dx:0,dy:0};let yaw=0,pitch=.24;const vel=new THREE.Vector3(),forward=new THREE.Vector3(),right=new THREE.Vector3();
const weaponNames=['WRIST BLADES','PLASMA CASTER','SMART DISC'];const visionNames=['NORMAL VISION','THERMAL VISION','TECH VISION'];
function enemyModel(type){
 const root=new THREE.Group(),beast=new THREE.Group();root.add(beast);
 const flesh=mat(type===0?0x554432:type===1?0x354e45:0x66503e),shell=mat(type===1?0x63786b:0x34352e,.4,.55),claw=mat(0xd0bea2);
 ball(type===2?.85:.66,flesh,beast,0,1,0).scale.set(.9,.76,1.55);
 const skull=new THREE.Group();skull.position.set(0,1.1,-.77);beast.add(skull);
 ball(.45,shell,skull,0,0,-.2).scale.set(.9,.8,1.1);
 ball(.26,flesh,skull,0,-.23,-.56).scale.set(1,.5,1.1);
 const jaw=new THREE.Group();jaw.position.set(0,-.34,-.43);skull.add(jaw);
 box(.48,.11,.53,flesh,jaw,0,0,-.2);
 for(const side of [-1,1]){ball(.08,eyeMat,skull,side*.28,.17,-.54);for(let k=0;k<3;k++){
  const fang=cyl(0,.055,.2,claw,jaw,side*(.12+k*.07),-.09,-.19-k*.1,5);fang.rotation.x=Math.PI;
 }for(let k=0;k<2;k++){const horn=cyl(0,.13,.55,claw,skull,side*(.17+k*.2),.46,-.13,5);horn.rotation.z=-side*.45}}
 const limbs=[];
 for(const side of [-1,1])for(const front of [-1,1]){
  const leg=new THREE.Group();leg.position.set(side*.42,1,front*.64);beast.add(leg);limbs.push({leg,side,front});
  ball(.2,shell,leg,0,0,0);link(new THREE.Vector3(0,0,0),new THREE.Vector3(side*.2,-.5,front*.12),.12,flesh,leg);
  ball(.14,shell,leg,side*.2,-.5,front*.12);
  link(new THREE.Vector3(side*.2,-.5,front*.12),new THREE.Vector3(side*.3,-.97,front*.28),.11,flesh,leg);
  const paw=ball(.16,shell,leg,side*.3,-.98,front*.31);paw.scale.set(1.3,.48,1.6);
  for(let k=-1;k<=1;k++){const talon=cyl(0,.045,.21,claw,leg,side*.3+k*.09,-1.03,front*.31-.15,4);talon.rotation.x=-.7}
 }
 for(let k=0;k<5;k++){const spine=cyl(0,.13,.45,shell,beast,0,1.52,.6-k*.3,5);spine.rotation.x=-.2}
 const tail=new THREE.Group();tail.position.set(0,1.03,1.03);beast.add(tail);
 link(new THREE.Vector3(),new THREE.Vector3(0,-.08,1.1),.12,flesh,tail);
 const stinger=cyl(0,.16,.55,claw,tail,0,-.1,1.3,5);stinger.rotation.x=Math.PI/2;
 root.userData={limbs,beast,skull,jaw,tail};return root;
}
function spawnEnemy(){if(enemies.length>=16)return;let a=rand(elapsed*19+enemies.length*7)*Math.PI*2,r=27+rand(elapsed*7)*13,type=wave>2&&Math.random()<.3?2:Math.random()<.45?1:0;let e={group:enemyModel(type),hp:type===2?140:type===1?85:65,max:type===2?140:type===1?85:65,speed:type===2?2.2:type===1?4:3,attack:Math.random(),stride:Math.random()*6,hit:0,stagger:0,type};e.group.position.set(avatar.position.x+Math.cos(a)*r,0,avatar.position.z+Math.sin(a)*r);scene.add(e.group);enemies.push(e)}
function pulse(text){$('message').textContent=text;$('message').style.opacity='1';clearTimeout(pulse.t);pulse.t=setTimeout(()=>$('message').style.opacity='0',1800)}
function setWeapon(i){weapon=(i+3)%3;$('weaponName').textContent=weaponNames[weapon];$('weaponHint').textContent=['LMB / ATTACK · CLOSE COMBAT','LMB / ATTACK · 20 ENERGY','LMB / ATTACK · 28 ENERGY'][weapon];pulse(weaponNames[weapon])}
function setVision(){vision=(vision+1)%3;$('visionLabel').textContent=visionNames[vision];pulse(visionNames[vision]);if(vision===0){scene.fog.color.set(0x0b1111);renderer.toneMappingExposure=1.4}else if(vision===1){scene.fog.color.set(0x1d0b0b);renderer.toneMappingExposure=1.85}else{scene.fog.color.set(0x071d16);renderer.toneMappingExposure=1.65}}
function setCloak(){if(!cloaked&&energy<10){pulse('INSUFFICIENT BIO-ENERGY');return}cloaked=!cloaked;pulse(cloaked?'CLOAK ENGAGED':'CLOAK DISENGAGED');$('cloakLabel').textContent=cloaked?'CLOAK ACTIVE':'CLOAK READY';body.traverse(o=>{if(o.isMesh){o.material=o.material.clone();o.material.transparent=cloaked;o.material.opacity=cloaked?.23:1;o.material.depthWrite=!cloaked}})}
function effect(pos,color,size=1){let m=new THREE.Mesh(new THREE.IcosahedronGeometry(.13*size,0),new THREE.MeshBasicMaterial({color,transparent:true,opacity:1}));m.position.copy(pos);scene.add(m);effects.push({mesh:m,time:.45+Math.random()*.3,life:.6,v:new THREE.Vector3((Math.random()-.5)*4,Math.random()*5,(Math.random()-.5)*4)})}
function damageEnemy(e,amount){e.hp-=amount;e.hit=.34;e.stagger=.3;for(let i=0;i<6;i++)effect(e.group.position.clone().add(new THREE.Vector3((Math.random()-.5)*.9,1+Math.random(),(Math.random()-.5)*.8)),0x83ef63,.8);if(e.hp<=0){enemies.splice(enemies.indexOf(e),1);e.dead=true;e.corpseTime=2.8;e.deathRotation=(Math.random()>.5?1:-1)*1.3;corpses.push(e);kills++;health=Math.min(100,health+5);energy=Math.min(100,energy+8);pulse('TROPHY CLAIMED +1');shake=.2;$('kills').textContent='TROPHIES '+String(kills).padStart(3,'0')}}
function meleeImpact(){
 const dir=new THREE.Vector3(Math.sin(yaw),0,-Math.cos(yaw));let hits=0;
 for(const e of [...enemies]){
  const d=e.group.position.clone().sub(avatar.position),range=d.length();
  if(range<3.5&&d.normalize().dot(dir)>.05){damageEnemy(e,cloaked?115:attackDamage);hits++}
 }
 // Metal sweep appears in front of the hunter at the actual impact moment.
 const arc=new THREE.Group();arc.position.copy(avatar.position);arc.rotation.y=yaw;scene.add(arc);
 for(let i=0;i<9;i++){
  const a=-1.15+i*.28;const p=ball(.12+i*.007,trim,arc,Math.sin(a)*2.3,1.35+Math.cos(a)*.95,-Math.cos(a)*2.4,5);
  p.scale.set(.3,1.9,.3);
  effects.push({mesh:p,time:.25,life:.25,v:new THREE.Vector3(0,0,0),arc});
 }
 if(hits){shake=.24;energy=Math.min(100,energy+4)}
 else shake=.07;
}
function attack(){
 if(paused||dead||attackCd>0)return;
 if(weapon===0){
  attackCd=.7;attackAnim=attackLength=.7;attackWindow=.43;attackResolved=false;
  attackStyle=combo++%3;attackDamage=attackStyle===2?72:51;
 }else{
  const cost=weapon===1?20:28;if(energy<cost){pulse('ENERGY DEPLETED');return}
  energy-=cost;attackCd=weapon===1?.8:1.05;attackAnim=attackLength=attackCd;attackStyle=weapon===1?3:4;
  const origin=avatar.position.clone().add(new THREE.Vector3(Math.sin(yaw)*.8,2.8,-Math.cos(yaw)*.8));
  const dir=new THREE.Vector3(Math.sin(yaw)*Math.cos(pitch),-Math.sin(pitch),-Math.cos(yaw)*Math.cos(pitch));
  let target=null,best=18;
  for(const e of enemies){const d=e.group.position.clone().sub(avatar.position);const dist=d.length();const aim=d.clone().normalize().dot(new THREE.Vector3(Math.sin(yaw),0,-Math.cos(yaw)));if(aim>.5&&dist<best){best=dist;target=e}}
  if(target)dir.copy(target.group.position.clone().add(new THREE.Vector3(0,1.2,0)).sub(origin).normalize());
  const mesh=weapon===1?ball(.23,glow):new THREE.Mesh(new THREE.TorusGeometry(.42,.08,5,8),steel);
  mesh.position.copy(origin);scene.add(mesh);
  projectiles.push({mesh,dir,speed:weapon===1?34:27,life:2.4,damage:weapon===1?80:115,disc:weapon===2});
  for(let i=0;i<7;i++)effect(origin,weapon===1?0x8cfbaa:0xc4d7d6,.5);
  shake=.12;
 }
}
function jump(){if(paused||!grounded)return;jumpV=7.4;grounded=false}
function dodge(){if(paused||dodgeCd>0)return;dodgeCd=1.4;const horizontal=new THREE.Vector3(Math.sin(yaw),0,-Math.cos(yaw));const side=new THREE.Vector3(Math.cos(yaw),0,Math.sin(yaw));vel.addScaledVector(keys.KeyA||joy.x<-.3?side.clone().negate():keys.KeyD||joy.x>.3?side:horizontal,11);pulse('EVASIVE MANEUVER')}
function action(a){if(a==='attack')attack();if(a==='weapon')setWeapon(weapon+1);if(a==='cloak')setCloak();if(a==='vision')setVision();if(a==='jump')jump();if(a==='dodge')dodge()}
document.addEventListener('keydown',e=>{keys[e.code]=true;if(['Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.code))e.preventDefault();if(e.repeat)return;if(e.code==='Digit1')setWeapon(0);if(e.code==='Digit2')setWeapon(1);if(e.code==='Digit3')setWeapon(2);if(e.code==='KeyC')setCloak();if(e.code==='KeyV')setVision();if(e.code==='Space')jump();if(e.code==='ShiftLeft'||e.code==='ShiftRight')dodge();if(e.code==='Escape')togglePause();if(e.code==='KeyF')attack()});
document.addEventListener('keyup',e=>keys[e.code]=false);
// Laptop trackpads: click-drag to aim or two-finger scroll to turn/look.
// No pointer lock required, camera always follows the hunter.
let dragging=false,lastPointer=null;
renderer.domElement.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'&&e.button===0){dragging=true;lastPointer={x:e.clientX,y:e.clientY};attack()}});
window.addEventListener('pointerup',()=>{dragging=false;lastPointer=null});
document.addEventListener('pointermove',e=>{
 if(paused||!active||e.pointerType==='touch'||!dragging||!lastPointer)return;
 yaw+=(e.clientX-lastPointer.x)*.005;
 pitch=THREE.MathUtils.clamp(pitch+(e.clientY-lastPointer.y)*.003,-.3,.72);
 lastPointer={x:e.clientX,y:e.clientY};
});
renderer.domElement.addEventListener('wheel',e=>{
 if(paused||!active)return;e.preventDefault();
 yaw+=e.deltaX*.009;
 pitch=THREE.MathUtils.clamp(pitch+e.deltaY*.004,-.3,.72);
},{passive:false});
function setupTouch(){const zone=$('stickZone'),nub=$('nub');let id=null;const center={x:0,y:0};zone.addEventListener('pointerdown',e=>{e.preventDefault();id=e.pointerId;zone.setPointerCapture(id);const r=zone.getBoundingClientRect();center.x=r.left+r.width/2;center.y=r.top+r.height/2;move(e)});function move(e){if(e.pointerId!==id)return;let x=(e.clientX-center.x)/48,y=(e.clientY-center.y)/48,l=Math.max(1,Math.hypot(x,y));joy.x=x/l;joy.y=y/l;nub.style.transform='translate('+joy.x*35+'px,'+joy.y*35+'px)'}zone.addEventListener('pointermove',move);function end(e){if(e.pointerId!==id)return;id=null;joy.x=joy.y=0;nub.style.transform=''}zone.addEventListener('pointerup',end);zone.addEventListener('pointercancel',end);
const lz=$('lookZone');let last=null;lz.addEventListener('pointerdown',e=>{last={id:e.pointerId,x:e.clientX,y:e.clientY};lz.setPointerCapture(e.pointerId)});lz.addEventListener('pointermove',e=>{if(!last||last.id!==e.pointerId)return;yaw+=(e.clientX-last.x)*.006;pitch=THREE.MathUtils.clamp(pitch+(e.clientY-last.y)*.004,-.35,.75);last.x=e.clientX;last.y=e.clientY});lz.addEventListener('pointerup',()=>last=null);lz.addEventListener('pointercancel',()=>last=null);
document.querySelectorAll('[data-action]').forEach(b=>{b.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();action(b.dataset.action==='clo ak'?'cloak':b.dataset.action)})})}
setupTouch();
function updateHud(){const h=Math.max(0,Math.ceil(health)),en=Math.max(0,Math.ceil(energy));$('healthBar').style.width=h+'%';$('energyBar').style.width=en+'%';$('healthText').textContent=h+'%';$('energyText').textContent=en+'%';$('wave').textContent='WAVE '+String(wave).padStart(2,'0')+' · HOSTILES '+enemies.length;$('year').textContent=String(Math.min(200,1+Math.floor(kills/12))).padStart(3,'0');$('cloakLabel').style.color=cloaked?'#e8b481':'#a2dbb5';}
function reset(){for(const e of enemies)scene.remove(e.group);enemies.length=0;for(const e of corpses)scene.remove(e.group);corpses.length=0;for(const p of projectiles)scene.remove(p.mesh);projectiles.length=0;for(const f of effects)scene.remove(f.mesh);effects.length=0;avatar.position.set(0,0,0);health=100;energy=100;kills=0;wave=1;spawnTimer=0;attackAnim=0;attackResolved=true;combo=0;cloaked=false;body.traverse(o=>{if(o.isMesh){o.material.transparent=false;o.material.opacity=1;o.material.depthWrite=true}});vision=0;scene.fog.color.set(0x0b1111);renderer.toneMappingExposure=1.4;setWeapon(0);$('kills').textContent='TROPHIES 000';yaw=0;pitch=.24;elapsed=0;dead=false;active=true;paused=false;$('menu').classList.remove('visible');$('dead').classList.remove('visible');for(let i=0;i<4;i++)spawnEnemy();pulse('THE HUNT BEGINS')}
function togglePause(){if(!active||dead)return;paused=!paused;$('menu').classList.toggle('visible',paused);$('startBtn').innerHTML=paused?'RESUME THE HUNT <span>↗</span>':'BEGIN THE HUNT <span>↗</span>';if(paused&&document.pointerLockElement)document.exitPointerLock?.()}
$('startBtn').onclick=()=>{if(!active||dead)reset();else togglePause()};$('restartBtn').onclick=reset;$('pauseBtn').onclick=togglePause;
function die(){dead=true;paused=true;active=false;$('dead').classList.add('visible');$('deathStats').textContent='TROPHIES CLAIMED: '+kills+'  ·  EXILE YEAR: '+Math.min(200,1+Math.floor(kills/12));if(document.pointerLockElement)document.exitPointerLock?.()}
const up=new THREE.Vector3(0,1,0);
function update(dt){elapsed+=dt;attackCd=Math.max(0,attackCd-dt);attackAnim=Math.max(0,attackAnim-dt);
if(weapon===0&&!attackResolved&&attackAnim>0&&attackAnim<=attackWindow){attackResolved=true;meleeImpact()}
dodgeCd=Math.max(0,dodgeCd-dt);hurtCd=Math.max(0,hurtCd-dt);shake=Math.max(0,shake-dt*2);
forward.set(Math.sin(yaw),0,-Math.cos(yaw));right.set(Math.cos(yaw),0,Math.sin(yaw));
let mx=(keys.KeyD||keys.ArrowRight?1:0)-(keys.KeyA||keys.ArrowLeft?1:0)+joy.x;let mz=(keys.KeyW||keys.ArrowUp?1:0)-(keys.KeyS||keys.ArrowDown?1:0)-joy.y;const move=new THREE.Vector3().addScaledVector(right,mx).addScaledVector(forward,mz);if(move.length()>1)move.normalize();
let speed=cloaked?4.5:6.5;if(keys.ControlLeft)speed=3.2;vel.x=THREE.MathUtils.damp(vel.x,move.x*speed,8,dt);vel.z=THREE.MathUtils.damp(vel.z,move.z*speed,8,dt);avatar.position.addScaledVector(vel,dt);vel.y-=20*dt;avatar.position.y+=vel.y*dt;if(avatar.position.y<=0){avatar.position.y=0;vel.y=0;grounded=true;jumpV=0}else grounded=false;if(jumpV){vel.y=jumpV;jumpV=0}avatar.position.x=THREE.MathUtils.clamp(avatar.position.x,-110,110);avatar.position.z=THREE.MathUtils.clamp(avatar.position.z,-110,110);
avatar.rotation.y=yaw;const stride=elapsed*(move.length()>.1?10:2);const s=move.length()>.1?1:.06;legs[0].rotation.x=Math.sin(stride)*.48*s;legs[1].rotation.x=-Math.sin(stride)*.48*s;arms[0].rotation.x=-Math.sin(stride)*.33*s-.12;arms[1].rotation.x=Math.sin(stride)*.33*s-.28;
arms[0].rotation.y=arms[1].rotation.y=0;arms[0].rotation.z=arms[1].rotation.z=0;
body.position.y=grounded?Math.abs(Math.sin(stride))*.035*s:0;
body.rotation.z=THREE.MathUtils.damp(body.rotation.z,0,6,dt);body.rotation.y=0;
head.rotation.y=Math.sin(elapsed*.8)*.07;
if(attackAnim>0){
 const t=1-attackAnim/attackLength,swing=Math.sin(Math.PI*t);
 if(attackStyle<3){
  const side=attackStyle===1?-1:1;
  arms[1].rotation.x=-1.35-1.35*swing;
  arms[1].rotation.y=side*(1.15-2*t);
  arms[1].rotation.z=-side*(.4+.85*swing);
  arms[0].rotation.x=-.5-.7*swing;
  arms[0].rotation.z=-side*.3*swing;
  body.rotation.y=side*(.5-1.05*t)*swing;
  body.rotation.z=-side*.35*swing;
  body.position.y-=.21*swing;
  if(attackStyle===2){arms[1].rotation.x=-2.9*swing-.25;body.rotation.x=.28*swing}
 }else{
  arms[0].rotation.x=-2.1*swing;arms[1].rotation.x=-.6*swing;
  body.rotation.z=-.22*swing;head.rotation.x=-.12*swing;
 }
}else{body.rotation.x=THREE.MathUtils.damp(body.rotation.x,0,8,dt);head.rotation.x=THREE.MathUtils.damp(head.rotation.x,0,8,dt)}
if(cloaked){energy-=dt*9;if(energy<=0){energy=0;setCloak()}}else energy=Math.min(100,energy+dt*6.5);
const camTarget=avatar.position.clone().add(new THREE.Vector3(0,2.0,0));
const camPos=camTarget.clone().addScaledVector(forward,-Math.cos(pitch)*4.75).add(new THREE.Vector3(0,1.6+Math.sin(pitch)*4.75,0)).addScaledVector(right,.7);
camPos.x+=(Math.random()-.5)*shake;camPos.y+=(Math.random()-.5)*shake;
camera.position.lerp(camPos,1-Math.exp(-dt*13));camera.lookAt(camTarget.clone().addScaledVector(forward,4.1));
for(const e of [...enemies]){e.attack-=dt;e.hit=Math.max(0,e.hit-dt);e.stagger=Math.max(0,e.stagger-dt);const d=avatar.position.clone().sub(e.group.position),range=d.length();e.group.rotation.y=Math.atan2(d.x,-d.z);const aware=!cloaked||range<6;if(aware&&range>1.9&&e.stagger<=0){const v=d.normalize().multiplyScalar(e.speed*dt*(e.hit? .3:1));e.group.position.add(v)}if(range<2.3&&e.attack<=0&&!cloaked){e.attack=1.3+Math.random()*.5;if(hurtCd<=0){health-=e.type===2?19:12;hurtCd=.42;shake=.38;for(let i=0;i<5;i++)effect(avatar.position.clone().add(new THREE.Vector3(0,1.7,0)),0x9fe47e,.5);if(health<=0){health=0;die();return}}}e.stride+=dt*e.speed*5;
 const rig=e.group.userData,moving=aware&&range>1.9;
 for(const {leg,side,front} of rig.limbs){
  const phase=e.stride+(side*front>0?0:Math.PI);
  leg.rotation.x=Math.sin(phase)*.65*(moving?1:.08);
  leg.rotation.z=side*(.08+.08*Math.cos(phase));
 }
 rig.beast.position.y=moving?Math.sin(e.stride*2)*.03:Math.sin(elapsed*2+e.stride)*.02;
 rig.beast.rotation.z=(moving?Math.sin(e.stride)*.075:0)+(e.stagger>0?.3*Math.sin(e.stagger*18):0);
 rig.skull.rotation.x=moving?.1+Math.sin(e.stride)*.06:Math.sin(elapsed*2)*.05;
 rig.tail.rotation.y=Math.sin(elapsed*3+e.stride)*.3;
 const lunging=range<2.4&&e.attack>.85&&!cloaked;
 rig.jaw.rotation.x=lunging?-.52:Math.sin(elapsed*2)*.06;
 if(lunging){rig.skull.rotation.x-=.32;rig.beast.position.z=-.36*Math.sin((e.attack-.85)*Math.PI)}
 else rig.beast.position.z=0;
 e.group.scale.setScalar(e.hit?1+e.hit*.3:1)}
for(let i=projectiles.length-1;i>=0;i--){const p=projectiles[i];p.life-=dt;p.mesh.position.addScaledVector(p.dir,p.speed*dt);if(p.disc){p.mesh.rotation.y+=dt*25;p.mesh.rotation.x+=dt*4}let hit=null;for(const e of enemies)if(p.mesh.position.distanceTo(e.group.position.clone().add(new THREE.Vector3(0,1,0)))<1.3){hit=e;break}if(hit){damageEnemy(hit,p.damage);p.life=0;shake=.22;for(let q=0;q<7;q++)effect(p.mesh.position,0x91f8a9,1.2)}if(p.life<=0){scene.remove(p.mesh);projectiles.splice(i,1)}}
for(let i=corpses.length-1;i>=0;i--){const e=corpses[i];e.corpseTime-=dt;e.group.rotation.z=THREE.MathUtils.damp(e.group.rotation.z,e.deathRotation,5,dt);e.group.position.y=Math.max(-.6,e.group.position.y-dt*.65);e.group.scale.multiplyScalar(1-dt*.06);if(e.corpseTime<=0){scene.remove(e.group);corpses.splice(i,1)}}
for(let i=effects.length-1;i>=0;i--){const e=effects[i];e.time-=dt;e.mesh.position.addScaledVector(e.v,dt);e.v.y-=9*dt;e.mesh.material.opacity=Math.max(0,e.time/e.life);if(e.time<=0){if(e.arc&&e.arc.parent)e.arc.parent.remove(e.arc);else scene.remove(e.mesh);e.mesh.geometry.dispose();if(e.mesh.material!==trim)e.mesh.material.dispose();effects.splice(i,1)}}
spawnTimer-=dt;if(spawnTimer<=0&&enemies.length<Math.min(4+wave*2,14)){spawnEnemy();spawnTimer=Math.max(.8,4-wave*.15)}if(kills>=wave*7){wave++;health=Math.min(100,health+25);energy=100;pulse('WAVE '+String(wave).padStart(2,'0')+' · HUNT INTENSIFIES')}updateHud()}
function loop(){requestAnimationFrame(loop);const dt=Math.min(clock.getDelta(),.045);if(!paused&&!dead)update(dt);renderer.render(scene,camera)}loop();
window.addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight)});
