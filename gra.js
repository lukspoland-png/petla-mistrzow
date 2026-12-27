var yd=0,Fh=1,Md=2;var Js=1,bd=2,Vr=3,Bi=0,bn=1,ci=2,$s=0,Wr=1,Oh=2,Bh=3,zh=4,Qo=5;var js=100,Sd=101,wd=102,Td=103,Ed=104,ea=200,qr=201,Ad=202,Rd=203,Xr=204,Yr=205,Cd=206,Pd=207,Id=208,Ld=209,Nd=210,Dd=211,Ud=212,Fd=213,Od=214,ol=0,al=1,ll=2,vs=3,cl=4,hl=5,ul=6,fl=7,kh=0,Bd=1,zd=2,hi=0,Hh=1,Gh=2,Vh=3,Wh=4,qh=5,Xh=6,Yh=7,yh="attached",kd="detached",Zh=300,ls=301,Es=302,ta=303,na=304,ai=1e3,Hn=1001,Mr=1002,Gt=1003,Zr=1004;var ia=1005;var Dt=1006,Ul=1007;var ui=1008;var Yn=1009,Kh=1010,Jh=1011,Kr=1012,Fl=1013,ei=1014,Pn=1015,Sn=1016,Ol=1017,Bl=1018,Qs=1020,$h=35902,jh=35899,Qh=1021,eu=1022,fi=1023,li=1026,zi=1027,zl=1028,kl=1029,As=1030,Hl=1031;var Gl=1033,sa=33776,ra=33777,oa=33778,aa=33779,Vl=35840,Wl=35841,ql=35842,Xl=35843,Yl=36196,Zl=37492,Kl=37496,Jl=37488,$l=37489,la=37490,jl=37491,Ql=37808,ec=37809,tc=37810,nc=37811,ic=37812,sc=37813,rc=37814,oc=37815,ac=37816,lc=37817,cc=37818,hc=37819,uc=37820,fc=37821,dc=36492,pc=36494,mc=36495,gc=36283,xc=36284,ca=36285,vc=36286;var Hs=2300,Gs=2301,sl=2302,Mh=2303,bh=2400,Sh=2401,wh=2402,Hd=2500;var tu=0,ha=1,Jr=2,Gd=3200;var _c=0,Vd=1,wi="",en="srgb",Fn="srgb-linear",To="linear",Nt="srgb";var rl=7680;var Wd=519,qd=512,Xd=513,Yd=514,nu=515,Zd=516,Kd=517,iu=518,su=519,ru=35044,ti=35048;var ou="300 es",ri=2e3,br=2001;function Rm(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Cm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Cm.Float16Array=Float16Array);function Pm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Sr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Jd(){let i=Sr("canvas");return i.style.display="block",i}var Sf={},wr=null;function Eo(...i){let e="THREE."+i.shift();wr?wr("log",e,...i):console.log(e,...i)}function $d(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function it(...i){i=$d(i);let e="THREE."+i.shift();if(wr)wr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function at(...i){i=$d(i);let e="THREE."+i.shift();if(wr)wr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function oi(...i){let e=i.join(" ");e in Sf||(Sf[e]=!0,it(...i))}function jd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Qd={[ol]:ol,[ll]:ul,[cl]:cl,[vs]:hl,[al]:al,[ul]:ll,[fl]:fl,[hl]:vs},Li=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],wf=1234567,Mo=Math.PI/180,Vs=180/Math.PI;function Ti(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Rn[i&255]+Rn[i>>8&255]+Rn[i>>16&255]+Rn[i>>24&255]+"-"+Rn[e&255]+Rn[e>>8&255]+"-"+Rn[e>>16&15|64]+Rn[e>>24&255]+"-"+Rn[t&63|128]+Rn[t>>8&255]+"-"+Rn[t>>16&255]+Rn[t>>24&255]+Rn[n&255]+Rn[n>>8&255]+Rn[n>>16&255]+Rn[n>>24&255]).toLowerCase()}function mt(i,e,t){return Math.max(e,Math.min(t,i))}function au(i,e){return(i%e+e)%e}function Im(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Lm(i,e,t){return i!==e?(t-i)/(e-i):0}function bo(i,e,t){return(1-t)*i+t*e}function Nm(i,e,t,n){return bo(i,e,1-Math.exp(-t*n))}function Dm(i,e=1){return e-Math.abs(au(i,e*2)-e)}function Um(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Fm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Om(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Bm(i,e){return i+Math.random()*(e-i)}function zm(i){return i*(.5-Math.random())}function km(i){i!==void 0&&(wf=i);let e=wf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Hm(i){return i*Mo}function Gm(i){return i*Vs}function Vm(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Wm(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function ua(i){return Math.pow(2,Math.floor(Math.log2(i)))}function qm(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*u,l*f,a*c);break;case"YZY":i.set(l*f,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*f,a*h,a*c);break;case"XZX":i.set(a*h,l*g,l*d,a*c);break;case"YXY":i.set(l*d,a*h,l*g,a*c);break;case"ZYZ":i.set(l*g,l*d,a*h,a*c);break;default:it("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function yc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function lu(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=yc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function cu(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=yc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Mc={DEG2RAD:Mo,RAD2DEG:Vs,generateUUID:Ti,clamp:mt,euclideanModulo:au,mapLinear:Im,inverseLerp:Lm,lerp:bo,damp:Nm,pingpong:Dm,smoothstep:Um,smootherstep:Fm,randInt:Om,randFloat:Bm,randFloatSpread:zm,seededRandom:km,degToRad:Hm,radToDeg:Gm,isPowerOfTwo:Vm,ceilPowerOfTwo:Wm,floorPowerOfTwo:ua,setQuaternionFromProperEuler:qm,normalize:cu,denormalize:lu},we=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(mt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},rn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],g=r[o+2],x=r[o+3];if(u!==x||l!==f||c!==d||h!==g){let p=l*f+c*d+h*g+u*x;p<0&&(f=-f,d=-d,g=-g,x=-x,p=-p);let m=1-a;if(p<.9995){let _=Math.acos(p),S=Math.sin(_);m=Math.sin(m*_)/S,a=Math.sin(a*_)/S,l=l*m+f*a,c=c*m+d*a,h=h*m+g*a,u=u*m+x*a}else{l=l*m+f*a,c=c*m+d*a,h=h*m+g*a,u=u*m+x*a;let _=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=_,c*=_,h*=_,u*=_}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return e[t]=a*g+h*u+l*d-c*f,e[t+1]=l*g+h*f+c*u-a*d,e[t+2]=c*g+h*d+a*f-l*u,e[t+3]=h*g-a*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),f=l(n/2),d=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:it("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(mt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Tf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Tf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this.z=mt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this.z=mt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return qc.copy(this).projectOnVector(e),this.sub(qc)}reflect(e){return this.sub(qc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(mt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},qc=new H,Tf=new rn,ft=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],x=s[0],p=s[3],m=s[6],_=s[1],S=s[4],M=s[7],T=s[2],y=s[5],v=s[8];return r[0]=o*x+a*_+l*T,r[3]=o*p+a*S+l*y,r[6]=o*m+a*M+l*v,r[1]=c*x+h*_+u*T,r[4]=c*p+h*S+u*y,r[7]=c*m+h*M+u*v,r[2]=f*x+d*_+g*T,r[5]=f*p+d*S+g*y,r[8]=f*m+d*M+g*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,g=t*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=u*x,e[1]=(s*c-h*n)*x,e[2]=(a*n-s*o)*x,e[3]=f*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=d*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return oi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Xc.makeScale(e,t)),this}rotate(e){return oi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Xc.makeRotation(-e)),this}translate(e,t){return oi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Xc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Xc=new ft,Ef=new ft().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Af=new ft().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Xm(){let i={enabled:!0,workingColorSpace:Fn,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Nt&&(s.r=Qi(s.r),s.g=Qi(s.g),s.b=Qi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Nt&&(s.r=yr(s.r),s.g=yr(s.g),s.b=yr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===wi?To:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Fn]:{primaries:e,whitePoint:n,transfer:To,toXYZ:Ef,fromXYZ:Af,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:en},outputColorSpaceConfig:{drawingBufferColorSpace:en}},[en]:{primaries:e,whitePoint:n,transfer:Nt,toXYZ:Ef,fromXYZ:Af,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:en}}}),i}var vt=Xm();function Qi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function yr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var or,dl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{or===void 0&&(or=Sr("canvas")),or.width=e.width,or.height=e.height;let s=or.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=or}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Sr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Qi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Qi(t[n]/255)*255):t[n]=Qi(t[n]);return{data:t,width:e.width,height:e.height}}else return it("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ym=0,Tr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ym++}),this.uuid=Ti(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Yc(s[o].image)):r.push(Yc(s[o]))}else r=Yc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Yc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?dl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(it("Texture: Unable to serialize Texture."),{})}var Zm=0,Zc=new H,hn=class i extends Li{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Hn,s=Hn,r=Dt,o=ui,a=fi,l=Yn,c=i.DEFAULT_ANISOTROPY,h=wi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zm++}),this.uuid=Ti(),this.name="",this.source=new Tr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new we(0,0),this.repeat=new we(1,1),this.center=new we(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ft,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Zc).x}get height(){return this.source.getSize(Zc).y}get depth(){return this.source.getSize(Zc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){it(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){it(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Zh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ai:e.x=e.x-Math.floor(e.x);break;case Hn:e.x=e.x<0?0:1;break;case Mr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ai:e.y=e.y-Math.floor(e.y);break;case Hn:e.y=e.y<0?0:1;break;case Mr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};hn.DEFAULT_IMAGE=null;hn.DEFAULT_MAPPING=Zh;hn.DEFAULT_ANISOTROPY=1;var Tt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=mt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],x=l[2],p=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+p)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(c+1)/2,M=(d+1)/2,T=(m+1)/2,y=(h+f)/4,v=(u+x)/4,b=(g+p)/4;return S>M&&S>T?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=y/n,r=v/n):M>T?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=y/s,r=b/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=v/r,s=b/r),this.set(n,s,r,t),this}let _=Math.sqrt((p-g)*(p-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(p-g)/_,this.y=(u-x)/_,this.z=(f-h)/_,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this.z=mt(this.z,e.z,t.z),this.w=mt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this.z=mt(this.z,e,t),this.w=mt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},pl=class extends Li{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Dt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Tt(0,0,e,t),this.scissorTest=!1,this.viewport=new Tt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new hn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Dt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Tr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},un=class extends pl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ao=class extends hn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Gt,this.minFilter=Gt,this.wrapR=Hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ml=class extends hn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Gt,this.minFilter=Gt,this.wrapR=Hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ke=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,l,c,h,u,f,d,g,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,u,f,d,g,x,p)}set(e,t,n,s,r,o,a,l,c,h,u,f,d,g,x,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=g,m[11]=x,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/ar.setFromMatrixColumn(e,0).length(),r=1/ar.setFromMatrixColumn(e,1).length(),o=1/ar.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,g=a*h,x=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+g*c,t[5]=f-x*c,t[9]=-a*l,t[2]=x-f*c,t[6]=g+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,g=c*h,x=c*u;t[0]=f+x*a,t[4]=g*a-d,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-g,t[6]=x+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,g=c*h,x=c*u;t[0]=f-x*a,t[4]=-o*u,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*h,t[9]=x-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,d=o*u,g=a*h,x=a*u;t[0]=l*h,t[4]=g*c-d,t[8]=f*c+x,t[1]=l*u,t[5]=x*c+f,t[9]=d*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,g=a*l,x=a*c;t[0]=l*h,t[4]=x-f*u,t[8]=g*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*u+g,t[10]=f-x*u}else if(e.order==="XZY"){let f=o*l,d=o*c,g=a*l,x=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+x,t[5]=o*h,t[9]=d*u-g,t[2]=g*u-d,t[6]=a*h,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Km,e,Jm)}lookAt(e,t,n){let s=this.elements;return Kn.subVectors(e,t),Kn.lengthSq()===0&&(Kn.z=1),Kn.normalize(),ds.crossVectors(n,Kn),ds.lengthSq()===0&&(Math.abs(n.z)===1?Kn.x+=1e-4:Kn.z+=1e-4,Kn.normalize(),ds.crossVectors(n,Kn)),ds.normalize(),Ea.crossVectors(Kn,ds),s[0]=ds.x,s[4]=Ea.x,s[8]=Kn.x,s[1]=ds.y,s[5]=Ea.y,s[9]=Kn.y,s[2]=ds.z,s[6]=Ea.z,s[10]=Kn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],x=n[6],p=n[10],m=n[14],_=n[3],S=n[7],M=n[11],T=n[15],y=s[0],v=s[4],b=s[8],U=s[12],I=s[1],k=s[5],V=s[9],O=s[13],q=s[2],ie=s[6],oe=s[10],X=s[14],J=s[3],Z=s[7],ce=s[11],be=s[15];return r[0]=o*y+a*I+l*q+c*J,r[4]=o*v+a*k+l*ie+c*Z,r[8]=o*b+a*V+l*oe+c*ce,r[12]=o*U+a*O+l*X+c*be,r[1]=h*y+u*I+f*q+d*J,r[5]=h*v+u*k+f*ie+d*Z,r[9]=h*b+u*V+f*oe+d*ce,r[13]=h*U+u*O+f*X+d*be,r[2]=g*y+x*I+p*q+m*J,r[6]=g*v+x*k+p*ie+m*Z,r[10]=g*b+x*V+p*oe+m*ce,r[14]=g*U+x*O+p*X+m*be,r[3]=_*y+S*I+M*q+T*J,r[7]=_*v+S*k+M*ie+T*Z,r[11]=_*b+S*V+M*oe+T*ce,r[15]=_*U+S*O+M*X+T*be,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],g=e[3],x=e[7],p=e[11],m=e[15],_=l*d-c*f,S=a*d-c*u,M=a*f-l*u,T=o*d-c*h,y=o*f-l*h,v=o*u-a*h;return t*(x*_-p*S+m*M)-n*(g*_-p*T+m*y)+s*(g*S-x*T+m*v)-r*(g*M-x*y+p*v)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],g=e[12],x=e[13],p=e[14],m=e[15],_=t*a-n*o,S=t*l-s*o,M=t*c-r*o,T=n*l-s*a,y=n*c-r*a,v=s*c-r*l,b=h*x-u*g,U=h*p-f*g,I=h*m-d*g,k=u*p-f*x,V=u*m-d*x,O=f*m-d*p,q=_*O-S*V+M*k+T*I-y*U+v*b;if(q===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let ie=1/q;return e[0]=(a*O-l*V+c*k)*ie,e[1]=(s*V-n*O-r*k)*ie,e[2]=(x*v-p*y+m*T)*ie,e[3]=(f*y-u*v-d*T)*ie,e[4]=(l*I-o*O-c*U)*ie,e[5]=(t*O-s*I+r*U)*ie,e[6]=(p*M-g*v-m*S)*ie,e[7]=(h*v-f*M+d*S)*ie,e[8]=(o*V-a*I+c*b)*ie,e[9]=(n*I-t*V-r*b)*ie,e[10]=(g*y-x*M+m*_)*ie,e[11]=(u*M-h*y-d*_)*ie,e[12]=(a*U-o*k-l*b)*ie,e[13]=(t*k-n*U+s*b)*ie,e[14]=(x*S-g*T-p*_)*ie,e[15]=(h*T-u*S+f*_)*ie,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,g=r*u,x=o*h,p=o*u,m=a*u,_=l*c,S=l*h,M=l*u,T=n.x,y=n.y,v=n.z;return s[0]=(1-(x+m))*T,s[1]=(d+M)*T,s[2]=(g-S)*T,s[3]=0,s[4]=(d-M)*y,s[5]=(1-(f+m))*y,s[6]=(p+_)*y,s[7]=0,s[8]=(g+S)*v,s[9]=(p-_)*v,s[10]=(1-(f+x))*v,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=ar.set(s[0],s[1],s[2]).length(),a=ar.set(s[4],s[5],s[6]).length(),l=ar.set(s[8],s[9],s[10]).length();r<0&&(o=-o),xi.copy(this);let c=1/o,h=1/a,u=1/l;return xi.elements[0]*=c,xi.elements[1]*=c,xi.elements[2]*=c,xi.elements[4]*=h,xi.elements[5]*=h,xi.elements[6]*=h,xi.elements[8]*=u,xi.elements[9]*=u,xi.elements[10]*=u,t.setFromRotationMatrix(xi),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=ri,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),g,x;if(l)g=r/(o-r),x=o*r/(o-r);else if(a===ri)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===br)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=ri,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),g,x;if(l)g=1/(o-r),x=o/(o-r);else if(a===ri)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===br)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ar=new H,xi=new Ke,Km=new H(0,0,0),Jm=new H(1,1,1),ds=new H,Ea=new H,Kn=new H,Rf=new Ke,Cf=new rn,_n=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(mt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-mt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(mt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-mt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(mt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-mt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:it("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Rf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Rf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Cf.setFromEuler(this),this.setFromQuaternion(Cf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};_n.DEFAULT_ORDER="XYZ";var Er=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},$m=0,Pf=new H,lr=new rn,Yi=new Ke,Aa=new H,co=new H,jm=new H,Qm=new rn,If=new H(1,0,0),Lf=new H(0,1,0),Nf=new H(0,0,1),Df={type:"added"},e0={type:"removed"},cr={type:"childadded",child:null},Kc={type:"childremoved",child:null},Jc=!0,$c=!0,Kt=class i extends Li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$m++}),this.uuid=Ti(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new H,t=new _n,n=new rn,s=new H(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ke},normalMatrix:{value:new ft}}),this.matrix=new Ke,this.matrixWorld=new Ke,this.matrixAutoUpdate=Jc,this.matrixWorldAutoUpdate=$c,this.matrixWorldNeedsUpdate=!1,this.layers=new Er,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return lr.setFromAxisAngle(e,t),this.quaternion.multiply(lr),this}rotateOnWorldAxis(e,t){return lr.setFromAxisAngle(e,t),this.quaternion.premultiply(lr),this}rotateX(e){return this.rotateOnAxis(If,e)}rotateY(e){return this.rotateOnAxis(Lf,e)}rotateZ(e){return this.rotateOnAxis(Nf,e)}translateOnAxis(e,t){return Pf.copy(e).applyQuaternion(this.quaternion),this.position.add(Pf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(If,e)}translateY(e){return this.translateOnAxis(Lf,e)}translateZ(e){return this.translateOnAxis(Nf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Yi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Aa.copy(e):Aa.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),co.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yi.lookAt(co,Aa,this.up):Yi.lookAt(Aa,co,this.up),this.quaternion.setFromRotationMatrix(Yi),s&&(Yi.extractRotation(s.matrixWorld),lr.setFromRotationMatrix(Yi),this.quaternion.premultiply(lr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(at("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Df),cr.child=e,this.dispatchEvent(cr),cr.child=null):at("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(e0),Kc.child=e,this.dispatchEvent(Kc),Kc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Yi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Yi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Yi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Df),cr.child=e,this.dispatchEvent(cr),cr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(co,e,jm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(co,Qm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return oi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Jc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){oi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Jc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return oi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),$c}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){oi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),$c=e}};Kt.DEFAULT_UP=new H(0,1,0);var Lt=class extends Kt{constructor(){super(),this.isGroup=!0,this.type="Group"}},t0={type:"move"},Ar=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Lt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Lt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Lt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let p=t.getJointPose(x,n),m=this._getHandJoint(c,x);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(t0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Lt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ep={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vi={h:0,s:0,l:0},Fs={h:0,s:0,l:0};function jc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Be=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=en){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,vt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=vt.workingColorSpace){return this.r=e,this.g=t,this.b=n,vt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=vt.workingColorSpace){if(e=au(e,1),t=mt(t,0,1),n=mt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=jc(o,r,e+1/3),this.g=jc(o,r,e),this.b=jc(o,r,e-1/3)}return vt.colorSpaceToWorking(this,s),this}setStyle(e,t=en){function n(r){r!==void 0&&parseFloat(r)<1&&it("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:it("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);it("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=en){let n=ep[e.toLowerCase()];return n!==void 0?this.setHex(n,t):it("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Qi(e.r),this.g=Qi(e.g),this.b=Qi(e.b),this}copyLinearToSRGB(e){return this.r=yr(e.r),this.g=yr(e.g),this.b=yr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=en){return vt.workingToColorSpace(Cn.copy(this),e),Math.round(mt(Cn.r*255,0,255))*65536+Math.round(mt(Cn.g*255,0,255))*256+Math.round(mt(Cn.b*255,0,255))}getHexString(e=en){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=vt.workingColorSpace){vt.workingToColorSpace(Cn.copy(this),t);let n=Cn.r,s=Cn.g,r=Cn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=vt.workingColorSpace){return vt.workingToColorSpace(Cn.copy(this),t),e.r=Cn.r,e.g=Cn.g,e.b=Cn.b,e}getStyle(e=en){vt.workingToColorSpace(Cn.copy(this),e);let t=Cn.r,n=Cn.g,s=Cn.b;return e!==en?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(vi),this.setHSL(vi.h+e,vi.s+t,vi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(vi),e.getHSL(Fs),vi.s===0&&(vi.h=Fs.h),Fs.s===0&&(Fs.h=vi.h);let n=bo(vi.h,Fs.h,t),s=bo(vi.s,Fs.s,t),r=bo(vi.l,Fs.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Cn=new Be;Be.NAMES=ep;var es=class extends Kt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _n,this.environmentIntensity=1,this.environmentRotation=new _n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},_i=new H,Zi=new H,Qc=new H,Ki=new H,hr=new H,ur=new H,Uf=new H,eh=new H,th=new H,nh=new H,ih=new Tt,sh=new Tt,rh=new Tt,Ro=class i{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),_i.subVectors(e,t),s.cross(_i);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){_i.subVectors(s,t),Zi.subVectors(n,t),Qc.subVectors(e,t);let o=_i.dot(_i),a=_i.dot(Zi),l=_i.dot(Qc),c=Zi.dot(Zi),h=Zi.dot(Qc),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,g=(o*h-a*l)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ki)===null?!1:Ki.x>=0&&Ki.y>=0&&Ki.x+Ki.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Ki)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ki.x),l.addScaledVector(o,Ki.y),l.addScaledVector(a,Ki.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return ih.setScalar(0),sh.setScalar(0),rh.setScalar(0),ih.fromBufferAttribute(e,t),sh.fromBufferAttribute(e,n),rh.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(ih,r.x),o.addScaledVector(sh,r.y),o.addScaledVector(rh,r.z),o}static isFrontFacing(e,t,n,s){return _i.subVectors(n,t),Zi.subVectors(e,t),_i.cross(Zi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _i.subVectors(this.c,this.b),Zi.subVectors(this.a,this.b),_i.cross(Zi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;hr.subVectors(s,n),ur.subVectors(r,n),eh.subVectors(e,n);let l=hr.dot(eh),c=ur.dot(eh);if(l<=0&&c<=0)return t.copy(n);th.subVectors(e,s);let h=hr.dot(th),u=ur.dot(th);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(n).addScaledVector(hr,o);nh.subVectors(e,r);let d=hr.dot(nh),g=ur.dot(nh);if(g>=0&&d<=g)return t.copy(r);let x=d*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(ur,a);let p=h*g-d*u;if(p<=0&&u-h>=0&&d-g>=0)return Uf.subVectors(r,s),a=(u-h)/(u-h+(d-g)),t.copy(s).addScaledVector(Uf,a);let m=1/(p+x+f);return o=x*m,a=f*m,t.copy(n).addScaledVector(hr,o).addScaledVector(ur,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},$n=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(yi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(yi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=yi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,yi):yi.fromBufferAttribute(r,o),yi.applyMatrix4(e.matrixWorld),this.expandByPoint(yi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ra.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ra.copy(n.boundingBox)),Ra.applyMatrix4(e.matrixWorld),this.union(Ra)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,yi),yi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ho),Ca.subVectors(this.max,ho),fr.subVectors(e.a,ho),dr.subVectors(e.b,ho),pr.subVectors(e.c,ho),!oh(n0,fr,dr,pr,Ca)))return!1;ps.subVectors(dr,fr),ms.subVectors(pr,dr),Os.subVectors(fr,pr);let t=[0,-ps.z,ps.y,0,-ms.z,ms.y,0,-Os.z,Os.y,ps.z,0,-ps.x,ms.z,0,-ms.x,Os.z,0,-Os.x,-ps.y,ps.x,0,-ms.y,ms.x,0,-Os.y,Os.x,0];return oh(t,fr,dr,pr,Ca)?(Pa.crossVectors(ps,ms),t=[Pa.x,Pa.y,Pa.z],oh(t,fr,dr,pr,Ca)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,yi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(yi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ji),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ji=[new H,new H,new H,new H,new H,new H,new H,new H],yi=new H,Ra=new $n,fr=new H,dr=new H,pr=new H,ps=new H,ms=new H,Os=new H,ho=new H,Ca=new H,Pa=new H,Bs=new H,n0=[1,0,0,0,1,0,0,0,1];function oh(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Bs.fromArray(i,r);let a=s.x*Math.abs(Bs.x)+s.y*Math.abs(Bs.y)+s.z*Math.abs(Bs.z),l=e.dot(Bs),c=t.dot(Bs),h=n.dot(Bs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var on=new H,Ia=new we,i0=0,xt=class extends Li{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:i0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ru,this.updateRanges=[],this.gpuType=Pn,this.version=0,this._normalizationScale=e!==void 0?yc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ia.fromBufferAttribute(this,t),Ia.applyMatrix3(e),this.setXY(t,Ia.x,Ia.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyMatrix3(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyMatrix4(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyNormalMatrix(e),this.setXYZ(t,on.x,on.y,on.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.transformDirection(e),this.setXYZ(t,on.x,on.y,on.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):lu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):cu(e,this.array)}};var Rr=class extends xt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Cr=class extends xt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var gt=class extends xt{constructor(e,t,n){super(new Float32Array(e),t,n)}},s0=new $n,uo=new H,ah=new H,Gn=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):s0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;uo.subVectors(e,this.center);let t=uo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(uo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ah.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(uo.copy(e.center).add(ah)),this.expandByPoint(uo.copy(e.center).sub(ah))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},r0=0,si=new Ke,lh=new Kt,mr=new H,Jn=new $n,fo=new $n,Ri=new H,La=new H,Na=new H,Mt=class i extends Li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:r0++}),this.uuid=Ti(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Rm(e)?Cr:Rr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ft().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return si.makeRotationFromQuaternion(e),this.applyMatrix4(si),this}rotateX(e){return si.makeRotationX(e),this.applyMatrix4(si),this}rotateY(e){return si.makeRotationY(e),this.applyMatrix4(si),this}rotateZ(e){return si.makeRotationZ(e),this.applyMatrix4(si),this}translate(e,t,n){return si.makeTranslation(e,t,n),this.applyMatrix4(si),this}scale(e,t,n){return si.makeScale(e,t,n),this.applyMatrix4(si),this}lookAt(e){return lh.lookAt(e),lh.updateMatrix(),this.applyMatrix4(lh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(mr).negate(),this.translate(mr.x,mr.y,mr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new gt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&it("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $n);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){at("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Jn.setFromBufferAttribute(r),this.morphTargetsRelative?(La.addVectors(this.boundingBox.min,Jn.min),Na.addVectors(this.boundingBox.max,Jn.max),this.boundingBox.expandByPoint(La),this.boundingBox.expandByPoint(Na)):(this.boundingBox.expandByPoint(Jn.min),this.boundingBox.expandByPoint(Jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&at('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Gn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){at("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){let n=this.boundingSphere.center;if(Jn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];fo.setFromBufferAttribute(a),this.morphTargetsRelative?(La.addVectors(Jn.min,fo.min),Na.addVectors(Jn.max,fo.max),Jn.expandByPoint(La),Jn.expandByPoint(Na)):(Jn.expandByPoint(fo.min),Jn.expandByPoint(fo.max))}Jn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Ri.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Ri));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ri.fromBufferAttribute(a,c),l&&(mr.fromBufferAttribute(e,c),Ri.add(mr)),s=Math.max(s,n.distanceToSquared(Ri))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&at('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){at("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new xt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let U=0;U<n.count;U++)a[U]=new H,l[U]=new H;let h=new H,u=new H,f=new H,d=new we,g=new we,x=new we,p=new H,m=new H;function _(U,I,k){c[U]=c[I]=c[k]=1,h.fromBufferAttribute(n,U),u.fromBufferAttribute(n,I),f.fromBufferAttribute(n,k),d.fromBufferAttribute(r,U),g.fromBufferAttribute(r,I),x.fromBufferAttribute(r,k),u.sub(h),f.sub(h),g.sub(d),x.sub(d);let V=1/(g.x*x.y-x.x*g.y);isFinite(V)&&(p.copy(u).multiplyScalar(x.y).addScaledVector(f,-g.y).multiplyScalar(V),m.copy(f).multiplyScalar(g.x).addScaledVector(u,-x.x).multiplyScalar(V),a[U].add(p),a[I].add(p),a[k].add(p),l[U].add(m),l[I].add(m),l[k].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let U=0,I=S.length;U<I;++U){let k=S[U],V=k.start,O=k.count;for(let q=V,ie=Math.min(e.count,V+O);q<ie;q+=3)_(e.getX(q+0),e.getX(q+1),e.getX(q+2))}let M=new H,T=new H,y=new H,v=new H;function b(U){y.fromBufferAttribute(s,U),v.copy(y);let I=a[U];M.copy(I),M.sub(y.multiplyScalar(y.dot(I))).normalize(),M.lengthSq()===0&&(Math.abs(v.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(v,M).normalize()),T.crossVectors(v,I);let V=T.dot(l[U])<0?-1:1;o.setXYZW(U,M.x,M.y,M.z,V)}for(let U=0,I=n.count;U<I;++U)c[U]&&b(U);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new xt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new H,r=new H,o=new H,a=new H,l=new H,c=new H,h=new H,u=new H;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),x=e.getX(f+1),p=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,p),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,p),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ri.fromBufferAttribute(e,t),Ri.normalize(),e.setXYZ(t,Ri.x,Ri.y,Ri.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,g=0;for(let x=0,p=l.length;x<p;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*h;for(let m=0;m<h;m++)f[g++]=c[d++]}return new xt(f,h,u)}if(this.index===null)return it("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ru,this.updateRanges=[],this.version=0,this.uuid=Ti()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Ff(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Ff(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Ff(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ti()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Un=new H,Ir=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?yc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Un.fromBufferAttribute(this,t),Un.applyMatrix4(e),this.setXYZ(t,Un.x,Un.y,Un.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Un.fromBufferAttribute(this,t),Un.applyNormalMatrix(e),this.setXYZ(t,Un.x,Un.y,Un.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Un.fromBufferAttribute(this,t),Un.transformDirection(e),this.setXYZ(t,Un.x,Un.y,Un.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Eo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new xt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Eo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):lu(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):cu(e,this.data.array)}},ch=new H,o0=new H,a0=new ft,Mi=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=ch.subVectors(n,t).cross(o0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(ch),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||a0.getNormalMatrix(e),s=this.coplanarPoint(ch).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},l0=0,Vn=class extends Li{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:l0++}),this.uuid=Ti(),this.name="",this.type="Material",this.blending=Wr,this.side=Bi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xr,this.blendDst=Yr,this.blendEquation=js,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Be(0,0,0),this.blendAlpha=0,this.depthFunc=vs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Wd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=rl,this.stencilZFail=rl,this.stencilZPass=rl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){it(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){it(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Be().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Mi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new we().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new we().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var $i=new H,hh=new H,Da=new H,Ua=new H,_s=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,$i)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=$i.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):($i.copy(this.origin).addScaledVector(this.direction,t),$i.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){hh.copy(e).add(t).multiplyScalar(.5),Da.copy(t).sub(e).normalize(),Ua.copy(this.origin).sub(hh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Da),a=Ua.dot(this.direction),l=-Ua.dot(Da),c=Ua.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*l-a,f=o*a-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(hh).addScaledVector(Da,f),d}intersectSphere(e,t){if(e.radius<0)return null;$i.subVectors(e.center,this.origin);let n=$i.dot(this.direction),s=$i.dot($i)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,$i)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=e.x-o.x,f=e.y-o.y,d=e.z-o.z,g=t.x-o.x,x=t.y-o.y,p=t.z-o.z,m=n.x-o.x,_=n.y-o.y,S=n.z-o.z,M=Math.abs(l),T=Math.abs(c),y=Math.abs(h),v,b,U,I,k,V,O,q,ie,oe,X,J;if(M>=T&&M>=y?(U=l,V=u,ie=g,J=m,l>=0?(v=c,b=h,I=f,k=d,O=x,q=p,oe=_,X=S):(v=h,b=c,I=d,k=f,O=p,q=x,oe=S,X=_)):T>=y?(U=c,V=f,ie=x,J=_,c>=0?(v=h,b=l,I=d,k=u,O=p,q=g,oe=S,X=m):(v=l,b=h,I=u,k=d,O=g,q=p,oe=m,X=S)):(U=h,V=d,ie=p,J=S,h>=0?(v=l,b=c,I=u,k=f,O=g,q=x,oe=m,X=_):(v=c,b=l,I=f,k=u,O=x,q=g,oe=_,X=m)),U===0)return null;let Z=v/U,ce=b/U,be=1/U,me=I-Z*V,ke=k-ce*V,fe=O-Z*ie,_e=q-ce*ie,He=oe-Z*J,W=X-ce*J,j=He*_e-W*fe,N=me*W-ke*He,Y=fe*ke-_e*me;if(s){if(j<0||N<0||Y<0)return null}else if((j<0||N<0||Y<0)&&(j>0||N>0||Y>0))return null;let B=j+N+Y;if(B===0)return null;let $=be*(j*V+N*ie+Y*J);return(B>0?$<0:$>0)?null:this.at($/B,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Vt=class extends Vn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.combine=kh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Of=new Ke,zs=new _s,Fa=new Gn,Bf=new H,Oa=new H,Ba=new H,za=new H,zf=new H,kf=new H,Hf=new H,ka=new we,Ha=new we,Ga=new we,uh=new Tt,Va=new Tt,Gf=new H,Wa=new H,st=class extends Kt{constructor(e=new Mt,t=new Vt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){Va.setScalar(0);for(let c=0,h=o.length;c<h;c++){let u=l[c];u!==0&&(uh.fromBufferAttribute(o[c],t),a?Va.addScaledVector(uh,u):Va.addScaledVector(uh.sub(n),u))}n.add(Va)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Fa.copy(n.boundingSphere),Fa.applyMatrix4(r),zs.copy(e.ray).recast(e.near),!(Fa.containsPoint(zs.origin)===!1&&(zs.intersectSphere(Fa,Bf)===null||zs.origin.distanceToSquared(Bf)>(e.far-e.near)**2))&&(Of.copy(r).invert(),zs.copy(e.ray).applyMatrix4(Of),!(n.boundingBox!==null&&zs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,zs)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let p=f[g],m=o[p.materialIndex],_=Math.max(p.start,d.start),S=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let M=_,T=S;M<T;M+=3){let y=a.getX(M),v=a.getX(M+1),b=a.getX(M+2);s=qa(this,m,e,n,c,h,u,y,v,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let p=g,m=x;p<m;p+=3){let _=a.getX(p),S=a.getX(p+1),M=a.getX(p+2);s=qa(this,o,e,n,c,h,u,_,S,M),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let p=f[g],m=o[p.materialIndex],_=Math.max(p.start,d.start),S=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let M=_,T=S;M<T;M+=3){let y=M,v=M+1,b=M+2;s=qa(this,m,e,n,c,h,u,y,v,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let p=g,m=x;p<m;p+=3){let _=p,S=p+1,M=p+2;s=qa(this,o,e,n,c,h,u,_,S,M),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function c0(i,e,t,n,s,r,o,a){let l;if(e.side===bn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Bi,a),l===null)return null;Wa.copy(a),Wa.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Wa);return c<t.near||c>t.far?null:{distance:c,point:Wa.clone(),object:i}}function qa(i,e,t,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,Oa),i.getVertexAttribute("position",l,Ba),i.getVertexAttribute("position",c,za);let h=c0(i,e,t,n,Oa,Ba,za,Gf);if(h){let u=new H;Ro.getBarycoord(Gf,Oa,Ba,za,u),s&&(i.getVertexAttribute("uv",a,ka),i.getVertexAttribute("uv",l,Ha),i.getVertexAttribute("uv",c,Ga),h.uv=new we().addScaledVector(ka,u.x).addScaledVector(Ha,u.y).addScaledVector(Ga,u.z)),r&&(i.getVertexAttribute("uv1",a,ka),i.getVertexAttribute("uv1",l,Ha),i.getVertexAttribute("uv1",c,Ga),h.uv1=new we().addScaledVector(ka,u.x).addScaledVector(Ha,u.y).addScaledVector(Ga,u.z)),o&&(i.getVertexAttribute("normal",a,zf),i.getVertexAttribute("normal",l,kf),i.getVertexAttribute("normal",c,Hf),h.normal=new H().addScaledVector(zf,u.x).addScaledVector(kf,u.y).addScaledVector(Hf,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new H,materialIndex:0};Ro.getNormal(Oa,Ba,za,f.normal),h.face=f,h.barycoord=u}return h}var po=new Tt,Vf=new Tt,Wf=new Tt,qf=new Tt,mo=new Tt,Xa=new H,fh=new Gn,Xf=new Ke,dh=new _s,Co=class extends st{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=yh,this.bindMatrix=new Ke,this.bindMatrixInverse=new Ke,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new $n),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Xa),this.boundingBox.expandByPoint(Xa)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Gn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Xa),this.boundingSphere.expandByPoint(Xa)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fh.copy(this.boundingSphere),fh.applyMatrix4(s),e.ray.intersectsSphere(fh)!==!1&&(Xf.copy(s).invert(),dh.copy(e.ray).applyMatrix4(Xf),!(this.boundingBox!==null&&dh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,dh)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(mo.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,mo),n.x=mo.x,n.y=mo.y,n.z=mo.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Tt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===yh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===kd?this.bindMatrixInverse.copy(this.bindMatrix).invert():it("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Vf.fromBufferAttribute(s.attributes.skinIndex,e),Wf.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(po.copy(t),t.set(0,0,0,0)):(po.set(t.x,t.y,t.z,1),t.set(0,0,0)),po.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=Wf.getComponent(r);if(o!==0){let a=Vf.getComponent(r);qf.copy(po).applyMatrix4(n.boneInverses[a]).applyMatrix4(n.bones[a].matrixWorld),t.addScaledVector(qf,o)}}return t.isVector4&&(t.w=po.w),t.applyMatrix4(this.bindMatrixInverse)}},Lr=class extends Kt{constructor(){super(),this.isBone=!0,this.type="Bone"}},ys=class extends hn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=Gt,h=Gt,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Yf=new Ke,h0=new Ke,Po=class i{constructor(e=[],t=[]){this.uuid=Ti(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){it("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Ke)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ke;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:h0;Yf.multiplyMatrices(a,t[r]),Yf.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ys(t,e,e,fi,Pn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(it("Skeleton: No bone found with UUID:",r),o=new Lr),this.bones.push(o),this.boneInverses.push(new Ke().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},Ft=class extends xt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},gr=new Ke,Zf=new Ke,Ya=[],Kf=new $n,u0=new Ke,go=new st,xo=new Gn,Wn=class extends st{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ft(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,u0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new $n),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,gr),Kf.copy(e.boundingBox).applyMatrix4(gr),this.boundingBox.union(Kf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Gn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,gr),xo.copy(e.boundingSphere).applyMatrix4(gr),this.boundingSphere.union(xo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(go.geometry=this.geometry,go.material=this.material,go.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xo.copy(this.boundingSphere),xo.applyMatrix4(n),e.ray.intersectsSphere(xo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,gr),Zf.multiplyMatrices(n,gr),go.matrixWorld=Zf,go.raycast(e,Ya);for(let o=0,a=Ya.length;o<a;o++){let l=Ya[o];l.instanceId=r,l.object=this,t.push(l)}Ya.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ft(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ys(new Float32Array(s*this.count),s,this.count,zl,Pn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ks=new Gn,f0=new we(.5,.5),Za=new H,Ms=class{constructor(e=new Mi,t=new Mi,n=new Mi,s=new Mi,r=new Mi,o=new Mi){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ri,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],g=r[8],x=r[9],p=r[10],m=r[11],_=r[12],S=r[13],M=r[14],T=r[15];if(s[0].setComponents(c-o,d-h,m-g,T-_).normalize(),s[1].setComponents(c+o,d+h,m+g,T+_).normalize(),s[2].setComponents(c+a,d+u,m+x,T+S).normalize(),s[3].setComponents(c-a,d-u,m-x,T-S).normalize(),n)s[4].setComponents(l,f,p,M).normalize(),s[5].setComponents(c-l,d-f,m-p,T-M).normalize();else if(s[4].setComponents(c-l,d-f,m-p,T-M).normalize(),t===ri)s[5].setComponents(c+l,d+f,m+p,T+M).normalize();else if(t===br)s[5].setComponents(l,f,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ks.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ks.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ks)}intersectsSprite(e){ks.center.set(0,0,0);let t=f0.distanceTo(e.center);return ks.radius=.7071067811865476+t,ks.applyMatrix4(e.matrixWorld),this.intersectsSphere(ks)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Za.x=s.normal.x>0?e.max.x:e.min.x,Za.y=s.normal.y>0?e.max.y:e.min.y,Za.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Za)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Jf=new Ke,gl=class i{constructor(){this.coordinateSystem=ri,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Jf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ms),n[s].setFromProjectionMatrix(Jf,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ms),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Nr=class extends Vn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Be(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},xl=new H,vl=new H,$f=new Ke,vo=new _s,Ka=new Gn,ph=new H,jf=new H,Ws=class extends Kt{constructor(e=new Mt,t=new Nr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)xl.fromBufferAttribute(t,s-1),vl.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=xl.distanceTo(vl);e.setAttribute("lineDistance",new gt(n,1))}else it("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ka.copy(n.boundingSphere),Ka.applyMatrix4(s),Ka.radius+=r,e.ray.intersectsSphere(Ka)===!1)return;$f.copy(s).invert(),vo.copy(e.ray).applyMatrix4($f);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=d,p=g-1;x<p;x+=c){let m=h.getX(x),_=h.getX(x+1),S=Ja(this,e,vo,l,m,_,x);S&&t.push(S)}if(this.isLineLoop){let x=h.getX(g-1),p=h.getX(d),m=Ja(this,e,vo,l,x,p,g-1);m&&t.push(m)}}else{let d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let x=d,p=g-1;x<p;x+=c){let m=Ja(this,e,vo,l,x,x+1,x);m&&t.push(m)}if(this.isLineLoop){let x=Ja(this,e,vo,l,g-1,d,g-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ja(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(xl.fromBufferAttribute(a,s),vl.fromBufferAttribute(a,r),t.distanceSqToSegment(xl,vl,ph,jf)>n)return;ph.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ph);if(!(c<e.near||c>e.far))return{distance:c,point:jf.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Qf=new H,ed=new H,Io=class extends Ws{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Qf.fromBufferAttribute(t,s),ed.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Qf.distanceTo(ed);e.setAttribute("lineDistance",new gt(n,1))}else it("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Lo=class extends Ws{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Dr=class extends Vn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Be(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},td=new Ke,Th=new _s,$a=new Gn,ja=new H,No=class extends Kt{constructor(e=new Mt,t=new Dr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),$a.copy(n.boundingSphere),$a.applyMatrix4(s),$a.radius+=r,e.ray.intersectsSphere($a)===!1)return;td.copy(s).invert(),Th.copy(e.ray).applyMatrix4(td);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let g=f,x=d;g<x;g++){let p=c.getX(g);ja.fromBufferAttribute(u,p),nd(ja,p,l,s,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=f,x=d;g<x;g++)ja.fromBufferAttribute(u,g),nd(ja,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function nd(i,e,t,n,s,r,o){let a=Th.distanceSqToPoint(i);if(a<t){let l=new H;Th.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Do=class extends hn{constructor(e=[],t=ls,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},qs=class extends hn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var bi=class extends hn{constructor(e,t,n=ei,s,r,o,a=Gt,l=Gt,c,h=li,u=1){if(h!==li&&h!==zi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Tr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Uo=class extends bi{constructor(e,t=ei,n=ls,s,r,o=Gt,a=Gt,l,c=li){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Fo=class extends hn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},xn=class i extends Mt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new gt(c,3)),this.setAttribute("normal",new gt(h,3)),this.setAttribute("uv",new gt(u,2));function g(x,p,m,_,S,M,T,y,v,b,U){let I=M/v,k=T/b,V=M/2,O=T/2,q=y/2,ie=v+1,oe=b+1,X=0,J=0,Z=new H;for(let ce=0;ce<oe;ce++){let be=ce*k-O;for(let me=0;me<ie;me++){let ke=me*I-V;Z[x]=ke*_,Z[p]=be*S,Z[m]=q,c.push(Z.x,Z.y,Z.z),Z[x]=0,Z[p]=0,Z[m]=y>0?1:-1,h.push(Z.x,Z.y,Z.z),u.push(me/v),u.push(1-ce/b),X+=1}}for(let ce=0;ce<b;ce++)for(let be=0;be<v;be++){let me=f+be+ie*ce,ke=f+be+ie*(ce+1),fe=f+(be+1)+ie*(ce+1),_e=f+(be+1)+ie*ce;l.push(me,ke,_e),l.push(ke,fe,_e),J+=6}a.addGroup(d,J,U),d+=J,f+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ni=class i extends Mt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new H,h=new we;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=n+u/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new gt(o,3)),this.setAttribute("normal",new gt(a,3)),this.setAttribute("uv",new gt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},yn=class i extends Mt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,x=[],p=n/2,m=0;_(),o===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new gt(u,3)),this.setAttribute("normal",new gt(f,3)),this.setAttribute("uv",new gt(d,2));function _(){let M=new H,T=new H,y=0,v=(t-e)/n;for(let b=0;b<=r;b++){let U=[],I=b/r,k=I*(t-e)+e;for(let V=0;V<=s;V++){let O=V/s,q=O*l+a,ie=Math.sin(q),oe=Math.cos(q);T.x=k*ie,T.y=-I*n+p,T.z=k*oe,u.push(T.x,T.y,T.z),M.set(ie,v,oe).normalize(),f.push(M.x,M.y,M.z),d.push(O,1-I),U.push(g++)}x.push(U)}for(let b=0;b<s;b++)for(let U=0;U<r;U++){let I=x[U][b],k=x[U+1][b],V=x[U+1][b+1],O=x[U][b+1];(e>0||U!==0)&&(h.push(I,k,O),y+=3),(t>0||U!==r-1)&&(h.push(k,V,O),y+=3)}c.addGroup(m,y,0),m+=y}function S(M){let T=g,y=new we,v=new H,b=0,U=M===!0?e:t,I=M===!0?1:-1;for(let V=1;V<=s;V++)u.push(0,p*I,0),f.push(0,I,0),d.push(.5,.5),g++;let k=g;for(let V=0;V<=s;V++){let q=V/s*l+a,ie=Math.cos(q),oe=Math.sin(q);v.x=U*oe,v.y=p*I,v.z=U*ie,u.push(v.x,v.y,v.z),f.push(0,I,0),y.x=ie*.5+.5,y.y=oe*.5*I+.5,d.push(y.x,y.y),g++}for(let V=0;V<s;V++){let O=T+V,q=k+V;M===!0?h.push(q,q+1,O):h.push(q+1,q,O),b+=3}c.addGroup(m,b,M===!0?1:2),m+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Oo=class i extends yn{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},_l=class i extends Mt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new gt(r,3)),this.setAttribute("normal",new gt(r.slice(),3)),this.setAttribute("uv",new gt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let S=new H,M=new H,T=new H;for(let y=0;y<t.length;y+=3)d(t[y+0],S),d(t[y+1],M),d(t[y+2],T),l(S,M,T,_)}function l(_,S,M,T){let y=T+1,v=[];for(let b=0;b<=y;b++){v[b]=[];let U=_.clone().lerp(M,b/y),I=S.clone().lerp(M,b/y),k=y-b;for(let V=0;V<=k;V++)V===0&&b===y?v[b][V]=U:v[b][V]=U.clone().lerp(I,V/k)}for(let b=0;b<y;b++)for(let U=0;U<2*(y-b)-1;U++){let I=Math.floor(U/2);U%2===0?(f(v[b][I+1]),f(v[b+1][I]),f(v[b][I])):(f(v[b][I+1]),f(v[b+1][I+1]),f(v[b+1][I]))}}function c(_){let S=new H;for(let M=0;M<r.length;M+=3)S.x=r[M+0],S.y=r[M+1],S.z=r[M+2],S.normalize().multiplyScalar(_),r[M+0]=S.x,r[M+1]=S.y,r[M+2]=S.z}function h(){let _=new H;for(let S=0;S<r.length;S+=3){_.x=r[S+0],_.y=r[S+1],_.z=r[S+2];let M=p(_)/2/Math.PI+.5,T=m(_)/Math.PI+.5;o.push(M,1-T)}g(),u()}function u(){for(let _=0;_<o.length;_+=6){let S=o[_+0],M=o[_+2],T=o[_+4],y=Math.max(S,M,T),v=Math.min(S,M,T);y>.9&&v<.1&&(S<.2&&(o[_+0]+=1),M<.2&&(o[_+2]+=1),T<.2&&(o[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function d(_,S){let M=_*3;S.x=e[M+0],S.y=e[M+1],S.z=e[M+2]}function g(){let _=new H,S=new H,M=new H,T=new H,y=new we,v=new we,b=new we;for(let U=0,I=0;U<r.length;U+=9,I+=6){_.set(r[U+0],r[U+1],r[U+2]),S.set(r[U+3],r[U+4],r[U+5]),M.set(r[U+6],r[U+7],r[U+8]),y.set(o[I+0],o[I+1]),v.set(o[I+2],o[I+3]),b.set(o[I+4],o[I+5]),T.copy(_).add(S).add(M).divideScalar(3);let k=p(T);x(y,I+0,_,k),x(v,I+2,S,k),x(b,I+4,M,k)}}function x(_,S,M,T){T<0&&_.x===1&&(o[S]=_.x-1),M.x===0&&M.z===0&&(o[S]=T/2/Math.PI+.5)}function p(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var jn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){it("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new we:new H);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new H,s=[],r=[],o=[],a=new H,l=new Ke;for(let d=0;d<=e;d++){let g=d/e;s[d]=this.getTangentAt(g,new H)}r[0]=new H,o[0]=new H;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(mt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(mt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Ur=class extends jn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new we){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},yl=class extends Ur{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function hu(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var id=new H,sd=new H,mh=new hu,gh=new hu,xh=new hu,Di=class extends jn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new H){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(sd.subVectors(s[0],s[1]).add(s[0]),c=sd);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(id.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=id),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),g<1e-4&&(g=x),p<1e-4&&(p=x),mh.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,x,p),gh.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,x,p),xh.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,x,p)}else this.curveType==="catmullrom"&&(mh.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),gh.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),xh.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(mh.calc(l),gh.calc(l),xh.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new H().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function rd(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function d0(i,e){let t=1-i;return t*t*e}function p0(i,e){return 2*(1-i)*i*e}function m0(i,e){return i*i*e}function So(i,e,t,n){return d0(i,e)+p0(i,t)+m0(i,n)}function g0(i,e){let t=1-i;return t*t*t*e}function x0(i,e){let t=1-i;return 3*t*t*i*e}function v0(i,e){return 3*(1-i)*i*i*e}function _0(i,e){return i*i*i*e}function wo(i,e,t,n,s){return g0(i,e)+x0(i,t)+v0(i,n)+_0(i,s)}var Bo=class extends jn{constructor(e=new we,t=new we,n=new we,s=new we){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new we){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(wo(e,s.x,r.x,o.x,a.x),wo(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ml=class extends jn{constructor(e=new H,t=new H,n=new H,s=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new H){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(wo(e,s.x,r.x,o.x,a.x),wo(e,s.y,r.y,o.y,a.y),wo(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},zo=class extends jn{constructor(e=new we,t=new we){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new we){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new we){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Fr=class extends jn{constructor(e=new H,t=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new H){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ko=class extends jn{constructor(e=new we,t=new we,n=new we){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new we){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(So(e,s.x,r.x,o.x),So(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ho=class extends jn{constructor(e=new H,t=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new H){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(So(e,s.x,r.x,o.x),So(e,s.y,r.y,o.y),So(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Go=class extends jn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new we){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(rd(a,l.x,c.x,h.x,u.x),rd(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new we().fromArray(s))}return this}},bl=Object.freeze({__proto__:null,ArcCurve:yl,CatmullRomCurve3:Di,CubicBezierCurve:Bo,CubicBezierCurve3:Ml,EllipseCurve:Ur,LineCurve:zo,LineCurve3:Fr,QuadraticBezierCurve:ko,QuadraticBezierCurve3:Ho,SplineCurve:Go}),Sl=class extends jn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new bl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new bl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},bs=class extends Sl{constructor(e){super(),this.type="Path",this.currentPoint=new we,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new zo(this.currentPoint.clone(),new we(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new ko(this.currentPoint.clone(),new we(e,t),new we(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Bo(this.currentPoint.clone(),new we(e,t),new we(n,s),new we(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Go(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new Ur(e,t,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},qn=class extends bs{constructor(e){super(e),this.uuid=Ti(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new bs().fromJSON(s))}return this}};function y0(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=tp(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=T0(i,e,r,t)),i.length>80*t){a=i[0],l=i[1];let h=a,u=l;for(let f=t;f<s;f+=t){let d=i[f],g=i[f+1];d<a&&(a=d),g<l&&(l=g),d>h&&(h=d),g>u&&(u=g)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return Vo(r,o,t,a,l,c,0),o}function tp(i,e,t,n,s){let r;if(s===F0(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=od(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=od(o/n|0,i[o],i[o+1],r);return r&&Or(r,r.next)&&(qo(r),r=r.next),r}function Xs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Or(t,t.next)||Zt(t.prev,t,t.next)===0)){if(qo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Vo(i,e,t,n,s,r,o){if(!i)return;!o&&r&&P0(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?b0(i,n,s,r):M0(i)){e.push(l.i,i.i,c.i),qo(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=S0(Xs(i),e),Vo(i,e,t,n,s,r,2)):o===2&&w0(i,e,t,n,s,r):Vo(Xs(i),e,t,n,s,r,1);break}}}function M0(i){let e=i.prev,t=i,n=i.next;if(Zt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),f=Math.max(s,r,o),d=Math.max(a,l,c),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&_o(s,a,r,l,o,c,g.x,g.y)&&Zt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function b0(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Zt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,l,c),g=Math.min(h,u,f),x=Math.max(a,l,c),p=Math.max(h,u,f),m=Eh(d,g,e,t,n),_=Eh(x,p,e,t,n),S=i.prevZ,M=i.nextZ;for(;S&&S.z>=m&&M&&M.z<=_;){if(S.x>=d&&S.x<=x&&S.y>=g&&S.y<=p&&S!==s&&S!==o&&_o(a,h,l,u,c,f,S.x,S.y)&&Zt(S.prev,S,S.next)>=0||(S=S.prevZ,M.x>=d&&M.x<=x&&M.y>=g&&M.y<=p&&M!==s&&M!==o&&_o(a,h,l,u,c,f,M.x,M.y)&&Zt(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;S&&S.z>=m;){if(S.x>=d&&S.x<=x&&S.y>=g&&S.y<=p&&S!==s&&S!==o&&_o(a,h,l,u,c,f,S.x,S.y)&&Zt(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;M&&M.z<=_;){if(M.x>=d&&M.x<=x&&M.y>=g&&M.y<=p&&M!==s&&M!==o&&_o(a,h,l,u,c,f,M.x,M.y)&&Zt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function S0(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Or(n,s)&&ip(n,t,t.next,s)&&Wo(n,s)&&Wo(s,n)&&(e.push(n.i,t.i,s.i),qo(t),qo(t.next),t=i=s),t=t.next}while(t!==i);return Xs(t)}function w0(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&N0(o,a)){let l=sp(o,a);o=Xs(o,o.next),l=Xs(l,l.next),Vo(o,e,t,n,s,r,0),Vo(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function T0(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=tp(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(L0(c))}s.sort(E0);for(let r=0;r<s.length;r++)t=A0(s[r],t);return t}function E0(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function A0(i,e){let t=R0(i,e);if(!t)return e;let n=sp(t,i);return Xs(n,n.next),Xs(t,t.next)}function R0(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(Or(i,t))return t;do{if(Or(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&np(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);Wo(t,i)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&C0(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function C0(i,e){return Zt(i.prev,i,e.prev)<0&&Zt(e.next,i,i.next)<0}function P0(i,e,t,n){let s=i;do s.z===0&&(s.z=Eh(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,I0(s)}function I0(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Eh(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function L0(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function np(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function _o(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&np(i,e,t,n,s,r,o,a)}function N0(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!D0(i,e)&&(Wo(i,e)&&Wo(e,i)&&U0(i,e)&&(Zt(i.prev,i,e.prev)||Zt(i,e.prev,e))||Or(i,e)&&Zt(i.prev,i,i.next)>0&&Zt(e.prev,e,e.next)>0)}function Zt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Or(i,e){return i.x===e.x&&i.y===e.y}function ip(i,e,t,n){let s=el(Zt(i,e,t)),r=el(Zt(i,e,n)),o=el(Zt(t,n,i)),a=el(Zt(t,n,e));return!!(s!==r&&o!==a||s===0&&Qa(i,t,e)||r===0&&Qa(i,n,e)||o===0&&Qa(t,i,n)||a===0&&Qa(t,e,n))}function Qa(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function el(i){return i>0?1:i<0?-1:0}function D0(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&ip(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Wo(i,e){return Zt(i.prev,i,i.next)<0?Zt(i,e,i.next)>=0&&Zt(i,i.prev,e)>=0:Zt(i,e,i.prev)<0||Zt(i,i.next,e)<0}function U0(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function sp(i,e){let t=Ah(i.i,i.x,i.y),n=Ah(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function od(i,e,t,n){let s=Ah(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function qo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ah(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function F0(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Rh=class{static triangulate(e,t,n=2){return y0(e,t,n)}},Pi=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];ad(e),ld(n,e);let o=e.length;t.forEach(ad);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,ld(n,t[l]);let a=Rh.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function ad(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function ld(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Qn=class i extends Mt{constructor(e=new qn([new we(.5,.5),new we(-.5,.5),new we(-.5,-.5),new we(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new gt(s,3)),this.setAttribute("uv",new gt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:O0,S,M=!1,T,y,v,b;if(m){S=m.getSpacedPoints(h),M=!0,f=!1;let P=m.isCatmullRomCurve3?m.closed:!1;T=m.computeFrenetFrames(h,P),y=new H,v=new H,b=new H}f||(p=0,d=0,g=0,x=0);let U=a.extractPoints(c),I=U.shape,k=U.holes;!Pi.isClockWise(I)&&(I=I.reverse());for(let P=0,z=k.length;P<z;P++){let F=k[P];Pi.isClockWise(F)&&(k[P]=F.reverse())}function O(P){let F=10000000000000001e-36,A=P[0];for(let D=1;D<=P.length;D++){let G=D%P.length,re=P[G],Ae=re.x-A.x,Ue=re.y-A.y,ze=Ae*Ae+Ue*Ue,L=Math.max(Math.abs(re.x),Math.abs(re.y),Math.abs(A.x),Math.abs(A.y)),ge=F*L*L;if(ze<=ge){P.splice(G,1),D--;continue}A=re}}O(I),k.forEach(O);let q=k.length,ie=I;for(let P=0;P<q;P++){let z=k[P];I=I.concat(z)}function oe(P,z,F){return z||at("ExtrudeGeometry: vec does not exist"),P.clone().addScaledVector(z,F)}let X=I.length;function J(P,z,F){let A,D,G,re=P.x-z.x,Ae=P.y-z.y,Ue=F.x-P.x,ze=F.y-P.y,L=re*re+Ae*Ae,ge=re*ze-Ae*Ue;if(Math.abs(ge)>Number.EPSILON){let Se=Math.sqrt(L),ve=Math.sqrt(Ue*Ue+ze*ze),de=z.x-Ae/Se,Ee=z.y+re/Se,Le=F.x-ze/ve,Fe=F.y+Ue/ve,R=((Le-de)*ze-(Fe-Ee)*Ue)/(re*ze-Ae*Ue);A=de+re*R-P.x,D=Ee+Ae*R-P.y;let w=A*A+D*D;if(w<=2)return new we(A,D);G=Math.sqrt(w/2)}else{let Se=!1;re>Number.EPSILON?Ue>Number.EPSILON&&(Se=!0):re<-Number.EPSILON?Ue<-Number.EPSILON&&(Se=!0):Math.sign(Ae)===Math.sign(ze)&&(Se=!0),Se?(A=-Ae,D=re,G=Math.sqrt(L)):(A=re,D=Ae,G=Math.sqrt(L/2))}return new we(A/G,D/G)}let Z=[];for(let P=0,z=ie.length,F=z-1,A=P+1;P<z;P++,F++,A++)F===z&&(F=0),A===z&&(A=0),Z[P]=J(ie[P],ie[F],ie[A]);let ce=[],be,me=Z.concat();for(let P=0,z=q;P<z;P++){let F=k[P];be=[];for(let A=0,D=F.length,G=D-1,re=A+1;A<D;A++,G++,re++)G===D&&(G=0),re===D&&(re=0),be[A]=J(F[A],F[G],F[re]);ce.push(be),me=me.concat(be)}let ke;if(p===0)ke=Pi.triangulateShape(ie,k);else{let P=[],z=[];for(let F=0;F<p;F++){let A=F/p,D=d*Math.cos(A*Math.PI/2),G=g*Math.sin(A*Math.PI/2)+x;for(let re=0,Ae=ie.length;re<Ae;re++){let Ue=oe(ie[re],Z[re],G);N(Ue.x,Ue.y,-D),A===0&&P.push(Ue)}for(let re=0,Ae=q;re<Ae;re++){let Ue=k[re];be=ce[re];let ze=[];for(let L=0,ge=Ue.length;L<ge;L++){let Se=oe(Ue[L],be[L],G);N(Se.x,Se.y,-D),A===0&&ze.push(Se)}A===0&&z.push(ze)}}ke=Pi.triangulateShape(P,z)}let fe=ke.length,_e=g+x;for(let P=0;P<X;P++){let z=f?oe(I[P],me[P],_e):I[P];M?(v.copy(T.normals[0]).multiplyScalar(z.x),y.copy(T.binormals[0]).multiplyScalar(z.y),b.copy(S[0]).add(v).add(y),N(b.x,b.y,b.z)):N(z.x,z.y,0)}for(let P=1;P<=h;P++)for(let z=0;z<X;z++){let F=f?oe(I[z],me[z],_e):I[z];M?(v.copy(T.normals[P]).multiplyScalar(F.x),y.copy(T.binormals[P]).multiplyScalar(F.y),b.copy(S[P]).add(v).add(y),N(b.x,b.y,b.z)):N(F.x,F.y,u/h*P)}for(let P=p-1;P>=0;P--){let z=P/p,F=d*Math.cos(z*Math.PI/2),A=g*Math.sin(z*Math.PI/2)+x;for(let D=0,G=ie.length;D<G;D++){let re=oe(ie[D],Z[D],A);N(re.x,re.y,u+F)}for(let D=0,G=k.length;D<G;D++){let re=k[D];be=ce[D];for(let Ae=0,Ue=re.length;Ae<Ue;Ae++){let ze=oe(re[Ae],be[Ae],A);M?N(ze.x,ze.y+S[h-1].y,S[h-1].x+F):N(ze.x,ze.y,u+F)}}}He(),W();function He(){let P=s.length/3;if(f){let z=0,F=X*z;for(let A=0;A<fe;A++){let D=ke[A];Y(D[2]+F,D[1]+F,D[0]+F)}z=h+p*2,F=X*z;for(let A=0;A<fe;A++){let D=ke[A];Y(D[0]+F,D[1]+F,D[2]+F)}}else{for(let z=0;z<fe;z++){let F=ke[z];Y(F[2],F[1],F[0])}for(let z=0;z<fe;z++){let F=ke[z];Y(F[0]+X*h,F[1]+X*h,F[2]+X*h)}}n.addGroup(P,s.length/3-P,0)}function W(){let P=s.length/3,z=0;j(ie,z),z+=ie.length;for(let F=0,A=k.length;F<A;F++){let D=k[F];j(D,z),z+=D.length}n.addGroup(P,s.length/3-P,1)}function j(P,z){let F=P.length;for(;--F>=0;){let A=F,D=F-1;D<0&&(D=P.length-1);for(let G=0,re=h+p*2;G<re;G++){let Ae=X*G,Ue=X*(G+1),ze=z+A+Ae,L=z+D+Ae,ge=z+D+Ue,Se=z+A+Ue;B(ze,L,ge,Se)}}}function N(P,z,F){l.push(P),l.push(z),l.push(F)}function Y(P,z,F){$(P),$(z),$(F);let A=s.length/3,D=_.generateTopUV(n,s,A-3,A-2,A-1);Q(D[0]),Q(D[1]),Q(D[2])}function B(P,z,F,A){$(P),$(z),$(A),$(z),$(F),$(A);let D=s.length/3,G=_.generateSideWallUV(n,s,D-6,D-3,D-2,D-1);Q(G[0]),Q(G[1]),Q(G[3]),Q(G[1]),Q(G[2]),Q(G[3])}function $(P){s.push(l[P*3+0]),s.push(l[P*3+1]),s.push(l[P*3+2])}function Q(P){r.push(P.x),r.push(P.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return B0(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new bl[s.type]().fromJSON(s)),new i(n,e.options)}},O0={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new we(r,o),new we(a,l),new we(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[s*3],d=e[s*3+1],g=e[s*3+2],x=e[r*3],p=e[r*3+1],m=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new we(o,1-l),new we(c,1-u),new we(f,1-g),new we(x,1-m)]:[new we(a,1-l),new we(h,1-u),new we(d,1-g),new we(p,1-m)]}};function B0(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Br=class i extends _l{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},ts=class i extends Mt{constructor(e=[new we(0,-.5),new we(.5,0),new we(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=mt(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,u=new H,f=new we,d=new H,g=new H,x=new H,p=0,m=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:p=e[_+1].x-e[_].x,m=e[_+1].y-e[_].y,d.x=m*1,d.y=-p,d.z=m*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:p=e[_+1].x-e[_].x,m=e[_+1].y-e[_].y,d.x=m*1,d.y=-p,d.z=m*0,g.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(g)}for(let _=0;_<=t;_++){let S=n+_*h*s,M=Math.sin(S),T=Math.cos(S);for(let y=0;y<=e.length-1;y++){u.x=e[y].x*M,u.y=e[y].y,u.z=e[y].x*T,o.push(u.x,u.y,u.z),f.x=_/t,f.y=y/(e.length-1),a.push(f.x,f.y);let v=l[3*y+0]*M,b=l[3*y+1],U=l[3*y+0]*T;c.push(v,b,U)}}for(let _=0;_<t;_++)for(let S=0;S<e.length-1;S++){let M=S+_*e.length,T=M,y=M+e.length,v=M+e.length+1,b=M+1;r.push(T,y,b),r.push(v,b,y)}this.setIndex(r),this.setAttribute("position",new gt(o,3)),this.setAttribute("uv",new gt(a,2)),this.setAttribute("normal",new gt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Jt=class i extends Mt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=e/a,f=t/l,d=[],g=[],x=[],p=[];for(let m=0;m<h;m++){let _=m*f-o;for(let S=0;S<c;S++){let M=S*u-r;g.push(M,-_,0),x.push(0,0,1),p.push(S/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<a;_++){let S=_+c*m,M=_+c*(m+1),T=_+1+c*(m+1),y=_+1+c*m;d.push(S,M,y),d.push(M,T,y)}this.setIndex(d),this.setAttribute("position",new gt(g,3)),this.setAttribute("normal",new gt(x,3)),this.setAttribute("uv",new gt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Xo=class i extends Mt{constructor(e=new qn([new we(0,.5),new we(-.5,-.5),new we(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new gt(s,3)),this.setAttribute("normal",new gt(r,3)),this.setAttribute("uv",new gt(o,2));function c(h){let u=s.length/3,f=h.extractPoints(t),d=f.shape,g=f.holes;Pi.isClockWise(d)===!1&&(d=d.reverse());for(let p=0,m=g.length;p<m;p++){let _=g[p];Pi.isClockWise(_)===!0&&(g[p]=_.reverse())}let x=Pi.triangulateShape(d,g);for(let p=0,m=g.length;p<m;p++){let _=g[p];d=d.concat(_)}for(let p=0,m=d.length;p<m;p++){let _=d[p];s.push(_.x,_.y,0),r.push(0,0,1),o.push(_.x,_.y)}for(let p=0,m=x.length;p<m;p++){let _=x[p],S=_[0]+u,M=_[1]+u,T=_[2]+u;n.push(S,M,T),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return z0(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};function z0(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var Ss=class i extends Mt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new H,f=new H,d=[],g=[],x=[],p=[];for(let m=0;m<=n;m++){let _=[],S=m/n,M=o+S*a,T=e*Math.cos(M),y=Math.sqrt(e*e-T*T),v=0;m===0&&o===0?v=.5/t:m===n&&l===Math.PI&&(v=-.5/t);for(let b=0;b<=t;b++){let U=b/t,I=s+U*r;u.x=-y*Math.cos(I),u.y=T,u.z=y*Math.sin(I),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),p.push(U+v,1-S),_.push(c++)}h.push(_)}for(let m=0;m<n;m++)for(let _=0;_<t;_++){let S=h[m][_+1],M=h[m][_],T=h[m+1][_],y=h[m+1][_+1];(m!==0||o>0)&&d.push(S,M,y),(m!==n-1||l<Math.PI)&&d.push(M,T,y)}this.setIndex(d),this.setAttribute("position",new gt(g,3)),this.setAttribute("normal",new gt(x,3)),this.setAttribute("uv",new gt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ws=class i extends Mt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],f=new H,d=new H,g=new H;for(let x=0;x<=n;x++){let p=o+x/n*a;for(let m=0;m<=s;m++){let _=m/s*r;d.x=(e+t*Math.cos(p))*Math.cos(_),d.y=(e+t*Math.cos(p))*Math.sin(_),d.z=t*Math.sin(p),c.push(d.x,d.y,d.z),f.x=e*Math.cos(_),f.y=e*Math.sin(_),g.subVectors(d,f).normalize(),h.push(g.x,g.y,g.z),u.push(m/s),u.push(x/n)}}for(let x=1;x<=n;x++)for(let p=1;p<=s;p++){let m=(s+1)*x+p-1,_=(s+1)*(x-1)+p-1,S=(s+1)*(x-1)+p,M=(s+1)*x+p;l.push(m,_,M),l.push(_,S,M)}this.setIndex(l),this.setAttribute("position",new gt(c,3)),this.setAttribute("normal",new gt(h,3)),this.setAttribute("uv",new gt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Si=class i extends Mt{constructor(e=new Ho(new H(-1,-1,0),new H(-1,1,0),new H(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new H,l=new H,c=new we,h=new H,u=[],f=[],d=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new gt(u,3)),this.setAttribute("normal",new gt(f,3)),this.setAttribute("uv",new gt(d,2));function x(){for(let S=0;S<t;S++)p(S);p(r===!1?t:0),_(),m()}function p(S){h=e.getPointAt(S/t,h);let M=o.normals[S],T=o.binormals[S];for(let y=0;y<=s;y++){let v=y/s*Math.PI*2,b=Math.sin(v),U=-Math.cos(v);l.x=U*M.x+b*T.x,l.y=U*M.y+b*T.y,l.z=U*M.z+b*T.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function m(){for(let S=1;S<=t;S++)for(let M=1;M<=s;M++){let T=(s+1)*(S-1)+(M-1),y=(s+1)*S+(M-1),v=(s+1)*S+M,b=(s+1)*(S-1)+M;g.push(T,y,b),g.push(y,v,b)}}function _(){for(let S=0;S<=t;S++)for(let M=0;M<=s;M++)c.x=S/t,c.y=M/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new bl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function er(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(cd(s))s.isRenderTargetTexture?(it("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(cd(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function In(i){let e={};for(let t=0;t<i.length;t++){let n=er(i[t]);for(let s in n)e[s]=n[s]}return e}function cd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function k0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function uu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:vt.workingColorSpace}var rp={clone:er,merge:In},H0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,G0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,kt=class extends Vn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=H0,this.fragmentShader=G0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=er(e.uniforms),this.uniformsGroups=k0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Be().setHex(s.value);break;case"v2":this.uniforms[n].value=new we().fromArray(s.value);break;case"v3":this.uniforms[n].value=new H().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Tt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ft().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ke().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},wl=class extends kt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Xt=class extends Vn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Be(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_c,this.normalScale=new we(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Mn=class extends Xt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new we(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Be(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Be(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Be(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return mt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return oi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){oi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Tl=class extends Vn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Gd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},El=class extends Vn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function xs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function yo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function V0(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function hd(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=i[a+l]}return s}function W0(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var Ui=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Al=class extends Ui{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:bh,endingEnd:bh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Sh:r=e,a=2*t-n;break;case wh:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Sh:o=e,l=2*n-t;break;case wh:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(s-t),x=g*g,p=x*g,m=-f*p+2*f*x-f*g,_=(1+f)*p+(-1.5-2*f)*x+(-.5+f)*g+1,S=(-1-d)*p+(1.5+d)*x+.5*g,M=d*p-d*x;for(let T=0;T!==a;++T)r[T]=m*o[h+T]+_*o[c+T]+S*o[l+T]+M*o[u+T];return r}},Rl=class extends Ui{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},Cl=class extends Ui{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Pl=class extends Ui{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(n-t)/(s-t),x=1-g;for(let p=0;p!==a;++p)r[p]=o[c+p]*x+o[l+p]*g;return r}let f=a*2,d=e-1;for(let g=0;g!==a;++g){let x=o[c+g],p=o[l+g],m=d*f+g*2,_=u[m],S=u[m+1],M=e*f+g*2,T=h[M],y=h[M+1],v=X0(n,t,_,T,s);r[g]=op(v,x,S,y,p)}return r}};function op(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function q0(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function X0(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=op(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=q0(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Xn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=xs(t,this.TimeBufferType),this.values=xs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:xs(e.times,Array),values:xs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),yo(e.settings)&&(n.settings={inTangents:xs(e.settings.inTangents,Array),outTangents:xs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Cl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Rl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Al(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Pl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Hs:t=this.InterpolantFactoryMethodDiscrete;break;case Gs:t=this.InterpolantFactoryMethodLinear;break;case sl:t=this.InterpolantFactoryMethodSmooth;break;case Mh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return it("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Hs;case this.InterpolantFactoryMethodLinear:return Gs;case this.InterpolantFactoryMethodSmooth:return sl;case this.InterpolantFactoryMethodBezier:return Mh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;yo(this.settings)&&(ud(this.settings.inTangents,e),ud(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;yo(this.settings)&&(fd(this.settings.inTangents,e),fd(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(at("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(at("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){at("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){at("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Pm(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){at("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===sl,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let x=t[u+g];if(x!==t[f+g]||x!==t[d+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,yo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function ud(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function fd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Xn.prototype.ValueTypeName="";Xn.prototype.TimeBufferType=Float32Array;Xn.prototype.ValueBufferType=Float32Array;Xn.prototype.DefaultInterpolation=Gs;var ns=class extends Xn{constructor(e,t,n){super(e,t,n)}};ns.prototype.ValueTypeName="bool";ns.prototype.ValueBufferType=Array;ns.prototype.DefaultInterpolation=Hs;ns.prototype.InterpolantFactoryMethodLinear=void 0;ns.prototype.InterpolantFactoryMethodSmooth=void 0;var Yo=class extends Xn{constructor(e,t,n,s){super(e,t,n,s)}};Yo.prototype.ValueTypeName="color";var is=class extends Xn{constructor(e,t,n,s){super(e,t,n,s)}};is.prototype.ValueTypeName="number";var Il=class extends Ui{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)rn.slerpFlat(r,0,o,c-a,o,c,l);return r}},ss=class extends Xn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Il(this.times,this.values,this.getValueSize(),e)}};ss.prototype.ValueTypeName="quaternion";ss.prototype.InterpolantFactoryMethodSmooth=void 0;var rs=class extends Xn{constructor(e,t,n){super(e,t,n)}};rs.prototype.ValueTypeName="string";rs.prototype.ValueBufferType=Array;rs.prototype.DefaultInterpolation=Hs;rs.prototype.InterpolantFactoryMethodLinear=void 0;rs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ts=class extends Xn{constructor(e,t,n,s){super(e,t,n,s)}};Ts.prototype.ValueTypeName="vector";var Zo=class{constructor(e="",t=-1,n=[],s=Hd){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Ti(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Z0(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(Xn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let h=V0(l);l=hd(l,1,h),c=hd(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new is(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],h=c.name.match(r);if(h&&h.length>1){let u=h[1],f=s[u];f||(s[u]=f=[]),f.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Y0(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return is;case"vector":case"vector2":case"vector3":case"vector4":return Ts;case"color":return Yo;case"quaternion":return ss;case"bool":case"boolean":return ns;case"string":return rs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Z0(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Y0(i.type);if(i.times===void 0){let n=[],s=[];W0(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),yo(i.settings)&&(t.settings={inTangents:xs(i.settings.inTangents,Float32Array),outTangents:xs(i.settings.outTangents,Float32Array)}),t}var Ii={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(dd(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!dd(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function dd(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Ll=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ap=new Ll,Fi=class{constructor(e){this.manager=e!==void 0?e:ap,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Fi.DEFAULT_MATERIAL_NAME="__DEFAULT";var ji={},Ch=class extends Error{constructor(e,t){super(e),this.response=t}},zr=class extends Fi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Ii.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(ji[e]!==void 0){ji[e].push({onLoad:t,onProgress:n,onError:s});return}ji[e]=[],ji[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&it("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=ji[e],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,g=d!==0,x=0,p=new ReadableStream({start(m){_();function _(){u.read().then(({done:S,value:M})=>{if(S)m.close();else{x+=M.byteLength;let T=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:d});for(let y=0,v=h.length;y<v;y++){let b=h[y];b.onProgress&&b.onProgress(T)}m.enqueue(M),_()}},S=>{m.error(S)})}}});return new Response(p)}else throw new Ch(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(g=>d.decode(g))}}}).then(c=>{Ii.add(`file:${e}`,c);let h=ji[e];delete ji[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=ji[e];if(h===void 0)throw this.manager.itemError(e),c;delete ji[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var xr=new WeakMap,Nl=class extends Fi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Ii.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=xr.get(o);u===void 0&&(u=[],xr.set(o,u)),u.push({onLoad:t,onError:s})}return o}let a=Sr("img");function l(){h(),t&&t(this);let u=xr.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}xr.delete(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),Ii.remove(`image:${e}`);let f=xr.get(this)||[];for(let d=0;d<f.length;d++){let g=f[d];g.onError&&g.onError(u)}xr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Ii.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var Ys=class extends Fi{constructor(e){super(e)}load(e,t,n,s){let r=new hn,o=new Nl(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},kr=class extends Kt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Be(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var vh=new Ke,pd=new H,md=new H,Hr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new we(512,512),this.mapType=Yn,this.map=null,this.mapPass=null,this.matrix=new Ke,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ms,this._frameExtents=new we(1,1),this._viewportCount=1,this._viewports=[new Tt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;pd.setFromMatrixPosition(e.matrixWorld),t.position.copy(pd),md.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(md),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){vh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(vh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===br||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(vh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},tl=new H,nl=new rn,Ci=new H,Ko=class extends Kt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ke,this.projectionMatrix=new Ke,this.projectionMatrixInverse=new Ke,this.coordinateSystem=ri,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(tl,nl,Ci),Ci.x===1&&Ci.y===1&&Ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(tl,nl,Ci.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(tl,nl,Ci),Ci.x===1&&Ci.y===1&&Ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(tl,nl,Ci.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},gs=new H,gd=new we,xd=new we,sn=class extends Ko{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Vs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Mo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Vs*2*Math.atan(Math.tan(Mo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){gs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(gs.x,gs.y).multiplyScalar(-e/gs.z),gs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(gs.x,gs.y).multiplyScalar(-e/gs.z)}getViewSize(e,t){return this.getViewBounds(e,gd,xd),t.subVectors(xd,gd)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Mo*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ph=class extends Hr{constructor(){super(new sn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Vs*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Zs=class extends kr{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Kt.DEFAULT_UP),this.updateMatrix(),this.target=new Kt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Ph}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Ih=class extends Hr{constructor(){super(new sn(90,1,.5,500)),this.isPointLightShadow=!0}},Jo=class extends kr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Ih}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},os=class extends Ko{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Lh=class extends Hr{constructor(){super(new os(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ks=class extends kr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Kt.DEFAULT_UP),this.updateMatrix(),this.target=new Kt,this.shadow=new Lh}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var as=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Oi=class extends Mt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var _h=new WeakMap,$o=class extends Fi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&it("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&it("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Ii.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{_h.has(o)===!0?(s&&s(_h.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}let a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Ii.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),_h.set(l,c),Ii.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Ii.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var vr=-90,_r=1,Gr=class extends Kt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new sn(vr,_r,e,t);s.layers=this.layers,this.add(s);let r=new sn(vr,_r,e,t);r.layers=this.layers,this.add(r);let o=new sn(vr,_r,e,t);o.layers=this.layers,this.add(o);let a=new sn(vr,_r,e,t);a.layers=this.layers,this.add(a);let l=new sn(vr,_r,e,t);l.layers=this.layers,this.add(l);let c=new sn(vr,_r,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===ri)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===br)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Dl=class extends sn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var fu="\\[\\]\\.:\\/",K0=new RegExp("["+fu+"]","g"),du="[^"+fu+"]",J0="[^"+fu.replace("\\.","")+"]",$0=/((?:WC+[\/:])*)/.source.replace("WC",du),j0=/(WCOD+)?/.source.replace("WCOD",J0),Q0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",du),eg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",du),tg=new RegExp("^"+$0+j0+Q0+eg+"$"),ng=["material","materials","bones","map"],il=["__proto__","constructor","prototype"],Nh=class{constructor(e,t,n){let s=n||zt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},zt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(K0,"")}static parseTrackName(e){let t=tg.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);ng.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){it("PropertyBinding: No target node found for track: "+this.path+".");return}if(il.includes(n)||il.includes(t.objectIndex)||il.includes(s)||il.includes(r)){at("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){at("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){at("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){at("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){at("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){at("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){at("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){at("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;at("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){at("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){at("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){at("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};zt.Composite=Nh;zt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};zt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};zt.prototype.GetterByBindingType=[zt.prototype._getValue_direct,zt.prototype._getValue_array,zt.prototype._getValue_arrayElement,zt.prototype._getValue_toArray];zt.prototype.SetterByBindingTypeAndVersioning=[[zt.prototype._setValue_direct,zt.prototype._setValue_direct_setNeedsUpdate,zt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_array,zt.prototype._setValue_array_setNeedsUpdate,zt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_arrayElement,zt.prototype._setValue_arrayElement_setNeedsUpdate,zt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_fromArray,zt.prototype._setValue_fromArray_setNeedsUpdate,zt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var O1=new Float32Array(1);var vd=new Ke,jo=class{constructor(e,t,n=0,s=1/0){this.ray=new _s(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Er,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):at("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return vd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(vd),this}intersectObject(e,t=!0,n=[]){return Dh(e,this,n,t),n.sort(_d),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Dh(e[s],this,n,t);return n.sort(_d),n}};function _d(i,e){return i.distance-e.distance}function Dh(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Dh(r[o],e,t,!0)}}var Uh=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function pu(i,e,t,n){let s=ig(n);switch(t){case Qh:return i*e;case zl:return i*e/s.components*s.byteLength;case kl:return i*e/s.components*s.byteLength;case As:return i*e*2/s.components*s.byteLength;case Hl:return i*e*2/s.components*s.byteLength;case eu:return i*e*3/s.components*s.byteLength;case fi:return i*e*4/s.components*s.byteLength;case Gl:return i*e*4/s.components*s.byteLength;case sa:case ra:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case oa:case aa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Wl:case Xl:return Math.max(i,16)*Math.max(e,8)/4;case Vl:case ql:return Math.max(i,8)*Math.max(e,8)/2;case Yl:case Zl:case Jl:case $l:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Kl:case la:case jl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ql:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ec:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case tc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case nc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ic:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case sc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case rc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case oc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ac:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case lc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case cc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case hc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case uc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case fc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case dc:case pc:case mc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case gc:case xc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ca:case vc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ig(i){switch(i){case Yn:case Kh:return{byteLength:1,components:1};case Kr:case Jh:case Sn:return{byteLength:2,components:1};case Ol:case Bl:return{byteLength:2,components:4};case ei:case Fl:case Pn:return{byteLength:4,components:1};case $h:case jh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?it("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Cp(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function rg(i){let e=new WeakMap;function t(l,c){let h=l.array,u=l.usage,f=h.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,h,u),l.onUploadCallback();let g;if(h instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=i.HALF_FLOAT;else if(h instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=i.SHORT;else if(h instanceof Uint32Array)g=i.UNSIGNED_INT;else if(h instanceof Int32Array)g=i.INT;else if(h instanceof Int8Array)g=i.BYTE;else if(h instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,c,h){let u=c.array,f=c.updateRanges;if(i.bindBuffer(h,l),f.length===0)i.bufferSubData(h,0,u);else{f.sort(s);let d=0;for(let g=1;g<f.length;g++){let x=f[d],p=f[g];p.start<=x.start+x.count+1?x.count=Math.max(x.count,p.start+p.count-x.start):(++d,f[d]=p)}f.length=d+1;for(let g=0,x=f.length;g<x;g++){let p=f[g];i.bufferSubData(h,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var og=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ag=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,lg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,cg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ug=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,fg=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,dg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,pg=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,mg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,gg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,xg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,vg=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,_g=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,yg=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Mg=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,bg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Sg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,wg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Tg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Eg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ag=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Rg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Cg=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Pg=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Ig=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Lg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ng=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Dg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ug="gl_FragColor = linearToOutputTexel( gl_FragColor );",Fg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Og=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Bg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,zg=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,kg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Hg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Gg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Vg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Wg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,qg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Xg=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Yg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Zg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Kg=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Jg=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,$g=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,jg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Qg=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ex=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,tx=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,nx=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,ix=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,sx=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,rx=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,ox=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ax=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,lx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,cx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ux=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,fx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,dx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,px=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,mx=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,xx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,vx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_x=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,yx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mx=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,bx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,wx=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Tx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ex=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ax=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Rx=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Cx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Px=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ix=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Lx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Nx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Dx=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Ux=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Fx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ox=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Bx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,zx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,kx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Hx=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Gx=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Vx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Wx=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,qx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Xx=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Yx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Zx=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Kx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Jx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$x=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,jx=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Qx=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,ev=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,tv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,nv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,iv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,sv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,rv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ov=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,av=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lv=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,uv=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,fv=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,dv=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,pv=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,mv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,gv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xv=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,vv=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,_v=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,yv=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Mv=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,bv=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Sv=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,wv=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Tv=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Ev=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Av=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Rv=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Cv=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Pv=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Iv=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Lv=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Nv=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Dv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Uv=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Fv=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ov=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Bv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,dt={alphahash_fragment:og,alphahash_pars_fragment:ag,alphamap_fragment:lg,alphamap_pars_fragment:cg,alphatest_fragment:hg,alphatest_pars_fragment:ug,aomap_fragment:fg,aomap_pars_fragment:dg,batching_pars_vertex:pg,batching_vertex:mg,begin_vertex:gg,beginnormal_vertex:xg,bsdfs:vg,iridescence_fragment:_g,bumpmap_pars_fragment:yg,clipping_planes_fragment:Mg,clipping_planes_pars_fragment:bg,clipping_planes_pars_vertex:Sg,clipping_planes_vertex:wg,color_fragment:Tg,color_pars_fragment:Eg,color_pars_vertex:Ag,color_vertex:Rg,common:Cg,defaultnormal_vertex:Pg,displacementmap_pars_vertex:Ig,displacementmap_vertex:Lg,emissivemap_fragment:Ng,emissivemap_pars_fragment:Dg,colorspace_fragment:Ug,colorspace_pars_fragment:Fg,envmap_fragment:Og,envmap_common_pars_fragment:Bg,envmap_pars_fragment:zg,envmap_pars_vertex:kg,envmap_physical_pars_fragment:$g,envmap_vertex:Hg,fog_vertex:Gg,fog_pars_vertex:Vg,fog_fragment:Wg,fog_pars_fragment:qg,gradientmap_pars_fragment:Xg,lightmap_pars_fragment:Yg,lights_lambert_fragment:Zg,lights_lambert_pars_fragment:Kg,lights_pars_begin:Jg,lights_toon_fragment:jg,lights_toon_pars_fragment:Qg,lights_phong_fragment:ex,lights_phong_pars_fragment:tx,lights_physical_fragment:nx,lights_physical_pars_fragment:ix,lights_fragment_begin:sx,lights_fragment_maps:rx,lights_fragment_end:ox,lightprobes_pars_fragment:ax,logdepthbuf_fragment:lx,logdepthbuf_pars_fragment:cx,logdepthbuf_pars_vertex:hx,logdepthbuf_vertex:ux,map_fragment:fx,map_pars_fragment:dx,map_particle_fragment:px,map_particle_pars_fragment:mx,metalnessmap_fragment:gx,metalnessmap_pars_fragment:xx,morphinstance_vertex:vx,morphcolor_vertex:_x,morphnormal_vertex:yx,morphtarget_pars_vertex:Mx,morphtarget_vertex:bx,normal_fragment_begin:Sx,normal_fragment_maps:wx,normal_pars_fragment:Tx,normal_pars_vertex:Ex,normal_vertex:Ax,normalmap_pars_fragment:Rx,clearcoat_normal_fragment_begin:Cx,clearcoat_normal_fragment_maps:Px,clearcoat_pars_fragment:Ix,iridescence_pars_fragment:Lx,opaque_fragment:Nx,packing:Dx,premultiplied_alpha_fragment:Ux,project_vertex:Fx,dithering_fragment:Ox,dithering_pars_fragment:Bx,roughnessmap_fragment:zx,roughnessmap_pars_fragment:kx,shadowmap_pars_fragment:Hx,shadowmap_pars_vertex:Gx,shadowmap_vertex:Vx,shadowmask_pars_fragment:Wx,skinbase_vertex:qx,skinning_pars_vertex:Xx,skinning_vertex:Yx,skinnormal_vertex:Zx,specularmap_fragment:Kx,specularmap_pars_fragment:Jx,tonemapping_fragment:$x,tonemapping_pars_fragment:jx,transmission_fragment:Qx,transmission_pars_fragment:ev,uv_pars_fragment:tv,uv_pars_vertex:nv,uv_vertex:iv,worldpos_vertex:sv,background_vert:rv,background_frag:ov,backgroundCube_vert:av,backgroundCube_frag:lv,cube_vert:cv,cube_frag:hv,depth_vert:uv,depth_frag:fv,distance_vert:dv,distance_frag:pv,equirect_vert:mv,equirect_frag:gv,linedashed_vert:xv,linedashed_frag:vv,meshbasic_vert:_v,meshbasic_frag:yv,meshlambert_vert:Mv,meshlambert_frag:bv,meshmatcap_vert:Sv,meshmatcap_frag:wv,meshnormal_vert:Tv,meshnormal_frag:Ev,meshphong_vert:Av,meshphong_frag:Rv,meshphysical_vert:Cv,meshphysical_frag:Pv,meshtoon_vert:Iv,meshtoon_frag:Lv,points_vert:Nv,points_frag:Dv,shadow_vert:Uv,shadow_frag:Fv,sprite_vert:Ov,sprite_frag:Bv},pa=class extends un{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Do(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new xn(5,5,5),r=new kt({name:"CubemapFromEquirect",uniforms:er(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:bn,blending:$s});r.uniforms.tEquirect.value=t;let o=new st(s,r),a=t.minFilter;return t.minFilter===ui&&(t.minFilter=Dt),new Gr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},wc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Gr(1,10,null),this._boxMesh=new st(new xn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===ls||e.mapping===Es?(this._cubemapMaterial===null&&(this._cubemapMaterial=cp(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=lp(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=cp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=lp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Tc(i,e,t){return new pa(i,{minFilter:ui,generateMipmaps:e,type:Sn,colorSpace:Fn,depthBuffer:t})}function Qr(i,e,t){return new kt({name:i,uniforms:e,vertexShader:dt.cube_vert,fragmentShader:t,side:bn,blending:$s,depthTest:!1,depthWrite:!1})}function lp(i){return Qr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function cp(i){return Qr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var zv=256,hp=256,kv=512,xu=class{constructor(e){this._cubeMapGenerator=new wc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(ua(6/r),16),zv),a=Math.min(2*o,hp),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Tc(o,!1,!1),n.texture.minFilter=Dt);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Hv());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/a),f.sourceSize.value=a,f.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===ls||e.mapping===Es?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(ua(s),hp),kv);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Tc(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Hv(){return Qr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Ye={common:{diffuse:{value:new Be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ft}},envmap:{envMap:{value:null},envMapRotation:{value:new ft},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ft},normalScale:{value:new we(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Be(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0},uvTransform:{value:new ft}},sprite:{diffuse:{value:new Be(16777215)},opacity:{value:1},center:{value:new we(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}}},Hi={basic:{uniforms:In([Ye.common,Ye.specularmap,Ye.envmap,Ye.aomap,Ye.lightmap,Ye.fog]),vertexShader:dt.meshbasic_vert,fragmentShader:dt.meshbasic_frag},lambert:{uniforms:In([Ye.common,Ye.specularmap,Ye.envmap,Ye.aomap,Ye.lightmap,Ye.emissivemap,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.fog,Ye.lights,{emissive:{value:new Be(0)},envMapIntensity:{value:1}}]),vertexShader:dt.meshlambert_vert,fragmentShader:dt.meshlambert_frag},phong:{uniforms:In([Ye.common,Ye.specularmap,Ye.envmap,Ye.aomap,Ye.lightmap,Ye.emissivemap,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.fog,Ye.lights,{emissive:{value:new Be(0)},specular:{value:new Be(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:dt.meshphong_vert,fragmentShader:dt.meshphong_frag},standard:{uniforms:In([Ye.common,Ye.envmap,Ye.aomap,Ye.lightmap,Ye.emissivemap,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.roughnessmap,Ye.metalnessmap,Ye.fog,Ye.lights,{emissive:{value:new Be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag},toon:{uniforms:In([Ye.common,Ye.aomap,Ye.lightmap,Ye.emissivemap,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.gradientmap,Ye.fog,Ye.lights,{emissive:{value:new Be(0)}}]),vertexShader:dt.meshtoon_vert,fragmentShader:dt.meshtoon_frag},matcap:{uniforms:In([Ye.common,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.fog,{matcap:{value:null}}]),vertexShader:dt.meshmatcap_vert,fragmentShader:dt.meshmatcap_frag},points:{uniforms:In([Ye.points,Ye.fog]),vertexShader:dt.points_vert,fragmentShader:dt.points_frag},dashed:{uniforms:In([Ye.common,Ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:dt.linedashed_vert,fragmentShader:dt.linedashed_frag},depth:{uniforms:In([Ye.common,Ye.displacementmap]),vertexShader:dt.depth_vert,fragmentShader:dt.depth_frag},normal:{uniforms:In([Ye.common,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,{opacity:{value:1}}]),vertexShader:dt.meshnormal_vert,fragmentShader:dt.meshnormal_frag},sprite:{uniforms:In([Ye.sprite,Ye.fog]),vertexShader:dt.sprite_vert,fragmentShader:dt.sprite_frag},background:{uniforms:{uvTransform:{value:new ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:dt.background_vert,fragmentShader:dt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ft}},vertexShader:dt.backgroundCube_vert,fragmentShader:dt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:dt.cube_vert,fragmentShader:dt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:dt.equirect_vert,fragmentShader:dt.equirect_frag},distance:{uniforms:In([Ye.common,Ye.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:dt.distance_vert,fragmentShader:dt.distance_frag},shadow:{uniforms:In([Ye.lights,Ye.fog,{color:{value:new Be(0)},opacity:{value:1}}]),vertexShader:dt.shadow_vert,fragmentShader:dt.shadow_frag}};Hi.physical={uniforms:In([Hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ft},clearcoatNormalScale:{value:new we(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ft},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ft},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ft},sheen:{value:0},sheenColor:{value:new Be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ft},transmissionSamplerSize:{value:new we},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ft},attenuationDistance:{value:0},attenuationColor:{value:new Be(0)},specularColor:{value:new Be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ft},anisotropyVector:{value:new we},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ft}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag};var bc={r:0,b:0,g:0},Gv=new Ke,Pp=new ft;Pp.set(-1,0,0,0,1,0,0,0,1);function Vv(i,e,t,n,s,r){let o=new Be(0),a=s===!0?0:1,l,c,h=null,u=0,f=null,d=new WeakMap,g=null;function x(T){let y=T.isScene===!0?T.background:null;if(y&&y.isTexture){let v=y.mapping;(v===ls||v===Es||v===ta||v===na)&&T.backgroundBlurriness>0&&y.isPMREMTexture===!1?y=p(T):y=e.get(y)}return y}function p(T){let y=T.background,v=d.get(T);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},d.set(T,v));let b=T.backgroundBlurriness;if(v.texture!==y||v.version!==y.pmremVersion||v.blurriness!==b){let U=y.image;if(!(U&&(y.isCubeTexture===!0?U.length===6&&U.includes(void 0)===!1:U.height>0)))return null;g===null&&(g=new xu(i)),v.renderTarget=g.fromTexture(y,b,v.renderTarget),v.texture!==y&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),y.addEventListener("dispose",v.onTextureDispose),v.texture=y),v.version=y.pmremVersion,v.blurriness=b}return v.renderTarget.texture}function m(T){let y=!1,v=x(T);v===null?S(o,a):v&&v.isColor&&(S(v,1),y=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(T,y){let v=x(y);v&&v.isCubeTexture?(c===void 0&&(c=new st(new xn(1,1,1),new kt({name:"BackgroundCubeMaterial",uniforms:er(Hi.backgroundCube.uniforms),vertexShader:Hi.backgroundCube.vertexShader,fragmentShader:Hi.backgroundCube.fragmentShader,side:bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,U,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Gv.makeRotationFromEuler(y.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Pp),c.material.toneMapped=vt.getTransfer(v.colorSpace)!==Nt,(h!==v||u!==v.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=v,u=v.version,f=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new st(new Jt(2,2),new kt({name:"BackgroundMaterial",uniforms:er(Hi.background.uniforms),vertexShader:Hi.background.vertexShader,fragmentShader:Hi.background.fragmentShader,side:Bi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=vt.getTransfer(v.colorSpace)!==Nt,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||u!==v.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=v,u=v.version,f=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function S(T,y){T.getRGB(bc,uu(i)),t.buffers.color.setClear(bc.r,bc.g,bc.b,y,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return o},setClearColor:function(T,y=1){o.set(T),a=y,S(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(T){a=T,S(o,a)},render:m,addToRenderList:_,dispose:M}}function Wv(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(k,V,O,q,ie){let oe=!1,X=u(k,q,O,V);r!==X&&(r=X,c(r.object)),oe=d(k,q,O,ie),oe&&g(k,q,O,ie),ie!==null&&e.update(ie,i.ELEMENT_ARRAY_BUFFER),(oe||o)&&(o=!1,M(k,V,O,q),ie!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(ie).buffer))}function l(){return i.createVertexArray()}function c(k){return i.bindVertexArray(k)}function h(k){return i.deleteVertexArray(k)}function u(k,V,O,q){let ie=q.wireframe===!0,oe=n[V.id];oe===void 0&&(oe={},n[V.id]=oe);let X=k.isInstancedMesh===!0?k.id:0,J=oe[X];J===void 0&&(J={},oe[X]=J);let Z=J[O.id];Z===void 0&&(Z={},J[O.id]=Z);let ce=Z[ie];return ce===void 0&&(ce=f(l()),Z[ie]=ce),ce}function f(k){let V=[],O=[],q=[];for(let ie=0;ie<t;ie++)V[ie]=0,O[ie]=0,q[ie]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:O,attributeDivisors:q,object:k,attributes:{},index:null}}function d(k,V,O,q){let ie=r.attributes,oe=V.attributes,X=0,J=O.getAttributes();for(let Z in J)if(J[Z].location>=0){let be=ie[Z],me=oe[Z];if(me===void 0&&(Z==="instanceMatrix"&&k.instanceMatrix&&(me=k.instanceMatrix),Z==="instanceColor"&&k.instanceColor&&(me=k.instanceColor)),be===void 0||be.attribute!==me||me&&be.data!==me.data)return!0;X++}return r.attributesNum!==X||r.index!==q}function g(k,V,O,q){let ie={},oe=V.attributes,X=0,J=O.getAttributes();for(let Z in J)if(J[Z].location>=0){let be=oe[Z];be===void 0&&(Z==="instanceMatrix"&&k.instanceMatrix&&(be=k.instanceMatrix),Z==="instanceColor"&&k.instanceColor&&(be=k.instanceColor));let me={};me.attribute=be,be&&be.data&&(me.data=be.data),ie[Z]=me,X++}r.attributes=ie,r.attributesNum=X,r.index=q}function x(){let k=r.newAttributes;for(let V=0,O=k.length;V<O;V++)k[V]=0}function p(k){m(k,0)}function m(k,V){let O=r.newAttributes,q=r.enabledAttributes,ie=r.attributeDivisors;O[k]=1,q[k]===0&&(i.enableVertexAttribArray(k),q[k]=1),ie[k]!==V&&(i.vertexAttribDivisor(k,V),ie[k]=V)}function _(){let k=r.newAttributes,V=r.enabledAttributes;for(let O=0,q=V.length;O<q;O++)V[O]!==k[O]&&(i.disableVertexAttribArray(O),V[O]=0)}function S(k,V,O,q,ie,oe,X){X===!0?i.vertexAttribIPointer(k,V,O,ie,oe):i.vertexAttribPointer(k,V,O,q,ie,oe)}function M(k,V,O,q){x();let ie=q.attributes,oe=O.getAttributes(),X=V.defaultAttributeValues;for(let J in oe){let Z=oe[J];if(Z.location>=0){let ce=ie[J];if(ce===void 0&&(J==="instanceMatrix"&&k.instanceMatrix&&(ce=k.instanceMatrix),J==="instanceColor"&&k.instanceColor&&(ce=k.instanceColor)),ce!==void 0){let be=ce.normalized,me=ce.itemSize,ke=e.get(ce);if(ke===void 0)continue;let fe=ke.buffer,_e=ke.type,He=ke.bytesPerElement,W=_e===i.INT||_e===i.UNSIGNED_INT||ce.gpuType===Fl;if(ce.isInterleavedBufferAttribute){let j=ce.data,N=j.isInterleavedBuffer===!0?j.stride:j.itemSize,Y=ce.offset;if(j.isInstancedInterleavedBuffer||j.isInstancedBufferAttribute){for(let B=0;B<Z.locationSize;B++)m(Z.location+B,j.meshPerAttribute);k.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let B=0;B<Z.locationSize;B++)p(Z.location+B);i.bindBuffer(i.ARRAY_BUFFER,fe);for(let B=0;B<Z.locationSize;B++)S(Z.location+B,me/Z.locationSize,_e,be,N*He,(Y+me/Z.locationSize*B)*He,W)}else{if(ce.isInstancedBufferAttribute){for(let j=0;j<Z.locationSize;j++)m(Z.location+j,ce.meshPerAttribute);k.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let j=0;j<Z.locationSize;j++)p(Z.location+j);i.bindBuffer(i.ARRAY_BUFFER,fe);for(let j=0;j<Z.locationSize;j++)S(Z.location+j,me/Z.locationSize,_e,be,me*He,me/Z.locationSize*j*He,W)}}else if(X!==void 0){let be=X[J];if(be!==void 0)switch(be.length){case 2:i.vertexAttrib2fv(Z.location,be);break;case 3:i.vertexAttrib3fv(Z.location,be);break;case 4:i.vertexAttrib4fv(Z.location,be);break;default:i.vertexAttrib1fv(Z.location,be)}}}}_()}function T(){U();for(let k in n){let V=n[k];for(let O in V){let q=V[O];for(let ie in q){let oe=q[ie];for(let X in oe)h(oe[X].object),delete oe[X];delete q[ie]}}delete n[k]}}function y(k){if(n[k.id]===void 0)return;let V=n[k.id];for(let O in V){let q=V[O];for(let ie in q){let oe=q[ie];for(let X in oe)h(oe[X].object),delete oe[X];delete q[ie]}}delete n[k.id]}function v(k){for(let V in n){let O=n[V];for(let q in O){let ie=O[q];if(ie[k.id]===void 0)continue;let oe=ie[k.id];for(let X in oe)h(oe[X].object),delete oe[X];delete ie[k.id]}}}function b(k){for(let V in n){let O=n[V],q=k.isInstancedMesh===!0?k.id:0,ie=O[q];if(ie!==void 0){for(let oe in ie){let X=ie[oe];for(let J in X)h(X[J].object),delete X[J];delete ie[oe]}delete O[q],Object.keys(O).length===0&&delete n[V]}}}function U(){I(),o=!0,r!==s&&(r=s,c(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:U,resetDefaultState:I,dispose:T,releaseStatesOfGeometry:y,releaseStatesOfObject:b,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:p,disableUnusedAttributes:_}}function qv(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Xv(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(v){return!(v!==fi&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){let b=v===Sn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==Yn&&v!==Pn&&!b&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(it("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&it("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&it("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),y=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:_,maxVaryings:S,maxFragmentUniforms:M,maxSamples:T,samples:y}}function Yv(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Mi,a=new ft,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,x=u.clipIntersection,p=u.clipShadows,m=i.get(u);if(!s||g===null||g.length===0||r&&!p)r?h(null):c();else{let _=r?0:n,S=_*4,M=m.clippingState||null;l.value=M,M=h(g,f,S,d);for(let T=0;T!==S;++T)M[T]=t[T];m.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,g){let x=u!==null?u.length:0,p=null;if(x!==0){if(p=l.value,g!==!0||p===null){let m=d+x*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(p===null||p.length<m)&&(p=new Float32Array(m));for(let S=0,M=d;S!==x;++S,M+=4)o.copy(u[S]).applyMatrix4(_,a),o.normal.toArray(p,M),p[M+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,p}}var up=256,Zv=3,Kv=20,Ip=256,Lp=16,Jv=3,$v=new H,jv=new Be,jr=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new wc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=$v}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,g=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(jv));let p=new Gr(n,s,h);return p.position.copy(a),p.update(l,e),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=g,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(up,ua(e))}_fromTexture(e,t){e.mapping===ls||e.mapping===Es?this._setSize(e.image.length===0?up:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Tc(e,!1,!1),n=Math.log2(e)-Zv;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Tc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Qv(),this._integrationMaterial=e_());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Lp);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Jv)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(Ip*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=t_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function Qv(){return Qr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ip}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function e_(){return Qr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Lp}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function t_(){return Qr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Kv}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function n_(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===ta||d===na)if(e.has(f)){let g=e.get(f).texture;return a(g,f.mapping)}else{let g=f.image;if(g&&g.height>0){let x=new pa(g.height);return x.fromEquirectangularTexture(i,f),e.set(f,x),f.addEventListener("dispose",c),a(x.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,g=d===ta||d===na,x=d===ls||d===Es;if(g||x){let p=t.get(f),m=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return n===null&&(n=new jr(i)),p=g?n.fromEquirectangular(f,p):n.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,t.set(f,p),p.texture;if(p!==void 0)return p.texture;{let _=f.image;return g&&_&&_.height>0||x&&_&&l(_)?(n===null&&(n=new jr(i)),p=g?n.fromEquirectangular(f):n.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,t.set(f,p),f.addEventListener("dispose",h),p.texture):null}}}return f}function a(f,d){return d===ta?f.mapping=ls:d===na&&(f.mapping=Es),f}function l(f){let d=0,g=6;for(let x=0;x<g;x++)f[x]!==void 0&&d++;return d===g}function c(f){let d=f.target;d.removeEventListener("dispose",c);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function i_(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&oi("WebGLRenderer: "+n+" extension not supported."),s}}}function s_(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let p in g.attributes)e.remove(g.attributes[p]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let x=r.get(g);x&&(e.remove(x),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),t.memory.geometries++),x}function h(g){let x=g.attributes;for(let p in x)e.update(x[p],i.ARRAY_BUFFER)}function u(g){let x=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let _=x!==null?x.count:p.count-1,S=p.count>=65535?Cr:Rr,M=new S(Math.ceil(_/3)*6,1),T=M.array;if(x!==null){let v=x.array;m=x.version;for(let b=0,U=0;b<_;b+=3){let I=v[b+0],k=v[b+1],V=v[b+2];T[U++]=I,T[U++]=k,T[U++]=k,T[U++]=V,T[U++]=V,T[U++]=I}}else{m=p.version;for(let v=0,b=0;v<_;v+=3){let U=v+0,I=v+1,k=v+2;T[b++]=U,T[b++]=I,T[b++]=I,T[b++]=k,T[b++]=k,T[b++]=U}}M.version=m;let y=r.get(g);y&&e.remove(y),r.set(g,M)}function f(g){let x=r.get(g);if(x){let p=g.index;p!==null&&x.version<p.version&&u(g)}else u(g);return r.get(g)}function d(){for(let g in s){let x=s[g].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function r_(i,e,t){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*o),t.update(f,n,1)}function c(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*o,d),t.update(f,n,d))}function h(u,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let x=0;for(let p=0;p<d;p++)x+=f[p];t.update(x,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function o_(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:at("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function a_(i,e,t){let n=new WeakMap,s=new Tt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let U=function(){v.dispose(),n.delete(a),a.removeEventListener("dispose",U)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],S=0;d===!0&&(S=1),g===!0&&(S=2),x===!0&&(S=3);let M=a.attributes.position.count*S,T=1;M>e.maxTextureSize&&(T=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let y=new Float32Array(M*T*4*u),v=new Ao(y,M,T,u);v.type=Pn,v.needsUpdate=!0;let b=S*4;for(let I=0;I<u;I++){let k=p[I],V=m[I],O=_[I],q=M*T*4*I;for(let ie=0;ie<k.count;ie++){let oe=ie*b;d===!0&&(s.fromBufferAttribute(k,ie),y[q+oe+0]=s.x,y[q+oe+1]=s.y,y[q+oe+2]=s.z,y[q+oe+3]=0),g===!0&&(s.fromBufferAttribute(V,ie),y[q+oe+4]=s.x,y[q+oe+5]=s.y,y[q+oe+6]=s.z,y[q+oe+7]=0),x===!0&&(s.fromBufferAttribute(O,ie),y[q+oe+8]=s.x,y[q+oe+9]=s.y,y[q+oe+10]=s.z,y[q+oe+11]=O.itemSize===4?s.w:1)}}f={count:u,texture:v,size:new we(M,T)},n.set(a,f),a.addEventListener("dispose",U)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function l_(i,e,t,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,f=e.get(c,u);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var c_={[Hh]:"LINEAR_TONE_MAPPING",[Gh]:"REINHARD_TONE_MAPPING",[Vh]:"CINEON_TONE_MAPPING",[Wh]:"ACES_FILMIC_TONE_MAPPING",[Xh]:"AGX_TONE_MAPPING",[Yh]:"NEUTRAL_TONE_MAPPING",[qh]:"CUSTOM_TONE_MAPPING"};function h_(i,e,t,n,s,r){let o=new un(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Mt;h.setAttribute("position",new gt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new gt([0,2,0,0,2,0],2));let u=new wl({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new st(h,u),d=new os(-1,1,1,-1,0,1),g=null,x=null,p=!1,m,_=null,S=[],M=!1,T=performance.now();this.setSize=function(y,v){o.setSize(y,v),a!==null&&a.setSize(y,v),l!==null&&l.setSize(y,v);for(let b=0;b<S.length;b++){let U=S[b];U.setSize&&U.setSize(y,v)}},this.setEffects=function(y){S=y,M=S.length>0&&S[0].isRenderPass===!0;let v=o.width,b=o.height;S.length>0&&a===null&&(a=new un(v,b,{type:Sn,depthBuffer:!1,stencilBuffer:!1}),l=new un(v,b,{type:Sn,depthBuffer:!1,stencilBuffer:!1}));let U=s===!0&&S.some(I=>I.needsDepthTexture===!0);U!==(o.depthTexture!==null)&&(U===!0&&c===null&&(c=new bi(v,b),r===!0&&(c.format=zi,c.type=Qs)),o.dispose(),o.depthTexture=U?c:null,o.resolveDepthBuffer=U,o.storeMultisampledDepthBuffer=U);for(let I=0;I<S.length;I++){let k=S[I];k.setSize&&k.setSize(v,b),U&&k.needsDepthTexture===!0&&k.setDepthTexture&&k.setDepthTexture(c)}},this.begin=function(y,v){if(p||y.toneMapping===hi&&S.length===0)return!1;if(_=v,v!==null){let b=v.width,U=v.height;(o.width!==b||o.height!==U)&&this.setSize(b,U)}return M===!1&&y.setRenderTarget(o),m=y.toneMapping,y.toneMapping=hi,!0},this.hasRenderPass=function(){return M},this.end=function(y){y.toneMapping=m,p=!0;let v=performance.now(),b=(v-T)/1e3;T=v;let U=o,I=a;for(let k=0;k<S.length;k++){let V=S[k];V.enabled!==!1&&(V.render(y,I,U,b),V.needsSwap!==!1&&(U=I,I=I===a?l:a))}if(g!==y.outputColorSpace||x!==y.toneMapping){g=y.outputColorSpace,x=y.toneMapping,u.defines={},vt.getTransfer(g)===Nt&&(u.defines.SRGB_TRANSFER="");let k=c_[x];k&&(u.defines[k]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=U.texture,y.setRenderTarget(_),y.render(f,d),_=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Np=new hn,Dp=new bi(1,1),Up=new Uo(1),Fp=new Ao,Op=new ml,Bp=new Do,fp=[],dp=[],pp=new Float32Array(16),mp=new Float32Array(9),gp=new Float32Array(4);function eo(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=fp[s];if(r===void 0&&(r=new Float32Array(s),fp[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function fn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function dn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ac(i,e){let t=dp[e];t===void 0&&(t=new Int32Array(e),dp[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function u_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function f_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(fn(t,e))return;i.uniform2fv(this.addr,e),dn(t,e)}}function d_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(fn(t,e))return;i.uniform3fv(this.addr,e),dn(t,e)}}function p_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(fn(t,e))return;i.uniform4fv(this.addr,e),dn(t,e)}}function m_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(fn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),dn(t,e)}else{if(fn(t,n))return;gp.set(n),i.uniformMatrix2fv(this.addr,!1,gp),dn(t,n)}}function g_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(fn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),dn(t,e)}else{if(fn(t,n))return;mp.set(n),i.uniformMatrix3fv(this.addr,!1,mp),dn(t,n)}}function x_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(fn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),dn(t,e)}else{if(fn(t,n))return;pp.set(n),i.uniformMatrix4fv(this.addr,!1,pp),dn(t,n)}}function v_(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function __(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(fn(t,e))return;i.uniform2iv(this.addr,e),dn(t,e)}}function y_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(fn(t,e))return;i.uniform3iv(this.addr,e),dn(t,e)}}function M_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(fn(t,e))return;i.uniform4iv(this.addr,e),dn(t,e)}}function b_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function S_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(fn(t,e))return;i.uniform2uiv(this.addr,e),dn(t,e)}}function w_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(fn(t,e))return;i.uniform3uiv(this.addr,e),dn(t,e)}}function T_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(fn(t,e))return;i.uniform4uiv(this.addr,e),dn(t,e)}}function Rc(i){return i.version===0&&(i.compareFunction=su,i.needsUpdate=!0),i}function E_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Rc(Dp):r=Np,t.setTexture2D(e||r,s)}function A_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Op,s)}function R_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Rc(Up):r=Bp,t.setTextureCube(e||r,s)}function C_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Fp,s)}function P_(i){switch(i){case 5126:return u_;case 35664:return f_;case 35665:return d_;case 35666:return p_;case 35674:return m_;case 35675:return g_;case 35676:return x_;case 5124:case 35670:return v_;case 35667:case 35671:return __;case 35668:case 35672:return y_;case 35669:case 35673:return M_;case 5125:return b_;case 36294:return S_;case 36295:return w_;case 36296:return T_;case 35678:case 36198:case 36298:case 36306:case 35682:return E_;case 35679:case 36299:case 36307:return A_;case 35680:case 36300:case 36308:case 36293:return R_;case 36289:case 36303:case 36311:case 36292:return C_}}function I_(i,e){i.uniform1fv(this.addr,e)}function L_(i,e){let t=eo(e,this.size,2);i.uniform2fv(this.addr,t)}function N_(i,e){let t=eo(e,this.size,3);i.uniform3fv(this.addr,t)}function D_(i,e){let t=eo(e,this.size,4);i.uniform4fv(this.addr,t)}function U_(i,e){let t=eo(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function F_(i,e){let t=eo(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function O_(i,e){let t=eo(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function B_(i,e){i.uniform1iv(this.addr,e)}function z_(i,e){i.uniform2iv(this.addr,e)}function k_(i,e){i.uniform3iv(this.addr,e)}function H_(i,e){i.uniform4iv(this.addr,e)}function G_(i,e){i.uniform1uiv(this.addr,e)}function V_(i,e){i.uniform2uiv(this.addr,e)}function W_(i,e){i.uniform3uiv(this.addr,e)}function q_(i,e){i.uniform4uiv(this.addr,e)}function X_(i,e,t){let n=this.cache,s=e.length,r=Ac(t,s);fn(n,r)||(i.uniform1iv(this.addr,r),dn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Rc(Dp):o=Np;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function Y_(i,e,t){let n=this.cache,s=e.length,r=Ac(t,s);fn(n,r)||(i.uniform1iv(this.addr,r),dn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Op,r[o])}function Z_(i,e,t){let n=this.cache,s=e.length,r=Ac(t,s);fn(n,r)||(i.uniform1iv(this.addr,r),dn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Rc(Up):o=Bp;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function K_(i,e,t){let n=this.cache,s=e.length,r=Ac(t,s);fn(n,r)||(i.uniform1iv(this.addr,r),dn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Fp,r[o])}function J_(i){switch(i){case 5126:return I_;case 35664:return L_;case 35665:return N_;case 35666:return D_;case 35674:return U_;case 35675:return F_;case 35676:return O_;case 5124:case 35670:return B_;case 35667:case 35671:return z_;case 35668:case 35672:return k_;case 35669:case 35673:return H_;case 5125:return G_;case 36294:return V_;case 36295:return W_;case 36296:return q_;case 35678:case 36198:case 36298:case 36306:case 35682:return X_;case 35679:case 36299:case 36307:return Y_;case 35680:case 36300:case 36308:case 36293:return Z_;case 36289:case 36303:case 36311:case 36292:return K_}}var vu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=P_(t.type)}},_u=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=J_(t.type)}},yu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},mu=/(\w+)(\])?(\[|\.)?/g;function xp(i,e){i.seq.push(e),i.map[e.id]=e}function $_(i,e,t){let n=i.name,s=n.length;for(mu.lastIndex=0;;){let r=mu.exec(n),o=mu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){xp(t,c===void 0?new vu(a,i,e):new _u(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new yu(a),xp(t,u)),t=u}}}var $r=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);$_(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function vp(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var j_=37297,Q_=0;function ey(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var _p=new ft;function ty(i){vt._getMatrix(_p,vt.workingColorSpace,i);let e=`mat3( ${_p.elements.map(t=>t.toFixed(4))} )`;switch(vt.getTransfer(i)){case To:return[e,"LinearTransferOETF"];case Nt:return[e,"sRGBTransferOETF"];default:return it("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function yp(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+ey(i.getShaderSource(e),a)}else return r}function ny(i,e){let t=ty(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var iy={[Hh]:"Linear",[Gh]:"Reinhard",[Vh]:"Cineon",[Wh]:"ACESFilmic",[Xh]:"AgX",[Yh]:"Neutral",[qh]:"Custom"};function sy(i,e){let t=iy[e];return t===void 0?(it("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Sc=new H;function ry(){vt.getLuminanceCoefficients(Sc);let i=Sc.x.toFixed(4),e=Sc.y.toFixed(4),t=Sc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function oy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(da).join(`
`)}function ay(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function ly(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function da(i){return i!==""}function Mp(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function bp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var cy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Mu(i){return i.replace(cy,hy)}function hy(i,e){let t=dt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Mu(t)}var uy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Sp(i){return i.replace(uy,fy)}function fy(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function wp(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var dy={[Js]:"SHADOWMAP_TYPE_PCF",[Vr]:"SHADOWMAP_TYPE_VSM"};function py(i){return dy[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var my={[Es]:"ENVMAP_MODE_REFRACTION"};function gy(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":my[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var xy={[kh]:"ENVMAP_BLENDING_MULTIPLY",[Bd]:"ENVMAP_BLENDING_MIX",[zd]:"ENVMAP_BLENDING_ADD"};function vy(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":xy[i.combine]||"ENVMAP_BLENDING_NONE"}function _y(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=py(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=gy(t),u=vy(t),f=oy(t),d=ay(r),g=s.createProgram(),x,p,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(da).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(da).join(`
`),p.length>0&&(p+=`
`)):(x=[wp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(da).join(`
`),p=[wp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==hi?"#define TONE_MAPPING":"",t.toneMapping!==hi?dt.tonemapping_pars_fragment:"",t.toneMapping!==hi?sy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",dt.colorspace_pars_fragment,ny("linearToOutputTexel",t.outputColorSpace),ry(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(da).join(`
`)),o=Mu(o),o=Mp(o,t),o=bp(o,t),a=Mu(a),a=Mp(a,t),a=bp(a,t),o=Sp(o),a=Sp(a),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",t.glslVersion===ou?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ou?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=m+x+o,S=m+p+a,M=vp(s,s.VERTEX_SHADER,_),T=vp(s,s.FRAGMENT_SHADER,S);s.attachShader(g,M),s.attachShader(g,T),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function y(I){if(i.debug.checkShaderErrors){let k=s.getProgramInfoLog(g)||"",V=s.getShaderInfoLog(M)||"",O=s.getShaderInfoLog(T)||"",q=k.trim(),ie=V.trim(),oe=O.trim(),X=!0,J=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,M,T);else{let Z=yp(s,M,"vertex"),ce=yp(s,T,"fragment");at("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+q+`
`+Z+`
`+ce)}else q!==""?it("WebGLProgram: Program Info Log:",q):(ie===""||oe==="")&&(J=!1);J&&(I.diagnostics={runnable:X,programLog:q,vertexShader:{log:ie,prefix:x},fragmentShader:{log:oe,prefix:p}})}s.deleteShader(M),s.deleteShader(T),v=new $r(s,g),b=ly(s,g)}let v;this.getUniforms=function(){return v===void 0&&y(this),v};let b;this.getAttributes=function(){return b===void 0&&y(this),b};let U=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=s.getProgramParameter(g,j_)),U},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Q_++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=T,this}var yy=0,bu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Su(e),t.set(e,n)),n}},Su=class{constructor(e){this.id=yy++,this.code=e,this.usedTimes=0}};function My(i){return i===As||i===la||i===ca}function by(i,e,t,n,s,r){let o=new Er,a=new bu,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return l.add(v),v===0?"uv":`uv${v}`}function g(v,b,U,I,k,V){let O=I.fog,q=k.geometry,ie=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?I.environment:null,oe=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,X=e.get(v.envMap||ie,oe),J=f[v.type],Z=n.precision;v.precision!==null&&(Z=n.getMaxPrecision(v.precision),Z!==v.precision&&it("WebGLProgram.getParameters:",v.precision,"not supported, using",Z,"instead."));let ce=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,be=ce!==void 0?ce.length:0,me=0;q.morphAttributes.position!==void 0&&(me=1),q.morphAttributes.normal!==void 0&&(me=2),q.morphAttributes.color!==void 0&&(me=3);let ke,fe,_e,He;if(J){let Ve=Hi[J];ke=Ve.vertexShader,fe=Ve.fragmentShader}else{ke=v.vertexShader,fe=v.fragmentShader;let Ve=a.getVertexShaderStage(v),ut=a.getFragmentShaderStage(v);a.update(v,Ve,ut),_e=Ve.id,He=ut.id}let W=i.getRenderTarget(),j=i.state.buffers.depth.getReversed(),N=k.isInstancedMesh===!0,Y=k.isBatchedMesh===!0,B=!!v.map,$=!!v.matcap,Q=!!X,P=Q&&X.isPMREMTexture===!0,z=!!v.aoMap,F=!!v.lightMap,A=!!v.bumpMap&&v.wireframe===!1,D=!!v.normalMap,G=!!v.displacementMap,re=!!v.emissiveMap,Ae=!!v.metalnessMap,Ue=!!v.roughnessMap,ze=v.anisotropy>0,L=v.clearcoat>0,ge=v.diffuseRoughness>0,Se=v.dispersion>0,ve=v.retroreflectivity>0,de=v.iridescence>0,Ee=v.sheen>0,Le=v.transmission>0,Fe=ze&&!!v.anisotropyMap,R=L&&!!v.clearcoatMap,w=L&&!!v.clearcoatNormalMap,te=L&&!!v.clearcoatRoughnessMap,Pe=ge&&!!v.diffuseRoughnessMap,ye=de&&!!v.iridescenceMap,Oe=de&&!!v.iridescenceThicknessMap,ae=Ee&&!!v.sheenColorMap,le=Ee&&!!v.sheenRoughnessMap,ee=!!v.specularMap,Te=!!v.specularColorMap,ne=!!v.specularIntensityMap,C=Le&&!!v.transmissionMap,se=Le&&!!v.thicknessMap,Me=!!v.gradientMap,Ce=!!v.alphaMap,Ie=v.alphaTest>0,De=!!v.alphaHash,$e=!!v.extensions,Re=hi;v.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(Re=i.toneMapping);let lt=P?X.isCompressedCubeTexture?X.image[0].mipmaps:X.mipmaps:null,je={shaderID:J,shaderType:v.type,shaderName:v.name,vertexShader:ke,fragmentShader:fe,defines:v.defines,customVertexShaderID:_e,customFragmentShaderID:He,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:Z,batching:Y,batchingColor:Y&&k._colorsTexture!==null,instancing:N,instancingColor:N&&k.instanceColor!==null,instancingMorph:N&&k.morphTexture!==null,outputColorSpace:W===null?i.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:vt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:B,matcap:$,envMap:Q,envMapMode:Q&&X.mapping,envMapPMREM:P,envMapMaxLod:P?lt.length-1:null,envMapSize:P?lt[0].width:null,aoMap:z,lightMap:F,bumpMap:A,normalMap:D,displacementMap:G,emissiveMap:re,normalMapObjectSpace:D&&v.normalMapType===Vd,normalMapTangentSpace:D&&v.normalMapType===_c,packedNormalMap:D&&v.normalMapType===_c&&My(v.normalMap.format),metalnessMap:Ae,roughnessMap:Ue,anisotropy:ze,anisotropyMap:Fe,clearcoat:L,clearcoatMap:R,clearcoatNormalMap:w,clearcoatRoughnessMap:te,diffuseRoughness:ge,diffuseRoughnessMap:Pe,dispersion:Se,retroreflection:ve,iridescence:de,iridescenceMap:ye,iridescenceThicknessMap:Oe,sheen:Ee,sheenColorMap:ae,sheenRoughnessMap:le,specularMap:ee,specularColorMap:Te,specularIntensityMap:ne,transmission:Le,transmissionMap:C,thicknessMap:se,gradientMap:Me,opaque:v.transparent===!1&&v.blending===Wr&&v.alphaToCoverage===!1,alphaMap:Ce,alphaTest:Ie,alphaHash:De,combine:v.combine,mapUv:B&&d(v.map.channel),aoMapUv:z&&d(v.aoMap.channel),lightMapUv:F&&d(v.lightMap.channel),bumpMapUv:A&&d(v.bumpMap.channel),normalMapUv:D&&d(v.normalMap.channel),displacementMapUv:G&&d(v.displacementMap.channel),emissiveMapUv:re&&d(v.emissiveMap.channel),metalnessMapUv:Ae&&d(v.metalnessMap.channel),roughnessMapUv:Ue&&d(v.roughnessMap.channel),anisotropyMapUv:Fe&&d(v.anisotropyMap.channel),clearcoatMapUv:R&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:w&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:te&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Pe&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:ye&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:Oe&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:ae&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:le&&d(v.sheenRoughnessMap.channel),specularMapUv:ee&&d(v.specularMap.channel),specularColorMapUv:Te&&d(v.specularColorMap.channel),specularIntensityMapUv:ne&&d(v.specularIntensityMap.channel),transmissionMapUv:C&&d(v.transmissionMap.channel),thicknessMapUv:se&&d(v.thicknessMap.channel),alphaMapUv:Ce&&d(v.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(D||ze),vertexNormals:!!q.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!q.attributes.uv&&(B||Ce),fog:!!O,useFog:v.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||q.attributes.normal===void 0&&D===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:j,skinning:k.isSkinnedMesh===!0,hasPositionAttribute:q.attributes.position!==void 0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:be,morphTextureStride:me,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:V.filter(Ve=>Ve.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&U.length>0,shadowMapType:i.shadowMap.type,toneMapping:Re,decodeVideoTexture:B&&v.map.isVideoTexture===!0&&vt.getTransfer(v.map.colorSpace)===Nt,decodeVideoTextureEmissive:re&&v.emissiveMap.isVideoTexture===!0&&vt.getTransfer(v.emissiveMap.colorSpace)===Nt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===ci,flipSided:v.side===bn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:$e&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($e&&v.extensions.multiDraw===!0||Y)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return je.vertexUv1s=l.has(1),je.vertexUv2s=l.has(2),je.vertexUv3s=l.has(3),l.clear(),je}function x(v){let b=[];if(v.shaderID?b.push(v.shaderID):(b.push(v.customVertexShaderID),b.push(v.customFragmentShaderID)),v.defines!==void 0)for(let U in v.defines)b.push(U),b.push(v.defines[U]);return v.isRawShaderMaterial===!1&&(p(b,v),m(b,v)),b.push(v.customProgramCacheKey),b.join()}function p(v,b){v.push(b.precision),v.push(b.outputColorSpace),v.push(b.envMapMode),v.push(b.envMapPMREM),v.push(b.envMapMaxLod),v.push(b.envMapSize),v.push(b.mapUv),v.push(b.alphaMapUv),v.push(b.lightMapUv),v.push(b.aoMapUv),v.push(b.bumpMapUv),v.push(b.normalMapUv),v.push(b.displacementMapUv),v.push(b.emissiveMapUv),v.push(b.metalnessMapUv),v.push(b.roughnessMapUv),v.push(b.anisotropyMapUv),v.push(b.clearcoatMapUv),v.push(b.clearcoatNormalMapUv),v.push(b.clearcoatRoughnessMapUv),v.push(b.diffuseRoughnessMapUv),v.push(b.iridescenceMapUv),v.push(b.iridescenceThicknessMapUv),v.push(b.sheenColorMapUv),v.push(b.sheenRoughnessMapUv),v.push(b.specularMapUv),v.push(b.specularColorMapUv),v.push(b.specularIntensityMapUv),v.push(b.transmissionMapUv),v.push(b.thicknessMapUv),v.push(b.combine),v.push(b.fogExp2),v.push(b.sizeAttenuation),v.push(b.morphTargetsCount),v.push(b.numSunLights),v.push(b.numDirLights),v.push(b.numPointLights),v.push(b.numSpotLights),v.push(b.numSpotLightMaps),v.push(b.numHemiLights),v.push(b.numRectAreaLights),v.push(b.numSunLightShadows),v.push(b.numDirLightShadows),v.push(b.numPointLightShadows),v.push(b.numSpotLightShadows),v.push(b.numSpotLightShadowsWithMaps),v.push(b.numLightProbeGrids),v.push(b.shadowMapType),v.push(b.toneMapping),v.push(b.numClippingPlanes),v.push(b.numClipIntersection),v.push(b.depthPacking)}function m(v,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function _(v){let b=f[v.type],U;if(b){let I=Hi[b];U=rp.clone(I.uniforms)}else U=v.uniforms;return U}function S(v,b){let U=h.get(b);return U!==void 0?++U.usedTimes:(U=new _y(i,b,v,s),c.push(U),h.set(b,U)),U}function M(v){if(--v.usedTimes===0){let b=c.indexOf(v);c[b]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function T(v){a.remove(v)}function y(){a.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:_,acquireProgram:S,releaseProgram:M,releaseShaderCache:T,programs:c,dispose:y}}function Sy(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function wy(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Tp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Ep(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,g,x,p,m){let _=i[e];return _===void 0?(_={id:f.id,object:f,geometry:d,material:g,materialVariant:o(f),groupOrder:x,renderOrder:f.renderOrder,z:p,group:m},i[e]=_):(_.id=f.id,_.object=f,_.geometry=d,_.material=g,_.materialVariant=o(f),_.groupOrder=x,_.renderOrder=f.renderOrder,_.z=p,_.group=m),e++,_}function l(f,d,g,x,p,m,_){_.reversedDepth===!0&&(p=-p);let S=a(f,d,g,x,p,m);g.transmission>0?n.push(S):g.transparent===!0?s.push(S):t.push(S)}function c(f,d,g,x,p,m){let _=a(f,d,g,x,p,m);g.transmission>0?n.unshift(_):g.transparent===!0?s.unshift(_):t.unshift(_)}function h(f,d){t.length>1&&t.sort(f||wy),n.length>1&&n.sort(d||Tp),s.length>1&&s.sort(d||Tp)}function u(){for(let f=e,d=i.length;f<d;f++){let g=i[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function Ty(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Ep,i.set(n,[o])):s>=r.length?(o=new Ep,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Ey(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new H,color:new Be};break;case"SpotLight":t={position:new H,direction:new H,color:new Be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new H,color:new Be,distance:0,decay:0};break;case"HemisphereLight":t={direction:new H,skyColor:new Be,groundColor:new Be};break;case"RectAreaLight":t={color:new Be,position:new H,halfWidth:new H,halfHeight:new H};break}return i[e.id]=t,t}}}function Ay(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Ry=0;function Cy(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Py(i){let e=new Ey,t=Ay(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new H,r=new Ke,o=new Ke;function a(c){let h=0,u=0,f=0,d=0,g=0,x=0,p=0,m=0,_=0,S=0,M=0,T=0,y=0,v=0,b=0,U=0;c.sort(Cy);for(let k=0,V=c.length;k<V;k++){let O=c[k],q=O.color,ie=O.intensity,oe=O.distance,X=null;if(O.shadow&&O.shadow.map&&(O.shadow.map.texture.format===As?X=O.shadow.map.texture:X=O.shadow.map.depthTexture||O.shadow.map.texture),O.isAmbientLight)h+=q.r*ie,u+=q.g*ie,f+=q.b*ie;else if(O.isSunLight){let J=e.get(O);if(J.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let Z=O.shadow,ce=t.get(O);ce.shadowIntensity=Z.intensity,ce.shadowBias=Z.bias,ce.shadowNormalBias=Z.normalBias,ce.shadowRadius=Z.radius,ce.shadowMapSize.copy(Z.mapSize).multiply(Z.getFrameExtents()),n.sunShadow[g]=ce,n.sunShadowMap[g]=X;let be=Z.getViewportCount();for(let me=0;me<be;me++)n.sunShadowMatrix[x+me]=Z.getMatrix(me),n.sunShadowCascade[x+me]=Z._cascadeData[me];x+=be,g++}n.sun[d]=J,d++}else if(O.isDirectionalLight){let J=e.get(O);if(J.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let Z=O.shadow,ce=t.get(O);ce.shadowIntensity=Z.intensity,ce.shadowBias=Z.bias,ce.shadowNormalBias=Z.normalBias,ce.shadowRadius=Z.radius,ce.shadowMapSize=Z.mapSize,n.directionalShadow[p]=ce,n.directionalShadowMap[p]=X,n.directionalShadowMatrix[p]=O.shadow.matrix,T++}n.directional[p]=J,p++}else if(O.isSpotLight){let J=e.get(O);J.position.setFromMatrixPosition(O.matrixWorld),J.color.copy(q).multiplyScalar(ie),J.distance=oe,J.coneCos=Math.cos(O.angle),J.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),J.decay=O.decay,n.spot[_]=J;let Z=O.shadow;if(O.map&&(n.spotLightMap[b]=O.map,b++,Z.updateMatrices(O),O.castShadow&&U++),n.spotLightMatrix[_]=Z.matrix,O.castShadow){let ce=t.get(O);ce.shadowIntensity=Z.intensity,ce.shadowBias=Z.bias,ce.shadowNormalBias=Z.normalBias,ce.shadowRadius=Z.radius,ce.shadowMapSize=Z.mapSize,n.spotShadow[_]=ce,n.spotShadowMap[_]=X,v++}_++}else if(O.isRectAreaLight){let J=e.get(O);J.color.copy(q).multiplyScalar(ie),J.halfWidth.set(O.width*.5,0,0),J.halfHeight.set(0,O.height*.5,0),n.rectArea[S]=J,S++}else if(O.isPointLight){let J=e.get(O);if(J.color.copy(O.color).multiplyScalar(O.intensity),J.distance=O.distance,J.decay=O.decay,O.castShadow){let Z=O.shadow,ce=t.get(O);ce.shadowIntensity=Z.intensity,ce.shadowBias=Z.bias,ce.shadowNormalBias=Z.normalBias,ce.shadowRadius=Z.radius,ce.shadowMapSize=Z.mapSize,ce.shadowCameraNear=Z.camera.near,ce.shadowCameraFar=Z.camera.far,n.pointShadow[m]=ce,n.pointShadowMap[m]=X,n.pointShadowMatrix[m]=O.shadow.matrix,y++}n.point[m]=J,m++}else if(O.isHemisphereLight){let J=e.get(O);J.skyColor.copy(O.color).multiplyScalar(ie),J.groundColor.copy(O.groundColor).multiplyScalar(ie),n.hemi[M]=J,M++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ye.LTC_FLOAT_1,n.rectAreaLTC2=Ye.LTC_FLOAT_2):(n.rectAreaLTC1=Ye.LTC_HALF_1,n.rectAreaLTC2=Ye.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let I=n.hash;(I.sunLength!==d||I.directionalLength!==p||I.pointLength!==m||I.spotLength!==_||I.rectAreaLength!==S||I.hemiLength!==M||I.numSunShadows!==g||I.numDirectionalShadows!==T||I.numPointShadows!==y||I.numSpotShadows!==v||I.numSpotMaps!==b)&&(n.sun.length=d,n.directional.length=p,n.spot.length=_,n.rectArea.length=S,n.point.length=m,n.hemi.length=M,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=y,n.pointShadowMap.length=y,n.pointShadowMatrix.length=y,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+b-U,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=U,I.sunLength=d,I.directionalLength=p,I.pointLength=m,I.spotLength=_,I.rectAreaLength=S,I.hemiLength=M,I.numSunShadows=g,I.numDirectionalShadows=T,I.numPointShadows=y,I.numSpotShadows=v,I.numSpotMaps=b,n.version=Ry++)}function l(c,h){let u=0,f=0,d=0,g=0,x=0,p=0,m=h.matrixWorldInverse;for(let _=0,S=c.length;_<S;_++){let M=c[_];if(M.isSunLight){let T=n.sun[u];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(m),u++}else if(M.isDirectionalLight){let T=n.directional[f];T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),f++}else if(M.isSpotLight){let T=n.spot[g];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(m),T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),g++}else if(M.isRectAreaLight){let T=n.rectArea[x];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(m),o.identity(),r.copy(M.matrixWorld),r.premultiply(m),o.extractRotation(r),T.halfWidth.set(M.width*.5,0,0),T.halfHeight.set(0,M.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),x++}else if(M.isPointLight){let T=n.point[d];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(m),d++}else if(M.isHemisphereLight){let T=n.hemi[p];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(m),p++}}}return{setup:a,setupView:l,state:n}}function Ap(i){let e=new Py(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):t.push(u)}function a(u){n.push(u)}function l(){e.setup(t),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Iy(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Ap(i),e.set(s,[a])):r>=o.length?(a=new Ap(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Ly=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ny=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Dy=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],Uy=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],Rp=new Ke,fa=new H,gu=new H;function Fy(i,e,t){let n=new Ms,s=new we,r=new we,o=new Tt,a=new Tl,l=new El,c={},h=t.maxTextureSize,u={[Bi]:bn,[bn]:Bi,[ci]:ci},f=new kt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new we},radius:{value:4}},vertexShader:Ly,fragmentShader:Ny}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new Mt;g.setAttribute("position",new xt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new st(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Js;let m=this.type;this.render=function(y,v,b){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||y.length===0)return;this.type===bd&&(it("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Js);let U=i.getRenderTarget(),I=i.getActiveCubeFace(),k=i.getActiveMipmapLevel(),V=i.state;V.setBlending($s),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let O=m!==this.type;O&&v.traverse(function(q){q.material&&(Array.isArray(q.material)?q.material.forEach(ie=>ie.needsUpdate=!0):q.material.needsUpdate=!0)});for(let q=0,ie=y.length;q<ie;q++){let oe=y[q],X=oe.shadow;if(X===void 0){it("WebGLShadowMap:",oe,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let J=X.getFrameExtents();s.multiply(J),r.copy(X.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/J.x),s.x=r.x*J.x,X.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/J.y),s.y=r.y*J.y,X.mapSize.y=r.y));let Z=i.state.buffers.depth.getReversed();if(X.camera._reversedDepth=Z,X.map===null||O===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===Vr){if(oe.isPointLight){it("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new un(s.x,s.y,{format:As,type:Sn,minFilter:Dt,magFilter:Dt,generateMipmaps:!1}),X.map.texture.name=oe.name+".shadowMap",X.map.depthTexture=new bi(s.x,s.y,Pn),X.map.depthTexture.name=oe.name+".shadowMapDepth",X.map.depthTexture.format=li,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Gt,X.map.depthTexture.magFilter=Gt}else oe.isPointLight?(X.map=new pa(s.x),X.map.depthTexture=new Uo(s.x,ei)):(X.map=new un(s.x,s.y),X.map.depthTexture=new bi(s.x,s.y,ei)),X.map.depthTexture.name=oe.name+".shadowMap",X.map.depthTexture.format=li,this.type===Js?(X.map.depthTexture.compareFunction=Z?iu:nu,X.map.depthTexture.minFilter=Dt,X.map.depthTexture.magFilter=Dt):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Gt,X.map.depthTexture.magFilter=Gt);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==s.x||X.map.height!==s.y)&&X.map.setSize(s.x,s.y);let ce=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();oe.isPointLight!==!0&&X.updateMatrices(oe,b);let be=(X.camera.layers.mask&4294967294)!==0?X.camera.layers:b.layers;for(let me=0;me<ce;me++){let ke=X.getCamera(me);if(oe.isPointLight){let fe=X.camera,_e=X.matrix,He=oe.distance||fe.far;He!==fe.far&&(fe.far=He,fe.updateProjectionMatrix()),fa.setFromMatrixPosition(oe.matrixWorld),fe.position.copy(fa),gu.copy(fe.position),gu.add(Dy[me]),fe.up.copy(Uy[me]),fe.lookAt(gu),fe.updateMatrixWorld(),_e.makeTranslation(-fa.x,-fa.y,-fa.z),Rp.multiplyMatrices(fe.projectionMatrix,fe.matrixWorldInverse),X._frustum.setFromProjectionMatrix(Rp,fe.coordinateSystem,fe.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)i.setRenderTarget(X.map,me),i.clear();else{me===0&&(i.setRenderTarget(X.map),i.clear());let fe=X.getViewport(me);o.set(r.x*fe.x,r.y*fe.y,r.x*fe.z,r.y*fe.w),V.viewport(o)}n=X.getFrustum(me),M(v,b,ke,oe,be,this.type)}X.isPointLightShadow!==!0&&this.type===Vr&&_(X,b),X.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(U,I,k)};function _(y,v){let b=e.update(x);f.defines.VSM_SAMPLES!==y.blurSamples&&(f.defines.VSM_SAMPLES=y.blurSamples,d.defines.VSM_SAMPLES=y.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),y.mapPass===null?y.mapPass=new un(s.x,s.y,{format:As,type:Sn}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),f.uniforms.shadow_pass.value=y.map.depthTexture,f.uniforms.resolution.value.set(y.map.width,y.map.height),f.uniforms.radius.value=y.radius,i.setRenderTarget(y.mapPass),i.clear(),i.renderBufferDirect(v,null,b,f,x,null),d.uniforms.shadow_pass.value=y.mapPass.texture,d.uniforms.resolution.value.set(y.map.width,y.map.height),d.uniforms.radius.value=y.radius,i.setRenderTarget(y.map),i.clear(),i.renderBufferDirect(v,null,b,d,x,null)}function S(y,v,b,U){let I=null,k=b.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(k!==void 0)I=k;else if(I=b.isPointLight===!0?l:a,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let V=I.uuid,O=v.uuid,q=c[V];q===void 0&&(q={},c[V]=q);let ie=q[O];ie===void 0&&(ie=I.clone(),q[O]=ie,v.addEventListener("dispose",T)),I=ie}if(I.visible=v.visible,I.wireframe=v.wireframe,U===Vr?I.side=v.shadowSide!==null?v.shadowSide:v.side:I.side=v.shadowSide!==null?v.shadowSide:u[v.side],I.alphaMap=v.alphaMap,I.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,I.map=v.map,I.clipShadows=v.clipShadows,I.clippingPlanes=v.clippingPlanes,I.clipIntersection=v.clipIntersection,I.displacementMap=v.displacementMap,I.displacementScale=v.displacementScale,I.displacementBias=v.displacementBias,I.wireframeLinewidth=v.wireframeLinewidth,I.linewidth=v.linewidth,b.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let V=i.properties.get(I);V.light=b}return I}function M(y,v,b,U,I,k){if(y.visible===!1)return;if(y.layers.test(I)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&k===Vr)&&(!y.frustumCulled||y.intersectsFrustum(n))){y.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,y.matrixWorld);let q=e.update(y),ie=y.material;if(Array.isArray(ie)){let oe=q.groups;for(let X=0,J=oe.length;X<J;X++){let Z=oe[X],ce=ie[Z.materialIndex];if(ce&&ce.visible){let be=S(y,ce,U,k);y.onBeforeShadow(i,y,v,b,q,be,Z),i.renderBufferDirect(b,null,q,be,y,Z),y.onAfterShadow(i,y,v,b,q,be,Z)}}}else if(ie.visible){let oe=S(y,ie,U,k);y.onBeforeShadow(i,y,v,b,q,oe,null),i.renderBufferDirect(b,null,q,oe,y,null),y.onAfterShadow(i,y,v,b,q,oe,null)}}let O=y.children;for(let q=0,ie=O.length;q<ie;q++)M(O[q],v,b,U,I,k)}function T(y){y.target.removeEventListener("dispose",T);for(let b in c){let U=c[b],I=y.target.uuid;I in U&&(U[I].dispose(),delete U[I])}}}function Oy(i,e){function t(){let C=!1,se=new Tt,Me=null,Ce=new Tt(0,0,0,0);return{setMask:function(Ie){Me!==Ie&&!C&&(i.colorMask(Ie,Ie,Ie,Ie),Me=Ie)},setLocked:function(Ie){C=Ie},setClear:function(Ie,De,$e,Re,lt){lt===!0&&(Ie*=Re,De*=Re,$e*=Re),se.set(Ie,De,$e,Re),Ce.equals(se)===!1&&(i.clearColor(Ie,De,$e,Re),Ce.copy(se))},reset:function(){C=!1,Me=null,Ce.set(-1,0,0,0)}}}function n(){let C=!1,se=!1,Me=null,Ce=null,Ie=null;return{setReversed:function(De){if(se!==De){let $e=e.get("EXT_clip_control");De?$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.ZERO_TO_ONE_EXT):$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.NEGATIVE_ONE_TO_ONE_EXT),se=De;let Re=Ie;Ie=null,this.setClear(Re)}},getReversed:function(){return se},setTest:function(De){De?j(i.DEPTH_TEST):N(i.DEPTH_TEST)},setMask:function(De){Me!==De&&!C&&(i.depthMask(De),Me=De)},setFunc:function(De){if(se&&(De=Qd[De]),Ce!==De){switch(De){case ol:i.depthFunc(i.NEVER);break;case al:i.depthFunc(i.ALWAYS);break;case ll:i.depthFunc(i.LESS);break;case vs:i.depthFunc(i.LEQUAL);break;case cl:i.depthFunc(i.EQUAL);break;case hl:i.depthFunc(i.GEQUAL);break;case ul:i.depthFunc(i.GREATER);break;case fl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ce=De}},setLocked:function(De){C=De},setClear:function(De){Ie!==De&&(Ie=De,se&&(De=1-De),i.clearDepth(De))},reset:function(){C=!1,Me=null,Ce=null,Ie=null,se=!1}}}function s(){let C=!1,se=null,Me=null,Ce=null,Ie=null,De=null,$e=null,Re=null,lt=null;return{setTest:function(je){C||(je?j(i.STENCIL_TEST):N(i.STENCIL_TEST))},setMask:function(je){se!==je&&!C&&(i.stencilMask(je),se=je)},setFunc:function(je,Ve,ut){(Me!==je||Ce!==Ve||Ie!==ut)&&(i.stencilFunc(je,Ve,ut),Me=je,Ce=Ve,Ie=ut)},setOp:function(je,Ve,ut){(De!==je||$e!==Ve||Re!==ut)&&(i.stencilOp(je,Ve,ut),De=je,$e=Ve,Re=ut)},setLocked:function(je){C=je},setClear:function(je){lt!==je&&(i.clearStencil(je),lt=je)},reset:function(){C=!1,se=null,Me=null,Ce=null,Ie=null,De=null,$e=null,Re=null,lt=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,g=[],x=null,p=!1,m=null,_=null,S=null,M=null,T=null,y=null,v=null,b=new Be(0,0,0),U=0,I=!1,k=null,V=null,O=null,q=null,ie=null,oe=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,J=0,Z=i.getParameter(i.VERSION);Z.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(Z)[1]),X=J>=1):Z.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),X=J>=2);let ce=null,be={},me=i.getParameter(i.SCISSOR_BOX),ke=i.getParameter(i.VIEWPORT),fe=new Tt().fromArray(me),_e=new Tt().fromArray(ke);function He(C,se,Me,Ce){let Ie=new Uint8Array(4),De=i.createTexture();i.bindTexture(C,De),i.texParameteri(C,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(C,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let $e=0;$e<Me;$e++)C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY?i.texImage3D(se,0,i.RGBA,1,1,Ce,0,i.RGBA,i.UNSIGNED_BYTE,Ie):i.texImage2D(se+$e,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ie);return De}let W={};W[i.TEXTURE_2D]=He(i.TEXTURE_2D,i.TEXTURE_2D,1),W[i.TEXTURE_CUBE_MAP]=He(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),W[i.TEXTURE_2D_ARRAY]=He(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),W[i.TEXTURE_3D]=He(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),j(i.DEPTH_TEST),o.setFunc(vs),D(!1),G(Fh),j(i.CULL_FACE),F($s);function j(C){h[C]!==!0&&(i.enable(C),h[C]=!0)}function N(C){h[C]!==!1&&(i.disable(C),h[C]=!1)}function Y(C,se){return C===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===se&&f[i.READ_FRAMEBUFFER]===se?!1:(i.bindFramebuffer(i.FRAMEBUFFER,se),f[i.DRAW_FRAMEBUFFER]=se,f[i.READ_FRAMEBUFFER]=se,!0):f[C]===se?!1:(i.bindFramebuffer(C,se),f[C]=se,!0)}function B(C){return C===i.FRAMEBUFFER&&(C=i.DRAW_FRAMEBUFFER),f[C]||null}function $(C,se){let Me=g,Ce=!1;if(C){Me=d.get(se),Me===void 0&&(Me=[],d.set(se,Me));let Ie=C.textures;if(Me.length!==Ie.length||Me[0]!==i.COLOR_ATTACHMENT0){for(let De=0,$e=Ie.length;De<$e;De++)Me[De]=i.COLOR_ATTACHMENT0+De;Me.length=Ie.length,Ce=!0}}else Me[0]!==i.BACK&&(Me[0]=i.BACK,Ce=!0);Ce&&i.drawBuffers(Me)}function Q(C){return x!==C?(i.useProgram(C),x=C,!0):!1}let P={[js]:i.FUNC_ADD,[Sd]:i.FUNC_SUBTRACT,[wd]:i.FUNC_REVERSE_SUBTRACT};P[Td]=i.MIN,P[Ed]=i.MAX;let z={[ea]:i.ZERO,[qr]:i.ONE,[Ad]:i.SRC_COLOR,[Xr]:i.SRC_ALPHA,[Nd]:i.SRC_ALPHA_SATURATE,[Id]:i.DST_COLOR,[Cd]:i.DST_ALPHA,[Rd]:i.ONE_MINUS_SRC_COLOR,[Yr]:i.ONE_MINUS_SRC_ALPHA,[Ld]:i.ONE_MINUS_DST_COLOR,[Pd]:i.ONE_MINUS_DST_ALPHA,[Dd]:i.CONSTANT_COLOR,[Ud]:i.ONE_MINUS_CONSTANT_COLOR,[Fd]:i.CONSTANT_ALPHA,[Od]:i.ONE_MINUS_CONSTANT_ALPHA};function F(C,se,Me,Ce,Ie,De,$e,Re,lt,je){if(C===$s){p===!0&&(N(i.BLEND),p=!1);return}if(p===!1&&(j(i.BLEND),p=!0),C!==Qo){if(C!==m||je!==I){if((_!==js||T!==js)&&(i.blendEquation(i.FUNC_ADD),_=js,T=js),je)switch(C){case Wr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Oh:i.blendFunc(i.ONE,i.ONE);break;case Bh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case zh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:at("WebGLState: Invalid blending: ",C);break}else switch(C){case Wr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Oh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Bh:at("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case zh:at("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:at("WebGLState: Invalid blending: ",C);break}S=null,M=null,y=null,v=null,b.set(0,0,0),U=0,m=C,I=je}return}Ie=Ie||se,De=De||Me,$e=$e||Ce,(se!==_||Ie!==T)&&(i.blendEquationSeparate(P[se],P[Ie]),_=se,T=Ie),(Me!==S||Ce!==M||De!==y||$e!==v)&&(i.blendFuncSeparate(z[Me],z[Ce],z[De],z[$e]),S=Me,M=Ce,y=De,v=$e),(Re.equals(b)===!1||lt!==U)&&(i.blendColor(Re.r,Re.g,Re.b,lt),b.copy(Re),U=lt),m=C,I=!1}function A(C,se){C.side===ci?N(i.CULL_FACE):j(i.CULL_FACE);let Me=C.side===bn;se&&(Me=!Me),D(Me),C.blending===Wr&&C.transparent===!1?F($s):F(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),o.setFunc(C.depthFunc),o.setTest(C.depthTest),o.setMask(C.depthWrite),r.setMask(C.colorWrite);let Ce=C.stencilWrite;a.setTest(Ce),Ce&&(a.setMask(C.stencilWriteMask),a.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),a.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),Ae(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?j(i.SAMPLE_ALPHA_TO_COVERAGE):N(i.SAMPLE_ALPHA_TO_COVERAGE)}function D(C){k!==C&&(C?i.frontFace(i.CW):i.frontFace(i.CCW),k=C)}function G(C){C!==yd?(j(i.CULL_FACE),C!==V&&(C===Fh?i.cullFace(i.BACK):C===Md?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):N(i.CULL_FACE),V=C}function re(C){C!==O&&(X&&i.lineWidth(C),O=C)}function Ae(C,se,Me){C?(j(i.POLYGON_OFFSET_FILL),(q!==se||ie!==Me)&&(q=se,ie=Me,o.getReversed()&&(se=-se,Me=-Me),i.polygonOffset(se,Me))):N(i.POLYGON_OFFSET_FILL)}function Ue(C){C?j(i.SCISSOR_TEST):N(i.SCISSOR_TEST)}function ze(C){C===void 0&&(C=i.TEXTURE0+oe-1),ce!==C&&(i.activeTexture(C),ce=C)}function L(C,se,Me){Me===void 0&&(ce===null?Me=i.TEXTURE0+oe-1:Me=ce);let Ce=be[Me];Ce===void 0&&(Ce={type:void 0,texture:void 0},be[Me]=Ce),(Ce.type!==C||Ce.texture!==se)&&(ce!==Me&&(i.activeTexture(Me),ce=Me),i.bindTexture(C,se||W[C]),Ce.type=C,Ce.texture=se)}function ge(){let C=be[ce];C!==void 0&&C.type!==void 0&&(i.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function Se(){try{i.compressedTexImage2D(...arguments)}catch(C){at("WebGLState:",C)}}function ve(){try{i.compressedTexImage3D(...arguments)}catch(C){at("WebGLState:",C)}}function de(){try{i.texSubImage2D(...arguments)}catch(C){at("WebGLState:",C)}}function Ee(){try{i.texSubImage3D(...arguments)}catch(C){at("WebGLState:",C)}}function Le(){try{i.compressedTexSubImage2D(...arguments)}catch(C){at("WebGLState:",C)}}function Fe(){try{i.compressedTexSubImage3D(...arguments)}catch(C){at("WebGLState:",C)}}function R(){try{i.texStorage2D(...arguments)}catch(C){at("WebGLState:",C)}}function w(){try{i.texStorage3D(...arguments)}catch(C){at("WebGLState:",C)}}function te(){try{i.texImage2D(...arguments)}catch(C){at("WebGLState:",C)}}function Pe(){try{i.texImage3D(...arguments)}catch(C){at("WebGLState:",C)}}function ye(C){return u[C]!==void 0?u[C]:i.getParameter(C)}function Oe(C,se){u[C]!==se&&(i.pixelStorei(C,se),u[C]=se)}function ae(C){fe.equals(C)===!1&&(i.scissor(C.x,C.y,C.z,C.w),fe.copy(C))}function le(C){_e.equals(C)===!1&&(i.viewport(C.x,C.y,C.z,C.w),_e.copy(C))}function ee(C,se){let Me=c.get(se);Me===void 0&&(Me=new WeakMap,c.set(se,Me));let Ce=Me.get(C);Ce===void 0&&(Ce=i.getUniformBlockIndex(se,C.name),i.uniformBlockBinding(se,Ce,Ce),Me.set(C,Ce))}function Te(C,se,Me){let Ie=c.get(se).get(C);l[Ie]!==Me&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ie,Me),l[Ie]=Me)}function ne(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},ce=null,be={},f={},l={},d=new WeakMap,g=[],x=null,p=!1,m=null,_=null,S=null,M=null,T=null,y=null,v=null,b=new Be(0,0,0),U=0,I=!1,k=null,V=null,O=null,q=null,ie=null,fe.set(0,0,i.canvas.width,i.canvas.height),_e.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:j,disable:N,bindFramebuffer:Y,getBoundFramebuffer:B,drawBuffers:$,useProgram:Q,setBlending:F,setMaterial:A,setFlipSided:D,setCullFace:G,setLineWidth:re,setPolygonOffset:Ae,setScissorTest:Ue,activeTexture:ze,bindTexture:L,unbindTexture:ge,compressedTexImage2D:Se,compressedTexImage3D:ve,texImage2D:te,texImage3D:Pe,pixelStorei:Oe,getParameter:ye,updateUBOMapping:ee,uniformBlockBinding:Te,texStorage2D:R,texStorage3D:w,texSubImage2D:de,texSubImage3D:Ee,compressedTexSubImage2D:Le,compressedTexSubImage3D:Fe,scissor:ae,viewport:le,reset:ne}}function By(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new we,h=new WeakMap,u=new Set,f,d=new WeakMap,g=new Set,x=new FinalizationRegistry(R=>g.delete(R)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,w){return p?new OffscreenCanvas(R,w):Sr("canvas")}function _(R,w,te){let Pe=1,ye=Fe(R);if((ye.width>te||ye.height>te)&&(Pe=te/Math.max(ye.width,ye.height)),Pe<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let Oe=Math.floor(Pe*ye.width),ae=Math.floor(Pe*ye.height);f===void 0&&(f=m(Oe,ae));let le=w?m(Oe,ae):f;return le.width=Oe,le.height=ae,le.getContext("2d").drawImage(R,0,0,Oe,ae),it("WebGLRenderer: Texture has been resized from ("+ye.width+"x"+ye.height+") to ("+Oe+"x"+ae+")."),le}else return"data"in R&&it("WebGLRenderer: Image in DataTexture is too big ("+ye.width+"x"+ye.height+")."),R;return R}function S(R){return R.type===Pn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function M(R){i.generateMipmap(R)}function T(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(R,w,te,Pe,ye,Oe=!1){if(R!==null){if(i[R]!==void 0)return i[R];it("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let ae;Pe&&(ae=e.get("EXT_texture_norm16"),ae||it("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let le=w;if(w===i.RED&&(te===i.FLOAT&&(le=i.R32F),te===i.HALF_FLOAT&&(le=i.R16F),te===i.UNSIGNED_BYTE&&(le=i.R8),te===i.UNSIGNED_SHORT&&ae&&(le=ae.R16_EXT),te===i.SHORT&&ae&&(le=ae.R16_SNORM_EXT)),w===i.RED_INTEGER&&(te===i.UNSIGNED_BYTE&&(le=i.R8UI),te===i.UNSIGNED_SHORT&&(le=i.R16UI),te===i.UNSIGNED_INT&&(le=i.R32UI),te===i.BYTE&&(le=i.R8I),te===i.SHORT&&(le=i.R16I),te===i.INT&&(le=i.R32I)),w===i.RG&&(te===i.FLOAT&&(le=i.RG32F),te===i.HALF_FLOAT&&(le=i.RG16F),te===i.UNSIGNED_BYTE&&(le=i.RG8),te===i.UNSIGNED_SHORT&&ae&&(le=ae.RG16_EXT),te===i.SHORT&&ae&&(le=ae.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(te===i.UNSIGNED_BYTE&&(le=i.RG8UI),te===i.UNSIGNED_SHORT&&(le=i.RG16UI),te===i.UNSIGNED_INT&&(le=i.RG32UI),te===i.BYTE&&(le=i.RG8I),te===i.SHORT&&(le=i.RG16I),te===i.INT&&(le=i.RG32I)),w===i.RGB_INTEGER&&(te===i.UNSIGNED_BYTE&&(le=i.RGB8UI),te===i.UNSIGNED_SHORT&&(le=i.RGB16UI),te===i.UNSIGNED_INT&&(le=i.RGB32UI),te===i.BYTE&&(le=i.RGB8I),te===i.SHORT&&(le=i.RGB16I),te===i.INT&&(le=i.RGB32I)),w===i.RGBA_INTEGER&&(te===i.UNSIGNED_BYTE&&(le=i.RGBA8UI),te===i.UNSIGNED_SHORT&&(le=i.RGBA16UI),te===i.UNSIGNED_INT&&(le=i.RGBA32UI),te===i.BYTE&&(le=i.RGBA8I),te===i.SHORT&&(le=i.RGBA16I),te===i.INT&&(le=i.RGBA32I)),w===i.RGB&&(te===i.UNSIGNED_SHORT&&ae&&(le=ae.RGB16_EXT),te===i.SHORT&&ae&&(le=ae.RGB16_SNORM_EXT),te===i.UNSIGNED_INT_5_9_9_9_REV&&(le=i.RGB9_E5),te===i.UNSIGNED_INT_10F_11F_11F_REV&&(le=i.R11F_G11F_B10F)),w===i.RGBA){let ee=Oe?To:vt.getTransfer(ye);te===i.FLOAT&&(le=i.RGBA32F),te===i.HALF_FLOAT&&(le=i.RGBA16F),te===i.UNSIGNED_BYTE&&(le=ee===Nt?i.SRGB8_ALPHA8:i.RGBA8),te===i.UNSIGNED_SHORT&&ae&&(le=ae.RGBA16_EXT),te===i.SHORT&&ae&&(le=ae.RGBA16_SNORM_EXT),te===i.UNSIGNED_SHORT_4_4_4_4&&(le=i.RGBA4),te===i.UNSIGNED_SHORT_5_5_5_1&&(le=i.RGB5_A1)}return(le===i.R16F||le===i.R32F||le===i.RG16F||le===i.RG32F||le===i.RGBA16F||le===i.RGBA32F)&&e.get("EXT_color_buffer_float"),le}function v(R,w){let te;return R?w===null||w===ei||w===Qs?te=i.DEPTH24_STENCIL8:w===Pn?te=i.DEPTH32F_STENCIL8:w===Kr&&(te=i.DEPTH24_STENCIL8,it("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===ei||w===Qs?te=i.DEPTH_COMPONENT24:w===Pn?te=i.DEPTH_COMPONENT32F:w===Kr&&(te=i.DEPTH_COMPONENT16),te}function b(R,w){return S(R)===!0||R.isFramebufferTexture&&R.minFilter!==Gt&&R.minFilter!==Dt?Math.log2(Math.max(w.width,w.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?w.mipmaps.length:1}function U(R){let w=new WeakRef(R);n.get(R).__ref=w,g.add(w),x.register(R,w,w)}function I(R){let w=n.get(R).__ref;w!==void 0&&(g.delete(w),x.unregister(w))}function k(R){O(R.target)}function V(R){q(R.target)}function O(R){R.removeEventListener("dispose",k),I(R),oe(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&u.delete(R)}function q(R){R.removeEventListener("dispose",V),I(R),J(R)}function ie(){for(let R of g){let w=R.deref();w!==void 0&&(w.isRenderTarget===!0?q(w):O(w))}g.clear(),u.clear()}function oe(R){let w=n.get(R);if(w.__webglInit===void 0)return;let te=R.source,Pe=d.get(te);if(Pe){let ye=Pe[w.__cacheKey];ye.usedTimes--,ye.usedTimes===0&&X(R),Object.keys(Pe).length===0&&d.delete(te)}n.remove(R)}function X(R){let w=n.get(R);i.deleteTexture(w.__webglTexture);let te=R.source,Pe=d.get(te);delete Pe[w.__cacheKey],o.memory.textures--}function J(R){let w=n.get(R);w.__depthDisposeCallback&&w.__depthDisposeCallback();let te=R.depthTexture;if(te&&te.renderTarget===R&&O(te),R.isWebGLCubeRenderTarget)for(let ye=0;ye<6;ye++){if(Array.isArray(w.__webglFramebuffer[ye]))for(let Oe=0;Oe<w.__webglFramebuffer[ye].length;Oe++)i.deleteFramebuffer(w.__webglFramebuffer[ye][Oe]);else i.deleteFramebuffer(w.__webglFramebuffer[ye]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[ye])}else{if(Array.isArray(w.__webglFramebuffer))for(let ye=0;ye<w.__webglFramebuffer.length;ye++)i.deleteFramebuffer(w.__webglFramebuffer[ye]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ye=0;ye<w.__webglColorRenderbuffer.length;ye++)w.__webglColorRenderbuffer[ye]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[ye]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let Pe=R.textures;for(let ye=0,Oe=Pe.length;ye<Oe;ye++){let ae=n.get(Pe[ye]);ae.__webglTexture&&(i.deleteTexture(ae.__webglTexture),o.memory.textures--),n.remove(Pe[ye])}n.remove(R)}let Z=0;function ce(){Z=0}function be(){return Z}function me(R){Z=R}function ke(){let R=Z;return R>=s.maxTextures&&it("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),Z+=1,R}function fe(R){let w=[];return w.push(R.wrapS),w.push(R.wrapT),w.push(R.wrapR||0),w.push(R.magFilter),w.push(R.minFilter),w.push(R.anisotropy),w.push(R.internalFormat),w.push(R.format),w.push(R.type),w.push(R.generateMipmaps),w.push(R.mipmapsAutoUpdate),w.push(R.premultiplyAlpha),w.push(R.flipY),w.push(R.unpackAlignment),w.push(R.colorSpace),w.join()}function _e(R,w){let te=n.get(R);if(R.isVideoTexture&&Ee(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&te.__version!==R.version){let Pe=R.image;if(Pe===null)it("WebGLRenderer: Texture marked for update but no image data found.");else if(Pe.complete===!1)it("WebGLRenderer: Texture marked for update but image is incomplete");else{F(te,R,w);return}}else R.isExternalTexture&&(te.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,te.__webglTexture,i.TEXTURE0+w)}function He(R,w){let te=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&te.__version!==R.version){F(te,R,w);return}else R.isExternalTexture&&(te.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,te.__webglTexture,i.TEXTURE0+w)}function W(R,w){let te=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&te.__version!==R.version){F(te,R,w);return}t.bindTexture(i.TEXTURE_3D,te.__webglTexture,i.TEXTURE0+w)}function j(R,w){let te=n.get(R);if(R.version>0&&te.__version!==R.version){A(te,R,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,te.__webglTexture,i.TEXTURE0+w)}let N={[ai]:i.REPEAT,[Hn]:i.CLAMP_TO_EDGE,[Mr]:i.MIRRORED_REPEAT},Y={[Gt]:i.NEAREST,[Zr]:i.NEAREST_MIPMAP_NEAREST,[ia]:i.NEAREST_MIPMAP_LINEAR,[Dt]:i.LINEAR,[Ul]:i.LINEAR_MIPMAP_NEAREST,[ui]:i.LINEAR_MIPMAP_LINEAR},B={[qd]:i.NEVER,[su]:i.ALWAYS,[Xd]:i.LESS,[nu]:i.LEQUAL,[Yd]:i.EQUAL,[iu]:i.GEQUAL,[Zd]:i.GREATER,[Kd]:i.NOTEQUAL};function $(R,w){let te=w.magFilter,Pe=w.minFilter;if(w.type===Pn&&w.format!==li&&w.format!==zi&&e.has("OES_texture_float_linear")===!1&&((te!==Gt||Pe!==Gt&&Pe!==Zr)&&oi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),te=Gt,Pe=Pe!==Gt&&Pe!==Dt&&w.mipmaps.length>0?Zr:Gt),i.texParameteri(R,i.TEXTURE_WRAP_S,N[w.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,N[w.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,N[w.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,Y[te]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,Y[Pe]),w.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,B[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Gt||w.minFilter!==ia&&w.minFilter!==ui||w.type===Pn&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let ye=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,ye.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Q(R,w){let te=!1;R.__webglInit===void 0&&(R.__webglInit=!0,w.addEventListener("dispose",k),U(w));let Pe=w.source,ye=d.get(Pe);ye===void 0&&(ye={},d.set(Pe,ye));let Oe=fe(w);if(Oe!==R.__cacheKey){ye[Oe]===void 0&&(ye[Oe]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,te=!0),ye[Oe].usedTimes++;let ae=ye[R.__cacheKey];ae!==void 0&&(ye[R.__cacheKey].usedTimes--,ae.usedTimes===0&&X(w)),R.__cacheKey=Oe,R.__webglTexture=ye[Oe].texture}return te}function P(R,w,te){return Math.floor(Math.floor(R/te)/w)}function z(R,w,te,Pe){let Oe=R.updateRanges;if(Oe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,te,Pe,w.data);else{Oe.sort((ne,C)=>ne.start-C.start);let ae=0;for(let ne=1;ne<Oe.length;ne++){let C=Oe[ae],se=Oe[ne],Me=C.start+C.count,Ce=P(se.start,w.width,4),Ie=P(C.start,w.width,4);se.start<=Me+1&&Ce===Ie&&P(se.start+se.count-1,w.width,4)===Ce?C.count=Math.max(C.count,se.start+se.count-C.start):(++ae,Oe[ae]=se)}Oe.length=ae+1;let le=t.getParameter(i.UNPACK_ROW_LENGTH),ee=t.getParameter(i.UNPACK_SKIP_PIXELS),Te=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let ne=0,C=Oe.length;ne<C;ne++){let se=Oe[ne],Me=Math.floor(se.start/4),Ce=Math.ceil(se.count/4),Ie=Me%w.width,De=Math.floor(Me/w.width),$e=Ce,Re=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ie),t.pixelStorei(i.UNPACK_SKIP_ROWS,De),t.texSubImage2D(i.TEXTURE_2D,0,Ie,De,$e,Re,te,Pe,w.data)}R.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,le),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ee),t.pixelStorei(i.UNPACK_SKIP_ROWS,Te)}}function F(R,w,te){let Pe=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(Pe=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(Pe=i.TEXTURE_3D);let ye=Q(R,w),Oe=w.source;t.bindTexture(Pe,R.__webglTexture,i.TEXTURE0+te);let ae=n.get(Oe);if(Oe.version!==ae.__version||ye===!0){if(t.activeTexture(i.TEXTURE0+te),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let Re=vt.getPrimaries(vt.workingColorSpace),lt=w.colorSpace===wi?null:vt.getPrimaries(w.colorSpace),je=w.colorSpace===wi||Re===lt?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,je)}t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let ee=_(w.image,!1,s.maxTextureSize);ee=Le(w,ee);let Te=r.convert(w.format,w.colorSpace),ne=r.convert(w.type),C=y(w.internalFormat,Te,ne,w.normalized,w.colorSpace,w.isVideoTexture);$(Pe,w);let se,Me=w.mipmaps,Ce=w.isVideoTexture!==!0,Ie=ae.__version===void 0||ye===!0,De=Oe.dataReady,$e=b(w,ee);if(w.isDepthTexture)C=v(w.format===zi,w.type),Ie&&(Ce?t.texStorage2D(i.TEXTURE_2D,1,C,ee.width,ee.height):t.texImage2D(i.TEXTURE_2D,0,C,ee.width,ee.height,0,Te,ne,null));else if(w.isDataTexture)if(Me.length>0){Ce&&Ie&&t.texStorage2D(i.TEXTURE_2D,$e,C,Me[0].width,Me[0].height);for(let Re=0,lt=Me.length;Re<lt;Re++)se=Me[Re],Ce?De&&t.texSubImage2D(i.TEXTURE_2D,Re,0,0,se.width,se.height,Te,ne,se.data):t.texImage2D(i.TEXTURE_2D,Re,C,se.width,se.height,0,Te,ne,se.data);w.generateMipmaps=!1}else Ce?(Ie&&t.texStorage2D(i.TEXTURE_2D,$e,C,ee.width,ee.height),De&&z(w,ee,Te,ne)):t.texImage2D(i.TEXTURE_2D,0,C,ee.width,ee.height,0,Te,ne,ee.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Ce&&Ie&&t.texStorage3D(i.TEXTURE_2D_ARRAY,$e,C,Me[0].width,Me[0].height,ee.depth);for(let Re=0,lt=Me.length;Re<lt;Re++)if(se=Me[Re],w.format!==fi)if(Te!==null)if(Ce){if(De)if(w.layerUpdates.size>0){let je=pu(se.width,se.height,w.format,w.type);for(let Ve of w.layerUpdates){let ut=se.data.subarray(Ve*je/se.data.BYTES_PER_ELEMENT,(Ve+1)*je/se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Re,0,0,Ve,se.width,se.height,1,Te,ut)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Re,0,0,0,se.width,se.height,ee.depth,Te,se.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Re,C,se.width,se.height,ee.depth,0,se.data,0,0);else it("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ce?De&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Re,0,0,0,se.width,se.height,ee.depth,Te,ne,se.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Re,C,se.width,se.height,ee.depth,0,Te,ne,se.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{Ce&&Ie&&t.texStorage2D(i.TEXTURE_2D,$e,C,Me[0].width,Me[0].height);for(let Re=0,lt=Me.length;Re<lt;Re++)se=Me[Re],w.format!==fi?Te!==null?Ce?De&&t.compressedTexSubImage2D(i.TEXTURE_2D,Re,0,0,se.width,se.height,Te,se.data):t.compressedTexImage2D(i.TEXTURE_2D,Re,C,se.width,se.height,0,se.data):it("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ce?De&&t.texSubImage2D(i.TEXTURE_2D,Re,0,0,se.width,se.height,Te,ne,se.data):t.texImage2D(i.TEXTURE_2D,Re,C,se.width,se.height,0,Te,ne,se.data)}else if(w.isDataArrayTexture)if(Ce){if(Ie&&t.texStorage3D(i.TEXTURE_2D_ARRAY,$e,C,ee.width,ee.height,ee.depth),De)if(w.layerUpdates.size>0){let Re=pu(ee.width,ee.height,w.format,w.type);for(let lt of w.layerUpdates){let je=ee.data.subarray(lt*Re/ee.data.BYTES_PER_ELEMENT,(lt+1)*Re/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,lt,ee.width,ee.height,1,Te,ne,je)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,Te,ne,ee.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,C,ee.width,ee.height,ee.depth,0,Te,ne,ee.data);else if(w.isData3DTexture)Ce?(Ie&&t.texStorage3D(i.TEXTURE_3D,$e,C,ee.width,ee.height,ee.depth),De&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,Te,ne,ee.data)):t.texImage3D(i.TEXTURE_3D,0,C,ee.width,ee.height,ee.depth,0,Te,ne,ee.data);else if(w.isFramebufferTexture){if(Ie)if(Ce)t.texStorage2D(i.TEXTURE_2D,$e,C,ee.width,ee.height);else{let Re=ee.width,lt=ee.height;for(let je=0;je<$e;je++)t.texImage2D(i.TEXTURE_2D,je,C,Re,lt,0,Te,ne,null),Re>>=1,lt>>=1}}else if(w.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let Re=i.canvas;if(Re.getAttribute("content")!=="drawable"&&Re.setAttribute("content","drawable"),ee.hasAttribute("drawable")||ee.setAttribute("drawable",""),ee.parentNode!==Re){Re.appendChild(ee),u.add(w),Re.onpaint=ut=>{let nn=ut.changedElements;for(let Nn of u)nn.includes(Nn.image)&&(Nn.needsUpdate=!0)},Re.requestPaint();return}let lt;try{lt=Re.getElementImageDefaultSize(ee)}catch(ut){if(ut.name!=="InvalidStateError")throw ut;Re.requestPaint();return}let je=Math.ceil(lt.width),Ve=Math.ceil(lt.height);if(je===0||Ve===0)return;(Ie||R.__width!==je||R.__height!==Ve)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,je,Ve,0,i.RGBA,i.UNSIGNED_BYTE,null),R.__width=je,R.__height=Ve),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ee,{width:je,height:Ve}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Me.length>0){if(Ce&&Ie){let Re=Fe(Me[0]);t.texStorage2D(i.TEXTURE_2D,$e,C,Re.width,Re.height)}for(let Re=0,lt=Me.length;Re<lt;Re++)se=Me[Re],Ce?De&&t.texSubImage2D(i.TEXTURE_2D,Re,0,0,Te,ne,se):t.texImage2D(i.TEXTURE_2D,Re,C,Te,ne,se);w.generateMipmaps=!1}else if(Ce){if(Ie){let Re=Fe(ee);t.texStorage2D(i.TEXTURE_2D,$e,C,Re.width,Re.height)}De&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Te,ne,ee)}else t.texImage2D(i.TEXTURE_2D,0,C,Te,ne,ee);S(w)&&w.mipmapsAutoUpdate===!0&&M(Pe),ae.__version=Oe.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function A(R,w,te){if(w.image.length!==6)return;let Pe=Q(R,w),ye=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+te);let Oe=n.get(ye);if(ye.version!==Oe.__version||Pe===!0){t.activeTexture(i.TEXTURE0+te);let ae=vt.getPrimaries(vt.workingColorSpace),le=w.colorSpace===wi?null:vt.getPrimaries(w.colorSpace),ee=w.colorSpace===wi||ae===le?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let Te=w.isCompressedTexture||w.image[0].isCompressedTexture,ne=w.image[0]&&w.image[0].isDataTexture,C=[];for(let Ve=0;Ve<6;Ve++)!Te&&!ne?C[Ve]=_(w.image[Ve],!0,s.maxCubemapSize):C[Ve]=ne?w.image[Ve].image:w.image[Ve],C[Ve]=Le(w,C[Ve]);let se=C[0],Me=r.convert(w.format,w.colorSpace),Ce=r.convert(w.type),Ie=y(w.internalFormat,Me,Ce,w.normalized,w.colorSpace),De=w.isVideoTexture!==!0,$e=Oe.__version===void 0||Pe===!0,Re=ye.dataReady,lt=b(w,se);$(i.TEXTURE_CUBE_MAP,w);let je;if(w.isDepthTexture){if(Ie=v(w.format===zi,w.type),$e)if(De)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ie,se.width,se.height);else for(let Ve=0;Ve<6;Ve++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,0,Ie,se.width,se.height,0,Me,Ce,null)}else if(Te){De&&$e&&t.texStorage2D(i.TEXTURE_CUBE_MAP,lt,Ie,se.width,se.height);for(let Ve=0;Ve<6;Ve++){je=C[Ve].mipmaps;for(let ut=0;ut<je.length;ut++){let nn=je[ut];w.format!==fi?Me!==null?De?Re&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,ut,0,0,nn.width,nn.height,Me,nn.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,ut,Ie,nn.width,nn.height,0,nn.data):it("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):De?Re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,ut,0,0,nn.width,nn.height,Me,Ce,nn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,ut,Ie,nn.width,nn.height,0,Me,Ce,nn.data)}}}else{if(je=w.mipmaps,De&&$e){je.length>0&&lt++;let Ve=Fe(C[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,lt,Ie,Ve.width,Ve.height)}for(let Ve=0;Ve<6;Ve++)if(ne){De?Re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,0,0,0,C[Ve].width,C[Ve].height,Me,Ce,C[Ve].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,0,Ie,C[Ve].width,C[Ve].height,0,Me,Ce,C[Ve].data);for(let ut=0;ut<je.length;ut++){let Nn=je[ut].image[Ve].image;De?Re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,ut+1,0,0,Nn.width,Nn.height,Me,Ce,Nn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,ut+1,Ie,Nn.width,Nn.height,0,Me,Ce,Nn.data)}}else{De?Re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,0,0,0,Me,Ce,C[Ve]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,0,Ie,Me,Ce,C[Ve]);for(let ut=0;ut<je.length;ut++){let nn=je[ut];De?Re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,ut+1,0,0,Me,Ce,nn.image[Ve]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,ut+1,Ie,Me,Ce,nn.image[Ve])}}}S(w)&&w.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),Oe.__version=ye.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function D(R,w,te,Pe,ye,Oe){let ae=r.convert(te.format,te.colorSpace),le=r.convert(te.type),ee=y(te.internalFormat,ae,le,te.normalized,te.colorSpace),Te=n.get(w),ne=n.get(te);if(ne.__renderTarget=w,!Te.__hasExternalTextures){let C=Math.max(1,w.width>>Oe),se=Math.max(1,w.height>>Oe);ye===i.TEXTURE_3D||ye===i.TEXTURE_2D_ARRAY?t.texImage3D(ye,Oe,ee,C,se,w.depth,0,ae,le,null):t.texImage2D(ye,Oe,ee,C,se,0,ae,le,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),de(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Pe,ye,ne.__webglTexture,0,ve(w)):(ye===i.TEXTURE_2D||ye>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ye<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Pe,ye,ne.__webglTexture,Oe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function G(R,w,te){if(i.bindRenderbuffer(i.RENDERBUFFER,R),w.depthBuffer){let Pe=w.depthTexture,ye=Pe&&Pe.isDepthTexture?Pe.type:null,Oe=v(w.stencilBuffer,ye),ae=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;de(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ve(w),Oe,w.width,w.height):te?i.renderbufferStorageMultisample(i.RENDERBUFFER,ve(w),Oe,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Oe,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,R)}else{let Pe=w.textures;for(let ye=0;ye<Pe.length;ye++){let Oe=Pe[ye],ae=r.convert(Oe.format,Oe.colorSpace),le=r.convert(Oe.type),ee=y(Oe.internalFormat,ae,le,Oe.normalized,Oe.colorSpace);de(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ve(w),ee,w.width,w.height):te?i.renderbufferStorageMultisample(i.RENDERBUFFER,ve(w),ee,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,ee,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function re(R,w,te){let Pe=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ye=n.get(w.depthTexture);ye.__renderTarget=w;let Oe=Pe?w.depthTexture.image[0]:w.depthTexture.image;(!ye.__webglTexture||Oe.width!==w.width||Oe.height!==w.height)&&(Oe.width=w.width,Oe.height=w.height,w.depthTexture.needsUpdate=!0),Pe?j(w.depthTexture,0):_e(w.depthTexture,0);let ae=ye.__webglTexture,le=ve(w),ee=Pe?i.TEXTURE_CUBE_MAP_POSITIVE_X+te:i.TEXTURE_2D,Te=w.depthTexture.format===zi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===li)de(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Te,ee,ae,0,le):i.framebufferTexture2D(i.FRAMEBUFFER,Te,ee,ae,0);else if(w.depthTexture.format===zi)de(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Te,ee,ae,0,le):i.framebufferTexture2D(i.FRAMEBUFFER,Te,ee,ae,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ae(R){let w=n.get(R),te=R.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==R.depthTexture){let Pe=R.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),Pe){let ye=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,Pe.removeEventListener("dispose",ye)};Pe.addEventListener("dispose",ye),w.__depthDisposeCallback=ye}w.__boundDepthTexture=Pe}if(R.depthTexture&&!w.__autoAllocateDepthBuffer)if(te)for(let Pe=0;Pe<6;Pe++)re(w.__webglFramebuffer[Pe],R,Pe);else R.texture.mipmaps.length>0?re(w.__webglFramebuffer[0],R,0):re(w.__webglFramebuffer,R,0);else if(te){w.__webglDepthbuffer=[];for(let Pe=0;Pe<6;Pe++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[Pe]),w.__webglDepthbuffer[Pe]===void 0)w.__webglDepthbuffer[Pe]=i.createRenderbuffer(),G(w.__webglDepthbuffer[Pe],R,!1);else{let ye=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Oe=w.__webglDepthbuffer[Pe];i.bindRenderbuffer(i.RENDERBUFFER,Oe),i.framebufferRenderbuffer(i.FRAMEBUFFER,ye,i.RENDERBUFFER,Oe)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),G(w.__webglDepthbuffer,R,!1);else{let ye=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Oe=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Oe),i.framebufferRenderbuffer(i.FRAMEBUFFER,ye,i.RENDERBUFFER,Oe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ue(R,w,te){let Pe=n.get(R);w!==void 0&&D(Pe.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),te!==void 0&&Ae(R)}function ze(R){let w=R.texture,te=n.get(R),Pe=n.get(w);R.addEventListener("dispose",V),U(R);let ye=R.textures,Oe=R.isWebGLCubeRenderTarget===!0,ae=ye.length>1;if(ae||(Pe.__webglTexture===void 0&&(Pe.__webglTexture=i.createTexture()),Pe.__version=w.version,o.memory.textures++),Oe){te.__webglFramebuffer=[];for(let le=0;le<6;le++)if(w.mipmaps.length>0){te.__webglFramebuffer[le]=[];for(let ee=0;ee<w.mipmaps.length;ee++)te.__webglFramebuffer[le][ee]=i.createFramebuffer()}else te.__webglFramebuffer[le]=i.createFramebuffer()}else{if(w.mipmaps.length>0){te.__webglFramebuffer=[];for(let le=0;le<w.mipmaps.length;le++)te.__webglFramebuffer[le]=i.createFramebuffer()}else te.__webglFramebuffer=i.createFramebuffer();if(ae)for(let le=0,ee=ye.length;le<ee;le++){let Te=n.get(ye[le]);Te.__webglTexture===void 0&&(Te.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&de(R)===!1){te.__webglMultisampledFramebuffer=i.createFramebuffer(),te.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,te.__webglMultisampledFramebuffer);for(let le=0;le<ye.length;le++){let ee=ye[le];te.__webglColorRenderbuffer[le]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,te.__webglColorRenderbuffer[le]);let Te=r.convert(ee.format,ee.colorSpace),ne=r.convert(ee.type),C=y(ee.internalFormat,Te,ne,ee.normalized,ee.colorSpace,R.isXRRenderTarget===!0),se=ve(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,se,C,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+le,i.RENDERBUFFER,te.__webglColorRenderbuffer[le])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(te.__webglDepthRenderbuffer=i.createRenderbuffer(),G(te.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Oe){t.bindTexture(i.TEXTURE_CUBE_MAP,Pe.__webglTexture),$(i.TEXTURE_CUBE_MAP,w);for(let le=0;le<6;le++)if(w.mipmaps.length>0)for(let ee=0;ee<w.mipmaps.length;ee++)D(te.__webglFramebuffer[le][ee],R,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+le,ee);else D(te.__webglFramebuffer[le],R,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0);S(w)?M(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(ae){for(let le=0,ee=ye.length;le<ee;le++){let Te=ye[le],ne=n.get(Te),C=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(C=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(C,ne.__webglTexture),$(C,Te),D(te.__webglFramebuffer,R,Te,i.COLOR_ATTACHMENT0+le,C,0),S(Te)&&M(C)}t.unbindTexture()}else{let le=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(le=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(le,Pe.__webglTexture),$(le,w),w.mipmaps.length>0)for(let ee=0;ee<w.mipmaps.length;ee++)D(te.__webglFramebuffer[ee],R,w,i.COLOR_ATTACHMENT0,le,ee);else D(te.__webglFramebuffer,R,w,i.COLOR_ATTACHMENT0,le,0);S(w)?M(le):w.mipmaps.length>0&&i.texParameteri(le,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&Ae(R)}function L(R){let w=R.textures;for(let te=0,Pe=w.length;te<Pe;te++){let ye=w[te];if(S(ye)&&ye.mipmapsAutoUpdate===!0){let Oe=T(R),ae=n.get(ye).__webglTexture;t.bindTexture(Oe,ae),M(Oe),t.unbindTexture()}}}let ge=[];function Se(R){if(R.samples>0){if(de(R)===!1){let w=R.textures,te=R.width,Pe=R.height,ye=i.COLOR_BUFFER_BIT,Oe=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=n.get(R),le=w.length>1;if(le)for(let Te=0;Te<w.length;Te++)t.bindFramebuffer(i.FRAMEBUFFER,ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ae.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ae.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ae.__webglFramebuffer);for(let Te=0;Te<w.length;Te++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ye|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ye|=i.STENCIL_BUFFER_BIT)),le){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ae.__webglColorRenderbuffer[Te]);let ne=n.get(w[Te]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ne,0)}i.blitFramebuffer(0,0,te,Pe,0,0,te,Pe,ye,i.NEAREST),l===!0&&(ge.length=0,ge.push(i.COLOR_ATTACHMENT0+Te),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&ge.push(Oe),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ge))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),le)for(let Te=0;Te<w.length;Te++){t.bindFramebuffer(i.FRAMEBUFFER,ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.RENDERBUFFER,ae.__webglColorRenderbuffer[Te]);let ne=n.get(w[Te]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.TEXTURE_2D,ne,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ae.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let w=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function ve(R){return Math.min(s.maxSamples,R.samples)}function de(R){let w=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Ee(R){let w=o.render.frame;h.get(R)!==w&&(h.set(R,w),R.update())}function Le(R,w){let te=R.colorSpace,Pe=R.format,ye=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||te!==Fn&&te!==wi&&(vt.getTransfer(te)===Nt?(Pe!==fi||ye!==Yn)&&it("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):at("WebGLTextures: Unsupported texture color space:",te)),w}function Fe(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=ke,this.resetTextureUnits=ce,this.getTextureUnits=be,this.setTextureUnits=me,this.setTexture2D=_e,this.setTexture2DArray=He,this.setTexture3D=W,this.setTextureCube=j,this.rebindTextures=Ue,this.setupRenderTarget=ze,this.updateRenderTargetMipmap=L,this.updateMultisampleRenderTarget=Se,this.setupDepthRenderbuffer=Ae,this.setupFrameBufferTexture=D,this.useMultisampledRTT=de,this.dispose=ie}function zy(i,e){function t(n,s=wi){let r,o=vt.getTransfer(s);if(n===Yn)return i.UNSIGNED_BYTE;if(n===Ol)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Bl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===$h)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===jh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Kh)return i.BYTE;if(n===Jh)return i.SHORT;if(n===Kr)return i.UNSIGNED_SHORT;if(n===Fl)return i.INT;if(n===ei)return i.UNSIGNED_INT;if(n===Pn)return i.FLOAT;if(n===Sn)return i.HALF_FLOAT;if(n===Qh)return i.ALPHA;if(n===eu)return i.RGB;if(n===fi)return i.RGBA;if(n===li)return i.DEPTH_COMPONENT;if(n===zi)return i.DEPTH_STENCIL;if(n===zl)return i.RED;if(n===kl)return i.RED_INTEGER;if(n===As)return i.RG;if(n===Hl)return i.RG_INTEGER;if(n===Gl)return i.RGBA_INTEGER;if(n===sa||n===ra||n===oa||n===aa)if(o===Nt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===sa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===sa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ra)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===oa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===aa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Vl||n===Wl||n===ql||n===Xl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Vl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Wl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ql)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Xl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Yl||n===Zl||n===Kl||n===Jl||n===$l||n===la||n===jl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Yl||n===Zl)return o===Nt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Kl)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Jl)return r.COMPRESSED_R11_EAC;if(n===$l)return r.COMPRESSED_SIGNED_R11_EAC;if(n===la)return r.COMPRESSED_RG11_EAC;if(n===jl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ql||n===ec||n===tc||n===nc||n===ic||n===sc||n===rc||n===oc||n===ac||n===lc||n===cc||n===hc||n===uc||n===fc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ql)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ec)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===tc)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===nc)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ic)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===sc)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===rc)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===oc)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ac)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===lc)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===cc)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===hc)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===uc)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===fc)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===dc||n===pc||n===mc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===dc)return o===Nt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===pc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===mc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===gc||n===xc||n===ca||n===vc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===gc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===xc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ca)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===vc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Qs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var ky=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Hy=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,wu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Fo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new kt({vertexShader:ky,fragmentShader:Hy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new st(new Jt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Tu=class extends Li{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null,x=typeof XRWebGLBinding<"u",p=new wu,m={},_=t.getContextAttributes(),S=null,M=null,T=[],y=[],v=new we,b=null,U=null,I=new sn;I.viewport=new Tt;let k=new sn;k.viewport=new Tt;let V=[I,k],O=new Dl,q=null,ie=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(fe){let _e=T[fe];return _e===void 0&&(_e=new Ar,T[fe]=_e),_e.getTargetRaySpace()},this.getControllerGrip=function(fe){let _e=T[fe];return _e===void 0&&(_e=new Ar,T[fe]=_e),_e.getGripSpace()},this.getHand=function(fe){let _e=T[fe];return _e===void 0&&(_e=new Ar,T[fe]=_e),_e.getHandSpace()};function oe(fe){let _e=y.indexOf(fe.inputSource);if(_e===-1)return;let He=T[_e];He!==void 0&&(He.update(fe.inputSource,fe.frame,c||o),He.dispatchEvent({type:fe.type,data:fe.inputSource}))}function X(){s.removeEventListener("select",oe),s.removeEventListener("selectstart",oe),s.removeEventListener("selectend",oe),s.removeEventListener("squeeze",oe),s.removeEventListener("squeezestart",oe),s.removeEventListener("squeezeend",oe),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",J);for(let fe=0;fe<T.length;fe++){let _e=y[fe];_e!==null&&(y[fe]=null,T[fe].disconnect(_e))}q=null,ie=null,p.reset();for(let fe in m)delete m[fe];if(e.setRenderTarget(S),d=null,f=null,u=null,s=null,M=null,ke.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(v.width,v.height,!1),U!==null){let fe=U.camera;fe.fov=U.fov,fe.zoom=U.zoom,fe.updateProjectionMatrix(),U=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(fe){r=fe,n.isPresenting===!0&&it("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(fe){a=fe,n.isPresenting===!0&&it("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(fe){c=fe},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(fe){if(s=fe,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",oe),s.addEventListener("selectstart",oe),s.addEventListener("selectend",oe),s.addEventListener("squeeze",oe),s.addEventListener("squeezestart",oe),s.addEventListener("squeezeend",oe),s.addEventListener("end",X),s.addEventListener("inputsourceschange",J),_.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let He=null,W=null,j=null;_.depth&&(j=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,He=_.stencil?zi:li,W=_.stencil?Qs:ei);let N={colorFormat:t.RGBA8,depthFormat:j,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(N),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),M=new un(f.textureWidth,f.textureHeight,{format:fi,type:Yn,depthTexture:new bi(f.textureWidth,f.textureHeight,W,void 0,void 0,void 0,void 0,void 0,void 0,He),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let He={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,He),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new un(d.framebufferWidth,d.framebufferHeight,{format:fi,type:Yn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),ke.setContext(s),ke.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function J(fe){for(let _e=0;_e<fe.removed.length;_e++){let He=fe.removed[_e],W=y.indexOf(He);W>=0&&(y[W]=null,T[W].disconnect(He))}for(let _e=0;_e<fe.added.length;_e++){let He=fe.added[_e],W=y.indexOf(He);if(W===-1){for(let N=0;N<T.length;N++)if(N>=y.length){y.push(He),W=N;break}else if(y[N]===null){y[N]=He,W=N;break}if(W===-1)break}let j=T[W];j&&j.connect(He)}}function Z(fe,_e){_e===null?fe.matrixWorld.copy(fe.matrix):fe.matrixWorld.multiplyMatrices(_e.matrixWorld,fe.matrix),fe.matrixWorldInverse.copy(fe.matrixWorld).invert()}this.updateCamera=function(fe){if(s===null)return;let _e=fe.near,He=fe.far;p.texture!==null&&(p.depthNear>0&&(_e=p.depthNear),p.depthFar>0&&(He=p.depthFar)),O.near=k.near=I.near=_e,O.far=k.far=I.far=He,(q!==O.near||ie!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),q=O.near,ie=O.far),O.layers.mask=fe.layers.mask|6,I.layers.mask=O.layers.mask&-5,k.layers.mask=O.layers.mask&-3;let W=fe.parent,j=O.cameras;Z(O,W);for(let N=0;N<j.length;N++)Z(j[N],W);O.projectionMatrix.copy(I.projectionMatrix),O.projectionMatrixInverse.copy(I.projectionMatrixInverse),U===null&&fe.isPerspectiveCamera&&(U={camera:fe,fov:fe.fov,zoom:fe.zoom}),ce(fe,O,W)};function ce(fe,_e,He){He===null?fe.matrix.copy(_e.matrixWorld):(fe.matrix.copy(He.matrixWorld),fe.matrix.invert(),fe.matrix.multiply(_e.matrixWorld)),fe.matrix.decompose(fe.position,fe.quaternion,fe.scale),fe.updateMatrixWorld(!0),fe.projectionMatrix.copy(_e.projectionMatrix),fe.projectionMatrixInverse.copy(_e.projectionMatrixInverse),fe.isPerspectiveCamera&&(fe.fov=Vs*2*Math.atan(1/fe.projectionMatrix.elements[5]),fe.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(fe){l=fe,f!==null&&(f.fixedFoveation=fe),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=fe)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(O)},this.getCameraTexture=function(fe){return m[fe]};let be=null;function me(fe,_e){if(h=_e.getViewerPose(c||o),g=_e,h!==null){let He=h.views;d!==null&&(e.setRenderTargetFramebuffer(M,d.framebuffer),e.setRenderTarget(M));let W=!1;He.length!==O.cameras.length&&(O.cameras.length=0,W=!0);for(let B=0;B<He.length;B++){let $=He[B],Q=null;if(d!==null)Q=d.getViewport($);else{let z=u.getViewSubImage(f,$);Q=z.viewport,B===0&&(e.setRenderTargetTextures(M,z.colorTexture,z.depthStencilTexture),e.setRenderTarget(M))}let P=V[B];P===void 0&&(P=new sn,P.layers.enable(B),P.viewport=new Tt,V[B]=P),P.matrix.fromArray($.transform.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale),P.projectionMatrix.fromArray($.projectionMatrix),P.projectionMatrixInverse.copy(P.projectionMatrix).invert(),P.viewport.set(Q.x,Q.y,Q.width,Q.height),B===0&&(O.matrix.copy(P.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),W===!0&&O.cameras.push(P)}let j=s.enabledFeatures;if(j&&j.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let B=u.getDepthInformation(He[0]);B&&B.isValid&&B.texture&&p.init(B,s.renderState)}if(j&&j.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let B=0;B<He.length;B++){let $=He[B].camera;if($){let Q=m[$];Q||(Q=new Fo,m[$]=Q);let P=u.getCameraImage($);Q.sourceTexture=P}}}}for(let He=0;He<T.length;He++){let W=y[He],j=T[He];W!==null&&j!==void 0&&j.update(W,_e,c||o)}be&&be(fe,_e),_e.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:_e}),g=null}let ke=new Cp;ke.setAnimationLoop(me),this.setAnimationLoop=function(fe){be=fe},this.dispose=function(){}}},Gy=new Ke,zp=new ft;zp.set(-1,0,0,0,1,0,0,0,1);function Vy(i,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,uu(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,_,S,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),f(p,m),m.isMeshPhysicalMaterial&&d(p,m,M)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),x(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,_,S):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===bn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===bn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let _=e.get(m),S=_.envMap,M=_.envMapRotation;S&&(p.envMap.value=S,p.envMapRotation.value.setFromMatrix4(Gy.makeRotationFromEuler(M)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(zp),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,_,S){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*_,p.scale.value=S*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,_){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===bn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function x(p,m){let _=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Wy(i,e,t,n){let s={},r={};function o(_,S){let M=S.program;n.uniformBlockBinding(_,M,s[_.id])}function a(_,S){let M=s[_.id];M===void 0&&(g(_),M=l(_),s[_.id]=M,_.addEventListener("dispose",p));let T=S.program;n.updateUBOMapping(_,T);let y=e.render.frame;r[_.id]!==y&&(c(_),r[_.id]=y)}function l(_){let S=i.createBuffer(),M=_.__size,T=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,M,T),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function c(_){let S=s[_.id],M=_.uniforms,T=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let y=0,v=M.length;y<v;y++){let b=M[y];if(Array.isArray(b))for(let U=0,I=b.length;U<I;U++)h(b[U],y,U,T);else h(b,y,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,S,M,T){if(f(_,S,M,T)===!0){let y=_.__offset,v=_.value;if(Array.isArray(v)){let b=0;for(let U=0;U<v.length;U++){let I=v[U],k=x(I,!0);u(I,_.__data,b),b+=k.storage/Float32Array.BYTES_PER_ELEMENT}}else u(v,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,y,_.__data)}}function u(_,S,M){typeof _=="number"||typeof _=="boolean"?S[M]=_:_.isMatrix3?(S[M]=_.elements[0],S[M+1]=_.elements[1],S[M+2]=_.elements[2],S[M+3]=0,S[M+4]=_.elements[3],S[M+5]=_.elements[4],S[M+6]=_.elements[5],S[M+7]=0,S[M+8]=_.elements[6],S[M+9]=_.elements[7],S[M+10]=_.elements[8],S[M+11]=0):ArrayBuffer.isView(_)?S.set(_.subarray(0,S.length-M),M):_.toArray(S,M)}function f(_,S,M,T){let y=_.value,v=S+"_"+M;if(Array.isArray(y)){T[v]===void 0&&(T[v]=[]);let b=T[v],U=!1;for(let I=0;I<y.length;I++)d(y[I],b,I)===!0&&(U=!0);return U}return d(y,T,v)}function d(_,S,M){if(S[M]===void 0)return typeof _=="number"||typeof _=="boolean"?S[M]=_:ArrayBuffer.isView(_)?S[M]=_.slice():S[M]=_.clone(),!0;{let T=S[M];if(typeof _=="number"||typeof _=="boolean"){if(T!==_)return S[M]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(T.equals(_)===!1)return T.copy(_),!0}}return!1}function g(_){let S=_.uniforms,M=0,T=16;for(let v=0,b=S.length;v<b;v++){let U=Array.isArray(S[v])?S[v]:[S[v]];for(let I=0,k=U.length;I<k;I++){let V=U[I],O=Array.isArray(V.value)?V.value:[V.value],q=Array.isArray(S[v])||Array.isArray(V.value),ie=M;for(let X=0,J=O.length;X<J;X++){let Z=O[X],ce=x(Z,q),be=M%T,me=be%ce.boundary,ke=be+me;M+=me,ke!==0&&T-ke<ce.storage&&(M+=T-ke),X===0&&(ie=M),M+=ce.storage}let oe=V.type==="int"?Int32Array:V.type==="uint"?Uint32Array:Float32Array;V.__data=new oe((M-ie)/Float32Array.BYTES_PER_ELEMENT),V.__offset=ie}}let y=M%T;return y>0&&(M+=T-y),_.__size=M,_.__cache={},this}function x(_,S){let M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=16,M.storage=48):_.isMatrix4?(M.boundary=16,M.storage=64):_.isTexture?it("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(M.boundary=16,M.storage=_.byteLength):it("WebGLRenderer: Unsupported uniform value type.",_),S===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function p(_){let S=_.target;S.removeEventListener("dispose",p),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function m(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:o,update:a,dispose:m}}var qy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ki=null;function Xy(){return ki===null&&(ki=new ys(qy,16,16,As,Sn),ki.name="DFG_LUT",ki.minFilter=Dt,ki.magFilter=Dt,ki.wrapS=Hn,ki.wrapT=Hn,ki.generateMipmaps=!1,ki.needsUpdate=!0),ki}var Ec=class{constructor(e={}){let{canvas:t=Jd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Yn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let x=d,p=new Set([Gl,Hl,kl]),m=new Set([Yn,ei,Kr,Qs,Ol,Bl]),_=new Uint32Array(4),S=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,y=null,v=[],b=[],U=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=hi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,k=!1,V=null,O=null,q=null,ie=null;this._outputColorSpace=en;let oe=0,X=0,J=null,Z=-1,ce=null,be=new Tt,me=new Tt,ke=null,fe=new Be(0),_e=0,He=t.width,W=t.height,j=1,N=null,Y=null,B=new Tt(0,0,He,W),$=new Tt(0,0,He,W),Q=!1,P=new Ms,z=new gl,F=!1,A=!1,D=new Ke,G=new H,re=new Tt,Ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ue=!1;function ze(){return J===null?j:1}let L=n;function ge(E,K){return t.getContext(E,K)}let Se,ve,de,Ee,Le,Fe,R,w,te,Pe,ye,Oe,ae,le,ee,Te,ne,C,se,Me,Ce,Ie,De;try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",lt,!1),t.addEventListener("webglcontextrestored",je,!1),t.addEventListener("webglcontextcreationerror",Ve,!1),L===null){let K="webgl2";if(L=ge(K,E),L===null)throw ge(K)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}$e()}catch(E){throw t.removeEventListener("webglcontextlost",lt,!1),t.removeEventListener("webglcontextrestored",je,!1),t.removeEventListener("webglcontextcreationerror",Ve,!1),at("WebGLRenderer: "+E.message),E}function $e(){Se=new i_(L),Se.init(),Ce=new zy(L,Se),ve=new Xv(L,Se,e,Ce),de=new Oy(L,Se),ve.reversedDepthBuffer&&f&&de.buffers.depth.setReversed(!0),O=L.createFramebuffer(),q=L.createFramebuffer(),ie=L.createFramebuffer(),Ee=new o_(L),Le=new Sy,Fe=new By(L,Se,de,Le,ve,Ce,Ee),R=new n_(I),w=new rg(L),Ie=new Wv(L,w),te=new s_(L,w,Ee,Ie),Pe=new l_(L,te,w,Ie,Ee),C=new a_(L,ve,Fe),ee=new Yv(Le),ye=new by(I,R,Se,ve,Ie,ee),Oe=new Vy(I,Le),ae=new Ty,le=new Iy(Se),ne=new Vv(I,R,de,Pe,g,l),Te=new Fy(I,Pe,ve),De=new Wy(L,Ee,ve,de),se=new qv(L,Se,Ee),Me=new r_(L,Se,Ee),Ee.programs=ye.programs,I.capabilities=ve,I.extensions=Se,I.properties=Le,I.renderLists=ae,I.shadowMap=Te,I.state=de,I.info=Ee}x!==Yn&&(U=new h_(x,t.width,t.height,a,s,r));let Re=new Tu(I,L);this.xr=Re,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let E=Se.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Se.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(E){E===void 0||E===j||(j=E,this.setSize(He,W,!1))},this.getSize=function(E){return E.set(He,W)},this.setSize=function(E,K,pe=!0){if(Re.isPresenting){it("WebGLRenderer: Can't change size while VR device is presenting.");return}He=E,W=K,t.width=Math.floor(E*j),t.height=Math.floor(K*j),pe===!0&&(t.style.width=E+"px",t.style.height=K+"px"),U!==null&&U.setSize(t.width,t.height),this.setViewport(0,0,E,K)},this.getDrawingBufferSize=function(E){return E.set(He*j,W*j).floor()},this.setDrawingBufferSize=function(E,K,pe){He=E,W=K,j=pe,t.width=Math.floor(E*pe),t.height=Math.floor(K*pe),U!==null&&U.setSize(t.width,t.height),this.setViewport(0,0,E,K)},this.setEffects=function(E){if(x===Yn){at("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let K=0;K<E.length;K++)if(E[K].isOutputPass===!0){it("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}U.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(be)},this.getViewport=function(E){return E.copy(B)},this.setViewport=function(E,K,pe,he){E.isVector4?B.set(E.x,E.y,E.z,E.w):B.set(E,K,pe,he),de.viewport(be.copy(B).multiplyScalar(ze()).round())},this.getScissor=function(E){return E.copy($)},this.setScissor=function(E,K,pe,he){E.isVector4?$.set(E.x,E.y,E.z,E.w):$.set(E,K,pe,he),de.scissor(me.copy($).multiplyScalar(ze()).round())},this.getScissorTest=function(){return Q},this.setScissorTest=function(E){de.setScissorTest(Q=E)},this.setOpaqueSort=function(E){N=E},this.setTransparentSort=function(E){Y=E},this.getClearColor=function(E){return E.copy(ne.getClearColor())},this.setClearColor=function(){ne.setClearColor(...arguments)},this.getClearAlpha=function(){return ne.getClearAlpha()},this.setClearAlpha=function(){ne.setClearAlpha(...arguments)},this.clear=function(E=!0,K=!0,pe=!0){let he=0;if(E){let ue=!1;if(J!==null){let We=J.texture.format;ue=p.has(We)}if(ue){let We=J.texture.type,et=m.has(We),qe=ne.getClearColor(),Ze=ne.getClearAlpha(),ot=qe.r,ht=qe.g,wt=qe.b;et?(_[0]=ot,_[1]=ht,_[2]=wt,_[3]=Ze,L.clearBufferuiv(L.COLOR,0,_)):(S[0]=ot,S[1]=ht,S[2]=wt,S[3]=Ze,L.clearBufferiv(L.COLOR,0,S))}else he|=L.COLOR_BUFFER_BIT}K&&(he|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),pe&&(he|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),he!==0&&L.clear(he)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),V=E},this.dispose=function(){t.removeEventListener("webglcontextlost",lt,!1),t.removeEventListener("webglcontextrestored",je,!1),t.removeEventListener("webglcontextcreationerror",Ve,!1),U!==null&&U.dispose(),ne.dispose(),ae.dispose(),le.dispose(),Fe.dispose(),Le.dispose(),R.dispose(),Pe.dispose(),te.dispose(),Ie.dispose(),De.dispose(),ye.dispose(),Re.dispose(),Re.removeEventListener("sessionstart",pt),Re.removeEventListener("sessionend",qt),Ot.stop()};function lt(E){E.preventDefault(),Eo("WebGLRenderer: Context Lost."),k=!0}function je(){Eo("WebGLRenderer: Context Restored."),k=!1;let E=Ee.autoReset,K=Te.enabled,pe=Te.autoUpdate,he=Te.needsUpdate,ue=Te.type;$e(),Ee.autoReset=E,Te.enabled=K,Te.autoUpdate=pe,Te.needsUpdate=he,Te.type=ue}function Ve(E){at("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function ut(E){let K=E.target;K.removeEventListener("dispose",ut),nn(K)}function nn(E){Nn(E),Le.remove(E)}function Nn(E){let K=Le.get(E).programs;K!==void 0&&(K.forEach(function(pe){ye.releaseProgram(pe)}),(E.isShaderMaterial||E.isNodeMaterial)&&ye.releaseShaderCache(E))}this.renderBufferDirect=function(E,K,pe,he,ue,We){K===null&&(K=Ae);let et=ue.isMesh&&ue.matrixWorld.determinantAffine()<0,qe=Tm(E,K,pe,he,ue);de.setMaterial(he,et);let Ze=pe.index,ot=1;if(he.wireframe===!0){if(Ze=te.getWireframeAttribute(pe),Ze===void 0)return;ot=2}let ht=pe.drawRange,wt=pe.attributes.position,nt=ht.start*ot,yt=(ht.start+ht.count)*ot;We!==null&&(nt=Math.max(nt,We.start*ot),yt=Math.min(yt,(We.start+We.count)*ot)),Ze!==null?(nt=Math.max(nt,0),yt=Math.min(yt,Ze.count)):wt!=null&&(nt=Math.max(nt,0),yt=Math.min(yt,wt.count));let Qt=yt-nt;if(Qt<0||Qt===1/0)return;Ie.setup(ue,he,qe,pe,Ze);let Ht,Bt=se;if(Ze!==null&&(Ht=w.get(Ze),Bt=Me,Bt.setIndex(Ht)),ue.isMesh)he.wireframe===!0?(de.setLineWidth(he.wireframeLinewidth*ze()),Bt.setMode(L.LINES)):Bt.setMode(L.TRIANGLES);else if(ue.isLine){let En=he.linewidth;En===void 0&&(En=1),de.setLineWidth(En*ze()),ue.isLineSegments?Bt.setMode(L.LINES):ue.isLineLoop?Bt.setMode(L.LINE_LOOP):Bt.setMode(L.LINE_STRIP)}else ue.isPoints?Bt.setMode(L.POINTS):ue.isSprite&&Bt.setMode(L.TRIANGLES);if(ue.isBatchedMesh)if(Se.get("WEBGL_multi_draw"))Bt.renderMultiDraw(ue._multiDrawStarts,ue._multiDrawCounts,ue._multiDrawCount);else{let En=ue._multiDrawStarts,tt=ue._multiDrawCounts,Dn=ue._multiDrawCount,It=Ze?w.get(Ze).bytesPerElement:1,Ds=Le.get(he).currentProgram.getUniforms();for(let An=0;An<Dn;An++)Ds.setValue(L,"_gl_DrawID",An),Bt.render(En[An]/It,tt[An])}else if(ue.isInstancedMesh)Bt.renderInstances(nt,Qt,ue.count);else if(pe.isInstancedBufferGeometry){let En=pe._maxInstanceCount!==void 0?pe._maxInstanceCount:1/0,tt=Math.min(pe.instanceCount,En);Bt.renderInstances(nt,Qt,tt)}else Bt.render(nt,Qt)};function sr(E,K,pe,he){V!==null&&E.isNodeMaterial&&V.setObject(he,E),F===!0&&ee.setState(E,pe,!1),E.transparent===!0&&E.side===ci&&E.forceSinglePass===!1?(E.side=bn,E.needsUpdate=!0,lo(E,K,he),E.side=Bi,E.needsUpdate=!0,lo(E,K,he),E.side=ci):lo(E,K,he)}this.compile=function(E,K,pe=null){pe===null&&(pe=E),V!==null&&V.renderStart(E,K,pe),y=le.get(pe),y.init(K),b.push(y),pe.traverseVisible(function(ue){ue.isLight&&ue.layers.test(K.layers)&&(y.pushLight(ue),ue.castShadow&&y.pushShadow(ue))}),E!==pe&&E.traverseVisible(function(ue){ue.isLight&&ue.layers.test(K.layers)&&(y.pushLight(ue),ue.castShadow&&y.pushShadow(ue))}),y.setupLights(),V!==null&&V.updateLights(y.state.lightsArray),A=this.localClippingEnabled,F=ee.init(this.clippingPlanes,A),F===!0&&ee.setGlobalState(this.clippingPlanes,K),V!==null&&Te.render(y.state.shadowsArray,pe,K);let he=new Set;return E.traverse(function(ue){if(!(ue.isMesh||ue.isPoints||ue.isLine||ue.isSprite))return;let We=ue.material;if(We)if(Array.isArray(We))for(let et=0;et<We.length;et++){let qe=We[et];sr(qe,pe,K,ue),he.add(qe)}else sr(We,pe,K,ue),he.add(We)}),y=b.pop(),V!==null&&V.renderEnd(),he},this.compileAsync=function(E,K,pe=null){let he=this.compile(E,K,pe);return new Promise(ue=>{function We(){if(he.forEach(function(et){let Ze=Le.get(et).currentProgram;(Ze===void 0||Ze.isReady())&&he.delete(et)}),he.size===0){ue(E);return}setTimeout(We,10)}Se.get("KHR_parallel_shader_compile")!==null?We():setTimeout(We,10)})};let ct=null;function Qe(E){ct&&ct(E)}function pt(){Ot.stop()}function qt(){Ot.start()}let Ot=new Cp;Ot.setAnimationLoop(Qe),typeof self<"u"&&Ot.setContext(self),this.setAnimationLoop=function(E){ct=E,Re.setAnimationLoop(E),E===null?Ot.stop():Ot.start()},Re.addEventListener("sessionstart",pt),Re.addEventListener("sessionend",qt),this.render=function(E,K){if(K!==void 0&&K.isCamera!==!0){at("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;V!==null&&V.renderStart(E,K);let pe=Re.enabled===!0&&Re.isPresenting===!0,he=U!==null&&(J===null||pe)&&U.begin(I,J);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),Re.enabled===!0&&Re.isPresenting===!0&&(U===null||U.isCompositing()===!1)&&(Re.cameraAutoUpdate===!0&&Re.updateCamera(K),K=Re.getCamera()),E.isScene===!0&&E.onBeforeRender(I,E,K,J),y=le.get(E,b.length),y.init(K),y.state.textureUnits=Fe.getTextureUnits(),b.push(y),D.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),K.isArrayCamera?z.setFromArrayCamera(K):P.setFromProjectionMatrix(D,ri,K.reversedDepth),A=this.localClippingEnabled,F=ee.init(this.clippingPlanes,A),T=ae.get(E,v.length),T.init(),v.push(T),this.info.render.frame++,Re.enabled===!0&&Re.isPresenting===!0){let et=I.xr.getDepthSensingMesh();et!==null&&an(et,K,-1/0,I.sortObjects)}an(E,K,0,I.sortObjects),T.finish(),V!==null&&V.updateLights(y.state.lightsArray),I.sortObjects===!0&&T.sort(N,Y),Ue=Re.enabled===!1||Re.isPresenting===!1||Re.hasDepthSensing()===!1,Ue&&ne.addToRenderList(T,E),this.info.autoReset===!0&&this.info.reset(),F===!0&&ee.beginShadows();let ue=y.state.shadowsArray;if(Te.render(ue,E,K),F===!0&&ee.endShadows(),(he&&U.hasRenderPass())===!1){let et=T.opaque,qe=T.transmissive;if(y.setupLights(),K.isArrayCamera){let Ze=K.cameras;if(qe.length>0)for(let ot=0,ht=Ze.length;ot<ht;ot++){let wt=Ze[ot];kn(et,qe,E,wt)}Ue&&ne.render(E);for(let ot=0,ht=Ze.length;ot<ht;ot++){let wt=Ze[ot];ln(T,E,wt,wt.viewport)}}else qe.length>0&&kn(et,qe,E,K),Ue&&ne.render(E),ln(T,E,K)}J!==null&&X===0&&(Fe.updateMultisampleRenderTarget(J),Fe.updateRenderTargetMipmap(J)),he&&U.end(I),E.isScene===!0&&E.onAfterRender(I,E,K),Ie.resetDefaultState(),Z=-1,ce=null,b.pop(),b.length>0?(y=b[b.length-1],Fe.setTextureUnits(y.state.textureUnits),F===!0&&ee.setGlobalState(I.clippingPlanes,y.state.camera)):y=null,v.pop(),v.length>0?T=v[v.length-1]:T=null,V!==null&&V.renderEnd()};function an(E,K,pe,he){if(E.visible===!1)return;if(E.layers.test(K.layers)){if(E.isGroup)pe=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(K);else if(E.isLight)y.pushLight(E),E.castShadow&&y.pushShadow(E);else if(E.isSprite){let et=K.isArrayCamera?z:P;if(!E.frustumCulled||E.intersectsFrustum(et)){he&&re.setFromMatrixPosition(E.matrixWorld).applyMatrix4(D);let qe=Pe.update(E),Ze=E.material;Ze.visible&&T.push(E,qe,Ze,pe,re.z,null,K)}}else if(E.isMesh||E.isLine||E.isPoints){let et=K.isArrayCamera?z:P;if(!E.frustumCulled||E.intersectsFrustum(et)){let qe=Pe.update(E),Ze=E.material;if(he&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),re.copy(E.boundingSphere.center)):(qe.boundingSphere===null&&qe.computeBoundingSphere(),re.copy(qe.boundingSphere.center)),re.applyMatrix4(E.matrixWorld).applyMatrix4(D)),Array.isArray(Ze)){let ot=qe.groups;for(let ht=0,wt=ot.length;ht<wt;ht++){let nt=ot[ht],yt=Ze[nt.materialIndex];yt&&yt.visible&&T.push(E,qe,yt,pe,re.z,nt,K)}}else Ze.visible&&T.push(E,qe,Ze,pe,re.z,null,K)}}}let We=E.children;for(let et=0,qe=We.length;et<qe;et++)an(We[et],K,pe,he)}function ln(E,K,pe,he){let{opaque:ue,transmissive:We,transparent:et}=E;y.setupLightsView(pe),F===!0&&ee.setGlobalState(I.clippingPlanes,pe),he&&de.viewport(be.copy(he)),ue.length>0&&ii(ue,K,pe),We.length>0&&ii(We,K,pe),et.length>0&&ii(et,K,pe),de.buffers.depth.setTest(!0),de.buffers.depth.setMask(!0),de.buffers.color.setMask(!0),de.setPolygonOffset(!1)}function kn(E,K,pe,he){if((pe.isScene===!0?pe.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[he.id]===void 0){let nt=Se.has("EXT_color_buffer_half_float")||Se.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[he.id]=new un(1,1,{generateMipmaps:!0,type:nt?Sn:Yn,minFilter:ui,samples:Math.max(4,ve.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:vt.workingColorSpace})}let We=y.state.transmissionRenderTarget[he.id],et=he.viewport||be;We.setSize(et.z*I.transmissionResolutionScale,et.w*I.transmissionResolutionScale);let qe=I.getRenderTarget(),Ze=I.getActiveCubeFace(),ot=I.getActiveMipmapLevel();I.setRenderTarget(We),I.getClearColor(fe),_e=I.getClearAlpha(),_e<1&&I.setClearColor(16777215,.5),I.clear(),Ue&&ne.render(pe);let ht=I.toneMapping;I.toneMapping=hi;let wt=he.viewport;if(he.viewport!==void 0&&(he.viewport=void 0),y.setupLightsView(he),F===!0&&ee.setGlobalState(I.clippingPlanes,he),ii(E,pe,he),Fe.updateMultisampleRenderTarget(We),Fe.updateRenderTargetMipmap(We),Se.has("WEBGL_multisampled_render_to_texture")===!1){let nt=!1;for(let yt=0,Qt=K.length;yt<Qt;yt++){let Ht=K[yt],{object:Bt,geometry:En,material:tt,group:Dn}=Ht;if(tt.side===ci&&Bt.layers.test(he.layers)){let It=tt.side;tt.side=bn,tt.needsUpdate=!0,rr(Bt,pe,he,En,tt,Dn),tt.side=It,tt.needsUpdate=!0,nt=!0}}nt===!0&&(Fe.updateMultisampleRenderTarget(We),Fe.updateRenderTargetMipmap(We))}I.setRenderTarget(qe,Ze,ot),I.setClearColor(fe,_e),wt!==void 0&&(he.viewport=wt),I.toneMapping=ht}function ii(E,K,pe){let he=K.isScene===!0?K.overrideMaterial:null;for(let ue=0,We=E.length;ue<We;ue++){let et=E[ue],{object:qe,geometry:Ze,group:ot}=et,ht=et.material;ht.allowOverride===!0&&he!==null&&(ht=he),qe.layers.test(pe.layers)&&rr(qe,K,pe,Ze,ht,ot)}}function rr(E,K,pe,he,ue,We){V!==null&&ue.isNodeMaterial&&V.setObject(E,ue),E.onBeforeRender(I,K,pe,he,ue,We),E.modelViewMatrix.multiplyMatrices(pe.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),ue.onBeforeRender(I,K,pe,he,E,We),ue.transparent===!0&&ue.side===ci&&ue.forceSinglePass===!1?(ue.side=bn,ue.needsUpdate=!0,I.renderBufferDirect(pe,K,he,ue,E,We),ue.side=Bi,ue.needsUpdate=!0,I.renderBufferDirect(pe,K,he,ue,E,We),ue.side=ci):I.renderBufferDirect(pe,K,he,ue,E,We),E.onAfterRender(I,K,pe,he,ue,We)}function vf(E){let K=0;for(let pe of E)pe.texture!==null&&K++;return K}function lo(E,K,pe){K.isScene!==!0&&(K=Ae);let he=Le.get(E),ue=y.state.lights,We=y.state.shadowsArray,et=ue.state.version,qe=ye.getParameters(E,ue.state,We,K,pe,y.state.lightProbeGridArray),Ze=ye.getProgramCacheKey(qe),ot=he.programs;he.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?K.environment:null,he.fog=K.fog;let ht=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;he.envMap=R.get(E.envMap||he.environment,ht),he.envMapRotation=he.environment!==null&&E.envMap===null?K.environmentRotation:E.envMapRotation,ot===void 0&&(E.addEventListener("dispose",ut),ot=new Map,he.programs=ot,he.programVariants=new Map);let wt=ot.get(Ze);if(wt!==void 0){if(he.currentProgram===wt&&he.lightsStateVersion===et)return yf(E,qe),wt}else qe.uniforms=ye.getUniforms(E),V!==null&&E.isNodeMaterial&&V.build(E,pe,qe),E.onBeforeCompile(qe,I),wt=ye.acquireProgram(qe,Ze),ot.set(Ze,wt),he.uniforms=qe.uniforms;let nt=he.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(nt.clippingPlanes=ee.uniform),yf(E,qe),he.needsLights=Am(E),he.lightsStateVersion=et,he.needsLights&&(nt.ambientLightColor.value=ue.state.ambient,nt.sunLights.value=ue.state.sun,nt.sunLightShadows.value=ue.state.sunShadow,nt.directionalLights.value=ue.state.directional,nt.directionalLightShadows.value=ue.state.directionalShadow,nt.spotLights.value=ue.state.spot,nt.spotLightShadows.value=ue.state.spotShadow,nt.rectAreaLights.value=ue.state.rectArea,nt.ltc_1.value=ue.state.rectAreaLTC1,nt.ltc_2.value=ue.state.rectAreaLTC2,nt.pointLights.value=ue.state.point,nt.pointLightShadows.value=ue.state.pointShadow,nt.hemisphereLights.value=ue.state.hemi,nt.sunShadowMatrix.value=ue.state.sunShadowMatrix,nt.sunShadowCascade.value=ue.state.sunShadowCascade,nt.directionalShadowMatrix.value=ue.state.directionalShadowMatrix,nt.spotLightMatrix.value=ue.state.spotLightMatrix,nt.spotLightMap.value=ue.state.spotLightMap,nt.pointShadowMatrix.value=ue.state.pointShadowMatrix),he.numLightProbeGrids=vf(y.state.lightProbeGridArray),he.currentProgram=wt,he.uniformsList=null,wt}function wm(E,K,pe,he,ue){let We=Le.get(E),et=We.currentProgram.id+","+he+","+ue,qe=We.programVariants.get(et);return qe===void 0?(qe=lo(E,K,pe),We.programVariants.set(et,qe)):(We.currentProgram=qe,We.uniformsList=null,We.outputColorSpace=he,We.toneMapping=ue),qe}function _f(E){if(E.uniformsList===null){let K=E.currentProgram.getUniforms();E.uniformsList=$r.seqWithValue(K.seq,E.uniforms)}return E.uniformsList}function yf(E,K){let pe=Le.get(E);pe.outputColorSpace=K.outputColorSpace,pe.batching=K.batching,pe.batchingColor=K.batchingColor,pe.instancing=K.instancing,pe.instancingColor=K.instancingColor,pe.instancingMorph=K.instancingMorph,pe.skinning=K.skinning,pe.morphTargets=K.morphTargets,pe.morphNormals=K.morphNormals,pe.morphColors=K.morphColors,pe.morphTargetsCount=K.morphTargetsCount,pe.numClippingPlanes=K.numClippingPlanes,pe.numIntersection=K.numClipIntersection,pe.vertexAlphas=K.vertexAlphas,pe.vertexTangents=K.vertexTangents,pe.toneMapping=K.toneMapping}function Tm(E,K,pe,he,ue){K.isScene!==!0&&(K=Ae),Fe.resetTextureUnits();let We=K.fog,et=he.isMeshStandardMaterial||he.isMeshLambertMaterial||he.isMeshPhongMaterial?K.environment:null,qe=J===null?I.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:vt.workingColorSpace,Ze=he.isMeshStandardMaterial||he.isMeshLambertMaterial&&!he.envMap||he.isMeshPhongMaterial&&!he.envMap,ot=R.get(he.envMap||et,Ze),ht=he.vertexColors===!0&&!!pe.attributes.color&&pe.attributes.color.itemSize===4,wt=!!pe.attributes.tangent&&(!!he.normalMap||he.anisotropy>0),nt=!!pe.morphAttributes.position,yt=!!pe.morphAttributes.normal,Qt=!!pe.morphAttributes.color,Ht=hi;he.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Ht=I.toneMapping);let Bt=pe.morphAttributes.position||pe.morphAttributes.normal||pe.morphAttributes.color,En=Bt!==void 0?Bt.length:0,tt=Le.get(he),Dn=y.state.lights;if(F===!0&&(A===!0||E!==ce)){let Wt=E===ce&&he.id===Z;ee.setState(he,E,Wt)}let It=!1,Ds=!1;he.version===tt.__version?tt.needsLights&&tt.lightsStateVersion!==Dn.state.version||ue.isBatchedMesh&&tt.batching===!1||!ue.isBatchedMesh&&tt.batching===!0||ue.isBatchedMesh&&tt.batchingColor===!0&&ue._colorsTexture===null||ue.isBatchedMesh&&tt.batchingColor===!1&&ue._colorsTexture!==null||ue.isInstancedMesh&&tt.instancing===!1||!ue.isInstancedMesh&&tt.instancing===!0||ue.isSkinnedMesh&&tt.skinning===!1||!ue.isSkinnedMesh&&tt.skinning===!0||ue.isInstancedMesh&&tt.instancingColor===!0&&ue.instanceColor===null||ue.isInstancedMesh&&tt.instancingColor===!1&&ue.instanceColor!==null||ue.isInstancedMesh&&tt.instancingMorph===!0&&ue.morphTexture===null||ue.isInstancedMesh&&tt.instancingMorph===!1&&ue.morphTexture!==null||tt.envMap!==ot||he.fog===!0&&tt.fog!==We||tt.numClippingPlanes!==void 0&&(tt.numClippingPlanes!==ee.numPlanes||tt.numIntersection!==ee.numIntersection)||tt.vertexAlphas!==ht||tt.vertexTangents!==wt||tt.morphTargets!==nt||tt.morphNormals!==yt||tt.morphColors!==Qt||tt.morphTargetsCount!==En||tt.numLightProbeGrids!==vf(y.state.lightProbeGridArray)?It=!0:(tt.outputColorSpace!==qe||tt.toneMapping!==Ht)&&(Ds=!0):(It=!0,tt.__version=he.version);let An=tt.currentProgram;(It===!0||Ds===!0)&&(An=Ds===!0?wm(he,K,ue,qe,Ht):lo(he,K,ue),V&&he.isNodeMaterial&&V.onUpdateProgram(he,An,tt));let Ta=!1,fs=!1,Us=!1,Rt=An.getUniforms(),gn=tt.uniforms;if(de.useProgram(An.program)&&(Ta=!0,fs=!0,Us=!0),he.id!==Z&&(Z=he.id,fs=!0),Ta||ce!==E){de.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Rt.setValue(L,"projectionMatrix",E.projectionMatrix),Rt.setValue(L,"viewMatrix",E.matrixWorldInverse);let cn=Rt.map.cameraPosition;cn!==void 0&&cn.setValue(L,G.setFromMatrixPosition(E.matrixWorld)),ve.logarithmicDepthBuffer&&Rt.setValue(L,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(he.isMeshPhongMaterial||he.isMeshToonMaterial||he.isMeshLambertMaterial||he.isMeshBasicMaterial||he.isMeshStandardMaterial||he.isShaderMaterial)&&Rt.setValue(L,"isOrthographic",E.isOrthographicCamera===!0),ce!==E&&(ce=E,fs=!0,Us=!0)}if(tt.needsLights&&(Dn.state.sunShadowMap.length>0&&Rt.setValue(L,"sunShadowMap",Dn.state.sunShadowMap,Fe),Dn.state.directionalShadowMap.length>0&&Rt.setValue(L,"directionalShadowMap",Dn.state.directionalShadowMap,Fe),Dn.state.spotShadowMap.length>0&&Rt.setValue(L,"spotShadowMap",Dn.state.spotShadowMap,Fe),Dn.state.pointShadowMap.length>0&&Rt.setValue(L,"pointShadowMap",Dn.state.pointShadowMap,Fe)),ue.isSkinnedMesh){Rt.setOptional(L,ue,"bindMatrix"),Rt.setOptional(L,ue,"bindMatrixInverse");let Wt=ue.skeleton;Wt&&(Wt.boneTexture===null&&Wt.computeBoneTexture(),Rt.setValue(L,"boneTexture",Wt.boneTexture,Fe))}ue.isBatchedMesh&&(Rt.setOptional(L,ue,"batchingTexture"),Rt.setValue(L,"batchingTexture",ue._matricesTexture,Fe),Rt.setOptional(L,ue,"batchingIdTexture"),Rt.setValue(L,"batchingIdTexture",ue._indirectTexture,Fe),Rt.setOptional(L,ue,"batchingColorTexture"),ue._colorsTexture!==null&&Rt.setValue(L,"batchingColorTexture",ue._colorsTexture,Fe));let gi=pe.morphAttributes;if((gi.position!==void 0||gi.normal!==void 0||gi.color!==void 0)&&C.update(ue,pe,An),(fs||tt.receiveShadow!==ue.receiveShadow)&&(tt.receiveShadow=ue.receiveShadow,Rt.setValue(L,"receiveShadow",ue.receiveShadow)),(he.isMeshStandardMaterial||he.isMeshLambertMaterial||he.isMeshPhongMaterial)&&he.envMap===null&&K.environment!==null&&(gn.envMapIntensity.value=K.environmentIntensity),gn.dfgLUT!==void 0&&(gn.dfgLUT.value=Xy()),fs){if(Rt.setValue(L,"toneMappingExposure",I.toneMappingExposure),tt.needsLights&&Em(gn,Us),We&&he.fog===!0&&Oe.refreshFogUniforms(gn,We),Oe.refreshMaterialUniforms(gn,he,j,W,y.state.transmissionRenderTarget[E.id]),tt.needsLights&&tt.numLightProbeGrids>0){let Wt=M,cn=0;for(let Ai of y.state.lightProbeGridArray)Ai.texture!==null&&(Wt.textures[cn]=Ai.texture,Wt.min[cn]=Ai.boundingBox.min,Wt.max[cn]=Ai.boundingBox.max,Wt.resolution[cn]=Ai.resolution,Wt.intensity[cn]=Ai.intensity,cn++);for(let Ai in Wt)Wt[Ai].length=cn;gn.probesSH.value=Wt.textures,gn.probesMin.value=Wt.min,gn.probesMax.value=Wt.max,gn.probesResolution.value=Wt.resolution,gn.probesIntensity.value=Wt.intensity}$r.upload(L,_f(tt),gn,Fe)}if(he.isShaderMaterial&&he.uniformsNeedUpdate===!0&&($r.upload(L,_f(tt),gn,Fe),he.uniformsNeedUpdate=!1),he.isSpriteMaterial&&Rt.setValue(L,"center",ue.center),Rt.setValue(L,"modelViewMatrix",ue.modelViewMatrix),Rt.setValue(L,"normalMatrix",ue.normalMatrix),Rt.setValue(L,"modelMatrix",ue.matrixWorld),he.uniformsGroups!==void 0){let Wt=he.uniformsGroups;for(let cn=0,Ai=Wt.length;cn<Ai;cn++){let bf=Wt[cn];De.update(bf,An),De.bind(bf,An)}}return An}function Em(E,K){E.ambientLightColor.needsUpdate=K,E.sunLights.needsUpdate=K,E.sunLightShadows.needsUpdate=K,E.directionalLights.needsUpdate=K,E.directionalLightShadows.needsUpdate=K,E.pointLights.needsUpdate=K,E.pointLightShadows.needsUpdate=K,E.spotLights.needsUpdate=K,E.spotLightShadows.needsUpdate=K,E.rectAreaLights.needsUpdate=K,E.hemisphereLights.needsUpdate=K}function Am(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return oe},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(E,K,pe){let he=Le.get(E);he.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,he.__autoAllocateDepthBuffer===!1&&(he.__useRenderToTexture=!1),Le.get(E.texture).__webglTexture=K,Le.get(E.depthTexture).__webglTexture=he.__autoAllocateDepthBuffer?void 0:pe,he.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,K){let pe=Le.get(E);pe.__webglFramebuffer=K,pe.__useDefaultFramebuffer=K===void 0},this.setRenderTarget=function(E,K=0,pe=0){J=E,oe=K,X=pe;let he=null,ue=!1,We=!1;if(E){let qe=Le.get(E);if(qe.__useDefaultFramebuffer!==void 0){de.bindFramebuffer(L.FRAMEBUFFER,qe.__webglFramebuffer),be.copy(E.viewport),me.copy(E.scissor),ke=E.scissorTest,de.viewport(be),de.scissor(me),de.setScissorTest(ke),Z=-1;return}else if(qe.__webglFramebuffer===void 0)Fe.setupRenderTarget(E);else if(qe.__hasExternalTextures)Fe.rebindTextures(E,Le.get(E.texture).__webglTexture,Le.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let ht=E.depthTexture;if(qe.__boundDepthTexture!==ht){if(ht!==null&&Le.has(ht)&&(E.width!==ht.image.width||E.height!==ht.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Fe.setupDepthRenderbuffer(E)}}let Ze=E.texture;(Ze.isData3DTexture||Ze.isDataArrayTexture||Ze.isCompressedArrayTexture)&&(We=!0);let ot=Le.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(ot[K])?he=ot[K][pe]:he=ot[K],ue=!0):E.samples>0&&Fe.useMultisampledRTT(E)===!1?he=Le.get(E).__webglMultisampledFramebuffer:Array.isArray(ot)?he=ot[pe]:he=ot,be.copy(E.viewport),me.copy(E.scissor),ke=E.scissorTest}else be.copy(B).multiplyScalar(j).round(),me.copy($).multiplyScalar(j).round(),ke=Q;if(pe!==0&&(he=O),de.bindFramebuffer(L.FRAMEBUFFER,he)&&de.drawBuffers(E,he),de.viewport(be),de.scissor(me),de.setScissorTest(ke),ue){let qe=Le.get(E.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+K,qe.__webglTexture,pe)}else if(We){let qe=K;for(let Ze=0;Ze<E.textures.length;Ze++){let ot=Le.get(E.textures[Ze]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Ze,ot.__webglTexture,pe,qe)}}else if(E!==null&&pe!==0){let qe=Le.get(E.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,qe.__webglTexture,pe)}Z=-1};function Mf(E){let K=Le.get(E);return(K.__readFormat!==E.format||K.__readType!==E.type)&&(K.__readFormat=E.format,K.__readType=E.type,K.__formatReadable=ve.textureFormatReadable(E.format),K.__typeReadable=ve.textureTypeReadable(E.type)),K}this.readRenderTargetPixels=function(E,K,pe,he,ue,We,et,qe=0){if(!(E&&E.isWebGLRenderTarget)){at("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ze=Le.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&et!==void 0&&(Ze=Ze[et]),Array.isArray(Ze)&&(Ze=Ze[0]),Ze){let ot=de.getBoundFramebuffer(L.READ_FRAMEBUFFER);de.bindFramebuffer(L.READ_FRAMEBUFFER,Ze);try{let ht=E.textures[qe],wt=ht.format,nt=ht.type;E.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+qe);let yt=Mf(ht);if(yt.__formatReadable===!1){at("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(yt.__typeReadable===!1){at("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=E.width-he&&pe>=0&&pe<=E.height-ue&&L.readPixels(K,pe,he,ue,Ce.convert(wt),Ce.convert(nt),We)}finally{de.bindFramebuffer(L.READ_FRAMEBUFFER,ot)}}},this.readRenderTargetPixelsAsync=async function(E,K,pe,he,ue,We,et,qe=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ze=Le.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&et!==void 0&&(Ze=Ze[et]),Array.isArray(Ze)&&(Ze=Ze[0]),Ze)if(K>=0&&K<=E.width-he&&pe>=0&&pe<=E.height-ue){let ot=de.getBoundFramebuffer(L.READ_FRAMEBUFFER);de.bindFramebuffer(L.READ_FRAMEBUFFER,Ze);let ht=E.textures[qe],wt=ht.format,nt=ht.type;E.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+qe);let yt=Mf(ht);if(yt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(yt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Qt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Qt),L.bufferData(L.PIXEL_PACK_BUFFER,We.byteLength,L.STREAM_READ),L.readPixels(K,pe,he,ue,Ce.convert(wt),Ce.convert(nt),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),de.bindFramebuffer(L.READ_FRAMEBUFFER,ot);let Ht=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await jd(L,Ht,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Qt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,We),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(Qt),L.deleteSync(Ht),We}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,K=null,pe=0){let he=Math.pow(2,-pe),ue=Math.floor(E.image.width*he),We=Math.floor(E.image.height*he),et=K!==null?K.x:0,qe=K!==null?K.y:0;Fe.setTexture2D(E,0),de.activeTexture(L.TEXTURE0),L.copyTexSubImage2D(L.TEXTURE_2D,pe,0,0,et,qe,ue,We),de.unbindTexture()},this.copyTextureToTexture=function(E,K,pe=null,he=null,ue=0,We=0){let et,qe,Ze,ot,ht,wt,nt,yt,Qt,Ht=E.isCompressedTexture?E.mipmaps[We]:E.image;if(pe!==null)et=pe.max.x-pe.min.x,qe=pe.max.y-pe.min.y,Ze=pe.isBox3?pe.max.z-pe.min.z:1,ot=pe.min.x,ht=pe.min.y,wt=pe.isBox3?pe.min.z:0;else{let Rt=Math.pow(2,-ue);et=Math.floor(E.width*Rt),qe=Math.floor(E.height*Rt),E.isDataArrayTexture?Ze=Ht.depth:E.isData3DTexture?Ze=Math.floor(Ht.depth*Rt):Ze=1,ot=0,ht=0,wt=0}he!==null?(nt=he.x,yt=he.y,Qt=he.z):(nt=0,yt=0,Qt=0);let Bt=Ce.convert(K.format),En=Ce.convert(K.type),tt;K.isData3DTexture?(Fe.setTexture3D(K,0),tt=L.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(Fe.setTexture2DArray(K,0),tt=L.TEXTURE_2D_ARRAY):(Fe.setTexture2D(K,0),tt=L.TEXTURE_2D),de.activeTexture(L.TEXTURE0),de.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,K.flipY),de.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),de.pixelStorei(L.UNPACK_ALIGNMENT,K.unpackAlignment);let Dn=de.getParameter(L.UNPACK_ROW_LENGTH),It=de.getParameter(L.UNPACK_IMAGE_HEIGHT),Ds=de.getParameter(L.UNPACK_SKIP_PIXELS),An=de.getParameter(L.UNPACK_SKIP_ROWS),Ta=de.getParameter(L.UNPACK_SKIP_IMAGES);de.pixelStorei(L.UNPACK_ROW_LENGTH,Ht.width),de.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Ht.height),de.pixelStorei(L.UNPACK_SKIP_PIXELS,ot),de.pixelStorei(L.UNPACK_SKIP_ROWS,ht),de.pixelStorei(L.UNPACK_SKIP_IMAGES,wt);let fs=E.isDataArrayTexture||E.isData3DTexture,Us=K.isDataArrayTexture||K.isData3DTexture;if(E.isDepthTexture){let Rt=Le.get(E),gn=Le.get(K),gi=Le.get(Rt.__renderTarget),Wt=Le.get(gn.__renderTarget);de.bindFramebuffer(L.READ_FRAMEBUFFER,gi.__webglFramebuffer),de.bindFramebuffer(L.DRAW_FRAMEBUFFER,Wt.__webglFramebuffer);for(let cn=0;cn<Ze;cn++)fs&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Le.get(E).__webglTexture,ue,wt+cn),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Le.get(K).__webglTexture,We,Qt+cn)),L.blitFramebuffer(ot,ht,ot+et,ht+qe,nt,yt,nt+et,yt+qe,L.DEPTH_BUFFER_BIT,L.NEAREST);de.bindFramebuffer(L.READ_FRAMEBUFFER,null),de.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(ue!==0||E.isRenderTargetTexture||Le.has(E)){let Rt=Le.get(E),gn=Le.get(K);de.bindFramebuffer(L.READ_FRAMEBUFFER,q),de.bindFramebuffer(L.DRAW_FRAMEBUFFER,ie);for(let gi=0;gi<Ze;gi++)fs?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Rt.__webglTexture,ue,wt+gi):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Rt.__webglTexture,ue),Us?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,gn.__webglTexture,We,Qt+gi):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,gn.__webglTexture,We),ue!==0?L.blitFramebuffer(ot,ht,ot+et,ht+qe,nt,yt,nt+et,yt+qe,L.COLOR_BUFFER_BIT,L.NEAREST):Us?L.copyTexSubImage3D(tt,We,nt,yt,Qt+gi,ot,ht,et,qe):L.copyTexSubImage2D(tt,We,nt,yt,ot,ht,et,qe);de.bindFramebuffer(L.READ_FRAMEBUFFER,null),de.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Us?E.isDataTexture||E.isData3DTexture?L.texSubImage3D(tt,We,nt,yt,Qt,et,qe,Ze,Bt,En,Ht.data):K.isCompressedArrayTexture?L.compressedTexSubImage3D(tt,We,nt,yt,Qt,Ht.width,Ht.height,Ze,Bt,Ht.data):L.texSubImage3D(tt,We,nt,yt,Qt,et,qe,Ze,Bt,En,Ht):E.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,We,nt,yt,et,qe,Bt,En,Ht.data):E.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,We,nt,yt,Ht.width,Ht.height,Bt,Ht.data):L.texSubImage2D(L.TEXTURE_2D,We,nt,yt,et,qe,Bt,En,Ht);de.pixelStorei(L.UNPACK_ROW_LENGTH,Dn),de.pixelStorei(L.UNPACK_IMAGE_HEIGHT,It),de.pixelStorei(L.UNPACK_SKIP_PIXELS,Ds),de.pixelStorei(L.UNPACK_SKIP_ROWS,An),de.pixelStorei(L.UNPACK_SKIP_IMAGES,Ta),We===0&&K.generateMipmaps===!0&&K.mipmapsAutoUpdate===!0&&L.generateMipmap(tt),de.unbindTexture()},this.initRenderTarget=function(E){Le.get(E).__webglFramebuffer===void 0&&Fe.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Fe.setTextureCube(E,0):E.isData3DTexture?Fe.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Fe.setTexture2DArray(E,0):Fe.setTexture2D(E,0),de.unbindTexture()},this.resetState=function(){oe=0,X=0,J=null,de.reset(),Ie.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=vt._getDrawingBufferColorSpace(e),t.unpackColorSpace=vt._getUnpackColorSpace()}};var Ge=(i,e,t)=>i<e?e:i>t?t:i,Ut=(i,e,t)=>i+(e-i)*t,$t=(i,e,t)=>(t=Ge((t-i)/(e-i),0,1),t*t*(3-2*t)),wn=(i,e,t,n)=>Ut(i,e,1-Math.exp(-t*n));function cs(i){let e=i>>>0;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var rt={uTime:{value:0},uNoise:{value:null},uSunDir:{value:new H(0,1,0)},uSunCol:{value:new Be},uCloud:{value:new Tt(1,0,0,0)},uFogCol:{value:new Be},uFogSun:{value:new Be},uFogP:{value:new Tt(.001,.02,0,0)},uWet:{value:0},uNight:{value:0},uAmb:{value:new Be},uRefl:{value:null},uRes:{value:new we(1,1)},uReflOn:{value:0},uLamp:{value:new Be},uRain:{value:0}},Rs=`
uniform float uTime; uniform sampler2D uNoise; uniform vec3 uSunDir; uniform vec4 uCloud; uniform vec3 uFogCol; uniform vec3 uFogSun; uniform vec4 uFogP; uniform float uWet; uniform float uNight; uniform float uRain;
float h11(float p){p=fract(p*.1031);p*=p+33.33;p*=p+p;return fract(p);}
float h21(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float cloudShadow(vec3 wp){
  if(uCloud.x<=0.) return 1.;
  vec2 dir=normalize(uSunDir.xz+vec2(1e-4)); vec2 p=wp.xz-uSunDir.xz/max(uSunDir.y,.12)*wp.y;
  vec2 q=vec2(dot(p,dir)*.42,dot(p,vec2(-dir.y,dir.x)));
  float big=texture2D(uNoise,q/560.+uCloud.zw).r;
  float mid=texture2D(uNoise,q/97.+uCloud.zw*5.).g;
  float cl=smoothstep(.40,.56,big+(mid-.5)*.22);
  float dap=texture2D(uNoise,q/31.+uCloud.zw*2.).g*.62+texture2D(uNoise,q/11.3).b*.38;
  dap=smoothstep(.43,.60,dap+ (big-.5)*.45);
  float s=mix(1.,cl,uCloud.x); return s*mix(1.,dap,uCloud.y);
}
vec3 applyFog(vec3 c,vec3 wp,vec3 cam){
  vec3 v=wp-cam; float d=length(v); v/=d;
  float hy=max((wp.y+cam.y)*.5-uFogP.z,0.);
  float dens=uFogP.x*exp(-hy*uFogP.y);
  float f=1.-exp(-pow(d*dens,1.15));
  float s=max(dot(v,uSunDir),0.); vec3 fc=mix(uFogCol,uFogSun,pow(s,6.)*.85);
  return mix(c,fc,clamp(f,0.,1.));
}`,Yy="vec3 wPos=cameraPosition+(-vViewPosition)*mat3(viewMatrix);",kp=dt.lights_fragment_begin.replace("getDirectionalLightInfo( directionalLight, directLight );","getDirectionalLightInfo( directionalLight, directLight ); directLight.color*=gCloud;"),Hp=dt.lights_fragment_maps.replace("getIBLRadiance( geometryViewDir, geometryNormal, material.roughness )","irradiance*RECIPROCAL_PI");Hp.includes("RECIPROCAL_PI")||console.error("three: zmienil sie chunk odbic");kp.includes("gCloud")||console.error("three: zmienil sie chunk swiatel");function Ln(i,e={}){let t=e.mask??1;i.userData.mask={value:t},i.onBeforeCompile=s=>{Object.assign(s.uniforms,rt,e.u||{},{uMask:i.userData.mask}),s.vertexShader=(e.pv||"")+`
`+s.vertexShader,e.v0&&(s.vertexShader=s.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
`+e.v0)),e.v&&(s.vertexShader=s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+e.v)),e.vn&&(s.vertexShader=s.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
`+e.vn)),e.vc&&(s.vertexShader=s.vertexShader.replace("void main() {",Rs+`
varying float vCl;
void main() {`).replace("#include <project_vertex>",`#include <project_vertex>
{ vec4 wv=vec4(transformed,1.);
#ifdef USE_INSTANCING
wv=instanceMatrix*wv;
#endif
vCl=cloudShadow((modelMatrix*wv).xyz); }`));let r=s.fragmentShader;r=r.replace("void main() {",Rs+`
uniform float uMask;
`+(e.vc?`varying float vCl;
`:"")+(e.pf||"")+`
void main() {
`+Yy+(e.vc?`
float gCloud=vCl;`:`
float gCloud=cloudShadow(wPos);`)),r=r.replace("#include <lights_fragment_begin>",kp),e.dull&&(r=r.replace("#include <lights_fragment_maps>",Hp)),e.map&&(r=r.replace("#include <map_fragment>",(e.keepMap?`#include <map_fragment>
`:"")+e.map)),e.rough&&(r=r.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
`+e.rough)),e.nrm&&(r=r.replace("#include <normal_fragment_maps>",(e.keepNrm?`#include <normal_fragment_maps>
`:"")+e.nrm)),e.emi&&(r=r.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
`+e.emi)),e.lp&&(r=r.replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
`+e.lp)),e.ao&&(r=r.replace("#include <aomap_fragment>",e.ao)),r=r.replace("#include <opaque_fragment>",(e.end||"")+`
outgoingLight=applyFog(outgoingLight,wPos,cameraPosition);
#include <opaque_fragment>
`+(i.transparent?"":"gl_FragColor.a=uMask;")),s.fragmentShader=r,i.userData.shader=s};let n=JSON.stringify([e.pv,e.v0,e.v,e.vn,e.pf,e.map,e.rough,e.nrm,e.emi,e.ao,e.lp,e.end,e.vc,e.dull,i.transparent]);return i.customProgramCacheKey=()=>n,i.transparent&&(i.blending=Qo,i.blendSrc=Xr,i.blendDst=Yr,i.blendSrcAlpha=ea,i.blendDstAlpha=qr),i}function Tn(i,e=!1){return i.transparent=!0,i.blending=Qo,i.blendSrc=Xr,i.blendDst=e?qr:Yr,i.blendSrcAlpha=ea,i.blendDstAlpha=qr,i}function Gp(){let e=new Uint8Array(1048576),t=cs(7),n=h=>{let u=new Float32Array(h*h);for(let f=0;f<h*h;f++)u[f]=t();return u},s=(h,u,f,d)=>{let g=f*u,x=d*u,p=Math.floor(g),m=Math.floor(x),_=g-p,S=x-m;_=_*_*(3-2*_),S=S*S*(3-2*S);let M=(T,y)=>h[(m+y)%u*u+(p+T)%u];return Ut(Ut(M(0,0),M(1,0),_),Ut(M(0,1),M(1,1),_),S)},r=(h,u)=>{let f=[];for(let p=0;p<u;p++)f.push([n(h<<p),h<<p]);let d=new Float32Array(512*512),g=9,x=-9;for(let p=0;p<512;p++)for(let m=0;m<512;m++){let _=0,S=1;for(let[M,T]of f)_+=S*s(M,T,m/512,p/512),S*=.5;d[p*512+m]=_,_<g&&(g=_),_>x&&(x=_)}for(let p=0;p<d.length;p++)d[p]=(d[p]-g)/(x-g);return d},o=r(4,6),a=r(8,5),l=r(32,4);for(let h=0;h<512*512;h++)e[h*4]=o[h]*255,e[h*4+1]=a[h]*255,e[h*4+2]=l[h]*255,e[h*4+3]=t()*255;let c=new ys(e,512,512);return c.wrapS=c.wrapT=ai,c.minFilter=ui,c.magFilter=Dt,c.generateMipmaps=!0,c.needsUpdate=!0,c}var to={cv:[],file:new Set},Zy=new Ys,Eu={};function vn(i,e=!0,t=!0,n=8){let s=i+e;if(Eu[s])return Eu[s];let r=new Promise((o,a)=>Zy.load("assets/"+i,l=>{e&&(l.colorSpace=en),t&&(l.wrapS=l.wrapT=ai),l.anisotropy=n,to.file.add(l),o(l)},void 0,()=>a(new Error("Nie wczytano: "+i))));return Eu[s]=r,r}function pn(i,e,t,n={}){let s=document.createElement("canvas");s.width=i,s.height=e,t(s.getContext("2d"),i,e);let r=new qs(s);return n.srgb!==!1&&(r.colorSpace=en),r.anisotropy=n.aniso??8,n.rep&&(r.wrapS=r.wrapT=ai),to.cv.push(r),r}function On(i,e,t=!0){let n=i.length,s=i[0].length,r=new Float32Array((n+(t?1:0))*s*3),o=new Float32Array(r.length/3*2),a=[],l=n+(t?1:0);for(let h=0;h<l;h++)for(let u=0;u<s;u++){let f=i[h%n][u],d=h*s+u;r.set(f,d*3);let g=e(h,u);o[d*2]=g[0],o[d*2+1]=g[1]}for(let h=0;h<l-1;h++)for(let u=0;u<s-1;u++){let f=h*s+u,d=f+1,g=f+s,x=g+1;i[h%n].skip||a.push(f,g,d,d,g,x)}let c=new Mt;if(c.setAttribute("position",new xt(r,3)),c.setAttribute("uv",new xt(o,2)),c.setIndex(a),c.computeVertexNormals(),t){let h=c.attributes.normal;for(let u=0;u<s;u++){let f=u,d=(l-1)*s+u,g=h.getX(f)+h.getX(d),x=h.getY(f)+h.getY(d),p=h.getZ(f)+h.getZ(d),m=Math.hypot(g,x,p)||1;h.setXYZ(f,g/m,x/m,p/m),h.setXYZ(d,g/m,x/m,p/m)}}return c}var Cs=(i,e)=>{let t=i*Math.PI/180,n=e*Math.PI/180;return new H(Math.sin(t)*Math.cos(n),Math.sin(n),Math.cos(t)*Math.cos(n))},Ps={zloto:{n:"Z\u0142ota godzina",o:"Tor wy\u015Bcigowy, dramatyczne chmury",track:"tor",sky:"sky_golden.webp",cab:[[.25,.32,.42],[.1,.095,.09]],skyMode:0,sunU:.5996,sun:Cs(-38,6.7),light:Cs(-38,13),lightC:[1,.6,.3],lightI:8.5,envI:1.15,gain:1,disk:26,cloud:[.93,.8],wind:[.0011,6e-4],fogC:[.4,.35,.33],fogS:[1.25,.62,.24],fog:[62e-5,.012,0,.35],amb:[.46,.48,.55],wet:0,rain:0,night:0,lights:.25,beams:0,exp:1,bloom:.055,rays:.34,flare:1,sat:1.06,con:1.1,vig:.38,lift:[.006,.01,.022],gainC:[1.035,1,.955],ground:[.055,.05,.042],flood:[1.2,1.1,.9],floodG:.05,phys:{grip:19,aero:.45,acc:10.5,pow:560,top:80,brake:17},prof:[20.5,77,14.5]},deszcz:{n:"Ulewa",o:"Mokry tor, mg\u0142a i reflektory",track:"tor",sky:"sky_rain.webp",cab:[[1.1,1.35,1.7],[.34,.36,.4]],skyMode:1,sunU:.4694,sun:Cs(-40,32),light:Cs(-40,55),lightC:[.72,.82,1],lightI:.55,envI:1.25,gain:.74,disk:0,cloud:[0,0],wind:[.003,.001],fogC:[.105,.12,.14],fogS:[.125,.14,.155],fog:[.004,.03,0,1],amb:[.26,.3,.36],wet:1,rain:1,night:0,lights:1.25,beams:.04,exp:1.42,bloom:.085,rays:0,flare:0,sat:.9,con:1.07,vig:.42,lift:[.004,.01,.02],gainC:[.97,1,1.03],ground:[.045,.05,.055],flood:[14,13,11],floodG:.55,spot:15,phys:{grip:14.5,aero:.35,acc:9,pow:520,top:74,brake:12.5},prof:[15,71,11]},noc:{n:"Noc w mie\u015Bcie",o:"Neony i mokre ulice",track:"miasto",sky:"sky_rain.webp",cab:[[1.5,1.7,2.1],[.42,.36,.4]],skyMode:2,sunU:.4694,sun:Cs(-40,32),light:Cs(20,70),lightC:[.55,.62,1],lightI:.22,envI:.95,gain:1,disk:0,cloud:[0,0],wind:[.002,.001],fogC:[.05,.036,.058],fogS:[.06,.04,.06],fog:[.0021,.02,0,.5],amb:[.085,.075,.115],wet:1,rain:.22,night:1,lights:1.35,beams:.028,exp:1.18,bloom:.1,rays:0,flare:0,sat:1.02,con:1.08,vig:.4,lift:[.006,.004,.018],gainC:[1,.99,1.02],ground:[.03,.022,.022],spot:10.5,trails:1,phys:{grip:17,aero:.35,acc:10,pow:540,top:78,brake:15},prof:[17.5,75,12.5]},zachod:{n:"Zach\xF3d w g\xF3rach",o:"Kr\u0119ta asfaltowa trasa, d\u0142ugie cienie",track:"gory",noDust:1,sky:"sky_rally.webp",cab:[[.25,.32,.42],[.1,.095,.09]],skyMode:3,sunU:.6002,sun:Cs(-30,4.2),light:Cs(-30,13),lightC:[1,.7,.46],lightI:7.2,envI:1.15,gain:.9,disk:18,cloud:[.5,.62],wind:[8e-4,5e-4],fogC:[.3,.3,.36],fogS:[.92,.55,.34],fog:[55e-5,.012,0,.6],amb:[.4,.43,.53],wet:0,rain:0,night:0,lights:.55,beams:0,exp:1.04,bloom:.045,rays:.17,flare:.75,sat:1.02,con:1.1,vig:.38,lift:[.004,.007,.018],gainC:[1,1,1],ground:[.07,.066,.055],phys:{grip:18,aero:.4,acc:10.3,pow:550,top:79,brake:16},prof:[19.2,76,13.6]}},Cc=[{n:"Niska",lvl:0,scale:.62,maxPx:640*1138,msaa:0,shadow:1024,shR:34,mb:5,rays:0,refl:.22,aniso:2,terrain:90,trees:750,parts:220,rainN:1200,rocks:260,signs:24,hi:0,mir:3,rough:1},{n:"\u015Arednia",lvl:1,scale:.8,maxPx:900*1600,msaa:0,shadow:1536,shR:48,mb:7,rays:1,refl:.33,aniso:4,terrain:130,trees:1400,parts:420,rainN:2600,rocks:420,signs:36,hi:0,mir:2},{n:"Wysoka",lvl:2,scale:1,maxPx:1200*2133,msaa:2,shadow:2048,shR:62,mb:11,rays:1,refl:.5,aniso:8,terrain:180,trees:2300,parts:700,rainN:4500,rocks:650,signs:48,hi:1,mir:1},{n:"Ultra",lvl:3,scale:1,dpr:2,maxPx:2160*3840,msaa:4,shadow:4096,shR:85,mb:17,rays:1,refl:.75,aniso:16,terrain:230,trees:3600,parts:1100,rainN:7e3,rocks:900,signs:60,hi:1,mir:1}];var Ky={tor:{w:6.6,pts:[[0,-360,60],[0,330,75],[150,420,70],[285,330,60],[235,150,55],[360,40,60],[520,95,70],[640,-20,60],[600,-230,75],[430,-205,45],[330,-330,50],[395,-470,55],[200,-560,70],[20,-520,75]],hill:i=>3.2*Math.sin(i*6.283*2+.6)+2.6*Math.sin(i*6.283*3+2.1)},miasto:{w:6.6,pts:[[0,-300,34],[0,300,34],[170,300,40],[170,150,34],[330,150,36],[330,330,40],[500,330,38],[500,-20,36],[380,-20,34],[380,-190,34],[540,-190,40],[540,-380,40],[190,-380,38],[130,-300,60]],hill:()=>0},gory:{w:5.4,pts:[[0,-300,60],[0,200,50],[-90,290,40],[-40,400,45],[90,430,50],[180,330,45],[130,210,40],[230,120,45],[350,190,45],[450,110,50],[400,-30,45],[500,-130,50],[430,-280,60],[280,-240,40],[230,-350,45],[110,-430,55]],hill:i=>4.5*Math.sin(i*6.283*2+1)+3.2*Math.sin(i*6.283*5)+.35*Math.sin(i*6.283*11+2)}},Pc=class{constructor(e){let t=Ky[e];this.kind=e,this.W=t.w;let n=t.pts,s=n.length,r=[];for(let x=0;x<s;x++){let p=n[(x+s-1)%s],m=n[x],_=n[(x+1)%s],S=p[0]-m[0],M=p[1]-m[1],T=_[0]-m[0],y=_[1]-m[1],v=Math.hypot(S,M),b=Math.hypot(T,y);S/=v,M/=v,T/=b,y/=b;let U=Ge(S*T+M*y,-1,1),I=Math.acos(U)/2,k=m[2]/Math.tan(I);k=Math.min(k,v*.48,b*.48);let V=[m[0]+S*k,m[1]+M*k],O=[m[0]+T*k,m[1]+y*k],q=k*Math.tan(I),ie=S+T,oe=M+y,X=Math.hypot(ie,oe)||1,J=q/Math.sin(I),Z=m[0]+ie/X*J,ce=m[1]+oe/X*J,be=Math.atan2(V[1]-ce,V[0]-Z),me=Math.atan2(O[1]-ce,O[0]-Z),ke=me-be;for(;ke>Math.PI;)ke-=2*Math.PI;for(;ke<-Math.PI;)ke+=2*Math.PI;let fe=Math.max(4,Math.ceil(Math.abs(ke)*q/2));for(let _e=0;_e<=fe;_e++){let He=be+ke*_e/fe;r.push([Z+Math.cos(He)*q,ce+Math.sin(He)*q])}}let o=(x,p)=>{let m=[0];for(let y=0;y<x.length;y++){let v=x[y],b=x[(y+1)%x.length];m.push(m[y]+Math.hypot(b[0]-v[0],b[1]-v[1]))}let _=m[x.length],S=Math.round(_/p),M=[],T=0;for(let y=0;y<S;y++){let v=y*_/S;for(;m[T+1]<v;)T++;let b=x[T],U=x[(T+1)%x.length],I=(v-m[T])/(m[T+1]-m[T]||1);M.push([Ut(b[0],U[0],I),Ut(b[1],U[1],I)])}return[M,_]},[a]=o(r,3);for(let x=0;x<(e==="miasto"?14:26);x++)a=a.map((p,m)=>{let _=a[(m+a.length-1)%a.length],S=a[(m+1)%a.length];return[(_[0]+S[0]+2*p[0])/4,(_[1]+S[1]+2*p[1])/4]});let l;[a,l]=o(a,3);let c=0,h=1e9,u=0,f=e==="gory"?-60:60;a.forEach((x,p)=>{let m=Math.hypot(x[0]-u,x[1]-f);m<h&&(h=m,c=p)}),a=[...a.slice(c),...a.slice(0,c)];let d=a.length;this.N=d,this.L=l,this.ds=l/d,this.x=new Float32Array(d),this.z=new Float32Array(d),this.y=new Float32Array(d),this.tx=new Float32Array(d),this.tz=new Float32Array(d),this.k=new Float32Array(d),this.ty=new Float32Array(d);let g=t.hill(0);for(let x=0;x<d;x++){this.x[x]=a[x][0],this.z[x]=a[x][1];let p=x/d,m=Math.min(p,1-p)*l;this.y[x]=(t.hill(p)-g)*$t(90,260,m)}for(let x=0;x<d;x++){let p=(x+d-1)%d,m=(x+1)%d,_=this.x[m]-this.x[p],S=this.z[m]-this.z[p],M=Math.hypot(_,S);this.tx[x]=_/M,this.tz[x]=S/M,this.ty[x]=(this.y[m]-this.y[p])/M}for(let x=0;x<d;x++){let p=(x+d-2)%d,m=(x+2)%d;this.k[x]=(this.tz[p]*this.tx[m]-this.tx[p]*this.tz[m])/(4*this.ds)}this.smK=this.blur(this.k,8),this.wide=this.blur(this.k,22),this.bl=new Float32Array(d),this.br=new Float32Array(d);for(let x=0;x<d;x++){let p=this.wide[x],m,_;e==="miasto"?m=_=1.5:e==="gory"?(m=_=3,m+=Ge(-p*150,0,2.5),_+=Ge(p*150,0,2.5)):(m=5.5+Ge(-p*900,0,9),_=5.5+Ge(p*900,0,9)),this.bl[x]=m,this.br[x]=_}this.bl=this.blur(this.bl,10),this.br=this.blur(this.br,10),this.cell=24,this.hash=new Map;for(let x=0;x<d;x++){let p=Math.floor(this.x[x]/24)+","+Math.floor(this.z[x]/24);(this.hash.get(p)||this.hash.set(p,[]).get(p)).push(x)}this.line=this.raceLine(),this.vmax=null}blur(e,t){let n=e.length,s=new Float32Array(n);for(let r=0;r<n;r++){let o=0,a=0;for(let l=-t;l<=t;l++){let c=1-Math.abs(l)/(t+1);o+=e[(r+l+n*2)%n]*c,a+=c}s[r]=o/a}return s}raceLine(){let e=this.N,t=new Float32Array(e),n=this.W-1.55,s=o=>this.x[o]+this.tz[o]*t[o],r=o=>this.z[o]-this.tx[o]*t[o];for(let o=0;o<500;o++){let a=o<250?6:2;for(let l=0;l<e;l++){let c=(l+e-a)%e,h=(l+a)%e,u=(s(c)+s(h))/2,f=(r(c)+r(h))/2,d=(u-this.x[l])*this.tz[l]-(f-this.z[l])*this.tx[l];t[l]=Ge(Ut(t[l],d,.55),-n,n)}}return this.blur(t,3)}speedProfile(e,t,n){let s=this.N,r=new Float32Array(s),o=this.ds,a=c=>this.x[(c+s)%s]+this.tz[(c+s)%s]*this.line[(c+s)%s],l=c=>this.z[(c+s)%s]-this.tx[(c+s)%s]*this.line[(c+s)%s];for(let c=0;c<s;c++){let u=a(c)-a(c-4),f=l(c)-l(c-4),d=a(c+4)-a(c),g=l(c+4)-l(c),x=Math.hypot(u,f),p=Math.hypot(d,g),m=Math.abs(u*g-f*d)/(x*p)/((x+p)/2)+1e-5;r[c]=Math.min(t,Math.sqrt(e/m))}for(let c=0;c<2;c++)for(let h=s-1;h>=0;h--){let u=r[(h+1)%s];r[h]=Math.min(r[h],Math.sqrt(u*u+2*n*o))}return r}locate(e,t,n=-1){let s=-1,r=1e9,o=this.N,a=u=>{let f=(this.x[u]-e)**2+(this.z[u]-t)**2;f<r&&(r=f,s=u)};if(n>=0){for(let u=-14;u<=14;u++)a((n+u+o)%o);r>900&&(s=-1)}if(s<0){r=1e9;for(let u=1;u<4&&s<0;u+=2){let f=Math.floor(e/24),d=Math.floor(t/24);for(let g=-u;g<=u;g++)for(let x=-u;x<=u;x++){let p=this.hash.get(f+g+","+(d+x));p&&p.forEach(a)}}if(s<0)for(let u=0;u<o;u++)a(u)}let l=e-this.x[s],c=t-this.z[s],h=l*this.tx[s]+c*this.tz[s];return{i:s,s:s*this.ds+h,d:l*this.tz[s]-c*this.tx[s]}}at(e,t=0,n={}){let s=this.N,r=e/this.ds;r=(r%s+s)%s;let o=Math.floor(r),a=(o+1)%s,l=r-o,c=d=>d[o]+(d[a]-d[o])*l,h=c(this.tx),u=c(this.tz),f=Math.hypot(h,u);return h/=f,u/=f,n.i=o,n.tx=h,n.tz=u,n.x=c(this.x)+u*t,n.z=c(this.z)-h*t,n.y=c(this.y),n.ty=c(this.ty),n.k=c(this.smK),n.line=c(this.line),n.bl=c(this.bl),n.br=c(this.br),n}dist(e,t){let n=this.locate(e,t);return Math.hypot(e-this.x[n.i],t-this.z[n.i])}};var Jy=`
uniform sampler2D uSky; uniform float uRot,uMode,uGain; varying vec3 vD; ${Rs}
vec3 dec(vec3 e){ vec3 x=pow(e,vec3(2.2)); return x/max(1.-x,.02); }
vec3 skyAt(vec3 d){
  float el=asin(clamp(d.y,-1.,1.))/1.5707963; float u=atan(d.z,d.x)/6.2831853+uRot;
  float v=clamp(el,.004,.998); float fade=smoothstep(.0,.25,el);
  // dwufazowy przeplyw: chmury powoli plyna i przeksztalcaja sie
  vec2 w=(texture2D(uNoise,vec2(u*3.,el*1.5)+uTime*.0006).rg-.5); vec2 fl=vec2(.012+.010*w.x,.012*w.y)*fade;
  float p=uTime*.022; float a=fract(p),b=fract(p+.5); float m=abs(a*2.-1.);
  vec2 dx=vec2(dFdx(d.x)+dFdx(d.z),dFdx(d.y))*.2, dy=vec2(dFdy(d.x)+dFdy(d.z),dFdy(d.y))*.2;
  vec3 A=textureGrad(uSky,vec2(u-fl.x*(a-.5),v-fl.y*(a-.5)),dx,dy).rgb, B=textureGrad(uSky,vec2(u-fl.x*(b-.5),v-fl.y*(b-.5)),dx,dy).rgb;
  return dec(mix(A,B,m));
}
vec3 grade(vec3 c,vec3 d){
  float l=dot(c,vec3(.25,.6,.15)); float s=max(dot(d,uSunDir),0.);
  if(uMode<.5){ // zlota godzina: glebsze chmury, ciepla poswiata przy sloncu
    c=mix(vec3(l),c,1.12); c*=mix(.62,1.25,smoothstep(.12,.75,l)); 
    float w=pow(s,3.); c*=mix(vec3(.86,.97,1.10),vec3(1.32,.92,.52),w); c+=vec3(1.,.42,.10)*pow(s,26.)*.5; 
    c*=mix(vec3(1.),vec3(1.25,1.02,.80),smoothstep(.45,1.2,l)*(1.-w));
  } else if(uMode<1.5){ c=vec3(l)*vec3(.80,.93,1.10); c*=mix(.40,1.05,smoothstep(.1,.6,l)); c*=.62+.25*smoothstep(.5,.0,d.y); }
  else if(uMode<2.5){ float q=smoothstep(.08,.75,l); vec3 g=mix(vec3(.010,.013,.030),vec3(.150,.105,.165),q); float hz=exp(-max(d.y,0.)*5.5); g+=vec3(.40,.19,.17)*hz*(.22+q*1.5)+vec3(.05,.10,.20)*q*exp(-max(d.y,0.)*2.)*(.5+.5*sin(atan(d.z,d.x)*2.+1.)); c=g; }
  else { c=mix(vec3(l),c,.80); float w=pow(s,2.6); c*=mix(vec3(.84,.92,1.14),vec3(1.30,.93,.66),w); c*=mix(.62,1.12,smoothstep(.15,.7,l)); c+=vec3(1.,.42,.14)*pow(s,16.)*.42+vec3(.42,.19,.10)*exp(-max(d.y,0.)*8.)*(.18+.62*w); }
  return c*uGain;
}
#ifdef SUN
uniform float uSunDisk;
#endif
void main(){ vec3 d=normalize(vD); vec3 up=vec3(d.x,max(d.y,.0),d.z); vec3 c=grade(skyAt(normalize(up+vec3(0.,.0001,0.))),d);
  float s=max(dot(d,uSunDir),0.);
  if(uSunDisk>0.){ c+=vec3(1.,.66,.32)*(smoothstep(.99975,.99995,s)*uSunDisk+pow(s,900.)*uSunDisk*.10+pow(s,120.)*uSunDisk*.012); }
  c=mix(c,uFogCol*1.02+(uFogSun-uFogCol)*pow(s,6.)*.85,(1.-smoothstep(-.02,.11,d.y))*uFogP.w);
  #ifdef ENV
  if(d.y<0.) c=mix(c*.35,uGround,smoothstep(0.,-.06,d.y)); c=min(c,vec3(14.));
  #endif
  gl_FragColor=vec4(c,1.); }`,Ic=class{constructor(){this.u={uSky:{value:null},uRot:{value:0},uMode:{value:0},uGain:{value:1},uSunDisk:{value:0},uGround:{value:new Be}};let e=n=>new kt({uniforms:{...rt,...this.u},defines:n,vertexShader:"varying vec3 vD; void main(){ vD=position; vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position*800.,1.); gl_Position=p.xyww; gl_Position.z*=.99999; }",fragmentShader:(n.ENV?`uniform vec3 uGround;
`:"")+`uniform float uSunDisk;
`+Jy,side:bn,depthWrite:!1,depthFunc:vs}),t=new Ss(1,48,32);this.mesh=new st(t,e({})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=1e3,this.mesh.layers.enable(1),this.mesh.layers.enable(2),this.envMesh=new st(t,e({ENV:1})),this.envMesh.frustumCulled=!1,this.envScene=new es,this.envScene.add(this.envMesh)}async load(e,t){let n=await vn(e.replace(".webp",t?".webp":"_s.webp"),!1,!0,4);n.wrapT=Hn,this.u.uSky.value=n}env(e){let t=new jr(e),n=t.fromScene(this.envScene,0,.1,2e3);return t.dispose(),this.rt&&this.rt.dispose(),this.rt=n,n.texture}};var Au=`
uniform sampler2D uRefl; uniform vec2 uRes; uniform float uReflOn;
vec3 wetReflect(vec3 n,float blur){ vec2 uv=gl_FragCoord.xy/uRes; uv.x=1.-uv.x; vec2 o=vec2(-n.x,n.z)*.55; 
  float j=h21(gl_FragCoord.xy+fract(uTime)*71.)-.5; vec3 c=vec3(0.); float w=0.;
  for(int i=0;i<5;i++){ float t=(float(i)-1.6+j)*.5; float k=exp(-t*t*.8); vec2 q=clamp(uv+o*(.6+.3*float(i))+vec2(0.,t*blur),.002,.998); c+=min(textureLod(uRefl,q,0.).rgb,vec3(9.))*k; w+=k; }
  return c/w; }`,Vp="vec3 nAt(vec3 t,float k){ return normalize(vec3((t.xy*2.-1.)*k,1.)); }";async function Wp(i,e,t,n){let s=i.W,r=i.N,o=new Lt,a=e==="gory",l=e==="miasto",c=(V,O,q=0)=>[i.x[V]+i.tz[V]*O,i.y[V]+q,i.z[V]-i.tx[V]*O],[h,u,f,d,g]=await Promise.all([vn("asphalt_d.webp",!0,!0,n.aniso),vn("asphalt_n.webp",!1,!0,n.aniso),vn(a?"dry_d.webp":"grass_d.webp",!0,!0,n.aniso),vn("grass_n.webp",!1,!0,n.aniso),vn(a?"grass_d.webp":"gravel_d.webp",!0,!0,n.aniso)]),x=[-1,-.75,-.5,-.25,0,.25,.5,.75,1],p=[];for(let V=0;V<r;V++)p.push(x.map(O=>c(V,O*s,.05*(1-O*O)-.05)));let m=On(p,(V,O)=>[x[O]*s,V*i.ds]),_=i.speedProfile(19,78,15),S=x.length,M=new Float32Array((r+1)*S*2);for(let V=0;V<=r;V++)for(let O=0;O<S;O++){let q=V%r;M[(V*S+O)*2]=i.line[q],M[(V*S+O)*2+1]=Ge((_[q]-_[(q+6)%r])*.55,0,1)+Math.min(1,Math.abs(i.smK[q])*30)*.5}m.setAttribute("aRd",new xt(M,2));let T=i.L.toFixed(3),y=`
    vec2 q=vRd; float s=q.y; vec3 t1=texture2D(map,q/2.7).rgb; vec3 t2=texture2D(map,q.yx/7.3+.37).rgb; float fine=t1.g*.6+t2.g*.4;
    float n1=texture2D(uNoise,q/vec2(37.,61.)).r,n2=texture2D(uNoise,q/vec2(5.,43.)).g,n3=texture2D(uNoise,vec2(q.x/1.9,s/210.)).b;
    float w0=fine*4.6; vec3 col=vec3(.058,.060,.066)*(.38+w0*.85)*(.80+.45*n1); col*=.92+.16*n3;
    float ln=exp(-pow((q.x-vEx.x)/1.9,2.)); float str=smoothstep(.35,.75,texture2D(uNoise,vec2(q.x*.9,s/130.)).b); col*=mix(1.,.62,ln*(.45+.55*str));
    // slady hamowania i poslizgow
    float sk=smoothstep(.60,.70,texture2D(uNoise,vec2(q.x*.62+floor(s/170.)*.37,s/75.)).b)*smoothstep(.45,.6,n2); col*=mix(1.,.42,sk*clamp(vEx.y*1.4,.12,1.)); 
    // laty i spoiny
    float seam=smoothstep(.05,.0,abs(q.x+.2+.02*sin(s*.7)))*.25; col*=1.-seam; float px=fwidth(q.x)+1e-4,py=fwidth(s)+1e-4;
    float ld=${l?`abs(abs(q.x)-${(s-.35).toFixed(2)})`:`abs(abs(q.x)-${(s-.16).toFixed(2)})`}; float wl=1.-smoothstep(${l?".06":".085"}-px,${l?".06":".085"}+px,ld);
    ${l?`float dash=(1.-smoothstep(.06-px,.06+px,abs(abs(q.x)-${(s/3).toFixed(2)})))*step(fract(s/9.),.38); wl=max(wl,dash);`:""}
    // linia startu + pola startowe
    float sm=mod(s+${(i.L/2).toFixed(3)},${T})-${(i.L/2).toFixed(3)}; 
    if(sm>-.1&&sm<1.3&&abs(q.x)<${(s-.3).toFixed(2)}){ float ck=mod(floor(q.x/.6)+floor(sm/.6),2.); wl=max(wl,ck*step(0.,sm)*step(sm,1.2)); }
    if(sm<-3.&&sm>-108.){ float k=floor((-sm-3.)/8.); float o=(-sm-3.)-k*8.; float cx=mod(k,2.)<.5?${(2.6*s/6.6).toFixed(3)}:${(-2.6*s/6.6).toFixed(3)}; if(k<12.){ float bx=abs(q.x-cx); float bar=step(o,.16)*step(bx,1.25); float sd=step(abs(bx-1.2),.06)*step(o,1.7); wl=max(wl,max(bar,sd)); } }
    wl*=.62+.38*smoothstep(.25,.6,n2+fine*2.); col=mix(col,vec3(.55,.54,.51),wl*.88);
    float dirt=smoothstep(${(s-1.6).toFixed(2)},${s.toFixed(2)},abs(q.x)); col=mix(col,vec3(.16,.135,.10)*(.6+w0*.5),dirt*.45*n1);
    float puddle=smoothstep(.46,.66,n1*.75+n2*.32+.16*smoothstep(3.,6.5,abs(q.x)))*uWet; float wetA=uWet*(.75+.25*n2);
    col*=mix(1.,.42,wetA); diffuseColor.rgb=col; vec3 nT=nAt(texture2D(normalMap,q/2.7).rgb,mix(1.15,.35,wetA)*(1.-puddle)); 
    if(uWet>.5&&uRain>0.){ vec2 rp=q*2.2; vec2 ic=floor(rp); float h=h21(ic); vec2 fc=fract(rp)-.5-(vec2(h,fract(h*17.))-.5)*.5; float tt=fract(uTime*(1.1+h*.5)+h*9.); float rr=length(fc); float ring=sin((rr-tt*.45)*46.)*exp(-abs(rr-tt*.45)*22.)*(1.-tt); float fd=exp(-length(vViewPosition)*.045); nT.xy+=normalize(fc+1e-4)*ring*.45*uRain*fd; nT=normalize(nT);} 
    float rgh=mix(mix(.80,.52,ln*str*.8),mix(.30,.05,puddle),wetA); rgh=mix(rgh,.45,wl*.4*(1.-wetA)); float lineW=wl;`,v={uRain:rt.uRain??={value:0}},b=Ln(new Xt({map:h,normalMap:u,roughness:1,metalness:0,envMapIntensity:.9}),{u:v,pv:"attribute vec2 aRd; varying vec2 vRd; varying vec2 vEx; varying vec3 vT;",v0:"vRd=uv; vEx=aRd;",pf:"varying vec2 vRd; varying vec2 vEx; "+Vp+Au,map:y,rough:"roughnessFactor=rgh;",nrm:"{ vec3 dp1=dFdx(wPos),dp2=dFdy(wPos); vec2 d1=dFdx(vRd),d2=dFdy(vRd); vec3 T=normalize(dp1*d2.y-dp2*d1.y),Bt=normalize(dp2*d1.x-dp1*d2.x); if(d1.x*d2.y-d2.x*d1.y<0.){T=-T;Bt=-Bt;} vec3 up=vec3(0.,1.,0.); vec3 wn=normalize(T*nT.x+Bt*nT.y+up*nT.z); normal=normalize((viewMatrix*vec4(wn,0.)).xyz); }",end:`
    if(uNight>.5){ // sodowe i neonowe swiatlo latarni liczone analitycznie
      float P=36.; float ds=mod(vRd.y+P*.5,P)-P*.5; float sd=mod(floor((vRd.y+P*.5)/P),2.)<.5?1.:-1.; float dx=vRd.x-sd*${(s-1.6).toFixed(2)}; float r2=ds*ds+dx*dx; float pool=1./(1.+r2*.030); pool*=pool; outgoingLight+=diffuseColor.rgb*vec3(1.0,.74,.46)*pool*6.5;
      float P2=54.; float k2=floor(vRd.y/P2); float d2=mod(vRd.y,P2)-P2*.5; float h=h11(k2+3.); vec3 nc=.55+.45*cos(6.283*(h+vec3(0.,.33,.67))); nc=mix(nc,vec3(1.,.12,.45),step(.6,h)); float sd2=h11(k2*1.7)<.5?1.:-1.; float ed=(${s.toFixed(1)}+2.5-vRd.x*sd2); outgoingLight+=diffuseColor.rgb*nc*7./(1.+ed*ed*.12+d2*d2*.02);
    }
    if(uReflOn>.5&&uWet>.05){ vec3 wn=normalize((vec4(normal,0.)*viewMatrix).xyz); vec3 V=normalize(cameraPosition-wPos); float ndv=max(V.y,.0); float F=.025+.975*pow(1.-ndv,5.); F=mix(F*.72,min(F*1.9+.05,1.),puddle)*(1.-lineW*.25); vec3 rc=wetReflect(vec3(wn.x*viewMatrix[0][0]+wn.z*viewMatrix[2][0],0.,wn.x*viewMatrix[0][2]+wn.z*viewMatrix[2][2]),mix(.11,.022,puddle)); vec3 spec=reflectedLight.indirectSpecular; outgoingLight=outgoingLight-spec*uWet+rc*F*uWet; }`}),U=new st(m,b);U.receiveShadow=!0,U.layers.enable(2),U.frustumCulled=!1,U.renderOrder=1,o.add(U);let I=V=>{let O=[],q=[],ie=[0,.12,.3,.55,.8,1,1.35];for(let J=0;J<r;J++){let Z=(V>0?i.bl:i.br)[J],ce=ie.map((be,me)=>{let ke=s+be*Z+(me===6?6:0),fe=-.012-(me===0?0:.03);return l||(fe+=me===6?a?-.1:-.6:0),c(J,V*ke,fe)});V<0&&ce.reverse(),O.push(ce)}let oe=On(O,(J,Z)=>{let ce=V<0?6-Z:Z,be=(V>0?i.bl:i.br)[J%r];return[V*(s+ie[ce]*be),J*i.ds]}),X=new Float32Array((r+1)*7*2);for(let J=0;J<=r;J++)for(let Z=0;Z<7;Z++){let ce=V<0?6-Z:Z,be=(J*7+Z)*2;X[be]=ie[ce];let me=(V>0?i.bl:i.br)[J%r];X[be+1]=Ge((me-6.5)/5,0,1)}return oe.setAttribute("aRd",new xt(X,2)),oe},k=Ln(new Xt({map:f,normalMap:d,roughness:1}),{dull:!l,u:{tGr:{value:g},tAs:{value:h}},pv:"attribute vec2 aRd; varying vec2 vRd; varying vec2 vEx;",v0:"vRd=uv; vEx=aRd;",pf:"varying vec2 vRd; varying vec2 vEx; uniform sampler2D tGr; uniform sampler2D tAs;"+Vp+Au,map:`vec2 q=vRd; float n1=texture2D(uNoise,q/47.).r,n2=texture2D(uNoise,q/9.).g; float e=abs(q.x)-${s.toFixed(2)};
      ${l?"vec3 col=vec3(.10,.10,.105)*(.6+texture2D(tAs,q/1.8).g*5.)*(.7+.5*n1); float sl=step(fract(q.y/1.5),.02)+step(fract(q.x/1.5),.02); col*=1.-.35*min(sl,1.); col*=mix(1.,.5,uWet); float gr=0.; float puddle=smoothstep(.5,.7,n1)*uWet;":a?"vec3 a=texture2D(map,q/3.1).rgb,b=texture2D(tGr,q/2.6).rgb; vec3 col=mix(b*vec3(.70,.84,.44),a*vec3(.80,.76,.56),smoothstep(.30,.62,n1+n2*.4-.18))*(.50+.35*n1); float ap=1.-smoothstep(.55,.95,e+(n2-.5)*.6); vec3 as=vec3(.070,.070,.073)*(.5+texture2D(tAs,q/2.7).g*4.); col=mix(col,as,ap*.94); float gr=1.-ap; float puddle=0.;":`vec3 g1=texture2D(map,q/2.3).rgb,g2=texture2D(map,q.yx/8.7).rgb; vec3 col=mix(g1,g2,.45)*vec3(.66,.86,.40)*(.42+.62*n1); col=mix(col,col*vec3(1.55,1.2,.75),smoothstep(.5,.75,n2)*.55);
        float gr=1.; vec3 gv=texture2D(tGr,q/2.1).rgb*vec3(1.0,.98,.95)*.62; float gz=vEx.y*smoothstep(1.6,2.2,e+n2*.6)*(1.-smoothstep(.93,1.,vEx.x)); col=mix(col,gv,gz); 
        float ap=1.-smoothstep(1.25,1.6,e+(n2-.5)*.5); vec3 as=vec3(.075,.074,.075)*(.5+texture2D(tAs,q/2.7).g*4.); as=mix(as,vec3(.15,.12,.08),n2*.5); col=mix(col,as,ap*.92); gr=1.-ap;
        float mow=step(.5,fract(q.y/13.)); col*=1.-.07*mow*gr*(1.-gz); float puddle=0.; col*=mix(1.,.55,uWet);`} 
      diffuseColor.rgb=col;`,rough:`roughnessFactor=mix(.95,${l?".12":".55"},uWet);`,nrm:`{vec3 nT=nAt(texture2D(normalMap,q/2.3).rgb,${l?".0":"1.6*gr"}); vec3 wn=normalize((vec4(normal,0.)*viewMatrix).xyz); wn=normalize(wn+vec3(nT.x,0.,nT.y)*.8); normal=normalize((viewMatrix*vec4(wn,0.)).xyz);}`,end:l?"{ float P=36.; float ds=mod(vRd.y+P*.5,P)-P*.5; float r2=ds*ds+e*e; float pool=1./(1.+r2*.04); outgoingLight+=diffuseColor.rgb*vec3(1.,.74,.46)*pool*pool*4.; if(uReflOn>.5){ vec3 V=normalize(cameraPosition-wPos); float F=.03+.97*pow(1.-max(V.y,0.),5.); outgoingLight+=wetReflect(vec3(0.),.12)*F*.8*uWet; } }":""});for(let V of[1,-1]){let O=new st(I(V),k);O.receiveShadow=!0,O.layers.enable(2),O.frustumCulled=!1,O.renderOrder=3,o.add(O)}{let V=Ln(new Xt({roughness:.6}),{pv:"varying vec2 vRd;",v0:"vRd=uv;",pf:"varying vec2 vRd;"+Au,map:`vec2 q=vRd; float py=fwidth(q.y)+1e-4; float ph=fract(q.y/${l?"2.":"3.2"}); float w=py/3.2; float c=smoothstep(.5-w,.5+w,ph)-smoothstep(1.-w,1.,ph); c=mix(c,.5,clamp(w*1.4,0.,1.));
      float n=texture2D(uNoise,q/vec2(1.3,7.)).b,n2=texture2D(uNoise,q/vec2(3.,31.)).g; vec3 col=mix(vec3(.50,.035,.028),vec3(.62,.60,.56),c); col*=.55+.6*n; col=mix(col,vec3(.045),smoothstep(.45,.75,n2)*.62); 
      ${l||a?"":"float gb=smoothstep(1.02,1.06,q.x); col=mix(col,vec3(.05,.20,.09)*(.6+.6*n),gb);"} col*=mix(1.,.62,uWet); diffuseColor.rgb=col;`,rough:"roughnessFactor=mix(.72,.16,uWet);",end:"if(uReflOn>.5&&uWet>.05){ vec3 V=normalize(cameraPosition-wPos); float F=.03+.97*pow(1.-max(V.y,0.),5.); outgoingLight+=wetReflect(vec3(0.),.08)*F*.6*uWet; }"});for(let O of[1,-1]){let q=[],ie=!1;for(let J=0;J<r;J++){let Z=i.wide[J]*O,ce=l?Math.abs(i.wide[J])>.006:Z>.0035||Z<-.0042||i.wide[(J+r-26)%r]*O<-.006,me=(l?[[-.02,0],[.25,.05],[.55,.055],[.6,-.02]]:a?[[-.02,-.004],[.25,.03],[.85,.07],[.95,-.05]]:[[-.02,-.004],[.25,.03],[.95,.075],[1.02,.03],[1.9,.02],[1.92,-.05]]).map(ke=>c(J,O*(s+ke[0]),ke[1]));O<0&&me.reverse(),me.skip=!ce,ie||=ce,q.push(me)}let oe=q[0].length,X=l?[0,.25,.55,.6]:a?[0,.25,.85,.95]:[0,.25,.95,1.02,1.9,1.92];if(ie){let J=new st(On(q,(Z,ce)=>[X[O<0?oe-1-ce:ce],Z*i.ds]),V);J.receiveShadow=!0,J.layers.enable(2),J.frustumCulled=!1,o.add(J)}}}return t.add(o),{grp:o,road:U,mat:b}}function Bn(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Mt;l.morphTargetsRelative=a;let c=0;for(let h=0;h<i.length;++h){let u=i[h],f=0,d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in u.attributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(u.attributes[g]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in u.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[g].length!==i[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;o[g]===void 0&&(o[g]=[]),o[g].push(u.morphAttributes[g]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(t)g=u.index.count;else if(u.attributes.position!==void 0)g=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,h),c+=g}}if(t){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=i[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=qp(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let x=0;x<o[h].length;++x)d.push(o[h][x][f]);let g=qp(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}}return l}function qp(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?Pn:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new xt(o,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let f=0,d=h.count;f<d;f++)for(let g=0;g<t;g++){let x=h.getComponent(f,g);a.setComponent(f+u,g,x)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}var $y=new Float64Array(1),AS=new Int32Array($y.buffer);function Ru(i,e){if(e===tu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Jr||e===ha){let t=i.getIndex();if(t===null){let r=[],o=i.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Jr)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var mn=(i,e,t)=>new H(i,e,t),jy=()=>new Ke,LS=mn(0,1,0),Yt=(i,e,t,n,s,r,o=0)=>{let a=new xn(i,e,t);return a.rotateY(o),a.translate(n,s,r),a},Ct=(i,e={})=>Ln(new Xt(i),e);function Lc(i,e,t){let n=0,s=1,r=1;for(let o=0;o<4;o++)n+=s*(Math.sin(i*r*.0061+t+o*1.7+1.3*Math.sin(e*r*.0043+o))*Math.cos(e*r*.0057-t*2+o*2.3+1.1*Math.sin(i*r*.0049+o*3))),s*=.5,r*=2.07;return n}async function Xp(i,e,t,n){let s=new Lt;t.add(s);let r=i.N,o=i.W,a=cs(e==="miasto"?11:e==="gory"?23:5),l=e==="miasto",c=e==="gory",h={grp:s,upd:[],lamps:[]},u=N=>{for(let Y of[].concat(N))n.lvl>1&&Y.layers.enable(1),n.lvl>2&&Y.layers.enable(2);return N},f=(N,Y=!0)=>{if(Array.isArray(N)){for(let B of N)f(B,Y);return N}return N.layers.enable(1),Y&&N.layers.enable(2),N},d=(N,Y,B=0)=>(N=(N%r+r)%r,[i.x[N]+i.tz[N]*Y,i.y[N]+B,i.z[N]-i.tx[N]*Y]),g=N=>Math.round(N/i.ds),x=N=>(N=(N%r+r)%r,Math.atan2(i.tx[N],i.tz[N])),p=h.cull=[],m=(N,Y,B,$={})=>{if(B.length>40&&!$.whole){let F=new Map;for(let A of B){let D=Math.floor(A.x/($.cell||220))+","+Math.floor(A.z/($.cell||220));(F.get(D)||F.set(D,[]).get(D)).push(A)}return[...F.values()].map(A=>{let D=m(N,Y,A,{...$,whole:!0});if(D.frustumCulled=!0,D.computeBoundingSphere(),$.far){let G=D.boundingSphere;p.push({m:D,x:G.center.x,z:G.center.z,r:G.radius+$.far*(.7+.15*n.lvl)})}return D})}if(B[0]?.t){let F=new Mt;for(let D in N.attributes)F.setAttribute(D,N.attributes[D]);F.setIndex(N.index);let A=new Float32Array(B.length*4);B.forEach((D,G)=>A.set(D.t,G*4)),F.setAttribute("aT",new Ft(A,4)),N=F}let Q=new Wn(N,Y,B.length),P=jy(),z=new rn;return B.forEach((F,A)=>{z.setFromEuler(new _n(F.rx||0,F.ry||0,F.rz||0)),P.compose(mn(F.x,F.y,F.z),z,F.s?.isVector3?F.s:mn(F.s||1,F.s||1,F.s||1)),Q.setMatrixAt(A,P),F.c&&Q.setColorAt(A,F.c)}),Q.castShadow=$.cast??!0,Q.receiveShadow=$.recv??!0,Q.frustumCulled=!1,s.add(Q),Q},_=1e9,S=-1e9,M=1e9,T=-1e9;for(let N=0;N<r;N++)_=Math.min(_,i.x[N]),S=Math.max(S,i.x[N]),M=Math.min(M,i.z[N]),T=Math.max(T,i.z[N]);let y=(_+S)/2,v=(M+T)/2,b=(N,Y,B)=>{let $=i.locate(N,Y),Q=$.d>0?i.bl[$.i]:i.br[$.i],P=Math.hypot(N-i.x[$.i],Y-i.z[$.i]),z=i.y[$.i],F=P-o-Q;if(l)return{h:-.08,d:P,e:F,q:$};let A=N-y,D=Y-v,G=Math.hypot(A/((S-_)/2+60),D/((T-M)/2+60)),re=c?Lc(N*1.5,Y*1.5,4)*16+10+$t(.95,1.9,G)*95*(1+.35*Lc(N*.8,Y*.8,9)):Lc(N,Y,2)*7+3+$t(.95,1.75,G)*62*(1+.4*Lc(N*.7,Y*.7,7)),Ae=rt.uSunDir.value.x,Ue=rt.uSunDir.value.z,ze=Math.hypot(Ae,Ue)*Math.hypot(A,D)||1,L=1-.8*$t(.55,.95,(A*Ae+D*Ue)/ze),ge=Ut(z-.05,z*.3+Math.max(re*L,-3),$t(c?6:16,c?85:170,F));return B&&(ge-=2.2*(1-$t(1,c?11:14,F))),{h:ge,d:P,e:F,q:$}};h.hAt=b;let[U,I,k]=await Promise.all([vn(c?"dry_d.webp":"grass_d.webp",!0,!0,n.aniso),vn(c?"rocky_n.webp":"grass_n.webp",!1,!0,n.aniso),vn(c?"rocky_d.webp":"grass_d.webp",!0,!0,n.aniso)]);if(l){let N=new Jt(2600,2600);N.rotateX(-Math.PI/2),N.translate(y,-.12,v);let Y=new st(N,Ct({color:789518,roughness:.6}));Y.frustumCulled=!1,Y.layers.enable(2),s.add(Y)}else{let N=n.terrain,Y=640,B=S-_+Y*2,$=T-M+Y*2,Q=new Jt(B,$,N,N);Q.rotateX(-Math.PI/2),Q.translate(y,0,v);let P=Q.attributes.position;for(let A=0;A<P.count;A++)P.setY(A,b(P.getX(A),P.getZ(A),!0).h);Q.computeVertexNormals();let z=Ct({map:U,roughness:1},{dull:!0,u:{tR:{value:k}},pf:"uniform sampler2D tR;",map:`vec2 q=wPos.xz; vec3 a=texture2D(map,q/4.7).rgb,b=texture2D(map,q.yx/23.).rgb; float n1=texture2D(uNoise,q/170.).r,n2=texture2D(uNoise,q/31.).g; float slope=1.-normalize((vec4(normalize(vNormal),0.)*viewMatrix).xyz).y;
      ${c?"vec3 r=texture2D(tR,q/9.).rgb*texture2D(tR,q.yx/41.).rgb*2.2; vec3 col=mix(a,b,.5)*mix(vec3(.50,.58,.34),vec3(.70,.64,.44),smoothstep(.35,.65,n2))*(.40+.55*n1); col=mix(col,r*vec3(.44,.42,.40),clamp(smoothstep(.04,.20,slope)+smoothstep(.70,.78,n2)*.5,0.,1.)); float n4=texture2D(uNoise,vec2(q.x+q.y,wPos.y*2.+q.x-q.y)/37.).b; col=mix(col,vec3(.020,.028,.014)*(.4+1.4*n4),smoothstep(16.,34.,wPos.y+n1*14.)*.8);":"vec3 col=mix(a,b,.55)*vec3(.62,.82,.40)*(.32+.62*n1); col=mix(col,col*vec3(1.45,1.15,.7),smoothstep(.5,.7,n2)*.5); float n4=texture2D(uNoise,vec2(q.x+q.y,wPos.y*2.+q.x-q.y)/37.).b; col=mix(col,vec3(.017,.024,.010)*(.35+1.5*n4*n2),smoothstep(5.,13.,wPos.y));"} col*=mix(1.,.6,uWet); diffuseColor.rgb=col;`,nrm:""}),F=new st(Q,z);F.receiveShadow=!0,F.frustumCulled=!1,f(F),F.layers.disable(1),F.renderOrder=4,s.add(F);for(let[A,D,G,re]of c?[[1250,210,3,[.07,.072,.062]],[1900,390,8,[.085,.085,.092]]]:[[1150,105,3,[.03,.042,.022]],[1750,190,8,[.034,.045,.033]]]){let Ae=[];for(let Se=0;Se<260;Se++){let ve=Se/260*6.28318,de=.45+.3*Math.sin(ve*3+G)+.18*Math.sin(ve*7+G*2.1)+.1*Math.sin(ve*17+G)+.05*Math.sin(ve*41)+.022*Math.sin(ve*97+G),Ee=Math.cos(ve),Le=Math.sin(ve),Fe=rt.uSunDir.value,R=(Ee*Fe.x+Le*Fe.z)/Math.hypot(Fe.x,Fe.z),w=Math.max(.12,de)*D*(1-.72*$t(.72,.97,R));Ae.push([0,.35,.7,.92,1].map(te=>[y+Ee*(A+te*220+40*Math.sin(ve*23+te*5)),-12+w*te*(1-.1*Math.sin(ve*31+te*9)),v+Le*(A+te*220)]).reverse())}let ze=On(Ae,(Se,ve)=>[Se,ve]),L=Ct({color:new Be(...re),roughness:1,side:2},{dull:!0,map:"float n=texture2D(uNoise,vec2(wPos.x+wPos.z,wPos.y*1.7)/190.).g,n3=texture2D(uNoise,vec2(wPos.x-wPos.z,wPos.y*2.)/47.).b; diffuseColor.rgb*=.35+1.1*n*n3*2.;"}),ge=new st(ze,L);ge.frustumCulled=!1,ge.renderOrder=5,f(ge),s.add(ge)}}let V=[],O=(N,Y,B)=>V.some($=>$.side===Y&&(N-$.a+i.L)%i.L<($.b-$.a+i.L)%i.L+B*2&&(N-$.a+B+i.L)%i.L<($.b-$.a+i.L)%i.L+B*2),q=(N,Y)=>(Y>0?i.bl:i.br)[(N%r+r)%r],ie={color:9277589,metalness:.85,roughness:.42},oe=N=>{N(1),N(-1)},X=(N,Y,B,$,Q={})=>{let P=[];for(let F=0;F<r;F++){let A=q(F,N),D=Y.map(G=>d(F,N*(o+A+G[0]),G[1]));N<0&&D.reverse(),D.skip=Q.skip?Q.skip(F):!1,P.push(D)}let z=new st(On(P,(F,A)=>B(F*i.ds,N<0?Y.length-1-A:A)),$);return z.castShadow=Q.cast??!0,z.receiveShadow=!0,z.frustumCulled=!1,f(z),Q.noRefl&&z.layers.disable(1),s.add(z),z};if(!l&&!c){let N=[],Y=[[0,0],[-.03,.03],[-.085,.05],[-.085,.1],[-.03,.12],[-.02,.155],[-.03,.19],[-.085,.21],[-.085,.26],[-.03,.28],[0,.31]];for(let A of[.18,.56]){let D=Ct({...ie,side:2},{pv:"varying vec2 vR;",v0:"vR=uv;",pf:"varying vec2 vR;",map:"float n=texture2D(uNoise,vR/vec2(9.,1.7)).g; float sm=step(fract(vR.x/4.),.012); diffuseColor.rgb*=(.55+.7*n)*(1.-.5*sm);",rough:"roughnessFactor=mix(.38,.62,n);"});oe(G=>X(G,Y.map(re=>[re[0],re[1]+A]),(re,Ae)=>[re,Ae/10],D,{cast:A>.5}))}let B=pn(4096,128,(A,D,G)=>{let re=[["#d8d5cd","#a32218"],["#16283f","#c9ccd0"],["#b98d1f","#1b1b1d"],["#d8d5cd","#1d4a35"],["#8e1b16","#d9d6cf"],["#1c1d20","#b4541a"],["#d6d3cb","#27456e"],["#24503c","#cfae45"]],Ae=D/8;re.forEach((Ue,ze)=>{let L=ze*Ae;A.fillStyle=Ue[0],A.fillRect(L,0,Ae,G),A.fillStyle=Ue[1];let ge=ze%4;if(ge===0)for(let Se=0;Se<6;Se++)A.beginPath(),A.moveTo(L+120+Se*48,G),A.lineTo(L+170+Se*48,0),A.lineTo(L+192+Se*48,0),A.lineTo(L+142+Se*48,G),A.fill();else if(ge===1)A.fillRect(L+60,54,Ae-120,20),A.beginPath(),A.arc(L+Ae/2,64,40,0,7),A.fill(),A.fillStyle=Ue[0],A.beginPath(),A.arc(L+Ae/2,64,24,0,7),A.fill();else if(ge===2)for(let Se=0;Se<5;Se++)A.beginPath(),A.moveTo(L+110+Se*62,18),A.lineTo(L+150+Se*62,64),A.lineTo(L+110+Se*62,110),A.lineTo(L+136+Se*62,110),A.lineTo(L+176+Se*62,64),A.lineTo(L+136+Se*62,18),A.fill();else A.fillRect(L,G*.72,Ae,G*.28),A.fillRect(L+70,24,150,46),A.fillRect(L+240,24,46,46),A.fillRect(L+306,24,46,46);A.fillStyle="rgba(0,0,0,.35)",A.fillRect(L,0,3,G)})},{rep:!0}),$=Ct({map:B,roughness:.55,side:2},{dull:!0,keepMap:!0,map:"float dn=texture2D(uNoise,wPos.xz/7.+wPos.y*.3).g; diffuseColor.rgb*=.62+.4*dn; "});oe(A=>X(A,[[.42,.95],[.4,1.95]],(D,G)=>[A*D/36*1,G],$)),oe(A=>X(A,[[.42,1.95],[.62,1.95]],(D,G)=>[D/36,.98],$,{cast:!1,noRefl:!0}));let Q=Bn([Yt(.1,1,.14,0,.45,0),Yt(.07,4.6,.07,.55,2.3,0),Yt(.05,.9,.05,.33,5,0,0)].map((A,D)=>(D===2&&(A.translate(-.33,-5,0),A.rotateZ(.75),A.translate(.28,4.9,0)),A))),P=[];for(let A=0;A<r;A++)for(let D of[1,-1]){let G=d(A,D*(o+q(A,D)+.05));P.push({x:G[0],y:G[1],z:G[2],ry:x(A)+(D>0?0:Math.PI)})}f(m(Q,Ct({color:7172726,metalness:.8,roughness:.5}),P,{cast:n.lvl>1,far:420}));let z=pn(256,256,(A,D,G)=>{A.clearRect(0,0,D,G),A.strokeStyle="rgba(150,154,158,1)",A.lineWidth=2.2;for(let re=0;re<=8;re++)A.beginPath(),A.moveTo(re*32,0),A.lineTo(re*32,G),A.stroke();A.lineWidth=2.2;for(let re=0;re<=8;re++)A.beginPath(),A.moveTo(0,re*32),A.lineTo(D,re*32),A.stroke();A.lineWidth=7,A.strokeStyle="rgba(120,124,130,1)";for(let re of[2,128])A.beginPath(),A.moveTo(0,re),A.lineTo(D,re),A.stroke()},{rep:!0}),F=Tn(Ct({map:z,transparent:!0,side:2,metalness:.4,roughness:.6,depthWrite:!1}));oe(A=>{let D=X(A,[[.6,1.9],[.6,4.6],[.02,5.2]],(G,re)=>[G/1.6,[0,1.7,2.2][re]],F,{cast:!1,noRefl:!0,skip:G=>!J(G,A)});D.renderOrder=5})}function J(N,Y){return!0}if(l){let N=await vn("concrete_d.webp"),Y=Ct({map:N,roughness:.7,color:12105917},{keepMap:!0,pv:"varying vec2 vR;",v0:"vR=uv;",pf:"varying vec2 vR;",map:"float n=texture2D(uNoise,wPos.xz/11.+wPos.y*.4).g; diffuseColor.rgb*=.28+.45*n; float st=smoothstep(.012,.0,abs(fract(vR.x/4.)-.5)-.488); diffuseColor.rgb*=1.-.6*st; float ch=step(.5,fract(vR.x/1.6)); float bd=step(.36,vR.y)*step(vR.y,.50); diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.42,.03,.025),vec3(.5),ch)*(.4+.7*n),bd*step(.55,fract(vR.x/96.)));",rough:"roughnessFactor=.42;",end:"{float P=36.; float ds=mod(vR.x+P*.5,P)-P*.5; float pool=1./(1.+ds*ds*.05); outgoingLight+=diffuseColor.rgb*vec3(1.,.72,.44)*pool*2.4; float k2=floor(vR.x/54.); float h=h11(k2+3.); vec3 nc=mix(.55+.45*cos(6.283*(h+vec3(0.,.33,.67))),vec3(1.,.12,.45),step(.6,h)); float d2=mod(vR.x,54.)-27.; outgoingLight+=diffuseColor.rgb*nc*3./(1.+d2*d2*.02);}"});oe(P=>X(P,[[-.02,0],[.08,.1],[.2,.35],[.24,1.05],[.42,1.05],[.42,0]],(z,F)=>[z,[0,.08,.33,.95,1,1.4][F]],Y));let B=pn(128,128,(P,z,F)=>{P.strokeStyle="rgba(120,125,135,1)",P.lineWidth=3;for(let A=-4;A<8;A++)P.beginPath(),P.moveTo(A*32,0),P.lineTo(A*32+128,128),P.stroke(),P.beginPath(),P.moveTo(A*32+128,0),P.lineTo(A*32,128),P.stroke();P.lineWidth=6,P.beginPath(),P.moveTo(0,2),P.lineTo(z,2),P.stroke()},{rep:!0}),$=Tn(Ct({map:B,transparent:!0,side:2,depthWrite:!1}));oe(P=>{let z=X(P,[[.33,1.05],[.33,3.1]],(F,A)=>[F/.9,A*2.2],$,{cast:!1,noRefl:!0});z.renderOrder=5});let Q=[];for(let P=0;P<r;P++)for(let z of[1,-1]){let F=d(P,z*(o+q(P,z)+.33),2);Q.push({x:F[0],y:F[1],z:F[2]})}m(new yn(.035,.035,2.2,5,1,!0),Ct(ie),Q,{cast:!1,far:260})}if(!l){let[N,Y]=await Promise.all([vn("trees_a.webp",!0,!1,4),vn("trees_n.webp",!1,!1,2)]);N.anisotropy=n.lvl>1?4:1;let B={...rt,tA:{value:N},tN:{value:Y},uFace:{value:mn(0,0,0)}},$=ze=>`attribute vec4 aP; attribute vec4 aQ; varying vec2 vU; varying vec3 vW; varying vec3 vR3; varying float vTn; varying float vH; ${ze?"uniform vec3 uSunDir;":""}
      void main(){ vec3 b=aP.xyz; ${ze?"vec3 f=normalize(vec3(uSunDir.x,0.,uSunDir.z));":"vec3 f=cameraPosition-b; f.y=0.; f=normalize(f);"} vec3 r=vec3(f.z,0.,-f.x); float H=aP.w; vec3 w=b+r*position.x*H*.5*aQ.y+vec3(0.,(position.y-.004)*H,0.); vW=w; vR3=r*sign(aQ.y); vTn=aQ.z; vH=position.y;
      float s=aQ.x; vec2 c=vec2(mod(s,4.),1.-floor(s/4.)); vU=(c+vec2(position.x+.5,position.y))*vec2(.25,.5); gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }`,Q=new kt({uniforms:B,vertexShader:$(!1),side:2,fragmentShader:`uniform sampler2D tA,tN; uniform vec3 uSunCol,uAmb; varying vec2 vU; varying vec3 vW; varying vec3 vR3; varying float vTn; varying float vH; ${Rs}
      void main(){ vec4 t=texture2D(tA,vU); vec2 dd=fwidth(vU)*2048.; float lod=max(0.,log2(max(dd.x,dd.y))); if(t.a*(1.+lod*.28)<.42) discard; vec3 n=texture2D(tN,vU).xyz*2.-1.; vec3 F=normalize(vec3(-vR3.z,0.,vR3.x)); vec3 vd=normalize(cameraPosition-vW); if(dot(F,vd)<0.)F=-F; vec3 nn=normalize(vR3*n.x+vec3(0.,1.,0.)*(n.y+.15)+F*n.z);
        float cs=cloudShadow(vW); vec3 alb=t.rgb*1.55*mix(vec3(1.),vec3(1.35,1.02,.62),vTn); float ndl=dot(nn,uSunDir); float w=max(0.,(ndl+.35)/1.35); float back=pow(max(dot(-vd,uSunDir),0.),5.); 
        vec3 c=alb*(uSunCol*cs*(w*.30+back*.55*vec3(1.2,1.,.35))+uAmb*(.50+.5*nn.y)*(.35+.65*vH)); c*=mix(1.,.6,uWet); gl_FragColor=vec4(applyFog(c,vW,cameraPosition),1.); }`}),P=new kt({uniforms:B,vertexShader:$(!0),side:2,fragmentShader:"uniform sampler2D tA; varying vec2 vU; void main(){ if(texture2D(tA,vU).a<.4) discard; gl_FragColor=vec4(1.); }"}),z=[],F=[],A=(ze,L,ge,Se,ve)=>{let de=ve??b(ze,L).h;z.push(ze,de-.12,L,ge),F.push(Se,a()<.5?1:-1,a()*a(),0)},D=[],G=n.trees;if(c){let ze=0;for(;ze<G*.55;){let ge=a()*i.L,Se=a()<.5?1:-1,ve=Math.floor(ge/i.ds),de=2.2+a()*a()*60,Ee=d(ve,Se*(o+q(ve,Se)+de));if(i.dist(Ee[0],Ee[2])<o+6.5||Math.sin(ge*.017+Se*2)<-.45){ze+=.3;continue}A(Ee[0],Ee[2],a()<.7?10+a()*9:9+a()*4,a()<.62?a()<.5?2:3:a()<.5?0:4+Math.floor(a()*3)),ze++}let L=0;for(;L<G*.3;){let ge=a()*6.283,Se=.9+a()*.9,ve=y+Math.cos(ge)*((S-_)/2+60)*Se,de=v+Math.sin(ge)*((T-M)/2+60)*Se,Ee=b(ve,de);if(Ee.e<14){L+=.3;continue}A(ve,de,10+a()*10,a()<.6?2:3,Ee.h),L++}}else{let ze=0;for(;ze<G*.42;){let ge=a()*i.L,Se=a()<.5?1:-1,ve=Math.floor(ge/i.ds),de=9+a()*a()*60,Ee=d(ve,Se*(o+q(ve,Se)+de));if(i.dist(Ee[0],Ee[2])<o+17){ze+=.2;continue}if((ge<240||ge>i.L-240)&&de<42){ze+=.05;continue}let Fe=Math.sin(ge*.011+Se)>-.25;D.push([Ee[0],Ee[2],Fe]),ze++}for(let ge of D)ge[2]?A(ge[0],ge[1],(15+a()*9)*(a()<.8?1.25:1),a()<.75?a()<.5?0:1:a()<.5?2:3):A(ge[0],ge[1],a()<.25?15+a()*6:19+a()*8,a()<.25?7:4+Math.floor(a()*3));let L=0;for(;L<G*.95;){let ge=a()*6.283,Se=1+a()*.62,ve=y+Math.cos(ge)*((S-_)/2+60)*Se,de=v+Math.sin(ge)*((T-M)/2+60)*Se,Ee=b(ve,de);if(Ee.e<26){L+=.3;continue}A(ve,de,19+a()*15,a()<.86?a()<.6?0:1:a()<.5?2:3,Ee.h),L++}}let re=new Oi,Ae=new Jt(1,1);Ae.translate(0,.5,0),re.index=Ae.index,re.setAttribute("position",Ae.attributes.position),re.setAttribute("aP",new Ft(new Float32Array(z),4)),re.setAttribute("aQ",new Ft(new Float32Array(F),4)),re.instanceCount=z.length/4;let Ue=new st(re,Q);Ue.customDepthMaterial=P,Ue.castShadow=n.lvl>0,Ue.frustumCulled=!1,f(Ue),Ue.renderOrder=2,s.add(Ue),h.trees=z.length/4}let Z=pn(2048,128,(N,Y,B)=>{let $=cs(99),Q=["#7a2622","#2b3950","#b9b4aa","#26272b","#8f6a34","#41553f","#c4c2bd","#5e2e3a","#3c5a78","#a1481f","#191a1d","#7d7b78"];for(let P=0;P<32;P++){let z=P*64+32,F=Q[Math.floor($()*12)],A=["#c79a7c","#a87558","#dcb296","#6b4632"][Math.floor($()*4)],D=["#2a1d15","#574028","#171412","#8a6a42","#8b1d1a","#d0ccc4"][Math.floor($()*6)],G=$()*12,re=N.createLinearGradient(z-22,0,z+22,0);if(re.addColorStop(0,F),re.addColorStop(1,F),N.fillStyle=re,N.beginPath(),N.moveTo(z-9,48+G),N.quadraticCurveTo(z-23,51+G,z-23,72+G),N.lineTo(z-19,128),N.lineTo(z+19,128),N.lineTo(z+23,72+G),N.quadraticCurveTo(z+23,51+G,z+9,48+G),N.fill(),$()<.35){N.strokeStyle=F,N.lineWidth=9,N.lineCap="round";let Ae=$()<.5?-1:1;N.beginPath(),N.moveTo(z+Ae*18,60+G),N.lineTo(z+Ae*26,34+G),N.lineTo(z+Ae*20,12+G),N.stroke(),N.fillStyle=A,N.beginPath(),N.arc(z+Ae*20,10+G,5,0,7),N.fill()}N.fillStyle=A,N.fillRect(z-4,40+G,8,12),N.beginPath(),N.ellipse(z,32+G,9.5,12,0,0,7),N.fill(),N.fillStyle=D,N.beginPath(),N.ellipse(z,26+G,10.5,9,0,Math.PI,2*Math.PI),N.fill(),$()<.4&&N.fillRect(z-10,24+G,$()<.5?20:24,3),re=N.createLinearGradient(z-24,0,z+24,0),re.addColorStop(0,"rgba(0,0,0,.45)"),re.addColorStop(.45,"rgba(0,0,0,0)"),re.addColorStop(1,"rgba(0,0,0,.30)"),N.globalCompositeOperation="source-atop",N.fillStyle=re,N.fillRect(z-32,0,64,B),re=N.createLinearGradient(0,40,0,B),re.addColorStop(0,"rgba(0,0,0,0)"),re.addColorStop(1,"rgba(0,0,0,.55)"),N.fillStyle=re,N.fillRect(z-32,0,64,B),N.globalCompositeOperation="source-over"}},{rep:!0}),ce=Ln(new Xt({map:Z,alphaTest:.4,side:2,roughness:.9}),{dull:!0,pv:"varying vec2 vR;",v0:"vR=uv;",pf:"varying vec2 vR;",map:"float cell=floor(vR.x); float hh=h21(vec2(cell,floor(vR.y))); float hop=.04*max(0.,sin(uTime*(5.+hh*4.)+hh*40.))*step(.55,hh); vec2 uu=vec2((floor(hh*32.)+fract(vR.x))/32.,clamp(fract(vR.y)-hop,0.,1.)); vec4 sm=textureGrad(map,uu,dFdx(vR)/vec2(32.,1.),dFdy(vR)/vec2(32.,1.)); if(hh>.93) sm.a=0.; diffuseColor=sm; diffuseColor.rgb*=.62+.5*fract(hh*13.);"}),be=await vn("concrete_d.webp"),me=Ct({map:be,color:10131343,roughness:.9,side:2},{dull:!0,map:"vec3 cc=texture2D(map,vec2(wPos.x+wPos.z,wPos.y)/5.).rgb; diffuseColor.rgb*=cc*(.6+.5*texture2D(uNoise,wPos.xz/13.).g);"}),ke=Ct({color:2764081,roughness:.6,metalness:.5,side:2}),fe=Ct({color:12171963,roughness:.5,side:2}),_e=(N,Y,B,$,Q)=>{let P=g(N),z=g(Y);V.push({a:N,b:Y,side:B});let F=4.2,A=.95,D=.48,G=1.5,re=[],Ae=[],Ue=[],ze=[],L=[];for(let Ee=P;Ee<=z;Ee+=2){let Le=o+q(Ee,B)+F,Fe=[];for(let R=0;R<$;R++)Fe.push(d(Ee,B*(Le+R*A),G+R*D)),Fe.push(d(Ee,B*(Le+(R+1)*A),G+R*D));re.push(Fe),Ue.push([d(Ee,B*(Le+$*A),0),d(Ee,B*(Le+$*A),G+$*D+(Q?3.4:.9))]),L.push([d(Ee,B*Le,0),d(Ee,B*Le,G+.9)]),Q&&ze.push([d(Ee,B*(Le+$*A+.6),G+$*D+3.6),d(Ee,B*(Le+1),G+$*D+4.9),d(Ee,B*(Le+.95),G+$*D+4.4)])}let ge=(Ee,Le,Fe,R=!0)=>{let w=new st(On(Ee,Fe||((te,Pe)=>[te,Pe]),!1),Le);return w.castShadow=R,w.receiveShadow=!0,f(w),s.add(w),w};ge(re,me),ge(Ue,ke),ge(L,fe),Q&&ge(ze,fe);for(let Ee=0;Ee<$;Ee++){let Le=[];for(let R=P;R<=z;R+=2){let w=o+q(R,B)+F+Ee*A+.45;Le.push([d(R,B*w,G+Ee*D-.02),d(R,B*w,G+Ee*D+1.18)])}let Fe=ge(Le,ce,(R,w)=>[R*i.ds*2/.62+Ee*7.3,Ee+w*.999+5e-4],!1);Fe.layers.disable(2),n.lvl<1&&Fe.layers.disable(1)}if(Q){let Ee=[];for(let Le=P;Le<=z;Le+=5){let Fe=o+q(Le,B)+F,R=d(Le,B*(Fe+$*A),0),w=d(Le,B*(Fe+2.5),0),te=G+$*D+3.8;Ee.push({x:R[0],y:R[1]+te/2,z:R[2],s:mn(1,te,1)})}f(m(new xn(.28,1,.28),fe,Ee))}let Se=[];for(let Ee=P;Ee<=z;Ee+=8){let Le=o+q(Ee,B)+F+$*A,Fe=d(Ee,B*Le,G+$*D+(Q?5.2:3));Se.push({x:Fe[0],y:Fe[1],z:Fe[2],ry:x(Ee),c:new Be([9379096,12170926,1848144,11568160][Ee/8&3])})}let ve=new Jt(1.8,1.1,8,1);ve.translate(.9,0,0);let de=Ln(new Xt({side:2,roughness:.9}),{v:"transformed.z+=sin(position.x*3.+uTimeV*6.+instanceMatrix[3].x)*.18*position.x; transformed.y+=sin(position.x*2.+uTimeV*5.)*.05*position.x;",pv:"uniform float uTimeV;",u:{uTimeV:rt.uTime}});f(m(ve,de,Se,{cast:!1}))},He=i.L;if(e==="tor"&&(_e(He-175,He-20,1,13,!0),_e(10,150,1,13,!0),_e(330,430,-1,9,!1),_e(760,880,1,10,!0),_e(1500,1600,-1,9,!1),_e(1890,1990,1,9,!1)),l&&(_e(He-120,He-15,1,8,!0),_e(15,110,1,8,!0),_e(1180,1260,-1,7,!1)),e==="tor"){let N=g(He-190),B=g(130)+r;V.push({a:He-190,b:130,side:-1});let $=[],Q=[],P=[];for(let D=N;D<=B;D+=2){let G=o+q(D,-1)+13;$.push([d(D,-G,8.6),d(D,-G,0)]),Q.push([d(D,-(G-3.2),8.9),d(D,-(G-3.2),8.4),d(D,-(G+14),8.6)].reverse()),P.push([d(D,-(G+14),8.9),d(D,-(G-3.2),8.9)])}let z=Ct({color:13224390,roughness:.45,side:2},{pv:"varying vec2 vR;",v0:"vR=uv;",pf:"varying vec2 vR;",map:"float x=vR.x,y=vR.y; float gx=abs(fract(x/6.)-.5)*6.; vec3 col=vec3(.50,.50,.49)*(.8+.3*texture2D(uNoise,vR/20.).g); float garage=step(gx,2.5)*step(y,3.4); float inn=smoothstep(3.4,.0,y)*.5; col=mix(col,vec3(.055,.06,.065)+vec3(.75,.72,.62)*inn*.20*(.5+h11(floor(x/6.))),garage); float glass=step(4.5,y)*step(y,7.6)*step(fract(x/1.5),.94)*step(.03,abs(y-6.1)); col=mix(col,vec3(.03,.035,.04),glass); float strp=step(3.7,y)*step(y,4.2); col=mix(col,vec3(.36,.045,.03),strp); diffuseColor.rgb=col; float gl2=glass;",rough:"roughnessFactor=mix(.6,.06,gl2); ",emi:"totalEmissiveRadiance+=vec3(1.,.82,.55)*garage*.10+vec3(1.,.8,.5)*glass*step(.55,h21(vec2(floor(x/1.5),1.)))*.16;"}),F=(D,G,re)=>{let Ae=new st(On(D,re||((Ue,ze)=>[Ue,ze]),!1),G);Ae.castShadow=Ae.receiveShadow=!0,f(Ae),s.add(Ae)};F($,z,(D,G)=>[D*i.ds*2,G?0:8.6]),F(Q,fe),F(P,fe);let A=[];for(let D=N+4;D<=B-4;D+=2){let G=o+q(D,-1)+2.4;A.push([d(D,-G,1.25),d(D,-G,0)])}F(A,ce,(D,G)=>[D*i.ds*2/1.4,G?0:.999])}{let Y=o+Math.max(i.bl[0],i.br[0])+1.2,B=[];for(let D of[-1,1])for(let G of[-.6,.6])B.push(Yt(.14,6.6,.14,D*Y,6.6/2,G));for(let D of[6.6,6.6-1.2])for(let G of[-.6,.6])B.push(Yt(Y*2,.12,.12,0,D,G));for(let D=-9;D<=9;D++){let G=Yt(.06,1.7,.06,0,0,0);G.rotateZ(D%2?.75:-.75),G.translate(D*Y/9.5,6.6-.6,.6),B.push(G);let re=G.clone();re.translate(0,0,-1.2),B.push(re)}let $=new st(Bn(B),Ct({...ie,color:7370106})),Q=new Lt;Q.add($);let P=pn(1024,64,(D,G,re)=>{for(let Ae=0;Ae<64;Ae++)for(let Ue=0;Ue<4;Ue++)D.fillStyle=(Ae+Ue)%2?"#d6d4cf":"#141416",D.fillRect(Ae*16,Ue*16,16,16)}),z=new st(new xn(Y*1.5,.95,.1),Ct({map:P,roughness:.5},{keepMap:!0}));z.position.set(0,6.6-.6,-.75),Q.add(z);let F=new Ni(.17,20);F.rotateY(Math.PI),h.startLights=[];let A=new st(new xn(3.4,.95,.25),Ct({color:1052947,roughness:.5}));A.position.set(0,6.6-1.75,-.7),Q.add(A);for(let D=0;D<5;D++){let G=new Vt({color:1442563}),re=new st(F,G);re.position.set((2-D)*.62,6.6-1.75,-.84),Q.add(re),h.startLights.push(G),f(re,!1)}Q.position.set(i.x[2],i.y[2],i.z[2]),Q.rotation.y=x(2),Q.traverse(D=>{D.isMesh&&(D.castShadow=!0,f(D))}),s.add(Q)}let W=pn(128,128,(N,Y)=>{let B=N.createImageData(Y,Y);for(let $=0;$<Y;$++)for(let Q=0;Q<Y;Q++){let P=Math.min(1,Math.hypot(Q-63.5,$-63.5)/63),z=Math.pow(1-P,3.2)*.2+Math.exp(-P*P*90)*.8,F=($*Y+Q)*4;B.data[F]=B.data[F+1]=B.data[F+2]=z*255+Math.random()*.9,B.data[F+3]=255}N.putImageData(B,0,0)},{srgb:!1});h.glowT=W;let j=(N,Y=!0)=>{let B=new Oi,$=new Jt(1,1);B.index=$.index,B.setAttribute("position",$.attributes.position);let Q=[],P=[];for(let A of N)Q.push(A.x,A.y,A.z,A.s),P.push(A.c[0],A.c[1],A.c[2]);B.setAttribute("aP",new Ft(new Float32Array(Q),4)),B.setAttribute("aC",new Ft(new Float32Array(P),3)),B.instanceCount=N.length;let z=Tn(new kt({uniforms:{...rt,t:{value:W}},depthWrite:!1,vertexShader:"attribute vec4 aP; attribute vec3 aC; varying vec2 vU; varying vec3 vC; void main(){ vU=position.xy+.5; vec4 p=viewMatrix*vec4(aP.xyz,1.); float d=length(p.xyz); p.xy+=position.xy*aP.w*(1.+d*.004); p.xyz*=1.-min(.6/d,.2); vC=aC*exp(-d*.0035); gl_Position=projectionMatrix*p; }",fragmentShader:"uniform sampler2D t; varying vec2 vU; varying vec3 vC; void main(){ float a=texture2D(t,vU).r; gl_FragColor=vec4(vC*a,1.); }"}),!0),F=new st(B,z);return F.frustumCulled=!1,F.renderOrder=20,Y&&f(F),s.add(F),F};if(h.glows=j,!l&&!c){let N=[],Y=[],B=[];for(let F=40;F<i.L;F+=118){let A=g(F),D=(F/118|0)%2?1:-1,G=O(F,D,8)?o+q(A,D)+2.6:o+q(A,D)+3.2,re=d(A,D*G);N.push({x:re[0],y:re[1],z:re[2],ry:x(A)+(D>0?0:Math.PI)}),B.push({x:re[0]-0,y:re[1]+23.2,z:re[2],s:9,c:[3.2,3,2.6]})}let $=new yn(.13,.3,23,8);$.translate(0,11.5,0);let Q=[Yt(3.4,.1,.12,0,22.2,0),Yt(3.4,.1,.12,0,23.1,0),Yt(3.4,.1,.12,0,24,0)];for(let F=0;F<3;F++)for(let A=0;A<5;A++){let D=new yn(.27,.2,.24,10);D.rotateZ(Math.PI/2*.8),D.translate(-1.4+A*.7,22.3+F*.9,0),D.rotateY(0),Q.push(D)}f(m(Bn([$,...Q].map(F=>(F.index,F))),Ct({color:5988195,metalness:.7,roughness:.5}),N));let P=[];for(let F=0;F<3;F++)for(let A=0;A<5;A++){let D=new Ni(.24,12);D.rotateY(-Math.PI/2),D.translate(-1.4+A*.7-.15,22.3+F*.9,0),P.push(D)}let z=new Vt({color:16777215});h.flood=z,f(m(Bn(P),z,N,{cast:!1})),h.floodGlow=j(B)}if(!l){let N=[];for(let Q=0;Q<4;Q++)N.push(new we(.33,Q*.22+.012),new we(.415,Q*.22+.06),new we(.415,Q*.22+.17));N.push(new we(.33,.89),new we(.16,.87),new we(.15,.6));let Y=new ts(n.lvl>1?N:N.filter((Q,P)=>P>11||P%3!==2),n.lvl>1?12:7),B=[],$=[new Be(.02,.02,.022),new Be(.42,.03,.025),new Be(.5,.49,.47)];for(let Q of[1,-1])for(let P=0;P<r;P++)if(-i.wide[P]*Q>(c?.013:.0075))for(let F of[0,.33,.66]){let A=(P+1)%r,D=d(P,Q*(o+q(P,Q)-.42)),G=d(A,Q*(o+q(A,Q)-.42));B.push({x:Ut(D[0],G[0],F),y:Ut(D[1],G[1],F),z:Ut(D[2],G[2],F),ry:a()*6,s:1.28,c:$[(Math.floor(P/3)+0)%3]})}B.length&&f(m(Y,Ct({roughness:.85,side:2}),B,{cast:n.lvl>1,far:380}))}if(l){let N=pn(1024,512,(ae,le,ee)=>{ae.lineCap="round",ae.lineJoin="round",[ne=>{for(let C=0;C<4;C++)ne.beginPath(),ne.moveTo(50,60+C*40),ne.lineTo(128,95+C*40),ne.lineTo(206,60+C*40),ne.stroke()},ne=>{for(let C=0;C<12;C++){let se=C*.5236;ne.beginPath(),ne.moveTo(128+Math.cos(se)*62,128+Math.sin(se)*62),ne.lineTo(128+Math.cos(se)*98,128+Math.sin(se)*98),ne.stroke()}ne.beginPath(),ne.arc(128,128,36,0,7),ne.stroke()},ne=>{ne.beginPath(),ne.moveTo(148,24),ne.lineTo(70,140),ne.lineTo(124,140),ne.lineTo(104,232),ne.lineTo(190,108),ne.lineTo(134,108),ne.closePath(),ne.stroke()},ne=>{for(let C=0;C<7;C++){let se=30+Math.abs(Math.sin(C*1.9))*85;ne.beginPath(),ne.moveTo(38+C*30,128-se),ne.lineTo(38+C*30,128+se),ne.stroke()}},ne=>{for(let C of[96,58])ne.beginPath(),ne.moveTo(128,128-C),ne.lineTo(128+C,128),ne.lineTo(128,128+C),ne.lineTo(128-C,128),ne.closePath(),ne.stroke();ne.beginPath(),ne.arc(128,128,14,0,7),ne.stroke()},ne=>{for(let C=0;C<3;C++){ne.beginPath();for(let se=24;se<=232;se+=4){let Me=80+C*48+Math.sin(se*.06+C)*20;se===24?ne.moveTo(se,Me):ne.lineTo(se,Me)}ne.stroke()}},ne=>{ne.beginPath();for(let C=0;C<=10;C++){let se=C%2?42:96,Me=-Math.PI/2+C*Math.PI/5;C?ne.lineTo(128+Math.cos(Me)*se,132+Math.sin(Me)*se):ne.moveTo(128+Math.cos(Me)*se,132+Math.sin(Me)*se)}ne.closePath(),ne.stroke()},ne=>{for(let C=0;C<3;C++)ne.strokeRect(36+C*22,36+C*22,184-C*44,184-C*44)}].forEach((ne,C)=>{ae.save(),ae.translate(C%4*256,(C>>2)*256),ae.strokeStyle="rgba(255,255,255,.16)",ae.lineWidth=26,ne(ae),ae.strokeStyle="rgba(255,255,255,.40)",ae.lineWidth=15,ne(ae),ae.strokeStyle="#fff",ae.lineWidth=7,ne(ae),ae.restore()})},{srgb:!1,aniso:4}),Y=3.3,B=[],$=[],Q=[],P=[],z=[],F=[],A=[],D=[],G=[],re=[],Ae=[],Ue=ae=>new Be().setHSL([.93,.52,.08,.6,.8,0,.45,.13][ae%8],.92,.55),ze=(ae,le,ee,Te,ne,C)=>{let se=Math.cos(ne),Me=Math.sin(ne);for(let Ie=-2;Ie<=2;Ie++)for(let De=-1;De<=1;De++){let $e=Ie*ee/4,Re=De*Te/2;if(i.dist(ae+$e*Me+Re*se,le+$e*se-Re*Me)<o+C)return!1}let Ce=Math.hypot(ee,Te)*.5;for(let Ie of Ae)if(Math.hypot(Ie[0]-ae,Ie[1]-le)<(Ie[2]+Ce)*.74)return!1;return Ae.push([ae,le,Ce]),!0},L=(ae,le,ee,Te,ne,C,se)=>{let Me=Math.cos(ee),Ce=Math.sin(ee),Ie=a(),De=se?[0,0,1,2,3,4,4][Math.floor(a()*7)]:[1,2,2,3,0][Math.floor(a()*5)],$e=(ct,Qe)=>{let pt=(Qe-C/2)*Te;return[ae+pt*Me+ct*Ce,le-pt*Ce+ct*Me]},Re=(ct,Qe,pt,qt,Ot,an,ln=De,kn=0)=>{let ii=$e(ct,Qe);B.push({x:ii[0],y:pt+Ot/2,z:ii[1],ry:ee,s:mn(an,Ot,qt),t:[ln,pt,Ie,kn]})},lt=(ct,Qe,pt,qt,Ot,an,ln=0)=>{let kn=$e(ct,Qe);Q.push({x:kn[0],y:pt+Ot/2,z:kn[1],ry:ee,s:mn(an,Ot,qt),c:new Be().setScalar([.16,.09,.24][ln])})},je=(ct,Qe,pt,qt,Ot)=>{lt(ct,Qe,pt-.25,qt+.7,.95,Ot+.7,se?2:0);let an=1+Math.floor(a()*3);for(let ln=0;ln<an;ln++)lt(ct+(a()-.5)*qt*.6,Qe+(a()-.5)*Ot*.6,pt+.6,2+a()*3.5,1.2+a()*2,2+a()*2.5,1);if(a()<(se?.4:.15)){let ln=$e(ct+(a()-.5)*qt*.5,Qe+(a()-.5)*Ot*.4);F.push({x:ln[0],y:pt+.6,z:ln[1],s:1+a()*.35})}if(pt>36&&a()<.6){let ln=$e(ct,Qe),kn=6+a()*12;A.push({x:ln[0],y:pt+kn/2,z:ln[1],s:mn(1,kn,1)}),G.push({x:ln[0],y:pt+kn,z:ln[1],s:3.4,c:[1.5,.1,.05]})}},Ve=a(),ut=se?1:1.5;if(se&&Ve<.36){let ct=4+Math.floor(a()*4),Qe=4.6+ct*Y;Re(0,C/2,0,ne,Qe,C,De===2?0:De,1),je(0,C/2,Qe,ne,C),a()<.5&&Re(ne*.12,C*.62,Qe,ne*.55,Y*2,C*.55,1)}else if(Ve<.62){let ct=4.6+(1+Math.floor(a()*3))*Y,Qe=Math.round((22+a()*a()*52)*ut/Y)*Y;Re(0,C/2,0,ne,ct,C,De,se?1:0),lt(0,C/2,ct-.3,ne+.8,.8,C+.8,2);let pt=.58+a()*.2;Re((a()-.5)*ne*.2,C*.56,ct,ne*pt,Qe,C*pt,De===0?1:De),je(0,C*.56,ct+Qe,ne*pt*.98,C*pt*.98)}else if(Ve<.84){let ct=0,Qe=ne,pt=C,qt=4.6+Math.round((12+a()*18)*ut/Y)*Y,Ot=2+Math.floor(a()*2);for(let an=0;an<Ot;an++)Re(0,C/2,ct,Qe,qt,pt,De,se&&!an?1:0),ct+=qt,an<Ot-1&&(lt(0,C/2,ct-.2,Qe+.5,.7,pt+.5,2),Qe*=.76,pt*=.76,qt=Math.round((8+a()*14)*ut/Y)*Y);je(0,C/2,ct,Qe,pt)}else if(Ve<.93||se){let ct=4.6+Math.round((14+a()*22)*ut/Y)*Y,Qe=4.6+Math.round((24+a()*34)*ut/Y)*Y;Re(-ne*.26,C*.5,0,ne*.48,ct,C,De,se?1:0),Re(ne*.24,C*.56,0,ne*.52,Qe,C*.88,(De+1)%4,se?1:0),je(-ne*.26,C*.5,ct,ne*.48,C),je(ne*.24,C*.56,Qe,ne*.52,C*.88)}else{let ct=Math.round((40+a()*60)/Y)*Y,Qe=$e(0,C/2),pt=Math.min(ne,C);$.push({x:Qe[0],y:ct/2,z:Qe[1],ry:ee,s:mn(pt,ct,pt),t:[a()<.5?2:1,0,Ie,0]}),A.push({x:Qe[0],y:ct+6,z:Qe[1],s:mn(1.6,12,1.6)}),G.push({x:Qe[0],y:ct+12,z:Qe[1],s:3.4,c:[1.5,.1,.05]})}if(!se)return;lt(0,-.25,4.45,ne+.3,.35,1.1,2);let nn=B[B.length-1],Nn=Math.max(2,Math.round(ne/6)),sr=ne/Nn;for(let ct=0;ct<Nn;ct++)if(a()<.5){let Qe=$e(-ne/2+(ct+.5)*sr,-.75);z.push({x:Qe[0],y:3.35,z:Qe[1],ry:ee+(Te>0?Math.PI:0),s:mn(1.5,.8,sr*.82),c:new Be([8133656,1919546,2111070,9071136,5593180][Math.floor(a()*5)])})}if(n.lvl>0){if(De===4||De===0){for(let Qe=0;Qe<4;Qe++)for(let pt=0;pt<Math.round(ne/4.6);pt++)if(a()<(De===4?.72:.16)){let qt=$e(-ne/2+(pt+.5)*ne/Math.round(ne/4.6),-.5);P.push({x:qt[0],y:4.6+Qe*Y+.05,z:qt[1],ry:ee})}}if(De===3||De===1)for(let Qe=0;Qe<=Nn;Qe++)lt(-ne/2+Qe*sr,-.1,4.8,.35,Y*4-.6,.5,2);if(De===0)for(let Qe=1;Qe<4;Qe++)lt(0,-.06,4.6+Qe*Y+.55,ne+.1,.16,.42,2);for(let Qe=0;Qe<4;Qe++)lt((a()-.5)*ne*.9,-.25,4.6+Math.floor(a()*4)*Y+.75,.95,.62,.5,0)}if(a()<.72){let ct=(a()-.5)*ne*.7,Qe=$e(ct,-1.15),pt=Ue(Math.floor(a()*8)),qt=1.7+a()*.5,Ot=1+Math.floor(a()*3),an=6.4+a()*2,ln=Math.floor(a()*8);Q.push({x:Qe[0],y:an+qt*Ot/2,z:Qe[1],ry:ee,s:mn(1.9,qt*Ot+.35,.24),c:new Be(.035,.035,.04)});let kn=$e(ct,-.3);Q.push({x:kn[0],y:an+qt*Ot+.1,z:kn[1],ry:ee,s:mn(1.2,.09,.09),c:new Be(.1,.1,.1)});for(let ii=0;ii<Ot;ii++)for(let rr of[1,-1])D.push({x:Qe[0]+Ce*rr*.14,y:an+qt*(ii+.5),z:Qe[1]+Me*rr*.14,ry:ee+(rr<0?Math.PI:0),s:mn(1.6,1.6,1),c:pt,t:[(ln+ii*3)%8,0,0,0]});G.push({x:Qe[0],y:an+qt*Ot/2,z:Qe[1],s:qt*Ot*1.7+2.5,c:[pt.r*.34,pt.g*.34,pt.b*.34]})}if(a()<.16){let ct=$e(0,.4),Qe=Ue(Math.floor(a()*8)),pt=9.5+a()*4;D.push({x:ct[0]-Me*Te*.9,y:pt,z:ct[1]+Ce*Te*.9,ry:ee-Te*Math.PI/2,s:mn(4.6,4.6,1),c:Qe,t:[Math.floor(a()*8),0,0,0]}),G.push({x:ct[0]-Me*Te*1.2,y:pt,z:ct[1]+Ce*Te*1.2,s:13,c:[Qe.r*.4,Qe.g*.4,Qe.b*.4]})}};for(let ae of[1,-1])for(let le=0;le<i.L;){let ee=15+a()*13,Te=g(le+ee/2),ne=!1;if(!O(le,ae,4)&&!O(le+ee,ae,4)){let C=14+a()*8,se=d(Te,ae*(o+q(Te,ae)+4.6+C/2));ze(se[0],se[2],ee,C,x(Te),3.6)&&(L(se[0],se[2],x(Te),ae,ee-.25,C,!0),ne=!0)}le+=ne?ee:5}for(let ae=0;ae<1e3;ae++){let le=y+(a()-.5)*1500,ee=v+(a()-.5)*1700;if(i.dist(le,ee)<36)continue;let Te=22+a()*20,ne=20+a()*18,C=Math.round(a()*4)*.785;ze(le,ee,Te,ne,C,20)&&L(le,ee,C,1,Te,ne,!1)}let ge="attribute vec4 aT; varying vec3 vO; varying vec3 vNO; flat varying vec3 vSc; flat varying vec4 vT; varying vec3 vLv;",Se="varying vec3 vO; varying vec3 vNO; flat varying vec3 vSc; flat varying vec4 vT; varying vec3 vLv; uniform sampler2D tI;",ve=ae=>Ct({color:16777215,roughness:.6,metalness:0},{pv:ge,u:{tI:{value:N}},v:"vO=position; vNO=normal; vT=aT; { vec3 a0=instanceMatrix[0].xyz,a1=instanceMatrix[1].xyz,a2=instanceMatrix[2].xyz; vSc=vec3(length(a0),length(a1),length(a2)); vec3 wv=(instanceMatrix*vec4(position,1.)).xyz-cameraPosition; vLv=vec3(dot(wv,a0)/vSc.x,wv.y,dot(wv,a2)/vSc.z); }",pf:Se+`
      vec3 room(vec2 p,vec3 sz,vec3 rd,float h,float shop){ rd.z=max(rd.z,.02); vec3 inv=1./(rd+vec3(1e-4)); float tx=((rd.x>0.?sz.x:0.)-p.x)*inv.x,ty=((rd.y>0.?sz.y:0.)-p.y)*inv.y,tz=sz.z*inv.z; float t=min(tx,min(ty,tz)); vec3 q=vec3(p,0.)+rd*t;
        vec3 wc=mix(.46,.42,shop)+.11*cos(6.283*(h*3.+vec3(0.,.25,.5))); vec3 c; float dz=q.z/sz.z;
        if(t==tz){ c=wc*.9; float s1=step(.5,fract(q.y*mix(.7,1.6,shop))); vec2 b=floor(vec2(q.x*mix(.9,2.6,shop),q.y*mix(.7,1.6,shop))); float r=h21(b+h*77.); c=mix(c,(.40+.38*cos(6.283*(r+vec3(0.,.33,.67))))*(.35+.9*fract(r*9.)),step(.35,r)*mix(.45,.85,shop)*step(q.y,sz.y*.78)*mix(1.,.55+.45*s1,.6)); }
        else if(t==ty) c=rd.y>0.?vec3(.95)+1.6*smoothstep(.35,.15,abs(fract(q.z*.5+.1)-.5))*step(abs(q.x/sz.x-.5),.3):vec3(.22,.17,.13); else c=wc*.7;
        return c*(1.-.45*dz)*(.55+.45*smoothstep(0.,sz.y,q.y)+.25*shop); }`,map:`vec3 bEm=vec3(0.); float bR=.75; vec3 bW=vec3(.03);
      { vec3 an=abs(vNO); vec3 ps=vO*vSc; float Y=ps.y+.5*vSc.y,Ya=Y+vT.y,sd=vT.z,st=vT.x; 
        ${ae?"float half1=1.5708*vSc.x*.5*2.; float ux=(atan(vO.x,vO.z)+3.14159)*vSc.x*.5; float wdt=3.14159*vSc.x; vec3 rn=normalize(vec3(vNO.x,0.,vNO.z)+1e-5); vec3 rd=normalize(vec3(dot(vLv,vec3(rn.z,0.,-rn.x)),vLv.y,-dot(vLv,rn)));":"bool sx=an.x>.5; float wdt=sx?vSc.z:vSc.x; float ux=(sx?ps.z:ps.x)+wdt*.5; vec3 rd=normalize(sx?vec3(vLv.z,vLv.y,-vLv.x*sign(vNO.x)):vec3(vLv.x,vLv.y,-vLv.z*sign(vNO.z)));"}
        float r1=fract(sd*13.7),r2=fract(sd*47.3),r3=fract(sd*91.1); vec3 nc=.55+.45*cos(6.283*(r1*1.7+vec3(0.,.35,.65)));
        float grd=step(vT.y,.5)*vT.w; float yo=grd*4.6; float fy=(Y-yo)/3.3;
        vec4 wr=st<.5?vec4(.24,.76,.22,.80):st<1.5?vec4(.015,.985,.32,.82):st<2.5?vec4(.035,.965,.07,.95):st<3.5?vec4(.20,.80,.08,.93):vec4(.08,.92,.06,.80); float cw=st<.5?2.3:st<1.5?2.9:st<2.5?1.6:st<3.5?1.5:4.6; float n=max(1.,floor(wdt/cw)); cw=wdt/n; vec2 g=vec2(ux/cw,fy); vec2 id=floor(g),f=fract(g); vec2 pw=fwidth(g)+1e-4; float fade=clamp(1.35-max(pw.x,pw.y)*1.5,0.,1.);
        float win=smoothstep(wr.x-pw.x*.5,wr.x+pw.x*.5,f.x)*smoothstep(wr.y+pw.x*.5,wr.y-pw.x*.5,f.x)*smoothstep(wr.z-pw.y*.5,wr.z+pw.y*.5,f.y)*smoothstep(wr.w+pw.y*.5,wr.w-pw.y*.5,f.y);
        vec2 fo=vec2(.035*2.3/cw,.03); float fr=step(wr.x-fo.x,f.x)*step(f.x,wr.y+fo.x)*step(wr.z-fo.y,f.y)*step(f.y,wr.w+fo.y)*(1.-win);
        // mur
        vec3 wall=st<.5?mix(vec3(.26,.105,.070),mix(vec3(.30,.24,.18),vec3(.20,.19,.19),step(.7,r2)),step(.45,r1)):st<1.5?mix(vec3(.22,.21,.21),vec3(.24,.19,.15),r1):st<2.5?vec3(.05,.055,.065):st<3.5?mix(vec3(.13,.13,.15),vec3(.25,.22,.19),r2):mix(vec3(.27,.25,.23),vec3(.17,.13,.13),r1);
        float dirt=texture2D(uNoise,vec2(ux/23.+sd,Ya/41.)).g; wall*=.60+.65*dirt; wall*=1.-.30*smoothstep(.5,.9,texture2D(uNoise,vec2(ux/2.1+sd,Ya/60.)).b);
        if(st<.5){ vec2 bq=vec2(ux/.50+.5*mod(floor(Ya/.17),2.),Ya/.17); float bf=clamp(1.2-fwidth(bq.y)*1.2,0.,1.); vec2 bb=fract(bq); wall*=mix(1.,(.72+.45*h21(floor(bq)))*(1.-.45*max(step(bb.x,.06),step(bb.y,.14))),bf); }
        else if(st<1.5||st>3.5){ wall*=1.-.35*max(step(fract(g.x*.5),.012),step(f.y,.02)); }
        wall=mix(wall,wall*1.5+.03,fr*step(st,1.5)); wall=mix(wall,vec3(.035),fr*step(1.5,st)); 
        float shadeY=smoothstep(wr.w,wr.w-.10,f.y); // cien nadproza
        // szyby i pokoje
        float h=h21(id+vec2(sd*91.,r2*57.)),fl=h21(vec2(id.y,sd*37.)); float lit=st>.5&&st<3.5?step(.66,h*.62+fl*.52):step(.60,h); vec3 wc=mix(vec3(1.,.66,.34),mix(vec3(1.,.86,.66),vec3(.62,.80,1.),step(.5,r3)),st>.5&&st<3.5?step(.35,fract(h*7.3)):step(.80,fract(h*7.3))); vec3 lc=wc*(.35+1.0*fract(h*31.));
        ${n.lvl>0?"vec3 inn=vec3(.32); if(fade>.05&&lit>.5){ inn=room(vec2(f.x*cw,f.y*3.3),vec3(cw,3.3,3.6),rd,fract(h*17.),0.); } float bl=step(.62,fract(h*53.)); float bh=.35+.5*fract(h*19.); float slat=.55+.45*step(.35,fract(f.y*26.)); inn=mix(inn,vec3(.50)*mix(slat,.75,clamp(pw.y*14.,0.,1.)),bl*step(wr.w-(wr.w-wr.z)*bh,f.y));":"vec3 inn=vec3(.42)*(.55+.7*smoothstep(.2,.8,f.y))*(.7+.6*texture2D(uNoise,vec2(ux,Ya)/17.+h).r);"}
        vec3 e=lc*lit*inn*2.1*win*mix(.6,1.,shadeY); float ar=(wr.y-wr.x)*(wr.w-wr.z); e=mix(wc*.14*ar,e,fade); vec3 col=mix(wall,vec3(.012,.014,.018),win*fade+ar*(1.-fade)*.6); bR=mix(.80,.10,win*fade);
        if(st>3.5){ float bal=step(f.y,.30)*step(.05,f.x)*step(f.x,.95); col=mix(col,wall*.7,bal*.8); e*=1.-bal*.8; }
        // parter: witryny, rolety, bramy, pas szyldu
        if(grd>.5&&Y<4.6){ float bn=max(2.,floor(wdt/6.+.5)),bw=wdt/bn; float bi=floor(ux/bw),bx=fract(ux/bw)*bw; float bh=h21(vec2(bi+3.,sd*211.)); float bs=fract(bh*57.); vec3 sc=mix(mix(vec3(1.,.78,.52),vec3(.86,.93,1.),step(.6,bs)),.55+.45*cos(6.283*(bs+vec3(0.,.33,.67))),.16); vec2 px=fwidth(vec2(ux,Y))+1e-4; float pil=step(bx,.28)+step(bw-.28,bx); vec3 stone=vec3(.17,.155,.145)*(.6+.7*dirt); e=vec3(0.); col=stone; bR=.7;
          float inx=step(.30,bx)*step(bx,bw-.30);
          if(inx>.5&&Y<3.45){ if(bh<.62){ float mull=step(abs(mod(bx-.3,(bw-.6)/3.)-.02),.05)+step(abs(Y-2.75),.045)+step(Y,.42); if(mull<.5){ ${n.lvl>0?"e=room(vec2(bx,Y),vec3(bw,3.45,4.6),rd,bs,1.)*sc*1.5;":"e=sc*(.35+.5*smoothstep(3.2,1.,Y))*(.5+.8*texture2D(uNoise,vec2(ux,Y)/3.).g)*(.6+.5*step(.4,fract(Y*1.5)));"} e*=.55+.6*smoothstep(3.45,2.,Y); col=vec3(.012); bR=.07; } else { col=vec3(.03); } }
            else if(bh<.82){ float rb=.5+.5*sin(Y*42.); float rf=clamp(1.3-px.y*18.,0.,1.); col=mix(vec3(.13,.135,.14),.5+.4*cos(6.283*(bs+vec3(0.,.33,.67))),.12)*mix(.75,.45+.6*rb,rf)*(.6+.6*dirt); bR=.45; }
            else { float dr=step(abs(bx-bw*.5),1.1)*step(Y,2.7); col=mix(stone*.8,vec3(.03,.022,.018),dr); float lp=exp(-8.*length(vec2(abs(bx-bw*.5)-1.55,(Y-2.1)*.7))); e+=vec3(1.,.72,.42)*lp*1.6; } }
          if(Y>3.5&&Y<4.4&&inx>.5&&bh<.70){ vec3 pc=.55+.45*cos(6.283*(fract(bh*131.)+vec3(0.,.35,.65))); col=pc*.10; vec2 iq=vec2((bx-bw*.5)/.80,(Y-3.95)/.80); float k=floor(iq.x+.5); float dk=abs(iq.x); if(dk>.75&&dk<1.9){ float lnz=abs(fract((abs(iq.x)+abs(iq.y)*.6)*3.2)-.5); e+=pc*smoothstep(.18,.32,lnz)*step(abs(iq.y),.30)*1.5; } if(abs(k)<.5){ vec2 iu=vec2(iq.x-k+.5,iq.y+.5); float slot=mod(floor(bh*97.)+abs(k)*3.,8.); vec2 cu=(vec2(mod(slot,4.),1.-floor(slot/4.))+clamp(iu,.02,.98))*vec2(.25,.5); float a=textureGrad(tI,cu,vec2(px.x*.3,0.),vec2(0.,px.y*.6)).r; e+=mix(pc,vec3(1.),.35)*a*2.6; } float ed=min(min(Y-3.5,4.4-Y),min(bx-.3,bw-.3-bx)); e+=pc*(.16+1.6*smoothstep(.09,.03,abs(ed-.07))); }
        }
        // neony na krawedziach
        float ex=min(ux,wdt-ux); ${ae?"":"e+=nc*smoothstep(.20,.06,ex)*3.6*step(.80,r2)*step(4.6,Ya);"} float tp=vSc.y-Y; e+=nc.gbr*smoothstep(.32,.10,tp)*3.6*step(.74,r3)*step(12.,Ya); float led=smoothstep(.16,.04,abs(Y-4.72)); e+=nc*led*grd*4.*step(.45,r1);
        if(an.y>.5){ col=vec3(.05); e=vec3(0.); bR=.9; }
        // swiatlo ulicy na scianach: ciepla lampa przy ziemi, lekka poswiata neonow
        float pl=.55+.45*sin(ux*.35+sd*20.); e+=col*(vec3(1.,.70,.42)*1.25*exp(-Ya*.105)*pl+nc*.50*exp(-Ya*.16)+vec3(.115,.085,.150)*(.5+.5*an.x)); 
        diffuseColor.rgb=col; bEm=e; }`,rough:"roughnessFactor=bR;",emi:"totalEmissiveRadiance+=bEm;"});f(m(new xn(1,1,1),ve(!1),B,{cast:!1,recv:!1,cell:200})),$.length&&f(m(new yn(.5,.5,1,28,1),ve(!0),$,{cast:!1,recv:!1,whole:!0})),h.buildings=B.length+$.length;let de="{ outgoingLight+=diffuseColor.rgb*(vec3(1.,.70,.42)*1.1*exp(-wPos.y*.105)+vec3(.12,.09,.155)); }",Ee=Ct({color:16777215,roughness:.75},{dull:!0,end:de});u(m(new xn(1,1,1),Ee,Q,{cast:!1,recv:!1,cell:330})),P.length&&u(m(Bn([Yt(1.25,.14,3.1,0,-.03,0),Yt(.05,.95,3.1,-.6,.5,0),Yt(.05,.95,3.1,.6,.5,0),Yt(1.2,.95,.05,0,.5,1.52),Yt(1.2,.95,.05,0,.5,-1.52)]),Ct({color:3816256,roughness:.6},{dull:!0,end:de}),P,{cast:!1,recv:!1,far:380,cell:300}));{let ae=new Mt,le=[0,1,-.5,0,1,.5,1,0,-.5,1,0,.5,1,-.22,-.5,1,-.22,.5];ae.setAttribute("position",new xt(new Float32Array(le),3)),ae.setAttribute("uv",new xt(new Float32Array([0,1,1,1,0,.2,1,.2,0,0,1,0]),2)),ae.setIndex([0,1,2,2,1,3,2,3,4,4,3,5]),ae.computeVertexNormals(),z.length&&u(m(ae,Ct({color:16777215,roughness:.85,side:2},{dull:!0,pv:"varying vec2 vR;",v0:"vR=uv;",pf:"varying vec2 vR;",map:"diffuseColor.rgb*=mix(1.,2.6,step(.5,fract(vR.x*6.)));",end:de}),z,{cast:!1,recv:!1,cell:500}))}{let ae=[];for(let Te of[-1,1])for(let ne of[-1,1])ae.push(Yt(.14,1.8,.14,Te*.9,.9,ne*.9));let le=new yn(1.35,1.35,2.6,14);le.translate(0,3.1,0);let ee=new Oo(1.5,1,14);ee.translate(0,4.9,0),F.length&&u(m(Bn([...ae,le,ee]),Ct({color:4863270,roughness:.9},{dull:!0,end:de}),F,{cast:!1,recv:!1,cell:900})),A.length&&u(m(new yn(.07,.16,1,6),Ee,A,{cast:!1,recv:!1,cell:900}))}let Le=[],Fe=[];for(let ae=0;ae*36<i.L-18;ae++){let le=ae*36,ee=g(le),Te=ae%2?-1:1,ne=i.at(le,0),C=Te*(o+q(ee,Te)+.9),se=ne.x+ne.tz*C,Me=ne.z-ne.tx*C;Le.push({x:se,y:0,z:Me,ry:Math.atan2(ne.tx,ne.tz)+(Te>0?0:Math.PI)});let Ce=ne.x+ne.tz*(Te*(o-1.2)),Ie=ne.z-ne.tx*(Te*(o-1.2));Fe.push({x:Ce,y:8.35,z:Ie,s:5.5,c:[2.6,1.75,.95]})}let R=Bn([(()=>{let ae=new yn(.07,.13,8.4,8);return ae.translate(0,4.2,0),ae})(),Yt(3.4,.09,.09,-1.7,8.45,0),Yt(.95,.12,.3,-3.4,8.45,0)]);f(m(R,Ct({color:3356219,metalness:.6,roughness:.5}),Le,{cast:!1}));let w=Yt(.8,.03,.24,-3.4,8.375,0),te=new Vt({color:new Be(9,6.4,3.6)});f(m(w,te,Le,{cast:!1})),j(Fe);{let ae=[],le=[];for(let ee=70;ee<i.L-60;ee+=128){let Te=g(ee);if(O(ee,1,3)||O(ee,-1,3))continue;let ne=Ue(Math.floor(ee/128)*3),C=null,se=o+1.5+3.8;for(let Me=0;Me<=22;Me++){let Ce=Me/22*2-1,Ie=d(Te,Ce*se,8.6-1.5*(1-Ce*Ce));ae.push({x:Ie[0],y:Ie[1]-.12,z:Ie[2],s:1,c:Me%2?new Be(1,.74,.42):ne}),C&&le.push(new Si(new Fr(mn(...C),mn(...Ie)),1,.018,3)),C=Ie}}if(le.length){let ee=new st(Bn(le),Ct({color:657931}));ee.frustumCulled=!1,s.add(ee),u(m(new Br(.085,n.lvl>1?1:0),new Vt({color:new Be(5.5,5.5,5.5)}),ae,{cast:!1,recv:!1,cell:500}))}}let Pe=Tn(new kt({uniforms:{...rt,t:{value:N}},side:0,depthWrite:!1,vertexShader:"attribute vec4 aT; varying vec2 vU; varying vec3 vC; varying float vS; void main(){ vS=aT.x; vU=(vec2(mod(aT.x,4.),1.-floor(aT.x/4.))+uv)*vec2(.25,.5); vC=instanceColor; gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.); }",fragmentShader:"uniform sampler2D t; uniform float uTime; varying vec2 vU; varying vec3 vC; varying float vS; void main(){ vec4 a=texture2D(t,vU); float fl=.88+.12*sin(uTime*31.+vS*9.)*step(6.5,vS); gl_FragColor=vec4((vC*5.+smoothstep(.8,1.,a.r*a.a)*3.5)*a.r*a.a*fl,1.); }"}),!0);f(m(new Jt(1,1),Pe,D,{cast:!1,recv:!1,cell:500})),j(G);{let ae=[],ee=[-150,215],Te=[];for(let Ce of ee){ae.push(Yt(1500,1.3,11,y,11.5,Ce)),ae.push(Yt(1500,1,.25,y,11.5+1.1,Ce-5.4)),ae.push(Yt(1500,1,.25,y,11.5+1.1,Ce+5.4));for(let Ie=-600;Ie<900;Ie+=44)i.dist(Ie,Ce)>o+5&&i.dist(Ie,Ce+4)>o+4&&i.dist(Ie,Ce-4)>o+4&&ae.push(Yt(2.2,11.5,2.2,Ie,11.5/2,Ce))}let ne=new st(Bn(ae),Ct({color:3882050,roughness:.8}));f(ne),ne.frustumCulled=!1,s.add(ne);let C=[];for(let Ce of ee)for(let Ie=0;Ie<4;Ie++){let De=new Jt(1500,.32);De.translate(y,11.5+1.35+Ie%2*.35,Ce+(Ie<2?-2.6-Ie:2.6+Ie-2)),De.deleteAttribute("normal");let $e=new Float32Array(12);for(let Re=0;Re<4;Re++)$e.set(Ie<2?[1,.1,.05]:[1,.85,.62],Re*3);De.setAttribute("color",new xt($e,3)),C.push(De)}let se=Tn(new kt({uniforms:{...rt},vertexColors:!0,side:2,depthWrite:!1,vertexShader:"varying vec3 vC; varying vec3 vW; void main(){vC=color; vW=position; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:"uniform float uTime; uniform sampler2D uNoise; varying vec3 vC; varying vec3 vW; void main(){ float d=vC.g>.5?1.:-1.; float n=texture2D(uNoise,vec2((vW.x*d+uTime*34.)/420.,vW.z*.13+vW.y*.31)).b; float a=smoothstep(.47,.72,n); gl_FragColor=vec4(vC*(.25+a*5.),1.); }"}),!0),Me=new st(Bn(C),se);Me.frustumCulled=!1,f(Me),s.add(Me)}let ye=[],Oe=pn(128,128,ae=>{ae.fillStyle="#000",ae.fillRect(0,0,128,128),ae.fillStyle="#fff",ae.beginPath(),ae.moveTo(28,16),ae.lineTo(76,64),ae.lineTo(28,112),ae.lineTo(56,112),ae.lineTo(104,64),ae.lineTo(56,16),ae.fill()});for(let ae=0;ae<r;ae+=2){let le=i.wide[ae];if(Math.abs(le)>.013){let ee=le>0?-1:1,Te=d(ae,ee*(o+q(ae,ee)+.05),1.75);ye.push({x:Te[0],y:Te[1],z:Te[2],ry:x(ae)-ee*Math.PI/2,s:mn(ee>0?1:-1,1,1)})}}if(ye.length){let ae=new Vt({map:Oe,color:new Be(5,2.1,.25),side:2});f(m(new Jt(1.25,1.1),ae,ye,{cast:!1}))}}if(c){let N=[[0,0],[-.03,.03],[-.085,.05],[-.085,.1],[-.03,.12],[-.02,.155],[-.03,.19],[-.085,.21],[-.085,.26],[-.03,.28],[0,.31]],Y=Ct({...ie,side:2},{pv:"varying vec2 vR;",v0:"vR=uv;",pf:"varying vec2 vR;",map:"float n=texture2D(uNoise,vR/vec2(9.,1.7)).g; float sm=step(fract(vR.x/4.),.012); diffuseColor.rgb*=(.50+.7*n)*(1.-.5*sm); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.20,.10,.05),smoothstep(.62,.8,n)*.5);",rough:"roughnessFactor=mix(.40,.66,n);"});oe(G=>X(G,N.map(re=>[re[0],re[1]+.4]),(re,Ae)=>[re,Ae/10],Y));let B=[],$=[];for(let G=0;G<r;G++)for(let re of[1,-1]){let Ae=d(G,re*(o+q(G,re)+.05));if(B.push({x:Ae[0],y:Ae[1],z:Ae[2],ry:x(G)+(re>0?0:Math.PI)}),G%8===0){let Ue=d(G,re*(o+q(G,re)+.42));$.push({x:Ue[0],y:Ue[1],z:Ue[2],ry:x(G)})}}f(m(Yt(.1,.8,.13,.03,.36,0),Ct({color:7172726,metalness:.7,roughness:.55}),B,{cast:!1,far:320})),f(m(Bn([Yt(.11,1.05,.07,0,.52,0)]),Ct({color:13224130,roughness:.6},{pv:"varying float vY;",v0:"vY=position.y;",pf:"varying float vY;",map:"diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.02),vec3(.55,.05,.03),step(abs(vY-.86),.05)),step(.76,vY)*step(vY,.96));"}),$,{cast:!1,far:420}));let[Q]=[k],P=new Br(1,3);{let G=P.attributes.position;for(let re=0;re<G.count;re++){let Ae=G.getX(re),Ue=G.getY(re),ze=G.getZ(re),L=1+.22*Math.sin(Ae*3.1+Ue*2.2)+.16*Math.sin(ze*4.3-Ae*2)+.09*Math.sin(Ue*7+ze*6),ge=Se=>Math.sign(Se)*Math.min(Math.abs(Se),.7);G.setXYZ(re,ge(Ae)*L*1.25,ge(Ue)*L*.85,ge(ze)*L*1.1)}P.computeVertexNormals()}let z=Ct({map:Q,roughness:1,color:16777215},{map:"vec3 w3=normalize((vec4(normalize(vNormal),0.)*viewMatrix).xyz); vec3 ww=abs(w3); ww/=ww.x+ww.y+ww.z; vec3 c=texture2D(map,wPos.yz/1.7).rgb*ww.x+texture2D(map,wPos.xz/1.7).rgb*ww.y+texture2D(map,wPos.xy/1.7).rgb*ww.z; diffuseColor.rgb=c*vec3(.60,.57,.53)*(.55+.6*texture2D(uNoise,wPos.xz/5.+wPos.y*.2).g); diffuseColor.rgb*=.6+.4*w3.y;"}),F=[];for(let G=0;G<n.rocks;G++){let re=a()*i.L,Ae=a()<.5?1:-1,Ue=g(re),ze=1.1+a()*a()*34,L=d(Ue,Ae*(o+q(Ue,Ae)+ze));if(i.dist(L[0],L[2])<o+4)continue;let ge=(a()<.8?.22+a()*.5:.8+a()*2.4)*(ze<1.5?.8:1);F.push({x:L[0],y:(ze<5?d(Ue,0)[1]-.05:b(L[0],L[2]).h)+ge*.12,z:L[2],ry:a()*6,rx:a()*.5,s:mn(ge*(1+a()*.6),ge*(.6+a()*.5),ge)})}f(m(P,z,F));let A=[[60,150,1],[430,510,-1],[900,980,1],[1400,1480,-1],[1950,2040,1],[He-90,He-10,-1]],D=[];for(let[G,re,Ae]of A){V.push({a:G,b:re,side:Ae});for(let L=0;L<3;L++){let ge=[];for(let ve=g(G);ve<=g(re);ve+=2){let de=Ae*(o+q(ve,Ae)+2.6+L*1.1),Ee=d(ve,de),Le=b(Ee[0],Ee[2]).h;ge.push([[Ee[0],Le+.1+L*.25,Ee[2]],[Ee[0],Le+1.75+L*.25,Ee[2]]])}let Se=new st(On(ge,(ve,de)=>[ve*i.ds*2/.9+L*9.1,L+de*.999+5e-4],!1),ce);Se.receiveShadow=!0,Se.castShadow=!0,f(Se),s.add(Se)}let Ue=[];for(let L=g(G);L<=g(re);L+=1){let ge=d(L,Ae*(o+q(L,Ae)+1.4)),Se=ge[1]+1.75;Ue.push([[ge[0],Se,ge[2]],[ge[0],Se+.09,ge[2]]]),L%2&&D.push({x:ge[0],y:ge[1]+1.25,z:ge[2]})}let ze=new st(On(Ue,(L,ge)=>[L*i.ds,ge],!1),Ct({side:2},{pv:"varying vec2 vR;",v0:"vR=uv;",pf:"varying vec2 vR;",map:"diffuseColor.rgb=mix(vec3(.5,.03,.02),vec3(.6),step(.5,fract(vR.x*1.6+vR.y*.3)));"}));f(ze),s.add(ze)}m(new yn(.03,.03,1.3,5),Ct({color:4865068,roughness:1}),D)}return h}function Yp(i){let e=new Map,t=new Map,n=i.clone();return Zp(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Zp(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Zp(i.children[n],e.children[n],t)}var io=class extends Fi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Uu(t)}),this.register(function(t){return new Fu(t)}),this.register(function(t){return new Ou(t)}),this.register(function(t){return new Xu(t)}),this.register(function(t){return new Yu(t)}),this.register(function(t){return new Zu(t)}),this.register(function(t){return new zu(t)}),this.register(function(t){return new ku(t)}),this.register(function(t){return new Hu(t)}),this.register(function(t){return new Gu(t)}),this.register(function(t){return new Du(t)}),this.register(function(t){return new Vu(t)}),this.register(function(t){return new Bu(t)}),this.register(function(t){return new qu(t)}),this.register(function(t){return new Wu(t)}),this.register(function(t){return new Lu(t)}),this.register(function(t){return new Nc(t,_t.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Nc(t,_t.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Ku(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=as.extractUrlBase(e);o=as.resolveURL(c,this.path)}else o=as.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new zr(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Qp){try{o[_t.KHR_BINARY_GLTF]=new Ju(e)}catch(u){s&&s(u);return}r=JSON.parse(o[_t.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new sf(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case _t.KHR_MATERIALS_UNLIT:o[u]=new Nu;break;case _t.KHR_DRACO_MESH_COMPRESSION:o[u]=new $u(r,this.dracoLoader);break;case _t.KHR_TEXTURE_TRANSFORM:o[u]=new ju;break;case _t.KHR_MESH_QUANTIZATION:o[u]=new Qu;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function Qy(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function jt(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var _t={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Lu=class{constructor(e){this.parser=e,this.name=_t.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new Be(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Fn);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Ks(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Jo(h),c.distance=u;break;case"spot":c=new Zs(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Vi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},Nu=class{constructor(){this.name=_t.KHR_MATERIALS_UNLIT}getMaterialType(){return Vt}extendParams(e,t,n){let s=[];e.color=new Be(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Fn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,en))}return Promise.all(s)}},Du=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=jt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Uu=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return jt(this.parser,e,this.name)!==null?Mn:null}extendMaterialParams(e,t){let n=jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new we(r,r)}return Promise.all(s)}},Fu=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return jt(this.parser,e,this.name)!==null?Mn:null}extendMaterialParams(e,t){let n=jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},Ou=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_DISPERSION}getMaterialType(e){return jt(this.parser,e,this.name)!==null?Mn:null}extendMaterialParams(e,t){let n=jt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Bu=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return jt(this.parser,e,this.name)!==null?Mn:null}extendMaterialParams(e,t){let n=jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},zu=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_SHEEN}getMaterialType(e){return jt(this.parser,e,this.name)!==null?Mn:null}extendMaterialParams(e,t){let n=jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new Be(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Fn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,en)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},ku=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return jt(this.parser,e,this.name)!==null?Mn:null}extendMaterialParams(e,t){let n=jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},Hu=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_VOLUME}getMaterialType(e){return jt(this.parser,e,this.name)!==null?Mn:null}extendMaterialParams(e,t){let n=jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Be().setRGB(r[0],r[1],r[2],Fn),Promise.all(s)}},Gu=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_IOR}getMaterialType(e){return jt(this.parser,e,this.name)!==null?Mn:null}extendMaterialParams(e,t){let n=jt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Vu=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_SPECULAR}getMaterialType(e){return jt(this.parser,e,this.name)!==null?Mn:null}extendMaterialParams(e,t){let n=jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Be().setRGB(r[0],r[1],r[2],Fn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,en)),Promise.all(s)}},Wu=class{constructor(e){this.parser=e,this.name=_t.EXT_MATERIALS_BUMP}getMaterialType(e){return jt(this.parser,e,this.name)!==null?Mn:null}extendMaterialParams(e,t){let n=jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},qu=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return jt(this.parser,e,this.name)!==null?Mn:null}extendMaterialParams(e,t){let n=jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},Xu=class{constructor(e){this.parser=e,this.name=_t.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Yu=class{constructor(e){this.parser=e,this.name=_t.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},Zu=class{constructor(e){this.parser=e,this.name=_t.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},Nc=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,f=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,s.mode,s.filter),d})})}else return null}},Ku=class{constructor(e){this.name=_t.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==di.TRIANGLES&&c.mode!==di.TRIANGLE_STRIP&&c.mode!==di.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,d=[];for(let g of u){let x=new Ke,p=new H,m=new rn,_=new H(1,1,1),S=new Wn(g.geometry,g.material,f);for(let T=0;T<f;T++)l.TRANSLATION&&p.fromBufferAttribute(l.TRANSLATION,T),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,T),l.SCALE&&_.fromBufferAttribute(l.SCALE,T),S.setMatrixAt(T,x.compose(p,m,_));let M=null;for(let T in l)if(T==="_COLOR_0"){let y=l[T];S.instanceColor=new Ft(y.array,y.itemSize,y.normalized)}else if(T!=="TRANSLATION"&&T!=="ROTATION"&&T!=="SCALE"){if(M===null){let v=S.geometry;M=new Mt,M.name=v.name;for(let b in v.attributes)M.setAttribute(b,v.attributes[b]);for(let b in v.morphAttributes)M.morphAttributes[b]=v.morphAttributes[b];v.index!==null&&M.setIndex(v.index),M.morphTargetsRelative=v.morphTargetsRelative;for(let b of v.groups)M.addGroup(b.start,b.count,b.materialIndex);v.boundingBox!==null&&(M.boundingBox=v.boundingBox.clone()),v.boundingSphere!==null&&(M.boundingSphere=v.boundingSphere.clone()),M.drawRange.start=v.drawRange.start,M.drawRange.count=v.drawRange.count,M.userData=Object.assign({},v.userData),S.geometry=M}let y=l[T];M.setAttribute(T,new Ft(y.array,y.itemSize,y.normalized))}Kt.prototype.copy.call(S,g),this.parser.assignFinalMaterial(S),d.push(S)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},Qp="glTF",ma=12,Kp={JSON:1313821514,BIN:5130562},Ju=class{constructor(e){this.name=_t.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,ma),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Qp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-ma,r=new DataView(e,ma),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===Kp.JSON){let c=new Uint8Array(e,ma+o,a);this.content=n.decode(c)}else if(l===Kp.BIN){let c=ma+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},$u=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=_t.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let h in o){let u=tf[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=tf[h]||h.toLowerCase();if(o[h]!==void 0){let f=n.accessors[e.attributes[h]],d=no[f.componentType];c[u]=d.name,l[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){s.decodeDracoFile(h,function(d){for(let g in d.attributes){let x=d.attributes[g],p=l[g];p!==void 0&&(x.normalized=p)}u(d)},a,c,Fn,f)})})}},ju=class{constructor(){this.name=_t.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Qu=class{constructor(){this.name=_t.KHR_MESH_QUANTIZATION}},Dc=class extends Ui{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=s-t,u=(n-t)/h,f=u*u,d=f*u,g=e*c,x=g-c,p=-2*d+3*f,m=d-f,_=1-p,S=m-f+u;for(let M=0;M!==a;M++){let T=o[x+M+a],y=o[x+M+l]*h,v=o[g+M+a],b=o[g+M]*h;r[M]=_*T+S*y+p*v+m*b}return r}},e1=new rn,ef=class extends Dc{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return e1.fromArray(r).normalize().toArray(r),r}},di={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},no={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Jp={9728:Gt,9729:Dt,9984:Zr,9985:Ul,9986:ia,9987:ui},$p={33071:Hn,33648:Mr,10497:ai},Cu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},tf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Is={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},t1={CUBICSPLINE:void 0,LINEAR:Gs,STEP:Hs},Pu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function n1(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Xt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Bi})),i.DefaultMaterial}function tr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Vi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function i1(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;o.push(f)}if(s){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;a.push(f)}if(r){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],f=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function s1(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function r1(i){let e,t=i.extensions&&i.extensions[_t.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Iu(t.attributes):e=i.indices+":"+Iu(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Iu(i.targets[n]);return e}function Iu(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function nf(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function o1(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var a1=new Ke,sf=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Qy,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?(this.textureLoader=new Ys(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new $o(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new zr(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return tr(r,a,s),Vi(a,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,h]of o.children.entries())r(h,a.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[_t.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(as.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=Cu[s.type],a=no[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new xt(c,o,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=Cu[s.type],c=no[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,x,p;if(d&&d!==u){let m=Math.floor(f/d),_="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count,S=t.cache.get(_);S||(x=new c(a,m*d,s.count*d/h),S=new Pr(x,d/h),t.cache.add(_,S)),p=new Ir(S,l,f%d/h,g)}else a===null?x=new c(s.count*l):x=new c(a,f,s.count*l),p=new xt(x,l,g);if(s.sparse!==void 0){let m=Cu.SCALAR,_=no[s.sparse.indices.componentType],S=s.sparse.indices.byteOffset||0,M=s.sparse.values.byteOffset||0,T=new _(o[1],S,s.sparse.count*m),y=new c(o[2],M,s.sparse.count*l);a!==null&&(p=new xt(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let v=0,b=T.length;v<b;v++){let U=T[v];if(p.setX(U,y[v*l]),l>=2&&p.setY(U,y[v*l+1]),l>=3&&p.setZ(U,y[v*l+2]),l>=4&&p.setW(U,y[v*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=g}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return h.magFilter=Jp[f.magFilter]||Dt,h.minFilter=Jp[f.minFilter]||ui,h.wrapS=$p[f.wrapS]||ai,h.wrapT=$p[f.wrapT]||ai,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Gt&&h.minFilter!==Dt,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());let o=s.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1,h;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)h=n.getDependency("bufferView",o.bufferView).then(function(f){return new Promise(function(d,g){t.parse(f,d,g)})});else{if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(f){c=!0;let d=new Blob([f],{type:o.mimeType});return l=a.createObjectURL(d),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(l).then(function(f){return new Promise(function(d,g){let x=d;t.isImageBitmapLoader===!0&&(x=function(p){let m=new hn(p);m.needsUpdate=!0,d(m)}),t.load(as.resolveURL(f,r.path),x,void 0,g)})})}let u=h.then(function(f){return c===!0&&a.revokeObjectURL(l),Vi(f,o),f.userData.mimeType=o.mimeType||o1(o.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),f});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[_t.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[_t.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[_t.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Dr,Vn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Nr,Vn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Xt}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[_t.KHR_MATERIALS_UNLIT]){let u=s[_t.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new Be(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],Fn),a.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",u.baseColorTexture,en)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=ci);let h=r.alphaMode||Pu.OPAQUE;if(h===Pu.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Pu.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Vt&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new we(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==Vt&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Vt){let u=r.emissiveFactor;a.emissive=new Be().setRGB(u[0],u[1],u[2],Fn)}return r.emissiveTexture!==void 0&&o!==Vt&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,en)),Promise.all(c).then(function(){let u=new o(a);return r.name&&(u.name=r.name),Vi(u,r),t.associations.set(u,{materials:e}),r.extensions&&tr(s,u,r),u})}createUniqueName(e){let t=zt.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[_t.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return jp(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],h=r1(c),u=s[h];if(u)o.push(u.promise);else{let f;c.extensions&&c.extensions[_t.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=jp(new Mt,c,t),c.mode===di.TRIANGLE_STRIP?f=f.then(d=>Ru(d,ha)):c.mode===di.TRIANGLE_FAN&&(f=f.then(d=>Ru(d,Jr))),s[h]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let h=o[l].material===void 0?n1(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(async function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let d=0,g=h.length;d<g;d++){let x=h[d],p=o[d],m,_=c[d];if(p.mode===di.TRIANGLES||p.mode===di.TRIANGLE_STRIP||p.mode===di.TRIANGLE_FAN||p.mode===void 0){let S=r.isSkinnedMesh===!0,M=x.hasAttribute("skinIndex")&&x.hasAttribute("skinWeight");S&&M===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),m=S&&M?new Co(x,_):new st(x,_),m.isSkinnedMesh===!0&&m.normalizeSkinWeights()}else if(p.mode===di.LINES)m=new Io(x,_);else if(p.mode===di.LINE_STRIP)m=new Ws(x,_);else if(p.mode===di.LINE_LOOP)m=new Lo(x,_);else if(p.mode===di.POINTS)m=new No(x,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(m.geometry.morphAttributes).length>0&&s1(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),Vi(m,r),p.extensions&&tr(s,m,p),t.assignFinalMaterial(m),u.push(m)}for(let d=0,g=u.length;d<g;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&tr(s,u[0],r),u[0];let f=new Lt;r.extensions&&tr(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,g=u.length;d<g;d++)f.add(u[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new sn(Mc.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new os(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Vi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],l=[];for(let c=0,h=o.length;c<h;c++){let u=o[c];if(u){a.push(u);let f=new Ke;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Po(a,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],h=[];for(let u=0,f=s.channels.length;u<f;u++){let d=s.channels[u],g=s.samplers[d.sampler],x=d.target,p=x.node,m=s.parameters!==void 0?s.parameters[g.input]:g.input,_=s.parameters!==void 0?s.parameters[g.output]:g.output;x.node!==void 0&&(o.push(this.getDependency("node",p)),a.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",_)),c.push(g),h.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],g=u[2],x=u[3],p=u[4],m=[];for(let S=0,M=f.length;S<M;S++){let T=f[S],y=d[S],v=g[S],b=x[S],U=p[S];if(T===void 0)continue;T.updateMatrix&&T.updateMatrix();let I=n._createAnimationTracks(T,y,v,b,U);if(I)for(let k=0;k<I.length;k++)m.push(I[k])}let _=new Zo(r,void 0,m);return Vi(_,s),_})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,a1)});for(let d=0,g=u.length;d<g;d++)h.add(u[d]);if(h.userData.pivot!==void 0&&u.length>0){let d=h.userData.pivot,g=u[0];h.pivot=new H().fromArray(d),h.position.x-=d[0],h.position.y-=d[1],h.position.z-=d[2],g.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new Lr:c.length>1?h=new Lt:c.length===1?h=c[0]:h=new Kt,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=o),Vi(h,r),r.extensions&&tr(n,h,r),r.matrix!==void 0){let u=new Ke;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new Lt;n.name&&(r.name=s.createUniqueName(n.name)),Vi(r,n),n.extensions&&tr(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++){let f=l[h];f.parent!==null?r.add(Yp(f)):r.add(f)}let c=h=>{let u=new Map;for(let[f,d]of s.associations)(f instanceof Vn||f instanceof hn)&&u.set(f,d);return h.traverse(f=>{let d=s.associations.get(f);d!=null&&u.set(f,d)}),u};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,l=[];function c(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}Is[r.path]===Is.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(a);let h;switch(Is[r.path]){case Is.weights:h=is;break;case Is.rotation:h=ss;break;case Is.translation:case Is.scale:h=Ts;break;default:n.itemSize===1?h=is:h=Ts;break}let u=s.interpolation!==void 0?t1[s.interpolation]:Gs,f=this._getArrayFromAccessor(n);for(let d=0,g=l.length;d<g;d++){let x=new h(l[d]+"."+Is[r.path],t.array,f,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),o.push(x)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=nf(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof ss?ef:Dc;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function l1(i,e,t){let n=e.attributes,s=new $n;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new H(l[0],l[1],l[2]),new H(c[0],c[1],c[2])),a.normalized){let h=nf(no[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new H,l=new H;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],d=f.min,g=f.max;if(d!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),f.normalized){let x=nf(no[f.componentType]);l.multiplyScalar(x)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new Gn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function jp(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(let o in n){let a=tf[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return vt.workingColorSpace!==Fn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${vt.workingColorSpace}" not supported.`),Vi(i,e),l1(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?i1(i,e.targets,t):i})}var ga=[{n:"Czerwie\u0144 wy\u015Bcigowa",c:8913666},{n:"Biel per\u0142owa",c:12171960},{n:"B\u0142\u0119kit nocy",c:403038},{n:"Ziele\u0144 le\u015Bna",c:277020},{n:"\u017B\xF3\u0142\u0107 toru",c:12614146},{n:"Grafit",c:1513756},{n:"Pomara\u0144cz",c:12137474},{n:"Srebro",c:7633278}],c1=[[741219,3],[11842995,1],[1118997,2],[11561474,4],[336463,5],[6162952,1],[671520,4],[9146516,3],[11022850,2],[2756421,5],[12171440,4]],h1=[[.955,.384,1.486],[-.955,.384,1.486],[.962,.384,-1.314],[-.962,.384,-1.314]],Uc=null;async function u1(){if(Uc)return Uc;let[i,e]=await Promise.all([new io().loadAsync("assets/car.glb"),vn("car_ao.webp",!1,!1)]);e.flipY=!1,e.needsUpdate=!0;let t=[{},{},{}];return i.scene.traverse(n=>{if(n.isMesh){let s=n.name.match(/^L(\d)_(.+)$/);s&&(n.updateMatrixWorld(!0),t[s[1]][s[2]]=n.geometry)}}),Uc={L:t,ao:e},Uc}function f1(){return pn(1024,1024,i=>{i.fillStyle="#000",i.fillRect(0,0,1024,1024),i.textAlign="center",i.textBaseline="middle",i.fillStyle="#fff",[27,8,14,33,46,5,62,19,88,21,75,9,3,54,77,12].forEach((t,n)=>{let s=n%4*256+128,r=(n>>2)*256+136;i.font='italic 900 168px "Arial Black",Arial,sans-serif',i.save(),i.translate(s,r),i.scale(t>9?.8:1,1.05),i.fillText(t,-6,0),i.restore()})},{srgb:!1})}var Fc=`
varying vec3 vO; varying vec3 vON; flat varying vec4 vCar; varying vec2 vAo; varying float vSpd; uniform sampler2D tNum; uniform sampler2D tAo; uniform float uCock; float vGr=0.;
float num(vec2 p){ if(abs(p.x)>.5||abs(p.y)>.5) return 0.; float n=vCar.x; vec2 c=vec2(mod(n,4.),3.-floor(n/4.)); return texture2D(tNum,(c+p+.5)/4.).r; }
float disc(vec2 p,float r){ float d=length(p)-r; return 1.-smoothstep(-fwidth(d),fwidth(d),d); }
float ln(float d,float w){ float a=abs(d)-w; return 1.-smoothstep(-fwidth(a),fwidth(a),a); }
vec3 livery(vec3 b){ vec3 p=vO; float L=vCar.y; vec3 lt=vec3(.60,.595,.58),dk=vec3(.012,.013,.015); vec3 c=b; float ax=abs(p.x);
  if(L<.5){ // gracz: czysty lakier, waski jasny pas i ciemny dol
 c=b; }
  else if(L<1.5){ float d=ax-.24; c=mix(c,vec3(.42,.015,.012),ln(d,.10)); }
  else if(L<2.5){ float d=p.z*.55+p.y*1.3-.95; float e=smoothstep(-fwidth(d),fwidth(d),d); c=mix(b,vec3(.50,.10,.01),(1.-e)*step(p.z,1.1)); }
  else if(L<3.5){ float d=p.y-.56-.16*sin(p.z*1.1+.5); c=mix(b,lt,smoothstep(-fwidth(d),fwidth(d),-d)); }
  else if(L<4.5){ float d=ax-.10; c=mix(c,dk,ln(ax-.17,.13)); c=mix(c,dk,ln(p.y-.36,.05)*step(.35,abs(vON.x))); }
  else { float d=fract((p.z+ax*.7)*1.15)-.5; float m=smoothstep(.2,-1.5,p.z); c=mix(b,vec3(.03,.30,.36),step(d,m-.5)*step(.0,m)); }
  // tarcze z numerem
  if(abs(vON.x)>.42){ vec2 q=vec2((p.z-.02)*-sign(p.x),p.y-.535); float k=disc(q,.232); c=mix(c,lt,k); c=mix(c,dk,num(q/.40)*k); }
  if(vON.y>.55&&p.z>.8){ vec2 q=vec2(-p.x,p.z-1.72)*vec2(-1.,1.); float k=disc(q,.20); c=mix(c,lt,k); c=mix(c,dk,num(vec2(p.x,-q.y)/.34*vec2(1.,1.))*k); }
  // wloty i kratki: czarna siatka o strukturze plastra, malowana na krzywiznach nadwozia
  float gr=0.; if(vON.z<-.15&&p.z<-1.35){ float h=abs(p.y-.555+.05*ax*ax)-.085*(1.-.35*smoothstep(.55,.92,ax)); gr=max(gr,(1.-smoothstep(-.004,.004,h))*(1.-smoothstep(.90,.91,ax))); }
  if(vON.z>.05&&p.z>1.75){ float h=abs(p.y-.29-.03*ax)-.085*(1.-.4*smoothstep(.3,.95,ax)); float g=(1.-smoothstep(-.004,.004,h))*(1.-smoothstep(.93,.94,ax)); g*=smoothstep(.020,.026,abs(ax-.46)); gr=max(gr,g); }
  if(vON.y>.4&&p.z>1.0&&p.z<2.2){ vec2 q=vec2(ax-.46-.10*(p.z-1.55),p.z-1.50); float h=max(abs(q.x)-.10,abs(q.y+q.x*.6)-.030); gr=max(gr,1.-smoothstep(-.004,.004,h)); h=max(abs(q.x)-.085,abs(q.y+.11+q.x*.6)-.022); gr=max(gr,1.-smoothstep(-.004,.004,h)); }
  if(gr>0.){ vec2 q=(abs(vON.y)>.6?p.xz:p.xy)*58.; vec2 r=vec2(1.,1.732),a1=mod(q,r)-r*.5,a2=mod(q+r*.5,r)-r*.5; vec2 gg=dot(a1,a1)<dot(a2,a2)?a1:a2; float hx=max(abs(gg.x),dot(abs(gg),vec2(.5,.866))); float m=smoothstep(.34,.44,hx); float fd=clamp(1.2-length(fwidth(q))*.9,0.,1.); c=mix(c,mix(vec3(.007),vec3(.004)+vec3(.035)*m,fd),gr); vGr=gr; }
  return c; }
float drops(vec3 p,vec3 n,out vec3 dn){ dn=vec3(0.); vec3 a=abs(n); vec2 q=a.y>.6?p.xz:(a.x>.5?p.zy:p.xy); q*=46.; vec2 i=floor(q),f=fract(q)-.5; float h=h21(i); vec2 o=(vec2(h,fract(h*37.))-.5)*.55; float r=.12+.24*fract(h*91.); vec2 e=f-o; float d=length(e); float m=smoothstep(r,r*.75,d)*step(.42,h); dn=vec3(e.x,0.,e.y)*m*2.6; return m; }`,d1="attribute vec4 aCar; varying vec3 vO; varying vec3 vON; flat varying vec4 vCar; varying vec2 vAo;",p1="vO=position; vON=normal; vCar=aCar; vAo=uv;",m1=`{ vec3 Vw=normalize(wPos-cameraPosition); vec3 nw=normalize((vec4(normal,0.)*viewMatrix).xyz); vec3 rw=reflect(Vw,nw); float s=vCar.w; float low=smoothstep(-.10,.02,rw.y)*(1.-smoothstep(.10,.34,rw.y)); float az=atan(rw.x,rw.z)*3.; float fr=.04+.96*pow(1.-max(dot(-Vw,nw),0.),5.);
  float b=texture2D(uNoise,vec2(az*.11+s*.013,.3)).b; outgoingLight*=mix(1.,.62+.76*b,low*.8);
  if(uNight>.5){ float t=7.2/max(rw.y,.03); float zz=wPos.z*0.+dot(rw.xz,vec2(sin(vHead),cos(vHead)))*t+s; float P=36.; float d=abs(mod(zz+P*.5,P)-P*.5); float xx=dot(rw.xz,vec2(cos(vHead),-sin(vHead)))*t; float hit=step(.04,rw.y)*exp(-d*d*.10)*exp(-pow(abs(abs(xx)-4.5),2.)*.10); hit*=clamp(1.3-fwidth(zz)*.12,0.,1.); outgoingLight+=vec3(1.,.70,.40)*hit*(fr*7.+.16)*GLOSS; 
    float k=floor(zz/54.); float hh=h11(k+3.); vec3 nc=mix(.55+.45*cos(6.283*(hh+vec3(0.,.33,.67))),vec3(1.,.12,.45),step(.6,hh)); float side=smoothstep(.0,.12,rw.y)*(1.-smoothstep(.25,.6,rw.y)); outgoingLight+=nc*side*(fr*1.2+.02)*GLOSS*(.4+.6*sin(zz*.35)*sin(zz*.11)); } }`,em=i=>`float aoT=vAo.x>=0.?texture2D(tAo,vAo).r:1.; aoT=mix(1.,aoT,${i}); aoT*=smoothstep(-.12,.42,vO.y+.10*max(vON.y,0.)+.05)*.55+.45; reflectedLight.indirectDiffuse*=aoT; reflectedLight.indirectSpecular*=mix(1.,aoT,.75);
#ifdef USE_CLEARCOAT
clearcoatSpecularIndirect*=mix(1.,aoT,.6);
#endif
`;async function tm(i,e,t,n){let{L:s,ao:r}=await u1(),o={value:0},a={tNum:{value:f1()},tAo:{value:r}},l=()=>rt.uWet.value>.5,c=X=>{let J={...a,uCock:X===0?o:{value:0}},Z=(me,ke={},fe=!1)=>Ln(new(fe?Mn:Xt)(me),{mask:X,vc:!0,u:J,pv:d1+"varying float vHead;",v0:p1+"vHead=atan(instanceMatrix[2].x,instanceMatrix[2].z);",pf:Fc+`
varying float vHead;
#define GLOSS `+(ke.gloss??"1.")+`
`,ao:em(".9"),...ke,end:(ke.end||"")+(ke.flow===!1?"":m1)}),be={paint:Z({color:16777215,roughness:.45,metalness:0,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:1.15,ior:1.5,specularIntensity:.45},{flow:!0,lp:"material.clearcoat*=(1.-vGr); ",map:"if(uCock>.5&&vO.z<1.5) discard; diffuseColor.rgb=livery(vColor.rgb);",rough:"roughnessFactor=mix(roughnessFactor,.95,vGr*.7);",nrm:X===0?"vec3 dn; float dm=0.; if(uWet>.5){ dm=drops(vO,vON,dn); normal=normalize(normal+mat3(viewMatrix)*dn*.55*uRain); }":"",pf:Fc+`
varying float vHead;
#define GLOSS 1.
`,ao:em(".9")},!0),carbon:Z({roughness:.34,metalness:0,envMapIntensity:.95},{map:"if(uCock>.5&&vO.z<1.5) discard; "+"vec3 q3=vO*62.; vec2 cq=abs(vON.y)>.6?q3.xz:(abs(vON.x)>.6?q3.zy:q3.xy); vec2 ci=floor(cq); float ck=mod(ci.x+ci.y,2.); vec2 cf=fract(cq); float wv=ck>.5?abs(cf.x-.5):abs(cf.y-.5); float cfd=clamp(1.-length(fwidth(cq))*.7,0.,1.); diffuseColor.rgb=vec3(.016)+vec3(.022)*mix(.5,(1.-wv*2.)*(.6+.4*ck),cfd);",gloss:".5"}),black:Z({color:657931,roughness:.62},{flow:!1}),paint2:Z({color:855568,roughness:.25},{gloss:".6"}),glass:Z({color:329223,roughness:.03,transparent:!0,opacity:.62,metalness:0,envMapIntensity:1.25},{gloss:".8",map:"float ban=step(.985,vO.y+step(vO.z,.0)*-1.)*step(.1,vO.z)*step(vON.y*0.+abs(vO.x),.70); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.01),ban); float gA=mix(.52,.96,ban);",end:"{ float f=pow(1.-max(dot(normalize(vViewPosition),normal),0.),4.); diffuseColor.a=clamp(gA+f*.5+dot(reflectedLight.indirectSpecular+reflectedLight.directSpecular,vec3(.33))*.8,0.,1.); outgoingLight/=max(diffuseColor.a,.3)*.9+.1; }"}),mirror:Z({color:10133668,roughness:.06,metalness:1}),rim:Z({color:1447706,roughness:.3,metalness:.75},{}),tow:Z({color:10094598,roughness:.5},{flow:!1}),driver:Z({color:12171702,roughness:.18},{gloss:".4",map:"diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.35,.02,.02),step(.045,abs(vO.x-.36))*step(abs(vO.x-.36),.075));"}),visor:Z({color:789778,roughness:.05,metalness:.6}),suit:Z({color:1776930,roughness:.9},{flow:!1}),cage:Z({color:1842463,roughness:.5},{flow:!1}),head:Z({color:2763822,roughness:.12,metalness:.3,emissive:16777215},{flow:!1,emi:"totalEmissiveRadiance=vec3(1.,.97,.90)*uHead*(.55+.45*step(.35,fract(abs(vO.x)*24.)));",pf:Fc+`
varying float vHead; uniform float uHead;
#define GLOSS 1.
`}),tail:Z({color:2097666,roughness:.2,emissive:16777215},{flow:!1,emi:"totalEmissiveRadiance=vec3(1.,.025,.012)*(uTail+vCar.z*9.);",pf:Fc+`
varying float vHead; uniform float uTail;
#define GLOSS 1.
`}),rain:Z({color:2097666,emissive:16777215},{flow:!1,emi:"totalEmissiveRadiance=vec3(1.,.02,.01)*uWet*step(.5,fract(uTime*3.7+vCar.x*.37))*14.;"})};{let me=be.paint.onBeforeCompile;be.paint.onBeforeCompile=ke=>{me(ke),ke.fragmentShader=ke.fragmentShader.replace("#include <color_fragment>","")}}be.wiper=be.black;for(let me of["head","tail"]){let ke=be[me].onBeforeCompile;be[me].onBeforeCompile=fe=>{ke(fe),fe.uniforms.uHead=h,fe.uniforms.uTail=u}}return be},h={value:3},u={value:.5},f=X=>({tyre:Ln(new Xt({color:723724,roughness:.82}),{mask:X,vc:!0,pv:"varying vec3 vO;",v0:"vO=position;",pf:"varying vec3 vO;",map:"float r=length(vO.yz); float side=smoothstep(.118,.128,abs(vO.x)); float band=smoothstep(.330,.332,r)*(1.-smoothstep(.340,.342,r))*side; float an=atan(vO.y,vO.z); band*=step(.16,abs(fract(an/6.2832*2.)-.5)); diffuseColor.rgb=mix(vec3(.016,.016,.017)*(1.+.5*sin(r*900.)*side*.3),vec3(.42,.28,.02),band);",rough:"roughnessFactor=mix(.86,.5,uWet*.6+side*.2);"}),rim:Ln(new Xt({color:1710878,metalness:.85,roughness:.32}),{mask:X,vc:!0,pv:"varying vec3 vO;",v0:"vO=position;",pf:"varying vec3 vO;",map:"float r=length(vO.yz); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.40,.41,.43),smoothstep(.283,.287,r)); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.45,.24,.03),smoothstep(.040,.036,r));"}),disc:Ln(new Xt({color:4867908,metalness:.8,roughness:.4}),{mask:X,vc:!0,pv:"varying vec3 vO;",v0:"vO=position;",pf:"varying vec3 vO; uniform float uBrk;",emi:"totalEmissiveRadiance+=vec3(1.,.16,.02)*uBrk*smoothstep(.10,.17,length(vO.yz));"}),cal:Ln(new Xt({color:9045765,roughness:.4}),{mask:X,vc:!0})});for(let X in f);let d={value:0},g=(()=>{let X=[[.285,-.128],[.3,-.142],[.34,-.146],[.368,-.14],[.381,-.12],[.384,-.09],[.384,.09],[.381,.12],[.368,.14],[.34,.146],[.3,.142],[.285,.128]].map(Z=>new we(Z[0],Z[1])),J=new ts(X,40);return J.rotateZ(-Math.PI/2),J})(),x=new Ni(.286,28);x.rotateY(Math.PI/2),x.translate(.128,0,0);let p=pn(256,256,X=>{let J=X.createImageData(256,256);for(let Z=0;Z<256;Z++)for(let ce=0;ce<256;ce++){let be=Math.hypot(ce-127.5,Z-127.5)/128,me=.09+.05*Math.sin(be*22)+.09*Ge((be-.84)*9,0,1)*2;me+=be<.14?.1:0;let ke=(Z*256+ce)*4;J.data[ke]=J.data[ke+1]=J.data[ke+2]=me*255,J.data[ke+3]=be<1?be<.13?60:215:0}X.putImageData(J,0,0)}),m=new Kt,_=new Ke,S=new Ke,M=new rn,T=new _n,y=new H(1,1,1),v=new H;class b{constructor(J,Z,ce,be,me){this.max=Z,this.car=new Ft(new Float32Array(Z*4),4),this.car.setUsage(ti),this.im=new Ft(new Float32Array(Z*16),16),this.im.setUsage(ti),this.col=new Ft(new Float32Array(Z*3),3),this.parts={},this.M=c(ce),this.grp=new Lt;for(let _e in s[J]){if(_e.startsWith("w_"))continue;let He=s[J][_e].clone();He.setAttribute("aCar",this.car);let W=new Wn(He,this.M[_e]||this.M.black,Z);W.instanceMatrix=this.im,_e==="paint"&&(W.instanceColor=this.col),W.frustumCulled=!1,W.castShadow=me&&["paint","carbon","black"].includes(_e),W.receiveShadow=J<2,_e==="glass"&&(W.renderOrder=8),this.parts[_e]=W,this.grp.add(W)}this.W=f(ce),this.wi=new Ft(new Float32Array(Z*64),16),this.wi.setUsage(ti),this.wh=[];let ke=this.W.disc.onBeforeCompile;this.W.disc.onBeforeCompile=_e=>{ke(_e),_e.uniforms.uBrk=d};let fe=(_e,He,W)=>{let j=new Wn(_e,He,Z*4);return j.instanceMatrix=this.wi,j.frustumCulled=!1,j.castShadow=me&&W==="tyre",j.receiveShadow=J<2,this.wh.push(j),this.grp.add(j),j};if(fe(g,this.W.tyre,"tyre"),s[be].w_rim&&fe(s[be].w_rim,this.W.rim,"rim"),J<2){fe(s[J].w_disc,this.W.disc),this.ci=new Ft(new Float32Array(Z*64),16);let _e=fe(s[J].w_caliper,this.W.cal);_e.instanceMatrix=this.ci}this.bm=Tn(new Xt({map:p,transparent:!0,metalness:.6,roughness:.35,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2})),this.bl=fe(x,this.bm),this.bl.renderOrder=3,this.bl.castShadow=!1,this.n=0,i.add(this.grp)}begin(){this.n=0}push(J){if(this.n>=this.max)return;let Z=this.n++;J.mat.toArray(this.im.array,Z*16),this.car.array.set([J.num,J.liv,J.brake,J.s%1e5],Z*4),this.col.array.set([J.color.r,J.color.g,J.color.b],Z*3);for(let ce=0;ce<4;ce++){let be=h1[ce],me=ce%2?-1:1;T.set(0,(ce<2?J.steer:0)+(me<0?Math.PI:0),0,"YXZ"),T.x=0,M.setFromEuler(T),v.set(be[0],be[1]+J.susp[ce],be[2]),_.compose(v,M,y),S.multiplyMatrices(J.mat,_),this.ci&&S.toArray(this.ci.array,(Z*4+ce)*16),_.makeRotationX(me*J.spin),S.multiply(_),S.toArray(this.wi.array,(Z*4+ce)*16)}}end(){for(let J in this.parts)this.parts[J].count=this.n;for(let J of this.wh)J.count=this.n*4;this.im.needsUpdate=this.car.needsUpdate=this.wi.needsUpdate=this.col.needsUpdate=!0,this.ci&&(this.ci.needsUpdate=!0)}layers(J,Z){this.grp.traverse(ce=>Z?ce.layers.enable(J):ce.layers.disable(J))}}let U=e.lvl>0?0:1,I=new b(U,1,0,U,!1),k=new b(1,n+1,.1,1,!1),V=new b(2,n+1,.1,2,!0),O=new b(2,n+1,0,2,!0);O.grp.traverse(X=>{X.isMesh&&(X.layers.set(1),X.layers.enable(3),X.castShadow=["paint","carbon","black"].some(J=>O.parts[J]===X)||X===O.wh[0])}),V.grp.traverse(X=>{X.isMesh&&(X.castShadow=!1)});let q=pn(128,256,(X,J,Z)=>{let ce=X.createImageData(J,Z);for(let be=0;be<Z;be++)for(let me=0;me<J;me++){let ke=Math.max(Math.abs(me/J-.5)-.24,0)/.26,fe=Math.max(Math.abs(be/Z-.5)-.34,0)/.16,_e=Math.pow(Ge(1-Math.hypot(ke,fe),0,1),1.6);ce.data[(be*J+me)*4+3]=_e*255}X.putImageData(ce,0,0)},{srgb:!1}),ie=new Jt(3.3,6);ie.rotateX(-Math.PI/2);let oe=new Wn(ie,Tn(new Vt({map:q,color:0,opacity:.88,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3})),n+1);return oe.frustumCulled=!1,oe.renderOrder=1,oe.layers.enable(2),i.add(oe),{uCock:o,player:I,near:k,far:V,cast:O,blob:oe,uHead:h,uTail:u,uBrk:d,RIV:c1,L:s}}function rf(i){return Object.assign({mat:new Ke,num:0,liv:0,brake:0,s:0,color:new Be,steer:0,spin:0,susp:[0,0,0,0]},i)}var At=(i,e,t)=>new H(i,e,t);async function im(i){let e=new Lt,t="varying vec3 vO; varying vec3 vON;",n="vO=position; vON=normal;",s={uDisp:{value:At(0,0,0)},uCab:{value:new Be(0,0,0)},uCab2:{value:new Be(0,0,0)}},r="{ vec3 nw=normalize((vec4(normal,0.)*viewMatrix).xyz); vec3 dd=uDisp-wPos; float d2=dot(dd,dd); outgoingLight+=diffuseColor.rgb*(uCab*max(dot(nw,dd)/sqrt(d2)*.8+.2,0.)*.045/(.03+d2)+uCab2*(.45+.55*nw.y)); }",o=(W,j="",N={})=>Ln(new Xt(W),{mask:0,vc:!0,pv:t,v0:n,map:j,...N,u:{...s,...N.u||{}},end:r,pf:t+"uniform vec3 uDisp,uCab,uCab2;"+(N.pf||"")}),a=W=>`vec3 an=abs(vON); vec3 q3=vO*${W}.; vec2 cq=an.y>.62?q3.xz:(an.x>.62?q3.zy:q3.xy); vec2 ci=floor(cq); float ck=step(1.5,mod(ci.x+ci.y,4.)); vec2 cf=fract(cq); float wv=ck>.5?cos((cf.x-.5)*3.1):cos((cf.y-.5)*3.1); float cfd=clamp(1.25-max(fwidth(cq).x,fwidth(cq).y)*1.6,0.,1.); vec3 rv=reflect(normalize(wPos-cameraPosition),normalize((vec4(normalize(vNormal),0.)*viewMatrix).xyz)); float sh=ck>.5?rv.x:rv.z; float thr=mix(.5,wv*(.55+.45*sh*(ck>.5?1.:-1.)),cfd); float ov=ck>.5?fract((ci.y+cf.y+ci.x)*.5):fract((ci.x+cf.x+ci.y)*.5); thr*=mix(1.,.72+.42*sin(ov*3.1416),cfd); diffuseColor.rgb*=.30+1.45*thr;`,l=o({color:4474443,roughness:.27,metalness:.3,envMapIntensity:1.5,side:2},a(230),{rough:"roughnessFactor=mix(.50,.20,thr);"}),c=o({color:3421498,roughness:.5,metalness:.15,envMapIntensity:.85,side:2},a(180),{rough:"roughnessFactor=mix(.66,.36,thr);"}),h=o({color:1447448,roughness:.7,envMapIntensity:1.3},"float gr=texture2D(uNoise,vO.xy*9.+vO.z*7.).b; diffuseColor.rgb*=.7+.6*gr;"),u=o({color:1316119,roughness:.38,envMapIntensity:1.3,side:2}),f=o({color:9146260,roughness:.32,metalness:1}),d=o({color:328966,roughness:.9,envMapIntensity:.3,side:2}),g=o({color:1776414,roughness:.92,envMapIntensity:1.1,side:2},"float gr=texture2D(uNoise,vO.xz*5.).b*.6+texture2D(uNoise,vO.xz*23.).a*.4; diffuseColor.rgb*=.6+.7*gr;"),x=(W,j,N=e)=>{let Y=new st(W,j);return Y.frustumCulled=!1,Y.receiveShadow=!0,N.add(Y),Y},p=(W,j,N,Y,B,$,Q=0,P=0,z=0,F=0)=>{let A;if(F){let D=new qn,G=W/2-F,re=j/2-F;D.absarc(G,re,F,0,Math.PI/2),D.absarc(-G,re,F,Math.PI/2,Math.PI),D.absarc(-G,-re,F,Math.PI,1.5*Math.PI),D.absarc(G,-re,F,1.5*Math.PI,2*Math.PI),A=new Qn(D,{depth:N,bevelEnabled:!0,bevelSize:F*.25,bevelThickness:F*.25,bevelSegments:2,curveSegments:5}),A.translate(0,0,-N/2)}else A=new xn(W,j,N);return A.applyMatrix4(new Ke().compose(At(Y,B,$),new rn().setFromEuler(new _n(Q,P,z)),At(1,1,1))),A},m=(W,j,N,Y,B,$=Math.PI/2,Q=W,P=24)=>{let z=new yn(Q,W,j,P);return z.rotateX($),z.translate(N,Y,B),z},_=W=>Bn(W.map(j=>{j.index||j.setIndex([...Array(j.attributes.position.count).keys()]);for(let N in j.attributes)["position","normal","uv"].includes(N)||j.deleteAttribute(N);return j})),S=.36,M=pn(2048,128,W=>{W.fillStyle="#000",W.fillRect(0,0,2048,128),W.strokeStyle=W.fillStyle="#fff",W.lineWidth=9,W.lineCap="round",W.lineJoin="round";let j=(...B)=>{W.beginPath();for(let $=0;$<B.length;$+=2)$?W.lineTo(B[$],B[$+1]):W.moveTo(B[0],B[1]);W.stroke()},N=(B,$,Q,P=0,z=7)=>{W.beginPath(),W.arc(B,$,Q,P,z),W.stroke()};[()=>N(64,64,30),()=>{j(64,28,64,100),j(28,64,100,64)},()=>j(28,64,100,64),()=>j(74,20,42,68,84,62,54,108),()=>{for(let B=0;B<3;B++)j(56,40+B*24,104,40+B*24);W.beginPath(),W.arc(50,64,30,1.57,4.71),W.fill()},()=>j(36,88,64,36,92,88,36,88),()=>{N(64,64,30,-2.4,2),j(64,64,64,28)},()=>{for(let B=0;B<3;B++)W.beginPath(),W.ellipse(64+Math.cos(B*2.09)*22,64+Math.sin(B*2.09)*22,22,12,B*2.09,0,7),W.fill()},()=>{j(64,24,38,74),j(64,24,90,74),N(64,78,27,0,3.14)},()=>{j(36,104,36,26,96,26,82,46,96,66,36,66)},()=>{N(64,64,17);for(let B=0;B<8;B++)j(64+Math.cos(B*.785)*29,64+Math.sin(B*.785)*29,64+Math.cos(B*.785)*42,64+Math.sin(B*.785)*42)},()=>{j(26,42,102,42,102,94,26,94,26,42),j(44,30,44,42),j(84,30,84,42)},()=>j(34,76,64,44,94,76),()=>j(34,48,64,80,94,48),()=>{N(64,100,62,-2.4,-.75),j(64,100,92,48)},()=>{j(64,24,64,74),N(64,88,15)}].forEach((B,$)=>{W.save(),W.translate($*128,0),B(),W.restore()})},{srgb:!1}),T=o({color:16777215,roughness:.36,vertexColors:!0},"",{u:{tI:{value:M}},pf:"uniform sampler2D tI; varying vec4 vB;",rough:"if(vB.z>=0.&&max(abs(vB.x),abs(vB.y))<1.){ vec2 du=vec2((vB.z+vB.x*.42+.5)/16.,vB.y*.42+.5); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.66),texture2D(tI,du).r); }",emi:"totalEmissiveRadiance+=vColor.rgb*max(vB.w,0.);"});{let W=T.onBeforeCompile;T.onBeforeCompile=j=>{W(j),j.vertexShader=j.vertexShader.replace("varying vec3 vO;","attribute vec4 aB; varying vec4 vB; varying vec3 vO;").replace("vO=position;","vO=position; vB=aB;")}}let y=(W,j,N=0,Y=-1,B=null)=>{let $=W.attributes.position,Q=$.count,P=new Float32Array(Q*3),z=new Float32Array(Q*4),F=new Be(j),A=W.attributes.normal;for(let D=0;D<Q;D++){P.set([F.r,F.g,F.b],D*3);let G=Y>=0&&A.getZ(D)<-.35;z.set([B?-($.getX(D)-B[0])/B[2]:0,B?($.getY(D)-B[1])/B[2]:0,G?Y:-1,N],D*4)}return W.setAttribute("color",new xt(P,3)),W.setAttribute("aB",new xt(z,4)),W},v=W=>(W.userData.keep=!0,W),b=(W,j,N,Y=.0055,B=Math.PI/2)=>[m(Y,.005,W,j,N,B,Y*.86,10)];{let W=Q=>Math.pow(Math.max(0,Math.cos(Ge((Q-S)/.27,-1,1)*Math.PI/2)),.55),j=[],N=[];for(let Q=0;Q<=72;Q++){let P=.94-1.88*Q/72,z=W(P),F=Math.abs(P)/.94,A=.765+.075*z-.035*F*F,D=.66-.045*z+.1*F*F,G=1.58-.42*F*F;j.push([[P,.795-.02*F,G],[P,.805+.012*z,G-.25],[P,.8+.032*z-.015*F,D+.32],[P,A+.012,D+.1],[P,A+.004,D+.02],[P,A-.008,D],[P,A-.022,D+.006]]);let re=z>.02?1:0;N.push([[P,A-.018,D+.006],[P,A-.03,D+.06*re+.012],[P,.655,D+.09*re+.015],[P,.6,D+.03],[P,.36,D+.12]])}x(On(j,(Q,P)=>[Q,P],!1),c),x(On(N,(Q,P)=>[Q,P],!1),l);let B=[];for(let Q=0;Q<=72;Q++){let P=.94-1.88*Q/72,z=W(P),F=Math.abs(P)/.94;B.push(At(P,.765+.075*z-.035*F*F-.01,.66-.045*z+.1*F*F-.001))}x(new Si(new Di(B),120,.0052,8),h);let $=[];for(let Q=0;Q<14;Q++){let P=.88-Q*.135;if(Math.abs(P-S)<.24)continue;let z=Math.abs(P)/.94;$.push(m(.0055,.006,P,.7,.688+.1*z*z-.005,Math.PI/2,.0045,12))}x(_($),f)}let U=i.lvl>1?.75:.625,I=document.createElement("canvas");I.width=1024*U,I.height=400*U;let k=new qs(I);k.colorSpace=wi,k.generateMipmaps=!1,k.minFilter=Dt,k.anisotropy=1;let V=new Lt;V.position.set(S,.779,.6),V.rotation.set(-.2,Math.PI,0,"YXZ"),e.add(V),x(p(.372,.152,.016,0,0,-.012,0,0,0,.012),u,V);let O=new Vt({map:k,color:new Be(1.25,1.25,1.25)}),q=v(new st(new Jt(.358,.14),O));q.position.z=.0025,q.frustumCulled=!1,V.add(q),O.onBeforeCompile=W=>{W.fragmentShader=W.fragmentShader.replace("#include <map_fragment>","vec2 qx=dFdx(vMapUv)*.25,qy=dFdy(vMapUv)*.25; vec3 sc4=texture2D(map,vMapUv+qx+qy*.5).rgb+texture2D(map,vMapUv-qx-qy*.5).rgb+texture2D(map,vMapUv+qy-qx*.5).rgb+texture2D(map,vMapUv-qy+qx*.5).rgb; diffuseColor.rgb*=pow(sc4*.25,vec3(2.2));").replace("#include <opaque_fragment>",`#include <opaque_fragment>
gl_FragColor.a=0.;`)},O.customProgramCacheKey=()=>"ekran";{let W=(Q,P,z,F=0)=>{let A=new qn,D=Q/2-z,G=P/2-z;return A.absarc(D,G+F,z,0,Math.PI/2),A.absarc(-D,G+F,z,Math.PI/2,Math.PI),A.absarc(-D,-G+F,z,Math.PI,1.5*Math.PI),A.absarc(D,-G+F,z,1.5*Math.PI,2*Math.PI),A.closePath(),A},j=W(.468,.206,.078,.006);j.holes.push(W(.384,.166,.02));let N=new Qn(j,{depth:.03,bevelEnabled:!0,bevelSize:.005,bevelThickness:.007,bevelSegments:4,curveSegments:18});N.translate(0,0,-.022),x(N,l,V);let Y=W(.478,.214,.082,.008);Y.holes.push(W(.46,.196,.074,.008));let B=new Qn(Y,{depth:.052,bevelEnabled:!0,bevelSize:.002,bevelThickness:.003,bevelSegments:2,curveSegments:18});B.translate(0,0,-.04),x(B,h,V);let $=[];for(let Q of[-.212,.212])for(let P of[-.045,.055])$.push(...b(Q,P,.018,.0048));x(_($),f,V);for(let Q of[1,-1])x(y(m(.0042,.004,Q*.214,.005,.017),Q>0?1622090:13666832,2.2),T,V)}let ie=[];for(let W=0;W<10;W++){let j=new Vt({color:328965});nm(j);let N=new st(new xn(.017,.0055,.004),j);N.position.set((W-4.5)*.024,.0745,.0035),N.frustumCulled=!1,v(N),V.add(N),ie.push(j)}let oe=new Lt,X=new Lt;X.position.set(S,.64,.43),X.rotation.x=.36,X.add(oe),e.add(X);{let W=new qn,j=[[0,.032],[.05,.036],[.082,.066],[.108,.084],[.132,.078],[.142,.052],[.136,.015],[.128,-.03],[.122,-.066],[.096,-.092],[.055,-.1],[0,-.102]],N=[...j,...j.slice(1,-1).reverse().map(A=>[-A[0],A[1]])];W.moveTo(...N[0]),W.splineThru(N.slice(1).concat([N[0]]).map(A=>new we(...A)));for(let A of[1,-1]){let D=new bs;D.moveTo(A*.104,-.012),D.bezierCurveTo(A*.09,-.012,A*.084,-.03,A*.086,-.046),D.bezierCurveTo(A*.088,-.066,A*.104,-.07,A*.109,-.056),D.bezierCurveTo(A*.114,-.04,A*.116,-.012,A*.104,-.012),W.holes.push(D)}let Y=new Qn(W,{depth:.014,bevelEnabled:!0,bevelSize:.0035,bevelThickness:.0035,bevelSegments:3,curveSegments:40});Y.translate(0,0,-.007),x(Y,l,oe);for(let A of[1,-1]){let D=new Di([At(A*.088,.08,0),At(A*.122,.092,-.002),At(A*.146,.07,-.004),At(A*.149,.03,-.004),At(A*.143,-.012,-.003),At(A*.137,-.055,-.002),At(A*.116,-.094,0),At(A*.085,-.1,0)]),G=new Si(D,64,.0165,14),re=G.attributes.position;for(let ze=0;ze<=64;ze++){let L=ze/64,ge=.72+.4*$t(0,.22,L)*(1-$t(.8,1,L))+.05*Math.cos(L*38)*$t(.3,.4,L)*(1-$t(.65,.75,L)),Se=D.getPointAt(L);for(let ve=0;ve<=14;ve++){let de=ze*15+ve;re.setXYZ(de,Se.x+(re.getX(de)-Se.x)*ge,Se.y+(re.getY(de)-Se.y)*ge,Se.z+(re.getZ(de)-Se.z)*ge*1.12)}}G.computeVertexNormals(),x(G,h,oe);let Ae=new qn;Ae.moveTo(A*.052,.03),Ae.bezierCurveTo(A*.07,.05,A*.088,.076,A*.112,.074),Ae.bezierCurveTo(A*.13,.066,A*.128,.01,A*.121,-.004),Ae.bezierCurveTo(A*.108,-.012,A*.088,-.01,A*.078,-.028),Ae.bezierCurveTo(A*.07,-.05,A*.05,-.05,A*.048,-.03),Ae.closePath();let Ue=new Qn(Ae,{depth:.006,bevelEnabled:!0,bevelSize:.002,bevelThickness:.002,bevelSegments:2,curveSegments:14});Ue.translate(0,0,-.018),x(Ue,u,oe),x(p(.052,.075,.004,A*.1,.022,.03,0,A*.25,A*.12,.008),l,oe)}let B=[[.062,.022,11538952,1],[.084,.046,12618248,2],[.108,.058,1382170,3],[.106,.034,10817288,4],[.086,.018,805536,5],[.108,.01,682536,6],[.062,-.004,12618248,7]],$=[],Q=[];for(let A of[1,-1])for(let[D,G,re,Ae]of B){let Ue=A*D;$.push((()=>{let ge=new ws(.0088,.0016,8,24);return ge.translate(Ue,G,-.0205),ge})()),Q.push(m(.0085,.004,Ue,G,-.0195));let ze=A<0?[805536,682536,10817288,1382170,12618248,9079950,11538952][Ae-1]:re,L=new Ss(.0069,18,8,0,6.283,0,1.25);L.rotateX(-Math.PI/2),L.scale(1,1,.55),L.translate(Ue,G,-.0205),x(y(L,ze,.14,Ae-1,[Ue,G,.0068]),T,oe)}x(_($),f,oe),x(_(Q),d,oe);let P=pn(256,256,A=>{A.fillStyle="#0b0b0c",A.beginPath(),A.arc(128,128,128,0,7),A.fill(),A.strokeStyle="#d8d8d4";for(let D=0;D<24;D++){let G=D/24*6.283;A.lineWidth=D%2?3:7,A.beginPath(),A.moveTo(128+Math.cos(G)*(D%2?104:96),128+Math.sin(G)*(D%2?104:96)),A.lineTo(128+Math.cos(G)*120,128+Math.sin(G)*120),A.stroke()}A.strokeStyle="#b01208",A.lineWidth=9,A.beginPath(),A.arc(128,128,122,-.5,.6),A.stroke()}),z=o({map:P,roughness:.5},"",{keepMap:!0});for(let[A,D,G,re]of[[.043,-.066,.0195,1711135],[-.043,-.066,.0195,1711135],[0,-.082,.0125,8129799]]){let Ae=new Ni(G,40);Ae.rotateY(Math.PI),Ae.translate(A,D,-.0112),x(Ae,z,oe),x(y(_([m(G*.6,.013,A,D,-.017,-Math.PI/2,G*.52,20),p(G*.16,G*1.05,.004,A,D,-.0245)]),re),T,oe);let Ue=p(G*.1,G*.45,.002,A,D+G*.28,-.0268);x(y(Ue,14211284),T,oe)}let F=[];for(let A=0;A<6;A++){let D=A/6*6.283+.52;F.push(m(.0032,.004,Math.cos(D)*.026,-.022+Math.sin(D)*.026,-.0125,Math.PI/2,.0028,6))}x(_(F),f,oe),x(m(.036,.004,0,-.022,-.0108,Math.PI/2,.036,40),c,oe),x(m(.013,.006,0,-.022,-.0125,Math.PI/2,.012,30),f,oe);for(let A of[1,-1])x(m(.0062,.008,A*.113,.0735,-.019,-Math.PI/2,.005,16),f,oe);x(m(.032,.05,0,-.022,.034),f,oe),x(m(.026,.4,0,-.022,.24),u,oe)}{let W=await new io().loadAsync("assets/handR.glb"),j;W.scene.updateMatrixWorld(!0),W.scene.traverse(ve=>{ve.isSkinnedMesh&&(j=ve)});let N=j.geometry.clone(),Y=j.skeleton.bones,B=Y.map(ve=>ve.name),$=Y.map(ve=>ve.getWorldPosition(At(0,0,0))),Q=Y.map(()=>new Ke),P=(ve,de,Ee)=>new Ke().makeTranslation(ve.x,ve.y,ve.z).multiply(new Ke().makeRotationAxis(de.clone().normalize(),Ee)).multiply(new Ke().makeTranslation(-ve.x,-ve.y,-ve.z)),z={"index-finger":[0,.72,1.05,.55],"middle-finger":[0,.95,1.15,.65],"ring-finger":[0,1.02,1.15,.7],"pinky-finger":[0,1.05,1.1,.65]};for(let ve in z){let de=new Ke;["metacarpal","phalanx-proximal","phalanx-intermediate","phalanx-distal","tip"].forEach((Ee,Le)=>{let Fe=B.indexOf(ve+"-"+Ee);Fe<0||(z[ve][Le]&&(de=de.clone().multiply(P($[Fe],At(0,0,-1),z[ve][Le]))),Q[Fe]=de)})}{let ve=new Ke;["metacarpal","phalanx-proximal","phalanx-distal","tip"].forEach((de,Ee)=>{let Le=B.indexOf("thumb-"+de);if(Le<0)return;let Fe=[.1,.3,.45][Ee];Fe&&(ve=ve.clone().multiply(P($[Le],Ee?At(0,.7,-.6):At(1,0,0),Fe))),Q[Le]=ve})}let F=N.attributes.position,A=N.attributes.normal,D=N.attributes.skinIndex,G=N.attributes.skinWeight,re=At(0,0,0),Ae=At(0,0,0),Ue=At(0,0,0),ze=new Float32Array(F.count*3);for(let ve=0;ve<F.count;ve++){re.fromBufferAttribute(F,ve),Ae.fromBufferAttribute(A,ve).normalize(),ze.set([re.x,re.y,re.z],ve*3),re.addScaledVector(Ae,.0021),Ue.set(0,0,0);let de=At(0,0,0);for(let Ee=0;Ee<4;Ee++){let Le=G.getComponent(ve,Ee);if(!Le)continue;let Fe=Q[D.getComponent(ve,Ee)];Ue.addScaledVector(re.clone().applyMatrix4(Fe),Le),de.addScaledVector(Ae.clone().transformDirection(Fe),Le)}F.setXYZ(ve,Ue.x,Ue.y,Ue.z),de.normalize(),A.setXYZ(ve,de.x,de.y,de.z)}let L=new Mt;L.setAttribute("position",F.clone()),L.setAttribute("normal",A.clone()),L.setAttribute("aRest",new xt(ze,3)),L.setIndex(N.index.clone());let ge=o({color:4014152,roughness:.82,envMapIntensity:1.5},`vec3 r=vRest; float kn=texture2D(uNoise,r.yz*26.).b; vec2 mesh=fract(r.yz*520.+vec2(0.,.5*step(.5,fract(r.y*260.)))); float ms=smoothstep(.22,.45,length(mesh-.5)); float mfd=clamp(1.3-length(fwidth(r.yz))*520.,0.,1.); float bk=smoothstep(.030,.040,r.x); diffuseColor.rgb*=.62+.45*kn+.35*(ms-.5)*bk*mfd;
       float zz=r.z+(r.y+.045)*.10; float pad=0.,sh=1.,seam=0.; float w=.0009;
       // palce: listwy z zelu na kostkach, jasny szew wzdluz kazdego palca
       for(int k=0;k<4;k++){ float c=.050-float(k)*.0215; float dz=zz-c; vec2 e=vec2((r.y+.047)/.0125,dz/.0078); float d=length(e); pad=max(pad,1.-smoothstep(.86,1.,d)); sh*=mix(1.,.45,smoothstep(.22,.0,abs(d-1.05))); sh+=.35*smoothstep(.9,.2,d)*step(e.x,.1); float on=step(r.y,-.062)*bk; seam=max(seam,(1.-smoothstep(w*.5,w*1.3,abs(abs(dz)-.0062)))*on); sh*=mix(1.,.55,(1.-smoothstep(.0012,.0045,abs(dz-.0107)))*step(r.y,-.030)*bk); }
       // panel na grzbiecie z zeberkami w ksztalt strzalek
       vec2 q=vec2(r.y-.004,r.z-.014); float hp=max(abs(q.x)-.026,abs(q.y)-.026+.22*(q.x+.026)); float pan=(1.-smoothstep(-.0006,.0006,hp))*bk; float rib=smoothstep(.25,.5,abs(fract((q.x+abs(q.y)*.55)*145.)-.5)*1.2); 
       diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.030,.031,.035)*(.55+1.0*rib),pan); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.085,.087,.095)*(.8+.4*kn),pad*bk); diffuseColor.rgb*=clamp(sh,.3,1.5);
       seam=max(seam,(1.-smoothstep(w*.6,w*1.5,abs(hp-.0032)))*bk); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.34,.022,.016),(1.-smoothstep(.0010,.0016,abs(hp-.0008)))*bk);
       float stc=step(.32,fract((r.y+r.z*.6)*330.)); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.46,.46,.44),clamp(seam,0.,1.)*mix(.6,stc*.9,mfd));
       float pal=smoothstep(.026,.018,r.x); vec2 gd=fract(r.yz*210.)-.5; float dot1=1.-smoothstep(.26,.34,length(gd)); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.050,.046,.045)*(.6+.8*kn)+vec3(.045)*dot1*mfd,pal*.8);
       // mankiet: rzep i lamowka
       float cu=smoothstep(.0500,.0508,r.y)*(1.-smoothstep(.0675,.0683,r.y)); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.115,.118,.125)*(.75+.5*kn),cu); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.36,.026,.018),smoothstep(.0013,.0006,abs(r.y-.0490))+smoothstep(.0013,.0006,abs(r.y-.0693)));`,{pf:"varying vec3 vRest;",rough:"roughnessFactor=mix(roughnessFactor,.45,max(pad,pan)*bk);"});{let ve=ge.onBeforeCompile;ge.onBeforeCompile=de=>{ve(de),de.vertexShader=de.vertexShader.replace("varying vec3 vO;","attribute vec3 aRest; varying vec3 vRest; varying vec3 vO;").replace("vO=position;","vO=position; vRest=aRest;")}}let Se=o({color:2764343,roughness:.9,envMapIntensity:1.3},"float an2=atan(vO.x,vO.z); float f=texture2D(uNoise,vec2(an2*.35,vO.y*2.6)).g; float f2=texture2D(uNoise,vec2(an2*.12+vO.y*1.3,vO.y*4.)).r; diffuseColor.rgb*=.40+.9*f*f2*2.; float st=smoothstep(.004,.003,abs(abs(an2-.4)-.34)*.045); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.40,.03,.022)*(.5+f),st*.9); float cf=smoothstep(.006,.0,vO.y); ");for(let ve of[-1,1]){let de=new Lt,Ee=L;if(ve>0){Ee=L.clone();let Oe=Ee.attributes.position,ae=Ee.attributes.normal;for(let ee=0;ee<Oe.count;ee++)Oe.setX(ee,-Oe.getX(ee)),ae.setX(ee,-ae.getX(ee));let le=Ee.index.array.slice();for(let ee=0;ee<le.length;ee+=3){let Te=le[ee];le[ee]=le[ee+1],le[ee+1]=Te}Ee.setIndex(new xt(le,1))}let Le=new Ke().makeBasis(At((ve<0,-1),0,0),At(0,0,-1),At(0,-1,0)),Fe=v(new st(Ee,ge));Fe.frustumCulled=!1,Fe.receiveShadow=!0,Fe.matrixAutoUpdate=!1;let R=At(ve<0?-.004:.004,-.04,.014);Fe.matrix.copy(Le).multiply(new Ke().makeTranslation(-R.x,-R.y,-R.z)),de.add(Fe),de.position.set(ve*.148,.02,-.002),de.rotation.set(-.3,ve*.42,ve*-.1,"YXZ"),de.scale.setScalar(1.06),oe.add(de);let w=At(ve*.038,.002,-.092),te=[];for(let Oe=0;Oe<=14;Oe++){let ae=Oe/14;te.push(new we((.0325+.021*$t(0,.55,ae)+.0016*Math.sin(ae*46)+.0012*Math.sin(ae*23+ve))*(Oe===0?.86:1),ae*.34))}let Pe=new ts(te,28),ye=v(new st(Pe,Se));ye.frustumCulled=!1,ye.receiveShadow=!0,ye.position.copy(w),ye.quaternion.setFromUnitVectors(At(0,1,0),At(ve*.3,-.42,-.86).normalize()),ye.scale.set(1,1,.86),de.add(ye)}}let J=(W,j,N=24)=>new Si(new Di(W.map(Y=>At(...Y)),!1,"catmullrom",.4),N,j,12),Z=o({color:1776671,roughness:.42,envMapIntensity:.9},"float gr=texture2D(uNoise,vO.zy*14.).b; diffuseColor.rgb*=.75+.5*gr;");for(let W of[1,-1]){x(J([[W*.7,1.13,-.1],[W*.74,1.1,.18],[W*.855,.94,.72],[W*.93,.8,1.18],[W*.95,.55,1.3]],.024),Z),x(J([[W*.76,1.12,.02],[W*.815,1.07,.28],[W*.92,.93,.78],[W*.985,.79,1.25]],.04),c),x(J([[W*.93,.8,1.18],[W*.93,.63,.5],[W*.92,.6,-.2]],.022),Z);let j=[];for(let N=0;N<=16;N++){let Y=1.35-N*.12;j.push([[W*.985,.8,Y],[W*.95,.808,Y],[W*.925,.785,Y],[W*.935,.62,Y],[W*.93,.3,Y]])}x(On(W>0?j:j.map(N=>N),(N,Y)=>[N,Y],!1),l)}x(J([[-.78,1.085,.1],[-.4,1.135,.1],[0,1.15,.1],[.4,1.135,.1],[.78,1.085,.1]],.03),c);{let W=[],j=[];for(let Y of[1,-1]){let B=new qn;B.moveTo(0,0),B.lineTo(.17,0),B.lineTo(.03,.105),B.closePath();let $=new Qn(B,{depth:.004,bevelEnabled:!0,bevelSize:.003,bevelThickness:.002,bevelSegments:2});$.rotateY((Y>0,-Math.PI/2)),$.translate(Y>0?.926:-.922,.655,.4),x($,u);for(let[P,z]of[[.415,.665],[.555,.665],[.436,.742]])W.push(m(.0052,.006,0,0,0,Math.PI/2,.0044,10).rotateY(Math.PI/2).translate(Y*.922,z,P));for(let P=0;P<7;P++)W.push(m(.0046,.006,0,0,0,Math.PI/2,.004,10).rotateY(Math.PI/2).translate(Y*.931,.772,1.02-P*.15));x(p(.006,.012,1.15,Y*.931,.735,.55,0,0,0,.004),u);let Q=[];for(let P=0;P<4;P++)Q.push(new ws(.0415,.0022,6,22).rotateX(1.571-.9).rotateY(Y*.25).translate(Y*(.8+P*.032),1.082-P*.04,.22+P*.137));x(_(Q),h);for(let P=0;P<8;P++){let z=P/7;j.push(m(.0034,.004,0,0,0,Math.PI/2,.003,8).rotateY(Y*-.9).translate(Y*Ut(.775,.905,z),Ut(1.075,.925,z),Ut(.27,.755,z)))}}x(_(W),f),x(_(j),f);let N=new Si(new Di([At(.92,.7,.98),At(.895,.655,.9),At(.89,.64,.8),At(.9,.665,.7),At(.921,.705,.64)]),30,.0075,8);N.translate(0,-.69,0),N.scale(1,1.9,1),N.translate(0,.69,0),x(y(N,5902090,.02),T)}{let W=new xn(2.1,.02,2.2);W.translate(0,.32,.3);let j=new xn(2.1,.5,.02);j.translate(0,.5,.92),x(_([W,j]),d)}{let W=new Lt;W.position.set(-.06,.575,.575),W.rotation.set(.62,0,0),e.add(W),x(p(.186,.216,.03,0,0,.002,0,0,0,.014),l,W),x(p(.16,.188,.01,0,0,-.016,0,0,0,.01),u,W);let j=[11,7,8,10,12,13,14,15,1,2,9,3,5,0,6,4,12,13,10,7];for(let Y=0;Y<4;Y++)for(let B=0;B<5;B++){let $=[[0,1,11539466,1.5],[3,0,690736,1.2],[1,3,807088,.9],[2,1,12614152,.8]].find(z=>z[0]===Y&&z[1]===B),Q=(1.5-Y)*.0365,P=(2-B)*.035;x(y(p(.029,.028,.008,Q,P,-.024,0,0,0,.0045),$?$[2]:1842722,$?$[3]:0,j[Y*5+B],[Q,P,.0125]),T,W)}let N=[];for(let Y of[-.083,.083])for(let B of[-.098,.098])N.push(...b(Y,B,-.016,.0042));x(_(N),f,W)}{let W=new Lt;W.position.set(.045,.735,.64),W.rotation.set(-.12,0,0),e.add(W);let j=new qn;j.moveTo(.085,.05),j.bezierCurveTo(.055,.066,-.05,.06,-.092,.03),j.bezierCurveTo(-.112,.012,-.112,-.03,-.092,-.044),j.lineTo(.06,-.06),j.bezierCurveTo(.085,-.058,.092,-.02,.085,.05);let N=new Qn(j,{depth:.022,bevelEnabled:!0,bevelSize:.004,bevelThickness:.005,bevelSegments:3,curveSegments:14});N.translate(0,0,-.005),x(N,l,W);let Y=[],B=[];[[.058,.026,0],[.018,.032,1],[-.024,.026,2],[-.064,.01,3],[.058,-.016,4],[.016,-.014,5],[-.028,-.02,6]].forEach(([Q,P,z])=>{let F=new ws(.0128,.0026,8,26);F.translate(Q,P,-.0115),Y.push(F),B.push(m(.0118,.006,Q,P,-.0105,Math.PI/2,.0118,20));let A=[2369066,11538952,2369066,13619146,12618248,2369066,805536][z],D=m(.0086,.01,Q,P,-.0165,-Math.PI/2,.0078,20);x(y(D,A,z===1?.5:.06,[0,3,7,-1,10,14,8][z],[Q,P,.0085]),T,W)}),x(_(Y),f,W),x(_(B),d,W);let $=[];for(let[Q,P]of[[.076,.04],[-.092,-.03],[.066,-.05],[-.09,.018]])$.push(...b(Q,P,-.0105,.004));x(_($),f,W)}{let W=ge=>.688+.1*Math.pow(Math.abs(ge)/.94,2),j=[],N=[],Y=[],B=[],$=new qn,Q=.25,P=.062;$.absarc(Q-.02,P-.02,.02,0,1.571),$.absarc(-Q+.02,P-.02,.02,1.571,3.142),$.absarc(-Q+.02,-P+.02,.02,3.142,4.712),$.absarc(Q-.02,-P+.02,.02,4.712,6.283),$.closePath();let z=new bs,F=Q-.014,A=P-.014;z.absarc(F-.012,A-.012,.012,0,1.571),z.absarc(-F+.012,A-.012,.012,1.571,3.142),z.absarc(-F+.012,-A+.012,.012,3.142,4.712),z.absarc(F-.012,-A+.012,.012,4.712,6.283),z.closePath(),$.holes.push(z);let D=new Qn($,{depth:.012,bevelEnabled:!0,bevelSize:.003,bevelThickness:.004,bevelSegments:2,curveSegments:8}),G=new Lt;G.position.set(-.46,.672,.688),G.rotation.set(-.05,.115,0),e.add(G),x(D,u,G),x(p(.47,.096,.004,0,0,.012),d,G);for(let ge=0;ge<9;ge++){let Se=.205-ge*.0515;for(let ve of[.0555,-.0555])j.push(...b(Se,ve,-.006,.0036))}for(let ge=0;ge<5;ge++){let Se=.19-ge*.05;if(B.push(p(.036,.066,.006,Se,.004,.006,0,0,0,.004)),j.push(m(.0085,.005,Se,-.004,.001,Math.PI/2,.0085,6)),j.push(m(.003,.026,Se,ge%2?.006:-.012,-.01,Math.PI/2+(ge%2?.5:-.5),.0046,10)),ge===1||ge===3){let ve=ge===3;Y.push(y(p(.026,.032,.014,Se,ve?.034:.01,ve?-.01:-.014,ve?.9:.25,0,0,.004),ge===1?11538952:13076998,.1))}Y.push(y(m(.0026,.003,Se,-.024,.0015,Math.PI/2,.0026,10),[1622090,13638156,1622090,13666832,1622090][ge],ge===2?0:2.4))}B.push(p(.13,.074,.01,-.14,0,.006,0,0,0,.005));for(let ge=0;ge<6;ge++)for(let Se=0;Se<3;Se++)Y.push(y(p(.0135,.015,.007,-.088-ge*.0205,.021-Se*.021,-.002),[10099216,1724314,12159506,2783797,9408916,11688464][(ge*5+Se*7)%6],.05));x(_(B),u,G),x(_(j),f,G);for(let ge of Y)x(ge,T,G);for(let[ge,Se,ve,de]of[[-.8,.69,.726,.17],[.78,.69,.722,-.17]]){let Ee=new Lt;Ee.position.set(ge,Se,ve),Ee.rotation.set(-.1,de,0),e.add(Ee);let Le=new ws(.036,.0052,10,36);x(Le,f,Ee),x(m(.036,.004,0,0,.012,Math.PI/2,.036,30),d,Ee);let Fe=[];for(let R=-2;R<=2;R++){let w=Math.sqrt(.0011560000000000001-(R*.0125)**2);Fe.push(p(w*2,.0022,.014,0,R*.0125,.002,.45))}Fe.push(p(.0024,.066,.012,0,0,.004)),x(_(Fe),u,Ee),x(y(m(.0055,.01,0,0,-.006,-Math.PI/2,.0048,14),1842722),T,Ee)}{let ge=new Lt;ge.position.set(-.188,.722,.676),e.add(ge),x(m(.016,.006,0,0,0,Math.PI/2,.016,24),f,ge),x(m(.0045,.03,0,0,-.016),f,ge),x(y(p(.052,.014,.012,0,0,-.034,0,0,0,.005),11538952,.16),T,ge)}let re=(ge,Se)=>{let ve=new Di(ge.map(Le=>At(...Le))),de=new Si(ve,90,Se,9),Ee=de.attributes.position;for(let Le=0;Le<=90;Le++){let Fe=Le/90,R=ve.getPointAt(Fe),w=1+.1*Math.sin(Le*2.6);for(let te=0;te<=9;te++){let Pe=Le*10+te;Ee.setXYZ(Pe,R.x+(Ee.getX(Pe)-R.x)*w,R.y+(Ee.getY(Pe)-R.y)*w,R.z+(Ee.getZ(Pe)-R.z)*w)}}return de.computeVertexNormals(),de};x(re([[-.2,.585,.7],[-.32,.56,.705],[-.5,.575,.72],[-.68,.56,.745],[-.88,.59,.79]],.0085),h),x(re([[-.19,.565,.705],[-.34,.535,.71],[-.55,.545,.735],[-.74,.52,.77],[-.9,.545,.8]],.0062),h);let Ae=[];for(let ge of[-.26,-.42,-.6,-.78])Ae.push(p(.01,.044,.022,ge,.556,W(ge)+.018,0,0,0,.003));x(_(Ae),f);let Ue=[];for(let ge=0;ge<150;ge++){let Se=.925-ge*.01235,ve=Math.pow(Math.max(0,Math.cos(Ge((Se-S)/.27,-1,1)*Math.PI/2)),.55),de=Math.abs(Se)/.94,Ee=.765+.075*ve-.035*de*de,Le=.66-.045*ve+.1*de*de;Ue.push(p(.0066,.0016,.0018,Se,Ee+.0125,Le+.06))}x(y(_(Ue),9181714,.05),T);let ze=[],L=[];for(let[ge,Se]of[[-.4,26],[.62,16]]){for(let ve=0;ve<Se;ve++)ze.push(p(.0045,.007,.04,ge+(ve-Se/2)*.0125,.8155,1.205,-.04,.32));L.push(p(Se*.0125+.018,.004,.056,ge,.8125,1.205,-.04,0,0))}x(_(ze),u),x(_(L),d)}{let W=[p(.215,.2,.62,-.06,.4,.34,-.1,0,0,.03)];x(_(W),c),x(m(.011,.2,-.175,.545,.4,.28,.009,14),f),x(y(new Ss(.019,18,12).translate(-.175,.643,.428),1316119),T),x(p(.03,.085,.03,-.175,.6,.416,.28,0,0,.008),h)}let ce=new Vt({color:16777215});nm(ce);let be=[];for(let W of[1,-1]){let j=new Lt;j.position.set(W>0?1.1:-.86,W>0?.915:.9,W>0?1.02:1.32),j.rotation.y=Math.PI+(W>0?.4:-.58),j.scale.setScalar(1.45),e.add(j);let N=new qn,Y=.105,B=.056;N.moveTo(-Y,-B*.7),N.bezierCurveTo(-Y,-B,-Y*.8,-B,-Y*.6,-B),N.lineTo(Y*.6,-B*.85),N.bezierCurveTo(Y,-B*.8,Y,B*.2,Y*.9,B*.6),N.bezierCurveTo(Y*.7,B*1.05,-Y*.6,B*1.05,-Y*.85,B*.8),N.bezierCurveTo(-Y,B*.6,-Y,0,-Y,-B*.7);let $=new Qn(N,{depth:.02,bevelEnabled:!0,bevelSize:.01,bevelThickness:.045,bevelSegments:6,curveSegments:14});$.translate(0,0,-.07),x($,l,j);let Q=new Xo(N,20),P=Q.attributes.position,z=Q.attributes.uv;for(let A=0;A<P.count;A++){let D=(P.getX(A)/Y+1)/2,G=(P.getY(A)/B+1)/2;z.setXY(A,W>0?.52+(1-D)*.46:.02+(1-D)*.46,.12+G*.72)}Q.scale(.96,.94,1),Q.translate(0,0,5e-4);let F=v(new st(Q,ce));F.frustumCulled=!1,j.add(F),be.push(F),x(J([[0,-.05,-.04],[W*-.02,-.1,-.02],[W*-.06,-.16,0]],.014),u,j)}x(J([[.1,.812,1.52],[-.1,.835,1.36],[-.34,.842,1.3],[-.5,.838,1.33]],.0065),u),x(J([[.02,.822,1.42],[-.2,.842,1.325],[-.52,.84,1.315]],.0035),d);let me=I.getContext("2d",{willReadFrequently:!0});me.scale(U,U);let ke=0,fe='"Bahnschrift","DIN Alternate","Roboto Condensed","Arial Narrow",Arial,sans-serif',_e=(W,j,N,Y,B="#fff",$="left",Q=600)=>{me.font=Q+" "+Y+"px "+fe,me.fillStyle=B,me.textAlign=$,me.fillText(W,j,N)};function He(W,j){if(j-ke<80)return;ke=j,me.fillStyle="#030507",me.fillRect(0,0,1024,400),me.textBaseline="alphabetic";let N=me.createLinearGradient(0,60,0,400);N.addColorStop(0,"#0b1a30"),N.addColorStop(1,"#05080c");let Y=40,B=Math.round(Ge((W.rpm-2e3)/6600,0,1)*Y);for(let P=0;P<Y;P++)me.fillStyle=P<B?P>35?"#ff2b1c":P>28?"#ffb300":"#25d95a":"#1b2126",me.fillRect(14+P*25,10,20,26);_e(W.gear,96,206,190,W.rpm>8200?"#ff4330":"#fff","center",700),_e("BIEG",96,252,40,"#9fb0bd","center"),_e(String(Math.round(W.rpm/10)*10),96,306,44,"#fff","center"),me.fillStyle=N,me.fillRect(196,50,238,266),_e("OSTATNIE",315,88,38,"#9fb0bd","center"),_e(W.last,315,132,46,"#fff","center"),_e("NAJLEPSZE",315,178,38,"#9fb0bd","center"),_e(W.best,315,222,46,"#cda0ff","center"),_e("OKR. "+W.lap,315,292,54,"#fff","center",700),me.strokeStyle="#4a5b68",me.lineWidth=3,me.strokeRect(448,50,320,266),_e("POZ. "+W.pos,464,92,40,"#fff","left",700),_e(W.delta,756,92,34,"#ffb13d","right"),_e(String(W.kmh),608,240,164,"#fff","center",700),_e("km/h",608,296,40,"#9fb0bd","center");let $=(P,z,F,A,D)=>{_e(F,P,350,34,"#9fb0bd"),me.fillStyle="#171d22",me.fillRect(P,360,z,30),me.fillStyle=D,me.fillRect(P,360,z*A,30)};if($(16,220,"HAMULEC",W.brk,"#ff3b2b"),$(254,220,"GAZ",W.thr,"#2bd45c"),$(492,276,"NITRO",W.nitro,"#2fa8ff"),_e("OLEJ "+W.oil+"\xB0",900,346,36,"#dfe6ea","center"),_e("OPONY "+W.tr+"\xB0",900,386,36,W.tc==="W\u0141."?"#dfe6ea":"#ffb13d","center"),W.map){me.save(),me.translate(898,184);let P=W.map.scale*1.75;me.strokeStyle="#d5dde3",me.lineWidth=7,me.beginPath(),W.map.pts.forEach((z,F)=>{let A=-(z[0]-W.map.cx)*P,D=-(z[1]-W.map.cz)*P;F?me.lineTo(A,D):me.moveTo(A,D)}),me.closePath(),me.stroke();for(let z of W.map.cars)me.fillStyle=z[2]?"#ff3b2b":"#9fb0bd",me.beginPath(),me.arc(-(z[0]-W.map.cx)*P,-(z[1]-W.map.cz)*P,z[2]?11:7,0,7),me.fill();me.restore()}k.needsUpdate=!0;let Q=Math.round(Ge((W.rpm-5600)/2700,0,1)*10);ie.forEach((P,z)=>{let F=z<Q&&!(Q>=10&&j%140<60);P.color.set(F?z<4?1638208:z<7?16761856:16716808:658188),F&&P.color.multiplyScalar(3.2)})}{e.updateMatrixWorld(!0);let W=new Map,j=new Map([[e,new Ke],[oe,oe.matrixWorld.clone().invert()]]),N=[];e.traverse(Y=>{if(!Y.isMesh||Y.userData.keep)return;let B=Y;for(;B!==oe&&B!==e;)B=B.parent;let $=Y.geometry;$.index||$.setIndex([...Array($.attributes.position.count).keys()]);let Q=Y.material===T;for(let z in $.attributes)["position","normal",...Q?["color","aB"]:Y.material.map?["uv"]:[]].includes(z)||$.deleteAttribute(z);$.applyMatrix4(new Ke().multiplyMatrices(j.get(B),Y.matrixWorld));let P=W.get(B);P||W.set(B,P=new Map),(P.get(Y.material)||P.set(Y.material,[]).get(Y.material)).push($),N.push(Y)});for(let Y of N)Y.parent.remove(Y);for(let[Y,B]of W)for(let[$,Q]of B){let P=new st(Bn(Q),$);P.frustumCulled=!1,P.receiveShadow=!0,Y.add(P);for(let z of Q)z.dispose()}e.traverse(Y=>{Y.isMesh&&(Y.renderOrder=-10)})}return{root:e,wheel:oe,draw:He,mirrorMat:ce,cab:s,dispPos:V.position.clone()}}function nm(i){return i.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace("#include <opaque_fragment>",`#include <opaque_fragment>
gl_FragColor.a=0.;`)},i.customProgramCacheKey=()=>"mb0",i}var g1="varying vec2 vU; varying float vFl; uniform sampler2D dz; uniform float flS,asp; uniform vec2 sun; void main(){ vU=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); float fv=0.; if(flS>.001){ for(int i=0;i<8;i++){ float a=float(i)*2.4,r=.002+.0022*float(i); vec2 q=sun+vec2(cos(a)/asp,sin(a))*r; fv+=(q.x<0.||q.x>1.||q.y<0.||q.y>1.)?.5:step(.99999,textureLod(dz,q,0.).r); } fv/=8.; } vFl=fv; }",x1="varying vec2 vU; void main(){ vU=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }",Oc=class{constructor(e){this.r=e,this.cam=new os(-1,1,1,-1,0,1);let t=new Mt;t.setAttribute("position",new xt(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),this.quad=new st(t),this.quad.frustumCulled=!1,this.sc=new es,this.sc.add(this.quad);let n=(s,r,o={},a=x1)=>new kt({vertexShader:a,fragmentShader:`#define TL(s,u) textureLod(s,u,0.)
`+s,uniforms:r,defines:o,depthTest:!1,depthWrite:!1});this.M=n,this.mb=null,this.u={t:{value:null},d:{value:null},iVP:{value:new Ke},pVP:{value:new Ke},str:{value:1},px:{value:new we},edge:{value:0},ctr:{value:new we(.5,.5)}},this.pre=n("uniform sampler2D t; uniform vec2 px; uniform float th; varying vec2 vU; vec3 s(vec2 o){vec3 c=min(TL(t,vU+o*px).rgb,vec3(24.)); float l=max(c.r,max(c.g,c.b)); return c*smoothstep(th*.6,th*1.8,l)/(1.+l*.08);} void main(){ gl_FragColor=vec4((s(vec2(-1.))+s(vec2(1.,-1.))+s(vec2(-1.,1.))+s(vec2(1.)))*.25,1.); }",{t:{value:null},px:{value:new we},th:{value:1}}),this.dn=n("uniform sampler2D t; uniform vec2 px; varying vec2 vU; void main(){ vec3 c=TL(t,vU).rgb*4.; c+=TL(t,vU+px).rgb+TL(t,vU-px).rgb+TL(t,vU+vec2(px.x,-px.y)).rgb+TL(t,vU-vec2(px.x,-px.y)).rgb; gl_FragColor=vec4(c/8.,1.); }",{t:{value:null},px:{value:new we}}),this.up=n("uniform sampler2D t,b; uniform vec2 px; uniform float w; varying vec2 vU; void main(){ vec3 c=vec3(0.); c+=TL(t,vU+vec2(-px.x*2.,0.)).rgb+TL(t,vU+vec2(px.x*2.,0.)).rgb+TL(t,vU+vec2(0.,px.y*2.)).rgb+TL(t,vU-vec2(0.,px.y*2.)).rgb; c+=2.*(TL(t,vU+px).rgb+TL(t,vU-px).rgb+TL(t,vU+vec2(px.x,-px.y)).rgb+TL(t,vU-vec2(px.x,-px.y)).rgb); gl_FragColor=vec4(TL(b,vU).rgb+c/12.*w,1.); }",{t:{value:null},b:{value:null},px:{value:new we},w:{value:1}}),this.ray=n("uniform sampler2D t,d; uniform vec2 sun; uniform float asp; varying vec2 vU; float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);} void main(){ vec2 dl=(sun-vU)/22.; vec2 ip=mod(floor(gl_FragCoord.xy),4.); float bn=mod(ip.x*5.+ip.y*7.+floor(ip.x*.5)*2.,16.)/16.; vec2 p=vU+dl*bn; vec3 a=vec3(0.); float w=1.; for(int i=0;i<20;i++){ vec2 q=clamp(p,0.,1.); float z=TL(d,q).r; vec3 c=min(TL(t,q).rgb,vec3(3.)); vec2 e=(q-sun)*vec2(asp,1.); a+=c*step(.99999,z)*smoothstep(.75,.0,length(e))*w; w*=.955; p+=dl; } gl_FragColor=vec4(a/20.,1.); }",{t:{value:null},d:{value:null},sun:{value:new we},asp:{value:1}}),this.rb=n("uniform sampler2D t; uniform vec2 px; varying vec2 vU; void main(){ vec3 c=vec3(0.); for(int i=-2;i<=1;i++)for(int j=-2;j<=1;j++) c+=TL(t,vU+(vec2(float(i),float(j))+.5)*px).rgb; gl_FragColor=vec4(c/16.,1.); }",{t:{value:null},px:{value:new we}}),this.fin=n(`uniform sampler2D t,bl,ry,uNoise,dz; uniform float exp0,blS,ryS,uTime,sat,con,vig,asp,flS,drp,hit,fade,spd,dcut; uniform vec2 sun; uniform vec3 lift,gain,sunC; varying vec2 vU; varying float vFl;
      vec3 aces(vec3 x){ return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.); }
      float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}
      vec2 dropl(vec2 uv,out float m){ m=0.; vec2 o=vec2(0.); for(int k=0;k<2;k++){ float sc=k==0?11.:23.; vec2 q=uv*vec2(asp,1.)*sc; q+= (uv-.5)*0.; vec2 i=floor(q); float r=h(i+float(k)*7.); float t=uTime*(.25+r*.3)+r*13.; float ft=fract(t); vec2 f=fract(q)-.5-(vec2(h(i+floor(t)),h(i+3.+floor(t)))-.5)*.6; float R=(.10+.20*r)*smoothstep(1.,.75,ft)*smoothstep(0.,.04,ft); float d=length(f*vec2(1.,.85)); float a=smoothstep(R,R*.6,d)*step(.55,r); o+=f*a*.10; m=max(m,a);} return o; }
      void main(){ vec2 uv=vU; float dm=0.; if(drp>.01&&TL(dz,uv).r>dcut){ vec2 o=dropl(uv,dm); uv-=o*drp; }
        vec2 c0=(uv-.5); float r2=dot(c0,c0); vec2 ca=c0*r2*.0035*(1.+spd*1.6); if(dcut>0.&&TL(dz,uv).r<dcut)ca=vec2(0.); vec4 b0=TL(t,uv); vec3 c=vec3(TL(t,uv+ca).r,b0.g,TL(t,uv-ca).b);
        c+=TL(bl,uv).rgb*blS; c+=TL(ry,uv).rgb*ryS*vec3(1.,.80,.55);
        float fv=vFl; if(flS*fv>.001){ vec2 a=vec2(asp,1.); vec2 p=(uv-.5)*a,s=(sun-.5)*a; vec3 f=vec3(0.); float ds=length(p-s); f+=sunC*.22*exp(-ds*3.2); f+=sunC*.35*exp(-abs(p.y-s.y)*110.)*exp(-abs(p.x-s.x)*3.2)*.45;
          float an=atan(p.y-s.y,p.x-s.x); f+=sunC*.11*exp(-ds*8.)*pow(abs(sin(an*5.+.3)),40.)*3.; f+=sunC*.05*exp(-ds*6.)*pow(abs(sin(an*13.+1.)),30.)*2.; vec2 g1=p+s*.45,g2=p+s*.9,g3=p-s*.35,g4=p+s*1.5; f+=vec3(.9,.35,.15)*.05*smoothstep(.10,.085,length(g1))*(.4+length(g1)*6.); f+=vec3(.2,.55,.35)*.035*smoothstep(.17,.15,length(g2)); f+=vec3(.35,.4,.9)*.045*smoothstep(.045,.03,length(g3)); f+=vec3(.9,.6,.3)*.03*smoothstep(.26,.22,length(g4))*smoothstep(.12,.24,length(g4)); c+=f*flS*fv; }
        c*=exp0; c*=1.-vig*smoothstep(.10,.62,r2*1.35); c=aces(c);
        c=pow(c,vec3(1./2.2)); float l=dot(c,vec3(.3,.59,.11)); c=mix(vec3(l),c,sat); c=(c-.5)*con+.5; c=c*gain+lift*(1.-c)*(1.-l); c+=(h(gl_FragCoord.xy+fract(uTime)*91.)-.5)*.016; c=mix(c,vec3(.6,.05,.02),hit*r2*1.2); c*=fade; gl_FragColor=vec4(clamp(c,0.,1.),dot(clamp(c,0.,1.),vec3(.3,.59,.11))); }`,{t:{value:null},bl:{value:null},ry:{value:null},dz:{value:null},uNoise:rt.uNoise,exp0:{value:1},blS:{value:.05},ryS:{value:0},uTime:rt.uTime,sat:{value:1},con:{value:1.05},vig:{value:.35},asp:{value:1},flS:{value:0},drp:{value:0},dcut:{value:0},hit:{value:0},fade:{value:1},spd:{value:0},sun:{value:new we},lift:{value:new H},gain:{value:new H(1,1,1)},sunC:{value:new H(1,.7,.4)}},{},g1),this.out=n(`uniform sampler2D t; uniform vec2 px; uniform float shp; varying vec2 vU; void main(){ vec4 m=TL(t,vU); 
      #ifdef FXAA
      float nw=TL(t,vU+vec2(-1.,1.)*px).a,ne=TL(t,vU+px).a,sw=TL(t,vU-px).a,se=TL(t,vU+vec2(1.,-1.)*px).a; float mn=min(m.a,min(min(nw,ne),min(sw,se))),mx=max(m.a,max(max(nw,ne),max(sw,se)));
      if(mx-mn>max(.05,mx*.12)){ vec2 d=vec2(-((nw+ne)-(sw+se)),((nw+sw)-(ne+se))); d=vec2(d.x,d.y); float rd=max((nw+ne+sw+se)*.03125,.0078); float k=1./(min(abs(d.x),abs(d.y))+rd); d=clamp(d*k,-6.,6.)*px; vec3 A=.5*(TL(t,vU-d*.1667).rgb+TL(t,vU+d*.1667).rgb); vec3 B=A*.5+.25*(TL(t,vU-d*.5).rgb+TL(t,vU+d*.5).rgb); float lb=dot(B,vec3(.3,.59,.11)); m.rgb=(lb<mn||lb>mx)?A:B; }
      #endif
      vec3 n=TL(t,vU+vec2(0.,px.y)).rgb,s=TL(t,vU-vec2(0.,px.y)).rgb,e=TL(t,vU+vec2(px.x,0.)).rgb,w=TL(t,vU-vec2(px.x,0.)).rgb; vec3 lo=min(m.rgb,min(min(n,s),min(e,w))),hi=max(m.rgb,max(max(n,s),max(e,w))); vec3 am=sqrt(clamp(min(lo,1.-hi)/max(hi,.001),0.,1.)); vec3 W=-am*shp; gl_FragColor=vec4(clamp((m.rgb+(n+s+e+w)*W)/(1.+4.*W),0.,1.),1.); }`,{t:{value:null},px:{value:new we},shp:{value:.12}},{FXAA:1}),this.rt={},this.pVP=new Ke,this.first=!0}setup(e,t,n){this.dispose();let s=Sn,r={type:s,depthBuffer:!1,minFilter:Dt,magFilter:Dt},o=(u,f,d=r)=>new un(Math.max(2,Math.round(u)),Math.max(2,Math.round(f)),d),a=o(e,t,{type:s,samples:n.msaa,minFilter:Dt,magFilter:Dt});a.depthTexture=new bi(a.width,a.height,ei),a.depthTexture.format=li,this.rt.main=a,this.rt.mb=o(e,t),this.rt.ldr=o(e,t,{depthBuffer:!1,minFilter:Dt,magFilter:Dt}),this.b=[],this.c=[];let l=e/2,c=t/2,h=n.lvl===0?4:5;for(let u=0;u<h;u++)this.b.push(o(l,c)),u<h-1&&this.c.push(o(l,c)),l/=2,c/=2;n.rays&&(this.rt.ray=o(e/4,t/4),this.rt.ray2=o(e/4,t/4)),this.w=a.width,this.h=a.height,this.Q=n,this.mb?.dispose(),this.mb=this.M(`uniform sampler2D t,d; uniform mat4 iVP,pVP; uniform float str,edge; uniform vec2 px,ctr; varying vec2 vU; float h(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
      void main(){ vec4 c=TL(t,vU); float z=TL(d,vU).r; vec4 p=iVP*vec4(vec3(vU,z)*2.-1.,1.); p/=p.w; vec4 q=pVP*p; vec2 o=q.xy/q.w*.5+.5; vec2 v=(vU-o)*str; float r=length((vU-ctr)*vec2(1.,.8)); v+=(vU-ctr)*edge*smoothstep(.30,.85,r); 
        float l=length(v); float mx=.075; if(l>mx)v*=mx/l; v*=c.a; if(l*c.a<px.x*.7){gl_FragColor=vec4(min(c.rgb,vec3(30.)),c.a);return;} float j=h(gl_FragCoord.xy)-.5; vec3 a=min(c.rgb,vec3(30.)); float w=1.; for(int i=0;i<N;i++){ float f=(float(i)+.5+j)/float(N)-.5; vec4 s=TL(t,clamp(vU+v*f,0.,1.)); float k=mix(.02,1.,smoothstep(.0,.6,s.a)); a+=min(s.rgb,vec3(12.))*k; w+=k; } gl_FragColor=vec4(a/w,c.a); }`,this.u,{N:n.mb}),this.first=!0}dispose(){for(let e in this.rt)this.rt[e]?.dispose();for(let e of[...this.b||[],...this.c||[]])e.dispose();this.rt={}}pass(e,t){this.quad.material=e,this.r.setRenderTarget(t),this.r.render(this.sc,this.cam)}render(e,t){let n=this.r,s=this.rt,r=this.w,o=this.h,a=new Ke().multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse);(this.first||t.cut)&&(this.pVP.copy(a),this.first=!1);let l=this.u;l.t.value=s.main.texture,l.d.value=s.main.depthTexture,l.iVP.value.copy(a).invert(),l.pVP.value.copy(this.pVP),l.str.value=t.shutter,l.edge.value=t.edge,l.px.value.set(1/r,1/o),l.ctr.value.set(.5,t.cy??.5),this.pass(this.mb,s.mb),this.pVP.copy(a);let c=this.pre.uniforms;c.t.value=s.mb.texture,c.px.value.set(1/r,1/o),c.th.value=t.th,this.pass(this.pre,this.b[0]);for(let f=1;f<this.b.length;f++){let d=this.b[f-1];this.dn.uniforms.t.value=d.texture,this.dn.uniforms.px.value.set(1/d.width,1/d.height),this.pass(this.dn,this.b[f])}let h=this.b[this.b.length-1];for(let f=this.b.length-2;f>=0;f--){let d=this.up.uniforms;d.t.value=h.texture,d.b.value=this.b[f].texture,d.px.value.set(.5/h.width,.5/h.height),d.w.value=1.1,this.pass(this.up,this.c[f]),h=this.c[f]}let u=this.fin.uniforms;if(u.ryS.value=0,s.ray&&t.sun&&t.rays>0){let f=this.ray.uniforms;f.t.value=s.main.texture,f.d.value=s.main.depthTexture,f.sun.value.copy(t.sun),f.asp.value=r/o,this.pass(this.ray,s.ray),this.rb.uniforms.t.value=s.ray.texture,this.rb.uniforms.px.value.set(1/s.ray.width,1/s.ray.height),this.pass(this.rb,s.ray2),u.ry.value=s.ray2.texture,u.ryS.value=t.rays}else u.ry.value=this.b[0].texture;u.t.value=s.mb.texture,u.dz.value=s.main.depthTexture,u.bl.value=h.texture,u.asp.value=r/o,u.flS.value=t.flare,t.sun&&u.sun.value.copy(t.sun);for(let f of["exp0","blS","sat","con","vig","drp","hit","fade","spd","dcut"])t[f]!==void 0&&(u[f].value=t[f]);t.lift&&u.lift.value.set(...t.lift),t.gain&&u.gain.value.set(...t.gain),this.pass(this.fin,s.ldr),this.out.uniforms.t.value=s.ldr.texture,this.out.uniforms.px.value.set(1/r,1/o),this.out.uniforms.shp.value=t.shp??.14,this.pass(this.out,null)}};var Bc=class{constructor(e,t,n,s){this.max=t.parts,this.n=0,this.i=0;let r=this.max;this.p=new Float32Array(r*4),this.c=new Float32Array(r*4),this.e=new Float32Array(r*4),this.v=new Float32Array(r*3),this.l=new Float32Array(r*2),this.g=new Float32Array(r*4);let o=pn(256,256,(c,h)=>{let u=c.createImageData(h,h),f=cs(3),d=[];for(let g=0;g<46;g++){let x=f()*6.28,p=Math.sqrt(f())*.6;d.push([Math.cos(x)*p,Math.sin(x)*p,.1+f()*.24,f()*.6+.4])}for(let g=0;g<h;g++)for(let x=0;x<h;x++){let p=x/h*2-1,m=g/h*2-1,_=0,S=0;for(let b of d){let U=Math.hypot(p-b[0],m-b[1])/b[2];if(U<1.6){let I=Math.exp(-U*U*2.2)*b[3];_+=I,S+=I*(b[1]*-.8+.5)}}let M=Math.hypot(p,m),T=(1-Math.exp(-_*1.25))*Ge((1-M)*3,0,1),y=(g*h+x)*4,v=Ge(.62+.38*(_>0?S/_:0),0,1)*255;u.data[y]=u.data[y+1]=u.data[y+2]=v,u.data[y+3]=T*255}c.putImageData(u,0,0)},{srgb:!1}),a=new Oi,l=new Jt(1,1);a.index=l.index,a.setAttribute("position",l.attributes.position),this.aP=new Ft(this.p,4),this.aC=new Ft(this.c,4),this.aE=new Ft(this.e,4);for(let[c,h]of[["aP",this.aP],["aC",this.aC],["aE",this.aE]])h.setUsage(ti),a.setAttribute(c,h);if(a.instanceCount=r,this.mat=Tn(new kt({uniforms:{...rt,t:{value:o}},depthWrite:!1,vertexShader:`attribute vec4 aP,aC,aE; varying vec2 vU; varying vec4 vC; varying vec3 vW; varying float vK; void main(){ vK=aE.w; vC=aC; if(aC.a<=.001){ gl_Position=vec4(2.,2.,2.,1.); return; } vU=position.xy+.5; vec4 p=viewMatrix*vec4(aP.xyz,1.); float a=aE.x; vec2 o=mat2(cos(a),-sin(a),sin(a),cos(a))*position.xy*aP.w; 
        if(aE.w>1.5){ vec3 vv=mat3(viewMatrix)*vec3(aE.y,0.,aE.z); vec2 d=normalize(vv.xy+1e-4); o=position.x*aP.w*vec2(-d.y,d.x)*.5+position.y*aP.w*d*(1.+length(vv.xy)*.12); }
        p.xy+=o; vW=aP.xyz+vec3(0.,position.y*aP.w,0.); vC.a*=smoothstep(1.6,6.5,-p.z); gl_Position=projectionMatrix*p; }`,fragmentShader:`uniform sampler2D t; uniform vec3 uSunCol,uAmb; varying vec2 vU; varying vec4 vC; varying vec3 vW; varying float vK; ${Rs}
        void main(){ if(vK>.5){ float d=length(vU-.5)*2.; if(vK<1.5&&d*(1.+.35*sin(atan(vU.y-.5,vU.x-.5)*3.+vC.a*9.+vW.x))>.85) discard; vec3 c=vC.rgb; if(vK<1.5) c*=(uAmb*.8+uSunCol*.05)*(.6+.6*vU.y); gl_FragColor=vec4(applyFog(c,vW,cameraPosition),vC.a*(vK>1.5?smoothstep(1.,.2,d):1.)); return; }
          vec4 s=texture2D(t,vU); vec3 V=normalize(vW-cameraPosition); float cs=cloudShadow(vW); float f=pow(max(dot(V,uSunDir),0.),4.); vec3 L=uAmb*1.0+uSunCol*cs*(.16+.65*f); gl_FragColor=vec4(applyFog(vC.rgb*L*(.55+.6*s.r),vW,cameraPosition),s.a*vC.a); }`})),this.m=new st(a,this.mat),this.m.frustumCulled=!1,this.m.renderOrder=12,e.add(this.m),t.rainN&&n.rain>0){let c=Math.round(t.rainN*n.rain),h=cs(1),u=new Oi;u.index=l.index,u.setAttribute("position",l.attributes.position);let f=new Float32Array(c*4);for(let x=0;x<c*4;x++)f[x]=h();u.setAttribute("aR",new Ft(f,4)),u.instanceCount=c,this.uV={value:new H};let d=Tn(new kt({uniforms:{...rt,uV:this.uV},depthWrite:!1,side:2,vertexShader:"attribute vec4 aR; uniform vec3 uV; uniform float uTime; varying float vA; varying vec2 vU; void main(){ vec3 B=vec3(26.,14.,26.); vec3 p=aR.xyz*B; p.y-=uTime*(17.+aR.w*6.); p.x+=uTime*2.2; vec3 c=cameraPosition; p=mod(p-c+B*.5,B)-B*.5+c; vec3 vel=vec3(2.2,-(17.+aR.w*6.),0.)-uV*.55; vec3 dir=normalize(vel); float len=length(vel)*.017; vec3 e=normalize(cross(dir,p-c)); float d=length(p-c); vec3 w=p+dir*position.y*len+e*position.x*(.0035+d*.0006); vA=smoothstep(.9,3.,d)*smoothstep(13.,7.,d); vU=position.xy; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }",fragmentShader:"uniform vec3 uAmb,uSunCol; uniform float uNight; varying float vA; varying vec2 vU; void main(){ gl_FragColor=vec4(uAmb*1.5+vec3(.05)+vec3(.30,.24,.18)*uNight,vA*.30*(1.-abs(vU.x*2.))*(1.-abs(vU.y*2.))); }"})),g=new st(u,d);g.frustumCulled=!1,g.renderOrder=14,e.add(g),this.rain=g}this.sk={n:t.lvl>1?900:420,i:0};{let c=this.sk.n,h=new Mt;this.sk.p=new Float32Array(c*12),this.sk.a=new Float32Array(c*4),h.setAttribute("position",new xt(this.sk.p,3).setUsage(ti)),h.setAttribute("aA",new xt(this.sk.a,1).setUsage(ti));let u=[];for(let d=0;d<c;d++){let g=d*4;u.push(g,g+1,g+2,g+2,g+1,g+3)}h.setIndex(u),this.sk.g=h;let f=new st(h,Tn(new kt({depthWrite:!1,side:2,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,uniforms:{c:{value:new Be(.008,.008,.009)}},vertexShader:"attribute float aA; varying float vA; void main(){vA=aA;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:"uniform vec3 c; varying float vA; void main(){gl_FragColor=vec4(c,vA);}"})));f.frustumCulled=!1,f.renderOrder=1,e.add(f),this.sk.last={}}if(this.trails=null,n.trails){let u=new Mt,f=new Float32Array(336*6),d=new Float32Array(336*2);u.setAttribute("position",new xt(f,3).setUsage(ti)),u.setAttribute("aA",new xt(d,1).setUsage(ti));let g=[];for(let p=0;p<24;p++)for(let m=0;m<13;m++){let _=(p*14+m)*2;g.push(_,_+1,_+2,_+2,_+1,_+3)}u.setIndex(g);let x=new st(u,Tn(new kt({depthWrite:!1,side:2,vertexShader:"attribute float aA; varying float vA; void main(){vA=aA*smoothstep(5.,20.,length(cameraPosition-position));gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:"varying float vA; void main(){gl_FragColor=vec4(vec3(1.,.05,.03)*vA*vA*2.6,1.);}"}),!0));x.frustumCulled=!1,x.renderOrder=9,x.layers.enable(1),e.add(x),this.trails={p:f,a:d,g:u,S:14,h:Array.from({length:12},()=>[])}}if(this.beams=null,n.beams){let h=new yn(.1,2.5,17,14,1,!0);h.translate(0,-8.5,0),h.rotateX(-Math.PI/2),this.bm=new Wn(h,Tn(new kt({uniforms:{...rt,uB:{value:n.beams}},depthWrite:!1,side:2,vertexShader:"varying float vZ; varying vec3 vN; varying vec3 vP; void main(){ vZ=position.z/17.; mat4 m=modelMatrix*instanceMatrix; vec4 w=m*vec4(position,1.); vN=normalize(mat3(m)*normal); vP=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:"uniform float uB,uTime; uniform sampler2D uNoise; varying float vZ; varying vec3 vN; varying vec3 vP; void main(){ vec3 V=normalize(cameraPosition-vP); float e=abs(dot(V,normalize(vN))); float n=texture2D(uNoise,vP.xz*.05+vec2(uTime*.06,vP.y*.1)).g; float d=length(cameraPosition-vP); gl_FragColor=vec4(vec3(1.,.95,.85)*uB*pow(max(e,1e-3),1.6)*pow(clamp(1.-vZ,0.,1.),1.7)*(.35+n)*smoothstep(1.5,7.,d),1.); }"}),!0),24),this.bm.frustumCulled=!1,this.bm.renderOrder=11,e.add(this.bm),this.beams=!0;let u=new Jt(1,1);u.rotateX(-Math.PI/2);let f=pn(128,256,(d,g,x)=>{let p=d.createImageData(g,x);for(let m=0;m<x;m++)for(let _=0;_<g;_++){let S=1-m/x,M=(_/g-.5)*2,T=.18+.75*S,y=Math.exp(-Math.pow((Math.abs(M)-T*.35)/(T*.42),2))*Math.pow(1-S,.9)*Ge(S*9,0,1);y*=Ge((1-Math.abs(M))*5,0,1);let v=(m*g+_)*4;p.data[v]=p.data[v+1]=p.data[v+2]=y*255,p.data[v+3]=255}d.putImageData(p,0,0)},{srgb:!1});this.pool=new Wn(u,Tn(new Vt({map:f,color:new Be(.3,.28,.24),depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}),!0),12),this.pool.frustumCulled=!1,this.pool.renderOrder=2,e.add(this.pool)}{let h=new Oi;h.index=l.index,h.setAttribute("position",l.attributes.position),this.gp=new Ft(new Float32Array(192),4),this.gc=new Ft(new Float32Array(144),3),this.gp.setUsage(ti),this.gc.setUsage(ti),h.setAttribute("aP",this.gp),h.setAttribute("aC",this.gc);let u=new st(h,Tn(new kt({uniforms:{t:{value:s}},depthWrite:!1,vertexShader:"attribute vec4 aP; attribute vec3 aC; varying vec2 vU; varying vec3 vC; void main(){vU=position.xy+.5;vC=aC;vec4 p=viewMatrix*vec4(aP.xyz,1.);p.xy+=position.xy*aP.w;p.z+=.25;gl_Position=projectionMatrix*p;}",fragmentShader:"uniform sampler2D t; varying vec2 vU; varying vec3 vC; void main(){gl_FragColor=vec4(vC*texture2D(t,vU).r,1.);}"}),!0));u.frustumCulled=!1,u.renderOrder=13,u.layers.enable(1),u.layers.enable(2),e.add(u)}this.mt=new Ke,this.m2=new Ke,this.v1=new H,this.v2=new H}spawn(e,t,n,s,r,o,a,l,c,h,u,f,d,g=0,x=0,p=1.5){let m=this.i;this.i=(m+1)%this.max,this.p.set([e,t,n,a],m*4),this.c.set([h,u,f,d],m*4),this.e.set([Math.random()*6.28,s,o,g],m*4),this.v.set([s,r,o],m*3),this.l.set([c,c],m*2),this.g.set([l,d,x,p],m*4)}step(e,t){let{p:n,c:s,e:r,v:o,l:a,g:l}=this;for(let c=0;c<this.max;c++){if(a[c*2]<=0){s[c*4+3]!==0&&(s[c*4+3]=0);continue}a[c*2]-=e;let h=Math.max(0,a[c*2]/a[c*2+1]),u=c*3,f=c*4,d=Math.exp(-l[f+3]*e);o[u]*=d,o[u+2]*=d,o[u+1]=o[u+1]*d-l[f+2]*e,n[f]+=o[u]*e,n[f+1]+=o[u+1]*e,n[f+2]+=o[u+2]*e,r[f+3]>0&&n[f+1]<t+.03&&(n[f+1]=t+.03,o[u+1]*=-.38,o[u]*=.6,o[u+2]*=.6),n[f+3]+=l[f]*e,s[f+3]=a[c*2]<=0?0:l[f+1]*(r[f+3]>0?Math.min(1,h*4):h*Math.min(1,(1-h)*9+.25)),r[f]+=e*.35*(c%2?1:-1)}this.aP.needsUpdate=this.aC.needsUpdate=this.aE.needsUpdate=!0}skid(e,t,n,s,r,o,a,l){let c=this.sk,h=c.last[e],u=[t-r*a,n+.015,s-o*a,t+r*a,n+.015,s+o*a];if(h&&l>0){let f=Math.hypot(h[0]-u[0],h[2]-u[2]);if(f<.55)return;if(f<4){let d=c.i*12;c.p.set(h.slice(0,6),d),c.p.set(u,d+6),c.a.set([h[6],h[6],l,l],c.i*4),c.i=(c.i+1)%c.n,c.g.attributes.position.needsUpdate=c.g.attributes.aA.needsUpdate=!0}}c.last[e]=l>0?[...u,l]:null}cars(e,t,n,s){let r=this.v1,o=this.gp.array,a=this.gc.array,l=0,c=this.trails;e.forEach((h,u)=>{let f=[[.62,.66,2.22,1],[-.62,.66,2.22,1],[.56,.9,-1.97,0],[-.56,.9,-1.97,0]];for(let d of f){r.set(d[0],d[1],d[2]).applyMatrix4(h.mat);let g=r.clone().sub(n),x=g.length();g.multiplyScalar(1/x);let p=h.mat.elements,m=(p[8]*g.x+p[9]*g.y+p[10]*g.z)*(d[3]?-1:1),_=Ge(m*1.4,0,1);s&&h.isP&&(_=0);let S=Ge(x*.1+.35,0,1.6),M=t.lights*_*_;if(o.set([r.x,r.y,r.z,d[3]?(1.3+.75*S)*(t.lights>.6?1:.7):.62+.34*S],l*4),d[3])a.set([1.8*M,1.65*M,1.35*M],l*3);else{let T=(.3*t.lights+h.brake*.62)*_*_;a.set([1.3*T,.05*T,.02*T],l*3)}l++}if(this.beams){for(let d of[0,1])this.mt.makeTranslation(d?.62:-.62,.66,2.2),this.m2.multiplyMatrices(h.mat,this.mt),this.bm.setMatrixAt(u*2+d,this.m2);this.mt.makeScale(9,1,26).setPosition(0,.03,15.5),this.m2.multiplyMatrices(h.mat,this.mt),this.pool.setMatrixAt(u,this.m2)}if(c){let d=c.h[u],g=r.set(.56,.88,-1.95).applyMatrix4(h.mat).toArray(),x=r.set(-.56,.88,-1.95).applyMatrix4(h.mat).toArray();(!d.length||Math.hypot(d[0][0][0]-g[0],d[0][0][2]-g[2])>1.3)&&(d.unshift([g,x]),d.length>c.S-1&&d.pop()),d.length>1&&Math.hypot(d[0][0][0]-d[1][0][0],d[0][0][2]-d[1][0][2])>30&&(d.length=1);for(let p=0;p<2;p++)for(let m=0;m<c.S;m++){let _=m===0?p?x:g:(d[Math.min(m-1,d.length-1)]||[g,x])[p],S=((u*2+p)*c.S+m)*2;c.p.set([_[0],_[1]-.022,_[2],_[0],_[1]+.022,_[2]],S*3),c.a[S]=c.a[S+1]=h.isP?0:Math.pow(1-m/(c.S-1),1.3)*(h.v>12?1:h.v/12)}}}),this.gp.needsUpdate=this.gc.needsUpdate=!0,this.beams&&(this.bm.instanceMatrix.needsUpdate=this.pool.instanceMatrix.needsUpdate=!0),c&&(c.g.attributes.position.needsUpdate=c.g.attributes.aA.needsUpdate=!0)}};var zc=class{constructor(){this.on=!0,this.c=null}start(){if(this.c){this.c.resume?.();return}let e=window.AudioContext||window.webkitAudioContext;if(!e)return;let t=this.c=new e;this.out=t.createDynamicsCompressor(),this.vol=t.createGain(),this.vol.gain.value=this.on?.55:0,this.out.connect(this.vol).connect(t.destination);let n=t.createBuffer(1,t.sampleRate*2,t.sampleRate),s=n.getChannelData(0);for(let a=0;a<s.length;a++)s[a]=Math.random()*2-1;this.nb=n;let r=a=>{let l=t.createGain();l.gain.value=0;let c=t.createBiquadFilter();c.type="lowpass",c.frequency.value=900,c.Q.value=1.2;let h=t.createWaveShaper(),u=new Float32Array(512);for(let d=0;d<512;d++){let g=d/256-1;u[d]=Math.tanh(g*2.6)}h.curve=u;let f=[[.5,"sawtooth",.42],[1,"sawtooth",.34],[1.5,"square",.1],[2,"sawtooth",.16],[3.02,"triangle",.12]].map(([d,g,x])=>{let p=t.createOscillator();p.type=g;let m=t.createGain();return m.gain.value=x,p.connect(m).connect(h),p.start(),[p,d]});return h.connect(c).connect(l).connect(this.out),{g:l,f:c,o:f}};this.e=r(),this.r=r();let o=(a,l,c)=>{let h=t.createBufferSource();h.buffer=n,h.loop=!0;let u=t.createBiquadFilter();u.type=a,u.frequency.value=l,u.Q.value=c;let f=t.createGain();return f.gain.value=0,h.connect(u).connect(f).connect(this.out),h.start(0,Math.random()),{f:u,g:f}};this.tyre=o("bandpass",900,3),this.wind=o("bandpass",500,.5),this.rain=o("highpass",2500,.4),this.nitro=o("bandpass",1800,.8),this.road=o("lowpass",180,.7)}set(e,t,n=.06){e.setTargetAtTime(t,this.c.currentTime,n)}upd(e){if(!this.c)return;let t=e.rpm/60*2.5*.5+18;for(let[s,r]of this.e.o)this.set(s.frequency,t*r,.025);this.set(this.e.f.frequency,(e.inside?520:900)+e.thr*(e.inside?1500:3200)+e.rpm*.18),this.set(this.e.g.gain,e.active?(.1+.14*e.thr)*(e.inside?1.1:1):0);let n=e.rv/60*2.5*.5*110+30;for(let[s,r]of this.r.o)this.set(s.frequency,n*r,.08);this.set(this.r.f.frequency,700+1400*e.rn),this.set(this.r.g.gain,e.active?.09*e.rn:0),this.set(this.tyre.g.gain,e.active?Ge(e.slip,0,1)*.13:0),this.set(this.tyre.f.frequency,760+e.slip*420),this.set(this.wind.g.gain,e.active?e.v/80*.07:0),this.set(this.wind.f.frequency,350+e.v*9),this.set(this.rain.g.gain,e.active||e.menu?e.rain*.035:0),this.set(this.nitro.g.gain,e.nitro?.12:0),this.set(this.road.g.gain,e.active?e.rough*.5+e.v/80*.06:0)}beep(e,t=.16,n=.22){if(!this.c)return;let s=this.c,r=s.createOscillator(),o=s.createGain();r.frequency.value=e,r.type="triangle",o.gain.setValueAtTime(n,s.currentTime),o.gain.exponentialRampToValueAtTime(.001,s.currentTime+t),r.connect(o).connect(this.out),r.start(),r.stop(s.currentTime+t)}hit(e){if(!this.c)return;let t=this.c,n=t.createBufferSource();n.buffer=this.nb;let s=t.createBiquadFilter();s.type="lowpass",s.frequency.value=260+e*1100;let r=t.createGain();r.gain.setValueAtTime(Ge(e,.1,1)*.9,t.currentTime),r.gain.exponentialRampToValueAtTime(.001,t.currentTime+.38),n.connect(s).connect(r).connect(this.out),n.start(0,Math.random(),.4)}toggle(){return this.on=!this.on,this.c&&this.set(this.vol.gain,this.on?.55:0,.02),this.on}};var sm=[0,17,27,38,50,63,77,92];function xa(i,e){return Ge(1400+7300*i/sm[e],1500,8900)}var kc=class{constructor(e,t){this.t=e,this.m=t,this.q={}}place(e,t){let n=this.t.at(e,t,this.q);return this.x=n.x,this.z=n.z,this.h=Math.atan2(n.tx,n.tz),this.vx=this.vz=0,this.v=0,this.vl=0,this.r=0,this.st=0,this.loc=this.t.locate(this.x,this.z),this.prog=e,this.lastS=this.loc.s,this.gear=1,this.nitro=.35,this.drift=0,this.dscore=0,this.off=!1,this.rough=0,this.hitT=9,this.shake=0,this.spin=0,this.thr=this.brk=0,this.nOn=!1,this.wrong=0,this.slip=0,this.pitch=this.roll=0,this.ax=0,this.alat=0,this.ghost=0,this}step(e,t,n){let s=this.m,r=this.t,o=Math.sin(this.h),a=Math.cos(this.h),l=this.vx*o+this.vz*a,c=this.vx*a-this.vz*o;this.thr=n?t.gas:0,this.brk=t.brake;let h=Ge(t.steer,-1,1),u=Math.abs(h)>Math.abs(this.st)&&h*this.st>=0?t.analog?11:4.6-2*Ge(l/75,0,1):9;this.st=wn(this.st,h,u,e),this.nOn=!!(t.nitro&&this.nitro>0&&n&&l>4&&this.thr>.1),this.nOn&&(this.nitro=Math.max(0,this.nitro-e*.215));let f=Math.abs(this.loc.d)-r.W,d=f>0&&f<1.2;this.off=f>1.4;let g=(this.off?s.grip*.58:s.grip)*(1+Ge(l/80,0,1)*s.aero),x=0,p=this.nOn?1.62:1;this.thr>0&&(x+=this.thr*Math.min(s.acc*p,s.pow*p/Math.max(l,6)));let m=s.top*(this.nOn?1.13:1);x*=Ge((m-l)/7,0,1),x-=9e-4*l*l*(this.nOn?.6:1)+.25+(this.thr<.05?1.6:0),this.off&&(x-=Ge(l*.16,0,7.5)),this.brk>0&&(l>.8?x-=this.brk*s.brake*(this.off?.55:1):n&&(x-=this.brk*4.5*Ge((9+l)/6,0,1))),l<.3&&x<0&&this.brk<.05&&(x=(l>0,-l*3));let _=Math.abs(l),S=1/Ut(6.2,13,Ge(_/60,0,1)),M=this.st*Math.min(S,g*1.1/Math.max(_*_,18));this.brk>.25&&_>15&&Math.abs(this.st)>.45?this.drift=Math.min(1,this.drift+e*2.6):this.drift=Math.max(0,this.drift-e*(Math.abs(this.st)>.3&&this.thr>.3?.55:2.2));let y=M*l*(1+this.drift*.62);this.r=wn(this.r,y,Ut(11,5.5,this.drift),e);let v=g*Ut(1.28,.7,this.drift),b=-c*Ut(13,4.2,this.drift),U=Ge(b,-v,v);c+=U*e;let I=Math.atan2(c,Math.max(_,1));Math.abs(I)>.62&&(this.r*=1-e*4.5),this.slip=_>5?Math.abs(I):0,this.drift>.3&&_>12&&(x-=Math.abs(Math.sin(I))*3.2),l+=x*e,l=Math.max(l,-9),this.ax=wn(this.ax,x,8,e),this.alat=wn(this.alat,this.r*l,8,e),this.vx=o*l+a*c,this.vz=a*l-o*c,this.h+=this.r*e,this.x+=this.vx*e,this.z+=this.vz*e,this.v=l,this.vl=c,this.spin+=l*e/.384,this.loc=r.locate(this.x,this.z,this.loc.i);let k=this.loc,V=r.W,O=(k.d>0?r.bl:r.br)[k.i]+V-1.02;this.hitT+=e;let q=null;if(Math.abs(k.d)>O){let X=Math.sign(k.d),J=r.tz[k.i]*X,Z=-r.tx[k.i]*X,ce=Math.abs(k.d)-O;this.x-=J*ce,this.z-=Z*ce;let be=this.vx*J+this.vz*Z;if(be>0){let me=Ge(be/13,0,1);this.vx-=J*be*1.28,this.vz-=Z*be*1.28;let ke=1-.52*me-.004;this.vx*=ke,this.vz*=ke;let _e=Math.atan2(r.tx[k.i],r.tz[k.i])-this.h;for(;_e>Math.PI;)_e-=6.28318;for(;_e<-Math.PI;)_e+=6.28318;Math.abs(_e)<1.6&&(this.h+=_e*Ge(.1+me*.5,0,.6)),this.r*=.4,this.drift*=.4,be>1.6&&(q={type:"wall",v:me,x:this.x+J,z:this.z+Z},this.hitT=0,this.shake=Math.max(this.shake,me*1.1+.15))}k.d=X*O}let ie=k.s-this.lastS;ie>r.L/2&&(ie-=r.L),ie<-r.L/2&&(ie+=r.L),this.prog+=ie,this.lastS=k.s;let oe=this.vx*r.tx[k.i]+this.vz*r.tz[k.i];if(this.wrong=oe<-3?this.wrong+e:0,this.rough=(this.off?1:d?.65:.04)*Ge(_/22,0,1),this.shake=wn(this.shake,0,4.5,e),this.gain=0,this.slip>.13&&_>14&&!this.off&&this.hitT>.6){let X=Ge(this.slip/.45,0,1);this.gain=e*(.05+.13*X),this.nitro=Math.min(1,this.nitro+this.gain),this.dscore+=e*X*60}return l<1&&this.brk>0&&l<-.3?this.gear=0:(this.gear===0&&(this.gear=1),xa(_,this.gear)>8450&&this.gear<7?this.gear++:this.gear>1&&_<sm[this.gear-1]*.7&&this.gear--),q}reset(){let e=this.loc.s,t=this.prog,n=this.t.at(e,Ge(this.loc.d,-3,3),{});this.x=n.x,this.z=n.z,this.h=Math.atan2(n.tx,n.tz),this.vx=n.tx*8,this.vz=n.tz*8,this.r=0,this.drift=0,this.loc=this.t.locate(n.x,n.z),this.lastS=this.loc.s,this.prog=t,this.ghost=2}},so=[{k:"latwy",n:"\u0141atwy",o:"Spokojne tempo, hamuj\u0105 wcze\u015Bnie i zostawiaj\u0105 miejsce",cor:[.875,.77],look:6,band:[-.09,0],see:20,side:2.8,nit:0,err:5,gas:.8,shy:1},{k:"sredni",n:"\u015Aredni",o:"R\xF3wna walka, czasem pope\u0142niaj\u0105 b\u0142\u0105d",cor:[.96,.835],look:3,band:[-.045,.02],see:27,side:3.6,nit:.006,err:2,gas:.95,shy:0},{k:"trudny",n:"Trudny",o:"Jad\u0105 na granicy przyczepno\u015Bci, atakuj\u0105 i u\u017Cywaj\u0105 nitro",cor:[.98,.895],look:1,band:[0,0],see:36,side:4.6,nit:.011,err:.4,gas:1,shy:0}],Hc=class{constructor(e,t,n,s){this.t=e,this.i=n,this.u=n/(s-1),this.q={},this.m=t,this.level(1)}level(e){this.L=so[e],this.sk=Ut(this.L.cor[0],this.L.cor[1],this.u)+this.i%3*.005}place(e,t){return this.prog=e,this.d=t,this.dv=0,this.v=0,this.off=t,this.brk=0,this.spin=0,this.hd=0,this.bump=0,this.yaw=0,this.pd=1e9,this.cd=0,this.fin=0,this.nit=this.L.nit?.35:0,this.nOn=!1,this.er=0,this.erT=5+Math.random()*40,this.upd(0),this}step(e,t,n,s,r){let o=this.t,a=o.N,l=this.L,c=this.m,h=(this.prog%o.L+o.L)%o.L,u=Math.floor(h/o.ds)%a;t&&(this.erT-=e,this.erT<0&&(this.erT=(.5+Math.random())*60/l.err,this.er=.9)),this.er=Math.max(0,this.er-e);let f=r[(u+l.look)%a]*this.sk,d=s.prog-this.prog;f*=1+Ge(d/420,l.band[0],l.band[1]),this.bump=Math.max(0,this.bump-e),this.bump>0&&(f*=.82),this.er>0&&(f*=.88),t&&(this.nit=Math.min(1,this.nit+l.nit*e));let g=r[u]>c.top*.93&&r[(u+30)%a]>c.top*.8;this.nOn=t&&this.v>16&&g&&(this.nOn?this.nit>.01:this.nit>.3),this.nOn&&(this.nit=Math.max(0,this.nit-e*.215),f=c.top*1.13);let x=o.line[(u+5)%a]*.86+Math.sin(this.i*2.4)*.6+(this.er>0?-Math.sign(o.line[u]||1)*1.6:0),p=99;for(let b of n){if(b===this)continue;let U=b.prog-this.prog,I=l.shy&&b.c===s;if(U>0&&U<l.see&&Math.abs(b.d-this.d)<2.3){if(b.v<this.v+3||U<9){let k=Math.abs(this.d-b.d)>.8?Math.sign(this.d-b.d):b.d>0?-1:1,V=b.d+k*2.9;Math.abs(V)>o.W-1.25&&(V=b.d-k*2.9),(!I||U<7)&&(x=Ut(x,V,$t(l.see,7,U)));let O=I?14:8.5;U<O&&Math.abs(b.d-this.d)<1.9&&(p=Math.min(p,b.v-(O-U)*.7))}}else Math.abs(U)<=6&&Math.abs(b.d-this.d)<(l.shy?3.4:2.9)&&(x=b.d+Math.sign(this.d-b.d||1)*(l.shy?3.5:3))}x=Ge(x,-o.W+1.25,o.W-1.25),f=Math.min(f,Math.max(p,4));let m=this.nOn?1.62:1,_=c.top*(this.nOn?1.13:1),S=this.v,M=l.gas*Math.min(c.acc*m,c.pow*m/Math.max(S,6))*Ge((_-S)/7,0,1)-9e-4*S*S*(this.nOn?.6:1)-.25,T=t?f>S?M*(S<f-1?1:.4):-Math.min(c.brake,(S-f)*4):-S*3;this.brk=wn(this.brk,T<-3.5?1:0,14,e),this.v=Math.max(0,this.v+T*e),this.dv=wn(this.dv,Ge((x-this.d)*1.4,-l.side,l.side)*Ge(this.v/16,0,1),4.5,e),this.d+=this.dv*e;let y=o.W+1;Math.abs(this.d)>y&&(this.d=Math.sign(this.d)*y,this.dv*=-.3);let v=o.smK[u];this.prog+=this.v*e/(1-Ge(v*this.d,-.3,.3)),this.spin+=this.v*e/.384,this.hd=wn(this.hd,Math.atan2(this.dv,Math.max(this.v,7)),9,e),this.yaw=wn(this.yaw,0,3,e),this.ax=T,this.upd(e)}upd(){let e=this.t.at(this.prog,this.d,this.q);this.x=e.x,this.z=e.z,this.h=Math.atan2(e.tx,e.tz)+this.hd+this.yaw,this.y=e.y,this.ty=e.ty,this.k=e.k,this.vx=e.tx*this.v+e.tz*this.dv,this.vz=e.tz*this.v-e.tx*this.dv}};function rm(i,e){if(i.ghost>0)return null;let t=e.x-i.x,n=e.z-i.z;if(t*t+n*n>30)return null;let s=null;for(let f of[1.12,0,-1.12])for(let d of[1.12,0,-1.12]){let g=i.x+Math.sin(i.h)*f*1.12,x=i.z+Math.cos(i.h)*f*1.12,p=e.x+Math.sin(e.h)*d*1.12,m=e.z+Math.cos(e.h)*d*1.12,_=p-g,S=m-x,M=Math.hypot(_,S);M<2.06&&(!s||M<s.d)&&(s={d:M,nx:_/(M||1),nz:S/(M||1),x:(g+p)/2,z:(x+m)/2})}if(!s)return null;let{nx:r,nz:o,d:a}=s,l=2.06-a;i.x-=r*l*.6,i.z-=o*l*.6;let c=r*e.q.tz-o*e.q.tx,h=r*e.q.tx+o*e.q.tz;e.d+=c*l*.5;let u=(i.vx-e.vx)*r+(i.vz-e.vz)*o;if(u>0){let f=u*.62;i.vx-=r*f,i.vz-=o*f;let d=1-Ge(u/26,0,.35);return i.vx*=d,i.vz*=d,e.v=Math.max(0,e.v+h*f*.8),e.dv+=c*f*.9,e.yaw+=Ge(c*h*-u*.03,-.25,.25),e.bump=.9,u>1.2&&(i.shake=Math.max(i.shake,Ge(u/12,.12,1)),i.hitT=0),{type:"car",v:Ge(u/13,0,1),x:s.x,z:s.z,rv:u}}return{type:"touch",v:0,rv:0,x:s.x,z:s.z}}var Je=i=>document.getElementById(i),Zn=(i=0,e=0,t=0)=>new H(i,e,t),v1=new URL(import.meta.url).search,Ei=3,Ns=12,Xi=i=>i==null||!isFinite(i)?"\u2013":Math.floor(i/60)+":"+(i%60).toFixed(3).padStart(6,"0"),pi={get(i,e){try{return JSON.parse(localStorage.getItem("petla_"+i))??e}catch{return e}},set(i,e){try{localStorage.setItem("petla_"+i,JSON.stringify(e))}catch{}}},df=matchMedia("(pointer:coarse)").matches||navigator.maxTouchPoints>1&&/iPhone|iPad|Android/i.test(navigator.userAgent),Pt,Sa,mi=new zc;try{Pt=new Ec({canvas:Je("c"),antialias:!1,alpha:!1,powerPreference:"high-performance",stencil:!1})}catch(i){throw Je("err").hidden=!1,Je("errT").textContent="Ta przegl\u0105darka nie obs\u0142uguje WebGL 2. Zaktualizuj j\u0105 albo w\u0142\u0105cz przyspieszenie sprz\u0119towe.",i}Pt.shadowMap.enabled=!0;Pt.shadowMap.type=Js;Pt.toneMapping=hi;Pt.autoClear=!0;Pt.info.autoReset=!1;rt.uNoise.value=Gp();Sa=new Oc(Pt);var Ls=(()=>{let i=Pt.getContext(),e=i.getExtension("WEBGL_debug_renderer_info");return e?String(i.getParameter(e.UNMASKED_RENDERER_WEBGL)):""})();function _1(){let i=navigator.deviceMemory||4,e=navigator.hardwareConcurrency||4;return df?/Apple/.test(Ls)||/Adreno \(TM\) [78]\d\d|Mali-G7[1-9]|Immortalis|Xclipse/.test(Ls)?1:0:/RTX|RX (6|7|9)\d{3}|Apple M[2-9]|Arc/i.test(Ls)?3:/GTX 1[0-6]|GTX 9[78]|RX 5|Apple/i.test(Ls)?2:/SwiftShader|llvmpipe|Basic Render/i.test(Ls)?0:/Intel|MX\d|GT \d|Radeon\(TM\) Graphics|Vega/i.test(Ls)?e>=8&&/Iris|Xe|Vega|Radeon/i.test(Ls)?1:0:i>=8&&e>=8?2:1}var Xe={mode:pi.get("mode","zloto"),color:pi.get("color",0),q:pi.get("q",null)??_1(),auto:pi.get("auto",!0),snd:pi.get("snd",!0),lv:Ge(pi.get("lv",1)|0,0,2),tilt:!1,cam:0,state:"menu"};Xe.mode==="rajd"&&(Xe.mode="zachod");Ps[Xe.mode]||(Xe.mode="zloto");var xe=null,hf=0,ni=1,Vc={w:0,h:0};async function y1(i,e=()=>{}){let t=++hf;to.cv=[];let n=Ps[i],s=Cc[Xe.q],r=new es,o=async y=>{if(e(y),await new Promise(v=>setTimeout(v,0)),t!==hf){let v=new Error("przerwano");throw v.abort=!0,v}};await o(.05);let a=new Pc(n.track);await o(.12),rt.uWet.value=n.wet,rt.uRain.value=n.rain,rt.uNight.value=n.night,rt.uSunDir.value.copy(n.sun).normalize(),rt.uSunCol.value.setRGB(...n.lightC).multiplyScalar(n.lightI),rt.uFogCol.value.setRGB(...n.fogC),rt.uFogSun.value.setRGB(...n.fogS),rt.uFogP.value.set(...n.fog),rt.uCloud.value.set(n.cloud[0],n.cloud[1],.13,.41),rt.uAmb.value.setRGB(...n.amb);let l=new Ic;await l.load(n.sky,s.hi&&Pt.capabilities.maxTextureSize>=8192),await o(.25);let c=rt.uSunDir.value;if(Object.assign(l.u.uRot,{value:n.sunU-Math.atan2(c.z,c.x)/6.2831853}),l.u.uMode.value=n.skyMode,l.u.uGain.value=n.gain,l.u.uSunDisk.value=n.disk,l.u.uGround.value.setRGB(...n.ground),r.add(l.mesh),n.night){let y=cs(4),v=(b,U,I,k,V,O)=>{let q=new st(new Jt(U,I),new Vt({color:new Be(...b),side:2}));q.position.set(k,V,O),q.lookAt(0,0,0),l.envScene.add(q)};for(let b=0;b<9;b++)for(let U of[-1,1]){v([9,6.2,3.4],1.6,.5,U*7,8,-40+b*10);let I=y();v(I<.4?[2.6,.25,1.1]:I<.7?[.25,1.6,2.6]:[2.4,1.3,.5],4+y()*5,1.2+y()*2,U*(15+y()*4),3+y()*8,-44+b*11)}}r.environment=l.env(Pt),r.environmentIntensity=n.envI,await Wp(a,n.track,r,s),await o(.45);let h=await Xp(a,n.track,r,s);await o(.7);let u=new Ks(new Be(...n.lightC),n.lightI);u.castShadow=s.lvl>1||!(n.night||n.rain);let f=s.shR;Object.assign(u.shadow.camera,{left:-f,right:f,top:f,bottom:-f,near:10,far:460}),u.shadow.mapSize.set(s.shadow,s.shadow),u.shadow.bias=-7e-4,u.shadow.normalBias=.035,u.shadow.radius=1.6,u.layers.enable(1),u.layers.enable(2),r.add(u,u.target);let d=null;n.spot&&(d=new Zs(16773596,n.spot,110,.46,.85,.8),d.layers.enable(1),d.layers.enable(2),r.add(d,d.target));let g=await tm(r,s,null,Ns-1);await o(.85);let x=await im(s);x.cab.uCab.value.setRGB(...n.cab[0]),x.cab.uCab2.value.setRGB(...n.cab[1]),x.root.matrixAutoUpdate=!1,x.root.visible=!1,r.add(x.root),g.uHead.value=n.lights*4.2+.8,g.uTail.value=.25+n.lights*1.5;let p=new Bc(r,s,{rain:n.rain,trails:n.trails,beams:n.beams,lights:n.lights},h.glowT);if(h.flood){h.flood.color.setRGB(...n.flood),h.floodGlow.material.uniforms.k={value:1},h.floodGlow.scale.setScalar(1),h.floodGlow.visible=n.floodG>.02;let y=h.floodGlow.geometry.attributes.aC;for(let v=0;v<y.array.length;v++)y.array[v]*=n.floodG}let m=new sn(55,1,.3,4200),_=new sn,S=new sn(34,3,.5,900);_.layers.set(1),S.layers.set(2);let M={cvT:to.cv,modeKey:i,mode:n,Q:s,qi:Xe.q,scene:r,track:a,sky:l,light:u,spot:d,cars:g,cock:x,fx:p,sc:h,cam:m,rcam:_,mcam:S};M.mrt=new un(s.lvl>1?768:384,s.lvl>1?256:128,{type:Sn}),x.mirrorMat.map=M.mrt.texture,n.wet?(M.rrt=new un(16,16,{type:Sn,samples:s.lvl>2?4:0}),rt.uRefl.value=M.rrt.texture,rt.uReflOn.value=1):(rt.uReflOn.value=0,rt.uRefl.value=rt.uNoise.value);let T=a.speedProfile(...n.prof);M.prof=T,M.player=new kc(a,n.phys),M.riv=[];for(let y=0;y<Ns-1;y++)M.riv.push(new Hc(a,n.phys,y,Ns-1));M.pc=rf({num:0,liv:0,isP:!0}),M.pc.color.setHex(ga[Xe.color].c),M.rc=M.riv.map((y,v)=>{let b=rf({num:v+1,liv:g.RIV[v][1]});return b.color.setHex(g.RIV[v][0]),b}),M.minimap=(()=>{let y=1e9,v=-1e9,b=1e9,U=-1e9,I=[];for(let V=0;V<a.N;V+=5){let O=a.x[V],q=a.z[V];I.push([O,q]),y=Math.min(y,O),v=Math.max(v,O),b=Math.min(b,q),U=Math.max(U,q)}let k=Math.max(v-y,U-b);return{pts:I,cx:(y+v)/2,cz:(b+U)/2,sp:k}})(),await o(.88);{let y=new un(4,4,{type:Sn,samples:s.msaa}),v=b=>{Pt.setRenderTarget(y);let U=Pt.compileAsync(r,b);return Pt.setRenderTarget(null),U};x.root.visible=!0;try{await v(m)}catch{}x.root.visible=!1,y.dispose()}return await o(.96),xe&&M1(xe),xe=M,M.pc.color.setHex(ga[Xe.color].c),ro(!0),pf(),mf(0),m.position.set(0,3,-10),e(1),M}function M1(i){for(let e of i.cvT)e.dispose();for(let e of to.file)e.dispose();i.scene.traverse(e=>{if(e.geometry?.dispose(),e.material)for(let t of[].concat(e.material)){for(let n in t)t[n]?.isTexture&&t[n].dispose();t.dispose()}e.shadow?.map&&e.shadow.dispose?.(),e.isInstancedMesh&&e.dispose()}),i.mrt.dispose(),i.rrt?.dispose(),i.sky.rt?.dispose()}var Ne={};function pf(){let i=xe.track.L;for(let e of xe.riv)e.level(Xe.lv);Ne.lv=Xe.lv,xe.riv.forEach((e,t)=>e.place(i-4.6-t*8,(t%2?-2.6:2.6)*(xe.track.W/6.6))),xe.player.place(i-4.6-(Ns-1)*8,-2.6*(xe.track.W/6.6));for(let e of xe.riv)e.prog-=i;xe.player.prog-=i,Object.assign(Ne,{t:0,lapT:0,lap:1,best:null,last:null,pts:0,cd:null,go:!1,done:!1,res:null,passed:xe.riv.map(()=>-99),ahead:xe.riv.map(()=>!0),clean:9,ovt:0,cleanOvt:0,walls:0,hits:0,nitroOvt:0,nitroDrift:0,maxLap:0,drAcc:0,laps:[],delta:null,fin:[]}),Ne.pl=null}function ro(i){let e=innerWidth,t=innerHeight,n=Cc[xe?xe.qi:Xe.q],s=Math.min(devicePixelRatio||1,n.dpr||2),r=e*s*n.scale*ni,o=t*s*n.scale*ni,a=Math.min(1,Math.sqrt(n.maxPx/(r*o)));r=Math.round(r*a),o=Math.round(o*a),!(!i&&r===Vc.w&&o===Vc.h)&&(Vc={w:r,h:o,cw:e,ch:t},Pt.setPixelRatio(1),n.lvl===0?Pt.setSize(r,o,!1):Pt.setSize(Math.round(e*s),Math.round(t*s),!1),Sa.setup(r,o,n),rt.uRes.value.set(r,o),xe&&(xe.cam.aspect=e/t,xe.cam.updateProjectionMatrix(),xe.rrt&&xe.rrt.setSize(Math.round(r*n.refl),Math.round(o*n.refl))))}addEventListener("resize",()=>ro(!1));var zn={},Wi={steer:0,gas:0,brake:0,nitro:!1,analog:!1},us={L:0,R:0,G:0,B:0,N:0},wa={v:0,on:!1};addEventListener("keydown",i=>{i.target.tagName==="INPUT"&&i.code!=="Escape"||(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(i.code)&&Xe.state!=="menu"&&i.preventDefault(),!i.repeat&&(zn[i.code]=1,Xe.state==="race"?(i.code==="KeyC"&&xf(),i.code==="KeyR"&&Ne.go&&!Ne.done&&xe.player.reset(),(i.code==="Escape"||i.code==="KeyP")&&ao(!0)):Xe.state==="pause"&&i.code==="Escape"&&ao(!1)))});addEventListener("keyup",i=>{zn[i.code]=0});addEventListener("blur",()=>{for(let i in zn)zn[i]=0;Xe.state==="race"&&!Et.on&&ao(!0)});document.addEventListener("visibilitychange",()=>{document.hidden&&Xe.state==="race"&&!Et.on&&ao(!0)});for(let i of["L","R","G","B","N"]){let e=Je("t"+i),t=n=>s=>{if(s.preventDefault(),n)try{e.setPointerCapture(s.pointerId)}catch{}us[i]=n,e.classList.toggle("on",!!n)};e.addEventListener("pointerdown",t(1));for(let n of["pointerup","pointercancel","lostpointercapture"])e.addEventListener(n,t(0));e.addEventListener("contextmenu",n=>n.preventDefault())}function mm(i,e,t){let n;Math.abs(i)>90&&t%180!==0&&(i=Math.sign(i)*180-i);let s=(t%360+360)%360;s===90?n=i:s===270?n=-i:s===180?n=-e:n=e;let r=2.5,o=Math.abs(n)<r?0:(n-Math.sign(n)*r)/24;return Ge(-o,-1,1)}function om(i){i.beta!=null&&(wa.on=!0,wa.v=mm(i.beta,i.gamma,screen.orientation?.angle??window.orientation??90))}async function b1(i){if(removeEventListener("deviceorientation",om),wa.on=!1,Xe.tilt=!1,document.body.classList.remove("tilt"),!i)return!0;try{if(!window.isSecureContext)throw new Error("https");let e=window.DeviceOrientationEvent;if(!e)throw new Error("brak");if(typeof e.requestPermission=="function"&&await e.requestPermission()!=="granted")throw new Error("odmowa");return addEventListener("deviceorientation",om),Xe.tilt=!0,document.body.classList.add("tilt"),!0}catch(e){return Je("oTilt").checked=!1,ir(e.message==="https"?"Przechylanie dzia\u0142a tylko przez bezpieczne po\u0142\u0105czenie (https)":e.message==="odmowa"?"Brak zgody na czujnik ruchu":"Ten telefon nie udost\u0119pnia czujnika ruchu",!0),!1}}function S1(){let i=zn.ArrowLeft||zn.KeyA||us.L,e=zn.ArrowRight||zn.KeyD||us.R;Wi.analog=!1,Wi.steer=(i?1:0)-(e?1:0),Xe.tilt&&wa.on&&!Wi.steer&&(Wi.steer=wa.v,Wi.analog=!0),Wi.gas=zn.ArrowUp||zn.KeyW||us.G?1:0,Wi.brake=zn.ArrowDown||zn.KeyS||us.B?1:0,Wi.nitro=!!(zn.Space||us.N)}function w1(i,e=.93){let t=xe.track,n=9+i.v*.42,s=t.at(i.loc.s+n,0,{}),r=s.line*.9,o=1e9,a=99,l=xe.riv.filter(x=>{let p=x.prog-i.prog;return p>-6&&p<32});if(l.length){let x=r;for(let p=-t.W+1.3;p<=t.W-1.3;p+=.6){let m=Math.abs(p-x)*.12+Math.abs(p-i.loc.d)*.22;for(let _ of l){let S=_.prog-i.prog,M=3-Math.abs(_.d-p);M>0&&(m+=M*(S<7?3:1.6*(1-S/40))),S<6&&(_.d-i.loc.d)*(_.d-p)<0&&(m+=8)}m<o&&(o=m,r=p)}for(let p of l){let m=p.prog-i.prog;m>3&&m<12&&Math.abs(p.d-i.loc.d)<2.2&&(a=Math.min(a,p.v+(m-6)*.8))}}r=Ge(r,-t.W+1.3,t.W-1.3);let c=s.x+s.tz*r,h=s.z-s.tx*r,u=Math.atan2(c-i.x,h-i.z)-i.h;for(;u>Math.PI;)u-=6.28318;for(;u<-Math.PI;)u+=6.28318;let f=Math.min(a,xe.prof[(i.loc.i+3)%t.N]*e),d=2*Math.sin(u)/n,g=Math.min(1/Ut(6.2,13,Ge(i.v/60,0,1)),xe.mode.phys.grip*1.1/Math.max(i.v*i.v,18));return{steer:Ge(d/g,-1,1),gas:i.v<f?1:0,brake:i.v>f+1.2?Ge((i.v-f)/5,.2,1):0,nitro:i.nitro>.6&&Math.abs(s.k)<.002||i.nOn&&i.nitro>.05&&Math.abs(s.k)<.004,analog:!0}}var Et={on:!1,auto:!1,speed:1,log:[]},Ma=0;function ir(i,e){let t=Je("msg");if(e){let n=Je("colN");n.textContent=i;return}t.textContent=i,t.classList.add("s"),Ma=1.6}function gm(){let i=1,e=xe.player.prog;for(let t of xe.riv)(t.prog>e||t.fin&&!Ne.done)&&(i+=t.prog>e||t.fin?1:0);return i}function uf(i){let e=xe.player,t=xe.mode,n=Xe.state==="race";if(n&&Ne.cd!=null){let h=Math.ceil(Ne.cd);Ne.cd-=i;let u=Math.ceil(Ne.cd);u!==h&&(u>0&&u<=3?(am(String(u)),mi.beep(440)):u===0&&(am("START!"),mi.beep(880,.5),Ne.go=!0,Ne.cd=null)),xe.sc.startLights.forEach((d,g)=>d.color.setRGB(Ne.go?.04:(Ne.cd??0)<4-g*.62?11:.1,Ne.go?7:.01,Ne.go?.6:.01))}let s=n?Ne.go:!0,r=!n||Ne.done||Et.auto;(!n||Xe.state==="race")&&S1();let o=r?w1(e,n?Et.auto&&!Ne.done?Et.skill||1:.72:.8):Wi;e.ghost>0&&(e.ghost-=i);let a=e.nitro,l=e.step(i,o,s);Ne.nitroDrift+=e.gain,e.hitR=(e.hitR??9)+i;let c=[e,...xe.riv].map(h=>({prog:h.prog,d:h.loc?h.loc.d:h.d,v:h.v,c:h}));for(let h=0;h<xe.riv.length;h++){let u=c[h+1];xe.riv[h].step(i,s,c.filter(f=>f!==u),e,xe.prof)}l&&(Ne.walls++,e.hitR=0,mi.hit(l.v),lm(l));for(let h=0;h<xe.riv.length;h++){let u=rm(e,xe.riv[h]);u&&u.rv>1&&(e.hitR>.5&&Ne.hits++,e.hitR=0,mi.hit(u.v*.8+.1),lm(u))}if(!(!n||!Ne.go)){if(!Ne.done){Ne.t+=i,Ne.lapT+=i;let h=xe.track.L,u=Math.floor(e.prog/h)+1;if(u>Ne.maxLap){if(Ne.maxLap>0){Ne.last=Ne.lapT,Ne.laps.push(Ne.lapT);let d=Ne.best==null||Ne.lapT<Ne.best;d&&(Ne.best=Ne.lapT),ir(d&&Ne.laps.length>1?"Najlepsze okr\u0105\u017Cenie "+Xi(Ne.last):"Okr\u0105\u017Cenie "+Xi(Ne.last)),Ne.lapT=0}if(Ne.maxLap=u,Ne.lap=Math.min(u,Ei),u===Ei&&ir("Ostatnie okr\u0105\u017Cenie"),u>Ei)return T1()}if(xe.riv.forEach((d,g)=>{let x=e.prog-d.prog;if(Ne.ahead[g]&&x>4.5){if(Ne.ahead[g]=!1,Ne.t-Ne.passed[g]>9&&Ne.t>1.5)if(Ne.passed[g]=Ne.t,Ne.ovt++,e.hitR>2.2){Ne.cleanOvt++,Ne.pts+=150;let p=e.nitro;e.nitro=Math.min(1,e.nitro+.24),Ne.nitroOvt+=e.nitro-p,ir("Czyste wyprzedzenie +150"),mi.beep(990,.12,.12)}else Ne.pts+=60,ir("Wyprzedzenie +60")}else!Ne.ahead[g]&&x<-4.5&&(Ne.ahead[g]=!0)}),e.gain>0)Ne.drAcc+=i;else if(Ne.drAcc>0){if(Ne.drAcc>.7){let d=Math.round(Ne.drAcc*40);Ne.pts+=d,Ma<.3&&ir("Po\u015Blizg +"+d)}Ne.drAcc=0}let f=null;for(let d of xe.riv){let g=d.prog-e.prog;g>0&&(!f||g<f.g)&&(f={g,r:d})}Ne.gap=f?f.g/Math.max(e.v,12):null}xe.riv.forEach((h,u)=>{!h.fin&&h.prog>=Ei*xe.track.L&&(h.fin=Ne.t)})}}function T1(){Ne.done=!0;let i=1+xe.riv.filter(s=>s.fin).length;Ne.pos=i,Ne.pts+=Math.max(0,Ns-i)*50,Ne.lap=Ei;let e=xe.track.L,t=xe.riv.map((s,r)=>({n:"Rywal nr "+[27,8,14,33,46,5,62,19,88,21,75,9][r+1],t:s.fin||Ne.t+Math.max(.05,(Ei*e-s.prog)/Math.max(30,e/(Ne.t/Ei)))}));t.push({n:"Ty",t:Ne.t,me:1}),t.sort((s,r)=>s.t-r.t),Ne.res=t,Et.log.push({mode:xe.modeKey,lv:so[Ne.lv].k,gap1:t[0].me?+(t[1].t-Ne.t).toFixed(2):+(t[0].t-Ne.t).toFixed(2),pos:i,t:Ne.t,best:Ne.best,laps:Ne.laps,pts:Ne.pts,ovt:Ne.ovt,clean:Ne.cleanOvt,walls:Ne.walls,hits:Ne.hits,nitroOvt:Ne.nitroOvt,nitroDrift:Ne.nitroDrift}),mi.beep(660,.2),setTimeout(()=>mi.beep(990,.4),180),setTimeout(()=>{if(!(Xe.state!=="race"||!Ne.done)){Je("fH").textContent=i===1?"Zwyci\u0119stwo":i<=3?"Podium":"Meta",Je("fP").textContent=i+"/"+Ns,Je("fV").textContent=Ps[xe.modeKey].n+", rywale: "+so[Ne.lv].n.toLowerCase(),Je("fT").textContent=Xi(Ne.t),Je("fB").textContent=Xi(Ne.best),Je("fS").textContent=Ne.pts,Je("fL").innerHTML="";for(let s of t){let r=document.createElement("li");r.textContent=s.n+"  "+Xi(s.t),s.me&&(r.className="me"),Je("fL").append(r)}Je("fin").hidden=!1,Je("hud").hidden=!0,Je("touch").hidden=!0,Je("fRe").focus({preventScroll:!0})}},Et.on?300:1700)}function am(i){let e=Je("count");e.textContent=i,e.style.fontSize=i.length>2?"clamp(60px,20vh,170px)":"",e.classList.remove("a"),e.offsetWidth,e.classList.add("a")}function lm(i){let e=xe.track.y[xe.player.loc.i]+.45,t=Math.round(6+i.v*26);for(let n=0;n<t;n++)xe.fx.spawn(i.x,e+Math.random()*.4,i.z,xe.player.vx*.6+(Math.random()-.5)*9,1+Math.random()*4,xe.player.vz*.6+(Math.random()-.5)*9,.03+Math.random()*.03,0,.35+Math.random()*.5,7,3.6,1.1,1,2,9,.6);if(i.v>.25)for(let n=0;n<5;n++)xe.fx.spawn(i.x,e,i.z,xe.player.vx*.4,1,xe.player.vz*.4,.8,1.6,.9,.32,.3,.28,.32)}var ff=new rn,cm=new _n,St=Zn(),E1=Zn(1,1,1);function hm(i,e,t,n,s,r){let o=r?Ge(e.ax*.0024,-.034,.026):Ge((e.ax||0)*.0018,-.02,.018),a=r?Ge(e.alat*.0021,-.042,.042):Ge(e.v*e.v*(e.k||0)*.0021,-.04,.04);cm.set(-Math.atan(n)-o,e.h,-a*-1*-1,"YXZ"),ff.setFromEuler(cm);let l=r?e.rough*(Math.random()-.5)*.035:0;St.set(e.x,t+l,e.z),i.mat.compose(St,ff,E1),i.spin=e.spin%6.28318,i.v=e.v,i.s=e.prog,i.brake=r?e.brk>.1?1:0:e.brk>.4?1:0,i.steer=r?e.st*Ut(.42,.14,Ge(e.v/60,0,1)):Ge((e.k||0)*3.2,-.3,.3);for(let c=0;c<4;c++)i.susp[c]=0}function mf(i){let e=xe.player,n=xe.track.at(e.loc.s,0,{});e.y=n.y;let s=Math.cos(e.h-Math.atan2(n.tx,n.tz));hm(xe.pc,e,e.y,n.ty*s,i,!0),xe.riv.forEach((r,o)=>hm(xe.rc[o],r,r.y,r.ty,i,!1))}var bt={pos:Zn(),look:Zn(),h:0,fov:60,init:!1,t:0,sx:0};function xm(i){let e=xe.player,t=xe.cam,n=Xe.state==="menu",s=Ge(e.v/80,0,1.1),r=!n&&!Ne.done&&Xe.cam===2,o=!n&&!Ne.done&&Xe.cam===1,a=.3,l,c=xe.pc.mat,h=e.shake,u=Math.random()-.5,f=Math.random()-.5,d=s*s*.006+e.rough*.018+(e.nOn?.006:0)+h*.08;if(Et.shot){let x=Et.shot;St.set(...x.p).applyMatrix4(c),t.position.copy(St),t.up.set(0,1,0),St.set(...x.l).applyMatrix4(c),t.lookAt(St),l=x.f,bt.init=!1}else if(r)a=.045,St.set(.36+Ge(e.alat*-.0011,-.03,.03),.965+f*d*.35,-.1+Ge(-e.ax*.0016,-.02,.028)).applyMatrix4(c),t.position.copy(St),bt.sx=wn(bt.sx,e.st*.1,4,i),St.set(.36+bt.sx*10+u*d*2,.965-.165*10*1+f*d*2+0,-.1+10).applyMatrix4(c),t.up.set(0,1,0).applyQuaternion(ff.setFromRotationMatrix(c)),t.lookAt(St),l=t.aspect>1.9?52:58,l+=s*3+(e.nOn?3:0);else if(o)a=.12,St.set(0,1.02+f*d*.5,1.5).applyMatrix4(c),t.position.copy(St),St.set(bt.sx*10+u*d*2,1.02-.85+f*d*2,11.5).applyMatrix4(c),bt.sx=wn(bt.sx,e.st*.06,4,i),t.up.set(0,1,0),t.lookAt(St),l=56+s*9+(e.nOn?6:0);else if(n){bt.t+=i;let x=bt.t*.09+2.62+Math.sin(bt.t*.05)*.4,p=5.7;St.set(Math.sin(x)*p-.6,1.02+.35*Math.sin(bt.t*.13),Math.cos(x)*p).applyMatrix4(c),t.position.copy(St),t.up.set(0,1,0);let m=innerWidth>820;St.set(0,.62,0).applyMatrix4(c);let _=Zn(t.position.z-St.z,0,-(t.position.x-St.x)).normalize();St.addScaledVector(_,m?-1.5:0),t.lookAt(St),l=44,bt.init=!1}else if(Ne.done){bt.t+=i;let x=2.5+bt.t*.16;St.set(Math.sin(x)*6.4,1.35,Math.cos(x)*6.4).applyMatrix4(c),t.position.copy(St),t.up.set(0,1,0),St.set(0,.6,0).applyMatrix4(c),t.lookAt(St),l=48,bt.init=!1}else{let x=e.v>6?Math.atan2(e.vx,e.vz):e.h,p=e.h+Ge(um(x,e.h),-.5,.5)*.55;bt.init||(bt.h=p,bt.init=!0,bt.d=5.4),bt.h+=um(p,bt.h)*(1-Math.exp(-7.5*i)),bt.d=wn(bt.d,5.15+s*.75+(e.nOn?.75:0)-Ge(-e.ax*.02,0,.35),4,i);let m=Math.sin(bt.h),_=Math.cos(bt.h),S=xe.track.at(e.loc.s-bt.d,0,{}).y;t.position.set(e.x-m*bt.d+u*d,Math.max(e.y+1.72,S+1.45)+f*d,e.z-_*bt.d);let M=xe.track.at(e.loc.s+14,0,{}).y;t.up.set(0,1,0),St.set(e.x+m*7+u*d*2,Ut(e.y,M,.6)+.78+f*d*2,e.z+_*7),t.lookAt(St),t.rotateZ(Ge(-e.alat*.0011,-.03,.03)*-1),l=52+s*13+(e.nOn?9:0);let T=xe.track.locate(t.position.x,t.position.z,e.loc.i),y=(T.d>0?xe.track.bl:xe.track.br)[T.i]+xe.track.W-.25;if(Math.abs(T.d)>y){let v=Math.abs(T.d)-y,b=Math.sign(T.d);t.position.x-=xe.track.tz[T.i]*b*v,t.position.z+=xe.track.tx[T.i]*b*v}}innerWidth/innerHeight<1&&!n&&(l*=1.2),bt.fov=wn(bt.fov,l,bt.key===Xe.cam+Xe.state+Ne.done?5:99,i);let g=bt.key!==Xe.cam+Xe.state+Ne.done;return bt.key=Xe.cam+Xe.state+Ne.done,t.near=a,t.fov=bt.fov,t.updateProjectionMatrix(),t.updateMatrixWorld(!0),{inside:r,hood:o,cut:g}}var um=(i,e)=>{let t=i-e;for(;t>Math.PI;)t-=6.28318531;for(;t<-Math.PI;)t+=6.28318531;return t},A1=0;function vm(i){let e=xe.fx,t=xe.player,n=xe.mode,s=Math.random;A1+=i;let r=[.45,.7,1,1.35][xe.qi],o=[[xe.pc,t,1]];for(let a=0;a<xe.riv.length;a++){let l=xe.riv[a];Math.abs(l.prog-t.prog)<95&&o.push([xe.rc[a],l,.45])}for(let[a,l,c]of o){let h=l.v;if(h<4)continue;let u=a.mat.elements,f=l.vx,d=l.vz;for(let g of[1,-1]){let x=u[0]*g*.95+u[8]*-1.55+u[12],p=u[2]*g*.95+u[10]*-1.55+u[14],m=u[13];if(n.wet){let _=h*.55*r*c*i*n.rain**.5;for(let S=_+s();S>=1;S--)e.spawn(x+(s()-.5)*.3,m+.18,p+(s()-.5)*.3,f*.62+(s()-.5)*2.2+u[0]*g*.9,1.1+s()*2.1*h/60,d*.62+(s()-.5)*2.2+u[2]*g*.9,.42,3+h*.03,.55+s()*.55,.74,.78,.82,(n.night?.1:.17)*Ge(h/40,.2,1),0,.8,1.3);c===1&&s()<h*r*i*.6&&e.spawn(x,m+.2,p,f*.55+(s()-.5)*5,1.5+s()*3,d*.55+(s()-.5)*5,.018+s()*.02,0,.6,1.1,1.15,1.2,.5,1,9.8,.3)}else if(l===t){let _=$t(.13,.38,t.slip)+(t.brk>.6&&h>12&&t.thr<.1?.22:0)+(t.off&&!n.noDust?.5:0),S=_*30*r*i;for(let M=S+s();M>=1;M--)e.spawn(x+(s()-.5)*.3,m+.15,p+(s()-.5)*.3,f*.28+(s()-.5)*1.5,.5+s(),d*.28+(s()-.5)*1.5,.55,2.6,1.1+s()*.8,...t.off&&!n.noDust?[.4,.33,.22]:[.62,.61,.6],.26*_,0,-.25,1.4)}if(l===t){let _=t.off||n.wet?0:$t(.12,.32,t.slip)*.75+(t.brk>.8&&h>10&&t.ax<-11?.3:0);e.skid(g,x,m,p,u[0],u[2],.13,_>.04?_:0)}}}if(t.nOn&&Xe.state==="race")for(let a=0;a<2;a++){let l=a?1:-1,c=xe.pc.mat.elements;e.spawn(c[0]*l*.13+c[4]*.47+c[8]*-2.05+c[12],c[1]*l*.13+c[5]*.47+c[9]*-2.05+c[13],c[2]*l*.13+c[6]*.47+c[10]*-2.05+c[14],t.vx-c[8]*7,0,t.vz-c[10]*7,.26,-.9,.09,.7,2,6.5,.75,2,0,0)}}var of=0,ya=0,ba=0,Gc=[],af=0,R1=new we;function C1(){let i=xe.cam,e=xe.rcam,t=xe.player,n=xe.track.at(t.loc.s+8,0,{}),s=Zn(-n.tx*n.ty,1,-n.tz*n.ty).normalize(),r=Zn(n.x,n.y+.01,n.z),o=(d,g)=>{let x=s.dot(g?St.copy(d).sub(r):d);return d.clone().addScaledVector(s,-2*x)},a=i.matrixWorld.elements,l=o(Zn(a[12],a[13],a[14]),!0),c=o(Zn(a[0],a[1],a[2])).negate(),h=o(Zn(a[4],a[5],a[6])),u=o(Zn(a[8],a[9],a[10]));e.matrixAutoUpdate=!1,e.matrixWorldAutoUpdate=!1,e.matrixWorld.makeBasis(c,h,u).setPosition(l),e.matrixWorldInverse.copy(e.matrixWorld).invert(),e.projectionMatrix.copy(i.projectionMatrix);let f=e.projectionMatrix.elements;f[8]=-f[8],e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}function _m(i,e){let t=xe,n=t.cars,s=t.player,r=t.mode,o=t.Q;ba++,n.player.begin(),n.player.push(t.pc),n.player.end(),n.near.begin(),n.far.begin(),n.cast.begin();let a=t.cam.position;t.rc.forEach(y=>{let v=y.mat.elements;(Math.hypot(v[12]-a.x,v[14]-a.z)<[24,36,75,75][o.lvl]?n.near:n.far).push(y),n.cast.push(y)});let l=n.cast.n;n.cast.push(t.pc),n.cast.end(),n.near.end(),n.far.end(),[t.pc,...t.rc].forEach((y,v)=>n.blob.setMatrixAt(v,y.mat)),n.blob.instanceMatrix.needsUpdate=!0,n.uBrk.value=wn(n.uBrk.value,s.brk>.5&&s.v>18?1.6:0,s.brk>.5?1.2:.6,i);let h=n.player.parts;for(let y of["driver","suit","visor","cage","black","glass","paint","carbon","paint2","mirror","tow"])h[y]&&(h[y].visible=!e.inside&&!(e.hood&&y==="glass"));h.wiper&&(h.wiper.visible=!e.inside);for(let y of n.player.wh)y.visible=!e.inside;if(n.player.bm.opacity=$t(9,30,s.v)*.86,n.near.bm.opacity=.86,n.player.bl.visible=!e.inside&&s.v>8,t.cock.root.visible=e.inside,n.uCock.value=e.inside?1:0,ba%8===1)for(let y of t.sc.cull)y.m.visible=(y.x-a.x)**2+(y.z-a.z)**2<y.r*y.r;let u=t.light,f=Zn(Math.sin(s.h),0,Math.cos(s.h)),d=Zn(s.x,s.y,s.z).addScaledVector(f,o.shR*(e.inside||e.hood?.75:.55)),g=r.light,x=o.shR*2/o.shadow;u.target.position.copy(d),u.position.copy(d).addScaledVector(g,230),u.updateMatrixWorld();{let y=new Ke().lookAt(u.position,u.target.position,Zn(0,1,0)),v=y.clone().invert(),b=d.clone().applyMatrix4(v);b.x=Math.round(b.x/x)*x,b.y=Math.round(b.y/x)*x,b.applyMatrix4(y),u.position.add(b).sub(d),u.target.position.copy(b)}if(u.target.updateMatrixWorld(),t.spot){let y=t.pc.mat;t.spot.position.set(0,.75,2.1).applyMatrix4(y),t.spot.target.position.set(0,-.35,17).applyMatrix4(y),t.spot.target.updateMatrixWorld()}if(e.inside&&(t.cock.root.matrix.copy(t.pc.mat),t.cock.root.matrixWorldNeedsUpdate=!0,t.cock.cab.uDisp.value.copy(t.cock.dispPos).applyMatrix4(t.pc.mat),t.cock.wheel.rotation.z=-s.st*Ut(.95,.42,Ge(s.v/60,0,1)),t.cock.draw(I1(),performance.now())),rt.uCloud.value.z+=i*r.wind[0],rt.uCloud.value.w+=i*r.wind[1],t.fx.uV&&t.fx.uV.value.set(s.vx,0,s.vz),Pt.info.reset(),e.inside&&ba%o.mir===0){for(let I of n.cast.grp.children)I.count!==void 0&&I.layers.enable(2);let y=[];for(let I in n.cast.parts)y.push(n.cast.parts[I]),n.cast.parts[I].count=l;for(let I of n.cast.wh)I.count=l*4;let v=t.mcam;St.set(0,1.02,-1.3).applyMatrix4(t.pc.mat),v.position.copy(St),St.set(0,.75,-14).applyMatrix4(t.pc.mat),v.up.set(0,1,0),v.lookAt(St),v.updateMatrixWorld();let b=Pt.shadowMap.autoUpdate;Pt.shadowMap.autoUpdate=!1;let U=rt.uReflOn.value;rt.uReflOn.value=0,Pt.setRenderTarget(t.mrt),Pt.render(t.scene,v),rt.uReflOn.value=U,Pt.shadowMap.autoUpdate=b;for(let I of y)I.count=l+1;for(let I of n.cast.wh)I.count=(l+1)*4;for(let I of n.cast.grp.children)I.layers.disable(2)}if(t.rrt){C1();let y=Pt.shadowMap.autoUpdate;Pt.shadowMap.autoUpdate=!1,rt.uReflOn.value=0,Pt.setRenderTarget(t.rrt),Pt.render(t.scene,t.rcam),Pt.shadowMap.autoUpdate=y,rt.uReflOn.value=1}Pt.setRenderTarget(Sa.rt.main),Pt.render(t.scene,t.cam);let p=null;St.copy(rt.uSunDir.value).multiplyScalar(1e3).add(a).project(t.cam);let m=f.set(0,0,-1).applyQuaternion(t.cam.quaternion).dot(rt.uSunDir.value),_=0,S=0;if(m>.05){p=R1.set(St.x*.5+.5,St.y*.5+.5);let y=Math.max(Math.abs(St.x),Math.abs(St.y));_=r.flare*$t(1.55,.8,y),S=r.rays*$t(2.4,1,y);let v=.72+.28*Math.sin(rt.uTime.value*.21);_*=v*P1(p),S*=v}let M=Ge(s.v/75,0,1.2),T=Ge(i*60,.4,2.5);Sa.render(t.cam,{shutter:.72/T*(Xe.state==="menu"?.8:1),edge:(e.inside?.01:.018)*M*M+(s.nOn?.032:0),cy:.5,th:1.15,sun:p,flare:_*(e.inside?.7:1),rays:S,exp0:r.exp,blS:r.bloom,sat:r.sat,con:r.con,vig:r.vig,lift:r.lift,gain:r.gainC,drp:e.inside||e.hood?Ge(r.rain,0,1):0,hit:Ge(s.shake*.7,0,.6),dcut:e.inside?(1-t.cam.near/1.75)/(1-t.cam.near/t.cam.far):0,fade:1,spd:M+(s.nOn?.8:0),cut:e.cut||t.cutN-- >0,shp:o.lvl<2?.17:.12})}var fm=1,p2=new jo;function P1(i){return fm=wn(fm,i.x>-.1&&i.x<1.1&&i.y>-.1&&i.y<1.1?1:.6,6,.016)}function I1(){let i=xe.player,e=Ne,t=Math.abs(i.v);return{gear:i.gear===0?"W":String(i.gear),rpm:Ge(xa(t,Math.max(1,i.gear))+Math.random()*40,1500,8900),kmh:Math.round(t*3.6),last:Xi(e.last),best:Xi(e.best),lap:Math.min(e.lap,Ei)+"/"+Ei,pos:gm()+"/"+Ns,delta:e.gap!=null?"+"+Math.min(e.gap,99).toFixed(2)+" s":"prowadzisz",oil:112+Math.round(4*Math.sin(e.t*.05)),water:96+Math.round(3*Math.sin(e.t*.04+1)),fuel:(42.6-e.t*.045).toFixed(1),tf:Math.round((xe.mode.wet?64:88)+i.slip*30+Math.min(e.t*.05,6)),tr:Math.round((xe.mode.wet?66:91)+i.slip*40+Math.min(e.t*.05,6)),brk:i.brk,thr:i.thr,nitro:i.nitro,tc:i.slip>.12?"PRACUJE":"W\u0141.",map:{pts:xe.minimap.pts,cx:xe.minimap.cx,cz:xe.minimap.cz,scale:210/xe.minimap.sp*.62,cars:[...xe.riv.filter((n,s)=>s%2===0).map(n=>[n.x,n.z,0]),[i.x,i.z,1]]}}}var tn=Je("map").getContext("2d"),L1=0,lf=null,va=null,qi={},hs=(i,e)=>{e=String(e),qi[i]!==e&&(qi[i]=e,Je(i).textContent=e)},dm=(i,e)=>{e=e.toFixed(2),qi[i]!==e&&(qi[i]=e,Je(i).style.transform=`scaleX(${e})`)},pm=(i,e)=>{qi[i+"c"]!==e&&(qi[i+"c"]=e,Je(i).className=e)};function ym(){let i=xe.player,e=Ne,t=Math.abs(i.v),n=e.done?e.pos:gm();hs("hPos",n),hs("hOf","/"+Ns),hs("hLap",Math.min(e.lap,Ei)+"/"+Ei),hs("hPts",e.pts),hs("hT",Xi(e.lapT)),hs("hL",Xi(e.last)),hs("hB",Xi(e.best));let s=Xe.cam===2&&!e.done;if(qi.ck!==s&&(qi.ck=s,document.body.classList.toggle("kokpit",s)),!s){hs("hS",Math.round(t*3.6)),hs("hG",i.gear===0?"W":i.gear);let h=Ge((xa(t,Math.max(1,i.gear))-1400)/7300,0,1);dm("hR",h),pm("hR",h>.93?"r":""),dm("hN",i.nitro),pm("hN",i.nOn?"on":"")}let r=i.wrong>1;if(qi.wr!==r&&(qi.wr=r,Je("wrong").hidden=!r),(L1^=1)&&lf===xe)return;let o=xe.minimap,a=262/o.sp,l=h=>-(h-o.cx)*a+150,c=h=>-(h-o.cz)*a+150;if(lf!==xe){lf=xe,va=document.createElement("canvas"),va.width=va.height=300;let h=va.getContext("2d");h.lineJoin="round";for(let[u,f]of[[15,"rgba(8,9,11,.35)"],[12,"rgba(8,9,11,.8)"],[6,"#f1efe9"]])h.lineWidth=u,h.strokeStyle=f,h.beginPath(),o.pts.forEach((d,g)=>g?h.lineTo(l(d[0]),c(d[1])):h.moveTo(l(d[0]),c(d[1]))),h.closePath(),h.stroke();h.fillStyle="#c4261b",h.fillRect(l(xe.track.x[0])-9,c(xe.track.z[0])-2,18,4),xe.rc.forEach(u=>u.css="#"+u.color.clone().lerp(new Be(1,1,1),.18).getHexString())}tn.setTransform(1,0,0,1,0,0),tn.clearRect(0,0,300,300),tn.drawImage(va,0,0),tn.strokeStyle="#0b0c0e",tn.lineWidth=2,xe.riv.forEach((h,u)=>{tn.fillStyle=xe.rc[u].css,tn.beginPath(),tn.arc(l(h.x),c(h.z),8.5,0,7),tn.fill(),tn.stroke()}),tn.translate(l(i.x),c(i.z)),tn.rotate(-i.h),tn.fillStyle="#ffb84a",tn.lineWidth=2.5,tn.beginPath(),tn.moveTo(0,-16),tn.lineTo(11,11),tn.lineTo(0,6),tn.lineTo(-11,11),tn.closePath(),tn.fill(),tn.stroke()}var nr=[],cf=0;function N1(i){let e=Pt.getContext();for(;nr.length&&e.clientWaitSync(nr[0],0,0)!==e.TIMEOUT_EXPIRED;)e.deleteSync(nr.shift());if(nr.length<3)return cf=i,!1;if(i-cf>600){for(;nr.length;)e.deleteSync(nr.shift());return cf=i,!1}return!0}function D1(){let i=Pt.getContext(),e=i.fenceSync(i.SYNC_GPU_COMMANDS_COMPLETE,0);e&&nr.push(e),i.flush()}function Mm(i){if(requestAnimationFrame(Mm),xe&&Xe.state!=="load"&&!Et.hold&&N1(i))return;if(!xe||Xe.state==="load"){of=i;return}let e=(i-of)/1e3;if(of=i,!(e>0)||Et.hold)return;let t=e;e=Math.min(e,.1),Xe.state==="pause"&&(e=0);let n=1/120,s=Et.on?Et.speed:1;if(e>0){ya+=e*s;let c=0;for(;ya>=n&&c<Et.max;)uf(n),ya-=n,c++;c>=Et.max&&(ya=0),rt.uTime.value+=e}mf(e);let r=xm(Math.max(e,1e-4));e>0&&(vm(e),xe.fx.step(e,xe.player.y)),xe.fx.cars([xe.pc,...xe.rc],xe.mode,xe.cam.position,r.inside||r.hood),Xe.state!=="pause"||ba%10===0?(_m(Math.max(e,1/240),r),D1(),Et.fr=(Et.fr||0)+1,Et.ft&&Et.ft.push(performance.now())):ba++,Ma>0&&(Ma-=e,Ma<=0&&Je("msg").classList.remove("s")),af+=t,af>.05&&Xe.state==="race"&&(af=0,ym());let o=xe.player,a=null,l=1e9;for(let c of xe.riv){let h=Math.hypot(c.x-o.x,c.z-o.z);h<l&&(l=h,a=c)}if(mi.upd({active:Xe.state==="race",menu:Xe.state==="menu",rpm:xa(Math.abs(o.v),Math.max(1,o.gear)),thr:Ne.go?o.thr:zn.ArrowUp||zn.KeyW||us.G?.6:0,inside:r.inside,rv:a?Ge(a.v/80,0,1):0,rn:Ge(1-l/40,0,1),slip:Ge((o.slip-.08)*3+(o.brk>.7&&o.v>15?.18:0),0,1),v:Math.abs(o.v),rain:xe.mode.rain,nitro:o.nOn,rough:o.rough*.2}),Gc.push(t),Gc.length>=45){let c=[...Gc].sort((h,u)=>h-u)[22];if(Et.fps=1/c,Gc.length=0,Xe.auto&&!Et.fix&&Xe.state!=="pause"){let h=ni;Et.pm&&c>Et.pm*.96&&(Et.no=(Et.no||0)+1),Et.pm=0,c>1/52?(Et.no||0)<3&&(Et.pm=c,ni=Math.max(.6,ni*(c>1/40?.86:.93))):c<1/58&&ni<1&&(Et.up=(Et.up||0)+1)>6&&(ni=Math.min(1,ni*1.05),Et.up=0),h!==ni&&ro(!1)}}}Et.max=60;function U1(){let i=Je("modes");for(let e in Ps){let t=document.createElement("button");t.setAttribute("role","radio"),t.dataset.k=e,t.style.backgroundImage=`url(assets/m_${e}.webp${v1})`,t.innerHTML=`<span>${Ps[e].n}<small>${Ps[e].o}</small></span>`,t.onclick=()=>{Xe.mode=e,pi.set("mode",e),_a(),oo()},i.append(t)}ga.forEach((e,t)=>{let n=document.createElement("button");n.setAttribute("role","radio"),n.setAttribute("aria-label",e.n),n.style.background="#"+new Be(e.c).multiplyScalar(1.25).getHexString(),n.onclick=()=>{Xe.color=t,pi.set("color",t),xe&&xe.pc.color.setHex(e.c),_a()},Je("cols").append(n)}),Cc.forEach((e,t)=>{let n=document.createElement("button");n.setAttribute("role","radio"),n.textContent=e.n,n.onclick=()=>{Xe.q=t,ni=1,Et.no=0,pi.set("q",t),_a(),oo()},Je("qual").append(n)}),so.forEach((e,t)=>{let n=document.createElement("button");n.setAttribute("role","radio"),n.textContent=e.n,n.onclick=()=>{if(Xe.lv=t,pi.set("lv",t),xe&&Xe.state==="menu")for(let s of xe.riv)s.level(t);_a()},Je("lev").append(n)}),Je("yr").textContent=new Date().getFullYear(),Je("oAuto").checked=Xe.auto,Je("oAuto").onchange=e=>{Xe.auto=e.target.checked,pi.set("auto",Xe.auto),ni=1,ro(!1)},Je("oSnd").checked=Xe.snd,mi.on=Xe.snd,Je("oSnd").onchange=e=>{Xe.snd=e.target.checked,pi.set("snd",Xe.snd),mi.on!==Xe.snd&&mi.toggle()},Je("oTilt").onchange=e=>b1(e.target.checked),Je("go").onclick=bm,Je("pGo").onclick=()=>ao(!1),Je("pRe").onclick=Je("fRe").onclick=gf,Je("pMe").onclick=Je("fMe").onclick=Sm,Je("bCam").onclick=xf,Je("bPause").onclick=()=>ao(!0),df&&document.body.classList.add("touch"),_a()}function _a(){for(let i of Je("modes").children)i.setAttribute("aria-checked",i.dataset.k===Xe.mode);[...Je("cols").children].forEach((i,e)=>i.setAttribute("aria-checked",e===Xe.color)),[...Je("qual").children].forEach((i,e)=>i.setAttribute("aria-checked",e===Xe.q)),Je("colN").textContent=ga[Xe.color].n,[...Je("lev").children].forEach((i,e)=>i.setAttribute("aria-checked",e===Xe.lv)),Je("levN").textContent=so[Xe.lv].o}var Wc=null;function oo(){let i=Xe.mode;return Wc=y1(i,e=>{Je("loadB").style.transform=`scaleX(${e})`}).catch(e=>(e.abort||F1(e),null)),Wc}function F1(i){console.error(i),Je("err").hidden=!1,Je("errT").textContent="Szczeg\xF3\u0142y: "+(i.message||i)+". Od\u015Bwie\u017C stron\u0119; je\u015Bli to nie pomo\u017Ce, wybierz ni\u017Csz\u0105 jako\u015B\u0107 grafiki."}async function bm(){if(mi.start(),df&&!Et.on)try{await document.documentElement.requestFullscreen?.({navigationUI:"hide"}),await screen.orientation?.lock?.("landscape")}catch{}Je("menu").hidden=!0,(!xe||xe.modeKey!==Xe.mode||xe.qi!==Xe.q)&&(Je("load").hidden=!1,Je("loadT").textContent="Wczytywanie: "+Ps[Xe.mode].n,await(Wc&&hf?Wc:oo())||await oo(),Je("load").hidden=!0),gf()}function gf(){Je("fin").hidden=Je("pause").hidden=!0,pf(),bt.init=!1,Ne.cd=4.2,Xe.state="race",xe.cutN=4;for(let i in xe.fx.sk.last)xe.fx.sk.last[i]=null;xe.fx.sk.a.fill(0),xe.fx.sk.g.attributes.aA.needsUpdate=!0,Je("hud").hidden=!1,Je("touch").hidden=!document.body.classList.contains("touch"),Je("msg").classList.remove("s"),document.activeElement?.blur?.(),ya=0}function ao(i){if(!(i&&Xe.state!=="race"||i&&Ne.done||!i&&Xe.state!=="pause"))if(Xe.state=i?"pause":"race",Je("pause").hidden=!i,i){for(let e in us)us[e]=0;Je("pGo").focus()}else document.activeElement?.blur?.()}function Sm(){Je("fin").hidden=Je("pause").hidden=!0,Je("hud").hidden=Je("touch").hidden=!0,Je("menu").hidden=!1,Xe.state="menu",pf(),Ne.go=!0,bt.t=0,xe.cutN=4}function xf(){Xe.cam=(Xe.cam+1)%3,ir(["Kamera za autem","Kamera na masce","Kokpit"][Xe.cam]),xe.cutN=2}new URLSearchParams(location.search).has("test")&&(Et.on=!0,window.__gra={T:Et,S:Xe,race:Ne,G:rt,get W(){return xe},get size(){return Vc},get dyn(){return ni},set dyn(i){ni=i,ro(!1)},bg:oo,startRace:bm,restart:gf,toMenu:Sm,nextCam:xf,resize:ro,tiltSteer:mm,renderer:Pt,post:Sa,gpu:Ls,inp:Wi,cs:bt,stepOnce(i){uf(i)},frame(i=1/60){rt.uTime.value+=i;let e=Math.round(i*120);for(let n=0;n<e;n++)uf(1/120);mf(i);let t=xm(i);vm(i),xe.fx.step(i,xe.player.y),xe.fx.cars([xe.pc,...xe.rc],xe.mode,xe.cam.position,t.inside||t.hood),_m(i,t),ym()}});U1();Xe.mode&&oo().then(()=>{});requestAnimationFrame(Mm);export{mm as tiltSteer};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
