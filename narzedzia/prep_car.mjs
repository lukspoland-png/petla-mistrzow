// Car Concept (CC BY 4.0) -> czesci wyscigowki GT: L0 gracz, L1 rywale, L2 daleko/cien. Uklad: +Z przod, +Y gora, +X lewo.
import { NodeIO, Document } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { MeshoptSimplifier } from 'meshoptimizer';
import * as THREE from 'three';
import { mergeGeometries, mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';
import fs from 'fs';
await MeshoptSimplifier.ready;
const [,, src, out] = process.argv;
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS);
const doc = await io.read(src);
const Z2Y = new THREE.Matrix4(); // plik ma juz obrot Y-up w korzeniu
const B = {}; const wheels = {};
const add = (k, g) => (B[k] ||= []).push(g);
const DROP = /Emblem|License|Engine|HoodInterior|HoodUnder|InteriorSeats|Pedal|Floormats|SteeringHandle|InteriorSteering|InteriorDoor.0[2-6]|DoorRHandle01|DoorLHandle01|Axles/;
const matMap = m => ({'Mechanical':'black','Glass':'glass','Paint 2 Carmine':'carbon','Paint 1 Carmine':'paint','Signallight':'black','Brakelight':'tail','Headlight':'head','Mirror':'mirror','Brake':'brake','Disc':'disc','Rim2':'rim','Rim1':'rim'}[m] || 'black');
let occ = null;
for (const node of doc.getRoot().listNodes()) {
  const mesh = node.getMesh(); if (!mesh) continue;
  const path = []; let p = node; while (p && p.getName) { path.push(p.getName()); p = p.getParentNode?.(); }
  const name = node.getName();
  if (DROP.test(name)) continue;
  const M = new THREE.Matrix4().fromArray(node.getWorldMatrix()); M.premultiply(Z2Y);
  const wh = path.find(x => /^Wheel(Front|Rear)[LR]$/.test(x));
  for (const pr of mesh.listPrimitives()) {
    const mat = pr.getMaterial(); const mn = mat?.getName() || '';
    if (mn.startsWith('Tire')) { if (wh) { const v = new THREE.Vector3().setFromMatrixPosition(M); wheels[wh] = v.toArray().map(x=>+x.toFixed(3)); } continue; }
    if (mn === 'License') continue;
    if (mat.getOcclusionTexture() && !occ && matMap(mn)==='paint') { occ = mat.getOcclusionTexture(); console.log('AO texcoord', mat.getOcclusionTextureInfo().getTexCoord(), occ.getSize()); }
    const g = new THREE.BufferGeometry();
    const get = s => pr.getAttribute(s);
    const f = a => { const o = new Float32Array(a.getCount()*a.getElementSize()), e=[]; for (let i=0;i<a.getCount();i++){a.getElement(i,e); o.set(e,i*a.getElementSize());} return o; };
    g.setAttribute('position', new THREE.BufferAttribute(f(get('POSITION')),3));
    g.setAttribute('normal', new THREE.BufferAttribute(f(get('NORMAL')),3));
    const tc = mat.getOcclusionTexture() ? mat.getOcclusionTextureInfo().getTexCoord() : -1;
    const uv = tc>=0 && get('TEXCOORD_'+tc);
    g.setAttribute('uv', new THREE.BufferAttribute(uv ? f(uv) : new Float32Array(get('POSITION').getCount()*2).fill(-1),2));
    g.setIndex(new THREE.BufferAttribute(new Uint32Array(pr.getIndices().getArray()),1));
    if (wh) { // kolo w ukladzie lokalnym; bierzemy tylko przednie lewe
      if (wh !== 'WheelFrontL') continue;
      g.applyMatrix4(M); const c = new THREE.Vector3().setFromMatrixPosition(new THREE.Matrix4().fromArray(node.getParentNode().getWorldMatrix()).premultiply(Z2Y));
      g.translate(-c.x,-c.y,-c.z); wheels.c = c.toArray(); g.applyMatrix4(new THREE.Matrix4().extractRotation(new THREE.Matrix4().fromArray(node.getParentNode().getWorldMatrix())).invert()); g.computeBoundingBox(); console.log(node.getName(),mn,g.boundingBox.min.toArray().map(x=>+x.toFixed(2)),g.boundingBox.max.toArray().map(x=>+x.toFixed(2)));
      const k = matMap(mn); add(k==='rim'?'w_rim':k==='brake'?'w_caliper':'w_disc', g); continue;
    }
    g.applyMatrix4(M); add(/Wipers$/.test(name)?'wiper':matMap(mn), g);
  }
}
console.log(wheels);
// ---------- elementy wyscigowe (wlasne) ----------
const fin = (g,m) => { if (m) g.applyMatrix4(m); g = g.index ? g : mergeVertices(g); g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(g.attributes.position.count*2).fill(-1),2)); for (const k in g.attributes) if (!['position','normal','uv'].includes(k)) g.deleteAttribute(k); return g; };
const box = (w,h,d,x,y,z,rx=0,ry=0,rz=0) => fin(new THREE.BoxGeometry(w,h,d), new THREE.Matrix4().compose(new THREE.Vector3(x,y,z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx,ry,rz)), new THREE.Vector3(1,1,1)));
const plate = (pts, t, y) => { const s = new THREE.Shape(pts.map(p=>new THREE.Vector2(p[0],p[1]))); const g = new THREE.ExtrudeGeometry(s,{depth:t,bevelEnabled:true,bevelSize:.006,bevelThickness:.004,bevelSegments:1,curveSegments:10}); g.rotateX(Math.PI/2); g.scale(1,1,1); g.translate(0,y,0); return fin(g); }; // (x,z) w planie
{ // splitter: krzywa wzdluz nosa
  const f=[]; for (let i=0;i<=24;i++){ const u=i/24*2-1; f.push([u*1.04, 2.50 - .52*Math.pow(Math.abs(u),2.6)]); }
  add('carbon', plate([...f,[1.0,1.75],[-1.0,1.75]], .022, .125));
  for (const s of [-1,1]) { add('carbon', box(.012,.075,.26, s*1.03,.165,2.03,0,s*-.22,0)); add('carbon', box(.13,.008,.24, s*1.00,.40,2.10,-.26,s*-.18,s*.10)); add('carbon', box(.10,.008,.19, s*1.03,.50,2.05,-.30,s*-.18,s*.12)); }
}
for (const s of [-1,1]) { // progi
  const a=[]; const L=[[1.02,1.02],[1.16,.88],[1.19,.2],[1.19,-.7],[1.12,-.98],[1.02,-.98]]; add('carbon', plate(L.map(p=>[p[0]*s,p[1]]).sort(()=>0), .02, .125));
  add('carbon', box(.012,.09,.30, s*1.185,.16,-.80));
}
{ // dyfuzor
  add('black', box(1.66,.02,.52,0,.21,-1.72,-.40)); 
  for (let i=-3;i<=3;i++) add('carbon', box(.012,.15,.46,i*.24,.185,-1.74,-.22));
  add('carbon', box(1.66,.03,.05,0,.315,-1.965));
  for (const s of [-1,1]) add('rim', fin(new THREE.CylinderGeometry(.052,.052,.16,20,1,true).rotateX(Math.PI/2), new THREE.Matrix4().makeTranslation(s*.13,.47,-1.98)));
  add('rain', box(.16,.05,.012,0,.40,-2.035));
}
{ // tylne skrzydlo - profil lotniczy, labedzie szyje, plyty boczne
  const prof=(c,t,cam)=>{const up=[],lo=[];for(let i=0;i<=14;i++){const x=i/14; const th=5*t*(.2969*Math.sqrt(x)-.126*x-.3516*x*x+.2843*x**3-.1036*x**4); const cl=-cam*4*x*(1-x); up.push([x*c,(cl+th)*c]); lo.push([x*c,(cl-th)*c]);} return [...up,...lo.reverse()];};
  const wing=(c,t,cam,span,y,z,a)=>{ const s=new THREE.Shape(prof(c,t,cam).map(p=>new THREE.Vector2(...p))); const g=new THREE.ExtrudeGeometry(s,{depth:span,bevelEnabled:false,steps:1}); g.translate(0,0,-span/2); g.rotateZ(a); g.rotateY(Math.PI/2); g.translate(0,y,z); return fin(g); };
  add('carbon', wing(.34,.10,.07,1.94,1.30,-1.78,.10));
  add('carbon', wing(.12,.09,.05,1.94,1.385,-2.09,.42));
  for (const s of [-1,1]) {
    const e=new THREE.Shape(); e.moveTo(-1.70,1.18); e.lineTo(-1.72,1.40); e.quadraticCurveTo(-1.75,1.45,-1.85,1.46); e.lineTo(-2.20,1.48); e.lineTo(-2.22,1.24); e.quadraticCurveTo(-2.15,1.14,-2.0,1.14); e.closePath();
    const g=new THREE.ExtrudeGeometry(e,{depth:.014,bevelEnabled:true,bevelSize:.003,bevelThickness:.003,bevelSegments:1}); g.rotateY(-Math.PI/2); g.translate(s*.975+.007,0,0); add('paint2', fin(g));
    const m=new THREE.Shape(); m.moveTo(-1.42,.92); m.lineTo(-1.62,.88); m.bezierCurveTo(-1.66,1.10,-1.60,1.36,-1.78,1.385); m.lineTo(-1.98,1.36); m.lineTo(-1.98,1.40); m.bezierCurveTo(-1.70,1.47,-1.50,1.46,-1.42,.92);
    const h=new THREE.ExtrudeGeometry(m,{depth:.018,bevelEnabled:false,curveSegments:10}); h.rotateY(-Math.PI/2); h.translate(s*.42+.009,0,0); add('carbon', fin(h));
  }
}
{ // wlot dachowy, antena, haki, zapinki
  const s=new THREE.Shape(); s.moveTo(-.16,0); s.bezierCurveTo(-.14,.09,-.08,.095,0,.095); s.bezierCurveTo(.08,.095,.14,.09,.16,0); s.closePath();
  const g=new THREE.ExtrudeGeometry(s,{depth:.42,bevelEnabled:true,bevelSize:.012,bevelThickness:.03,bevelSegments:3}); const p=g.attributes.position; for(let i=0;i<p.count;i++){const z=p.getZ(i); const k=THREE.MathUtils.smoothstep(z,-.05,.42); p.setY(i,p.getY(i)*(0.12+.88*k));} g.computeVertexNormals(); g.translate(0,1.135,-.42); add('paint2', fin(g));
  add('black', box(.27,.062,.01,0,1.178,.031));
  add('black', fin(new THREE.CylinderGeometry(.004,.008,.26,6), new THREE.Matrix4().makeTranslation(.25,1.24,-.30)));
  add('black', fin(new THREE.CylinderGeometry(.004,.008,.20,6), new THREE.Matrix4().makeTranslation(-.22,1.22,-.36)));
  add('tow', fin(new THREE.TorusGeometry(.04,.01,8,18), new THREE.Matrix4().makeTranslation(.55,.30,2.38).multiply(new THREE.Matrix4().makeRotationY(Math.PI/2))));
  add('tow', fin(new THREE.TorusGeometry(.04,.01,8,18), new THREE.Matrix4().makeTranslation(-.6,.42,-2.0).multiply(new THREE.Matrix4().makeRotationY(Math.PI/2))));
}
{ // kierowca + klatka (LHD: x>0)
  const X=.36; const cap=(r,l,x,y,z,rx,rz)=>fin(new THREE.CapsuleGeometry(r,l,4,10), new THREE.Matrix4().compose(new THREE.Vector3(x,y,z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx,0,rz)), new THREE.Vector3(1,1,1)));
  add('driver', fin(new THREE.SphereGeometry(.135,20,16).scale(1,1.08,1.15), new THREE.Matrix4().makeTranslation(X,.93,-.14)));
  add('visor', fin(new THREE.SphereGeometry(.137,20,10,-Math.PI*.12,Math.PI*1.24,Math.PI*.36,Math.PI*.20).rotateY(0).scale(1,1.08,1.16), new THREE.Matrix4().makeTranslation(X,.93,-.135)));
  add('suit', cap(.17,.34,X,.55,-.18,-.25,0)); add('suit', cap(.055,.34,X+.20,.62,.10,1.2,.1)); add('suit', cap(.055,.34,X-.20,.62,.10,1.2,-.1));
  add('black', box(.52,.80,.12,X,.62,-.38,-.2)); add('black', box(.36,.22,.12,X,.98,-.36,-.1));
  const tube=(pts,r=.019)=>fin(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p=>new THREE.Vector3(...p)),false,'catmullrom',.1),16,r,8,false));
  for(const s of[-1,1]){ add('cage',tube([[s*.80,.35,-.55],[s*.74,.85,-.5],[s*.60,1.06,-.42],[s*.60,1.06,.10],[s*.72,.86,.75],[s*.80,.6,1.05]])); add('cage',tube([[s*.72,.4,-.55],[-s*.58,1.04,-.44]])); }
  add('cage',tube([[-.6,1.06,-.42],[.6,1.06,-.42]]));
}
// ---------- LOD ----------
const merge = a => { const g = mergeVertices(mergeGeometries(a.map(x=>{x.index||=null;return x;}),false),1e-4); return g; };
const simp = (g, tri, err) => { const idx=g.index.array instanceof Uint32Array?g.index.array:new Uint32Array(g.index.array); if (idx.length/3<=tri) return g;
  const [ni,e] = MeshoptSimplifier.simplify(idx, g.attributes.position.array, 3, tri*3, err, ['Permissive'].slice(0,0)); 
  let r=ni; if (ni.length>tri*3*1.5) r=MeshoptSimplifier.simplifySloppy(idx,g.attributes.position.array,3,null,tri*3,err*3)[0];
  const h=new THREE.BufferGeometry(); const map=new Map(),P=[],N=[],U=[],I=[]; for(const i of r){ if(!map.has(i)){map.set(i,map.size);P.push(...[0,1,2].map(k=>g.attributes.position.array[i*3+k]));N.push(...[0,1,2].map(k=>g.attributes.normal.array[i*3+k]));U.push(...[0,1].map(k=>g.attributes.uv.array[i*2+k]));} I.push(map.get(i)); }
  h.setAttribute('position',new THREE.BufferAttribute(new Float32Array(P),3));h.setAttribute('normal',new THREE.BufferAttribute(new Float32Array(N),3));h.setAttribute('uv',new THREE.BufferAttribute(new Float32Array(U),2));h.setIndex(new THREE.BufferAttribute(new Uint32Array(I),1));return h; };
const G={}; for(const k in B) G[k]=merge(B[k]);
const od=new Document(); const buf=od.createBuffer(); const sc=od.createScene();
const put=(n,g)=>{ const v=g.attributes.position.count; const I=v<65536?new Uint16Array(g.index.array):g.index.array;
  const nn=new Int8Array(v*4); for(let i=0;i<v;i++)for(let k=0;k<3;k++)nn[i*4+k]=Math.round(g.attributes.normal.array[i*3+k]*127);
  const a=(t,arr,norm=false)=>od.createAccessor().setType(t).setArray(arr).setNormalized(norm).setBuffer(buf);
  const pr=od.createPrimitive().setIndices(a('SCALAR',I)).setAttribute('POSITION',a('VEC3',g.attributes.position.array)).setAttribute('NORMAL',a('VEC3',g.attributes.normal.array)).setAttribute('TEXCOORD_0',a('VEC2',g.attributes.uv.array));
  sc.addChild(od.createNode(n).setMesh(od.createMesh(n).addPrimitive(pr))); return I.length/3; };
const T={0:{wiper:900,w_rim:9000,black:14000,paint:40000,carbon:24000},1:{paint:6500,carbon:3200,black:1600,glass:900,w_rim:900,w_disc:100,w_caliper:80,mirror:60,wiper:0,cage:260,driver:160,suit:160,visor:60,head:200,tail:200,paint2:260},2:{paint:1100,carbon:500,black:250,glass:180,w_rim:160,w_disc:0,w_caliper:0,mirror:0,wiper:0,cage:0,driver:60,suit:0,visor:0,rim:0,tow:0,head:80,tail:80,paint2:100,rain:12}};
for (const L of [0,1,2]) { let s=''; for (const k in G) { const t=T[L][k]; if (t===0) continue; const g=t?simp(G[k],t,L===0?.002:L===1?.02:.08):G[k]; s+=k+':'+put('L'+L+'_'+k,g)+' '; } console.log('L'+L,s); }
fs.writeFileSync(out, await io.writeBinary(od));
if (occ) fs.writeFileSync(out.replace(/[^\\/]+$/, 'ao_src.png'), occ.getImage());
