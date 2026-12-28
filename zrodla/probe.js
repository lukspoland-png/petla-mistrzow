// Sonda odbic: szescienny obraz otoczenia wokol auta gracza, jedna sciana na klatke. Lakier i szyby odbijaja prawdziwy tor.
import * as THREE from 'three';
const F=[[[1,0,0],[0,1,0]],[[-1,0,0],[0,1,0]],[[0,1,0],[0,0,-1]],[[0,-1,0],[0,0,1]],[[0,0,1],[0,1,0]],[[0,0,-1],[0,1,0]]];
export class Probe{
  constructor(r,Q){this.r=r;const n=Q.lvl>2?256:128;this.rt=new THREE.WebGLCubeRenderTarget(n,{type:THREE.HalfFloatType,generateMipmaps:true,minFilter:THREE.LinearMipmapLinearFilter,magFilter:THREE.LinearFilter});
    this.cc=new THREE.CubeCamera(.25,1600,this.rt);this.cc.coordinateSystem=r.coordinateSystem;this.cc.updateCoordinateSystem();this.cams=[...this.cc.children];for(const c of this.cams)c.layers.set(2);this.i=0;this.n=0;}
  step(scene,pos){const r=this.r;this.cc.position.copy(pos);this.cc.updateMatrixWorld(true);const k=this.n++<1?6:1;for(let a=0;a<k;a++){r.setRenderTarget(this.rt,this.i);r.render(scene,this.cams[this.i]);this.i=(this.i+1)%6;}r.setRenderTarget(null);}
  dispose(){this.rt.dispose();}
}
