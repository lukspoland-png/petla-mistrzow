var pd=0,wh=1,md=2;var Os=1,gd=2,Rr=3,bi=0,fn=1,Kn=2,Bs=0,Cr=1,Th=2,Eh=3,Ah=4,Bo=5;var zs=100,xd=101,vd=102,_d=103,yd=104,zo=200,Pr=201,Md=202,bd=203,Ir=204,Lr=205,Sd=206,wd=207,Td=208,Ed=209,Ad=210,Rd=211,Cd=212,Pd=213,Id=214,Va=0,Wa=1,qa=2,ss=3,Xa=4,Ya=5,Za=6,Ka=7,Rh=0,Ld=1,Nd=2,Jn=0,Ch=1,Ph=2,Ih=3,Lh=4,Nh=5,Dh=6,Uh=7,lh="attached",Dd="detached",Fh=300,Yi=301,us=302,ko=303,Ho=304,Yn=1e3,Cn=1001,lr=1002,Ot=1003,Nr=1004;var Go=1005;var Ct=1006,_l=1007;var $n=1008;var Dn=1009,Oh=1010,Bh=1011,Dr=1012,yl=1013,Hn=1014,Mn=1015,dn=1016,Ml=1017,bl=1018,ks=1020,zh=35902,kh=35899,Hh=1021,Gh=1022,jn=1023,Zn=1026,Si=1027,Sl=1028,wl=1029,fs=1030,Tl=1031;var El=1033,Vo=33776,Wo=33777,qo=33778,Xo=33779,Al=35840,Rl=35841,Cl=35842,Pl=35843,Il=36196,Ll=37492,Nl=37496,Dl=37488,Ul=37489,Yo=37490,Fl=37491,Ol=37808,Bl=37809,zl=37810,kl=37811,Hl=37812,Gl=37813,Vl=37814,Wl=37815,ql=37816,Xl=37817,Yl=37818,Zl=37819,Kl=37820,Jl=37821,$l=36492,jl=36494,Ql=36495,ec=36283,tc=36284,Zo=36285,nc=36286;var Ts=2300,Es=2301,Ha=2302,ch=2303,hh=2400,uh=2401,fh=2402,Ud=2500;var Vh=0,Ko=1,Ur=2,Fd=3200;var ic=0,Od=1,Zi="",Vt="srgb",En="srgb-linear",lo="linear",Rt="srgb";var Ga=7680;var Bd=519,zd=512,kd=513,Hd=514,Wh=515,Gd=516,Vd=517,qh=518,Xh=519,Yh=35044,Gn=35048;var Zh="300 es",qn=2e3,cr=2001;function _m(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var ym={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(ym.Float16Array=Float16Array);function Mm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function hr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Wd(){let i=hr("canvas");return i.style.display="block",i}var xf={},ur=null;function co(...i){let e="THREE."+i.shift();ur?ur("log",e,...i):console.log(e,...i)}function qd(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function et(...i){i=qd(i);let e="THREE."+i.shift();if(ur)ur("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function rt(...i){i=qd(i);let e="THREE."+i.shift();if(ur)ur("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Xn(...i){let e=i.join(" ");e in xf||(xf[e]=!0,et(...i))}function Xd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Yd={[Va]:Va,[qa]:Za,[Xa]:Xa,[ss]:Ya,[Wa]:Wa,[Za]:qa,[Ka]:Ka,[Ya]:ss},gi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},_n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],vf=1234567,so=Math.PI/180,As=180/Math.PI;function ci(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(_n[i&255]+_n[i>>8&255]+_n[i>>16&255]+_n[i>>24&255]+"-"+_n[e&255]+_n[e>>8&255]+"-"+_n[e>>16&15|64]+_n[e>>24&255]+"-"+_n[t&63|128]+_n[t>>8&255]+"-"+_n[t>>16&255]+_n[t>>24&255]+_n[n&255]+_n[n>>8&255]+_n[n>>16&255]+_n[n>>24&255]).toLowerCase()}function ut(i,e,t){return Math.max(e,Math.min(t,i))}function Kh(i,e){return(i%e+e)%e}function bm(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Sm(i,e,t){return i!==e?(t-i)/(e-i):0}function ro(i,e,t){return(1-t)*i+t*e}function wm(i,e,t,n){return ro(i,e,1-Math.exp(-t*n))}function Tm(i,e=1){return e-Math.abs(Kh(i,e*2)-e)}function Em(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Am(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Rm(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Cm(i,e){return i+Math.random()*(e-i)}function Pm(i){return i*(.5-Math.random())}function Im(i){i!==void 0&&(vf=i);let e=vf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Lm(i){return i*so}function Nm(i){return i*As}function Dm(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Um(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Jo(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Fm(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),p=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*u,l*f,a*c);break;case"YZY":i.set(l*f,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*f,a*h,a*c);break;case"XZX":i.set(a*h,l*p,l*d,a*c);break;case"YXY":i.set(l*d,a*h,l*p,a*c);break;case"ZYZ":i.set(l*p,l*d,a*h,a*c);break;default:et("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function sc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Jh(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=sc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function $h(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=sc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var rc={DEG2RAD:so,RAD2DEG:As,generateUUID:ci,clamp:ut,euclideanModulo:Kh,mapLinear:bm,inverseLerp:Sm,lerp:ro,damp:wm,pingpong:Tm,smoothstep:Em,smootherstep:Am,randInt:Rm,randFloat:Cm,randFloatSpread:Pm,seededRandom:Im,degToRad:Lm,radToDeg:Nm,isPowerOfTwo:Dm,ceilPowerOfTwo:Um,floorPowerOfTwo:Jo,setQuaternionFromProperEuler:Fm,normalize:$h,denormalize:Jh},Me=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},$t=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],p=r[o+2],v=r[o+3];if(u!==v||l!==f||c!==d||h!==p){let m=l*f+c*d+h*p+u*v;m<0&&(f=-f,d=-d,p=-p,v=-v,m=-m);let g=1-a;if(m<.9995){let _=Math.acos(m),b=Math.sin(_);g=Math.sin(g*_)/b,a=Math.sin(a*_)/b,l=l*g+f*a,c=c*g+d*a,h=h*g+p*a,u=u*g+v*a}else{l=l*g+f*a,c=c*g+d*a,h=h*g+p*a,u=u*g+v*a;let _=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=_,c*=_,h*=_,u*=_}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return e[t]=a*p+h*u+l*d-c*f,e[t+1]=l*p+h*f+c*u-a*d,e[t+2]=c*p+h*d+a*f-l*u,e[t+3]=h*p-a*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),f=l(n/2),d=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"YZX":this._x=f*h*u+c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u-f*d*p;break;case"XZY":this._x=f*h*u-c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u+f*d*p;break;default:et("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ut(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(_f.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(_f.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Nc.copy(this).projectOnVector(e),this.sub(Nc)}reflect(e){return this.sub(Nc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Nc=new O,_f=new $t,lt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],v=s[0],m=s[3],g=s[6],_=s[1],b=s[4],y=s[7],E=s[2],M=s[5],x=s[8];return r[0]=o*v+a*_+l*E,r[3]=o*m+a*b+l*M,r[6]=o*g+a*y+l*x,r[1]=c*v+h*_+u*E,r[4]=c*m+h*b+u*M,r[7]=c*g+h*y+u*x,r[2]=f*v+d*_+p*E,r[5]=f*m+d*b+p*M,r[8]=f*g+d*y+p*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,p=t*u+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return e[0]=u*v,e[1]=(s*c-h*n)*v,e[2]=(a*n-s*o)*v,e[3]=f*v,e[4]=(h*t-s*l)*v,e[5]=(s*r-a*t)*v,e[6]=d*v,e[7]=(n*l-c*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Xn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Dc.makeScale(e,t)),this}rotate(e){return Xn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Dc.makeRotation(-e)),this}translate(e,t){return Xn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Dc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Dc=new lt,yf=new lt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Mf=new lt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Om(){let i={enabled:!0,workingColorSpace:En,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Rt&&(s.r=Bi(s.r),s.g=Bi(s.g),s.b=Bi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Rt&&(s.r=ar(s.r),s.g=ar(s.g),s.b=ar(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Zi?lo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[En]:{primaries:e,whitePoint:n,transfer:lo,toXYZ:yf,fromXYZ:Mf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Vt},outputColorSpaceConfig:{drawingBufferColorSpace:Vt}},[Vt]:{primaries:e,whitePoint:n,transfer:Rt,toXYZ:yf,fromXYZ:Mf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Vt}}}),i}var pt=Om();function Bi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ar(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ys,Ja=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ys===void 0&&(Ys=hr("canvas")),Ys.width=e.width,Ys.height=e.height;let s=Ys.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ys}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=hr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Bi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Bi(t[n]/255)*255):t[n]=Bi(t[n]);return{data:t,width:e.width,height:e.height}}else return et("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Bm=0,fr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Bm++}),this.uuid=ci(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Uc(s[o].image)):r.push(Uc(s[o]))}else r=Uc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Uc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ja.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(et("Texture: Unable to serialize Texture."),{})}var zm=0,Fc=new O,tn=class i extends gi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Cn,s=Cn,r=Ct,o=$n,a=jn,l=Dn,c=i.DEFAULT_ANISOTROPY,h=Zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zm++}),this.uuid=ci(),this.name="",this.source=new fr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Me(0,0),this.repeat=new Me(1,1),this.center=new Me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new lt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Fc).x}get height(){return this.source.getSize(Fc).y}get depth(){return this.source.getSize(Fc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){et(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){et(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Fh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Yn:e.x=e.x-Math.floor(e.x);break;case Cn:e.x=e.x<0?0:1;break;case lr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Yn:e.y=e.y-Math.floor(e.y);break;case Cn:e.y=e.y<0?0:1;break;case lr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};tn.DEFAULT_IMAGE=null;tn.DEFAULT_MAPPING=Fh;tn.DEFAULT_ANISOTROPY=1;var Mt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ut(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],p=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,y=(d+1)/2,E=(g+1)/2,M=(h+f)/4,x=(u+v)/4,S=(p+m)/4;return b>y&&b>E?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=M/n,r=x/n):y>E?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=M/s,r=S/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=x/r,s=S/r),this.set(n,s,r,t),this}let _=Math.sqrt((m-p)*(m-p)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(m-p)/_,this.y=(u-v)/_,this.z=(f-h)/_,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this.w=ut(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this.w=ut(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},$a=class extends gi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ct,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Mt(0,0,e,t),this.scissorTest=!1,this.viewport=new Mt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new tn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Ct,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new fr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},nn=class extends $a{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ho=class extends tn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ot,this.minFilter=Ot,this.wrapR=Cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ja=class extends tn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ot,this.minFilter=Ot,this.wrapR=Cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ye=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,l,c,h,u,f,d,p,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,u,f,d,p,v,m)}set(e,t,n,s,r,o,a,l,c,h,u,f,d,p,v,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=f,g[3]=d,g[7]=p,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Zs.setFromMatrixColumn(e,0).length(),r=1/Zs.setFromMatrixColumn(e,1).length(),o=1/Zs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,p=a*h,v=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+p*c,t[5]=f-v*c,t[9]=-a*l,t[2]=v-f*c,t[6]=p+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,p=c*h,v=c*u;t[0]=f+v*a,t[4]=p*a-d,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-p,t[6]=v+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,p=c*h,v=c*u;t[0]=f-v*a,t[4]=-o*u,t[8]=p+d*a,t[1]=d+p*a,t[5]=o*h,t[9]=v-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,d=o*u,p=a*h,v=a*u;t[0]=l*h,t[4]=p*c-d,t[8]=f*c+v,t[1]=l*u,t[5]=v*c+f,t[9]=d*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,p=a*l,v=a*c;t[0]=l*h,t[4]=v-f*u,t[8]=p*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*u+p,t[10]=f-v*u}else if(e.order==="XZY"){let f=o*l,d=o*c,p=a*l,v=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+v,t[5]=o*h,t[9]=d*u-p,t[2]=p*u-d,t[6]=a*h,t[10]=v*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(km,e,Hm)}lookAt(e,t,n){let s=this.elements;return Fn.subVectors(e,t),Fn.lengthSq()===0&&(Fn.z=1),Fn.normalize(),Qi.crossVectors(n,Fn),Qi.lengthSq()===0&&(Math.abs(n.z)===1?Fn.x+=1e-4:Fn.z+=1e-4,Fn.normalize(),Qi.crossVectors(n,Fn)),Qi.normalize(),ca.crossVectors(Fn,Qi),s[0]=Qi.x,s[4]=ca.x,s[8]=Fn.x,s[1]=Qi.y,s[5]=ca.y,s[9]=Fn.y,s[2]=Qi.z,s[6]=ca.z,s[10]=Fn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],v=n[6],m=n[10],g=n[14],_=n[3],b=n[7],y=n[11],E=n[15],M=s[0],x=s[4],S=s[8],L=s[12],R=s[1],z=s[5],F=s[9],P=s[13],Y=s[2],$=s[6],J=s[10],V=s[14],C=s[3],B=s[7],q=s[11],ee=s[15];return r[0]=o*M+a*R+l*Y+c*C,r[4]=o*x+a*z+l*$+c*B,r[8]=o*S+a*F+l*J+c*q,r[12]=o*L+a*P+l*V+c*ee,r[1]=h*M+u*R+f*Y+d*C,r[5]=h*x+u*z+f*$+d*B,r[9]=h*S+u*F+f*J+d*q,r[13]=h*L+u*P+f*V+d*ee,r[2]=p*M+v*R+m*Y+g*C,r[6]=p*x+v*z+m*$+g*B,r[10]=p*S+v*F+m*J+g*q,r[14]=p*L+v*P+m*V+g*ee,r[3]=_*M+b*R+y*Y+E*C,r[7]=_*x+b*z+y*$+E*B,r[11]=_*S+b*F+y*J+E*q,r[15]=_*L+b*P+y*V+E*ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],p=e[3],v=e[7],m=e[11],g=e[15],_=l*d-c*f,b=a*d-c*u,y=a*f-l*u,E=o*d-c*h,M=o*f-l*h,x=o*u-a*h;return t*(v*_-m*b+g*y)-n*(p*_-m*E+g*M)+s*(p*b-v*E+g*x)-r*(p*y-v*M+m*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],p=e[12],v=e[13],m=e[14],g=e[15],_=t*a-n*o,b=t*l-s*o,y=t*c-r*o,E=n*l-s*a,M=n*c-r*a,x=s*c-r*l,S=h*v-u*p,L=h*m-f*p,R=h*g-d*p,z=u*m-f*v,F=u*g-d*v,P=f*g-d*m,Y=_*P-b*F+y*z+E*R-M*L+x*S;if(Y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let $=1/Y;return e[0]=(a*P-l*F+c*z)*$,e[1]=(s*F-n*P-r*z)*$,e[2]=(v*x-m*M+g*E)*$,e[3]=(f*M-u*x-d*E)*$,e[4]=(l*R-o*P-c*L)*$,e[5]=(t*P-s*R+r*L)*$,e[6]=(m*y-p*x-g*b)*$,e[7]=(h*x-f*y+d*b)*$,e[8]=(o*F-a*R+c*S)*$,e[9]=(n*R-t*F-r*S)*$,e[10]=(p*M-v*y+g*_)*$,e[11]=(u*y-h*M-d*_)*$,e[12]=(a*L-o*z-l*S)*$,e[13]=(t*z-n*L+s*S)*$,e[14]=(v*b-p*E-m*_)*$,e[15]=(h*E-u*b+f*_)*$,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,p=r*u,v=o*h,m=o*u,g=a*u,_=l*c,b=l*h,y=l*u,E=n.x,M=n.y,x=n.z;return s[0]=(1-(v+g))*E,s[1]=(d+y)*E,s[2]=(p-b)*E,s[3]=0,s[4]=(d-y)*M,s[5]=(1-(f+g))*M,s[6]=(m+_)*M,s[7]=0,s[8]=(p+b)*x,s[9]=(m-_)*x,s[10]=(1-(f+v))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Zs.set(s[0],s[1],s[2]).length(),a=Zs.set(s[4],s[5],s[6]).length(),l=Zs.set(s[8],s[9],s[10]).length();r<0&&(o=-o),ii.copy(this);let c=1/o,h=1/a,u=1/l;return ii.elements[0]*=c,ii.elements[1]*=c,ii.elements[2]*=c,ii.elements[4]*=h,ii.elements[5]*=h,ii.elements[6]*=h,ii.elements[8]*=u,ii.elements[9]*=u,ii.elements[10]*=u,t.setFromRotationMatrix(ii),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=qn,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),p,v;if(l)p=r/(o-r),v=o*r/(o-r);else if(a===qn)p=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===cr)p=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=qn,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),p,v;if(l)p=1/(o-r),v=o/(o-r);else if(a===qn)p=-2/(o-r),v=-(o+r)/(o-r);else if(a===cr)p=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Zs=new O,ii=new Ye,km=new O(0,0,0),Hm=new O(1,1,1),Qi=new O,ca=new O,Fn=new O,bf=new Ye,Sf=new $t,cn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(ut(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ut(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ut(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ut(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ut(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ut(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:et("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return bf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(bf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Sf.setFromEuler(this),this.setFromQuaternion(Sf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};cn.DEFAULT_ORDER="XYZ";var dr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Gm=0,wf=new O,Ks=new $t,Li=new Ye,ha=new O,Yr=new O,Vm=new O,Wm=new $t,Tf=new O(1,0,0),Ef=new O(0,1,0),Af=new O(0,0,1),Rf={type:"added"},qm={type:"removed"},Js={type:"childadded",child:null},Oc={type:"childremoved",child:null},Bc=!0,zc=!0,Xt=class i extends gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gm++}),this.uuid=ci(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new O,t=new cn,n=new $t,s=new O(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ye},normalMatrix:{value:new lt}}),this.matrix=new Ye,this.matrixWorld=new Ye,this.matrixAutoUpdate=Bc,this.matrixWorldAutoUpdate=zc,this.matrixWorldNeedsUpdate=!1,this.layers=new dr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ks.setFromAxisAngle(e,t),this.quaternion.multiply(Ks),this}rotateOnWorldAxis(e,t){return Ks.setFromAxisAngle(e,t),this.quaternion.premultiply(Ks),this}rotateX(e){return this.rotateOnAxis(Tf,e)}rotateY(e){return this.rotateOnAxis(Ef,e)}rotateZ(e){return this.rotateOnAxis(Af,e)}translateOnAxis(e,t){return wf.copy(e).applyQuaternion(this.quaternion),this.position.add(wf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Tf,e)}translateY(e){return this.translateOnAxis(Ef,e)}translateZ(e){return this.translateOnAxis(Af,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Li.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ha.copy(e):ha.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Yr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Li.lookAt(Yr,ha,this.up):Li.lookAt(ha,Yr,this.up),this.quaternion.setFromRotationMatrix(Li),s&&(Li.extractRotation(s.matrixWorld),Ks.setFromRotationMatrix(Li),this.quaternion.premultiply(Ks.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(rt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Rf),Js.child=e,this.dispatchEvent(Js),Js.child=null):rt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(qm),Oc.child=e,this.dispatchEvent(Oc),Oc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Li.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Li.multiply(e.parent.matrixWorld)),e.applyMatrix4(Li),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Rf),Js.child=e,this.dispatchEvent(Js),Js.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yr,e,Vm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yr,Wm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Xn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Bc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Xn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Bc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Xn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),zc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Xn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),zc=e}};Xt.DEFAULT_UP=new O(0,1,0);var Nt=class extends Xt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Xm={type:"move"},pr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Nt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Nt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Nt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,n),g=this._getHandJoint(c,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Xm)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Nt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Zd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},si={h:0,s:0,l:0},ys={h:0,s:0,l:0};function kc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Oe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Vt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,pt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=pt.workingColorSpace){return this.r=e,this.g=t,this.b=n,pt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=pt.workingColorSpace){if(e=Kh(e,1),t=ut(t,0,1),n=ut(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=kc(o,r,e+1/3),this.g=kc(o,r,e),this.b=kc(o,r,e-1/3)}return pt.colorSpaceToWorking(this,s),this}setStyle(e,t=Vt){function n(r){r!==void 0&&parseFloat(r)<1&&et("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:et("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);et("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Vt){let n=Zd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):et("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Bi(e.r),this.g=Bi(e.g),this.b=Bi(e.b),this}copyLinearToSRGB(e){return this.r=ar(e.r),this.g=ar(e.g),this.b=ar(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Vt){return pt.workingToColorSpace(yn.copy(this),e),Math.round(ut(yn.r*255,0,255))*65536+Math.round(ut(yn.g*255,0,255))*256+Math.round(ut(yn.b*255,0,255))}getHexString(e=Vt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=pt.workingColorSpace){pt.workingToColorSpace(yn.copy(this),t);let n=yn.r,s=yn.g,r=yn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=pt.workingColorSpace){return pt.workingToColorSpace(yn.copy(this),t),e.r=yn.r,e.g=yn.g,e.b=yn.b,e}getStyle(e=Vt){pt.workingToColorSpace(yn.copy(this),e);let t=yn.r,n=yn.g,s=yn.b;return e!==Vt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(si),this.setHSL(si.h+e,si.s+t,si.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(si),e.getHSL(ys),si.s===0&&(si.h=ys.h),ys.s===0&&(ys.h=si.h);let n=ro(si.h,ys.h,t),s=ro(si.s,ys.s,t),r=ro(si.l,ys.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},yn=new Oe;Oe.NAMES=Zd;var zi=class extends Xt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new cn,this.environmentIntensity=1,this.environmentRotation=new cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ri=new O,Ni=new O,Hc=new O,Di=new O,$s=new O,js=new O,Cf=new O,Gc=new O,Vc=new O,Wc=new O,qc=new Mt,Xc=new Mt,Yc=new Mt,uo=class i{constructor(e=new O,t=new O,n=new O){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ri.subVectors(e,t),s.cross(ri);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ri.subVectors(s,t),Ni.subVectors(n,t),Hc.subVectors(e,t);let o=ri.dot(ri),a=ri.dot(Ni),l=ri.dot(Hc),c=Ni.dot(Ni),h=Ni.dot(Hc),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,p=(o*h-a*l)*f;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Di)===null?!1:Di.x>=0&&Di.y>=0&&Di.x+Di.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Di)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Di.x),l.addScaledVector(o,Di.y),l.addScaledVector(a,Di.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return qc.setScalar(0),Xc.setScalar(0),Yc.setScalar(0),qc.fromBufferAttribute(e,t),Xc.fromBufferAttribute(e,n),Yc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(qc,r.x),o.addScaledVector(Xc,r.y),o.addScaledVector(Yc,r.z),o}static isFrontFacing(e,t,n,s){return ri.subVectors(n,t),Ni.subVectors(e,t),ri.cross(Ni).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ri.subVectors(this.c,this.b),Ni.subVectors(this.a,this.b),ri.cross(Ni).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;$s.subVectors(s,n),js.subVectors(r,n),Gc.subVectors(e,n);let l=$s.dot(Gc),c=js.dot(Gc);if(l<=0&&c<=0)return t.copy(n);Vc.subVectors(e,s);let h=$s.dot(Vc),u=js.dot(Vc);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(n).addScaledVector($s,o);Wc.subVectors(e,r);let d=$s.dot(Wc),p=js.dot(Wc);if(p>=0&&d<=p)return t.copy(r);let v=d*c-l*p;if(v<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(js,a);let m=h*p-d*u;if(m<=0&&u-h>=0&&d-p>=0)return Cf.subVectors(r,s),a=(u-h)/(u-h+(d-p)),t.copy(s).addScaledVector(Cf,a);let g=1/(m+v+f);return o=v*g,a=f*g,t.copy(n).addScaledVector($s,o).addScaledVector(js,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Bn=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(oi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(oi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=oi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,oi):oi.fromBufferAttribute(r,o),oi.applyMatrix4(e.matrixWorld),this.expandByPoint(oi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ua.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ua.copy(n.boundingBox)),ua.applyMatrix4(e.matrixWorld),this.union(ua)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,oi),oi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Zr),fa.subVectors(this.max,Zr),Qs.subVectors(e.a,Zr),er.subVectors(e.b,Zr),tr.subVectors(e.c,Zr),!Zc(Ym,Qs,er,tr,fa)))return!1;es.subVectors(er,Qs),ts.subVectors(tr,er),Ms.subVectors(Qs,tr);let t=[0,-es.z,es.y,0,-ts.z,ts.y,0,-Ms.z,Ms.y,es.z,0,-es.x,ts.z,0,-ts.x,Ms.z,0,-Ms.x,-es.y,es.x,0,-ts.y,ts.x,0,-Ms.y,Ms.x,0];return Zc(t,Qs,er,tr,fa)?(da.crossVectors(es,ts),t=[da.x,da.y,da.z],Zc(t,Qs,er,tr,fa)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,oi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(oi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ui),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ui=[new O,new O,new O,new O,new O,new O,new O,new O],oi=new O,ua=new Bn,Qs=new O,er=new O,tr=new O,es=new O,ts=new O,Ms=new O,Zr=new O,fa=new O,da=new O,bs=new O,Ym=[1,0,0,0,1,0,0,0,1];function Zc(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){bs.fromArray(i,r);let a=s.x*Math.abs(bs.x)+s.y*Math.abs(bs.y)+s.z*Math.abs(bs.z),l=e.dot(bs),c=t.dot(bs),h=n.dot(bs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Qt=new O,pa=new Me,Zm=0,yt=class extends gi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Zm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Yh,this.updateRanges=[],this.gpuType=Mn,this.version=0,this._normalizationScale=e!==void 0?sc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)pa.fromBufferAttribute(this,t),pa.applyMatrix3(e),this.setXY(t,pa.x,pa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix3(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix4(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyNormalMatrix(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.transformDirection(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Jh(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):$h(e,this.array)}};var mr=class extends yt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var gr=class extends yt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ft=class extends yt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Km=new Bn,Kr=new O,Kc=new O,Pn=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Km.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Kr.subVectors(e,this.center);let t=Kr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Kr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Kc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Kr.copy(e.center).add(Kc)),this.expandByPoint(Kr.copy(e.center).sub(Kc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Jm=0,Wn=new Ye,Jc=new Xt,nr=new O,On=new Bn,Jr=new Bn,fi=new O,ma=new O,ga=new O,wt=class i extends gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Jm++}),this.uuid=ci(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(_m(e)?gr:mr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new lt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Wn.makeRotationFromQuaternion(e),this.applyMatrix4(Wn),this}rotateX(e){return Wn.makeRotationX(e),this.applyMatrix4(Wn),this}rotateY(e){return Wn.makeRotationY(e),this.applyMatrix4(Wn),this}rotateZ(e){return Wn.makeRotationZ(e),this.applyMatrix4(Wn),this}translate(e,t,n){return Wn.makeTranslation(e,t,n),this.applyMatrix4(Wn),this}scale(e,t,n){return Wn.makeScale(e,t,n),this.applyMatrix4(Wn),this}lookAt(e){return Jc.lookAt(e),Jc.updateMatrix(),this.applyMatrix4(Jc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(nr).negate(),this.translate(nr.x,nr.y,nr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ft(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&et("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){rt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];On.setFromBufferAttribute(r),this.morphTargetsRelative?(ma.addVectors(this.boundingBox.min,On.min),ga.addVectors(this.boundingBox.max,On.max),this.boundingBox.expandByPoint(ma),this.boundingBox.expandByPoint(ga)):(this.boundingBox.expandByPoint(On.min),this.boundingBox.expandByPoint(On.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&rt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Pn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){rt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let n=this.boundingSphere.center;if(On.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Jr.setFromBufferAttribute(a),this.morphTargetsRelative?(ma.addVectors(On.min,Jr.min),ga.addVectors(On.max,Jr.max),On.expandByPoint(ma),On.expandByPoint(ga)):(On.expandByPoint(Jr.min),On.expandByPoint(Jr.max))}On.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)fi.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(fi));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)fi.fromBufferAttribute(a,c),l&&(nr.fromBufferAttribute(e,c),fi.add(nr)),s=Math.max(s,n.distanceToSquared(fi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&rt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){rt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new yt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let L=0;L<n.count;L++)a[L]=new O,l[L]=new O;let h=new O,u=new O,f=new O,d=new Me,p=new Me,v=new Me,m=new O,g=new O;function _(L,R,z){c[L]=c[R]=c[z]=1,h.fromBufferAttribute(n,L),u.fromBufferAttribute(n,R),f.fromBufferAttribute(n,z),d.fromBufferAttribute(r,L),p.fromBufferAttribute(r,R),v.fromBufferAttribute(r,z),u.sub(h),f.sub(h),p.sub(d),v.sub(d);let F=1/(p.x*v.y-v.x*p.y);isFinite(F)&&(m.copy(u).multiplyScalar(v.y).addScaledVector(f,-p.y).multiplyScalar(F),g.copy(f).multiplyScalar(p.x).addScaledVector(u,-v.x).multiplyScalar(F),a[L].add(m),a[R].add(m),a[z].add(m),l[L].add(g),l[R].add(g),l[z].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let L=0,R=b.length;L<R;++L){let z=b[L],F=z.start,P=z.count;for(let Y=F,$=Math.min(e.count,F+P);Y<$;Y+=3)_(e.getX(Y+0),e.getX(Y+1),e.getX(Y+2))}let y=new O,E=new O,M=new O,x=new O;function S(L){M.fromBufferAttribute(s,L),x.copy(M);let R=a[L];y.copy(R),y.sub(M.multiplyScalar(M.dot(R))).normalize(),y.lengthSq()===0&&(Math.abs(x.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(x,y).normalize()),E.crossVectors(x,R);let F=E.dot(l[L])<0?-1:1;o.setXYZW(L,y.x,y.y,y.z,F)}for(let L=0,R=n.count;L<R;++L)c[L]&&S(L);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new yt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new O,r=new O,o=new O,a=new O,l=new O,c=new O,h=new O,u=new O;if(e)for(let f=0,d=e.count;f<d;f+=3){let p=e.getX(f+0),v=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)fi.fromBufferAttribute(e,t),fi.normalize(),e.setXYZ(t,fi.x,fi.y,fi.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,p=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?d=l[v]*a.data.stride+a.offset:d=l[v]*h;for(let g=0;g<h;g++)f[p++]=c[d++]}return new yt(f,h,u)}if(this.index===null)return et("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},xr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Yh,this.updateRanges=[],this.version=0,this.uuid=ci()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Pf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Pf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Pf(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=ci()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Tn=new O,vr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?sc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Tn.fromBufferAttribute(this,t),Tn.applyMatrix4(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Tn.fromBufferAttribute(this,t),Tn.applyNormalMatrix(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Tn.fromBufferAttribute(this,t),Tn.transformDirection(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){co("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new yt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){co("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Jh(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):$h(e,this.data.array)}},$c=new O,$m=new O,jm=new lt,ai=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=$c.subVectors(n,t).cross($m.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta($c),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||jm.getNormalMatrix(e),s=this.coplanarPoint($c).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Qm=0,In=class extends gi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Qm++}),this.uuid=ci(),this.name="",this.type="Material",this.blending=Cr,this.side=bi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ir,this.blendDst=Lr,this.blendEquation=zs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Oe(0,0,0),this.blendAlpha=0,this.depthFunc=ss,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ga,this.stencilZFail=Ga,this.stencilZPass=Ga,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){et(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){et(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Oe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new ai().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Me().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Me().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Fi=new O,jc=new O,xa=new O,va=new O,rs=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Fi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Fi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Fi.copy(this.origin).addScaledVector(this.direction,t),Fi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){jc.copy(e).add(t).multiplyScalar(.5),xa.copy(t).sub(e).normalize(),va.copy(this.origin).sub(jc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(xa),a=va.dot(this.direction),l=-va.dot(xa),c=va.lengthSq(),h=Math.abs(1-o*o),u,f,d,p;if(h>0)if(u=o*l-a,f=o*a-l,p=r*h,u>=0)if(f>=-p)if(f<=p){let v=1/h;u*=v,f*=v,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-p?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=p?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(jc).addScaledVector(xa,f),d}intersectSphere(e,t){if(e.radius<0)return null;Fi.subVectors(e.center,this.origin);let n=Fi.dot(this.direction),s=Fi.dot(Fi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Fi)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=e.x-o.x,f=e.y-o.y,d=e.z-o.z,p=t.x-o.x,v=t.y-o.y,m=t.z-o.z,g=n.x-o.x,_=n.y-o.y,b=n.z-o.z,y=Math.abs(l),E=Math.abs(c),M=Math.abs(h),x,S,L,R,z,F,P,Y,$,J,V,C;if(y>=E&&y>=M?(L=l,F=u,$=p,C=g,l>=0?(x=c,S=h,R=f,z=d,P=v,Y=m,J=_,V=b):(x=h,S=c,R=d,z=f,P=m,Y=v,J=b,V=_)):E>=M?(L=c,F=f,$=v,C=_,c>=0?(x=h,S=l,R=d,z=u,P=m,Y=p,J=b,V=g):(x=l,S=h,R=u,z=d,P=p,Y=m,J=g,V=b)):(L=h,F=d,$=m,C=b,h>=0?(x=l,S=c,R=u,z=f,P=p,Y=v,J=g,V=_):(x=c,S=l,R=f,z=u,P=v,Y=p,J=_,V=g)),L===0)return null;let B=x/L,q=S/L,ee=1/L,ne=R-B*F,we=z-q*F,K=P-B*$,oe=Y-q*$,ce=J-B*C,k=V-q*C,j=ce*oe-k*K,I=ne*k-we*ce,ae=K*we-oe*ne;if(s){if(j<0||I<0||ae<0)return null}else if((j<0||I<0||ae<0)&&(j>0||I>0||ae>0))return null;let te=j+I+ae;if(te===0)return null;let fe=ee*(j*F+I*$+ae*C);return(te>0?fe<0:fe>0)?null:this.at(fe/te,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},kt=class extends In{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.combine=Rh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},If=new Ye,Ss=new rs,_a=new Pn,Lf=new O,ya=new O,Ma=new O,ba=new O,Nf=new O,Df=new O,Uf=new O,Sa=new Me,wa=new Me,Ta=new Me,Qc=new Mt,Ea=new Mt,Ff=new O,Aa=new O,tt=class extends Xt{constructor(e=new wt,t=new kt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){Ea.setScalar(0);for(let c=0,h=o.length;c<h;c++){let u=l[c];u!==0&&(Qc.fromBufferAttribute(o[c],t),a?Ea.addScaledVector(Qc,u):Ea.addScaledVector(Qc.sub(n),u))}n.add(Ea)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),_a.copy(n.boundingSphere),_a.applyMatrix4(r),Ss.copy(e.ray).recast(e.near),!(_a.containsPoint(Ss.origin)===!1&&(Ss.intersectSphere(_a,Lf)===null||Ss.origin.distanceToSquared(Lf)>(e.far-e.near)**2))&&(If.copy(r).invert(),Ss.copy(e.ray).applyMatrix4(If),!(n.boundingBox!==null&&Ss.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ss)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,v=f.length;p<v;p++){let m=f[p],g=o[m.materialIndex],_=Math.max(m.start,d.start),b=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let y=_,E=b;y<E;y+=3){let M=a.getX(y),x=a.getX(y+1),S=a.getX(y+2);s=Ra(this,g,e,n,c,h,u,M,x,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let m=p,g=v;m<g;m+=3){let _=a.getX(m),b=a.getX(m+1),y=a.getX(m+2);s=Ra(this,o,e,n,c,h,u,_,b,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,v=f.length;p<v;p++){let m=f[p],g=o[m.materialIndex],_=Math.max(m.start,d.start),b=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let y=_,E=b;y<E;y+=3){let M=y,x=y+1,S=y+2;s=Ra(this,g,e,n,c,h,u,M,x,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let m=p,g=v;m<g;m+=3){let _=m,b=m+1,y=m+2;s=Ra(this,o,e,n,c,h,u,_,b,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function e0(i,e,t,n,s,r,o,a){let l;if(e.side===fn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===bi,a),l===null)return null;Aa.copy(a),Aa.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Aa);return c<t.near||c>t.far?null:{distance:c,point:Aa.clone(),object:i}}function Ra(i,e,t,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,ya),i.getVertexAttribute("position",l,Ma),i.getVertexAttribute("position",c,ba);let h=e0(i,e,t,n,ya,Ma,ba,Ff);if(h){let u=new O;uo.getBarycoord(Ff,ya,Ma,ba,u),s&&(i.getVertexAttribute("uv",a,Sa),i.getVertexAttribute("uv",l,wa),i.getVertexAttribute("uv",c,Ta),h.uv=new Me().addScaledVector(Sa,u.x).addScaledVector(wa,u.y).addScaledVector(Ta,u.z)),r&&(i.getVertexAttribute("uv1",a,Sa),i.getVertexAttribute("uv1",l,wa),i.getVertexAttribute("uv1",c,Ta),h.uv1=new Me().addScaledVector(Sa,u.x).addScaledVector(wa,u.y).addScaledVector(Ta,u.z)),o&&(i.getVertexAttribute("normal",a,Nf),i.getVertexAttribute("normal",l,Df),i.getVertexAttribute("normal",c,Uf),h.normal=new O().addScaledVector(Nf,u.x).addScaledVector(Df,u.y).addScaledVector(Uf,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new O,materialIndex:0};uo.getNormal(ya,Ma,ba,f.normal),h.face=f,h.barycoord=u}return h}var $r=new Mt,Of=new Mt,Bf=new Mt,zf=new Mt,jr=new Mt,Ca=new O,eh=new Pn,kf=new Ye,th=new rs,fo=class extends tt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=lh,this.bindMatrix=new Ye,this.bindMatrixInverse=new Ye,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Bn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ca),this.boundingBox.expandByPoint(Ca)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Pn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ca),this.boundingSphere.expandByPoint(Ca)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),eh.copy(this.boundingSphere),eh.applyMatrix4(s),e.ray.intersectsSphere(eh)!==!1&&(kf.copy(s).invert(),th.copy(e.ray).applyMatrix4(kf),!(this.boundingBox!==null&&th.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,th)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(jr.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,jr),n.x=jr.x,n.y=jr.y,n.z=jr.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Mt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===lh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Dd?this.bindMatrixInverse.copy(this.bindMatrix).invert():et("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Of.fromBufferAttribute(s.attributes.skinIndex,e),Bf.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?($r.copy(t),t.set(0,0,0,0)):($r.set(t.x,t.y,t.z,1),t.set(0,0,0)),$r.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=Bf.getComponent(r);if(o!==0){let a=Of.getComponent(r);zf.copy($r).applyMatrix4(n.boneInverses[a]).applyMatrix4(n.bones[a].matrixWorld),t.addScaledVector(zf,o)}}return t.isVector4&&(t.w=$r.w),t.applyMatrix4(this.bindMatrixInverse)}},_r=class extends Xt{constructor(){super(),this.isBone=!0,this.type="Bone"}},os=class extends tn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=Ot,h=Ot,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Hf=new Ye,t0=new Ye,po=class i{constructor(e=[],t=[]){this.uuid=ci(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){et("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Ye)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ye;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:t0;Hf.multiplyMatrices(a,t[r]),Hf.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new os(t,e,e,jn,Mn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(et("Skeleton: No bone found with UUID:",r),o=new _r),this.bones.push(o),this.boneInverses.push(new Ye().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},Pt=class extends yt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ir=new Ye,Gf=new Ye,Pa=[],Vf=new Bn,n0=new Ye,Qr=new tt,eo=new Pn,Ln=class extends tt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Pt(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,n0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Bn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ir),Vf.copy(e.boundingBox).applyMatrix4(ir),this.boundingBox.union(Vf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Pn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ir),eo.copy(e.boundingSphere).applyMatrix4(ir),this.boundingSphere.union(eo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Qr.geometry=this.geometry,Qr.material=this.material,Qr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),eo.copy(this.boundingSphere),eo.applyMatrix4(n),e.ray.intersectsSphere(eo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ir),Gf.multiplyMatrices(n,ir),Qr.matrixWorld=Gf,Qr.raycast(e,Pa);for(let o=0,a=Pa.length;o<a;o++){let l=Pa[o];l.instanceId=r,l.object=this,t.push(l)}Pa.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Pt(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new os(new Float32Array(s*this.count),s,this.count,Sl,Mn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ws=new Pn,i0=new Me(.5,.5),Ia=new O,as=class{constructor(e=new ai,t=new ai,n=new ai,s=new ai,r=new ai,o=new ai){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=qn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],v=r[9],m=r[10],g=r[11],_=r[12],b=r[13],y=r[14],E=r[15];if(s[0].setComponents(c-o,d-h,g-p,E-_).normalize(),s[1].setComponents(c+o,d+h,g+p,E+_).normalize(),s[2].setComponents(c+a,d+u,g+v,E+b).normalize(),s[3].setComponents(c-a,d-u,g-v,E-b).normalize(),n)s[4].setComponents(l,f,m,y).normalize(),s[5].setComponents(c-l,d-f,g-m,E-y).normalize();else if(s[4].setComponents(c-l,d-f,g-m,E-y).normalize(),t===qn)s[5].setComponents(c+l,d+f,g+m,E+y).normalize();else if(t===cr)s[5].setComponents(l,f,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ws.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ws.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ws)}intersectsSprite(e){ws.center.set(0,0,0);let t=i0.distanceTo(e.center);return ws.radius=.7071067811865476+t,ws.applyMatrix4(e.matrixWorld),this.intersectsSphere(ws)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ia.x=s.normal.x>0?e.max.x:e.min.x,Ia.y=s.normal.y>0?e.max.y:e.min.y,Ia.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ia)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Wf=new Ye,Qa=class i{constructor(){this.coordinateSystem=qn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Wf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new as),n[s].setFromProjectionMatrix(Wf,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new as),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var yr=class extends In{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Oe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},el=new O,tl=new O,qf=new Ye,to=new rs,La=new Pn,nh=new O,Xf=new O,Rs=class extends Xt{constructor(e=new wt,t=new yr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)el.fromBufferAttribute(t,s-1),tl.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=el.distanceTo(tl);e.setAttribute("lineDistance",new ft(n,1))}else et("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),La.copy(n.boundingSphere),La.applyMatrix4(s),La.radius+=r,e.ray.intersectsSphere(La)===!1)return;qf.copy(s).invert(),to.copy(e.ray).applyMatrix4(qf);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let v=d,m=p-1;v<m;v+=c){let g=h.getX(v),_=h.getX(v+1),b=Na(this,e,to,l,g,_,v);b&&t.push(b)}if(this.isLineLoop){let v=h.getX(p-1),m=h.getX(d),g=Na(this,e,to,l,v,m,p-1);g&&t.push(g)}}else{let d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let v=d,m=p-1;v<m;v+=c){let g=Na(this,e,to,l,v,v+1,v);g&&t.push(g)}if(this.isLineLoop){let v=Na(this,e,to,l,p-1,d,p-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Na(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(el.fromBufferAttribute(a,s),tl.fromBufferAttribute(a,r),t.distanceSqToSegment(el,tl,nh,Xf)>n)return;nh.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(nh);if(!(c<e.near||c>e.far))return{distance:c,point:Xf.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Yf=new O,Zf=new O,mo=class extends Rs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Yf.fromBufferAttribute(t,s),Zf.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Yf.distanceTo(Zf);e.setAttribute("lineDistance",new ft(n,1))}else et("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},go=class extends Rs{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Mr=class extends In{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Oe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Kf=new Ye,dh=new rs,Da=new Pn,Ua=new O,xo=class extends Xt{constructor(e=new wt,t=new Mr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Da.copy(n.boundingSphere),Da.applyMatrix4(s),Da.radius+=r,e.ray.intersectsSphere(Da)===!1)return;Kf.copy(s).invert(),dh.copy(e.ray).applyMatrix4(Kf);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let p=f,v=d;p<v;p++){let m=c.getX(p);Ua.fromBufferAttribute(u,m),Jf(Ua,m,l,s,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let p=f,v=d;p<v;p++)Ua.fromBufferAttribute(u,p),Jf(Ua,p,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Jf(i,e,t,n,s,r,o){let a=dh.distanceSqToPoint(i);if(a<t){let l=new O;dh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var vo=class extends tn{constructor(e=[],t=Yi,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Cs=class extends tn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var li=class extends tn{constructor(e,t,n=Hn,s,r,o,a=Ot,l=Ot,c,h=Zn,u=1){if(h!==Zn&&h!==Si)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new fr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},_o=class extends li{constructor(e,t=Hn,n=Yi,s,r,o=Ot,a=Ot,l,c=Zn){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},yo=class extends tn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},hn=class i extends wt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,s,o,2),p("x","z","y",1,-1,e,n,-t,s,o,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ft(c,3)),this.setAttribute("normal",new ft(h,3)),this.setAttribute("uv",new ft(u,2));function p(v,m,g,_,b,y,E,M,x,S,L){let R=y/x,z=E/S,F=y/2,P=E/2,Y=M/2,$=x+1,J=S+1,V=0,C=0,B=new O;for(let q=0;q<J;q++){let ee=q*z-P;for(let ne=0;ne<$;ne++){let we=ne*R-F;B[v]=we*_,B[m]=ee*b,B[g]=Y,c.push(B.x,B.y,B.z),B[v]=0,B[m]=0,B[g]=M>0?1:-1,h.push(B.x,B.y,B.z),u.push(ne/x),u.push(1-q/S),V+=1}}for(let q=0;q<S;q++)for(let ee=0;ee<x;ee++){let ne=f+ee+$*q,we=f+ee+$*(q+1),K=f+(ee+1)+$*(q+1),oe=f+(ee+1)+$*q;l.push(ne,we,oe),l.push(we,K,oe),C+=6}a.addGroup(d,C,L),d+=C,f+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var xi=class i extends wt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new O,h=new Me;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=n+u/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ft(o,3)),this.setAttribute("normal",new ft(a,3)),this.setAttribute("uv",new ft(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},zn=class i extends wt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],p=0,v=[],m=n/2,g=0;_(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new ft(u,3)),this.setAttribute("normal",new ft(f,3)),this.setAttribute("uv",new ft(d,2));function _(){let y=new O,E=new O,M=0,x=(t-e)/n;for(let S=0;S<=r;S++){let L=[],R=S/r,z=R*(t-e)+e;for(let F=0;F<=s;F++){let P=F/s,Y=P*l+a,$=Math.sin(Y),J=Math.cos(Y);E.x=z*$,E.y=-R*n+m,E.z=z*J,u.push(E.x,E.y,E.z),y.set($,x,J).normalize(),f.push(y.x,y.y,y.z),d.push(P,1-R),L.push(p++)}v.push(L)}for(let S=0;S<s;S++)for(let L=0;L<r;L++){let R=v[L][S],z=v[L+1][S],F=v[L+1][S+1],P=v[L][S+1];(e>0||L!==0)&&(h.push(R,z,P),M+=3),(t>0||L!==r-1)&&(h.push(z,F,P),M+=3)}c.addGroup(g,M,0),g+=M}function b(y){let E=p,M=new Me,x=new O,S=0,L=y===!0?e:t,R=y===!0?1:-1;for(let F=1;F<=s;F++)u.push(0,m*R,0),f.push(0,R,0),d.push(.5,.5),p++;let z=p;for(let F=0;F<=s;F++){let Y=F/s*l+a,$=Math.cos(Y),J=Math.sin(Y);x.x=L*J,x.y=m*R,x.z=L*$,u.push(x.x,x.y,x.z),f.push(0,R,0),M.x=$*.5+.5,M.y=J*.5*R+.5,d.push(M.x,M.y),p++}for(let F=0;F<s;F++){let P=E+F,Y=z+F;y===!0?h.push(Y,Y+1,P):h.push(Y+1,Y,P),S+=3}c.addGroup(g,S,y===!0?1:2),g+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var nl=class i extends wt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new ft(r,3)),this.setAttribute("normal",new ft(r.slice(),3)),this.setAttribute("uv",new ft(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let b=new O,y=new O,E=new O;for(let M=0;M<t.length;M+=3)d(t[M+0],b),d(t[M+1],y),d(t[M+2],E),l(b,y,E,_)}function l(_,b,y,E){let M=E+1,x=[];for(let S=0;S<=M;S++){x[S]=[];let L=_.clone().lerp(y,S/M),R=b.clone().lerp(y,S/M),z=M-S;for(let F=0;F<=z;F++)F===0&&S===M?x[S][F]=L:x[S][F]=L.clone().lerp(R,F/z)}for(let S=0;S<M;S++)for(let L=0;L<2*(M-S)-1;L++){let R=Math.floor(L/2);L%2===0?(f(x[S][R+1]),f(x[S+1][R]),f(x[S][R])):(f(x[S][R+1]),f(x[S+1][R+1]),f(x[S+1][R]))}}function c(_){let b=new O;for(let y=0;y<r.length;y+=3)b.x=r[y+0],b.y=r[y+1],b.z=r[y+2],b.normalize().multiplyScalar(_),r[y+0]=b.x,r[y+1]=b.y,r[y+2]=b.z}function h(){let _=new O;for(let b=0;b<r.length;b+=3){_.x=r[b+0],_.y=r[b+1],_.z=r[b+2];let y=m(_)/2/Math.PI+.5,E=g(_)/Math.PI+.5;o.push(y,1-E)}p(),u()}function u(){for(let _=0;_<o.length;_+=6){let b=o[_+0],y=o[_+2],E=o[_+4],M=Math.max(b,y,E),x=Math.min(b,y,E);M>.9&&x<.1&&(b<.2&&(o[_+0]+=1),y<.2&&(o[_+2]+=1),E<.2&&(o[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function d(_,b){let y=_*3;b.x=e[y+0],b.y=e[y+1],b.z=e[y+2]}function p(){let _=new O,b=new O,y=new O,E=new O,M=new Me,x=new Me,S=new Me;for(let L=0,R=0;L<r.length;L+=9,R+=6){_.set(r[L+0],r[L+1],r[L+2]),b.set(r[L+3],r[L+4],r[L+5]),y.set(r[L+6],r[L+7],r[L+8]),M.set(o[R+0],o[R+1]),x.set(o[R+2],o[R+3]),S.set(o[R+4],o[R+5]),E.copy(_).add(b).add(y).divideScalar(3);let z=m(E);v(M,R+0,_,z),v(x,R+2,b,z),v(S,R+4,y,z)}}function v(_,b,y,E){E<0&&_.x===1&&(o[b]=_.x-1),y.x===0&&y.z===0&&(o[b]=E/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var kn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){et("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new Me:new O);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new O,s=[],r=[],o=[],a=new O,l=new Ye;for(let d=0;d<=e;d++){let p=d/e;s[d]=this.getTangentAt(p,new O)}r[0]=new O,o[0]=new O;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(ut(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(ut(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},br=class extends kn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Me){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},il=class extends br{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function jh(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var $f=new O,jf=new O,ih=new jh,sh=new jh,rh=new jh,ls=class extends kn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new O){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(jf.subVectors(s[0],s[1]).add(s[0]),c=jf);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:($f.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=$f),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);v<1e-4&&(v=1),p<1e-4&&(p=v),m<1e-4&&(m=v),ih.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,p,v,m),sh.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,p,v,m),rh.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,p,v,m)}else this.curveType==="catmullrom"&&(ih.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),sh.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),rh.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(ih.calc(l),sh.calc(l),rh.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new O().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Qf(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function s0(i,e){let t=1-i;return t*t*e}function r0(i,e){return 2*(1-i)*i*e}function o0(i,e){return i*i*e}function oo(i,e,t,n){return s0(i,e)+r0(i,t)+o0(i,n)}function a0(i,e){let t=1-i;return t*t*t*e}function l0(i,e){let t=1-i;return 3*t*t*i*e}function c0(i,e){return 3*(1-i)*i*i*e}function h0(i,e){return i*i*i*e}function ao(i,e,t,n,s){return a0(i,e)+l0(i,t)+c0(i,n)+h0(i,s)}var Mo=class extends kn{constructor(e=new Me,t=new Me,n=new Me,s=new Me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Me){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ao(e,s.x,r.x,o.x,a.x),ao(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},sl=class extends kn{constructor(e=new O,t=new O,n=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new O){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ao(e,s.x,r.x,o.x,a.x),ao(e,s.y,r.y,o.y,a.y),ao(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},bo=class extends kn{constructor(e=new Me,t=new Me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Me){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},rl=class extends kn{constructor(e=new O,t=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new O){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new O){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},So=class extends kn{constructor(e=new Me,t=new Me,n=new Me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Me){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(oo(e,s.x,r.x,o.x),oo(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wo=class extends kn{constructor(e=new O,t=new O,n=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new O){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(oo(e,s.x,r.x,o.x),oo(e,s.y,r.y,o.y),oo(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},To=class extends kn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Me){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Qf(a,l.x,c.x,h.x,u.x),Qf(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Me().fromArray(s))}return this}},ol=Object.freeze({__proto__:null,ArcCurve:il,CatmullRomCurve3:ls,CubicBezierCurve:Mo,CubicBezierCurve3:sl,EllipseCurve:br,LineCurve:bo,LineCurve3:rl,QuadraticBezierCurve:So,QuadraticBezierCurve3:wo,SplineCurve:To}),al=class extends kn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ol[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new ol[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ps=class extends al{constructor(e){super(),this.type="Path",this.currentPoint=new Me,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new bo(this.currentPoint.clone(),new Me(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new So(this.currentPoint.clone(),new Me(e,t),new Me(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Mo(this.currentPoint.clone(),new Me(e,t),new Me(n,s),new Me(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new To(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new br(e,t,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},vi=class extends Ps{constructor(e){super(e),this.uuid=ci(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Ps().fromJSON(s))}return this}};function u0(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Kd(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=g0(i,e,r,t)),i.length>80*t){a=i[0],l=i[1];let h=a,u=l;for(let f=t;f<s;f+=t){let d=i[f],p=i[f+1];d<a&&(a=d),p<l&&(l=p),d>h&&(h=d),p>u&&(u=p)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return Eo(r,o,t,a,l,c,0),o}function Kd(i,e,t,n,s){let r;if(s===A0(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=ed(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=ed(o/n|0,i[o],i[o+1],r);return r&&Sr(r,r.next)&&(Ro(r),r=r.next),r}function Is(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Sr(t,t.next)||qt(t.prev,t,t.next)===0)){if(Ro(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Eo(i,e,t,n,s,r,o){if(!i)return;!o&&r&&M0(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?d0(i,n,s,r):f0(i)){e.push(l.i,i.i,c.i),Ro(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=p0(Is(i),e),Eo(i,e,t,n,s,r,2)):o===2&&m0(i,e,t,n,s,r):Eo(Is(i),e,t,n,s,r,1);break}}}function f0(i){let e=i.prev,t=i,n=i.next;if(qt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),f=Math.max(s,r,o),d=Math.max(a,l,c),p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&no(s,a,r,l,o,c,p.x,p.y)&&qt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function d0(i,e,t,n){let s=i.prev,r=i,o=i.next;if(qt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,l,c),p=Math.min(h,u,f),v=Math.max(a,l,c),m=Math.max(h,u,f),g=ph(d,p,e,t,n),_=ph(v,m,e,t,n),b=i.prevZ,y=i.nextZ;for(;b&&b.z>=g&&y&&y.z<=_;){if(b.x>=d&&b.x<=v&&b.y>=p&&b.y<=m&&b!==s&&b!==o&&no(a,h,l,u,c,f,b.x,b.y)&&qt(b.prev,b,b.next)>=0||(b=b.prevZ,y.x>=d&&y.x<=v&&y.y>=p&&y.y<=m&&y!==s&&y!==o&&no(a,h,l,u,c,f,y.x,y.y)&&qt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;b&&b.z>=g;){if(b.x>=d&&b.x<=v&&b.y>=p&&b.y<=m&&b!==s&&b!==o&&no(a,h,l,u,c,f,b.x,b.y)&&qt(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;y&&y.z<=_;){if(y.x>=d&&y.x<=v&&y.y>=p&&y.y<=m&&y!==s&&y!==o&&no(a,h,l,u,c,f,y.x,y.y)&&qt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function p0(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Sr(n,s)&&$d(n,t,t.next,s)&&Ao(n,s)&&Ao(s,n)&&(e.push(n.i,t.i,s.i),Ro(t),Ro(t.next),t=i=s),t=t.next}while(t!==i);return Is(t)}function m0(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&w0(o,a)){let l=jd(o,a);o=Is(o,o.next),l=Is(l,l.next),Eo(o,e,t,n,s,r,0),Eo(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function g0(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=Kd(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(S0(c))}s.sort(x0);for(let r=0;r<s.length;r++)t=v0(s[r],t);return t}function x0(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function v0(i,e){let t=_0(i,e);if(!t)return e;let n=jd(t,i);return Is(n,n.next),Is(t,t.next)}function _0(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(Sr(i,t))return t;do{if(Sr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Jd(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);Ao(t,i)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&y0(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function y0(i,e){return qt(i.prev,i,e.prev)<0&&qt(e.next,i,i.next)<0}function M0(i,e,t,n){let s=i;do s.z===0&&(s.z=ph(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,b0(s)}function b0(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function ph(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function S0(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Jd(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function no(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Jd(i,e,t,n,s,r,o,a)}function w0(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!T0(i,e)&&(Ao(i,e)&&Ao(e,i)&&E0(i,e)&&(qt(i.prev,i,e.prev)||qt(i,e.prev,e))||Sr(i,e)&&qt(i.prev,i,i.next)>0&&qt(e.prev,e,e.next)>0)}function qt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Sr(i,e){return i.x===e.x&&i.y===e.y}function $d(i,e,t,n){let s=Oa(qt(i,e,t)),r=Oa(qt(i,e,n)),o=Oa(qt(t,n,i)),a=Oa(qt(t,n,e));return!!(s!==r&&o!==a||s===0&&Fa(i,t,e)||r===0&&Fa(i,n,e)||o===0&&Fa(t,i,n)||a===0&&Fa(t,e,n))}function Fa(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Oa(i){return i>0?1:i<0?-1:0}function T0(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&$d(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Ao(i,e){return qt(i.prev,i,i.next)<0?qt(i,e,i.next)>=0&&qt(i,i.prev,e)>=0:qt(i,e,i.prev)<0||qt(i,i.next,e)<0}function E0(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function jd(i,e){let t=mh(i.i,i.x,i.y),n=mh(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function ed(i,e,t,n){let s=mh(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ro(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function mh(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function A0(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var gh=class{static triangulate(e,t,n=2){return u0(e,t,n)}},pi=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];td(e),nd(n,e);let o=e.length;t.forEach(td);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,nd(n,t[l]);let a=gh.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function td(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function nd(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var cs=class i extends wt{constructor(e=new vi([new Me(.5,.5),new Me(-.5,.5),new Me(-.5,-.5),new Me(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new ft(s,3)),this.setAttribute("uv",new ft(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:R0,b,y=!1,E,M,x,S;if(g){b=g.getSpacedPoints(h),y=!0,f=!1;let U=g.isCatmullRomCurve3?g.closed:!1;E=g.computeFrenetFrames(h,U),M=new O,x=new O,S=new O}f||(m=0,d=0,p=0,v=0);let L=a.extractPoints(c),R=L.shape,z=L.holes;!pi.isClockWise(R)&&(R=R.reverse());for(let U=0,N=z.length;U<N;U++){let W=z[U];pi.isClockWise(W)&&(z[U]=W.reverse())}function P(U){let W=10000000000000001e-36,Z=U[0];for(let G=1;G<=U.length;G++){let de=G%U.length,be=U[de],Ie=be.x-Z.x,Ce=be.y-Z.y,Ne=Ie*Ie+Ce*Ce,D=Math.max(Math.abs(be.x),Math.abs(be.y),Math.abs(Z.x),Math.abs(Z.y)),it=W*D*D;if(Ne<=it){U.splice(de,1),G--;continue}Z=be}}P(R),z.forEach(P);let Y=z.length,$=R;for(let U=0;U<Y;U++){let N=z[U];R=R.concat(N)}function J(U,N,W){return N||rt("ExtrudeGeometry: vec does not exist"),U.clone().addScaledVector(N,W)}let V=R.length;function C(U,N,W){let Z,G,de,be=U.x-N.x,Ie=U.y-N.y,Ce=W.x-U.x,Ne=W.y-U.y,D=be*be+Ie*Ie,it=be*Ne-Ie*Ce;if(Math.abs(it)>Number.EPSILON){let pe=Math.sqrt(D),Te=Math.sqrt(Ce*Ce+Ne*Ne),le=N.x-Ie/pe,He=N.y+be/pe,se=W.x-Ne/Te,xe=W.y+Ce/Te,A=((se-le)*Ne-(xe-He)*Ce)/(be*Ne-Ie*Ce);Z=le+be*A-U.x,G=He+Ie*A-U.y;let w=Z*Z+G*G;if(w<=2)return new Me(Z,G);de=Math.sqrt(w/2)}else{let pe=!1;be>Number.EPSILON?Ce>Number.EPSILON&&(pe=!0):be<-Number.EPSILON?Ce<-Number.EPSILON&&(pe=!0):Math.sign(Ie)===Math.sign(Ne)&&(pe=!0),pe?(Z=-Ie,G=be,de=Math.sqrt(D)):(Z=be,G=Ie,de=Math.sqrt(D/2))}return new Me(Z/de,G/de)}let B=[];for(let U=0,N=$.length,W=N-1,Z=U+1;U<N;U++,W++,Z++)W===N&&(W=0),Z===N&&(Z=0),B[U]=C($[U],$[W],$[Z]);let q=[],ee,ne=B.concat();for(let U=0,N=Y;U<N;U++){let W=z[U];ee=[];for(let Z=0,G=W.length,de=G-1,be=Z+1;Z<G;Z++,de++,be++)de===G&&(de=0),be===G&&(be=0),ee[Z]=C(W[Z],W[de],W[be]);q.push(ee),ne=ne.concat(ee)}let we;if(m===0)we=pi.triangulateShape($,z);else{let U=[],N=[];for(let W=0;W<m;W++){let Z=W/m,G=d*Math.cos(Z*Math.PI/2),de=p*Math.sin(Z*Math.PI/2)+v;for(let be=0,Ie=$.length;be<Ie;be++){let Ce=J($[be],B[be],de);I(Ce.x,Ce.y,-G),Z===0&&U.push(Ce)}for(let be=0,Ie=Y;be<Ie;be++){let Ce=z[be];ee=q[be];let Ne=[];for(let D=0,it=Ce.length;D<it;D++){let pe=J(Ce[D],ee[D],de);I(pe.x,pe.y,-G),Z===0&&Ne.push(pe)}Z===0&&N.push(Ne)}}we=pi.triangulateShape(U,N)}let K=we.length,oe=p+v;for(let U=0;U<V;U++){let N=f?J(R[U],ne[U],oe):R[U];y?(x.copy(E.normals[0]).multiplyScalar(N.x),M.copy(E.binormals[0]).multiplyScalar(N.y),S.copy(b[0]).add(x).add(M),I(S.x,S.y,S.z)):I(N.x,N.y,0)}for(let U=1;U<=h;U++)for(let N=0;N<V;N++){let W=f?J(R[N],ne[N],oe):R[N];y?(x.copy(E.normals[U]).multiplyScalar(W.x),M.copy(E.binormals[U]).multiplyScalar(W.y),S.copy(b[U]).add(x).add(M),I(S.x,S.y,S.z)):I(W.x,W.y,u/h*U)}for(let U=m-1;U>=0;U--){let N=U/m,W=d*Math.cos(N*Math.PI/2),Z=p*Math.sin(N*Math.PI/2)+v;for(let G=0,de=$.length;G<de;G++){let be=J($[G],B[G],Z);I(be.x,be.y,u+W)}for(let G=0,de=z.length;G<de;G++){let be=z[G];ee=q[G];for(let Ie=0,Ce=be.length;Ie<Ce;Ie++){let Ne=J(be[Ie],ee[Ie],Z);y?I(Ne.x,Ne.y+b[h-1].y,b[h-1].x+W):I(Ne.x,Ne.y,u+W)}}}ce(),k();function ce(){let U=s.length/3;if(f){let N=0,W=V*N;for(let Z=0;Z<K;Z++){let G=we[Z];ae(G[2]+W,G[1]+W,G[0]+W)}N=h+m*2,W=V*N;for(let Z=0;Z<K;Z++){let G=we[Z];ae(G[0]+W,G[1]+W,G[2]+W)}}else{for(let N=0;N<K;N++){let W=we[N];ae(W[2],W[1],W[0])}for(let N=0;N<K;N++){let W=we[N];ae(W[0]+V*h,W[1]+V*h,W[2]+V*h)}}n.addGroup(U,s.length/3-U,0)}function k(){let U=s.length/3,N=0;j($,N),N+=$.length;for(let W=0,Z=z.length;W<Z;W++){let G=z[W];j(G,N),N+=G.length}n.addGroup(U,s.length/3-U,1)}function j(U,N){let W=U.length;for(;--W>=0;){let Z=W,G=W-1;G<0&&(G=U.length-1);for(let de=0,be=h+m*2;de<be;de++){let Ie=V*de,Ce=V*(de+1),Ne=N+Z+Ie,D=N+G+Ie,it=N+G+Ce,pe=N+Z+Ce;te(Ne,D,it,pe)}}}function I(U,N,W){l.push(U),l.push(N),l.push(W)}function ae(U,N,W){fe(U),fe(N),fe(W);let Z=s.length/3,G=_.generateTopUV(n,s,Z-3,Z-2,Z-1);he(G[0]),he(G[1]),he(G[2])}function te(U,N,W,Z){fe(U),fe(N),fe(Z),fe(N),fe(W),fe(Z);let G=s.length/3,de=_.generateSideWallUV(n,s,G-6,G-3,G-2,G-1);he(de[0]),he(de[1]),he(de[3]),he(de[1]),he(de[2]),he(de[3])}function fe(U){s.push(l[U*3+0]),s.push(l[U*3+1]),s.push(l[U*3+2])}function he(U){r.push(U.x),r.push(U.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return C0(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new ol[s.type]().fromJSON(s)),new i(n,e.options)}},R0={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new Me(r,o),new Me(a,l),new Me(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[s*3],d=e[s*3+1],p=e[s*3+2],v=e[r*3],m=e[r*3+1],g=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new Me(o,1-l),new Me(c,1-u),new Me(f,1-p),new Me(v,1-g)]:[new Me(a,1-l),new Me(h,1-u),new Me(d,1-p),new Me(m,1-g)]}};function C0(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Co=class i extends nl{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},ki=class i extends wt{constructor(e=[new Me(0,-.5),new Me(.5,0),new Me(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=ut(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,u=new O,f=new Me,d=new O,p=new O,v=new O,m=0,g=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:m=e[_+1].x-e[_].x,g=e[_+1].y-e[_].y,d.x=g*1,d.y=-m,d.z=g*0,v.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:m=e[_+1].x-e[_].x,g=e[_+1].y-e[_].y,d.x=g*1,d.y=-m,d.z=g*0,p.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),l.push(d.x,d.y,d.z),v.copy(p)}for(let _=0;_<=t;_++){let b=n+_*h*s,y=Math.sin(b),E=Math.cos(b);for(let M=0;M<=e.length-1;M++){u.x=e[M].x*y,u.y=e[M].y,u.z=e[M].x*E,o.push(u.x,u.y,u.z),f.x=_/t,f.y=M/(e.length-1),a.push(f.x,f.y);let x=l[3*M+0]*y,S=l[3*M+1],L=l[3*M+0]*E;c.push(x,S,L)}}for(let _=0;_<t;_++)for(let b=0;b<e.length-1;b++){let y=b+_*e.length,E=y,M=y+e.length,x=y+e.length+1,S=y+1;r.push(E,M,S),r.push(x,S,M)}this.setIndex(r),this.setAttribute("position",new ft(o,3)),this.setAttribute("uv",new ft(a,2)),this.setAttribute("normal",new ft(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Yt=class i extends wt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=e/a,f=t/l,d=[],p=[],v=[],m=[];for(let g=0;g<h;g++){let _=g*f-o;for(let b=0;b<c;b++){let y=b*u-r;p.push(y,-_,0),v.push(0,0,1),m.push(b/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<a;_++){let b=_+c*g,y=_+c*(g+1),E=_+1+c*(g+1),M=_+1+c*g;d.push(b,y,M),d.push(y,E,M)}this.setIndex(d),this.setAttribute("position",new ft(p,3)),this.setAttribute("normal",new ft(v,3)),this.setAttribute("uv",new ft(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Po=class i extends wt{constructor(e=new vi([new Me(0,.5),new Me(-.5,-.5),new Me(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new ft(s,3)),this.setAttribute("normal",new ft(r,3)),this.setAttribute("uv",new ft(o,2));function c(h){let u=s.length/3,f=h.extractPoints(t),d=f.shape,p=f.holes;pi.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,g=p.length;m<g;m++){let _=p[m];pi.isClockWise(_)===!0&&(p[m]=_.reverse())}let v=pi.triangulateShape(d,p);for(let m=0,g=p.length;m<g;m++){let _=p[m];d=d.concat(_)}for(let m=0,g=d.length;m<g;m++){let _=d[m];s.push(_.x,_.y,0),r.push(0,0,1),o.push(_.x,_.y)}for(let m=0,g=v.length;m<g;m++){let _=v[m],b=_[0]+u,y=_[1]+u,E=_[2]+u;n.push(b,y,E),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return P0(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};function P0(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var Ls=class i extends wt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new O,f=new O,d=[],p=[],v=[],m=[];for(let g=0;g<=n;g++){let _=[],b=g/n,y=o+b*a,E=e*Math.cos(y),M=Math.sqrt(e*e-E*E),x=0;g===0&&o===0?x=.5/t:g===n&&l===Math.PI&&(x=-.5/t);for(let S=0;S<=t;S++){let L=S/t,R=s+L*r;u.x=-M*Math.cos(R),u.y=E,u.z=M*Math.sin(R),p.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),m.push(L+x,1-b),_.push(c++)}h.push(_)}for(let g=0;g<n;g++)for(let _=0;_<t;_++){let b=h[g][_+1],y=h[g][_],E=h[g+1][_],M=h[g+1][_+1];(g!==0||o>0)&&d.push(b,y,M),(g!==n-1||l<Math.PI)&&d.push(y,E,M)}this.setIndex(d),this.setAttribute("position",new ft(p,3)),this.setAttribute("normal",new ft(v,3)),this.setAttribute("uv",new ft(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Io=class i extends wt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],f=new O,d=new O,p=new O;for(let v=0;v<=n;v++){let m=o+v/n*a;for(let g=0;g<=s;g++){let _=g/s*r;d.x=(e+t*Math.cos(m))*Math.cos(_),d.y=(e+t*Math.cos(m))*Math.sin(_),d.z=t*Math.sin(m),c.push(d.x,d.y,d.z),f.x=e*Math.cos(_),f.y=e*Math.sin(_),p.subVectors(d,f).normalize(),h.push(p.x,p.y,p.z),u.push(g/s),u.push(v/n)}}for(let v=1;v<=n;v++)for(let m=1;m<=s;m++){let g=(s+1)*v+m-1,_=(s+1)*(v-1)+m-1,b=(s+1)*(v-1)+m,y=(s+1)*v+m;l.push(g,_,y),l.push(_,b,y)}this.setIndex(l),this.setAttribute("position",new ft(c,3)),this.setAttribute("normal",new ft(h,3)),this.setAttribute("uv",new ft(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Ns=class i extends wt{constructor(e=new wo(new O(-1,-1,0),new O(-1,1,0),new O(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new O,l=new O,c=new Me,h=new O,u=[],f=[],d=[],p=[];v(),this.setIndex(p),this.setAttribute("position",new ft(u,3)),this.setAttribute("normal",new ft(f,3)),this.setAttribute("uv",new ft(d,2));function v(){for(let b=0;b<t;b++)m(b);m(r===!1?t:0),_(),g()}function m(b){h=e.getPointAt(b/t,h);let y=o.normals[b],E=o.binormals[b];for(let M=0;M<=s;M++){let x=M/s*Math.PI*2,S=Math.sin(x),L=-Math.cos(x);l.x=L*y.x+S*E.x,l.y=L*y.y+S*E.y,l.z=L*y.z+S*E.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function g(){for(let b=1;b<=t;b++)for(let y=1;y<=s;y++){let E=(s+1)*(b-1)+(y-1),M=(s+1)*b+(y-1),x=(s+1)*b+y,S=(s+1)*(b-1)+y;p.push(E,M,S),p.push(M,x,S)}}function _(){for(let b=0;b<=t;b++)for(let y=0;y<=s;y++)c.x=b/t,c.y=y/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new ol[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Hs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(id(s))s.isRenderTargetTexture?(et("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(id(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function bn(i){let e={};for(let t=0;t<i.length;t++){let n=Hs(i[t]);for(let s in n)e[s]=n[s]}return e}function id(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function I0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Qh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:pt.workingColorSpace}var Qd={clone:Hs,merge:bn},L0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,N0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Dt=class extends In{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=L0,this.fragmentShader=N0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Hs(e.uniforms),this.uniformsGroups=I0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Oe().setHex(s.value);break;case"v2":this.uniforms[n].value=new Me().fromArray(s.value);break;case"v3":this.uniforms[n].value=new O().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Mt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new lt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ye().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ll=class extends Dt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Wt=class extends In{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Oe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ic,this.normalScale=new Me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},un=class extends Wt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Me(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Oe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Oe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Oe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return ut(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Xn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Xn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var cl=class extends In{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Fd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},hl=class extends In{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function is(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function io(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function D0(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function sd(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=i[a+l]}return s}function U0(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var _i=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ul=class extends _i{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:hh,endingEnd:hh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case uh:r=e,a=2*t-n;break;case fh:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case uh:o=e,l=2*n-t;break;case fh:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-t)/(s-t),v=p*p,m=v*p,g=-f*m+2*f*v-f*p,_=(1+f)*m+(-1.5-2*f)*v+(-.5+f)*p+1,b=(-1-d)*m+(1.5+d)*v+.5*p,y=d*m-d*v;for(let E=0;E!==a;++E)r[E]=g*o[h+E]+_*o[c+E]+b*o[l+E]+y*o[u+E];return r}},fl=class extends _i{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},dl=class extends _i{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},pl=class extends _i{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-t)/(s-t),v=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*v+o[l+m]*p;return r}let f=a*2,d=e-1;for(let p=0;p!==a;++p){let v=o[c+p],m=o[l+p],g=d*f+p*2,_=u[g],b=u[g+1],y=e*f+p*2,E=h[y],M=h[y+1],x=O0(n,t,_,E,s);r[p]=ep(x,v,b,M,m)}return r}};function ep(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function F0(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function O0(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=ep(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=F0(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Nn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=is(t,this.TimeBufferType),this.values=is(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:is(e.times,Array),values:is(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),io(e.settings)&&(n.settings={inTangents:is(e.settings.inTangents,Array),outTangents:is(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new dl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new fl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ul(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new pl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ts:t=this.InterpolantFactoryMethodDiscrete;break;case Es:t=this.InterpolantFactoryMethodLinear;break;case Ha:t=this.InterpolantFactoryMethodSmooth;break;case ch:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return et("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ts;case this.InterpolantFactoryMethodLinear:return Es;case this.InterpolantFactoryMethodSmooth:return Ha;case this.InterpolantFactoryMethodBezier:return ch}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;io(this.settings)&&(rd(this.settings.inTangents,e),rd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;io(this.settings)&&(od(this.settings.inTangents,e),od(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(rt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(rt("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){rt("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){rt("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Mm(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){rt("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ha,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*n,f=u-n,d=u+n;for(let p=0;p!==n;++p){let v=t[u+p];if(v!==t[f+p]||v!==t[d+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,io(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function rd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function od(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Nn.prototype.ValueTypeName="";Nn.prototype.TimeBufferType=Float32Array;Nn.prototype.ValueBufferType=Float32Array;Nn.prototype.DefaultInterpolation=Es;var Hi=class extends Nn{constructor(e,t,n){super(e,t,n)}};Hi.prototype.ValueTypeName="bool";Hi.prototype.ValueBufferType=Array;Hi.prototype.DefaultInterpolation=Ts;Hi.prototype.InterpolantFactoryMethodLinear=void 0;Hi.prototype.InterpolantFactoryMethodSmooth=void 0;var Lo=class extends Nn{constructor(e,t,n,s){super(e,t,n,s)}};Lo.prototype.ValueTypeName="color";var Gi=class extends Nn{constructor(e,t,n,s){super(e,t,n,s)}};Gi.prototype.ValueTypeName="number";var ml=class extends _i{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)$t.slerpFlat(r,0,o,c-a,o,c,l);return r}},Vi=class extends Nn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new ml(this.times,this.values,this.getValueSize(),e)}};Vi.prototype.ValueTypeName="quaternion";Vi.prototype.InterpolantFactoryMethodSmooth=void 0;var Wi=class extends Nn{constructor(e,t,n){super(e,t,n)}};Wi.prototype.ValueTypeName="string";Wi.prototype.ValueBufferType=Array;Wi.prototype.DefaultInterpolation=Ts;Wi.prototype.InterpolantFactoryMethodLinear=void 0;Wi.prototype.InterpolantFactoryMethodSmooth=void 0;var hs=class extends Nn{constructor(e,t,n,s){super(e,t,n,s)}};hs.prototype.ValueTypeName="vector";var No=class{constructor(e="",t=-1,n=[],s=Ud){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=ci(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(z0(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(Nn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let h=D0(l);l=sd(l,1,h),c=sd(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new Gi(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],h=c.name.match(r);if(h&&h.length>1){let u=h[1],f=s[u];f||(s[u]=f=[]),f.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function B0(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Gi;case"vector":case"vector2":case"vector3":case"vector4":return hs;case"color":return Lo;case"quaternion":return Vi;case"bool":case"boolean":return Hi;case"string":return Wi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function z0(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=B0(i.type);if(i.times===void 0){let n=[],s=[];U0(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),io(i.settings)&&(t.settings={inTangents:is(i.settings.inTangents,Float32Array),outTangents:is(i.settings.outTangents,Float32Array)}),t}var mi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(ad(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!ad(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function ad(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var gl=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],p=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},tp=new gl,yi=class{constructor(e){this.manager=e!==void 0?e:tp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};yi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Oi={},xh=class extends Error{constructor(e,t){super(e),this.response=t}},wr=class extends yi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=mi.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Oi[e]!==void 0){Oi[e].push({onLoad:t,onProgress:n,onError:s});return}Oi[e]=[],Oi[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&et("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Oi[e],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,p=d!==0,v=0,m=new ReadableStream({start(g){_();function _(){u.read().then(({done:b,value:y})=>{if(b)g.close();else{v+=y.byteLength;let E=new ProgressEvent("progress",{lengthComputable:p,loaded:v,total:d});for(let M=0,x=h.length;M<x;M++){let S=h[M];S.onProgress&&S.onProgress(E)}g.enqueue(y),_()}},b=>{g.error(b)})}}});return new Response(m)}else throw new xh(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(p=>d.decode(p))}}}).then(c=>{mi.add(`file:${e}`,c);let h=Oi[e];delete Oi[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=Oi[e];if(h===void 0)throw this.manager.itemError(e),c;delete Oi[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var sr=new WeakMap,xl=class extends yi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=mi.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=sr.get(o);u===void 0&&(u=[],sr.set(o,u)),u.push({onLoad:t,onError:s})}return o}let a=hr("img");function l(){h(),t&&t(this);let u=sr.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}sr.delete(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),mi.remove(`image:${e}`);let f=sr.get(this)||[];for(let d=0;d<f.length;d++){let p=f[d];p.onError&&p.onError(u)}sr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),mi.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var Ds=class extends yi{constructor(e){super(e)}load(e,t,n,s){let r=new tn,o=new xl(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Tr=class extends Xt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Oe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var oh=new Ye,ld=new O,cd=new O,Er=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Me(512,512),this.mapType=Dn,this.map=null,this.mapPass=null,this.matrix=new Ye,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new as,this._frameExtents=new Me(1,1),this._viewportCount=1,this._viewports=[new Mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;ld.setFromMatrixPosition(e.matrixWorld),t.position.copy(ld),cd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(cd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){oh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(oh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===cr||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(oh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ba=new O,za=new $t,di=new O,Do=class extends Xt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ye,this.projectionMatrix=new Ye,this.projectionMatrixInverse=new Ye,this.coordinateSystem=qn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ba,za,di),di.x===1&&di.y===1&&di.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ba,za,di.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Ba,za,di),di.x===1&&di.y===1&&di.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ba,za,di.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ns=new O,hd=new Me,ud=new Me,Jt=class extends Do{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=As*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(so*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return As*2*Math.atan(Math.tan(so*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ns.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ns.x,ns.y).multiplyScalar(-e/ns.z),ns.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ns.x,ns.y).multiplyScalar(-e/ns.z)}getViewSize(e,t){return this.getViewBounds(e,hd,ud),t.subVectors(ud,hd)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(so*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},vh=class extends Er{constructor(){super(new Jt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=As*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Us=class extends Tr{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Xt.DEFAULT_UP),this.updateMatrix(),this.target=new Xt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new vh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},_h=class extends Er{constructor(){super(new Jt(90,1,.5,500)),this.isPointLightShadow=!0}},Uo=class extends Tr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new _h}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},qi=class extends Do{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},yh=class extends Er{constructor(){super(new qi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Fs=class extends Tr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Xt.DEFAULT_UP),this.updateMatrix(),this.target=new Xt,this.shadow=new yh}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Xi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Mi=class extends wt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var ah=new WeakMap,Fo=class extends yi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&et("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&et("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=mi.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{ah.has(o)===!0?(s&&s(ah.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}let a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return mi.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),ah.set(l,c),mi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});mi.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var rr=-90,or=1,Ar=class extends Xt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Jt(rr,or,e,t);s.layers=this.layers,this.add(s);let r=new Jt(rr,or,e,t);r.layers=this.layers,this.add(r);let o=new Jt(rr,or,e,t);o.layers=this.layers,this.add(o);let a=new Jt(rr,or,e,t);a.layers=this.layers,this.add(a);let l=new Jt(rr,or,e,t);l.layers=this.layers,this.add(l);let c=new Jt(rr,or,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===qn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===cr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},vl=class extends Jt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var eu="\\[\\]\\.:\\/",k0=new RegExp("["+eu+"]","g"),tu="[^"+eu+"]",H0="[^"+eu.replace("\\.","")+"]",G0=/((?:WC+[\/:])*)/.source.replace("WC",tu),V0=/(WCOD+)?/.source.replace("WCOD",H0),W0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",tu),q0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",tu),X0=new RegExp("^"+G0+V0+W0+q0+"$"),Y0=["material","materials","bones","map"],ka=["__proto__","constructor","prototype"],Mh=class{constructor(e,t,n){let s=n||Lt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Lt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(k0,"")}static parseTrackName(e){let t=X0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Y0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){et("PropertyBinding: No target node found for track: "+this.path+".");return}if(ka.includes(n)||ka.includes(t.objectIndex)||ka.includes(s)||ka.includes(r)){rt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){rt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){rt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){rt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){rt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){rt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){rt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){rt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;rt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){rt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){rt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){rt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Lt.Composite=Mh;Lt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Lt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Lt.prototype.GetterByBindingType=[Lt.prototype._getValue_direct,Lt.prototype._getValue_array,Lt.prototype._getValue_arrayElement,Lt.prototype._getValue_toArray];Lt.prototype.SetterByBindingTypeAndVersioning=[[Lt.prototype._setValue_direct,Lt.prototype._setValue_direct_setNeedsUpdate,Lt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_array,Lt.prototype._setValue_array_setNeedsUpdate,Lt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_arrayElement,Lt.prototype._setValue_arrayElement_setNeedsUpdate,Lt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_fromArray,Lt.prototype._setValue_fromArray_setNeedsUpdate,Lt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var T1=new Float32Array(1);var fd=new Ye,Oo=class{constructor(e,t,n=0,s=1/0){this.ray=new rs(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new dr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):rt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return fd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(fd),this}intersectObject(e,t=!0,n=[]){return bh(e,this,n,t),n.sort(dd),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)bh(e[s],this,n,t);return n.sort(dd),n}};function dd(i,e){return i.distance-e.distance}function bh(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)bh(r[o],e,t,!0)}}var Sh=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function nu(i,e,t,n){let s=Z0(n);switch(t){case Hh:return i*e;case Sl:return i*e/s.components*s.byteLength;case wl:return i*e/s.components*s.byteLength;case fs:return i*e*2/s.components*s.byteLength;case Tl:return i*e*2/s.components*s.byteLength;case Gh:return i*e*3/s.components*s.byteLength;case jn:return i*e*4/s.components*s.byteLength;case El:return i*e*4/s.components*s.byteLength;case Vo:case Wo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case qo:case Xo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Rl:case Pl:return Math.max(i,16)*Math.max(e,8)/4;case Al:case Cl:return Math.max(i,8)*Math.max(e,8)/2;case Il:case Ll:case Dl:case Ul:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Nl:case Yo:case Fl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ol:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Bl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case zl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case kl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Hl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Gl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Vl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Wl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ql:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Xl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Yl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Zl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Kl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Jl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case $l:case jl:case Ql:return Math.ceil(i/4)*Math.ceil(e/4)*16;case ec:case tc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Zo:case nc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Z0(i){switch(i){case Dn:case Oh:return{byteLength:1,components:1};case Dr:case Bh:case dn:return{byteLength:2,components:1};case Ml:case bl:return{byteLength:2,components:4};case Hn:case yl:case Mn:return{byteLength:4,components:1};case zh:case kh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?et("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Sp(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function J0(i){let e=new WeakMap;function t(l,c){let h=l.array,u=l.usage,f=h.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,h,u),l.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,c,h){let u=c.array,f=c.updateRanges;if(i.bindBuffer(h,l),f.length===0)i.bufferSubData(h,0,u);else{f.sort(s);let d=0;for(let p=1;p<f.length;p++){let v=f[d],m=f[p];m.start<=v.start+v.count+1?v.count=Math.max(v.count,m.start+m.count-v.start):(++d,f[d]=m)}f.length=d+1;for(let p=0,v=f.length;p<v;p++){let m=f[p];i.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var $0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,j0=`#ifdef USE_ALPHAHASH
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
#endif`,Q0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,eg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,tg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ng=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ig=`#ifdef USE_AOMAP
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
#endif`,sg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,rg=`#ifdef USE_BATCHING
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
#endif`,og=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ag=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,lg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,cg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,hg=`#ifdef USE_IRIDESCENCE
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
#endif`,ug=`#ifdef USE_BUMPMAP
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
#endif`,fg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,dg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,pg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,mg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,gg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,xg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,vg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,_g=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,yg=`#define PI 3.141592653589793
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
} // validated`,Mg=`vec3 transformedNormal = objectNormal;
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
#endif`,bg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Sg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,wg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Tg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Eg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ag=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Rg=`#ifdef USE_ENVMAP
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
#endif`,Cg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Pg=`#ifdef USE_ENVMAP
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
#endif`,Ig=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Lg=`#ifdef USE_ENVMAP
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
#endif`,Ng=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Dg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ug=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Fg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Og=`#ifdef USE_GRADIENTMAP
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
}`,Bg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,zg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,kg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Hg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Gg=`#ifdef USE_ANISOTROPY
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
#endif`,Vg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Wg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,qg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Xg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Yg=`PhysicalMaterial material;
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
#endif`,Zg=`uniform sampler2D dfgLUT;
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
}`,Kg=`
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
#endif`,Jg=`#if defined( RE_IndirectDiffuse )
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
#endif`,$g=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,jg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Qg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ex=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ix=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,sx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,rx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ox=`#if defined( USE_POINTS_UV )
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
#endif`,ax=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,lx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,cx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,hx=`#if defined( USE_MORPHCOLORS )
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
#endif`,ux=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fx=`#ifdef USE_MORPHTARGETS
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
#endif`,dx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,px=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,mx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,gx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,_x=`#ifdef USE_NORMALMAP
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
#endif`,yx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Mx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,bx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Sx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,wx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Tx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ex=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ax=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Rx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Cx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Px=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ix=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Lx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Nx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Dx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ux=`float getShadowMask() {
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
}`,Fx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ox=`#ifdef USE_SKINNING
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
#endif`,Bx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,zx=`#ifdef USE_SKINNING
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
#endif`,kx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Hx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Gx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Vx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Wx=`#ifdef USE_TRANSMISSION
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
#endif`,qx=`#ifdef USE_TRANSMISSION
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
#endif`,Xx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Jx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$x=`uniform sampler2D t2D;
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
}`,jx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qx=`uniform float backgroundBlurriness;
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
}`,ev=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nv=`#include <common>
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
}`,iv=`#if DEPTH_PACKING == 3200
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
}`,sv=`#define DISTANCE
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
}`,rv=`#define DISTANCE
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
}`,ov=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,av=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lv=`uniform float scale;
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
}`,cv=`uniform vec3 diffuse;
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
}`,hv=`#include <common>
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
}`,uv=`uniform vec3 diffuse;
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
}`,fv=`#define LAMBERT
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
}`,dv=`#define LAMBERT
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
}`,pv=`#define MATCAP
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
}`,mv=`#define MATCAP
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
}`,gv=`#define NORMAL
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
}`,xv=`#define NORMAL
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
}`,vv=`#define PHONG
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
}`,_v=`#define PHONG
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
}`,yv=`#define STANDARD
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
}`,Mv=`#define STANDARD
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
}`,bv=`#define TOON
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
}`,Sv=`#define TOON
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
}`,wv=`uniform float size;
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
}`,Tv=`uniform vec3 diffuse;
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
}`,Ev=`#include <common>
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
}`,Av=`uniform vec3 color;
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
}`,Rv=`uniform float rotation;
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
}`,Cv=`uniform vec3 diffuse;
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
}`,ct={alphahash_fragment:$0,alphahash_pars_fragment:j0,alphamap_fragment:Q0,alphamap_pars_fragment:eg,alphatest_fragment:tg,alphatest_pars_fragment:ng,aomap_fragment:ig,aomap_pars_fragment:sg,batching_pars_vertex:rg,batching_vertex:og,begin_vertex:ag,beginnormal_vertex:lg,bsdfs:cg,iridescence_fragment:hg,bumpmap_pars_fragment:ug,clipping_planes_fragment:fg,clipping_planes_pars_fragment:dg,clipping_planes_pars_vertex:pg,clipping_planes_vertex:mg,color_fragment:gg,color_pars_fragment:xg,color_pars_vertex:vg,color_vertex:_g,common:yg,defaultnormal_vertex:Mg,displacementmap_pars_vertex:bg,displacementmap_vertex:Sg,emissivemap_fragment:wg,emissivemap_pars_fragment:Tg,colorspace_fragment:Eg,colorspace_pars_fragment:Ag,envmap_fragment:Rg,envmap_common_pars_fragment:Cg,envmap_pars_fragment:Pg,envmap_pars_vertex:Ig,envmap_physical_pars_fragment:Gg,envmap_vertex:Lg,fog_vertex:Ng,fog_pars_vertex:Dg,fog_fragment:Ug,fog_pars_fragment:Fg,gradientmap_pars_fragment:Og,lightmap_pars_fragment:Bg,lights_lambert_fragment:zg,lights_lambert_pars_fragment:kg,lights_pars_begin:Hg,lights_toon_fragment:Vg,lights_toon_pars_fragment:Wg,lights_phong_fragment:qg,lights_phong_pars_fragment:Xg,lights_physical_fragment:Yg,lights_physical_pars_fragment:Zg,lights_fragment_begin:Kg,lights_fragment_maps:Jg,lights_fragment_end:$g,lightprobes_pars_fragment:jg,logdepthbuf_fragment:Qg,logdepthbuf_pars_fragment:ex,logdepthbuf_pars_vertex:tx,logdepthbuf_vertex:nx,map_fragment:ix,map_pars_fragment:sx,map_particle_fragment:rx,map_particle_pars_fragment:ox,metalnessmap_fragment:ax,metalnessmap_pars_fragment:lx,morphinstance_vertex:cx,morphcolor_vertex:hx,morphnormal_vertex:ux,morphtarget_pars_vertex:fx,morphtarget_vertex:dx,normal_fragment_begin:px,normal_fragment_maps:mx,normal_pars_fragment:gx,normal_pars_vertex:xx,normal_vertex:vx,normalmap_pars_fragment:_x,clearcoat_normal_fragment_begin:yx,clearcoat_normal_fragment_maps:Mx,clearcoat_pars_fragment:bx,iridescence_pars_fragment:Sx,opaque_fragment:wx,packing:Tx,premultiplied_alpha_fragment:Ex,project_vertex:Ax,dithering_fragment:Rx,dithering_pars_fragment:Cx,roughnessmap_fragment:Px,roughnessmap_pars_fragment:Ix,shadowmap_pars_fragment:Lx,shadowmap_pars_vertex:Nx,shadowmap_vertex:Dx,shadowmask_pars_fragment:Ux,skinbase_vertex:Fx,skinning_pars_vertex:Ox,skinning_vertex:Bx,skinnormal_vertex:zx,specularmap_fragment:kx,specularmap_pars_fragment:Hx,tonemapping_fragment:Gx,tonemapping_pars_fragment:Vx,transmission_fragment:Wx,transmission_pars_fragment:qx,uv_pars_fragment:Xx,uv_pars_vertex:Yx,uv_vertex:Zx,worldpos_vertex:Kx,background_vert:Jx,background_frag:$x,backgroundCube_vert:jx,backgroundCube_frag:Qx,cube_vert:ev,cube_frag:tv,depth_vert:nv,depth_frag:iv,distance_vert:sv,distance_frag:rv,equirect_vert:ov,equirect_frag:av,linedashed_vert:lv,linedashed_frag:cv,meshbasic_vert:hv,meshbasic_frag:uv,meshlambert_vert:fv,meshlambert_frag:dv,meshmatcap_vert:pv,meshmatcap_frag:mv,meshnormal_vert:gv,meshnormal_frag:xv,meshphong_vert:vv,meshphong_frag:_v,meshphysical_vert:yv,meshphysical_frag:Mv,meshtoon_vert:bv,meshtoon_frag:Sv,points_vert:wv,points_frag:Tv,shadow_vert:Ev,shadow_frag:Av,sprite_vert:Rv,sprite_frag:Cv},Qo=class extends nn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new vo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new hn(5,5,5),r=new Dt({name:"CubemapFromEquirect",uniforms:Hs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:fn,blending:Bs});r.uniforms.tEquirect.value=t;let o=new tt(s,r),a=t.minFilter;return t.minFilter===$n&&(t.minFilter=Ct),new Ar(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},lc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Ar(1,10,null),this._boxMesh=new tt(new hn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Yi||e.mapping===us?(this._cubemapMaterial===null&&(this._cubemapMaterial=ip(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=np(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ip(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=np(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function cc(i,e,t){return new Qo(i,{minFilter:$n,generateMipmaps:e,type:dn,colorSpace:En,depthBuffer:t})}function Br(i,e,t){return new Dt({name:i,uniforms:e,vertexShader:ct.cube_vert,fragmentShader:t,side:fn,blending:Bs,depthTest:!1,depthWrite:!1})}function np(i){return Br(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ip(i){return Br(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Pv=256,sp=256,Iv=512,ru=class{constructor(e){this._cubeMapGenerator=new lc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Jo(6/r),16),Pv),a=Math.min(2*o,sp),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=cc(o,!1,!1),n.texture.minFilter=Ct);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Lv());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/a),f.sourceSize.value=a,f.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Yi||e.mapping===us?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Jo(s),sp),Iv);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=cc(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Lv(){return Br("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var We={common:{diffuse:{value:new Oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new lt}},envmap:{envMap:{value:null},envMapRotation:{value:new lt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new lt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new lt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new lt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new lt},normalScale:{value:new Me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new lt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new lt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new lt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new lt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Oe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0},uvTransform:{value:new lt}},sprite:{diffuse:{value:new Oe(16777215)},opacity:{value:1},center:{value:new Me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}}},Ti={basic:{uniforms:bn([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.fog]),vertexShader:ct.meshbasic_vert,fragmentShader:ct.meshbasic_frag},lambert:{uniforms:bn([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.fog,We.lights,{emissive:{value:new Oe(0)},envMapIntensity:{value:1}}]),vertexShader:ct.meshlambert_vert,fragmentShader:ct.meshlambert_frag},phong:{uniforms:bn([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.fog,We.lights,{emissive:{value:new Oe(0)},specular:{value:new Oe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ct.meshphong_vert,fragmentShader:ct.meshphong_frag},standard:{uniforms:bn([We.common,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.roughnessmap,We.metalnessmap,We.fog,We.lights,{emissive:{value:new Oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag},toon:{uniforms:bn([We.common,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.gradientmap,We.fog,We.lights,{emissive:{value:new Oe(0)}}]),vertexShader:ct.meshtoon_vert,fragmentShader:ct.meshtoon_frag},matcap:{uniforms:bn([We.common,We.bumpmap,We.normalmap,We.displacementmap,We.fog,{matcap:{value:null}}]),vertexShader:ct.meshmatcap_vert,fragmentShader:ct.meshmatcap_frag},points:{uniforms:bn([We.points,We.fog]),vertexShader:ct.points_vert,fragmentShader:ct.points_frag},dashed:{uniforms:bn([We.common,We.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ct.linedashed_vert,fragmentShader:ct.linedashed_frag},depth:{uniforms:bn([We.common,We.displacementmap]),vertexShader:ct.depth_vert,fragmentShader:ct.depth_frag},normal:{uniforms:bn([We.common,We.bumpmap,We.normalmap,We.displacementmap,{opacity:{value:1}}]),vertexShader:ct.meshnormal_vert,fragmentShader:ct.meshnormal_frag},sprite:{uniforms:bn([We.sprite,We.fog]),vertexShader:ct.sprite_vert,fragmentShader:ct.sprite_frag},background:{uniforms:{uvTransform:{value:new lt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ct.background_vert,fragmentShader:ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new lt}},vertexShader:ct.backgroundCube_vert,fragmentShader:ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ct.cube_vert,fragmentShader:ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ct.equirect_vert,fragmentShader:ct.equirect_frag},distance:{uniforms:bn([We.common,We.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ct.distance_vert,fragmentShader:ct.distance_frag},shadow:{uniforms:bn([We.lights,We.fog,{color:{value:new Oe(0)},opacity:{value:1}}]),vertexShader:ct.shadow_vert,fragmentShader:ct.shadow_frag}};Ti.physical={uniforms:bn([Ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new lt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new lt},clearcoatNormalScale:{value:new Me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new lt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new lt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new lt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new lt},sheen:{value:0},sheenColor:{value:new Oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new lt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new lt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new lt},transmissionSamplerSize:{value:new Me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new lt},attenuationDistance:{value:0},attenuationColor:{value:new Oe(0)},specularColor:{value:new Oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new lt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new lt},anisotropyVector:{value:new Me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new lt}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag};var oc={r:0,b:0,g:0},Nv=new Ye,wp=new lt;wp.set(-1,0,0,0,1,0,0,0,1);function Dv(i,e,t,n,s,r){let o=new Oe(0),a=s===!0?0:1,l,c,h=null,u=0,f=null,d=new WeakMap,p=null;function v(E){let M=E.isScene===!0?E.background:null;if(M&&M.isTexture){let x=M.mapping;(x===Yi||x===us||x===ko||x===Ho)&&E.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=m(E):M=e.get(M)}return M}function m(E){let M=E.background,x=d.get(E);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},d.set(E,x));let S=E.backgroundBlurriness;if(x.texture!==M||x.version!==M.pmremVersion||x.blurriness!==S){let L=M.image;if(!(L&&(M.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;p===null&&(p=new ru(i)),x.renderTarget=p.fromTexture(M,S,x.renderTarget),x.texture!==M&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),M.addEventListener("dispose",x.onTextureDispose),x.texture=M),x.version=M.pmremVersion,x.blurriness=S}return x.renderTarget.texture}function g(E){let M=!1,x=v(E);x===null?b(o,a):x&&x.isColor&&(b(x,1),M=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(E,M){let x=v(M);x&&x.isCubeTexture?(c===void 0&&(c=new tt(new hn(1,1,1),new Dt({name:"BackgroundCubeMaterial",uniforms:Hs(Ti.backgroundCube.uniforms),vertexShader:Ti.backgroundCube.vertexShader,fragmentShader:Ti.backgroundCube.fragmentShader,side:fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,L,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Nv.makeRotationFromEuler(M.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(wp),c.material.toneMapped=pt.getTransfer(x.colorSpace)!==Rt,(h!==x||u!==x.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,f=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new tt(new Yt(2,2),new Dt({name:"BackgroundMaterial",uniforms:Hs(Ti.background.uniforms),vertexShader:Ti.background.vertexShader,fragmentShader:Ti.background.fragmentShader,side:bi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=pt.getTransfer(x.colorSpace)!==Rt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,u=x.version,f=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function b(E,M){E.getRGB(oc,Qh(i)),t.buffers.color.setClear(oc.r,oc.g,oc.b,M,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(E,M=1){o.set(E),a=M,b(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(E){a=E,b(o,a)},render:g,addToRenderList:_,dispose:y}}function Uv(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(z,F,P,Y,$){let J=!1,V=u(z,Y,P,F);r!==V&&(r=V,c(r.object)),J=d(z,Y,P,$),J&&p(z,Y,P,$),$!==null&&e.update($,i.ELEMENT_ARRAY_BUFFER),(J||o)&&(o=!1,y(z,F,P,Y),$!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get($).buffer))}function l(){return i.createVertexArray()}function c(z){return i.bindVertexArray(z)}function h(z){return i.deleteVertexArray(z)}function u(z,F,P,Y){let $=Y.wireframe===!0,J=n[F.id];J===void 0&&(J={},n[F.id]=J);let V=z.isInstancedMesh===!0?z.id:0,C=J[V];C===void 0&&(C={},J[V]=C);let B=C[P.id];B===void 0&&(B={},C[P.id]=B);let q=B[$];return q===void 0&&(q=f(l()),B[$]=q),q}function f(z){let F=[],P=[],Y=[];for(let $=0;$<t;$++)F[$]=0,P[$]=0,Y[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:P,attributeDivisors:Y,object:z,attributes:{},index:null}}function d(z,F,P,Y){let $=r.attributes,J=F.attributes,V=0,C=P.getAttributes();for(let B in C)if(C[B].location>=0){let ee=$[B],ne=J[B];if(ne===void 0&&(B==="instanceMatrix"&&z.instanceMatrix&&(ne=z.instanceMatrix),B==="instanceColor"&&z.instanceColor&&(ne=z.instanceColor)),ee===void 0||ee.attribute!==ne||ne&&ee.data!==ne.data)return!0;V++}return r.attributesNum!==V||r.index!==Y}function p(z,F,P,Y){let $={},J=F.attributes,V=0,C=P.getAttributes();for(let B in C)if(C[B].location>=0){let ee=J[B];ee===void 0&&(B==="instanceMatrix"&&z.instanceMatrix&&(ee=z.instanceMatrix),B==="instanceColor"&&z.instanceColor&&(ee=z.instanceColor));let ne={};ne.attribute=ee,ee&&ee.data&&(ne.data=ee.data),$[B]=ne,V++}r.attributes=$,r.attributesNum=V,r.index=Y}function v(){let z=r.newAttributes;for(let F=0,P=z.length;F<P;F++)z[F]=0}function m(z){g(z,0)}function g(z,F){let P=r.newAttributes,Y=r.enabledAttributes,$=r.attributeDivisors;P[z]=1,Y[z]===0&&(i.enableVertexAttribArray(z),Y[z]=1),$[z]!==F&&(i.vertexAttribDivisor(z,F),$[z]=F)}function _(){let z=r.newAttributes,F=r.enabledAttributes;for(let P=0,Y=F.length;P<Y;P++)F[P]!==z[P]&&(i.disableVertexAttribArray(P),F[P]=0)}function b(z,F,P,Y,$,J,V){V===!0?i.vertexAttribIPointer(z,F,P,$,J):i.vertexAttribPointer(z,F,P,Y,$,J)}function y(z,F,P,Y){v();let $=Y.attributes,J=P.getAttributes(),V=F.defaultAttributeValues;for(let C in J){let B=J[C];if(B.location>=0){let q=$[C];if(q===void 0&&(C==="instanceMatrix"&&z.instanceMatrix&&(q=z.instanceMatrix),C==="instanceColor"&&z.instanceColor&&(q=z.instanceColor)),q!==void 0){let ee=q.normalized,ne=q.itemSize,we=e.get(q);if(we===void 0)continue;let K=we.buffer,oe=we.type,ce=we.bytesPerElement,k=oe===i.INT||oe===i.UNSIGNED_INT||q.gpuType===yl;if(q.isInterleavedBufferAttribute){let j=q.data,I=j.isInterleavedBuffer===!0?j.stride:j.itemSize,ae=q.offset;if(j.isInstancedInterleavedBuffer||j.isInstancedBufferAttribute){for(let te=0;te<B.locationSize;te++)g(B.location+te,j.meshPerAttribute);z.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let te=0;te<B.locationSize;te++)m(B.location+te);i.bindBuffer(i.ARRAY_BUFFER,K);for(let te=0;te<B.locationSize;te++)b(B.location+te,ne/B.locationSize,oe,ee,I*ce,(ae+ne/B.locationSize*te)*ce,k)}else{if(q.isInstancedBufferAttribute){for(let j=0;j<B.locationSize;j++)g(B.location+j,q.meshPerAttribute);z.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let j=0;j<B.locationSize;j++)m(B.location+j);i.bindBuffer(i.ARRAY_BUFFER,K);for(let j=0;j<B.locationSize;j++)b(B.location+j,ne/B.locationSize,oe,ee,ne*ce,ne/B.locationSize*j*ce,k)}}else if(V!==void 0){let ee=V[C];if(ee!==void 0)switch(ee.length){case 2:i.vertexAttrib2fv(B.location,ee);break;case 3:i.vertexAttrib3fv(B.location,ee);break;case 4:i.vertexAttrib4fv(B.location,ee);break;default:i.vertexAttrib1fv(B.location,ee)}}}}_()}function E(){L();for(let z in n){let F=n[z];for(let P in F){let Y=F[P];for(let $ in Y){let J=Y[$];for(let V in J)h(J[V].object),delete J[V];delete Y[$]}}delete n[z]}}function M(z){if(n[z.id]===void 0)return;let F=n[z.id];for(let P in F){let Y=F[P];for(let $ in Y){let J=Y[$];for(let V in J)h(J[V].object),delete J[V];delete Y[$]}}delete n[z.id]}function x(z){for(let F in n){let P=n[F];for(let Y in P){let $=P[Y];if($[z.id]===void 0)continue;let J=$[z.id];for(let V in J)h(J[V].object),delete J[V];delete $[z.id]}}}function S(z){for(let F in n){let P=n[F],Y=z.isInstancedMesh===!0?z.id:0,$=P[Y];if($!==void 0){for(let J in $){let V=$[J];for(let C in V)h(V[C].object),delete V[C];delete $[J]}delete P[Y],Object.keys(P).length===0&&delete n[F]}}}function L(){R(),o=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:R,dispose:E,releaseStatesOfGeometry:M,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:m,disableUnusedAttributes:_}}function Fv(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Ov(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==jn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let S=x===dn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Dn&&x!==Mn&&!S&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(et("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&et("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&et("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:_,maxVaryings:b,maxFragmentUniforms:y,maxSamples:E,samples:M}}function Bv(i){let e=this,t=null,n=0,s=!1,r=!1,o=new ai,a=new lt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,g=i.get(u);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let _=r?0:n,b=_*4,y=g.clippingState||null;l.value=y,y=h(p,f,b,d);for(let E=0;E!==b;++E)y[E]=t[E];g.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,p){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=l.value,p!==!0||m===null){let g=d+v*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<g)&&(m=new Float32Array(g));for(let b=0,y=d;b!==v;++b,y+=4)o.copy(u[b]).applyMatrix4(_,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}var rp=256,zv=3,kv=20,Tp=256,Ep=16,Hv=3,Gv=new O,Vv=new Oe,Or=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new lc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=Gv}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(Vv));let m=new Ar(n,s,h);return m.position.copy(a),m.update(l,e),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=p,e.background=v,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(rp,Jo(e))}_fromTexture(e,t){e.mapping===Yi||e.mapping===us?this._setSize(e.image.length===0?rp:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=cc(e,!1,!1),n=Math.log2(e)-zv;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=cc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Wv(),this._integrationMaterial=qv());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Ep);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Hv)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(Tp*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Xv());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function Wv(){return Br("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Tp}u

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
	`)}function qv(){return Br("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ep}},`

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
	`)}function Xv(){return Br("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${kv}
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
	`)}function Yv(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===ko||d===Ho)if(e.has(f)){let p=e.get(f).texture;return a(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let v=new Qo(p.height);return v.fromEquirectangularTexture(i,f),e.set(f,v),f.addEventListener("dispose",c),a(v.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===ko||d===Ho,v=d===Yi||d===us;if(p||v){let m=t.get(f),g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new Or(i)),m=p?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{let _=f.image;return p&&_&&_.height>0||v&&_&&l(_)?(n===null&&(n=new Or(i)),m=p?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function a(f,d){return d===ko?f.mapping=Yi:d===Ho&&(f.mapping=us),f}function l(f){let d=0,p=6;for(let v=0;v<p;v++)f[v]!==void 0&&d++;return d===p}function c(f){let d=f.target;d.removeEventListener("dispose",c);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function Zv(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Xn("WebGLRenderer: "+n+" extension not supported."),s}}}function Kv(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let v=r.get(p);v&&(e.remove(v),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,v){return s[v.id]!==void 0||(v.addEventListener("dispose",a),s[v.id]=new WeakRef(v),o.register(v,v.id,v),t.memory.geometries++),v}function h(p){let v=p.attributes;for(let m in v)e.update(v[m],i.ARRAY_BUFFER)}function u(p){let v=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let _=v!==null?v.count:m.count-1,b=m.count>=65535?gr:mr,y=new b(Math.ceil(_/3)*6,1),E=y.array;if(v!==null){let x=v.array;g=v.version;for(let S=0,L=0;S<_;S+=3){let R=x[S+0],z=x[S+1],F=x[S+2];E[L++]=R,E[L++]=z,E[L++]=z,E[L++]=F,E[L++]=F,E[L++]=R}}else{g=m.version;for(let x=0,S=0;x<_;x+=3){let L=x+0,R=x+1,z=x+2;E[S++]=L,E[S++]=R,E[S++]=R,E[S++]=z,E[S++]=z,E[S++]=L}}y.version=g;let M=r.get(p);M&&e.remove(M),r.set(p,y)}function f(p){let v=r.get(p);if(v){let m=p.index;m!==null&&v.version<m.version&&u(p)}else u(p);return r.get(p)}function d(){for(let p in s){let v=s[p].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function Jv(i,e,t){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*o),t.update(f,n,1)}function c(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*o,d),t.update(f,n,d))}function h(u,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let v=0;for(let m=0;m<d;m++)v+=f[m];t.update(v,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function $v(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:rt("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function jv(i,e,t){let n=new WeakMap,s=new Mt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let L=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",L)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],b=0;d===!0&&(b=1),p===!0&&(b=2),v===!0&&(b=3);let y=a.attributes.position.count*b,E=1;y>e.maxTextureSize&&(E=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let M=new Float32Array(y*E*4*u),x=new ho(M,y,E,u);x.type=Mn,x.needsUpdate=!0;let S=b*4;for(let R=0;R<u;R++){let z=m[R],F=g[R],P=_[R],Y=y*E*4*R;for(let $=0;$<z.count;$++){let J=$*S;d===!0&&(s.fromBufferAttribute(z,$),M[Y+J+0]=s.x,M[Y+J+1]=s.y,M[Y+J+2]=s.z,M[Y+J+3]=0),p===!0&&(s.fromBufferAttribute(F,$),M[Y+J+4]=s.x,M[Y+J+5]=s.y,M[Y+J+6]=s.z,M[Y+J+7]=0),v===!0&&(s.fromBufferAttribute(P,$),M[Y+J+8]=s.x,M[Y+J+9]=s.y,M[Y+J+10]=s.z,M[Y+J+11]=P.itemSize===4?s.w:1)}}f={count:u,texture:x,size:new Me(y,E)},n.set(a,f),a.addEventListener("dispose",L)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Qv(i,e,t,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,f=e.get(c,u);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var e_={[Ch]:"LINEAR_TONE_MAPPING",[Ph]:"REINHARD_TONE_MAPPING",[Ih]:"CINEON_TONE_MAPPING",[Lh]:"ACES_FILMIC_TONE_MAPPING",[Dh]:"AGX_TONE_MAPPING",[Uh]:"NEUTRAL_TONE_MAPPING",[Nh]:"CUSTOM_TONE_MAPPING"};function t_(i,e,t,n,s,r){let o=new nn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new wt;h.setAttribute("position",new ft([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ft([0,2,0,0,2,0],2));let u=new ll({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new tt(h,u),d=new qi(-1,1,1,-1,0,1),p=null,v=null,m=!1,g,_=null,b=[],y=!1,E=performance.now();this.setSize=function(M,x){o.setSize(M,x),a!==null&&a.setSize(M,x),l!==null&&l.setSize(M,x);for(let S=0;S<b.length;S++){let L=b[S];L.setSize&&L.setSize(M,x)}},this.setEffects=function(M){b=M,y=b.length>0&&b[0].isRenderPass===!0;let x=o.width,S=o.height;b.length>0&&a===null&&(a=new nn(x,S,{type:dn,depthBuffer:!1,stencilBuffer:!1}),l=new nn(x,S,{type:dn,depthBuffer:!1,stencilBuffer:!1}));let L=s===!0&&b.some(R=>R.needsDepthTexture===!0);L!==(o.depthTexture!==null)&&(L===!0&&c===null&&(c=new li(x,S),r===!0&&(c.format=Si,c.type=ks)),o.dispose(),o.depthTexture=L?c:null,o.resolveDepthBuffer=L,o.storeMultisampledDepthBuffer=L);for(let R=0;R<b.length;R++){let z=b[R];z.setSize&&z.setSize(x,S),L&&z.needsDepthTexture===!0&&z.setDepthTexture&&z.setDepthTexture(c)}},this.begin=function(M,x){if(m||M.toneMapping===Jn&&b.length===0)return!1;if(_=x,x!==null){let S=x.width,L=x.height;(o.width!==S||o.height!==L)&&this.setSize(S,L)}return y===!1&&M.setRenderTarget(o),g=M.toneMapping,M.toneMapping=Jn,!0},this.hasRenderPass=function(){return y},this.end=function(M){M.toneMapping=g,m=!0;let x=performance.now(),S=(x-E)/1e3;E=x;let L=o,R=a;for(let z=0;z<b.length;z++){let F=b[z];F.enabled!==!1&&(F.render(M,R,L,S),F.needsSwap!==!1&&(L=R,R=R===a?l:a))}if(p!==M.outputColorSpace||v!==M.toneMapping){p=M.outputColorSpace,v=M.toneMapping,u.defines={},pt.getTransfer(p)===Rt&&(u.defines.SRGB_TRANSFER="");let z=e_[v];z&&(u.defines[z]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=L.texture,M.setRenderTarget(_),M.render(f,d),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Ap=new tn,Rp=new li(1,1),Cp=new _o(1),Pp=new ho,Ip=new ja,Lp=new vo,op=[],ap=[],lp=new Float32Array(16),cp=new Float32Array(9),hp=new Float32Array(4);function zr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=op[s];if(r===void 0&&(r=new Float32Array(s),op[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function sn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function rn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function uc(i,e){let t=ap[e];t===void 0&&(t=new Int32Array(e),ap[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function n_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function i_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;i.uniform2fv(this.addr,e),rn(t,e)}}function s_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(sn(t,e))return;i.uniform3fv(this.addr,e),rn(t,e)}}function r_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;i.uniform4fv(this.addr,e),rn(t,e)}}function o_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(sn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),rn(t,e)}else{if(sn(t,n))return;hp.set(n),i.uniformMatrix2fv(this.addr,!1,hp),rn(t,n)}}function a_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(sn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),rn(t,e)}else{if(sn(t,n))return;cp.set(n),i.uniformMatrix3fv(this.addr,!1,cp),rn(t,n)}}function l_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(sn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),rn(t,e)}else{if(sn(t,n))return;lp.set(n),i.uniformMatrix4fv(this.addr,!1,lp),rn(t,n)}}function c_(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function h_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;i.uniform2iv(this.addr,e),rn(t,e)}}function u_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(sn(t,e))return;i.uniform3iv(this.addr,e),rn(t,e)}}function f_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;i.uniform4iv(this.addr,e),rn(t,e)}}function d_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function p_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;i.uniform2uiv(this.addr,e),rn(t,e)}}function m_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(sn(t,e))return;i.uniform3uiv(this.addr,e),rn(t,e)}}function g_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;i.uniform4uiv(this.addr,e),rn(t,e)}}function fc(i){return i.version===0&&(i.compareFunction=Xh,i.needsUpdate=!0),i}function x_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=fc(Rp):r=Ap,t.setTexture2D(e||r,s)}function v_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Ip,s)}function __(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=fc(Cp):r=Lp,t.setTextureCube(e||r,s)}function y_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Pp,s)}function M_(i){switch(i){case 5126:return n_;case 35664:return i_;case 35665:return s_;case 35666:return r_;case 35674:return o_;case 35675:return a_;case 35676:return l_;case 5124:case 35670:return c_;case 35667:case 35671:return h_;case 35668:case 35672:return u_;case 35669:case 35673:return f_;case 5125:return d_;case 36294:return p_;case 36295:return m_;case 36296:return g_;case 35678:case 36198:case 36298:case 36306:case 35682:return x_;case 35679:case 36299:case 36307:return v_;case 35680:case 36300:case 36308:case 36293:return __;case 36289:case 36303:case 36311:case 36292:return y_}}function b_(i,e){i.uniform1fv(this.addr,e)}function S_(i,e){let t=zr(e,this.size,2);i.uniform2fv(this.addr,t)}function w_(i,e){let t=zr(e,this.size,3);i.uniform3fv(this.addr,t)}function T_(i,e){let t=zr(e,this.size,4);i.uniform4fv(this.addr,t)}function E_(i,e){let t=zr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function A_(i,e){let t=zr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function R_(i,e){let t=zr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function C_(i,e){i.uniform1iv(this.addr,e)}function P_(i,e){i.uniform2iv(this.addr,e)}function I_(i,e){i.uniform3iv(this.addr,e)}function L_(i,e){i.uniform4iv(this.addr,e)}function N_(i,e){i.uniform1uiv(this.addr,e)}function D_(i,e){i.uniform2uiv(this.addr,e)}function U_(i,e){i.uniform3uiv(this.addr,e)}function F_(i,e){i.uniform4uiv(this.addr,e)}function O_(i,e,t){let n=this.cache,s=e.length,r=uc(t,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=fc(Rp):o=Ap;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function B_(i,e,t){let n=this.cache,s=e.length,r=uc(t,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Ip,r[o])}function z_(i,e,t){let n=this.cache,s=e.length,r=uc(t,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=fc(Cp):o=Lp;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function k_(i,e,t){let n=this.cache,s=e.length,r=uc(t,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Pp,r[o])}function H_(i){switch(i){case 5126:return b_;case 35664:return S_;case 35665:return w_;case 35666:return T_;case 35674:return E_;case 35675:return A_;case 35676:return R_;case 5124:case 35670:return C_;case 35667:case 35671:return P_;case 35668:case 35672:return I_;case 35669:case 35673:return L_;case 5125:return N_;case 36294:return D_;case 36295:return U_;case 36296:return F_;case 35678:case 36198:case 36298:case 36306:case 35682:return O_;case 35679:case 36299:case 36307:return B_;case 35680:case 36300:case 36308:case 36293:return z_;case 36289:case 36303:case 36311:case 36292:return k_}}var ou=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=M_(t.type)}},au=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=H_(t.type)}},lu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},iu=/(\w+)(\])?(\[|\.)?/g;function up(i,e){i.seq.push(e),i.map[e.id]=e}function G_(i,e,t){let n=i.name,s=n.length;for(iu.lastIndex=0;;){let r=iu.exec(n),o=iu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){up(t,c===void 0?new ou(a,i,e):new au(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new lu(a),up(t,u)),t=u}}}var Fr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);G_(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function fp(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var V_=37297,W_=0;function q_(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var dp=new lt;function X_(i){pt._getMatrix(dp,pt.workingColorSpace,i);let e=`mat3( ${dp.elements.map(t=>t.toFixed(4))} )`;switch(pt.getTransfer(i)){case lo:return[e,"LinearTransferOETF"];case Rt:return[e,"sRGBTransferOETF"];default:return et("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function pp(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+q_(i.getShaderSource(e),a)}else return r}function Y_(i,e){let t=X_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Z_={[Ch]:"Linear",[Ph]:"Reinhard",[Ih]:"Cineon",[Lh]:"ACESFilmic",[Dh]:"AgX",[Uh]:"Neutral",[Nh]:"Custom"};function K_(i,e){let t=Z_[e];return t===void 0?(et("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ac=new O;function J_(){pt.getLuminanceCoefficients(ac);let i=ac.x.toFixed(4),e=ac.y.toFixed(4),t=ac.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(jo).join(`
`)}function j_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Q_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function jo(i){return i!==""}function mp(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function gp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var ey=/^[ \t]*#include +<([\w\d./]+)>/gm;function cu(i){return i.replace(ey,ty)}function ty(i,e){let t=ct[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return cu(t)}var ny=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function xp(i){return i.replace(ny,iy)}function iy(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function vp(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var sy={[Os]:"SHADOWMAP_TYPE_PCF",[Rr]:"SHADOWMAP_TYPE_VSM"};function ry(i){return sy[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var oy={[us]:"ENVMAP_MODE_REFRACTION"};function ay(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":oy[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var ly={[Rh]:"ENVMAP_BLENDING_MULTIPLY",[Ld]:"ENVMAP_BLENDING_MIX",[Nd]:"ENVMAP_BLENDING_ADD"};function cy(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":ly[i.combine]||"ENVMAP_BLENDING_NONE"}function hy(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=ry(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=ay(t),u=cy(t),f=$_(t),d=j_(r),p=s.createProgram(),v,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(jo).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(jo).join(`
`),m.length>0&&(m+=`
`)):(v=[vp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(jo).join(`
`),m=[vp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Jn?"#define TONE_MAPPING":"",t.toneMapping!==Jn?ct.tonemapping_pars_fragment:"",t.toneMapping!==Jn?K_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ct.colorspace_pars_fragment,Y_("linearToOutputTexel",t.outputColorSpace),J_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(jo).join(`
`)),o=cu(o),o=mp(o,t),o=gp(o,t),a=cu(a),a=mp(a,t),a=gp(a,t),o=xp(o),a=xp(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",t.glslVersion===Zh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Zh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=g+v+o,b=g+m+a,y=fp(s,s.VERTEX_SHADER,_),E=fp(s,s.FRAGMENT_SHADER,b);s.attachShader(p,y),s.attachShader(p,E),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function M(R){if(i.debug.checkShaderErrors){let z=s.getProgramInfoLog(p)||"",F=s.getShaderInfoLog(y)||"",P=s.getShaderInfoLog(E)||"",Y=z.trim(),$=F.trim(),J=P.trim(),V=!0,C=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,y,E);else{let B=pp(s,y,"vertex"),q=pp(s,E,"fragment");rt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+Y+`
`+B+`
`+q)}else Y!==""?et("WebGLProgram: Program Info Log:",Y):($===""||J==="")&&(C=!1);C&&(R.diagnostics={runnable:V,programLog:Y,vertexShader:{log:$,prefix:v},fragmentShader:{log:J,prefix:m}})}s.deleteShader(y),s.deleteShader(E),x=new Fr(s,p),S=Q_(s,p)}let x;this.getUniforms=function(){return x===void 0&&M(this),x};let S;this.getAttributes=function(){return S===void 0&&M(this),S};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(p,V_)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=W_++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=E,this}var uy=0,hu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new uu(e),t.set(e,n)),n}},uu=class{constructor(e){this.id=uy++,this.code=e,this.usedTimes=0}};function fy(i){return i===fs||i===Yo||i===Zo}function dy(i,e,t,n,s,r){let o=new dr,a=new hu,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,S,L,R,z,F){let P=R.fog,Y=z.geometry,$=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,J=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,V=e.get(x.envMap||$,J),C=f[x.type],B=n.precision;x.precision!==null&&(B=n.getMaxPrecision(x.precision),B!==x.precision&&et("WebGLProgram.getParameters:",x.precision,"not supported, using",B,"instead."));let q=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,ee=q!==void 0?q.length:0,ne=0;Y.morphAttributes.position!==void 0&&(ne=1),Y.morphAttributes.normal!==void 0&&(ne=2),Y.morphAttributes.color!==void 0&&(ne=3);let we,K,oe,ce;if(C){let Ve=Ti[C];we=Ve.vertexShader,K=Ve.fragmentShader}else{we=x.vertexShader,K=x.fragmentShader;let Ve=a.getVertexShaderStage(x),dt=a.getFragmentShaderStage(x);a.update(x,Ve,dt),oe=Ve.id,ce=dt.id}let k=i.getRenderTarget(),j=i.state.buffers.depth.getReversed(),I=z.isInstancedMesh===!0,ae=z.isBatchedMesh===!0,te=!!x.map,fe=!!x.matcap,he=!!V,U=he&&V.isPMREMTexture===!0,N=!!x.aoMap,W=!!x.lightMap,Z=!!x.bumpMap&&x.wireframe===!1,G=!!x.normalMap,de=!!x.displacementMap,be=!!x.emissiveMap,Ie=!!x.metalnessMap,Ce=!!x.roughnessMap,Ne=x.anisotropy>0,D=x.clearcoat>0,it=x.diffuseRoughness>0,pe=x.dispersion>0,Te=x.retroreflectivity>0,le=x.iridescence>0,He=x.sheen>0,se=x.transmission>0,xe=Ne&&!!x.anisotropyMap,A=D&&!!x.clearcoatMap,w=D&&!!x.clearcoatNormalMap,Q=D&&!!x.clearcoatRoughnessMap,Se=it&&!!x.diffuseRoughnessMap,ye=le&&!!x.iridescenceMap,Le=le&&!!x.iridescenceThicknessMap,De=He&&!!x.sheenColorMap,ve=He&&!!x.sheenRoughnessMap,_e=!!x.specularMap,Fe=!!x.specularColorMap,Ke=!!x.specularIntensityMap,H=se&&!!x.transmissionMap,me=se&&!!x.thicknessMap,Ee=!!x.gradientMap,Pe=!!x.alphaMap,ke=x.alphaTest>0,Ge=!!x.alphaHash,ot=!!x.extensions,Ae=Jn;x.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(Ae=i.toneMapping);let ht=U?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,Qe={shaderID:C,shaderType:x.type,shaderName:x.name,vertexShader:we,fragmentShader:K,defines:x.defines,customVertexShaderID:oe,customFragmentShaderID:ce,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:B,batching:ae,batchingColor:ae&&z._colorsTexture!==null,instancing:I,instancingColor:I&&z.instanceColor!==null,instancingMorph:I&&z.morphTexture!==null,outputColorSpace:k===null?i.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:pt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:te,matcap:fe,envMap:he,envMapMode:he&&V.mapping,envMapPMREM:U,envMapMaxLod:U?ht.length-1:null,envMapSize:U?ht[0].width:null,aoMap:N,lightMap:W,bumpMap:Z,normalMap:G,displacementMap:de,emissiveMap:be,normalMapObjectSpace:G&&x.normalMapType===Od,normalMapTangentSpace:G&&x.normalMapType===ic,packedNormalMap:G&&x.normalMapType===ic&&fy(x.normalMap.format),metalnessMap:Ie,roughnessMap:Ce,anisotropy:Ne,anisotropyMap:xe,clearcoat:D,clearcoatMap:A,clearcoatNormalMap:w,clearcoatRoughnessMap:Q,diffuseRoughness:it,diffuseRoughnessMap:Se,dispersion:pe,retroreflection:Te,iridescence:le,iridescenceMap:ye,iridescenceThicknessMap:Le,sheen:He,sheenColorMap:De,sheenRoughnessMap:ve,specularMap:_e,specularColorMap:Fe,specularIntensityMap:Ke,transmission:se,transmissionMap:H,thicknessMap:me,gradientMap:Ee,opaque:x.transparent===!1&&x.blending===Cr&&x.alphaToCoverage===!1,alphaMap:Pe,alphaTest:ke,alphaHash:Ge,combine:x.combine,mapUv:te&&d(x.map.channel),aoMapUv:N&&d(x.aoMap.channel),lightMapUv:W&&d(x.lightMap.channel),bumpMapUv:Z&&d(x.bumpMap.channel),normalMapUv:G&&d(x.normalMap.channel),displacementMapUv:de&&d(x.displacementMap.channel),emissiveMapUv:be&&d(x.emissiveMap.channel),metalnessMapUv:Ie&&d(x.metalnessMap.channel),roughnessMapUv:Ce&&d(x.roughnessMap.channel),anisotropyMapUv:xe&&d(x.anisotropyMap.channel),clearcoatMapUv:A&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:w&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Se&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:ye&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:Le&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:De&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:ve&&d(x.sheenRoughnessMap.channel),specularMapUv:_e&&d(x.specularMap.channel),specularColorMapUv:Fe&&d(x.specularColorMap.channel),specularIntensityMapUv:Ke&&d(x.specularIntensityMap.channel),transmissionMapUv:H&&d(x.transmissionMap.channel),thicknessMapUv:me&&d(x.thicknessMap.channel),alphaMapUv:Pe&&d(x.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(G||Ne),vertexNormals:!!Y.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!Y.attributes.uv&&(te||Pe),fog:!!P,useFog:x.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||Y.attributes.normal===void 0&&G===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:j,skinning:z.isSkinnedMesh===!0,hasPositionAttribute:Y.attributes.position!==void 0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:ne,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(Ve=>Ve.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ae,decodeVideoTexture:te&&x.map.isVideoTexture===!0&&pt.getTransfer(x.map.colorSpace)===Rt,decodeVideoTextureEmissive:be&&x.emissiveMap.isVideoTexture===!0&&pt.getTransfer(x.emissiveMap.colorSpace)===Rt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Kn,flipSided:x.side===fn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:ot&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ot&&x.extensions.multiDraw===!0||ae)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Qe.vertexUv1s=l.has(1),Qe.vertexUv2s=l.has(2),Qe.vertexUv3s=l.has(3),l.clear(),Qe}function v(x){let S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(let L in x.defines)S.push(L),S.push(x.defines[L]);return x.isRawShaderMaterial===!1&&(m(S,x),g(S,x)),S.push(x.customProgramCacheKey),S.join()}function m(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function g(x,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function _(x){let S=f[x.type],L;if(S){let R=Ti[S];L=Qd.clone(R.uniforms)}else L=x.uniforms;return L}function b(x,S){let L=h.get(S);return L!==void 0?++L.usedTimes:(L=new hy(i,S,x,s),c.push(L),h.set(S,L)),L}function y(x){if(--x.usedTimes===0){let S=c.indexOf(x);c[S]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function E(x){a.remove(x)}function M(){a.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:_,acquireProgram:b,releaseProgram:y,releaseShaderCache:E,programs:c,dispose:M}}function py(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function my(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function _p(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function yp(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,p,v,m,g){let _=i[e];return _===void 0?(_={id:f.id,object:f,geometry:d,material:p,materialVariant:o(f),groupOrder:v,renderOrder:f.renderOrder,z:m,group:g},i[e]=_):(_.id=f.id,_.object=f,_.geometry=d,_.material=p,_.materialVariant=o(f),_.groupOrder=v,_.renderOrder=f.renderOrder,_.z=m,_.group=g),e++,_}function l(f,d,p,v,m,g,_){_.reversedDepth===!0&&(m=-m);let b=a(f,d,p,v,m,g);p.transmission>0?n.push(b):p.transparent===!0?s.push(b):t.push(b)}function c(f,d,p,v,m,g){let _=a(f,d,p,v,m,g);p.transmission>0?n.unshift(_):p.transparent===!0?s.unshift(_):t.unshift(_)}function h(f,d){t.length>1&&t.sort(f||my),n.length>1&&n.sort(d||_p),s.length>1&&s.sort(d||_p)}function u(){for(let f=e,d=i.length;f<d;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function gy(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new yp,i.set(n,[o])):s>=r.length?(o=new yp,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function xy(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new O,color:new Oe};break;case"SpotLight":t={position:new O,direction:new O,color:new Oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new Oe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new Oe,groundColor:new Oe};break;case"RectAreaLight":t={color:new Oe,position:new O,halfWidth:new O,halfHeight:new O};break}return i[e.id]=t,t}}}function vy(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var _y=0;function yy(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function My(i){let e=new xy,t=vy(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new O,r=new Ye,o=new Ye;function a(c){let h=0,u=0,f=0,d=0,p=0,v=0,m=0,g=0,_=0,b=0,y=0,E=0,M=0,x=0,S=0,L=0;c.sort(yy);for(let z=0,F=c.length;z<F;z++){let P=c[z],Y=P.color,$=P.intensity,J=P.distance,V=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===fs?V=P.shadow.map.texture:V=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=Y.r*$,u+=Y.g*$,f+=Y.b*$;else if(P.isSunLight){let C=e.get(P);if(C.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let B=P.shadow,q=t.get(P);q.shadowIntensity=B.intensity,q.shadowBias=B.bias,q.shadowNormalBias=B.normalBias,q.shadowRadius=B.radius,q.shadowMapSize.copy(B.mapSize).multiply(B.getFrameExtents()),n.sunShadow[p]=q,n.sunShadowMap[p]=V;let ee=B.getViewportCount();for(let ne=0;ne<ee;ne++)n.sunShadowMatrix[v+ne]=B.getMatrix(ne),n.sunShadowCascade[v+ne]=B._cascadeData[ne];v+=ee,p++}n.sun[d]=C,d++}else if(P.isDirectionalLight){let C=e.get(P);if(C.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let B=P.shadow,q=t.get(P);q.shadowIntensity=B.intensity,q.shadowBias=B.bias,q.shadowNormalBias=B.normalBias,q.shadowRadius=B.radius,q.shadowMapSize=B.mapSize,n.directionalShadow[m]=q,n.directionalShadowMap[m]=V,n.directionalShadowMatrix[m]=P.shadow.matrix,E++}n.directional[m]=C,m++}else if(P.isSpotLight){let C=e.get(P);C.position.setFromMatrixPosition(P.matrixWorld),C.color.copy(Y).multiplyScalar($),C.distance=J,C.coneCos=Math.cos(P.angle),C.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),C.decay=P.decay,n.spot[_]=C;let B=P.shadow;if(P.map&&(n.spotLightMap[S]=P.map,S++,B.updateMatrices(P),P.castShadow&&L++),n.spotLightMatrix[_]=B.matrix,P.castShadow){let q=t.get(P);q.shadowIntensity=B.intensity,q.shadowBias=B.bias,q.shadowNormalBias=B.normalBias,q.shadowRadius=B.radius,q.shadowMapSize=B.mapSize,n.spotShadow[_]=q,n.spotShadowMap[_]=V,x++}_++}else if(P.isRectAreaLight){let C=e.get(P);C.color.copy(Y).multiplyScalar($),C.halfWidth.set(P.width*.5,0,0),C.halfHeight.set(0,P.height*.5,0),n.rectArea[b]=C,b++}else if(P.isPointLight){let C=e.get(P);if(C.color.copy(P.color).multiplyScalar(P.intensity),C.distance=P.distance,C.decay=P.decay,P.castShadow){let B=P.shadow,q=t.get(P);q.shadowIntensity=B.intensity,q.shadowBias=B.bias,q.shadowNormalBias=B.normalBias,q.shadowRadius=B.radius,q.shadowMapSize=B.mapSize,q.shadowCameraNear=B.camera.near,q.shadowCameraFar=B.camera.far,n.pointShadow[g]=q,n.pointShadowMap[g]=V,n.pointShadowMatrix[g]=P.shadow.matrix,M++}n.point[g]=C,g++}else if(P.isHemisphereLight){let C=e.get(P);C.skyColor.copy(P.color).multiplyScalar($),C.groundColor.copy(P.groundColor).multiplyScalar($),n.hemi[y]=C,y++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=We.LTC_FLOAT_1,n.rectAreaLTC2=We.LTC_FLOAT_2):(n.rectAreaLTC1=We.LTC_HALF_1,n.rectAreaLTC2=We.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let R=n.hash;(R.sunLength!==d||R.directionalLength!==m||R.pointLength!==g||R.spotLength!==_||R.rectAreaLength!==b||R.hemiLength!==y||R.numSunShadows!==p||R.numDirectionalShadows!==E||R.numPointShadows!==M||R.numSpotShadows!==x||R.numSpotMaps!==S)&&(n.sun.length=d,n.directional.length=m,n.spot.length=_,n.rectArea.length=b,n.point.length=g,n.hemi.length=y,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+S-L,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=L,R.sunLength=d,R.directionalLength=m,R.pointLength=g,R.spotLength=_,R.rectAreaLength=b,R.hemiLength=y,R.numSunShadows=p,R.numDirectionalShadows=E,R.numPointShadows=M,R.numSpotShadows=x,R.numSpotMaps=S,n.version=_y++)}function l(c,h){let u=0,f=0,d=0,p=0,v=0,m=0,g=h.matrixWorldInverse;for(let _=0,b=c.length;_<b;_++){let y=c[_];if(y.isSunLight){let E=n.sun[u];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(g),u++}else if(y.isDirectionalLight){let E=n.directional[f];E.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),f++}else if(y.isSpotLight){let E=n.spot[p];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),p++}else if(y.isRectAreaLight){let E=n.rectArea[v];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),E.halfWidth.set(y.width*.5,0,0),E.halfHeight.set(0,y.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),v++}else if(y.isPointLight){let E=n.point[d];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(g),d++}else if(y.isHemisphereLight){let E=n.hemi[m];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:n}}function Mp(i){let e=new My(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):t.push(u)}function a(u){n.push(u)}function l(){e.setup(t),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function by(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Mp(i),e.set(s,[a])):r>=o.length?(a=new Mp(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Sy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,wy=`uniform sampler2D shadow_pass;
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
}`,Ty=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],Ey=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],bp=new Ye,$o=new O,su=new O;function Ay(i,e,t){let n=new as,s=new Me,r=new Me,o=new Mt,a=new cl,l=new hl,c={},h=t.maxTextureSize,u={[bi]:fn,[fn]:bi,[Kn]:Kn},f=new Dt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Me},radius:{value:4}},vertexShader:Sy,fragmentShader:wy}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new wt;p.setAttribute("position",new yt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new tt(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Os;let g=this.type;this.render=function(M,x,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;this.type===gd&&(et("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Os);let L=i.getRenderTarget(),R=i.getActiveCubeFace(),z=i.getActiveMipmapLevel(),F=i.state;F.setBlending(Bs),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let P=g!==this.type;P&&x.traverse(function(Y){Y.material&&(Array.isArray(Y.material)?Y.material.forEach($=>$.needsUpdate=!0):Y.material.needsUpdate=!0)});for(let Y=0,$=M.length;Y<$;Y++){let J=M[Y],V=J.shadow;if(V===void 0){et("WebGLShadowMap:",J,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let C=V.getFrameExtents();s.multiply(C),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/C.x),s.x=r.x*C.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/C.y),s.y=r.y*C.y,V.mapSize.y=r.y));let B=i.state.buffers.depth.getReversed();if(V.camera._reversedDepth=B,V.map===null||P===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===Rr){if(J.isPointLight){et("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new nn(s.x,s.y,{format:fs,type:dn,minFilter:Ct,magFilter:Ct,generateMipmaps:!1}),V.map.texture.name=J.name+".shadowMap",V.map.depthTexture=new li(s.x,s.y,Mn),V.map.depthTexture.name=J.name+".shadowMapDepth",V.map.depthTexture.format=Zn,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Ot,V.map.depthTexture.magFilter=Ot}else J.isPointLight?(V.map=new Qo(s.x),V.map.depthTexture=new _o(s.x,Hn)):(V.map=new nn(s.x,s.y),V.map.depthTexture=new li(s.x,s.y,Hn)),V.map.depthTexture.name=J.name+".shadowMap",V.map.depthTexture.format=Zn,this.type===Os?(V.map.depthTexture.compareFunction=B?qh:Wh,V.map.depthTexture.minFilter=Ct,V.map.depthTexture.magFilter=Ct):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Ot,V.map.depthTexture.magFilter=Ot);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let q=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();J.isPointLight!==!0&&V.updateMatrices(J,S);let ee=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:S.layers;for(let ne=0;ne<q;ne++){let we=V.getCamera(ne);if(J.isPointLight){let K=V.camera,oe=V.matrix,ce=J.distance||K.far;ce!==K.far&&(K.far=ce,K.updateProjectionMatrix()),$o.setFromMatrixPosition(J.matrixWorld),K.position.copy($o),su.copy(K.position),su.add(Ty[ne]),K.up.copy(Ey[ne]),K.lookAt(su),K.updateMatrixWorld(),oe.makeTranslation(-$o.x,-$o.y,-$o.z),bp.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),V._frustum.setFromProjectionMatrix(bp,K.coordinateSystem,K.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)i.setRenderTarget(V.map,ne),i.clear();else{ne===0&&(i.setRenderTarget(V.map),i.clear());let K=V.getViewport(ne);o.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),F.viewport(o)}n=V.getFrustum(ne),y(x,S,we,J,ee,this.type)}V.isPointLightShadow!==!0&&this.type===Rr&&_(V,S),V.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(L,R,z)};function _(M,x){let S=e.update(v);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null?M.mapPass=new nn(s.x,s.y,{format:fs,type:dn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),f.uniforms.shadow_pass.value=M.map.depthTexture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(x,null,S,f,v,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(x,null,S,d,v,null)}function b(M,x,S,L){let R=null,z=S.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(z!==void 0)R=z;else if(R=S.isPointLight===!0?l:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let F=R.uuid,P=x.uuid,Y=c[F];Y===void 0&&(Y={},c[F]=Y);let $=Y[P];$===void 0&&($=R.clone(),Y[P]=$,x.addEventListener("dispose",E)),R=$}if(R.visible=x.visible,R.wireframe=x.wireframe,L===Rr?R.side=x.shadowSide!==null?x.shadowSide:x.side:R.side=x.shadowSide!==null?x.shadowSide:u[x.side],R.alphaMap=x.alphaMap,R.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,R.map=x.map,R.clipShadows=x.clipShadows,R.clippingPlanes=x.clippingPlanes,R.clipIntersection=x.clipIntersection,R.displacementMap=x.displacementMap,R.displacementScale=x.displacementScale,R.displacementBias=x.displacementBias,R.wireframeLinewidth=x.wireframeLinewidth,R.linewidth=x.linewidth,S.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let F=i.properties.get(R);F.light=S}return R}function y(M,x,S,L,R,z){if(M.visible===!1)return;if(M.layers.test(R)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&z===Rr)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,M.matrixWorld);let Y=e.update(M),$=M.material;if(Array.isArray($)){let J=Y.groups;for(let V=0,C=J.length;V<C;V++){let B=J[V],q=$[B.materialIndex];if(q&&q.visible){let ee=b(M,q,L,z);M.onBeforeShadow(i,M,x,S,Y,ee,B),i.renderBufferDirect(S,null,Y,ee,M,B),M.onAfterShadow(i,M,x,S,Y,ee,B)}}}else if($.visible){let J=b(M,$,L,z);M.onBeforeShadow(i,M,x,S,Y,J,null),i.renderBufferDirect(S,null,Y,J,M,null),M.onAfterShadow(i,M,x,S,Y,J,null)}}let P=M.children;for(let Y=0,$=P.length;Y<$;Y++)y(P[Y],x,S,L,R,z)}function E(M){M.target.removeEventListener("dispose",E);for(let S in c){let L=c[S],R=M.target.uuid;R in L&&(L[R].dispose(),delete L[R])}}}function Ry(i,e){function t(){let H=!1,me=new Mt,Ee=null,Pe=new Mt(0,0,0,0);return{setMask:function(ke){Ee!==ke&&!H&&(i.colorMask(ke,ke,ke,ke),Ee=ke)},setLocked:function(ke){H=ke},setClear:function(ke,Ge,ot,Ae,ht){ht===!0&&(ke*=Ae,Ge*=Ae,ot*=Ae),me.set(ke,Ge,ot,Ae),Pe.equals(me)===!1&&(i.clearColor(ke,Ge,ot,Ae),Pe.copy(me))},reset:function(){H=!1,Ee=null,Pe.set(-1,0,0,0)}}}function n(){let H=!1,me=!1,Ee=null,Pe=null,ke=null;return{setReversed:function(Ge){if(me!==Ge){let ot=e.get("EXT_clip_control");Ge?ot.clipControlEXT(ot.LOWER_LEFT_EXT,ot.ZERO_TO_ONE_EXT):ot.clipControlEXT(ot.LOWER_LEFT_EXT,ot.NEGATIVE_ONE_TO_ONE_EXT),me=Ge;let Ae=ke;ke=null,this.setClear(Ae)}},getReversed:function(){return me},setTest:function(Ge){Ge?j(i.DEPTH_TEST):I(i.DEPTH_TEST)},setMask:function(Ge){Ee!==Ge&&!H&&(i.depthMask(Ge),Ee=Ge)},setFunc:function(Ge){if(me&&(Ge=Yd[Ge]),Pe!==Ge){switch(Ge){case Va:i.depthFunc(i.NEVER);break;case Wa:i.depthFunc(i.ALWAYS);break;case qa:i.depthFunc(i.LESS);break;case ss:i.depthFunc(i.LEQUAL);break;case Xa:i.depthFunc(i.EQUAL);break;case Ya:i.depthFunc(i.GEQUAL);break;case Za:i.depthFunc(i.GREATER);break;case Ka:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Pe=Ge}},setLocked:function(Ge){H=Ge},setClear:function(Ge){ke!==Ge&&(ke=Ge,me&&(Ge=1-Ge),i.clearDepth(Ge))},reset:function(){H=!1,Ee=null,Pe=null,ke=null,me=!1}}}function s(){let H=!1,me=null,Ee=null,Pe=null,ke=null,Ge=null,ot=null,Ae=null,ht=null;return{setTest:function(Qe){H||(Qe?j(i.STENCIL_TEST):I(i.STENCIL_TEST))},setMask:function(Qe){me!==Qe&&!H&&(i.stencilMask(Qe),me=Qe)},setFunc:function(Qe,Ve,dt){(Ee!==Qe||Pe!==Ve||ke!==dt)&&(i.stencilFunc(Qe,Ve,dt),Ee=Qe,Pe=Ve,ke=dt)},setOp:function(Qe,Ve,dt){(Ge!==Qe||ot!==Ve||Ae!==dt)&&(i.stencilOp(Qe,Ve,dt),Ge=Qe,ot=Ve,Ae=dt)},setLocked:function(Qe){H=Qe},setClear:function(Qe){ht!==Qe&&(i.clearStencil(Qe),ht=Qe)},reset:function(){H=!1,me=null,Ee=null,Pe=null,ke=null,Ge=null,ot=null,Ae=null,ht=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,p=[],v=null,m=!1,g=null,_=null,b=null,y=null,E=null,M=null,x=null,S=new Oe(0,0,0),L=0,R=!1,z=null,F=null,P=null,Y=null,$=null,J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,C=0,B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(C=parseFloat(/^WebGL (\d)/.exec(B)[1]),V=C>=1):B.indexOf("OpenGL ES")!==-1&&(C=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),V=C>=2);let q=null,ee={},ne=i.getParameter(i.SCISSOR_BOX),we=i.getParameter(i.VIEWPORT),K=new Mt().fromArray(ne),oe=new Mt().fromArray(we);function ce(H,me,Ee,Pe){let ke=new Uint8Array(4),Ge=i.createTexture();i.bindTexture(H,Ge),i.texParameteri(H,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(H,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ot=0;ot<Ee;ot++)H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY?i.texImage3D(me,0,i.RGBA,1,1,Pe,0,i.RGBA,i.UNSIGNED_BYTE,ke):i.texImage2D(me+ot,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ke);return Ge}let k={};k[i.TEXTURE_2D]=ce(i.TEXTURE_2D,i.TEXTURE_2D,1),k[i.TEXTURE_CUBE_MAP]=ce(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),k[i.TEXTURE_2D_ARRAY]=ce(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),k[i.TEXTURE_3D]=ce(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),j(i.DEPTH_TEST),o.setFunc(ss),G(!1),de(wh),j(i.CULL_FACE),W(Bs);function j(H){h[H]!==!0&&(i.enable(H),h[H]=!0)}function I(H){h[H]!==!1&&(i.disable(H),h[H]=!1)}function ae(H,me){return H===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===me&&f[i.READ_FRAMEBUFFER]===me?!1:(i.bindFramebuffer(i.FRAMEBUFFER,me),f[i.DRAW_FRAMEBUFFER]=me,f[i.READ_FRAMEBUFFER]=me,!0):f[H]===me?!1:(i.bindFramebuffer(H,me),f[H]=me,!0)}function te(H){return H===i.FRAMEBUFFER&&(H=i.DRAW_FRAMEBUFFER),f[H]||null}function fe(H,me){let Ee=p,Pe=!1;if(H){Ee=d.get(me),Ee===void 0&&(Ee=[],d.set(me,Ee));let ke=H.textures;if(Ee.length!==ke.length||Ee[0]!==i.COLOR_ATTACHMENT0){for(let Ge=0,ot=ke.length;Ge<ot;Ge++)Ee[Ge]=i.COLOR_ATTACHMENT0+Ge;Ee.length=ke.length,Pe=!0}}else Ee[0]!==i.BACK&&(Ee[0]=i.BACK,Pe=!0);Pe&&i.drawBuffers(Ee)}function he(H){return v!==H?(i.useProgram(H),v=H,!0):!1}let U={[zs]:i.FUNC_ADD,[xd]:i.FUNC_SUBTRACT,[vd]:i.FUNC_REVERSE_SUBTRACT};U[_d]=i.MIN,U[yd]=i.MAX;let N={[zo]:i.ZERO,[Pr]:i.ONE,[Md]:i.SRC_COLOR,[Ir]:i.SRC_ALPHA,[Ad]:i.SRC_ALPHA_SATURATE,[Td]:i.DST_COLOR,[Sd]:i.DST_ALPHA,[bd]:i.ONE_MINUS_SRC_COLOR,[Lr]:i.ONE_MINUS_SRC_ALPHA,[Ed]:i.ONE_MINUS_DST_COLOR,[wd]:i.ONE_MINUS_DST_ALPHA,[Rd]:i.CONSTANT_COLOR,[Cd]:i.ONE_MINUS_CONSTANT_COLOR,[Pd]:i.CONSTANT_ALPHA,[Id]:i.ONE_MINUS_CONSTANT_ALPHA};function W(H,me,Ee,Pe,ke,Ge,ot,Ae,ht,Qe){if(H===Bs){m===!0&&(I(i.BLEND),m=!1);return}if(m===!1&&(j(i.BLEND),m=!0),H!==Bo){if(H!==g||Qe!==R){if((_!==zs||E!==zs)&&(i.blendEquation(i.FUNC_ADD),_=zs,E=zs),Qe)switch(H){case Cr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Th:i.blendFunc(i.ONE,i.ONE);break;case Eh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ah:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:rt("WebGLState: Invalid blending: ",H);break}else switch(H){case Cr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Th:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Eh:rt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ah:rt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:rt("WebGLState: Invalid blending: ",H);break}b=null,y=null,M=null,x=null,S.set(0,0,0),L=0,g=H,R=Qe}return}ke=ke||me,Ge=Ge||Ee,ot=ot||Pe,(me!==_||ke!==E)&&(i.blendEquationSeparate(U[me],U[ke]),_=me,E=ke),(Ee!==b||Pe!==y||Ge!==M||ot!==x)&&(i.blendFuncSeparate(N[Ee],N[Pe],N[Ge],N[ot]),b=Ee,y=Pe,M=Ge,x=ot),(Ae.equals(S)===!1||ht!==L)&&(i.blendColor(Ae.r,Ae.g,Ae.b,ht),S.copy(Ae),L=ht),g=H,R=!1}function Z(H,me){H.side===Kn?I(i.CULL_FACE):j(i.CULL_FACE);let Ee=H.side===fn;me&&(Ee=!Ee),G(Ee),H.blending===Cr&&H.transparent===!1?W(Bs):W(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),o.setFunc(H.depthFunc),o.setTest(H.depthTest),o.setMask(H.depthWrite),r.setMask(H.colorWrite);let Pe=H.stencilWrite;a.setTest(Pe),Pe&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),Ie(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?j(i.SAMPLE_ALPHA_TO_COVERAGE):I(i.SAMPLE_ALPHA_TO_COVERAGE)}function G(H){z!==H&&(H?i.frontFace(i.CW):i.frontFace(i.CCW),z=H)}function de(H){H!==pd?(j(i.CULL_FACE),H!==F&&(H===wh?i.cullFace(i.BACK):H===md?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):I(i.CULL_FACE),F=H}function be(H){H!==P&&(V&&i.lineWidth(H),P=H)}function Ie(H,me,Ee){H?(j(i.POLYGON_OFFSET_FILL),(Y!==me||$!==Ee)&&(Y=me,$=Ee,o.getReversed()&&(me=-me,Ee=-Ee),i.polygonOffset(me,Ee))):I(i.POLYGON_OFFSET_FILL)}function Ce(H){H?j(i.SCISSOR_TEST):I(i.SCISSOR_TEST)}function Ne(H){H===void 0&&(H=i.TEXTURE0+J-1),q!==H&&(i.activeTexture(H),q=H)}function D(H,me,Ee){Ee===void 0&&(q===null?Ee=i.TEXTURE0+J-1:Ee=q);let Pe=ee[Ee];Pe===void 0&&(Pe={type:void 0,texture:void 0},ee[Ee]=Pe),(Pe.type!==H||Pe.texture!==me)&&(q!==Ee&&(i.activeTexture(Ee),q=Ee),i.bindTexture(H,me||k[H]),Pe.type=H,Pe.texture=me)}function it(){let H=ee[q];H!==void 0&&H.type!==void 0&&(i.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function pe(){try{i.compressedTexImage2D(...arguments)}catch(H){rt("WebGLState:",H)}}function Te(){try{i.compressedTexImage3D(...arguments)}catch(H){rt("WebGLState:",H)}}function le(){try{i.texSubImage2D(...arguments)}catch(H){rt("WebGLState:",H)}}function He(){try{i.texSubImage3D(...arguments)}catch(H){rt("WebGLState:",H)}}function se(){try{i.compressedTexSubImage2D(...arguments)}catch(H){rt("WebGLState:",H)}}function xe(){try{i.compressedTexSubImage3D(...arguments)}catch(H){rt("WebGLState:",H)}}function A(){try{i.texStorage2D(...arguments)}catch(H){rt("WebGLState:",H)}}function w(){try{i.texStorage3D(...arguments)}catch(H){rt("WebGLState:",H)}}function Q(){try{i.texImage2D(...arguments)}catch(H){rt("WebGLState:",H)}}function Se(){try{i.texImage3D(...arguments)}catch(H){rt("WebGLState:",H)}}function ye(H){return u[H]!==void 0?u[H]:i.getParameter(H)}function Le(H,me){u[H]!==me&&(i.pixelStorei(H,me),u[H]=me)}function De(H){K.equals(H)===!1&&(i.scissor(H.x,H.y,H.z,H.w),K.copy(H))}function ve(H){oe.equals(H)===!1&&(i.viewport(H.x,H.y,H.z,H.w),oe.copy(H))}function _e(H,me){let Ee=c.get(me);Ee===void 0&&(Ee=new WeakMap,c.set(me,Ee));let Pe=Ee.get(H);Pe===void 0&&(Pe=i.getUniformBlockIndex(me,H.name),i.uniformBlockBinding(me,Pe,Pe),Ee.set(H,Pe))}function Fe(H,me,Ee){let ke=c.get(me).get(H);l[ke]!==Ee&&(i.bindBufferBase(i.UNIFORM_BUFFER,ke,Ee),l[ke]=Ee)}function Ke(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},q=null,ee={},f={},l={},d=new WeakMap,p=[],v=null,m=!1,g=null,_=null,b=null,y=null,E=null,M=null,x=null,S=new Oe(0,0,0),L=0,R=!1,z=null,F=null,P=null,Y=null,$=null,K.set(0,0,i.canvas.width,i.canvas.height),oe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:j,disable:I,bindFramebuffer:ae,getBoundFramebuffer:te,drawBuffers:fe,useProgram:he,setBlending:W,setMaterial:Z,setFlipSided:G,setCullFace:de,setLineWidth:be,setPolygonOffset:Ie,setScissorTest:Ce,activeTexture:Ne,bindTexture:D,unbindTexture:it,compressedTexImage2D:pe,compressedTexImage3D:Te,texImage2D:Q,texImage3D:Se,pixelStorei:Le,getParameter:ye,updateUBOMapping:_e,uniformBlockBinding:Fe,texStorage2D:A,texStorage3D:w,texSubImage2D:le,texSubImage3D:He,compressedTexSubImage2D:se,compressedTexSubImage3D:xe,scissor:De,viewport:ve,reset:Ke}}function Cy(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Me,h=new WeakMap,u=new Set,f,d=new WeakMap,p=new Set,v=new FinalizationRegistry(A=>p.delete(A)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,w){return m?new OffscreenCanvas(A,w):hr("canvas")}function _(A,w,Q){let Se=1,ye=xe(A);if((ye.width>Q||ye.height>Q)&&(Se=Q/Math.max(ye.width,ye.height)),Se<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let Le=Math.floor(Se*ye.width),De=Math.floor(Se*ye.height);f===void 0&&(f=g(Le,De));let ve=w?g(Le,De):f;return ve.width=Le,ve.height=De,ve.getContext("2d").drawImage(A,0,0,Le,De),et("WebGLRenderer: Texture has been resized from ("+ye.width+"x"+ye.height+") to ("+Le+"x"+De+")."),ve}else return"data"in A&&et("WebGLRenderer: Image in DataTexture is too big ("+ye.width+"x"+ye.height+")."),A;return A}function b(A){return A.type===Mn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:A.generateMipmaps}function y(A){i.generateMipmap(A)}function E(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(A,w,Q,Se,ye,Le=!1){if(A!==null){if(i[A]!==void 0)return i[A];et("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let De;Se&&(De=e.get("EXT_texture_norm16"),De||et("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ve=w;if(w===i.RED&&(Q===i.FLOAT&&(ve=i.R32F),Q===i.HALF_FLOAT&&(ve=i.R16F),Q===i.UNSIGNED_BYTE&&(ve=i.R8),Q===i.UNSIGNED_SHORT&&De&&(ve=De.R16_EXT),Q===i.SHORT&&De&&(ve=De.R16_SNORM_EXT)),w===i.RED_INTEGER&&(Q===i.UNSIGNED_BYTE&&(ve=i.R8UI),Q===i.UNSIGNED_SHORT&&(ve=i.R16UI),Q===i.UNSIGNED_INT&&(ve=i.R32UI),Q===i.BYTE&&(ve=i.R8I),Q===i.SHORT&&(ve=i.R16I),Q===i.INT&&(ve=i.R32I)),w===i.RG&&(Q===i.FLOAT&&(ve=i.RG32F),Q===i.HALF_FLOAT&&(ve=i.RG16F),Q===i.UNSIGNED_BYTE&&(ve=i.RG8),Q===i.UNSIGNED_SHORT&&De&&(ve=De.RG16_EXT),Q===i.SHORT&&De&&(ve=De.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(Q===i.UNSIGNED_BYTE&&(ve=i.RG8UI),Q===i.UNSIGNED_SHORT&&(ve=i.RG16UI),Q===i.UNSIGNED_INT&&(ve=i.RG32UI),Q===i.BYTE&&(ve=i.RG8I),Q===i.SHORT&&(ve=i.RG16I),Q===i.INT&&(ve=i.RG32I)),w===i.RGB_INTEGER&&(Q===i.UNSIGNED_BYTE&&(ve=i.RGB8UI),Q===i.UNSIGNED_SHORT&&(ve=i.RGB16UI),Q===i.UNSIGNED_INT&&(ve=i.RGB32UI),Q===i.BYTE&&(ve=i.RGB8I),Q===i.SHORT&&(ve=i.RGB16I),Q===i.INT&&(ve=i.RGB32I)),w===i.RGBA_INTEGER&&(Q===i.UNSIGNED_BYTE&&(ve=i.RGBA8UI),Q===i.UNSIGNED_SHORT&&(ve=i.RGBA16UI),Q===i.UNSIGNED_INT&&(ve=i.RGBA32UI),Q===i.BYTE&&(ve=i.RGBA8I),Q===i.SHORT&&(ve=i.RGBA16I),Q===i.INT&&(ve=i.RGBA32I)),w===i.RGB&&(Q===i.UNSIGNED_SHORT&&De&&(ve=De.RGB16_EXT),Q===i.SHORT&&De&&(ve=De.RGB16_SNORM_EXT),Q===i.UNSIGNED_INT_5_9_9_9_REV&&(ve=i.RGB9_E5),Q===i.UNSIGNED_INT_10F_11F_11F_REV&&(ve=i.R11F_G11F_B10F)),w===i.RGBA){let _e=Le?lo:pt.getTransfer(ye);Q===i.FLOAT&&(ve=i.RGBA32F),Q===i.HALF_FLOAT&&(ve=i.RGBA16F),Q===i.UNSIGNED_BYTE&&(ve=_e===Rt?i.SRGB8_ALPHA8:i.RGBA8),Q===i.UNSIGNED_SHORT&&De&&(ve=De.RGBA16_EXT),Q===i.SHORT&&De&&(ve=De.RGBA16_SNORM_EXT),Q===i.UNSIGNED_SHORT_4_4_4_4&&(ve=i.RGBA4),Q===i.UNSIGNED_SHORT_5_5_5_1&&(ve=i.RGB5_A1)}return(ve===i.R16F||ve===i.R32F||ve===i.RG16F||ve===i.RG32F||ve===i.RGBA16F||ve===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ve}function x(A,w){let Q;return A?w===null||w===Hn||w===ks?Q=i.DEPTH24_STENCIL8:w===Mn?Q=i.DEPTH32F_STENCIL8:w===Dr&&(Q=i.DEPTH24_STENCIL8,et("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Hn||w===ks?Q=i.DEPTH_COMPONENT24:w===Mn?Q=i.DEPTH_COMPONENT32F:w===Dr&&(Q=i.DEPTH_COMPONENT16),Q}function S(A,w){return b(A)===!0||A.isFramebufferTexture&&A.minFilter!==Ot&&A.minFilter!==Ct?Math.log2(Math.max(w.width,w.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?w.mipmaps.length:1}function L(A){let w=new WeakRef(A);n.get(A).__ref=w,p.add(w),v.register(A,w,w)}function R(A){let w=n.get(A).__ref;w!==void 0&&(p.delete(w),v.unregister(w))}function z(A){P(A.target)}function F(A){Y(A.target)}function P(A){A.removeEventListener("dispose",z),R(A),J(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&u.delete(A)}function Y(A){A.removeEventListener("dispose",F),R(A),C(A)}function $(){for(let A of p){let w=A.deref();w!==void 0&&(w.isRenderTarget===!0?Y(w):P(w))}p.clear(),u.clear()}function J(A){let w=n.get(A);if(w.__webglInit===void 0)return;let Q=A.source,Se=d.get(Q);if(Se){let ye=Se[w.__cacheKey];ye.usedTimes--,ye.usedTimes===0&&V(A),Object.keys(Se).length===0&&d.delete(Q)}n.remove(A)}function V(A){let w=n.get(A);i.deleteTexture(w.__webglTexture);let Q=A.source,Se=d.get(Q);delete Se[w.__cacheKey],o.memory.textures--}function C(A){let w=n.get(A);w.__depthDisposeCallback&&w.__depthDisposeCallback();let Q=A.depthTexture;if(Q&&Q.renderTarget===A&&P(Q),A.isWebGLCubeRenderTarget)for(let ye=0;ye<6;ye++){if(Array.isArray(w.__webglFramebuffer[ye]))for(let Le=0;Le<w.__webglFramebuffer[ye].length;Le++)i.deleteFramebuffer(w.__webglFramebuffer[ye][Le]);else i.deleteFramebuffer(w.__webglFramebuffer[ye]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[ye])}else{if(Array.isArray(w.__webglFramebuffer))for(let ye=0;ye<w.__webglFramebuffer.length;ye++)i.deleteFramebuffer(w.__webglFramebuffer[ye]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ye=0;ye<w.__webglColorRenderbuffer.length;ye++)w.__webglColorRenderbuffer[ye]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[ye]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let Se=A.textures;for(let ye=0,Le=Se.length;ye<Le;ye++){let De=n.get(Se[ye]);De.__webglTexture&&(i.deleteTexture(De.__webglTexture),o.memory.textures--),n.remove(Se[ye])}n.remove(A)}let B=0;function q(){B=0}function ee(){return B}function ne(A){B=A}function we(){let A=B;return A>=s.maxTextures&&et("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),B+=1,A}function K(A){let w=[];return w.push(A.wrapS),w.push(A.wrapT),w.push(A.wrapR||0),w.push(A.magFilter),w.push(A.minFilter),w.push(A.anisotropy),w.push(A.internalFormat),w.push(A.format),w.push(A.type),w.push(A.generateMipmaps),w.push(A.mipmapsAutoUpdate),w.push(A.premultiplyAlpha),w.push(A.flipY),w.push(A.unpackAlignment),w.push(A.colorSpace),w.join()}function oe(A,w){let Q=n.get(A);if(A.isVideoTexture&&He(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&Q.__version!==A.version){let Se=A.image;if(Se===null)et("WebGLRenderer: Texture marked for update but no image data found.");else if(Se.complete===!1)et("WebGLRenderer: Texture marked for update but image is incomplete");else{W(Q,A,w);return}}else A.isExternalTexture&&(Q.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,Q.__webglTexture,i.TEXTURE0+w)}function ce(A,w){let Q=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&Q.__version!==A.version){W(Q,A,w);return}else A.isExternalTexture&&(Q.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,Q.__webglTexture,i.TEXTURE0+w)}function k(A,w){let Q=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&Q.__version!==A.version){W(Q,A,w);return}t.bindTexture(i.TEXTURE_3D,Q.__webglTexture,i.TEXTURE0+w)}function j(A,w){let Q=n.get(A);if(A.version>0&&Q.__version!==A.version){Z(Q,A,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture,i.TEXTURE0+w)}let I={[Yn]:i.REPEAT,[Cn]:i.CLAMP_TO_EDGE,[lr]:i.MIRRORED_REPEAT},ae={[Ot]:i.NEAREST,[Nr]:i.NEAREST_MIPMAP_NEAREST,[Go]:i.NEAREST_MIPMAP_LINEAR,[Ct]:i.LINEAR,[_l]:i.LINEAR_MIPMAP_NEAREST,[$n]:i.LINEAR_MIPMAP_LINEAR},te={[zd]:i.NEVER,[Xh]:i.ALWAYS,[kd]:i.LESS,[Wh]:i.LEQUAL,[Hd]:i.EQUAL,[qh]:i.GEQUAL,[Gd]:i.GREATER,[Vd]:i.NOTEQUAL};function fe(A,w){let Q=w.magFilter,Se=w.minFilter;if(w.type===Mn&&w.format!==Zn&&w.format!==Si&&e.has("OES_texture_float_linear")===!1&&((Q!==Ot||Se!==Ot&&Se!==Nr)&&Xn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Q=Ot,Se=Se!==Ot&&Se!==Ct&&w.mipmaps.length>0?Nr:Ot),i.texParameteri(A,i.TEXTURE_WRAP_S,I[w.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,I[w.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,I[w.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,ae[Q]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,ae[Se]),w.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,te[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Ot||w.minFilter!==Go&&w.minFilter!==$n||w.type===Mn&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let ye=e.get("EXT_texture_filter_anisotropic");i.texParameterf(A,ye.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function he(A,w){let Q=!1;A.__webglInit===void 0&&(A.__webglInit=!0,w.addEventListener("dispose",z),L(w));let Se=w.source,ye=d.get(Se);ye===void 0&&(ye={},d.set(Se,ye));let Le=K(w);if(Le!==A.__cacheKey){ye[Le]===void 0&&(ye[Le]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Q=!0),ye[Le].usedTimes++;let De=ye[A.__cacheKey];De!==void 0&&(ye[A.__cacheKey].usedTimes--,De.usedTimes===0&&V(w)),A.__cacheKey=Le,A.__webglTexture=ye[Le].texture}return Q}function U(A,w,Q){return Math.floor(Math.floor(A/Q)/w)}function N(A,w,Q,Se){let Le=A.updateRanges;if(Le.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,Q,Se,w.data);else{Le.sort((Ke,H)=>Ke.start-H.start);let De=0;for(let Ke=1;Ke<Le.length;Ke++){let H=Le[De],me=Le[Ke],Ee=H.start+H.count,Pe=U(me.start,w.width,4),ke=U(H.start,w.width,4);me.start<=Ee+1&&Pe===ke&&U(me.start+me.count-1,w.width,4)===Pe?H.count=Math.max(H.count,me.start+me.count-H.start):(++De,Le[De]=me)}Le.length=De+1;let ve=t.getParameter(i.UNPACK_ROW_LENGTH),_e=t.getParameter(i.UNPACK_SKIP_PIXELS),Fe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let Ke=0,H=Le.length;Ke<H;Ke++){let me=Le[Ke],Ee=Math.floor(me.start/4),Pe=Math.ceil(me.count/4),ke=Ee%w.width,Ge=Math.floor(Ee/w.width),ot=Pe,Ae=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ke),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ge),t.texSubImage2D(i.TEXTURE_2D,0,ke,Ge,ot,Ae,Q,Se,w.data)}A.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ve),t.pixelStorei(i.UNPACK_SKIP_PIXELS,_e),t.pixelStorei(i.UNPACK_SKIP_ROWS,Fe)}}function W(A,w,Q){let Se=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(Se=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(Se=i.TEXTURE_3D);let ye=he(A,w),Le=w.source;t.bindTexture(Se,A.__webglTexture,i.TEXTURE0+Q);let De=n.get(Le);if(Le.version!==De.__version||ye===!0){if(t.activeTexture(i.TEXTURE0+Q),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let Ae=pt.getPrimaries(pt.workingColorSpace),ht=w.colorSpace===Zi?null:pt.getPrimaries(w.colorSpace),Qe=w.colorSpace===Zi||Ae===ht?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qe)}t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let _e=_(w.image,!1,s.maxTextureSize);_e=se(w,_e);let Fe=r.convert(w.format,w.colorSpace),Ke=r.convert(w.type),H=M(w.internalFormat,Fe,Ke,w.normalized,w.colorSpace,w.isVideoTexture);fe(Se,w);let me,Ee=w.mipmaps,Pe=w.isVideoTexture!==!0,ke=De.__version===void 0||ye===!0,Ge=Le.dataReady,ot=S(w,_e);if(w.isDepthTexture)H=x(w.format===Si,w.type),ke&&(Pe?t.texStorage2D(i.TEXTURE_2D,1,H,_e.width,_e.height):t.texImage2D(i.TEXTURE_2D,0,H,_e.width,_e.height,0,Fe,Ke,null));else if(w.isDataTexture)if(Ee.length>0){Pe&&ke&&t.texStorage2D(i.TEXTURE_2D,ot,H,Ee[0].width,Ee[0].height);for(let Ae=0,ht=Ee.length;Ae<ht;Ae++)me=Ee[Ae],Pe?Ge&&t.texSubImage2D(i.TEXTURE_2D,Ae,0,0,me.width,me.height,Fe,Ke,me.data):t.texImage2D(i.TEXTURE_2D,Ae,H,me.width,me.height,0,Fe,Ke,me.data);w.generateMipmaps=!1}else Pe?(ke&&t.texStorage2D(i.TEXTURE_2D,ot,H,_e.width,_e.height),Ge&&N(w,_e,Fe,Ke)):t.texImage2D(i.TEXTURE_2D,0,H,_e.width,_e.height,0,Fe,Ke,_e.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Pe&&ke&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ot,H,Ee[0].width,Ee[0].height,_e.depth);for(let Ae=0,ht=Ee.length;Ae<ht;Ae++)if(me=Ee[Ae],w.format!==jn)if(Fe!==null)if(Pe){if(Ge)if(w.layerUpdates.size>0){let Qe=nu(me.width,me.height,w.format,w.type);for(let Ve of w.layerUpdates){let dt=me.data.subarray(Ve*Qe/me.data.BYTES_PER_ELEMENT,(Ve+1)*Qe/me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ae,0,0,Ve,me.width,me.height,1,Fe,dt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ae,0,0,0,me.width,me.height,_e.depth,Fe,me.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Ae,H,me.width,me.height,_e.depth,0,me.data,0,0);else et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Pe?Ge&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Ae,0,0,0,me.width,me.height,_e.depth,Fe,Ke,me.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Ae,H,me.width,me.height,_e.depth,0,Fe,Ke,me.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{Pe&&ke&&t.texStorage2D(i.TEXTURE_2D,ot,H,Ee[0].width,Ee[0].height);for(let Ae=0,ht=Ee.length;Ae<ht;Ae++)me=Ee[Ae],w.format!==jn?Fe!==null?Pe?Ge&&t.compressedTexSubImage2D(i.TEXTURE_2D,Ae,0,0,me.width,me.height,Fe,me.data):t.compressedTexImage2D(i.TEXTURE_2D,Ae,H,me.width,me.height,0,me.data):et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Pe?Ge&&t.texSubImage2D(i.TEXTURE_2D,Ae,0,0,me.width,me.height,Fe,Ke,me.data):t.texImage2D(i.TEXTURE_2D,Ae,H,me.width,me.height,0,Fe,Ke,me.data)}else if(w.isDataArrayTexture)if(Pe){if(ke&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ot,H,_e.width,_e.height,_e.depth),Ge)if(w.layerUpdates.size>0){let Ae=nu(_e.width,_e.height,w.format,w.type);for(let ht of w.layerUpdates){let Qe=_e.data.subarray(ht*Ae/_e.data.BYTES_PER_ELEMENT,(ht+1)*Ae/_e.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ht,_e.width,_e.height,1,Fe,Ke,Qe)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,_e.width,_e.height,_e.depth,Fe,Ke,_e.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,H,_e.width,_e.height,_e.depth,0,Fe,Ke,_e.data);else if(w.isData3DTexture)Pe?(ke&&t.texStorage3D(i.TEXTURE_3D,ot,H,_e.width,_e.height,_e.depth),Ge&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,_e.width,_e.height,_e.depth,Fe,Ke,_e.data)):t.texImage3D(i.TEXTURE_3D,0,H,_e.width,_e.height,_e.depth,0,Fe,Ke,_e.data);else if(w.isFramebufferTexture){if(ke)if(Pe)t.texStorage2D(i.TEXTURE_2D,ot,H,_e.width,_e.height);else{let Ae=_e.width,ht=_e.height;for(let Qe=0;Qe<ot;Qe++)t.texImage2D(i.TEXTURE_2D,Qe,H,Ae,ht,0,Fe,Ke,null),Ae>>=1,ht>>=1}}else if(w.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let Ae=i.canvas;if(Ae.getAttribute("content")!=="drawable"&&Ae.setAttribute("content","drawable"),_e.hasAttribute("drawable")||_e.setAttribute("drawable",""),_e.parentNode!==Ae){Ae.appendChild(_e),u.add(w),Ae.onpaint=dt=>{let jt=dt.changedElements;for(let ti of u)jt.includes(ti.image)&&(ti.needsUpdate=!0)},Ae.requestPaint();return}let ht;try{ht=Ae.getElementImageDefaultSize(_e)}catch(dt){if(dt.name!=="InvalidStateError")throw dt;Ae.requestPaint();return}let Qe=Math.ceil(ht.width),Ve=Math.ceil(ht.height);if(Qe===0||Ve===0)return;(ke||A.__width!==Qe||A.__height!==Ve)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Qe,Ve,0,i.RGBA,i.UNSIGNED_BYTE,null),A.__width=Qe,A.__height=Ve),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,_e,{width:Qe,height:Ve}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ee.length>0){if(Pe&&ke){let Ae=xe(Ee[0]);t.texStorage2D(i.TEXTURE_2D,ot,H,Ae.width,Ae.height)}for(let Ae=0,ht=Ee.length;Ae<ht;Ae++)me=Ee[Ae],Pe?Ge&&t.texSubImage2D(i.TEXTURE_2D,Ae,0,0,Fe,Ke,me):t.texImage2D(i.TEXTURE_2D,Ae,H,Fe,Ke,me);w.generateMipmaps=!1}else if(Pe){if(ke){let Ae=xe(_e);t.texStorage2D(i.TEXTURE_2D,ot,H,Ae.width,Ae.height)}Ge&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Fe,Ke,_e)}else t.texImage2D(i.TEXTURE_2D,0,H,Fe,Ke,_e);b(w)&&w.mipmapsAutoUpdate===!0&&y(Se),De.__version=Le.version,w.onUpdate&&w.onUpdate(w)}A.__version=w.version}function Z(A,w,Q){if(w.image.length!==6)return;let Se=he(A,w),ye=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+Q);let Le=n.get(ye);if(ye.version!==Le.__version||Se===!0){t.activeTexture(i.TEXTURE0+Q);let De=pt.getPrimaries(pt.workingColorSpace),ve=w.colorSpace===Zi?null:pt.getPrimaries(w.colorSpace),_e=w.colorSpace===Zi||De===ve?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,_e);let Fe=w.isCompressedTexture||w.image[0].isCompressedTexture,Ke=w.image[0]&&w.image[0].isDataTexture,H=[];for(let Ve=0;Ve<6;Ve++)!Fe&&!Ke?H[Ve]=_(w.image[Ve],!0,s.maxCubemapSize):H[Ve]=Ke?w.image[Ve].image:w.image[Ve],H[Ve]=se(w,H[Ve]);let me=H[0],Ee=r.convert(w.format,w.colorSpace),Pe=r.convert(w.type),ke=M(w.internalFormat,Ee,Pe,w.normalized,w.colorSpace),Ge=w.isVideoTexture!==!0,ot=Le.__version===void 0||Se===!0,Ae=ye.dataReady,ht=S(w,me);fe(i.TEXTURE_CUBE_MAP,w);let Qe;if(w.isDepthTexture){if(ke=x(w.format===Si,w.type),ot)if(Ge)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ke,me.width,me.height);else for(let Ve=0;Ve<6;Ve++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,0,ke,me.width,me.height,0,Ee,Pe,null)}else if(Fe){Ge&&ot&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ht,ke,me.width,me.height);for(let Ve=0;Ve<6;Ve++){Qe=H[Ve].mipmaps;for(let dt=0;dt<Qe.length;dt++){let jt=Qe[dt];w.format!==jn?Ee!==null?Ge?Ae&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,dt,0,0,jt.width,jt.height,Ee,jt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,dt,ke,jt.width,jt.height,0,jt.data):et("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ge?Ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,dt,0,0,jt.width,jt.height,Ee,Pe,jt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,dt,ke,jt.width,jt.height,0,Ee,Pe,jt.data)}}}else{if(Qe=w.mipmaps,Ge&&ot){Qe.length>0&&ht++;let Ve=xe(H[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ht,ke,Ve.width,Ve.height)}for(let Ve=0;Ve<6;Ve++)if(Ke){Ge?Ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,0,0,0,H[Ve].width,H[Ve].height,Ee,Pe,H[Ve].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,0,ke,H[Ve].width,H[Ve].height,0,Ee,Pe,H[Ve].data);for(let dt=0;dt<Qe.length;dt++){let ti=Qe[dt].image[Ve].image;Ge?Ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,dt+1,0,0,ti.width,ti.height,Ee,Pe,ti.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,dt+1,ke,ti.width,ti.height,0,Ee,Pe,ti.data)}}else{Ge?Ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,0,0,0,Ee,Pe,H[Ve]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,0,ke,Ee,Pe,H[Ve]);for(let dt=0;dt<Qe.length;dt++){let jt=Qe[dt];Ge?Ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,dt+1,0,0,Ee,Pe,jt.image[Ve]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,dt+1,ke,Ee,Pe,jt.image[Ve])}}}b(w)&&w.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),Le.__version=ye.version,w.onUpdate&&w.onUpdate(w)}A.__version=w.version}function G(A,w,Q,Se,ye,Le){let De=r.convert(Q.format,Q.colorSpace),ve=r.convert(Q.type),_e=M(Q.internalFormat,De,ve,Q.normalized,Q.colorSpace),Fe=n.get(w),Ke=n.get(Q);if(Ke.__renderTarget=w,!Fe.__hasExternalTextures){let H=Math.max(1,w.width>>Le),me=Math.max(1,w.height>>Le);ye===i.TEXTURE_3D||ye===i.TEXTURE_2D_ARRAY?t.texImage3D(ye,Le,_e,H,me,w.depth,0,De,ve,null):t.texImage2D(ye,Le,_e,H,me,0,De,ve,null)}t.bindFramebuffer(i.FRAMEBUFFER,A),le(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Se,ye,Ke.__webglTexture,0,Te(w)):(ye===i.TEXTURE_2D||ye>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ye<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Se,ye,Ke.__webglTexture,Le),t.bindFramebuffer(i.FRAMEBUFFER,null)}function de(A,w,Q){if(i.bindRenderbuffer(i.RENDERBUFFER,A),w.depthBuffer){let Se=w.depthTexture,ye=Se&&Se.isDepthTexture?Se.type:null,Le=x(w.stencilBuffer,ye),De=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;le(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Te(w),Le,w.width,w.height):Q?i.renderbufferStorageMultisample(i.RENDERBUFFER,Te(w),Le,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Le,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,De,i.RENDERBUFFER,A)}else{let Se=w.textures;for(let ye=0;ye<Se.length;ye++){let Le=Se[ye],De=r.convert(Le.format,Le.colorSpace),ve=r.convert(Le.type),_e=M(Le.internalFormat,De,ve,Le.normalized,Le.colorSpace);le(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Te(w),_e,w.width,w.height):Q?i.renderbufferStorageMultisample(i.RENDERBUFFER,Te(w),_e,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,_e,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function be(A,w,Q){let Se=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,A),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ye=n.get(w.depthTexture);ye.__renderTarget=w;let Le=Se?w.depthTexture.image[0]:w.depthTexture.image;(!ye.__webglTexture||Le.width!==w.width||Le.height!==w.height)&&(Le.width=w.width,Le.height=w.height,w.depthTexture.needsUpdate=!0),Se?j(w.depthTexture,0):oe(w.depthTexture,0);let De=ye.__webglTexture,ve=Te(w),_e=Se?i.TEXTURE_CUBE_MAP_POSITIVE_X+Q:i.TEXTURE_2D,Fe=w.depthTexture.format===Si?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===Zn)le(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Fe,_e,De,0,ve):i.framebufferTexture2D(i.FRAMEBUFFER,Fe,_e,De,0);else if(w.depthTexture.format===Si)le(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Fe,_e,De,0,ve):i.framebufferTexture2D(i.FRAMEBUFFER,Fe,_e,De,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ie(A){let w=n.get(A),Q=A.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==A.depthTexture){let Se=A.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),Se){let ye=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,Se.removeEventListener("dispose",ye)};Se.addEventListener("dispose",ye),w.__depthDisposeCallback=ye}w.__boundDepthTexture=Se}if(A.depthTexture&&!w.__autoAllocateDepthBuffer)if(Q)for(let Se=0;Se<6;Se++)be(w.__webglFramebuffer[Se],A,Se);else A.texture.mipmaps.length>0?be(w.__webglFramebuffer[0],A,0):be(w.__webglFramebuffer,A,0);else if(Q){w.__webglDepthbuffer=[];for(let Se=0;Se<6;Se++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[Se]),w.__webglDepthbuffer[Se]===void 0)w.__webglDepthbuffer[Se]=i.createRenderbuffer(),de(w.__webglDepthbuffer[Se],A,!1);else{let ye=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Le=w.__webglDepthbuffer[Se];i.bindRenderbuffer(i.RENDERBUFFER,Le),i.framebufferRenderbuffer(i.FRAMEBUFFER,ye,i.RENDERBUFFER,Le)}}else if(A.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),de(w.__webglDepthbuffer,A,!1);else{let ye=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Le=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Le),i.framebufferRenderbuffer(i.FRAMEBUFFER,ye,i.RENDERBUFFER,Le)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ce(A,w,Q){let Se=n.get(A);w!==void 0&&G(Se.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Q!==void 0&&Ie(A)}function Ne(A){let w=A.texture,Q=n.get(A),Se=n.get(w);A.addEventListener("dispose",F),L(A);let ye=A.textures,Le=A.isWebGLCubeRenderTarget===!0,De=ye.length>1;if(De||(Se.__webglTexture===void 0&&(Se.__webglTexture=i.createTexture()),Se.__version=w.version,o.memory.textures++),Le){Q.__webglFramebuffer=[];for(let ve=0;ve<6;ve++)if(w.mipmaps.length>0){Q.__webglFramebuffer[ve]=[];for(let _e=0;_e<w.mipmaps.length;_e++)Q.__webglFramebuffer[ve][_e]=i.createFramebuffer()}else Q.__webglFramebuffer[ve]=i.createFramebuffer()}else{if(w.mipmaps.length>0){Q.__webglFramebuffer=[];for(let ve=0;ve<w.mipmaps.length;ve++)Q.__webglFramebuffer[ve]=i.createFramebuffer()}else Q.__webglFramebuffer=i.createFramebuffer();if(De)for(let ve=0,_e=ye.length;ve<_e;ve++){let Fe=n.get(ye[ve]);Fe.__webglTexture===void 0&&(Fe.__webglTexture=i.createTexture(),o.memory.textures++)}if(A.samples>0&&le(A)===!1){Q.__webglMultisampledFramebuffer=i.createFramebuffer(),Q.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let ve=0;ve<ye.length;ve++){let _e=ye[ve];Q.__webglColorRenderbuffer[ve]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Q.__webglColorRenderbuffer[ve]);let Fe=r.convert(_e.format,_e.colorSpace),Ke=r.convert(_e.type),H=M(_e.internalFormat,Fe,Ke,_e.normalized,_e.colorSpace,A.isXRRenderTarget===!0),me=Te(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,me,H,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,Q.__webglColorRenderbuffer[ve])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(Q.__webglDepthRenderbuffer=i.createRenderbuffer(),de(Q.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Le){t.bindTexture(i.TEXTURE_CUBE_MAP,Se.__webglTexture),fe(i.TEXTURE_CUBE_MAP,w);for(let ve=0;ve<6;ve++)if(w.mipmaps.length>0)for(let _e=0;_e<w.mipmaps.length;_e++)G(Q.__webglFramebuffer[ve][_e],A,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,_e);else G(Q.__webglFramebuffer[ve],A,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0);b(w)?y(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(De){for(let ve=0,_e=ye.length;ve<_e;ve++){let Fe=ye[ve],Ke=n.get(Fe),H=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(H=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(H,Ke.__webglTexture),fe(H,Fe),G(Q.__webglFramebuffer,A,Fe,i.COLOR_ATTACHMENT0+ve,H,0),b(Fe)&&y(H)}t.unbindTexture()}else{let ve=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ve=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ve,Se.__webglTexture),fe(ve,w),w.mipmaps.length>0)for(let _e=0;_e<w.mipmaps.length;_e++)G(Q.__webglFramebuffer[_e],A,w,i.COLOR_ATTACHMENT0,ve,_e);else G(Q.__webglFramebuffer,A,w,i.COLOR_ATTACHMENT0,ve,0);b(w)?y(ve):w.mipmaps.length>0&&i.texParameteri(ve,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}A.depthBuffer&&Ie(A)}function D(A){let w=A.textures;for(let Q=0,Se=w.length;Q<Se;Q++){let ye=w[Q];if(b(ye)&&ye.mipmapsAutoUpdate===!0){let Le=E(A),De=n.get(ye).__webglTexture;t.bindTexture(Le,De),y(Le),t.unbindTexture()}}}let it=[];function pe(A){if(A.samples>0){if(le(A)===!1){let w=A.textures,Q=A.width,Se=A.height,ye=i.COLOR_BUFFER_BIT,Le=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,De=n.get(A),ve=w.length>1;if(ve)for(let Fe=0;Fe<w.length;Fe++)t.bindFramebuffer(i.FRAMEBUFFER,De.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Fe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,De.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Fe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,De.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,De.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let Fe=0;Fe<w.length;Fe++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(ye|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(ye|=i.STENCIL_BUFFER_BIT)),ve){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,De.__webglColorRenderbuffer[Fe]);let Ke=n.get(w[Fe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ke,0)}i.blitFramebuffer(0,0,Q,Se,0,0,Q,Se,ye,i.NEAREST),l===!0&&(it.length=0,it.push(i.COLOR_ATTACHMENT0+Fe),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&it.push(Le),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,it))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ve)for(let Fe=0;Fe<w.length;Fe++){t.bindFramebuffer(i.FRAMEBUFFER,De.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Fe,i.RENDERBUFFER,De.__webglColorRenderbuffer[Fe]);let Ke=n.get(w[Fe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,De.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Fe,i.TEXTURE_2D,Ke,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,De.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let w=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function Te(A){return Math.min(s.maxSamples,A.samples)}function le(A){let w=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function He(A){let w=o.render.frame;h.get(A)!==w&&(h.set(A,w),A.update())}function se(A,w){let Q=A.colorSpace,Se=A.format,ye=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||Q!==En&&Q!==Zi&&(pt.getTransfer(Q)===Rt?(Se!==jn||ye!==Dn)&&et("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):rt("WebGLTextures: Unsupported texture color space:",Q)),w}function xe(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=we,this.resetTextureUnits=q,this.getTextureUnits=ee,this.setTextureUnits=ne,this.setTexture2D=oe,this.setTexture2DArray=ce,this.setTexture3D=k,this.setTextureCube=j,this.rebindTextures=Ce,this.setupRenderTarget=Ne,this.updateRenderTargetMipmap=D,this.updateMultisampleRenderTarget=pe,this.setupDepthRenderbuffer=Ie,this.setupFrameBufferTexture=G,this.useMultisampledRTT=le,this.dispose=$}function Py(i,e){function t(n,s=Zi){let r,o=pt.getTransfer(s);if(n===Dn)return i.UNSIGNED_BYTE;if(n===Ml)return i.UNSIGNED_SHORT_4_4_4_4;if(n===bl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===zh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===kh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Oh)return i.BYTE;if(n===Bh)return i.SHORT;if(n===Dr)return i.UNSIGNED_SHORT;if(n===yl)return i.INT;if(n===Hn)return i.UNSIGNED_INT;if(n===Mn)return i.FLOAT;if(n===dn)return i.HALF_FLOAT;if(n===Hh)return i.ALPHA;if(n===Gh)return i.RGB;if(n===jn)return i.RGBA;if(n===Zn)return i.DEPTH_COMPONENT;if(n===Si)return i.DEPTH_STENCIL;if(n===Sl)return i.RED;if(n===wl)return i.RED_INTEGER;if(n===fs)return i.RG;if(n===Tl)return i.RG_INTEGER;if(n===El)return i.RGBA_INTEGER;if(n===Vo||n===Wo||n===qo||n===Xo)if(o===Rt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Vo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Vo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Wo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===qo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Xo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Al||n===Rl||n===Cl||n===Pl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Al)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Rl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Cl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Pl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Il||n===Ll||n===Nl||n===Dl||n===Ul||n===Yo||n===Fl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Il||n===Ll)return o===Rt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Nl)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Dl)return r.COMPRESSED_R11_EAC;if(n===Ul)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Yo)return r.COMPRESSED_RG11_EAC;if(n===Fl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ol||n===Bl||n===zl||n===kl||n===Hl||n===Gl||n===Vl||n===Wl||n===ql||n===Xl||n===Yl||n===Zl||n===Kl||n===Jl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ol)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Bl)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===zl)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===kl)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Hl)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Gl)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Vl)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Wl)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ql)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Xl)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Yl)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Zl)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Kl)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Jl)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===$l||n===jl||n===Ql)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===$l)return o===Rt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===jl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ql)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ec||n===tc||n===Zo||n===nc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ec)return r.COMPRESSED_RED_RGTC1_EXT;if(n===tc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Zo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===nc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ks?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Iy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ly=`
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

}`,fu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new yo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Dt({vertexShader:Iy,fragmentShader:Ly,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new tt(new Yt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},du=class extends gi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,p=null,v=typeof XRWebGLBinding<"u",m=new fu,g={},_=t.getContextAttributes(),b=null,y=null,E=[],M=[],x=new Me,S=null,L=null,R=new Jt;R.viewport=new Mt;let z=new Jt;z.viewport=new Mt;let F=[R,z],P=new vl,Y=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let oe=E[K];return oe===void 0&&(oe=new pr,E[K]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(K){let oe=E[K];return oe===void 0&&(oe=new pr,E[K]=oe),oe.getGripSpace()},this.getHand=function(K){let oe=E[K];return oe===void 0&&(oe=new pr,E[K]=oe),oe.getHandSpace()};function J(K){let oe=M.indexOf(K.inputSource);if(oe===-1)return;let ce=E[oe];ce!==void 0&&(ce.update(K.inputSource,K.frame,c||o),ce.dispatchEvent({type:K.type,data:K.inputSource}))}function V(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",C);for(let K=0;K<E.length;K++){let oe=M[K];oe!==null&&(M[K]=null,E[K].disconnect(oe))}Y=null,$=null,m.reset();for(let K in g)delete g[K];if(e.setRenderTarget(b),d=null,f=null,u=null,s=null,y=null,we.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(x.width,x.height,!1),L!==null){let K=L.camera;K.fov=L.fov,K.zoom=L.zoom,K.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&et("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,n.isPresenting===!0&&et("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",V),s.addEventListener("inputsourceschange",C),_.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ce=null,k=null,j=null;_.depth&&(j=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ce=_.stencil?Si:Zn,k=_.stencil?ks:Hn);let I={colorFormat:t.RGBA8,depthFormat:j,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(I),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new nn(f.textureWidth,f.textureHeight,{format:jn,type:Dn,depthTexture:new li(f.textureWidth,f.textureHeight,k,void 0,void 0,void 0,void 0,void 0,void 0,ce),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let ce={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,ce),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new nn(d.framebufferWidth,d.framebufferHeight,{format:jn,type:Dn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),we.setContext(s),we.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function C(K){for(let oe=0;oe<K.removed.length;oe++){let ce=K.removed[oe],k=M.indexOf(ce);k>=0&&(M[k]=null,E[k].disconnect(ce))}for(let oe=0;oe<K.added.length;oe++){let ce=K.added[oe],k=M.indexOf(ce);if(k===-1){for(let I=0;I<E.length;I++)if(I>=M.length){M.push(ce),k=I;break}else if(M[I]===null){M[I]=ce,k=I;break}if(k===-1)break}let j=E[k];j&&j.connect(ce)}}function B(K,oe){oe===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(oe.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let oe=K.near,ce=K.far;m.texture!==null&&(m.depthNear>0&&(oe=m.depthNear),m.depthFar>0&&(ce=m.depthFar)),P.near=z.near=R.near=oe,P.far=z.far=R.far=ce,(Y!==P.near||$!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),Y=P.near,$=P.far),P.layers.mask=K.layers.mask|6,R.layers.mask=P.layers.mask&-5,z.layers.mask=P.layers.mask&-3;let k=K.parent,j=P.cameras;B(P,k);for(let I=0;I<j.length;I++)B(j[I],k);P.projectionMatrix.copy(R.projectionMatrix),P.projectionMatrixInverse.copy(R.projectionMatrixInverse),L===null&&K.isPerspectiveCamera&&(L={camera:K,fov:K.fov,zoom:K.zoom}),q(K,P,k)};function q(K,oe,ce){ce===null?K.matrix.copy(oe.matrixWorld):(K.matrix.copy(ce.matrixWorld),K.matrix.invert(),K.matrix.multiply(oe.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(oe.projectionMatrix),K.projectionMatrixInverse.copy(oe.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=As*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(K){l=K,f!==null&&(f.fixedFoveation=K),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(P)},this.getCameraTexture=function(K){return g[K]};let ee=null;function ne(K,oe){if(h=oe.getViewerPose(c||o),p=oe,h!==null){let ce=h.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let k=!1;ce.length!==P.cameras.length&&(P.cameras.length=0,k=!0);for(let te=0;te<ce.length;te++){let fe=ce[te],he=null;if(d!==null)he=d.getViewport(fe);else{let N=u.getViewSubImage(f,fe);he=N.viewport,te===0&&(e.setRenderTargetTextures(y,N.colorTexture,N.depthStencilTexture),e.setRenderTarget(y))}let U=F[te];U===void 0&&(U=new Jt,U.layers.enable(te),U.viewport=new Mt,F[te]=U),U.matrix.fromArray(fe.transform.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale),U.projectionMatrix.fromArray(fe.projectionMatrix),U.projectionMatrixInverse.copy(U.projectionMatrix).invert(),U.viewport.set(he.x,he.y,he.width,he.height),te===0&&(P.matrix.copy(U.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),k===!0&&P.cameras.push(U)}let j=s.enabledFeatures;if(j&&j.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let te=u.getDepthInformation(ce[0]);te&&te.isValid&&te.texture&&m.init(te,s.renderState)}if(j&&j.includes("camera-access")&&v){e.state.unbindTexture(),u=n.getBinding();for(let te=0;te<ce.length;te++){let fe=ce[te].camera;if(fe){let he=g[fe];he||(he=new yo,g[fe]=he);let U=u.getCameraImage(fe);he.sourceTexture=U}}}}for(let ce=0;ce<E.length;ce++){let k=M[ce],j=E[ce];k!==null&&j!==void 0&&j.update(k,oe,c||o)}ee&&ee(K,oe),oe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:oe}),p=null}let we=new Sp;we.setAnimationLoop(ne),this.setAnimationLoop=function(K){ee=K},this.dispose=function(){}}},Ny=new Ye,Np=new lt;Np.set(-1,0,0,0,1,0,0,0,1);function Dy(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Qh(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,_,b,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&d(m,g,y)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),v(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,_,b):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===fn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===fn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let _=e.get(g),b=_.envMap,y=_.envMapRotation;b&&(m.envMap.value=b,m.envMapRotation.value.setFromMatrix4(Ny.makeRotationFromEuler(y)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Np),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,_,b){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*_,m.scale.value=b*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,_){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===fn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){let _=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Uy(i,e,t,n){let s={},r={};function o(_,b){let y=b.program;n.uniformBlockBinding(_,y,s[_.id])}function a(_,b){let y=s[_.id];y===void 0&&(p(_),y=l(_),s[_.id]=y,_.addEventListener("dispose",m));let E=b.program;n.updateUBOMapping(_,E);let M=e.render.frame;r[_.id]!==M&&(c(_),r[_.id]=M)}function l(_){let b=i.createBuffer(),y=_.__size,E=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,y,E),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function c(_){let b=s[_.id],y=_.uniforms,E=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let M=0,x=y.length;M<x;M++){let S=y[M];if(Array.isArray(S))for(let L=0,R=S.length;L<R;L++)h(S[L],M,L,E);else h(S,M,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,b,y,E){if(f(_,b,y,E)===!0){let M=_.__offset,x=_.value;if(Array.isArray(x)){let S=0;for(let L=0;L<x.length;L++){let R=x[L],z=v(R,!0);u(R,_.__data,S),S+=z.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,_.__data)}}function u(_,b,y){typeof _=="number"||typeof _=="boolean"?b[y]=_:_.isMatrix3?(b[y]=_.elements[0],b[y+1]=_.elements[1],b[y+2]=_.elements[2],b[y+3]=0,b[y+4]=_.elements[3],b[y+5]=_.elements[4],b[y+6]=_.elements[5],b[y+7]=0,b[y+8]=_.elements[6],b[y+9]=_.elements[7],b[y+10]=_.elements[8],b[y+11]=0):ArrayBuffer.isView(_)?b.set(_.subarray(0,b.length-y),y):_.toArray(b,y)}function f(_,b,y,E){let M=_.value,x=b+"_"+y;if(Array.isArray(M)){E[x]===void 0&&(E[x]=[]);let S=E[x],L=!1;for(let R=0;R<M.length;R++)d(M[R],S,R)===!0&&(L=!0);return L}return d(M,E,x)}function d(_,b,y){if(b[y]===void 0)return typeof _=="number"||typeof _=="boolean"?b[y]=_:ArrayBuffer.isView(_)?b[y]=_.slice():b[y]=_.clone(),!0;{let E=b[y];if(typeof _=="number"||typeof _=="boolean"){if(E!==_)return b[y]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(E.equals(_)===!1)return E.copy(_),!0}}return!1}function p(_){let b=_.uniforms,y=0,E=16;for(let x=0,S=b.length;x<S;x++){let L=Array.isArray(b[x])?b[x]:[b[x]];for(let R=0,z=L.length;R<z;R++){let F=L[R],P=Array.isArray(F.value)?F.value:[F.value],Y=Array.isArray(b[x])||Array.isArray(F.value),$=y;for(let V=0,C=P.length;V<C;V++){let B=P[V],q=v(B,Y),ee=y%E,ne=ee%q.boundary,we=ee+ne;y+=ne,we!==0&&E-we<q.storage&&(y+=E-we),V===0&&($=y),y+=q.storage}let J=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new J((y-$)/Float32Array.BYTES_PER_ELEMENT),F.__offset=$}}let M=y%E;return M>0&&(y+=E-M),_.__size=y,_.__cache={},this}function v(_,b){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=16,y.storage=48):_.isMatrix4?(y.boundary=16,y.storage=64):_.isTexture?et("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(y.boundary=16,y.storage=_.byteLength):et("WebGLRenderer: Unsupported uniform value type.",_),b===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(_){let b=_.target;b.removeEventListener("dispose",m),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function g(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:o,update:a,dispose:g}}var Fy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),wi=null;function Oy(){return wi===null&&(wi=new os(Fy,16,16,fs,dn),wi.name="DFG_LUT",wi.minFilter=Ct,wi.magFilter=Ct,wi.wrapS=Cn,wi.wrapT=Cn,wi.generateMipmaps=!1,wi.needsUpdate=!0),wi}var hc=class{constructor(e={}){let{canvas:t=Wd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Dn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let v=d,m=new Set([El,Tl,wl]),g=new Set([Dn,Hn,Dr,ks,Ml,bl]),_=new Uint32Array(4),b=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,M=null,x=[],S=[],L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Jn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,z=!1,F=null,P=null,Y=null,$=null;this._outputColorSpace=Vt;let J=0,V=0,C=null,B=-1,q=null,ee=new Mt,ne=new Mt,we=null,K=new Oe(0),oe=0,ce=t.width,k=t.height,j=1,I=null,ae=null,te=new Mt(0,0,ce,k),fe=new Mt(0,0,ce,k),he=!1,U=new as,N=new Qa,W=!1,Z=!1,G=new Ye,de=new O,be=new Mt,Ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ce=!1;function Ne(){return C===null?j:1}let D=n;function it(T,X){return t.getContext(T,X)}let pe,Te,le,He,se,xe,A,w,Q,Se,ye,Le,De,ve,_e,Fe,Ke,H,me,Ee,Pe,ke,Ge;try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",ht,!1),t.addEventListener("webglcontextrestored",Qe,!1),t.addEventListener("webglcontextcreationerror",Ve,!1),D===null){let X="webgl2";if(D=it(X,T),D===null)throw it(X)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ot()}catch(T){throw t.removeEventListener("webglcontextlost",ht,!1),t.removeEventListener("webglcontextrestored",Qe,!1),t.removeEventListener("webglcontextcreationerror",Ve,!1),rt("WebGLRenderer: "+T.message),T}function ot(){pe=new Zv(D),pe.init(),Pe=new Py(D,pe),Te=new Ov(D,pe,e,Pe),le=new Ry(D,pe),Te.reversedDepthBuffer&&f&&le.buffers.depth.setReversed(!0),P=D.createFramebuffer(),Y=D.createFramebuffer(),$=D.createFramebuffer(),He=new $v(D),se=new py,xe=new Cy(D,pe,le,se,Te,Pe,He),A=new Yv(R),w=new J0(D),ke=new Uv(D,w),Q=new Kv(D,w,He,ke),Se=new Qv(D,Q,w,ke,He),H=new jv(D,Te,xe),_e=new Bv(se),ye=new dy(R,A,pe,Te,ke,_e),Le=new Dy(R,se),De=new gy,ve=new by(pe),Ke=new Dv(R,A,le,Se,p,l),Fe=new Ay(R,Se,Te),Ge=new Uy(D,He,Te,le),me=new Fv(D,pe,He),Ee=new Jv(D,pe,He),He.programs=ye.programs,R.capabilities=Te,R.extensions=pe,R.properties=se,R.renderLists=De,R.shadowMap=Fe,R.state=le,R.info=He}v!==Dn&&(L=new t_(v,t.width,t.height,a,s,r));let Ae=new du(R,D);this.xr=Ae,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let T=pe.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=pe.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(T){T===void 0||T===j||(j=T,this.setSize(ce,k,!1))},this.getSize=function(T){return T.set(ce,k)},this.setSize=function(T,X,ue=!0){if(Ae.isPresenting){et("WebGLRenderer: Can't change size while VR device is presenting.");return}ce=T,k=X,t.width=Math.floor(T*j),t.height=Math.floor(X*j),ue===!0&&(t.style.width=T+"px",t.style.height=X+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,T,X)},this.getDrawingBufferSize=function(T){return T.set(ce*j,k*j).floor()},this.setDrawingBufferSize=function(T,X,ue){ce=T,k=X,j=ue,t.width=Math.floor(T*ue),t.height=Math.floor(X*ue),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,T,X)},this.setEffects=function(T){if(v===Dn){rt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let X=0;X<T.length;X++)if(T[X].isOutputPass===!0){et("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(ee)},this.getViewport=function(T){return T.copy(te)},this.setViewport=function(T,X,ue,ie){T.isVector4?te.set(T.x,T.y,T.z,T.w):te.set(T,X,ue,ie),le.viewport(ee.copy(te).multiplyScalar(Ne()).round())},this.getScissor=function(T){return T.copy(fe)},this.setScissor=function(T,X,ue,ie){T.isVector4?fe.set(T.x,T.y,T.z,T.w):fe.set(T,X,ue,ie),le.scissor(ne.copy(fe).multiplyScalar(Ne()).round())},this.getScissorTest=function(){return he},this.setScissorTest=function(T){le.setScissorTest(he=T)},this.setOpaqueSort=function(T){I=T},this.setTransparentSort=function(T){ae=T},this.getClearColor=function(T){return T.copy(Ke.getClearColor())},this.setClearColor=function(){Ke.setClearColor(...arguments)},this.getClearAlpha=function(){return Ke.getClearAlpha()},this.setClearAlpha=function(){Ke.setClearAlpha(...arguments)},this.clear=function(T=!0,X=!0,ue=!0){let ie=0;if(T){let re=!1;if(C!==null){let Be=C.texture.format;re=m.has(Be)}if(re){let Be=C.texture.type,Je=g.has(Be),ze=Ke.getClearColor(),Xe=Ke.getClearAlpha(),st=ze.r,at=ze.g,_t=ze.b;Je?(_[0]=st,_[1]=at,_[2]=_t,_[3]=Xe,D.clearBufferuiv(D.COLOR,0,_)):(b[0]=st,b[1]=at,b[2]=_t,b[3]=Xe,D.clearBufferiv(D.COLOR,0,b))}else ie|=D.COLOR_BUFFER_BIT}X&&(ie|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ue&&(ie|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ie!==0&&D.clear(ie)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),F=T},this.dispose=function(){t.removeEventListener("webglcontextlost",ht,!1),t.removeEventListener("webglcontextrestored",Qe,!1),t.removeEventListener("webglcontextcreationerror",Ve,!1),L!==null&&L.dispose(),Ke.dispose(),De.dispose(),ve.dispose(),xe.dispose(),se.dispose(),A.dispose(),Se.dispose(),Q.dispose(),ke.dispose(),Ge.dispose(),ye.dispose(),Ae.dispose(),Ae.removeEventListener("sessionstart",af),Ae.removeEventListener("sessionend",lf),xs.stop()};function ht(T){T.preventDefault(),co("WebGLRenderer: Context Lost."),z=!0}function Qe(){co("WebGLRenderer: Context Restored."),z=!1;let T=He.autoReset,X=Fe.enabled,ue=Fe.autoUpdate,ie=Fe.needsUpdate,re=Fe.type;ot(),He.autoReset=T,Fe.enabled=X,Fe.autoUpdate=ue,Fe.needsUpdate=ie,Fe.type=re}function Ve(T){rt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function dt(T){let X=T.target;X.removeEventListener("dispose",dt),jt(X)}function jt(T){ti(T),se.remove(T)}function ti(T){let X=se.get(T).programs;X!==void 0&&(X.forEach(function(ue){ye.releaseProgram(ue)}),(T.isShaderMaterial||T.isNodeMaterial)&&ye.releaseShaderCache(T))}this.renderBufferDirect=function(T,X,ue,ie,re,Be){X===null&&(X=Ie);let Je=re.isMesh&&re.matrixWorld.determinantAffine()<0,ze=gm(T,X,ue,ie,re);le.setMaterial(ie,Je);let Xe=ue.index,st=1;if(ie.wireframe===!0){if(Xe=Q.getWireframeAttribute(ue),Xe===void 0)return;st=2}let at=ue.drawRange,_t=ue.attributes.position,je=at.start*st,gt=(at.start+at.count)*st;Be!==null&&(je=Math.max(je,Be.start*st),gt=Math.min(gt,(Be.start+Be.count)*st)),Xe!==null?(je=Math.max(je,0),gt=Math.min(gt,Xe.count)):_t!=null&&(je=Math.max(je,0),gt=Math.min(gt,_t.count));let Kt=gt-je;if(Kt<0||Kt===1/0)return;ke.setup(re,ie,ze,ue,Xe);let Ft,It=me;if(Xe!==null&&(Ft=w.get(Xe),It=Ee,It.setIndex(Ft)),re.isMesh)ie.wireframe===!0?(le.setLineWidth(ie.wireframeLinewidth*Ne()),It.setMode(D.LINES)):It.setMode(D.TRIANGLES);else if(re.isLine){let xn=ie.linewidth;xn===void 0&&(xn=1),le.setLineWidth(xn*Ne()),re.isLineSegments?It.setMode(D.LINES):re.isLineLoop?It.setMode(D.LINE_LOOP):It.setMode(D.LINE_STRIP)}else re.isPoints?It.setMode(D.POINTS):re.isSprite&&It.setMode(D.TRIANGLES);if(re.isBatchedMesh)if(pe.get("WEBGL_multi_draw"))It.renderMultiDraw(re._multiDrawStarts,re._multiDrawCounts,re._multiDrawCount);else{let xn=re._multiDrawStarts,$e=re._multiDrawCounts,wn=re._multiDrawCount,Et=Xe?w.get(Xe).bytesPerElement:1,vs=se.get(ie).currentProgram.getUniforms();for(let vn=0;vn<wn;vn++)vs.setValue(D,"_gl_DrawID",vn),It.render(xn[vn]/Et,$e[vn])}else if(re.isInstancedMesh)It.renderInstances(je,Kt,re.count);else if(ue.isInstancedBufferGeometry){let xn=ue._maxInstanceCount!==void 0?ue._maxInstanceCount:1/0,$e=Math.min(ue.instanceCount,xn);It.renderInstances(je,Kt,$e)}else It.render(je,Kt)};function of(T,X,ue,ie){F!==null&&T.isNodeMaterial&&F.setObject(ie,T),W===!0&&_e.setState(T,ue,!1),T.transparent===!0&&T.side===Kn&&T.forceSinglePass===!1?(T.side=fn,T.needsUpdate=!0,Xr(T,X,ie),T.side=bi,T.needsUpdate=!0,Xr(T,X,ie),T.side=Kn):Xr(T,X,ie)}this.compile=function(T,X,ue=null){ue===null&&(ue=T),F!==null&&F.renderStart(T,X,ue),M=ve.get(ue),M.init(X),S.push(M),ue.traverseVisible(function(re){re.isLight&&re.layers.test(X.layers)&&(M.pushLight(re),re.castShadow&&M.pushShadow(re))}),T!==ue&&T.traverseVisible(function(re){re.isLight&&re.layers.test(X.layers)&&(M.pushLight(re),re.castShadow&&M.pushShadow(re))}),M.setupLights(),F!==null&&F.updateLights(M.state.lightsArray),Z=this.localClippingEnabled,W=_e.init(this.clippingPlanes,Z),W===!0&&_e.setGlobalState(this.clippingPlanes,X),F!==null&&Fe.render(M.state.shadowsArray,ue,X);let ie=new Set;return T.traverse(function(re){if(!(re.isMesh||re.isPoints||re.isLine||re.isSprite))return;let Be=re.material;if(Be)if(Array.isArray(Be))for(let Je=0;Je<Be.length;Je++){let ze=Be[Je];of(ze,ue,X,re),ie.add(ze)}else of(Be,ue,X,re),ie.add(Be)}),M=S.pop(),F!==null&&F.renderEnd(),ie},this.compileAsync=function(T,X,ue=null){let ie=this.compile(T,X,ue);return new Promise(re=>{function Be(){if(ie.forEach(function(Je){let Xe=se.get(Je).currentProgram;(Xe===void 0||Xe.isReady())&&ie.delete(Je)}),ie.size===0){re(T);return}setTimeout(Be,10)}pe.get("KHR_parallel_shader_compile")!==null?Be():setTimeout(Be,10)})};let Ic=null;function pm(T){Ic&&Ic(T)}function af(){xs.stop()}function lf(){xs.start()}let xs=new Sp;xs.setAnimationLoop(pm),typeof self<"u"&&xs.setContext(self),this.setAnimationLoop=function(T){Ic=T,Ae.setAnimationLoop(T),T===null?xs.stop():xs.start()},Ae.addEventListener("sessionstart",af),Ae.addEventListener("sessionend",lf),this.render=function(T,X){if(X!==void 0&&X.isCamera!==!0){rt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;F!==null&&F.renderStart(T,X);let ue=Ae.enabled===!0&&Ae.isPresenting===!0,ie=L!==null&&(C===null||ue)&&L.begin(R,C);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),Ae.enabled===!0&&Ae.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(Ae.cameraAutoUpdate===!0&&Ae.updateCamera(X),X=Ae.getCamera()),T.isScene===!0&&T.onBeforeRender(R,T,X,C),M=ve.get(T,S.length),M.init(X),M.state.textureUnits=xe.getTextureUnits(),S.push(M),G.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),X.isArrayCamera?N.setFromArrayCamera(X):U.setFromProjectionMatrix(G,qn,X.reversedDepth),Z=this.localClippingEnabled,W=_e.init(this.clippingPlanes,Z),E=De.get(T,x.length),E.init(),x.push(E),this.info.render.frame++,Ae.enabled===!0&&Ae.isPresenting===!0){let Je=R.xr.getDepthSensingMesh();Je!==null&&Lc(Je,X,-1/0,R.sortObjects)}Lc(T,X,0,R.sortObjects),E.finish(),F!==null&&F.updateLights(M.state.lightsArray),R.sortObjects===!0&&E.sort(I,ae),Ce=Ae.enabled===!1||Ae.isPresenting===!1||Ae.hasDepthSensing()===!1,Ce&&Ke.addToRenderList(E,T),this.info.autoReset===!0&&this.info.reset(),W===!0&&_e.beginShadows();let re=M.state.shadowsArray;if(Fe.render(re,T,X),W===!0&&_e.endShadows(),(ie&&L.hasRenderPass())===!1){let Je=E.opaque,ze=E.transmissive;if(M.setupLights(),X.isArrayCamera){let Xe=X.cameras;if(ze.length>0)for(let st=0,at=Xe.length;st<at;st++){let _t=Xe[st];hf(Je,ze,T,_t)}Ce&&Ke.render(T);for(let st=0,at=Xe.length;st<at;st++){let _t=Xe[st];cf(E,T,_t,_t.viewport)}}else ze.length>0&&hf(Je,ze,T,X),Ce&&Ke.render(T),cf(E,T,X)}C!==null&&V===0&&(xe.updateMultisampleRenderTarget(C),xe.updateRenderTargetMipmap(C)),ie&&L.end(R),T.isScene===!0&&T.onAfterRender(R,T,X),ke.resetDefaultState(),B=-1,q=null,S.pop(),S.length>0?(M=S[S.length-1],xe.setTextureUnits(M.state.textureUnits),W===!0&&_e.setGlobalState(R.clippingPlanes,M.state.camera)):M=null,x.pop(),x.length>0?E=x[x.length-1]:E=null,F!==null&&F.renderEnd()};function Lc(T,X,ue,ie){if(T.visible===!1)return;if(T.layers.test(X.layers)){if(T.isGroup)ue=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(X);else if(T.isLight)M.pushLight(T),T.castShadow&&M.pushShadow(T);else if(T.isSprite){let Je=X.isArrayCamera?N:U;if(!T.frustumCulled||T.intersectsFrustum(Je)){ie&&be.setFromMatrixPosition(T.matrixWorld).applyMatrix4(G);let ze=Se.update(T),Xe=T.material;Xe.visible&&E.push(T,ze,Xe,ue,be.z,null,X)}}else if(T.isMesh||T.isLine||T.isPoints){let Je=X.isArrayCamera?N:U;if(!T.frustumCulled||T.intersectsFrustum(Je)){let ze=Se.update(T),Xe=T.material;if(ie&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),be.copy(T.boundingSphere.center)):(ze.boundingSphere===null&&ze.computeBoundingSphere(),be.copy(ze.boundingSphere.center)),be.applyMatrix4(T.matrixWorld).applyMatrix4(G)),Array.isArray(Xe)){let st=ze.groups;for(let at=0,_t=st.length;at<_t;at++){let je=st[at],gt=Xe[je.materialIndex];gt&&gt.visible&&E.push(T,ze,gt,ue,be.z,je,X)}}else Xe.visible&&E.push(T,ze,Xe,ue,be.z,null,X)}}}let Be=T.children;for(let Je=0,ze=Be.length;Je<ze;Je++)Lc(Be[Je],X,ue,ie)}function cf(T,X,ue,ie){let{opaque:re,transmissive:Be,transparent:Je}=T;M.setupLightsView(ue),W===!0&&_e.setGlobalState(R.clippingPlanes,ue),ie&&le.viewport(ee.copy(ie)),re.length>0&&aa(re,X,ue),Be.length>0&&aa(Be,X,ue),Je.length>0&&aa(Je,X,ue),le.buffers.depth.setTest(!0),le.buffers.depth.setMask(!0),le.buffers.color.setMask(!0),le.setPolygonOffset(!1)}function hf(T,X,ue,ie){if((ue.isScene===!0?ue.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[ie.id]===void 0){let je=pe.has("EXT_color_buffer_half_float")||pe.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[ie.id]=new nn(1,1,{generateMipmaps:!0,type:je?dn:Dn,minFilter:$n,samples:Math.max(4,Te.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:pt.workingColorSpace})}let Be=M.state.transmissionRenderTarget[ie.id],Je=ie.viewport||ee;Be.setSize(Je.z*R.transmissionResolutionScale,Je.w*R.transmissionResolutionScale);let ze=R.getRenderTarget(),Xe=R.getActiveCubeFace(),st=R.getActiveMipmapLevel();R.setRenderTarget(Be),R.getClearColor(K),oe=R.getClearAlpha(),oe<1&&R.setClearColor(16777215,.5),R.clear(),Ce&&Ke.render(ue);let at=R.toneMapping;R.toneMapping=Jn;let _t=ie.viewport;if(ie.viewport!==void 0&&(ie.viewport=void 0),M.setupLightsView(ie),W===!0&&_e.setGlobalState(R.clippingPlanes,ie),aa(T,ue,ie),xe.updateMultisampleRenderTarget(Be),xe.updateRenderTargetMipmap(Be),pe.has("WEBGL_multisampled_render_to_texture")===!1){let je=!1;for(let gt=0,Kt=X.length;gt<Kt;gt++){let Ft=X[gt],{object:It,geometry:xn,material:$e,group:wn}=Ft;if($e.side===Kn&&It.layers.test(ie.layers)){let Et=$e.side;$e.side=fn,$e.needsUpdate=!0,uf(It,ue,ie,xn,$e,wn),$e.side=Et,$e.needsUpdate=!0,je=!0}}je===!0&&(xe.updateMultisampleRenderTarget(Be),xe.updateRenderTargetMipmap(Be))}R.setRenderTarget(ze,Xe,st),R.setClearColor(K,oe),_t!==void 0&&(ie.viewport=_t),R.toneMapping=at}function aa(T,X,ue){let ie=X.isScene===!0?X.overrideMaterial:null;for(let re=0,Be=T.length;re<Be;re++){let Je=T[re],{object:ze,geometry:Xe,group:st}=Je,at=Je.material;at.allowOverride===!0&&ie!==null&&(at=ie),ze.layers.test(ue.layers)&&uf(ze,X,ue,Xe,at,st)}}function uf(T,X,ue,ie,re,Be){F!==null&&re.isNodeMaterial&&F.setObject(T,re),T.onBeforeRender(R,X,ue,ie,re,Be),T.modelViewMatrix.multiplyMatrices(ue.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),re.onBeforeRender(R,X,ue,ie,T,Be),re.transparent===!0&&re.side===Kn&&re.forceSinglePass===!1?(re.side=fn,re.needsUpdate=!0,R.renderBufferDirect(ue,X,ie,re,T,Be),re.side=bi,re.needsUpdate=!0,R.renderBufferDirect(ue,X,ie,re,T,Be),re.side=Kn):R.renderBufferDirect(ue,X,ie,re,T,Be),T.onAfterRender(R,X,ue,ie,re,Be)}function ff(T){let X=0;for(let ue of T)ue.texture!==null&&X++;return X}function Xr(T,X,ue){X.isScene!==!0&&(X=Ie);let ie=se.get(T),re=M.state.lights,Be=M.state.shadowsArray,Je=re.state.version,ze=ye.getParameters(T,re.state,Be,X,ue,M.state.lightProbeGridArray),Xe=ye.getProgramCacheKey(ze),st=ie.programs;ie.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?X.environment:null,ie.fog=X.fog;let at=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;ie.envMap=A.get(T.envMap||ie.environment,at),ie.envMapRotation=ie.environment!==null&&T.envMap===null?X.environmentRotation:T.envMapRotation,st===void 0&&(T.addEventListener("dispose",dt),st=new Map,ie.programs=st,ie.programVariants=new Map);let _t=st.get(Xe);if(_t!==void 0){if(ie.currentProgram===_t&&ie.lightsStateVersion===Je)return pf(T,ze),_t}else ze.uniforms=ye.getUniforms(T),F!==null&&T.isNodeMaterial&&F.build(T,ue,ze),T.onBeforeCompile(ze,R),_t=ye.acquireProgram(ze,Xe),st.set(Xe,_t),ie.uniforms=ze.uniforms;let je=ie.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(je.clippingPlanes=_e.uniform),pf(T,ze),ie.needsLights=vm(T),ie.lightsStateVersion=Je,ie.needsLights&&(je.ambientLightColor.value=re.state.ambient,je.sunLights.value=re.state.sun,je.sunLightShadows.value=re.state.sunShadow,je.directionalLights.value=re.state.directional,je.directionalLightShadows.value=re.state.directionalShadow,je.spotLights.value=re.state.spot,je.spotLightShadows.value=re.state.spotShadow,je.rectAreaLights.value=re.state.rectArea,je.ltc_1.value=re.state.rectAreaLTC1,je.ltc_2.value=re.state.rectAreaLTC2,je.pointLights.value=re.state.point,je.pointLightShadows.value=re.state.pointShadow,je.hemisphereLights.value=re.state.hemi,je.sunShadowMatrix.value=re.state.sunShadowMatrix,je.sunShadowCascade.value=re.state.sunShadowCascade,je.directionalShadowMatrix.value=re.state.directionalShadowMatrix,je.spotLightMatrix.value=re.state.spotLightMatrix,je.spotLightMap.value=re.state.spotLightMap,je.pointShadowMatrix.value=re.state.pointShadowMatrix),ie.numLightProbeGrids=ff(M.state.lightProbeGridArray),ie.currentProgram=_t,ie.uniformsList=null,_t}function mm(T,X,ue,ie,re){let Be=se.get(T),Je=Be.currentProgram.id+","+ie+","+re,ze=Be.programVariants.get(Je);return ze===void 0?(ze=Xr(T,X,ue),Be.programVariants.set(Je,ze)):(Be.currentProgram=ze,Be.uniformsList=null,Be.outputColorSpace=ie,Be.toneMapping=re),ze}function df(T){if(T.uniformsList===null){let X=T.currentProgram.getUniforms();T.uniformsList=Fr.seqWithValue(X.seq,T.uniforms)}return T.uniformsList}function pf(T,X){let ue=se.get(T);ue.outputColorSpace=X.outputColorSpace,ue.batching=X.batching,ue.batchingColor=X.batchingColor,ue.instancing=X.instancing,ue.instancingColor=X.instancingColor,ue.instancingMorph=X.instancingMorph,ue.skinning=X.skinning,ue.morphTargets=X.morphTargets,ue.morphNormals=X.morphNormals,ue.morphColors=X.morphColors,ue.morphTargetsCount=X.morphTargetsCount,ue.numClippingPlanes=X.numClippingPlanes,ue.numIntersection=X.numClipIntersection,ue.vertexAlphas=X.vertexAlphas,ue.vertexTangents=X.vertexTangents,ue.toneMapping=X.toneMapping}function gm(T,X,ue,ie,re){X.isScene!==!0&&(X=Ie),xe.resetTextureUnits();let Be=X.fog,Je=ie.isMeshStandardMaterial||ie.isMeshLambertMaterial||ie.isMeshPhongMaterial?X.environment:null,ze=C===null?R.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:pt.workingColorSpace,Xe=ie.isMeshStandardMaterial||ie.isMeshLambertMaterial&&!ie.envMap||ie.isMeshPhongMaterial&&!ie.envMap,st=A.get(ie.envMap||Je,Xe),at=ie.vertexColors===!0&&!!ue.attributes.color&&ue.attributes.color.itemSize===4,_t=!!ue.attributes.tangent&&(!!ie.normalMap||ie.anisotropy>0),je=!!ue.morphAttributes.position,gt=!!ue.morphAttributes.normal,Kt=!!ue.morphAttributes.color,Ft=Jn;ie.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Ft=R.toneMapping);let It=ue.morphAttributes.position||ue.morphAttributes.normal||ue.morphAttributes.color,xn=It!==void 0?It.length:0,$e=se.get(ie),wn=M.state.lights;if(W===!0&&(Z===!0||T!==q)){let zt=T===q&&ie.id===B;_e.setState(ie,T,zt)}let Et=!1,vs=!1;ie.version===$e.__version?$e.needsLights&&$e.lightsStateVersion!==wn.state.version||re.isBatchedMesh&&$e.batching===!1||!re.isBatchedMesh&&$e.batching===!0||re.isBatchedMesh&&$e.batchingColor===!0&&re._colorsTexture===null||re.isBatchedMesh&&$e.batchingColor===!1&&re._colorsTexture!==null||re.isInstancedMesh&&$e.instancing===!1||!re.isInstancedMesh&&$e.instancing===!0||re.isSkinnedMesh&&$e.skinning===!1||!re.isSkinnedMesh&&$e.skinning===!0||re.isInstancedMesh&&$e.instancingColor===!0&&re.instanceColor===null||re.isInstancedMesh&&$e.instancingColor===!1&&re.instanceColor!==null||re.isInstancedMesh&&$e.instancingMorph===!0&&re.morphTexture===null||re.isInstancedMesh&&$e.instancingMorph===!1&&re.morphTexture!==null||$e.envMap!==st||ie.fog===!0&&$e.fog!==Be||$e.numClippingPlanes!==void 0&&($e.numClippingPlanes!==_e.numPlanes||$e.numIntersection!==_e.numIntersection)||$e.vertexAlphas!==at||$e.vertexTangents!==_t||$e.morphTargets!==je||$e.morphNormals!==gt||$e.morphColors!==Kt||$e.morphTargetsCount!==xn||$e.numLightProbeGrids!==ff(M.state.lightProbeGridArray)?Et=!0:($e.outputColorSpace!==ze||$e.toneMapping!==Ft)&&(vs=!0):(Et=!0,$e.__version=ie.version);let vn=$e.currentProgram;(Et===!0||vs===!0)&&(vn=vs===!0?mm(ie,X,re,ze,Ft):Xr(ie,X,re),F&&ie.isNodeMaterial&&F.onUpdateProgram(ie,vn,$e));let la=!1,ji=!1,_s=!1,Tt=vn.getUniforms(),an=$e.uniforms;if(le.useProgram(vn.program)&&(la=!0,ji=!0,_s=!0),ie.id!==B&&(B=ie.id,ji=!0),la||q!==T){le.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Tt.setValue(D,"projectionMatrix",T.projectionMatrix),Tt.setValue(D,"viewMatrix",T.matrixWorldInverse);let en=Tt.map.cameraPosition;en!==void 0&&en.setValue(D,de.setFromMatrixPosition(T.matrixWorld)),Te.logarithmicDepthBuffer&&Tt.setValue(D,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(ie.isMeshPhongMaterial||ie.isMeshToonMaterial||ie.isMeshLambertMaterial||ie.isMeshBasicMaterial||ie.isMeshStandardMaterial||ie.isShaderMaterial)&&Tt.setValue(D,"isOrthographic",T.isOrthographicCamera===!0),q!==T&&(q=T,ji=!0,_s=!0)}if($e.needsLights&&(wn.state.sunShadowMap.length>0&&Tt.setValue(D,"sunShadowMap",wn.state.sunShadowMap,xe),wn.state.directionalShadowMap.length>0&&Tt.setValue(D,"directionalShadowMap",wn.state.directionalShadowMap,xe),wn.state.spotShadowMap.length>0&&Tt.setValue(D,"spotShadowMap",wn.state.spotShadowMap,xe),wn.state.pointShadowMap.length>0&&Tt.setValue(D,"pointShadowMap",wn.state.pointShadowMap,xe)),re.isSkinnedMesh){Tt.setOptional(D,re,"bindMatrix"),Tt.setOptional(D,re,"bindMatrixInverse");let zt=re.skeleton;zt&&(zt.boneTexture===null&&zt.computeBoneTexture(),Tt.setValue(D,"boneTexture",zt.boneTexture,xe))}re.isBatchedMesh&&(Tt.setOptional(D,re,"batchingTexture"),Tt.setValue(D,"batchingTexture",re._matricesTexture,xe),Tt.setOptional(D,re,"batchingIdTexture"),Tt.setValue(D,"batchingIdTexture",re._indirectTexture,xe),Tt.setOptional(D,re,"batchingColorTexture"),re._colorsTexture!==null&&Tt.setValue(D,"batchingColorTexture",re._colorsTexture,xe));let ni=ue.morphAttributes;if((ni.position!==void 0||ni.normal!==void 0||ni.color!==void 0)&&H.update(re,ue,vn),(ji||$e.receiveShadow!==re.receiveShadow)&&($e.receiveShadow=re.receiveShadow,Tt.setValue(D,"receiveShadow",re.receiveShadow)),(ie.isMeshStandardMaterial||ie.isMeshLambertMaterial||ie.isMeshPhongMaterial)&&ie.envMap===null&&X.environment!==null&&(an.envMapIntensity.value=X.environmentIntensity),an.dfgLUT!==void 0&&(an.dfgLUT.value=Oy()),ji){if(Tt.setValue(D,"toneMappingExposure",R.toneMappingExposure),$e.needsLights&&xm(an,_s),Be&&ie.fog===!0&&Le.refreshFogUniforms(an,Be),Le.refreshMaterialUniforms(an,ie,j,k,M.state.transmissionRenderTarget[T.id]),$e.needsLights&&$e.numLightProbeGrids>0){let zt=y,en=0;for(let ui of M.state.lightProbeGridArray)ui.texture!==null&&(zt.textures[en]=ui.texture,zt.min[en]=ui.boundingBox.min,zt.max[en]=ui.boundingBox.max,zt.resolution[en]=ui.resolution,zt.intensity[en]=ui.intensity,en++);for(let ui in zt)zt[ui].length=en;an.probesSH.value=zt.textures,an.probesMin.value=zt.min,an.probesMax.value=zt.max,an.probesResolution.value=zt.resolution,an.probesIntensity.value=zt.intensity}Fr.upload(D,df($e),an,xe)}if(ie.isShaderMaterial&&ie.uniformsNeedUpdate===!0&&(Fr.upload(D,df($e),an,xe),ie.uniformsNeedUpdate=!1),ie.isSpriteMaterial&&Tt.setValue(D,"center",re.center),Tt.setValue(D,"modelViewMatrix",re.modelViewMatrix),Tt.setValue(D,"normalMatrix",re.normalMatrix),Tt.setValue(D,"modelMatrix",re.matrixWorld),ie.uniformsGroups!==void 0){let zt=ie.uniformsGroups;for(let en=0,ui=zt.length;en<ui;en++){let gf=zt[en];Ge.update(gf,vn),Ge.bind(gf,vn)}}return vn}function xm(T,X){T.ambientLightColor.needsUpdate=X,T.sunLights.needsUpdate=X,T.sunLightShadows.needsUpdate=X,T.directionalLights.needsUpdate=X,T.directionalLightShadows.needsUpdate=X,T.pointLights.needsUpdate=X,T.pointLightShadows.needsUpdate=X,T.spotLights.needsUpdate=X,T.spotLightShadows.needsUpdate=X,T.rectAreaLights.needsUpdate=X,T.hemisphereLights.needsUpdate=X}function vm(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(T,X,ue){let ie=se.get(T);ie.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,ie.__autoAllocateDepthBuffer===!1&&(ie.__useRenderToTexture=!1),se.get(T.texture).__webglTexture=X,se.get(T.depthTexture).__webglTexture=ie.__autoAllocateDepthBuffer?void 0:ue,ie.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,X){let ue=se.get(T);ue.__webglFramebuffer=X,ue.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(T,X=0,ue=0){C=T,J=X,V=ue;let ie=null,re=!1,Be=!1;if(T){let ze=se.get(T);if(ze.__useDefaultFramebuffer!==void 0){le.bindFramebuffer(D.FRAMEBUFFER,ze.__webglFramebuffer),ee.copy(T.viewport),ne.copy(T.scissor),we=T.scissorTest,le.viewport(ee),le.scissor(ne),le.setScissorTest(we),B=-1;return}else if(ze.__webglFramebuffer===void 0)xe.setupRenderTarget(T);else if(ze.__hasExternalTextures)xe.rebindTextures(T,se.get(T.texture).__webglTexture,se.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let at=T.depthTexture;if(ze.__boundDepthTexture!==at){if(at!==null&&se.has(at)&&(T.width!==at.image.width||T.height!==at.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");xe.setupDepthRenderbuffer(T)}}let Xe=T.texture;(Xe.isData3DTexture||Xe.isDataArrayTexture||Xe.isCompressedArrayTexture)&&(Be=!0);let st=se.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(st[X])?ie=st[X][ue]:ie=st[X],re=!0):T.samples>0&&xe.useMultisampledRTT(T)===!1?ie=se.get(T).__webglMultisampledFramebuffer:Array.isArray(st)?ie=st[ue]:ie=st,ee.copy(T.viewport),ne.copy(T.scissor),we=T.scissorTest}else ee.copy(te).multiplyScalar(j).round(),ne.copy(fe).multiplyScalar(j).round(),we=he;if(ue!==0&&(ie=P),le.bindFramebuffer(D.FRAMEBUFFER,ie)&&le.drawBuffers(T,ie),le.viewport(ee),le.scissor(ne),le.setScissorTest(we),re){let ze=se.get(T.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+X,ze.__webglTexture,ue)}else if(Be){let ze=X;for(let Xe=0;Xe<T.textures.length;Xe++){let st=se.get(T.textures[Xe]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Xe,st.__webglTexture,ue,ze)}}else if(T!==null&&ue!==0){let ze=se.get(T.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,ze.__webglTexture,ue)}B=-1};function mf(T){let X=se.get(T);return(X.__readFormat!==T.format||X.__readType!==T.type)&&(X.__readFormat=T.format,X.__readType=T.type,X.__formatReadable=Te.textureFormatReadable(T.format),X.__typeReadable=Te.textureTypeReadable(T.type)),X}this.readRenderTargetPixels=function(T,X,ue,ie,re,Be,Je,ze=0){if(!(T&&T.isWebGLRenderTarget)){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Xe=se.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Je!==void 0&&(Xe=Xe[Je]),Array.isArray(Xe)&&(Xe=Xe[0]),Xe){let st=le.getBoundFramebuffer(D.READ_FRAMEBUFFER);le.bindFramebuffer(D.READ_FRAMEBUFFER,Xe);try{let at=T.textures[ze],_t=at.format,je=at.type;T.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+ze);let gt=mf(at);if(gt.__formatReadable===!1){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(gt.__typeReadable===!1){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=T.width-ie&&ue>=0&&ue<=T.height-re&&D.readPixels(X,ue,ie,re,Pe.convert(_t),Pe.convert(je),Be)}finally{le.bindFramebuffer(D.READ_FRAMEBUFFER,st)}}},this.readRenderTargetPixelsAsync=async function(T,X,ue,ie,re,Be,Je,ze=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Xe=se.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Je!==void 0&&(Xe=Xe[Je]),Array.isArray(Xe)&&(Xe=Xe[0]),Xe)if(X>=0&&X<=T.width-ie&&ue>=0&&ue<=T.height-re){let st=le.getBoundFramebuffer(D.READ_FRAMEBUFFER);le.bindFramebuffer(D.READ_FRAMEBUFFER,Xe);let at=T.textures[ze],_t=at.format,je=at.type;T.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+ze);let gt=mf(at);if(gt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(gt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Kt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Kt),D.bufferData(D.PIXEL_PACK_BUFFER,Be.byteLength,D.STREAM_READ),D.readPixels(X,ue,ie,re,Pe.convert(_t),Pe.convert(je),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),le.bindFramebuffer(D.READ_FRAMEBUFFER,st);let Ft=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Xd(D,Ft,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Kt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,Be),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(Kt),D.deleteSync(Ft),Be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,X=null,ue=0){let ie=Math.pow(2,-ue),re=Math.floor(T.image.width*ie),Be=Math.floor(T.image.height*ie),Je=X!==null?X.x:0,ze=X!==null?X.y:0;xe.setTexture2D(T,0),le.activeTexture(D.TEXTURE0),D.copyTexSubImage2D(D.TEXTURE_2D,ue,0,0,Je,ze,re,Be),le.unbindTexture()},this.copyTextureToTexture=function(T,X,ue=null,ie=null,re=0,Be=0){let Je,ze,Xe,st,at,_t,je,gt,Kt,Ft=T.isCompressedTexture?T.mipmaps[Be]:T.image;if(ue!==null)Je=ue.max.x-ue.min.x,ze=ue.max.y-ue.min.y,Xe=ue.isBox3?ue.max.z-ue.min.z:1,st=ue.min.x,at=ue.min.y,_t=ue.isBox3?ue.min.z:0;else{let Tt=Math.pow(2,-re);Je=Math.floor(T.width*Tt),ze=Math.floor(T.height*Tt),T.isDataArrayTexture?Xe=Ft.depth:T.isData3DTexture?Xe=Math.floor(Ft.depth*Tt):Xe=1,st=0,at=0,_t=0}ie!==null?(je=ie.x,gt=ie.y,Kt=ie.z):(je=0,gt=0,Kt=0);let It=Pe.convert(X.format),xn=Pe.convert(X.type),$e;X.isData3DTexture?(xe.setTexture3D(X,0),$e=D.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(xe.setTexture2DArray(X,0),$e=D.TEXTURE_2D_ARRAY):(xe.setTexture2D(X,0),$e=D.TEXTURE_2D),le.activeTexture(D.TEXTURE0),le.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,X.flipY),le.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),le.pixelStorei(D.UNPACK_ALIGNMENT,X.unpackAlignment);let wn=le.getParameter(D.UNPACK_ROW_LENGTH),Et=le.getParameter(D.UNPACK_IMAGE_HEIGHT),vs=le.getParameter(D.UNPACK_SKIP_PIXELS),vn=le.getParameter(D.UNPACK_SKIP_ROWS),la=le.getParameter(D.UNPACK_SKIP_IMAGES);le.pixelStorei(D.UNPACK_ROW_LENGTH,Ft.width),le.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Ft.height),le.pixelStorei(D.UNPACK_SKIP_PIXELS,st),le.pixelStorei(D.UNPACK_SKIP_ROWS,at),le.pixelStorei(D.UNPACK_SKIP_IMAGES,_t);let ji=T.isDataArrayTexture||T.isData3DTexture,_s=X.isDataArrayTexture||X.isData3DTexture;if(T.isDepthTexture){let Tt=se.get(T),an=se.get(X),ni=se.get(Tt.__renderTarget),zt=se.get(an.__renderTarget);le.bindFramebuffer(D.READ_FRAMEBUFFER,ni.__webglFramebuffer),le.bindFramebuffer(D.DRAW_FRAMEBUFFER,zt.__webglFramebuffer);for(let en=0;en<Xe;en++)ji&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,se.get(T).__webglTexture,re,_t+en),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,se.get(X).__webglTexture,Be,Kt+en)),D.blitFramebuffer(st,at,st+Je,at+ze,je,gt,je+Je,gt+ze,D.DEPTH_BUFFER_BIT,D.NEAREST);le.bindFramebuffer(D.READ_FRAMEBUFFER,null),le.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(re!==0||T.isRenderTargetTexture||se.has(T)){let Tt=se.get(T),an=se.get(X);le.bindFramebuffer(D.READ_FRAMEBUFFER,Y),le.bindFramebuffer(D.DRAW_FRAMEBUFFER,$);for(let ni=0;ni<Xe;ni++)ji?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Tt.__webglTexture,re,_t+ni):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Tt.__webglTexture,re),_s?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,an.__webglTexture,Be,Kt+ni):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,an.__webglTexture,Be),re!==0?D.blitFramebuffer(st,at,st+Je,at+ze,je,gt,je+Je,gt+ze,D.COLOR_BUFFER_BIT,D.NEAREST):_s?D.copyTexSubImage3D($e,Be,je,gt,Kt+ni,st,at,Je,ze):D.copyTexSubImage2D($e,Be,je,gt,st,at,Je,ze);le.bindFramebuffer(D.READ_FRAMEBUFFER,null),le.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else _s?T.isDataTexture||T.isData3DTexture?D.texSubImage3D($e,Be,je,gt,Kt,Je,ze,Xe,It,xn,Ft.data):X.isCompressedArrayTexture?D.compressedTexSubImage3D($e,Be,je,gt,Kt,Ft.width,Ft.height,Xe,It,Ft.data):D.texSubImage3D($e,Be,je,gt,Kt,Je,ze,Xe,It,xn,Ft):T.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,Be,je,gt,Je,ze,It,xn,Ft.data):T.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,Be,je,gt,Ft.width,Ft.height,It,Ft.data):D.texSubImage2D(D.TEXTURE_2D,Be,je,gt,Je,ze,It,xn,Ft);le.pixelStorei(D.UNPACK_ROW_LENGTH,wn),le.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Et),le.pixelStorei(D.UNPACK_SKIP_PIXELS,vs),le.pixelStorei(D.UNPACK_SKIP_ROWS,vn),le.pixelStorei(D.UNPACK_SKIP_IMAGES,la),Be===0&&X.generateMipmaps===!0&&X.mipmapsAutoUpdate===!0&&D.generateMipmap($e),le.unbindTexture()},this.initRenderTarget=function(T){se.get(T).__webglFramebuffer===void 0&&xe.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?xe.setTextureCube(T,0):T.isData3DTexture?xe.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?xe.setTexture2DArray(T,0):xe.setTexture2D(T,0),le.unbindTexture()},this.resetState=function(){J=0,V=0,C=null,le.reset(),ke.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=pt._getDrawingBufferColorSpace(e),t.unpackColorSpace=pt._getUnpackColorSpace()}};var Ue=(i,e,t)=>i<e?e:i>t?t:i,Ht=(i,e,t)=>i+(e-i)*t,Bt=(i,e,t)=>(t=Ue((t-i)/(e-i),0,1),t*t*(3-2*t)),pn=(i,e,t,n)=>Ht(i,e,1-Math.exp(-t*n));function Ki(i){let e=i>>>0;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var nt={uTime:{value:0},uNoise:{value:null},uSunDir:{value:new O(0,1,0)},uSunCol:{value:new Oe},uCloud:{value:new Mt(1,0,0,0)},uFogCol:{value:new Oe},uFogSun:{value:new Oe},uFogP:{value:new Mt(.001,.02,0,0)},uWet:{value:0},uNight:{value:0},uAmb:{value:new Oe},uRefl:{value:null},uRes:{value:new Me(1,1)},uReflOn:{value:0},uLamp:{value:new Oe},uMud:{value:0},uRain:{value:0}},Gs=`
uniform float uTime; uniform sampler2D uNoise; uniform vec3 uSunDir; uniform vec4 uCloud; uniform vec3 uFogCol; uniform vec3 uFogSun; uniform vec4 uFogP; uniform float uWet; uniform float uNight; uniform float uMud; uniform float uRain;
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
}`,By="vec3 wPos=cameraPosition+(-vViewPosition)*mat3(viewMatrix);",Dp=ct.lights_fragment_begin.replace("getDirectionalLightInfo( directionalLight, directLight );","getDirectionalLightInfo( directionalLight, directLight ); directLight.color*=gCloud;");Dp.includes("gCloud")||console.error("three: zmienil sie chunk swiatel");function mn(i,e={}){let t=e.mask??1;i.userData.mask={value:t},i.onBeforeCompile=s=>{Object.assign(s.uniforms,nt,e.u||{},{uMask:i.userData.mask}),s.vertexShader=(e.pv||"")+`
`+s.vertexShader,e.v0&&(s.vertexShader=s.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
`+e.v0)),e.v&&(s.vertexShader=s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+e.v)),e.vn&&(s.vertexShader=s.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
`+e.vn));let r=s.fragmentShader;r=r.replace("void main() {",Gs+`
uniform float uMask;
`+(e.pf||"")+`
void main() {
`+By+`
float gCloud=cloudShadow(wPos);`),r=r.replace("#include <lights_fragment_begin>",Dp),e.map&&(r=r.replace("#include <map_fragment>",(e.keepMap?`#include <map_fragment>
`:"")+e.map)),e.rough&&(r=r.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
`+e.rough)),e.nrm&&(r=r.replace("#include <normal_fragment_maps>",(e.keepNrm?`#include <normal_fragment_maps>
`:"")+e.nrm)),e.emi&&(r=r.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
`+e.emi)),e.lp&&(r=r.replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
`+e.lp)),e.ao&&(r=r.replace("#include <aomap_fragment>",e.ao)),r=r.replace("#include <opaque_fragment>",(e.end||"")+`
outgoingLight=applyFog(outgoingLight,wPos,cameraPosition);
#include <opaque_fragment>
`+(i.transparent?"":"gl_FragColor.a=uMask;")),s.fragmentShader=r,i.userData.shader=s};let n=JSON.stringify([e.pv,e.v0,e.v,e.vn,e.pf,e.map,e.rough,e.nrm,e.emi,e.ao,e.lp,e.end,i.transparent]);return i.customProgramCacheKey=()=>n,i.transparent&&(i.blending=Bo,i.blendSrc=Ir,i.blendDst=Lr,i.blendSrcAlpha=zo,i.blendDstAlpha=Pr),i}function gn(i,e=!1){return i.transparent=!0,i.blending=Bo,i.blendSrc=Ir,i.blendDst=e?Pr:Lr,i.blendSrcAlpha=zo,i.blendDstAlpha=Pr,i}function Up(){let e=new Uint8Array(1048576),t=Ki(7),n=h=>{let u=new Float32Array(h*h);for(let f=0;f<h*h;f++)u[f]=t();return u},s=(h,u,f,d)=>{let p=f*u,v=d*u,m=Math.floor(p),g=Math.floor(v),_=p-m,b=v-g;_=_*_*(3-2*_),b=b*b*(3-2*b);let y=(E,M)=>h[(g+M)%u*u+(m+E)%u];return Ht(Ht(y(0,0),y(1,0),_),Ht(y(0,1),y(1,1),_),b)},r=(h,u)=>{let f=[];for(let m=0;m<u;m++)f.push([n(h<<m),h<<m]);let d=new Float32Array(512*512),p=9,v=-9;for(let m=0;m<512;m++)for(let g=0;g<512;g++){let _=0,b=1;for(let[y,E]of f)_+=b*s(y,E,g/512,m/512),b*=.5;d[m*512+g]=_,_<p&&(p=_),_>v&&(v=_)}for(let m=0;m<d.length;m++)d[m]=(d[m]-p)/(v-p);return d},o=r(4,6),a=r(8,5),l=r(32,4);for(let h=0;h<512*512;h++)e[h*4]=o[h]*255,e[h*4+1]=a[h]*255,e[h*4+2]=l[h]*255,e[h*4+3]=t()*255;let c=new os(e,512,512);return c.wrapS=c.wrapT=Yn,c.minFilter=$n,c.magFilter=Ct,c.generateMipmaps=!0,c.needsUpdate=!0,c}var kr={cv:[],file:new Set},zy=new Ds,pu={};function ln(i,e=!0,t=!0,n=8){let s=i+e;if(pu[s])return pu[s];let r=new Promise((o,a)=>zy.load("assets/"+i,l=>{e&&(l.colorSpace=Vt),t&&(l.wrapS=l.wrapT=Yn),l.anisotropy=n,kr.file.add(l),o(l)},void 0,()=>a(new Error("Nie wczytano: "+i))));return pu[s]=r,r}function on(i,e,t,n={}){let s=document.createElement("canvas");s.width=i,s.height=e,t(s.getContext("2d"),i,e);let r=new Cs(s);return n.srgb!==!1&&(r.colorSpace=Vt),r.anisotropy=n.aniso??8,n.rep&&(r.wrapS=r.wrapT=Yn),kr.cv.push(r),r}function An(i,e,t=!0){let n=i.length,s=i[0].length,r=new Float32Array((n+(t?1:0))*s*3),o=new Float32Array(r.length/3*2),a=[],l=n+(t?1:0);for(let h=0;h<l;h++)for(let u=0;u<s;u++){let f=i[h%n][u],d=h*s+u;r.set(f,d*3);let p=e(h,u);o[d*2]=p[0],o[d*2+1]=p[1]}for(let h=0;h<l-1;h++)for(let u=0;u<s-1;u++){let f=h*s+u,d=f+1,p=f+s,v=p+1;i[h%n].skip||a.push(f,p,d,d,p,v)}let c=new wt;if(c.setAttribute("position",new yt(r,3)),c.setAttribute("uv",new yt(o,2)),c.setIndex(a),c.computeVertexNormals(),t){let h=c.attributes.normal;for(let u=0;u<s;u++){let f=u,d=(l-1)*s+u,p=h.getX(f)+h.getX(d),v=h.getY(f)+h.getY(d),m=h.getZ(f)+h.getZ(d),g=Math.hypot(p,v,m)||1;h.setXYZ(f,p/g,v/g,m/g),h.setXYZ(d,p/g,v/g,m/g)}}return c}var ds=(i,e)=>{let t=i*Math.PI/180,n=e*Math.PI/180;return new O(Math.sin(t)*Math.cos(n),Math.sin(n),Math.cos(t)*Math.cos(n))},Vs={zloto:{n:"Z\u0142ota godzina",o:"Tor wy\u015Bcigowy, dramatyczne chmury",track:"tor",sky:"sky_golden.webp",skyMode:0,sunU:.5996,sun:ds(-38,6.7),light:ds(-38,13),lightC:[1,.6,.3],lightI:8.5,envI:1.15,gain:1,disk:26,cloud:[.93,.8],wind:[.0011,6e-4],fogC:[.4,.35,.33],fogS:[1.25,.62,.24],fog:[62e-5,.012,0,.35],amb:[.46,.48,.55],wet:0,rain:0,night:0,lights:.25,beams:0,exp:1,bloom:.055,rays:.34,flare:1,sat:1.06,con:1.1,vig:.38,lift:[.006,.01,.022],gainC:[1.035,1,.955],ground:[.055,.05,.042],flood:[1.2,1.1,.9],floodG:.05,phys:{grip:19,aero:.45,acc:10.5,pow:560,top:80,brake:17,slide:0,gravel:0},prof:[20.5,77,14.5]},deszcz:{n:"Ulewa",o:"Mokry tor, mg\u0142a i reflektory",track:"tor",sky:"sky_rain.webp",skyMode:1,sunU:.4694,sun:ds(-40,32),light:ds(-40,55),lightC:[.72,.82,1],lightI:.55,envI:1.25,gain:.74,disk:0,cloud:[0,0],wind:[.003,.001],fogC:[.105,.12,.14],fogS:[.125,.14,.155],fog:[.004,.03,0,1],amb:[.26,.3,.36],wet:1,rain:1,night:0,lights:1.25,beams:.04,exp:1.42,bloom:.085,rays:0,flare:0,sat:.9,con:1.07,vig:.42,lift:[.004,.01,.02],gainC:[.97,1,1.03],ground:[.045,.05,.055],flood:[14,13,11],floodG:.55,spot:15,phys:{grip:14.5,aero:.35,acc:9,pow:520,top:74,brake:12.5,slide:0,gravel:0},prof:[15,71,11]},noc:{n:"Noc w mie\u015Bcie",o:"Neony i mokre ulice",track:"miasto",sky:"sky_rain.webp",skyMode:2,sunU:.4694,sun:ds(-40,32),light:ds(20,70),lightC:[.55,.62,1],lightI:.22,envI:.95,gain:1,disk:0,cloud:[0,0],wind:[.002,.001],fogC:[.05,.036,.058],fogS:[.06,.04,.06],fog:[.0021,.02,0,.5],amb:[.085,.075,.115],wet:1,rain:.22,night:1,lights:1.35,beams:.028,exp:1.18,bloom:.1,rays:0,flare:0,sat:1.02,con:1.08,vig:.4,lift:[.006,.004,.018],gainC:[1,.99,1.02],ground:[.03,.022,.022],spot:10.5,trails:1,phys:{grip:17,aero:.35,acc:10,pow:540,top:78,brake:15,slide:0,gravel:0},prof:[17.5,75,12.5]},rajd:{n:"Rajd o zachodzie",o:"Szuter, kurz i lataj\u0105ce kamienie",track:"rajd",sky:"sky_rally.webp",skyMode:3,sunU:.6002,sun:ds(-30,4.2),light:ds(-30,12),lightC:[1,.56,.27],lightI:8,envI:1.05,gain:.92,disk:18,cloud:[.55,.72],wind:[8e-4,5e-4],fogC:[.36,.25,.2],fogS:[1.1,.5,.2],fog:[55e-5,.012,0,.6],amb:[.42,.38,.42],wet:0,rain:0,night:0,lights:.55,beams:0,exp:1.02,bloom:.045,rays:.17,flare:.75,sat:.98,con:1.14,vig:.4,lift:[.004,.005,.016],gainC:[1.02,1,.96],ground:[.13,.085,.05],mud:.8,phys:{grip:11.5,aero:.1,acc:9.5,pow:430,top:56,brake:10.5,slide:1,gravel:1},prof:[11.5,52,8.5]}},dc=[{n:"Niska",lvl:0,scale:.62,maxPx:640*1138,msaa:0,shadow:1024,shR:34,mb:5,rays:0,refl:.22,aniso:2,terrain:90,trees:750,parts:220,rainN:1200,rocks:260,signs:24,hi:0,mir:3,rough:1},{n:"\u015Arednia",lvl:1,scale:.8,maxPx:900*1600,msaa:0,shadow:1536,shR:48,mb:7,rays:1,refl:.33,aniso:4,terrain:130,trees:1400,parts:420,rainN:2600,rocks:420,signs:36,hi:0,mir:2},{n:"Wysoka",lvl:2,scale:1,maxPx:1200*2133,msaa:2,shadow:2048,shR:62,mb:11,rays:1,refl:.5,aniso:8,terrain:180,trees:2300,parts:700,rainN:4500,rocks:650,signs:48,hi:1,mir:1},{n:"Ultra",lvl:3,scale:1,dpr:2,maxPx:2160*3840,msaa:4,shadow:4096,shR:85,mb:17,rays:1,refl:.75,aniso:16,terrain:230,trees:3600,parts:1100,rainN:7e3,rocks:900,signs:60,hi:1,mir:1}];var ky={tor:{w:6.6,pts:[[0,-360,60],[0,330,75],[150,420,70],[285,330,60],[235,150,55],[360,40,60],[520,95,70],[640,-20,60],[600,-230,75],[430,-205,45],[330,-330,50],[395,-470,55],[200,-560,70],[20,-520,75]],hill:i=>3.2*Math.sin(i*6.283*2+.6)+2.6*Math.sin(i*6.283*3+2.1)},miasto:{w:6.6,pts:[[0,-300,34],[0,300,34],[170,300,40],[170,150,34],[330,150,36],[330,330,40],[500,330,38],[500,-20,36],[380,-20,34],[380,-190,34],[540,-190,40],[540,-380,40],[190,-380,38],[130,-300,60]],hill:()=>0},rajd:{w:4.6,pts:[[0,-300,60],[0,200,50],[-90,290,40],[-40,400,45],[90,430,50],[180,330,45],[130,210,40],[230,120,45],[350,190,45],[450,110,50],[400,-30,45],[500,-130,50],[430,-280,60],[280,-240,40],[230,-350,45],[110,-430,55]],hill:i=>4.5*Math.sin(i*6.283*2+1)+3.2*Math.sin(i*6.283*5)+1.1*Math.sin(i*6.283*11+2)}},pc=class{constructor(e){let t=ky[e];this.kind=e,this.W=t.w;let n=t.pts,s=n.length,r=[];for(let v=0;v<s;v++){let m=n[(v+s-1)%s],g=n[v],_=n[(v+1)%s],b=m[0]-g[0],y=m[1]-g[1],E=_[0]-g[0],M=_[1]-g[1],x=Math.hypot(b,y),S=Math.hypot(E,M);b/=x,y/=x,E/=S,M/=S;let L=Ue(b*E+y*M,-1,1),R=Math.acos(L)/2,z=g[2]/Math.tan(R);z=Math.min(z,x*.48,S*.48);let F=[g[0]+b*z,g[1]+y*z],P=[g[0]+E*z,g[1]+M*z],Y=z*Math.tan(R),$=b+E,J=y+M,V=Math.hypot($,J)||1,C=Y/Math.sin(R),B=g[0]+$/V*C,q=g[1]+J/V*C,ee=Math.atan2(F[1]-q,F[0]-B),ne=Math.atan2(P[1]-q,P[0]-B),we=ne-ee;for(;we>Math.PI;)we-=2*Math.PI;for(;we<-Math.PI;)we+=2*Math.PI;let K=Math.max(4,Math.ceil(Math.abs(we)*Y/2));for(let oe=0;oe<=K;oe++){let ce=ee+we*oe/K;r.push([B+Math.cos(ce)*Y,q+Math.sin(ce)*Y])}}let o=(v,m)=>{let g=[0];for(let M=0;M<v.length;M++){let x=v[M],S=v[(M+1)%v.length];g.push(g[M]+Math.hypot(S[0]-x[0],S[1]-x[1]))}let _=g[v.length],b=Math.round(_/m),y=[],E=0;for(let M=0;M<b;M++){let x=M*_/b;for(;g[E+1]<x;)E++;let S=v[E],L=v[(E+1)%v.length],R=(x-g[E])/(g[E+1]-g[E]||1);y.push([Ht(S[0],L[0],R),Ht(S[1],L[1],R)])}return[y,_]},[a]=o(r,3);for(let v=0;v<(e==="miasto"?14:26);v++)a=a.map((m,g)=>{let _=a[(g+a.length-1)%a.length],b=a[(g+1)%a.length];return[(_[0]+b[0]+2*m[0])/4,(_[1]+b[1]+2*m[1])/4]});let l;[a,l]=o(a,3);let c=0,h=1e9,u=0,f=e==="rajd"?-60:60;a.forEach((v,m)=>{let g=Math.hypot(v[0]-u,v[1]-f);g<h&&(h=g,c=m)}),a=[...a.slice(c),...a.slice(0,c)];let d=a.length;this.N=d,this.L=l,this.ds=l/d,this.x=new Float32Array(d),this.z=new Float32Array(d),this.y=new Float32Array(d),this.tx=new Float32Array(d),this.tz=new Float32Array(d),this.k=new Float32Array(d),this.ty=new Float32Array(d);let p=t.hill(0);for(let v=0;v<d;v++){this.x[v]=a[v][0],this.z[v]=a[v][1];let m=v/d,g=Math.min(m,1-m)*l;this.y[v]=(t.hill(m)-p)*Bt(90,260,g)}for(let v=0;v<d;v++){let m=(v+d-1)%d,g=(v+1)%d,_=this.x[g]-this.x[m],b=this.z[g]-this.z[m],y=Math.hypot(_,b);this.tx[v]=_/y,this.tz[v]=b/y,this.ty[v]=(this.y[g]-this.y[m])/y}for(let v=0;v<d;v++){let m=(v+d-2)%d,g=(v+2)%d;this.k[v]=(this.tz[m]*this.tx[g]-this.tx[m]*this.tz[g])/(4*this.ds)}this.smK=this.blur(this.k,8),this.wide=this.blur(this.k,22),this.bl=new Float32Array(d),this.br=new Float32Array(d);for(let v=0;v<d;v++){let m=this.wide[v],g,_;e==="miasto"?g=_=1.5:e==="rajd"?(g=_=2.6,g+=Ue(-m*150,0,2.5),_+=Ue(m*150,0,2.5)):(g=5.5+Ue(-m*900,0,9),_=5.5+Ue(m*900,0,9)),this.bl[v]=g,this.br[v]=_}this.bl=this.blur(this.bl,10),this.br=this.blur(this.br,10),this.cell=24,this.hash=new Map;for(let v=0;v<d;v++){let m=Math.floor(this.x[v]/24)+","+Math.floor(this.z[v]/24);(this.hash.get(m)||this.hash.set(m,[]).get(m)).push(v)}this.line=this.raceLine(),this.vmax=null}blur(e,t){let n=e.length,s=new Float32Array(n);for(let r=0;r<n;r++){let o=0,a=0;for(let l=-t;l<=t;l++){let c=1-Math.abs(l)/(t+1);o+=e[(r+l+n*2)%n]*c,a+=c}s[r]=o/a}return s}raceLine(){let e=this.N,t=new Float32Array(e),n=this.W-1.55,s=o=>this.x[o]+this.tz[o]*t[o],r=o=>this.z[o]-this.tx[o]*t[o];for(let o=0;o<500;o++){let a=o<250?6:2;for(let l=0;l<e;l++){let c=(l+e-a)%e,h=(l+a)%e,u=(s(c)+s(h))/2,f=(r(c)+r(h))/2,d=(u-this.x[l])*this.tz[l]-(f-this.z[l])*this.tx[l];t[l]=Ue(Ht(t[l],d,.55),-n,n)}}return this.blur(t,3)}speedProfile(e,t,n){let s=this.N,r=new Float32Array(s),o=this.ds,a=c=>this.x[(c+s)%s]+this.tz[(c+s)%s]*this.line[(c+s)%s],l=c=>this.z[(c+s)%s]-this.tx[(c+s)%s]*this.line[(c+s)%s];for(let c=0;c<s;c++){let u=a(c)-a(c-4),f=l(c)-l(c-4),d=a(c+4)-a(c),p=l(c+4)-l(c),v=Math.hypot(u,f),m=Math.hypot(d,p),g=Math.abs(u*p-f*d)/(v*m)/((v+m)/2)+1e-5;r[c]=Math.min(t,Math.sqrt(e/g))}for(let c=0;c<2;c++)for(let h=s-1;h>=0;h--){let u=r[(h+1)%s];r[h]=Math.min(r[h],Math.sqrt(u*u+2*n*o))}return r}locate(e,t,n=-1){let s=-1,r=1e9,o=this.N,a=u=>{let f=(this.x[u]-e)**2+(this.z[u]-t)**2;f<r&&(r=f,s=u)};if(n>=0){for(let u=-14;u<=14;u++)a((n+u+o)%o);r>900&&(s=-1)}if(s<0){r=1e9;for(let u=1;u<4&&s<0;u+=2){let f=Math.floor(e/24),d=Math.floor(t/24);for(let p=-u;p<=u;p++)for(let v=-u;v<=u;v++){let m=this.hash.get(f+p+","+(d+v));m&&m.forEach(a)}}if(s<0)for(let u=0;u<o;u++)a(u)}let l=e-this.x[s],c=t-this.z[s],h=l*this.tx[s]+c*this.tz[s];return{i:s,s:s*this.ds+h,d:l*this.tz[s]-c*this.tx[s]}}at(e,t=0,n={}){let s=this.N,r=e/this.ds;r=(r%s+s)%s;let o=Math.floor(r),a=(o+1)%s,l=r-o,c=d=>d[o]+(d[a]-d[o])*l,h=c(this.tx),u=c(this.tz),f=Math.hypot(h,u);return h/=f,u/=f,n.i=o,n.tx=h,n.tz=u,n.x=c(this.x)+u*t,n.z=c(this.z)-h*t,n.y=c(this.y),n.ty=c(this.ty),n.k=c(this.smK),n.line=c(this.line),n.bl=c(this.bl),n.br=c(this.br),n}dist(e,t){let n=this.locate(e,t);return Math.hypot(e-this.x[n.i],t-this.z[n.i])}};var Hy=`
uniform sampler2D uSky; uniform float uRot,uMode,uGain; varying vec3 vD; ${Gs}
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
  else { c=mix(vec3(l),c,1.18); float w=pow(s,2.2); c*=mix(vec3(1.02,.80,.74),vec3(1.45,.86,.42),w); c*=mix(.62,1.15,smoothstep(.15,.7,l)); c+=vec3(1.,.36,.07)*pow(s,14.)*.55+vec3(.55,.20,.05)*exp(-max(d.y,0.)*7.)*(.35+.65*w); }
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
  gl_FragColor=vec4(c,1.); }`,mc=class{constructor(){this.u={uSky:{value:null},uRot:{value:0},uMode:{value:0},uGain:{value:1},uSunDisk:{value:0},uGround:{value:new Oe}};let e=n=>new Dt({uniforms:{...nt,...this.u},defines:n,vertexShader:"varying vec3 vD; void main(){ vD=position; vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position*800.,1.); gl_Position=p.xyww; gl_Position.z*=.99999; }",fragmentShader:(n.ENV?`uniform vec3 uGround;
`:"")+`uniform float uSunDisk;
`+Hy,side:fn,depthWrite:!1,depthFunc:ss}),t=new Ls(1,48,32);this.mesh=new tt(t,e({})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=1e3,this.mesh.layers.enable(1),this.mesh.layers.enable(2),this.envMesh=new tt(t,e({ENV:1})),this.envMesh.frustumCulled=!1,this.envScene=new zi,this.envScene.add(this.envMesh)}async load(e,t){let n=await ln(e.replace(".webp",t?".webp":"_s.webp"),!1,!0,4);n.wrapT=Cn,this.u.uSky.value=n}env(e){let t=new Or(e),n=t.fromScene(this.envScene,0,.1,2e3);return t.dispose(),this.rt&&this.rt.dispose(),this.rt=n,n.texture}};var mu=`
uniform sampler2D uRefl; uniform vec2 uRes; uniform float uReflOn;
vec3 wetReflect(vec3 n,float blur){ vec2 uv=gl_FragCoord.xy/uRes; uv.x=1.-uv.x; vec2 o=vec2(-n.x,n.z)*.55; 
  float j=h21(gl_FragCoord.xy+fract(uTime)*71.)-.5; vec3 c=vec3(0.); float w=0.;
  for(int i=0;i<5;i++){ float t=(float(i)-1.6+j)*.5; float k=exp(-t*t*.8); vec2 q=clamp(uv+o*(.6+.3*float(i))+vec2(0.,t*blur),.002,.998); c+=min(textureLod(uRefl,q,0.).rgb,vec3(9.))*k; w+=k; }
  return c/w; }`,Fp="vec3 nAt(vec3 t,float k){ return normalize(vec3((t.xy*2.-1.)*k,1.)); }";async function Op(i,e,t,n){let s=i.W,r=i.N,o=new Nt,a=e==="rajd",l=e==="miasto",c=(F,P,Y=0)=>[i.x[F]+i.tz[F]*P,i.y[F]+Y,i.z[F]-i.tx[F]*P],[h,u,f,d,p]=await Promise.all([ln(a?"gravel_d.webp":"asphalt_d.webp",!0,!0,n.aniso),ln(a?"gravel_n.webp":"asphalt_n.webp",!1,!0,n.aniso),ln(a?"dry_d.webp":"grass_d.webp",!0,!0,n.aniso),ln(a?"rocky_n.webp":"grass_n.webp",!1,!0,n.aniso),ln(a?"rocky_d.webp":"gravel_d.webp",!0,!0,n.aniso)]),v=[-1,-.75,-.5,-.25,0,.25,.5,.75,1],m=[];for(let F=0;F<r;F++)m.push(v.map(P=>c(F,P*s,a?-.05*Math.cos(P*9.4)*(1-Math.abs(P)):.05*(1-P*P)-.05)));let g=An(m,(F,P)=>[v[P]*s,F*i.ds]),_=i.speedProfile(19,78,15),b=v.length,y=new Float32Array((r+1)*b*2);for(let F=0;F<=r;F++)for(let P=0;P<b;P++){let Y=F%r;y[(F*b+P)*2]=i.line[Y],y[(F*b+P)*2+1]=Ue((_[Y]-_[(Y+6)%r])*.55,0,1)+Math.min(1,Math.abs(i.smK[Y])*30)*.5}g.setAttribute("aRd",new yt(y,2));let E=i.L.toFixed(3),M=a?`
    vec2 q=vRd; vec3 t1=texture2D(map,q/2.6).rgb,t2=texture2D(map,q.yx/9.1+.3).rgb; float n=texture2D(uNoise,q/vec2(13.,46.)).g;
    vec3 col=mix(t1,t2,.42)*1.05; float rut=exp(-pow((abs(q.x-vEx.x*.5)-.82)/.36,2.)); col*=mix(1.,.72,rut*(.5+n*.5)); col=mix(col,col*vec3(1.18,1.08,.95)+.02,smoothstep(.45,.7,n)*.7); col*=vec3(.74,.82,.88); 
    diffuseColor.rgb=col; float puddle=0.; vec3 nT=nAt(texture2D(normalMap,q/2.6).rgb,1.5); float rgh=.95; float lineW=0.;`:`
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
    float sm=mod(s+${(i.L/2).toFixed(3)},${E})-${(i.L/2).toFixed(3)}; 
    if(sm>-.1&&sm<1.3&&abs(q.x)<${(s-.3).toFixed(2)}){ float ck=mod(floor(q.x/.6)+floor(sm/.6),2.); wl=max(wl,ck*step(0.,sm)*step(sm,1.2)); }
    if(sm<-3.&&sm>-108.){ float k=floor((-sm-3.)/8.); float o=(-sm-3.)-k*8.; float cx=mod(k,2.)<.5?2.6:-2.6; if(k<12.){ float bx=abs(q.x-cx); float bar=step(o,.16)*step(bx,1.25); float sd=step(abs(bx-1.2),.06)*step(o,1.7); wl=max(wl,max(bar,sd)); } }
    wl*=.62+.38*smoothstep(.25,.6,n2+fine*2.); col=mix(col,vec3(.55,.54,.51),wl*.88);
    float dirt=smoothstep(${(s-1.6).toFixed(2)},${s.toFixed(2)},abs(q.x)); col=mix(col,vec3(.16,.135,.10)*(.6+w0*.5),dirt*.45*n1);
    float puddle=smoothstep(.46,.66,n1*.75+n2*.32+.16*smoothstep(3.,6.5,abs(q.x)))*uWet; float wetA=uWet*(.75+.25*n2);
    col*=mix(1.,.42,wetA); diffuseColor.rgb=col; vec3 nT=nAt(texture2D(normalMap,q/2.7).rgb,mix(1.15,.35,wetA)*(1.-puddle)); 
    if(uWet>.5&&uRain>0.){ vec2 rp=q*2.2; vec2 ic=floor(rp); float h=h21(ic); vec2 fc=fract(rp)-.5-(vec2(h,fract(h*17.))-.5)*.5; float tt=fract(uTime*(1.1+h*.5)+h*9.); float rr=length(fc); float ring=sin((rr-tt*.45)*46.)*exp(-abs(rr-tt*.45)*22.)*(1.-tt); float fd=exp(-length(vViewPosition)*.045); nT.xy+=normalize(fc+1e-4)*ring*.45*uRain*fd; nT=normalize(nT);} 
    float rgh=mix(mix(.80,.52,ln*str*.8),mix(.30,.05,puddle),wetA); rgh=mix(rgh,.45,wl*.4*(1.-wetA)); float lineW=wl;`,x={uRain:nt.uRain??={value:0}},S=mn(new Wt({map:h,normalMap:u,roughness:1,metalness:0,envMapIntensity:a?.8:.9}),{u:x,pv:"attribute vec2 aRd; varying vec2 vRd; varying vec2 vEx; varying vec3 vT;",v0:"vRd=uv; vEx=aRd;",pf:"varying vec2 vRd; varying vec2 vEx; "+Fp+mu,map:M,rough:"roughnessFactor=rgh;",nrm:"{ vec3 dp1=dFdx(wPos),dp2=dFdy(wPos); vec2 d1=dFdx(vRd),d2=dFdy(vRd); vec3 T=normalize(dp1*d2.y-dp2*d1.y),Bt=normalize(dp2*d1.x-dp1*d2.x); if(d1.x*d2.y-d2.x*d1.y<0.){T=-T;Bt=-Bt;} vec3 up=vec3(0.,1.,0.); vec3 wn=normalize(T*nT.x+Bt*nT.y+up*nT.z); normal=normalize((viewMatrix*vec4(wn,0.)).xyz); }",end:`
    if(uNight>.5){ // sodowe i neonowe swiatlo latarni liczone analitycznie
      float P=36.; float ds=mod(vRd.y+P*.5,P)-P*.5; float sd=mod(floor((vRd.y+P*.5)/P),2.)<.5?1.:-1.; float dx=vRd.x-sd*${(s-1.6).toFixed(2)}; float r2=ds*ds+dx*dx; float pool=1./(1.+r2*.030); pool*=pool; outgoingLight+=diffuseColor.rgb*vec3(1.0,.74,.46)*pool*6.5;
      float P2=54.; float k2=floor(vRd.y/P2); float d2=mod(vRd.y,P2)-P2*.5; float h=h11(k2+3.); vec3 nc=.55+.45*cos(6.283*(h+vec3(0.,.33,.67))); nc=mix(nc,vec3(1.,.12,.45),step(.6,h)); float sd2=h11(k2*1.7)<.5?1.:-1.; float ed=(${s.toFixed(1)}+2.5-vRd.x*sd2); outgoingLight+=diffuseColor.rgb*nc*7./(1.+ed*ed*.12+d2*d2*.02);
    }
    if(uReflOn>.5&&uWet>.05){ vec3 wn=normalize((vec4(normal,0.)*viewMatrix).xyz); vec3 V=normalize(cameraPosition-wPos); float ndv=max(V.y,.0); float F=.025+.975*pow(1.-ndv,5.); F=mix(F*.72,min(F*1.9+.05,1.),puddle)*(1.-lineW*.25); vec3 rc=wetReflect(vec3(wn.x*viewMatrix[0][0]+wn.z*viewMatrix[2][0],0.,wn.x*viewMatrix[0][2]+wn.z*viewMatrix[2][2]),mix(.11,.022,puddle)); vec3 spec=reflectedLight.indirectSpecular; outgoingLight=outgoingLight-spec*uWet+rc*F*uWet; }`}),L=new tt(g,S);L.receiveShadow=!0,L.layers.enable(2),L.frustumCulled=!1,o.add(L);let R=F=>{let P=[],Y=[],$=[0,.12,.3,.55,.8,1,1.35];for(let C=0;C<r;C++){let B=(F>0?i.bl:i.br)[C],q=$.map((ee,ne)=>{let we=s+ee*B+(ne===6?6:0),K=-.012-(ne===0?0:.03);return a?K+=Bt(.3,1,ee)*.75+(ne===6?.5:0):l?K+=(ne>0,0):K+=ne===6?-.6:0,c(C,F*we,K)});F<0&&q.reverse(),P.push(q)}let J=An(P,(C,B)=>{let q=F<0?6-B:B,ee=(F>0?i.bl:i.br)[C%r];return[F*(s+$[q]*ee),C*i.ds]}),V=new Float32Array((r+1)*7*2);for(let C=0;C<=r;C++)for(let B=0;B<7;B++){let q=F<0?6-B:B,ee=(C*7+B)*2;V[ee]=$[q];let ne=(F>0?i.bl:i.br)[C%r];V[ee+1]=Ue((ne-6.5)/5,0,1)}return J.setAttribute("aRd",new yt(V,2)),J},z=mn(new Wt({map:f,normalMap:d,roughness:1}),{u:{tGr:{value:p},tAs:{value:h}},pv:"attribute vec2 aRd; varying vec2 vRd; varying vec2 vEx;",v0:"vRd=uv; vEx=aRd;",pf:"varying vec2 vRd; varying vec2 vEx; uniform sampler2D tGr; uniform sampler2D tAs;"+Fp+mu,map:`vec2 q=vRd; float n1=texture2D(uNoise,q/47.).r,n2=texture2D(uNoise,q/9.).g; float e=abs(q.x)-${s.toFixed(2)};
      ${l?"vec3 col=vec3(.10,.10,.105)*(.6+texture2D(tAs,q/1.8).g*5.)*(.7+.5*n1); float sl=step(fract(q.y/1.5),.02)+step(fract(q.x/1.5),.02); col*=1.-.35*min(sl,1.); col*=mix(1.,.5,uWet); float gr=0.; float puddle=smoothstep(.5,.7,n1)*uWet;":a?"vec3 a=texture2D(map,q/3.1).rgb,b=texture2D(tGr,q/3.7).rgb; vec3 col=mix(b*.8,a*vec3(.86,.74,.52),smoothstep(.3,.62,n1+n2*.4-.18)); col*=.62; float gr=1.; float puddle=0.;":`vec3 g1=texture2D(map,q/2.3).rgb,g2=texture2D(map,q.yx/8.7).rgb; vec3 col=mix(g1,g2,.45)*vec3(.66,.86,.40)*(.42+.62*n1); col=mix(col,col*vec3(1.55,1.2,.75),smoothstep(.5,.75,n2)*.55);
        float gr=1.; vec3 gv=texture2D(tGr,q/2.1).rgb*vec3(1.0,.98,.95)*.62; float gz=vEx.y*smoothstep(1.6,2.2,e+n2*.6)*(1.-smoothstep(.93,1.,vEx.x)); col=mix(col,gv,gz); 
        float ap=1.-smoothstep(1.25,1.6,e+(n2-.5)*.5); vec3 as=vec3(.075,.074,.075)*(.5+texture2D(tAs,q/2.7).g*4.); as=mix(as,vec3(.15,.12,.08),n2*.5); col=mix(col,as,ap*.92); gr=1.-ap;
        float mow=step(.5,fract(q.y/13.)); col*=1.-.07*mow*gr*(1.-gz); float puddle=0.; col*=mix(1.,.55,uWet);`} 
      diffuseColor.rgb=col;`,rough:`roughnessFactor=mix(.95,${l?".12":".55"},uWet);`,nrm:`{vec3 nT=nAt(texture2D(normalMap,q/2.3).rgb,${l?".0":"1.6*gr"}); vec3 wn=normalize((vec4(normal,0.)*viewMatrix).xyz); wn=normalize(wn+vec3(nT.x,0.,nT.y)*.8); normal=normalize((viewMatrix*vec4(wn,0.)).xyz);}`,end:l?"{ float P=36.; float ds=mod(vRd.y+P*.5,P)-P*.5; float r2=ds*ds+e*e; float pool=1./(1.+r2*.04); outgoingLight+=diffuseColor.rgb*vec3(1.,.74,.46)*pool*pool*4.; if(uReflOn>.5){ vec3 V=normalize(cameraPosition-wPos); float F=.03+.97*pow(1.-max(V.y,0.),5.); outgoingLight+=wetReflect(vec3(0.),.12)*F*.8*uWet; } }":""});for(let F of[1,-1]){let P=new tt(R(F),z);P.receiveShadow=!0,P.layers.enable(2),P.frustumCulled=!1,o.add(P)}if(!a){let F=mn(new Wt({roughness:.6}),{pv:"varying vec2 vRd;",v0:"vRd=uv;",pf:"varying vec2 vRd;"+mu,map:`vec2 q=vRd; float py=fwidth(q.y)+1e-4; float ph=fract(q.y/${l?"2.":"3.2"}); float w=py/3.2; float c=smoothstep(.5-w,.5+w,ph)-smoothstep(1.-w,1.,ph); c=mix(c,.5,clamp(w*1.4,0.,1.));
      float n=texture2D(uNoise,q/vec2(1.3,7.)).b,n2=texture2D(uNoise,q/vec2(3.,31.)).g; vec3 col=mix(vec3(.50,.035,.028),vec3(.62,.60,.56),c); col*=.55+.6*n; col=mix(col,vec3(.045),smoothstep(.45,.75,n2)*.62); 
      ${l?"":"float gb=smoothstep(1.02,1.06,q.x); col=mix(col,vec3(.05,.20,.09)*(.6+.6*n),gb);"} col*=mix(1.,.62,uWet); diffuseColor.rgb=col;`,rough:"roughnessFactor=mix(.72,.16,uWet);",end:"if(uReflOn>.5&&uWet>.05){ vec3 V=normalize(cameraPosition-wPos); float F=.03+.97*pow(1.-max(V.y,0.),5.); outgoingLight+=wetReflect(vec3(0.),.08)*F*.6*uWet; }"});for(let P of[1,-1]){let Y=[],$=!1;for(let C=0;C<r;C++){let B=i.wide[C]*P,q=l?Math.abs(i.wide[C])>.006:B>.0035||B<-.0042||i.wide[(C+r-26)%r]*P<-.006,ne=(l?[[-.02,0],[.25,.05],[.55,.055],[.6,-.02]]:[[-.02,-.004],[.25,.03],[.95,.075],[1.02,.03],[1.9,.02],[1.92,-.05]]).map(we=>c(C,P*(s+we[0]),we[1]));P<0&&ne.reverse(),ne.skip=!q,$||=q,Y.push(ne)}let J=Y[0].length,V=l?[0,.25,.55,.6]:[0,.25,.95,1.02,1.9,1.92];if($){let C=new tt(An(Y,(B,q)=>[V[P<0?J-1-q:q],B*i.ds]),F);C.receiveShadow=!0,C.layers.enable(2),C.frustumCulled=!1,o.add(C)}}}return t.add(o),{grp:o,road:L,mat:S}}function Ai(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new wt;l.morphTargetsRelative=a;let c=0;for(let h=0;h<i.length;++h){let u=i[h],f=0,d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.morphAttributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(t){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+h);h+=i[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Bp(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let v=0;v<o[h].length;++v)d.push(o[h][v][f]);let p=Bp(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function Bp(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?Mn:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new yt(o,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let f=0,d=h.count;f<d;f++)for(let p=0;p<t;p++){let v=h.getComponent(f,p);a.setComponent(f+u,p,v)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}var Gy=new Float64Array(1),mS=new Int32Array(Gy.buffer);function gu(i,e){if(e===Vh)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Ur||e===Ko){let t=i.getIndex();if(t===null){let r=[],o=i.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Ur)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var Ji=(i,e,t)=>new O(i,e,t),Vy=()=>new Ye,yS=Ji(0,1,0),Sn=(i,e,t,n,s,r,o=0)=>{let a=new hn(i,e,t);return a.rotateY(o),a.translate(n,s,r),a},Gt=(i,e={})=>mn(new Wt(i),e);function gc(i,e,t){let n=0,s=1,r=1;for(let o=0;o<4;o++)n+=s*(Math.sin(i*r*.0061+t+o*1.7+1.3*Math.sin(e*r*.0043+o))*Math.cos(e*r*.0057-t*2+o*2.3+1.1*Math.sin(i*r*.0049+o*3))),s*=.5,r*=2.07;return n}async function zp(i,e,t,n){let s=new Nt;t.add(s);let r=i.N,o=i.W,a=Ki(e==="miasto"?11:e==="rajd"?23:5),l=e==="miasto",c=e==="rajd",h={grp:s,upd:[],lamps:[]},u=(k,j=!0)=>(k.layers.enable(1),j&&k.layers.enable(2),k),f=(k,j,I=0)=>(k=(k%r+r)%r,[i.x[k]+i.tz[k]*j,i.y[k]+I,i.z[k]-i.tx[k]*j]),d=k=>Math.round(k/i.ds),p=k=>(k=(k%r+r)%r,Math.atan2(i.tx[k],i.tz[k])),v=(k,j,I,ae={})=>{let te=new Ln(k,j,I.length),fe=Vy(),he=new $t;return I.forEach((U,N)=>{he.setFromEuler(new cn(U.rx||0,U.ry||0,U.rz||0)),fe.compose(Ji(U.x,U.y,U.z),he,U.s?.isVector3?U.s:Ji(U.s||1,U.s||1,U.s||1)),te.setMatrixAt(N,fe),U.c&&te.setColorAt(N,U.c)}),te.castShadow=ae.cast??!0,te.receiveShadow=ae.recv??!0,te.frustumCulled=!1,s.add(te),te},m=1e9,g=-1e9,_=1e9,b=-1e9;for(let k=0;k<r;k++)m=Math.min(m,i.x[k]),g=Math.max(g,i.x[k]),_=Math.min(_,i.z[k]),b=Math.max(b,i.z[k]);let y=(m+g)/2,E=(_+b)/2,M=(k,j,I)=>{let ae=i.locate(k,j),te=ae.d>0?i.bl[ae.i]:i.br[ae.i],fe=Math.hypot(k-i.x[ae.i],j-i.z[ae.i]),he=i.y[ae.i],U=fe-o-te;if(l)return{h:-.08,d:fe,e:U,q:ae};let N=k-y,W=j-E,Z=Math.hypot(N/((g-m)/2+60),W/((b-_)/2+60)),G=c?gc(k*1.5,j*1.5,4)*16+10+Bt(.95,1.9,Z)*95*(1+.35*gc(k*.8,j*.8,9)):gc(k,j,2)*7+3+Bt(.95,1.75,Z)*62*(1+.4*gc(k*.7,j*.7,7)),de=nt.uSunDir.value.x,be=nt.uSunDir.value.z,Ie=Math.hypot(de,be)*Math.hypot(N,W)||1,Ce=1-.8*Bt(.55,.95,(N*de+W*be)/Ie),Ne=Ht(he+(c?.9:-.05),he*.3+Math.max(G*Ce,-3),Bt(c?3:16,c?70:170,U));return I&&(Ne-=2.2*(1-Bt(1,14,U))),{h:Ne,d:fe,e:U,q:ae}};h.hAt=M;let[x,S,L]=await Promise.all([ln(c?"dry_d.webp":"grass_d.webp",!0,!0,n.aniso),ln(c?"rocky_n.webp":"grass_n.webp",!1,!0,n.aniso),ln(c?"rocky_d.webp":"grass_d.webp",!0,!0,n.aniso)]);if(l){let k=new Yt(2600,2600);k.rotateX(-Math.PI/2),k.translate(y,-.12,E);let j=new tt(k,Gt({color:789518,roughness:.6}));j.frustumCulled=!1,j.layers.enable(2),s.add(j)}else{let k=n.terrain,j=640,I=g-m+j*2,ae=b-_+j*2,te=new Yt(I,ae,k,k);te.rotateX(-Math.PI/2),te.translate(y,0,E);let fe=te.attributes.position;for(let N=0;N<fe.count;N++)fe.setY(N,M(fe.getX(N),fe.getZ(N),!0).h);te.computeVertexNormals();let he=Gt({map:x,roughness:1},{u:{tR:{value:L}},pf:"uniform sampler2D tR;",map:`vec2 q=wPos.xz; vec3 a=texture2D(map,q/4.7).rgb,b=texture2D(map,q.yx/23.).rgb; float n1=texture2D(uNoise,q/170.).r,n2=texture2D(uNoise,q/31.).g; float slope=1.-normalize((vec4(normalize(vNormal),0.)*viewMatrix).xyz).y;
      ${c?"vec3 r=texture2D(tR,q/9.).rgb*texture2D(tR,q.yx/41.).rgb*2.2; vec3 col=mix(a,b,.5)*vec3(.74,.60,.38)*(.45+.6*n1); col=mix(col,r*vec3(.52,.42,.33),clamp(smoothstep(.02,.16,slope)+smoothstep(.62,.72,n2)*.6,0.,1.));":"vec3 col=mix(a,b,.55)*vec3(.62,.82,.40)*(.32+.62*n1); col=mix(col,col*vec3(1.45,1.15,.7),smoothstep(.5,.7,n2)*.5); float n4=texture2D(uNoise,vec2(q.x+q.y,wPos.y*2.+q.x-q.y)/37.).b; col=mix(col,vec3(.017,.024,.010)*(.35+1.5*n4*n2),smoothstep(5.,13.,wPos.y));"} col*=mix(1.,.6,uWet); diffuseColor.rgb=col;`,nrm:""}),U=new tt(te,he);U.receiveShadow=!0,U.frustumCulled=!1,u(U),U.layers.disable(1),s.add(U);for(let[N,W,Z,G]of c?[[1250,190,3,[.21,.13,.085]],[1900,330,8,[.17,.115,.09]]]:[[1150,105,3,[.03,.042,.022]],[1750,190,8,[.034,.045,.033]]]){let de=[];for(let D=0;D<260;D++){let it=D/260*6.28318,pe=.45+.3*Math.sin(it*3+Z)+.18*Math.sin(it*7+Z*2.1)+.1*Math.sin(it*17+Z)+.05*Math.sin(it*41)+.022*Math.sin(it*97+Z),Te=Math.cos(it),le=Math.sin(it),He=nt.uSunDir.value,se=(Te*He.x+le*He.z)/Math.hypot(He.x,He.z),xe=Math.max(.12,pe)*W*(1-.72*Bt(.72,.97,se));de.push([0,.35,.7,.92,1].map(A=>[y+Te*(N+A*220+40*Math.sin(it*23+A*5)),-12+xe*A*(1-.1*Math.sin(it*31+A*9)),E+le*(N+A*220)]).reverse())}let Ie=An(de,(D,it)=>[D,it]),Ce=Gt({color:new Oe(...G),roughness:1,side:2},{map:"float n=texture2D(uNoise,vec2(wPos.x+wPos.z,wPos.y*1.7)/190.).g,n3=texture2D(uNoise,vec2(wPos.x-wPos.z,wPos.y*2.)/47.).b; diffuseColor.rgb*=.35+1.1*n*n3*2.;"}),Ne=new tt(Ie,Ce);Ne.frustumCulled=!1,u(Ne),s.add(Ne)}}let R=[],z=(k,j,I)=>R.some(ae=>ae.side===j&&(k-ae.a+i.L)%i.L<(ae.b-ae.a+i.L)%i.L+I*2&&(k-ae.a+I+i.L)%i.L<(ae.b-ae.a+i.L)%i.L+I*2),F=(k,j)=>(j>0?i.bl:i.br)[(k%r+r)%r],P={color:9277589,metalness:.85,roughness:.42},Y=k=>{k(1),k(-1)},$=(k,j,I,ae,te={})=>{let fe=[];for(let U=0;U<r;U++){let N=F(U,k),W=j.map(Z=>f(U,k*(o+N+Z[0]),Z[1]));k<0&&W.reverse(),W.skip=te.skip?te.skip(U):!1,fe.push(W)}let he=new tt(An(fe,(U,N)=>I(U*i.ds,k<0?j.length-1-N:N)),ae);return he.castShadow=te.cast??!0,he.receiveShadow=!0,he.frustumCulled=!1,u(he),te.noRefl&&he.layers.disable(1),s.add(he),he};if(!l&&!c){let k=[],j=[[0,0],[-.03,.03],[-.085,.05],[-.085,.1],[-.03,.12],[-.02,.155],[-.03,.19],[-.085,.21],[-.085,.26],[-.03,.28],[0,.31]];for(let N of[.18,.56]){let W=Gt({...P,side:2},{pv:"varying vec2 vR;",v0:"vR=uv;",pf:"varying vec2 vR;",map:"float n=texture2D(uNoise,vR/vec2(9.,1.7)).g; float sm=step(fract(vR.x/4.),.012); diffuseColor.rgb*=(.55+.7*n)*(1.-.5*sm);",rough:"roughnessFactor=mix(.38,.62,n);"});Y(Z=>$(Z,j.map(G=>[G[0],G[1]+N]),(G,de)=>[G,de/10],W,{cast:N>.5}))}let I=on(4096,128,(N,W,Z)=>{let G=[["#d8d5cd","#a32218"],["#16283f","#c9ccd0"],["#b98d1f","#1b1b1d"],["#d8d5cd","#1d4a35"],["#8e1b16","#d9d6cf"],["#1c1d20","#b4541a"],["#d6d3cb","#27456e"],["#24503c","#cfae45"]],de=W/8;G.forEach((be,Ie)=>{let Ce=Ie*de;N.fillStyle=be[0],N.fillRect(Ce,0,de,Z),N.fillStyle=be[1];let Ne=Ie%4;if(Ne===0)for(let D=0;D<6;D++)N.beginPath(),N.moveTo(Ce+120+D*48,Z),N.lineTo(Ce+170+D*48,0),N.lineTo(Ce+192+D*48,0),N.lineTo(Ce+142+D*48,Z),N.fill();else if(Ne===1)N.fillRect(Ce+60,54,de-120,20),N.beginPath(),N.arc(Ce+de/2,64,40,0,7),N.fill(),N.fillStyle=be[0],N.beginPath(),N.arc(Ce+de/2,64,24,0,7),N.fill();else if(Ne===2)for(let D=0;D<5;D++)N.beginPath(),N.moveTo(Ce+110+D*62,18),N.lineTo(Ce+150+D*62,64),N.lineTo(Ce+110+D*62,110),N.lineTo(Ce+136+D*62,110),N.lineTo(Ce+176+D*62,64),N.lineTo(Ce+136+D*62,18),N.fill();else N.fillRect(Ce,Z*.72,de,Z*.28),N.fillRect(Ce+70,24,150,46),N.fillRect(Ce+240,24,46,46),N.fillRect(Ce+306,24,46,46);N.fillStyle="rgba(0,0,0,.35)",N.fillRect(Ce,0,3,Z)})},{rep:!0}),ae=Gt({map:I,roughness:.55,side:2},{keepMap:!0,map:"float dn=texture2D(uNoise,wPos.xz/7.+wPos.y*.3).g; diffuseColor.rgb*=.62+.4*dn; "});Y(N=>$(N,[[.42,.95],[.4,1.95]],(W,Z)=>[N*W/36*1,Z],ae)),Y(N=>$(N,[[.42,1.95],[.62,1.95]],(W,Z)=>[W/36,.98],ae,{cast:!1,noRefl:!0}));let te=Ai([Sn(.1,1,.14,0,.45,0),Sn(.07,4.6,.07,.55,2.3,0),Sn(.05,.9,.05,.33,5,0,0)].map((N,W)=>(W===2&&(N.translate(-.33,-5,0),N.rotateZ(.75),N.translate(.28,4.9,0)),N))),fe=[];for(let N=0;N<r;N++)for(let W of[1,-1]){let Z=f(N,W*(o+F(N,W)+.05));fe.push({x:Z[0],y:Z[1],z:Z[2],ry:p(N)+(W>0?0:Math.PI)})}u(v(te,Gt({color:7172726,metalness:.8,roughness:.5}),fe,{cast:n.lvl>1}));let he=on(256,256,(N,W,Z)=>{N.clearRect(0,0,W,Z),N.strokeStyle="rgba(150,154,158,1)",N.lineWidth=2.2;for(let G=0;G<=8;G++)N.beginPath(),N.moveTo(G*32,0),N.lineTo(G*32,Z),N.stroke();N.lineWidth=2.2;for(let G=0;G<=8;G++)N.beginPath(),N.moveTo(0,G*32),N.lineTo(W,G*32),N.stroke();N.lineWidth=7,N.strokeStyle="rgba(120,124,130,1)";for(let G of[2,128])N.beginPath(),N.moveTo(0,G),N.lineTo(W,G),N.stroke()},{rep:!0}),U=gn(Gt({map:he,transparent:!0,side:2,metalness:.4,roughness:.6,depthWrite:!1}));Y(N=>{let W=$(N,[[.6,1.9],[.6,4.6],[.02,5.2]],(Z,G)=>[Z/1.6,[0,1.7,2.2][G]],U,{cast:!1,noRefl:!0,skip:Z=>!J(Z,N)});W.renderOrder=5})}function J(k,j){return!0}if(l){let k=await ln("concrete_d.webp"),j=Gt({map:k,roughness:.7,color:12105917},{keepMap:!0,pv:"varying vec2 vR;",v0:"vR=uv;",pf:"varying vec2 vR;",map:"float n=texture2D(uNoise,wPos.xz/11.+wPos.y*.4).g; diffuseColor.rgb*=.28+.45*n; float st=smoothstep(.012,.0,abs(fract(vR.x/4.)-.5)-.488); diffuseColor.rgb*=1.-.6*st; float ch=step(.5,fract(vR.x/1.6)); float bd=step(.36,vR.y)*step(vR.y,.50); diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.42,.03,.025),vec3(.5),ch)*(.4+.7*n),bd*step(.55,fract(vR.x/96.)));",rough:"roughnessFactor=.42;",end:"{float P=36.; float ds=mod(vR.x+P*.5,P)-P*.5; float pool=1./(1.+ds*ds*.05); outgoingLight+=diffuseColor.rgb*vec3(1.,.72,.44)*pool*2.4; float k2=floor(vR.x/54.); float h=h11(k2+3.); vec3 nc=mix(.55+.45*cos(6.283*(h+vec3(0.,.33,.67))),vec3(1.,.12,.45),step(.6,h)); float d2=mod(vR.x,54.)-27.; outgoingLight+=diffuseColor.rgb*nc*3./(1.+d2*d2*.02);}"});Y(fe=>$(fe,[[-.02,0],[.08,.1],[.2,.35],[.24,1.05],[.42,1.05],[.42,0]],(he,U)=>[he,[0,.08,.33,.95,1,1.4][U]],j));let I=on(128,128,(fe,he,U)=>{fe.strokeStyle="rgba(120,125,135,1)",fe.lineWidth=3;for(let N=-4;N<8;N++)fe.beginPath(),fe.moveTo(N*32,0),fe.lineTo(N*32+128,128),fe.stroke(),fe.beginPath(),fe.moveTo(N*32+128,0),fe.lineTo(N*32,128),fe.stroke();fe.lineWidth=6,fe.beginPath(),fe.moveTo(0,2),fe.lineTo(he,2),fe.stroke()},{rep:!0}),ae=gn(Gt({map:I,transparent:!0,side:2,depthWrite:!1}));Y(fe=>{let he=$(fe,[[.33,1.05],[.33,3.1]],(U,N)=>[U/.9,N*2.2],ae,{cast:!1,noRefl:!0});he.renderOrder=5});let te=[];for(let fe=0;fe<r;fe++)for(let he of[1,-1]){let U=f(fe,he*(o+F(fe,he)+.33),2);te.push({x:U[0],y:U[1],z:U[2]})}v(new zn(.035,.035,2.2,5,1,!0),Gt(P),te,{cast:!1})}if(!l){let[k,j]=await Promise.all([ln("trees_a.webp",!0,!1,4),ln("trees_n.webp",!1,!1,2)]);k.anisotropy=n.lvl>1?4:1;let I={...nt,tA:{value:k},tN:{value:j},uFace:{value:Ji(0,0,0)}},ae=Ie=>`attribute vec4 aP; attribute vec4 aQ; varying vec2 vU; varying vec3 vW; varying vec3 vR3; varying float vTn; varying float vH; ${Ie?"uniform vec3 uSunDir;":""}
      void main(){ vec3 b=aP.xyz; ${Ie?"vec3 f=normalize(vec3(uSunDir.x,0.,uSunDir.z));":"vec3 f=cameraPosition-b; f.y=0.; f=normalize(f);"} vec3 r=vec3(f.z,0.,-f.x); float H=aP.w; vec3 w=b+r*position.x*H*.5*aQ.y+vec3(0.,(position.y-.004)*H,0.); vW=w; vR3=r*sign(aQ.y); vTn=aQ.z; vH=position.y;
      float s=aQ.x; vec2 c=vec2(mod(s,4.),1.-floor(s/4.)); vU=(c+vec2(position.x+.5,position.y))*vec2(.25,.5); gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }`,te=new Dt({uniforms:I,vertexShader:ae(!1),side:2,fragmentShader:`uniform sampler2D tA,tN; uniform vec3 uSunCol,uAmb; varying vec2 vU; varying vec3 vW; varying vec3 vR3; varying float vTn; varying float vH; ${Gs}
      void main(){ vec4 t=texture2D(tA,vU); vec2 dd=fwidth(vU)*2048.; float lod=max(0.,log2(max(dd.x,dd.y))); if(t.a*(1.+lod*.28)<.42) discard; vec3 n=texture2D(tN,vU).xyz*2.-1.; vec3 F=normalize(vec3(-vR3.z,0.,vR3.x)); vec3 vd=normalize(cameraPosition-vW); if(dot(F,vd)<0.)F=-F; vec3 nn=normalize(vR3*n.x+vec3(0.,1.,0.)*(n.y+.15)+F*n.z);
        float cs=cloudShadow(vW); vec3 alb=t.rgb*1.55*mix(vec3(1.),vec3(1.35,1.02,.62),vTn); float ndl=dot(nn,uSunDir); float w=max(0.,(ndl+.35)/1.35); float back=pow(max(dot(-vd,uSunDir),0.),5.); 
        vec3 c=alb*(uSunCol*cs*(w*.30+back*.55*vec3(1.2,1.,.35))+uAmb*(.50+.5*nn.y)*(.35+.65*vH)); c*=mix(1.,.6,uWet); gl_FragColor=vec4(applyFog(c,vW,cameraPosition),1.); }`}),fe=new Dt({uniforms:I,vertexShader:ae(!0),side:2,fragmentShader:"uniform sampler2D tA; varying vec2 vU; void main(){ if(texture2D(tA,vU).a<.4) discard; gl_FragColor=vec4(1.); }"}),he=[],U=[],N=(Ie,Ce,Ne,D,it)=>{let pe=it??M(Ie,Ce).h;he.push(Ie,pe-.12,Ce,Ne),U.push(D,a()<.5?1:-1,a()*a(),0)},W=[],Z=n.trees;if(c){let Ie=0;for(;Ie<Z*.55;){let Ne=a()*i.L,D=a()<.5?1:-1,it=Math.floor(Ne/i.ds),pe=2.2+a()*a()*60,Te=f(it,D*(o+F(it,D)+pe));if(i.dist(Te[0],Te[2])<o+6.5||Math.sin(Ne*.017+D*2)<-.45){Ie+=.3;continue}N(Te[0],Te[2],a()<.7?10+a()*9:9+a()*4,a()<.62?a()<.5?2:3:a()<.5?0:4+Math.floor(a()*3)),Ie++}let Ce=0;for(;Ce<Z*.3;){let Ne=a()*6.283,D=.9+a()*.9,it=y+Math.cos(Ne)*((g-m)/2+60)*D,pe=E+Math.sin(Ne)*((b-_)/2+60)*D,Te=M(it,pe);if(Te.e<14){Ce+=.3;continue}N(it,pe,10+a()*10,a()<.6?2:3,Te.h),Ce++}}else{let Ie=0;for(;Ie<Z*.42;){let Ne=a()*i.L,D=a()<.5?1:-1,it=Math.floor(Ne/i.ds),pe=9+a()*a()*60,Te=f(it,D*(o+F(it,D)+pe));if(i.dist(Te[0],Te[2])<o+17){Ie+=.2;continue}if((Ne<240||Ne>i.L-240)&&pe<42){Ie+=.05;continue}let He=Math.sin(Ne*.011+D)>-.25;W.push([Te[0],Te[2],He]),Ie++}for(let Ne of W)Ne[2]?N(Ne[0],Ne[1],(15+a()*9)*(a()<.8?1.25:1),a()<.75?a()<.5?0:1:a()<.5?2:3):N(Ne[0],Ne[1],a()<.25?15+a()*6:19+a()*8,a()<.25?7:4+Math.floor(a()*3));let Ce=0;for(;Ce<Z*.95;){let Ne=a()*6.283,D=1+a()*.62,it=y+Math.cos(Ne)*((g-m)/2+60)*D,pe=E+Math.sin(Ne)*((b-_)/2+60)*D,Te=M(it,pe);if(Te.e<26){Ce+=.3;continue}N(it,pe,19+a()*15,a()<.86?a()<.6?0:1:a()<.5?2:3,Te.h),Ce++}}let G=new Mi,de=new Yt(1,1);de.translate(0,.5,0),G.index=de.index,G.setAttribute("position",de.attributes.position),G.setAttribute("aP",new Pt(new Float32Array(he),4)),G.setAttribute("aQ",new Pt(new Float32Array(U),4)),G.instanceCount=he.length/4;let be=new tt(G,te);be.customDepthMaterial=fe,be.castShadow=n.lvl>0,be.frustumCulled=!1,u(be),be.renderOrder=2,s.add(be),h.trees=he.length/4}let V=on(2048,128,(k,j,I)=>{let ae=Ki(99),te=["#7a2622","#2b3950","#b9b4aa","#26272b","#8f6a34","#41553f","#c4c2bd","#5e2e3a","#3c5a78","#a1481f","#191a1d","#7d7b78"];for(let fe=0;fe<32;fe++){let he=fe*64+32,U=te[Math.floor(ae()*12)],N=["#c79a7c","#a87558","#dcb296","#6b4632"][Math.floor(ae()*4)],W=["#2a1d15","#574028","#171412","#8a6a42","#8b1d1a","#d0ccc4"][Math.floor(ae()*6)],Z=ae()*12,G=k.createLinearGradient(he-22,0,he+22,0);if(G.addColorStop(0,U),G.addColorStop(1,U),k.fillStyle=G,k.beginPath(),k.moveTo(he-9,48+Z),k.quadraticCurveTo(he-23,51+Z,he-23,72+Z),k.lineTo(he-19,128),k.lineTo(he+19,128),k.lineTo(he+23,72+Z),k.quadraticCurveTo(he+23,51+Z,he+9,48+Z),k.fill(),ae()<.35){k.strokeStyle=U,k.lineWidth=9,k.lineCap="round";let de=ae()<.5?-1:1;k.beginPath(),k.moveTo(he+de*18,60+Z),k.lineTo(he+de*26,34+Z),k.lineTo(he+de*20,12+Z),k.stroke(),k.fillStyle=N,k.beginPath(),k.arc(he+de*20,10+Z,5,0,7),k.fill()}k.fillStyle=N,k.fillRect(he-4,40+Z,8,12),k.beginPath(),k.ellipse(he,32+Z,9.5,12,0,0,7),k.fill(),k.fillStyle=W,k.beginPath(),k.ellipse(he,26+Z,10.5,9,0,Math.PI,2*Math.PI),k.fill(),ae()<.4&&k.fillRect(he-10,24+Z,ae()<.5?20:24,3),G=k.createLinearGradient(he-24,0,he+24,0),G.addColorStop(0,"rgba(0,0,0,.45)"),G.addColorStop(.45,"rgba(0,0,0,0)"),G.addColorStop(1,"rgba(0,0,0,.30)"),k.globalCompositeOperation="source-atop",k.fillStyle=G,k.fillRect(he-32,0,64,I),G=k.createLinearGradient(0,40,0,I),G.addColorStop(0,"rgba(0,0,0,0)"),G.addColorStop(1,"rgba(0,0,0,.55)"),k.fillStyle=G,k.fillRect(he-32,0,64,I),k.globalCompositeOperation="source-over"}},{rep:!0}),C=mn(new Wt({map:V,alphaTest:.4,side:2,roughness:.9}),{pv:"varying vec2 vR;",v0:"vR=uv;",pf:"varying vec2 vR;",map:"float cell=floor(vR.x); float hh=h21(vec2(cell,floor(vR.y))); float hop=.04*max(0.,sin(uTime*(5.+hh*4.)+hh*40.))*step(.55,hh); vec2 uu=vec2((floor(hh*32.)+fract(vR.x))/32.,clamp(fract(vR.y)-hop,0.,1.)); vec4 sm=textureGrad(map,uu,dFdx(vR)/vec2(32.,1.),dFdy(vR)/vec2(32.,1.)); if(hh>.93) sm.a=0.; diffuseColor=sm; diffuseColor.rgb*=.62+.5*fract(hh*13.);"}),B=await ln("concrete_d.webp"),q=Gt({map:B,color:10131343,roughness:.9,side:2},{map:"vec3 cc=texture2D(map,vec2(wPos.x+wPos.z,wPos.y)/5.).rgb; diffuseColor.rgb*=cc*(.6+.5*texture2D(uNoise,wPos.xz/13.).g);"}),ee=Gt({color:2764081,roughness:.6,metalness:.5,side:2}),ne=Gt({color:12171963,roughness:.5,side:2}),we=(k,j,I,ae,te)=>{let fe=d(k),he=d(j);R.push({a:k,b:j,side:I});let U=4.2,N=.95,W=.48,Z=1.5,G=[],de=[],be=[],Ie=[],Ce=[];for(let Te=fe;Te<=he;Te+=2){let le=o+F(Te,I)+U,He=[];for(let se=0;se<ae;se++)He.push(f(Te,I*(le+se*N),Z+se*W)),He.push(f(Te,I*(le+(se+1)*N),Z+se*W));G.push(He),be.push([f(Te,I*(le+ae*N),0),f(Te,I*(le+ae*N),Z+ae*W+(te?3.4:.9))]),Ce.push([f(Te,I*le,0),f(Te,I*le,Z+.9)]),te&&Ie.push([f(Te,I*(le+ae*N+.6),Z+ae*W+3.6),f(Te,I*(le+1),Z+ae*W+4.9),f(Te,I*(le+.95),Z+ae*W+4.4)])}let Ne=(Te,le,He,se=!0)=>{let xe=new tt(An(Te,He||((A,w)=>[A,w]),!1),le);return xe.castShadow=se,xe.receiveShadow=!0,u(xe),s.add(xe),xe};Ne(G,q),Ne(be,ee),Ne(Ce,ne),te&&Ne(Ie,ne);for(let Te=0;Te<ae;Te++){let le=[];for(let se=fe;se<=he;se+=2){let xe=o+F(se,I)+U+Te*N+.45;le.push([f(se,I*xe,Z+Te*W-.02),f(se,I*xe,Z+Te*W+1.18)])}let He=Ne(le,C,(se,xe)=>[se*i.ds*2/.62+Te*7.3,Te+xe*.999+5e-4],!1);He.layers.disable(2),n.lvl<1&&He.layers.disable(1)}if(te){let Te=[];for(let le=fe;le<=he;le+=5){let He=o+F(le,I)+U,se=f(le,I*(He+ae*N),0),xe=f(le,I*(He+2.5),0),A=Z+ae*W+3.8;Te.push({x:se[0],y:se[1]+A/2,z:se[2],s:Ji(1,A,1)})}u(v(new hn(.28,1,.28),ne,Te))}let D=[];for(let Te=fe;Te<=he;Te+=8){let le=o+F(Te,I)+U+ae*N,He=f(Te,I*le,Z+ae*W+(te?5.2:3));D.push({x:He[0],y:He[1],z:He[2],ry:p(Te),c:new Oe([9379096,12170926,1848144,11568160][Te/8&3])})}let it=new Yt(1.8,1.1,8,1);it.translate(.9,0,0);let pe=mn(new Wt({side:2,roughness:.9}),{v:"transformed.z+=sin(position.x*3.+uTimeV*6.+instanceMatrix[3].x)*.18*position.x; transformed.y+=sin(position.x*2.+uTimeV*5.)*.05*position.x;",pv:"uniform float uTimeV;",u:{uTimeV:nt.uTime}});u(v(it,pe,D,{cast:!1}))},K=i.L;if(e==="tor"&&(we(K-175,K-20,1,13,!0),we(10,150,1,13,!0),we(330,430,-1,9,!1),we(760,880,1,10,!0),we(1500,1600,-1,9,!1),we(1890,1990,1,9,!1)),l&&(we(K-120,K-15,1,8,!0),we(15,110,1,8,!0),we(1180,1260,-1,7,!1)),e==="tor"){let k=d(K-190),I=d(130)+r;R.push({a:K-190,b:130,side:-1});let ae=[],te=[],fe=[];for(let W=k;W<=I;W+=2){let Z=o+F(W,-1)+13;ae.push([f(W,-Z,8.6),f(W,-Z,0)]),te.push([f(W,-(Z-3.2),8.9),f(W,-(Z-3.2),8.4),f(W,-(Z+14),8.6)].reverse()),fe.push([f(W,-(Z+14),8.9),f(W,-(Z-3.2),8.9)])}let he=Gt({color:13224390,roughness:.45,side:2},{pv:"varying vec2 vR;",v0:"vR=uv;",pf:"varying vec2 vR;",map:"float x=vR.x,y=vR.y; float gx=abs(fract(x/6.)-.5)*6.; vec3 col=vec3(.50,.50,.49)*(.8+.3*texture2D(uNoise,vR/20.).g); float garage=step(gx,2.5)*step(y,3.4); float inn=smoothstep(3.4,.0,y)*.5; col=mix(col,vec3(.055,.06,.065)+vec3(.75,.72,.62)*inn*.20*(.5+h11(floor(x/6.))),garage); float glass=step(4.5,y)*step(y,7.6)*step(fract(x/1.5),.94)*step(.03,abs(y-6.1)); col=mix(col,vec3(.03,.035,.04),glass); float strp=step(3.7,y)*step(y,4.2); col=mix(col,vec3(.36,.045,.03),strp); diffuseColor.rgb=col; float gl2=glass;",rough:"roughnessFactor=mix(.6,.06,gl2); ",emi:"totalEmissiveRadiance+=vec3(1.,.82,.55)*garage*.10+vec3(1.,.8,.5)*glass*step(.55,h21(vec2(floor(x/1.5),1.)))*.16;"}),U=(W,Z,G)=>{let de=new tt(An(W,G||((be,Ie)=>[be,Ie]),!1),Z);de.castShadow=de.receiveShadow=!0,u(de),s.add(de)};U(ae,he,(W,Z)=>[W*i.ds*2,Z?0:8.6]),U(te,ne),U(fe,ne);let N=[];for(let W=k+4;W<=I-4;W+=2){let Z=o+F(W,-1)+2.4;N.push([f(W,-Z,1.25),f(W,-Z,0)])}U(N,C,(W,Z)=>[W*i.ds*2/1.4,Z?0:.999])}{let j=o+Math.max(i.bl[0],i.br[0])+1.2,I=[];for(let W of[-1,1])for(let Z of[-.6,.6])I.push(Sn(.14,6.6,.14,W*j,6.6/2,Z));for(let W of[6.6,6.6-1.2])for(let Z of[-.6,.6])I.push(Sn(j*2,.12,.12,0,W,Z));for(let W=-9;W<=9;W++){let Z=Sn(.06,1.7,.06,0,0,0);Z.rotateZ(W%2?.75:-.75),Z.translate(W*j/9.5,6.6-.6,.6),I.push(Z);let G=Z.clone();G.translate(0,0,-1.2),I.push(G)}let ae=new tt(Ai(I),Gt({...P,color:7370106})),te=new Nt;te.add(ae);let fe=on(1024,64,(W,Z,G)=>{for(let de=0;de<64;de++)for(let be=0;be<4;be++)W.fillStyle=(de+be)%2?"#d6d4cf":"#141416",W.fillRect(de*16,be*16,16,16)}),he=new tt(new hn(j*1.5,.95,.1),Gt({map:fe,roughness:.5},{keepMap:!0}));he.position.set(0,6.6-.6,-.75),te.add(he);let U=new xi(.17,20);U.rotateY(Math.PI),h.startLights=[];let N=new tt(new hn(3.4,.95,.25),Gt({color:1052947,roughness:.5}));N.position.set(0,6.6-1.75,-.7),te.add(N);for(let W=0;W<5;W++){let Z=new kt({color:1442563}),G=new tt(U,Z);G.position.set((2-W)*.62,6.6-1.75,-.84),te.add(G),h.startLights.push(Z),u(G,!1)}te.position.set(i.x[2],i.y[2],i.z[2]),te.rotation.y=p(2),te.traverse(W=>{W.isMesh&&(W.castShadow=!0,u(W))}),s.add(te)}let oe=on(128,128,(k,j)=>{let I=k.createImageData(j,j);for(let ae=0;ae<j;ae++)for(let te=0;te<j;te++){let fe=Math.min(1,Math.hypot(te-63.5,ae-63.5)/63),he=Math.pow(1-fe,3.2)*.2+Math.exp(-fe*fe*90)*.8,U=(ae*j+te)*4;I.data[U]=I.data[U+1]=I.data[U+2]=he*255+Math.random()*.9,I.data[U+3]=255}k.putImageData(I,0,0)},{srgb:!1});h.glowT=oe;let ce=(k,j=!0)=>{let I=new Mi,ae=new Yt(1,1);I.index=ae.index,I.setAttribute("position",ae.attributes.position);let te=[],fe=[];for(let N of k)te.push(N.x,N.y,N.z,N.s),fe.push(N.c[0],N.c[1],N.c[2]);I.setAttribute("aP",new Pt(new Float32Array(te),4)),I.setAttribute("aC",new Pt(new Float32Array(fe),3)),I.instanceCount=k.length;let he=gn(new Dt({uniforms:{...nt,t:{value:oe}},depthWrite:!1,vertexShader:"attribute vec4 aP; attribute vec3 aC; varying vec2 vU; varying vec3 vC; void main(){ vU=position.xy+.5; vec4 p=viewMatrix*vec4(aP.xyz,1.); float d=length(p.xyz); p.xy+=position.xy*aP.w*(1.+d*.004); p.xyz*=1.-min(.6/d,.2); vC=aC*exp(-d*.0035); gl_Position=projectionMatrix*p; }",fragmentShader:"uniform sampler2D t; varying vec2 vU; varying vec3 vC; void main(){ float a=texture2D(t,vU).r; gl_FragColor=vec4(vC*a,1.); }"}),!0),U=new tt(I,he);return U.frustumCulled=!1,U.renderOrder=20,j&&u(U),s.add(U),U};if(h.glows=ce,!l&&!c){let k=[],j=[],I=[];for(let U=40;U<i.L;U+=118){let N=d(U),W=(U/118|0)%2?1:-1,Z=z(U,W,8)?o+F(N,W)+2.6:o+F(N,W)+3.2,G=f(N,W*Z);k.push({x:G[0],y:G[1],z:G[2],ry:p(N)+(W>0?0:Math.PI)}),I.push({x:G[0]-0,y:G[1]+23.2,z:G[2],s:9,c:[3.2,3,2.6]})}let ae=new zn(.13,.3,23,8);ae.translate(0,11.5,0);let te=[Sn(3.4,.1,.12,0,22.2,0),Sn(3.4,.1,.12,0,23.1,0),Sn(3.4,.1,.12,0,24,0)];for(let U=0;U<3;U++)for(let N=0;N<5;N++){let W=new zn(.27,.2,.24,10);W.rotateZ(Math.PI/2*.8),W.translate(-1.4+N*.7,22.3+U*.9,0),W.rotateY(0),te.push(W)}u(v(Ai([ae,...te].map(U=>(U.index,U))),Gt({color:5988195,metalness:.7,roughness:.5}),k));let fe=[];for(let U=0;U<3;U++)for(let N=0;N<5;N++){let W=new xi(.24,12);W.rotateY(-Math.PI/2),W.translate(-1.4+N*.7-.15,22.3+U*.9,0),fe.push(W)}let he=new kt({color:16777215});h.flood=he,u(v(Ai(fe),he,k,{cast:!1})),h.floodGlow=ce(I)}if(!l){let k=[];for(let te=0;te<4;te++)k.push(new Me(.33,te*.22+.012),new Me(.415,te*.22+.06),new Me(.415,te*.22+.17));k.push(new Me(.33,.89),new Me(.16,.87),new Me(.15,.6));let j=new ki(n.lvl>1?k:k.filter((te,fe)=>fe>11||fe%3!==2),n.lvl>1?12:7),I=[],ae=[new Oe(.02,.02,.022),new Oe(.42,.03,.025),new Oe(.5,.49,.47)];for(let te of[1,-1])for(let fe=0;fe<r;fe++)if(-i.wide[fe]*te>(c?.012:.0075))for(let U of[0,.33,.66]){let N=(fe+1)%r,W=f(fe,te*(o+F(fe,te)-.42)),Z=f(N,te*(o+F(N,te)-.42));I.push({x:Ht(W[0],Z[0],U),y:Ht(W[1],Z[1],U)+(c?.7:0),z:Ht(W[2],Z[2],U),ry:a()*6,s:1.28,c:ae[(Math.floor(fe/3)+0)%3]})}I.length&&u(v(j,Gt({roughness:.85,side:2}),I,{cast:n.lvl>1}))}if(l){let k=[],j=new Oe,I=[],ae=(pe,Te,le,He,se,xe)=>{let A=Math.max(le,He)*.62;for(let w=0;w<8;w++)if(i.dist(pe+Math.cos(w*.785)*A*1.05,Te+Math.sin(w*.785)*A*1.05)<o+4.2)return;for(let w of I)if(Math.hypot(w[0]-pe,w[1]-Te)<(w[2]+A)*.8)return;I.push([pe,Te,A]),k.push({x:pe,y:se/2-.1,z:Te,ry:xe,s:Ji(le,se,He),c:new Oe(a(),a(),a())})};for(let pe of[1,-1])for(let Te=0;Te<i.L;){let le=16+a()*16,He=d(Te+le/2);if(!z(Te,pe,4)&&!z(Te+le,pe,4)){let se=15+a()*10,xe=14+a()*a()*62,A=f(He,pe*(o+F(He,pe)+5+se/2));ae(A[0],A[2],le,se,xe,p(He)+Math.PI/2*0)}Te+=le*.55}for(let pe=0;pe<900;pe++){let Te=y+(a()-.5)*1500,le=E+(a()-.5)*1700;i.dist(Te,le)<34||ae(Te,le,24+a()*26,24+a()*26,30+a()*a()*130,Math.round(a()*4)*.785)}let te=Gt({color:16777215,roughness:.35,metalness:.1},{pv:"varying vec3 vO; varying vec3 vNO; varying vec3 vSc; varying vec3 vSd;",v:"vO=position; vNO=normal; vSc=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz)); vSd=instanceColor;",pf:"varying vec3 vO; varying vec3 vNO; varying vec3 vSc; varying vec3 vSd;",map:"diffuseColor.rgb=vec3(.045,.047,.055)*(.6+vSd.x); vec3 bEm=vec3(0.);",emi:`{ vec3 an=abs(vNO); vec2 uv=an.x>.5?vec2(vO.z*vSc.z,(vO.y+.5)*vSc.y):vec2(vO.x*vSc.x,(vO.y+.5)*vSc.y); if(an.y<.5){ float wv=mix(1.5,2.6,step(.5,vSd.y)); vec2 cs=vec2(wv,3.3); vec2 id=floor(uv/cs); vec2 f=fract(uv/cs); vec2 pw=fwidth(uv/cs); float fade=clamp(1.3-max(pw.x,pw.y)*1.4,0.,1.); float win=smoothstep(.08,.10+pw.x,f.x)*smoothstep(.92,.90-pw.x,f.x)*smoothstep(.22,.25+pw.y,f.y)*smoothstep(.86,.83-pw.y,f.y); 
        float h=h21(id+vSd.xz*91.); float fl=h21(vec2(id.y,vSd.x*37.)); float lit=step(.68,h*.75+fl*.38); vec3 wc=mix(vec3(1.,.66,.34),vec3(.62,.80,1.),step(.62,fract(h*7.3))); float depth=(.45+.75*smoothstep(.2,.8,f.y))*(.75+.5*texture2D(uNoise,uv/19.+h).r)*(1.-.55*step(.5,fract(h*53.))*step(f.y,.35+.3*fract(h*17.))); vec3 e=wc*lit*(.25+1.1*fract(h*31.))*depth*win; float avg=.18; e=mix(wc*avg*.5,e,fade); 
        float base=step(uv.y,4.6); vec3 sc=.5+.5*cos(6.283*(vSd.z+floor(uv.x/7.)*.31+vec3(0.,.33,.67))); vec3 shop=mix(vec3(1.,.80,.55),sc,.45)*(.35+.65*smoothstep(4.4,1.5,uv.y))*step(.06,fract(uv.x/3.5))*(.4+.8*texture2D(uNoise,uv/3.).g); e=mix(e,shop*1.7*step(.3,h11(floor(uv.x/7.)+vSd.x*50.)),base); 
        float strip=smoothstep(.20,.05,abs(uv.y-5.0)); vec3 nc=.55+.45*cos(6.283*(vSd.y*1.7+vec3(0.,.35,.65))); e+=nc*strip*5.*step(.35,vSd.z); float ex=min(uv.x+.5*(an.x>.5?vSc.z:vSc.x),.5*(an.x>.5?vSc.z:vSc.x)-uv.x); e+=nc*smoothstep(.22,.05,ex)*4.*step(.72,vSd.x); float tp=vSc.y-uv.y; e+=nc.gbr*smoothstep(.35,.1,tp)*4.*step(.6,vSd.y);
        diffuseColor.rgb*=.6+.6*step(.12,f.x)*texture2D(uNoise,uv/9.).g; bEm=e; roughnessFactor=mix(.6,.12,win); } totalEmissiveRadiance+=bEm; }`}),fe=te.onBeforeCompile;te.onBeforeCompile=pe=>{fe(pe),pe.fragmentShader=pe.fragmentShader.replace("#include <color_fragment>","")},u(v(new hn(1,1,1),te,k,{cast:!1,recv:!1})),h.buildings=k.length;let he=[],U=[];for(let pe=0;pe*36<i.L-18;pe++){let Te=pe*36,le=d(Te),He=pe%2?-1:1,se=i.at(Te,0),xe=He*(o+F(le,He)+.9),A=se.x+se.tz*xe,w=se.z-se.tx*xe;he.push({x:A,y:0,z:w,ry:Math.atan2(se.tx,se.tz)+(He>0?0:Math.PI)});let Q=se.x+se.tz*(He*(o-1.2)),Se=se.z-se.tx*(He*(o-1.2));U.push({x:Q,y:8.35,z:Se,s:5.5,c:[2.6,1.75,.95]})}let N=Ai([(()=>{let pe=new zn(.07,.13,8.4,8);return pe.translate(0,4.2,0),pe})(),Sn(3.4,.09,.09,-1.7,8.45,0),Sn(.95,.12,.3,-3.4,8.45,0)]);u(v(N,Gt({color:3356219,metalness:.6,roughness:.5}),he,{cast:!1}));let W=Sn(.8,.03,.24,-3.4,8.375,0),Z=new kt({color:new Oe(9,6.4,3.6)});u(v(W,Z,he,{cast:!1})),ce(U);let G=on(1024,512,(pe,Te,le)=>{pe.lineCap="round",pe.lineJoin="round",[se=>{for(let xe=0;xe<4;xe++)se.beginPath(),se.moveTo(50,60+xe*40),se.lineTo(128,95+xe*40),se.lineTo(206,60+xe*40),se.stroke()},se=>{for(let xe of[88,60,32])se.beginPath(),se.arc(128,128,xe,0,7),se.stroke()},se=>{se.beginPath(),se.moveTo(148,24),se.lineTo(70,140),se.lineTo(124,140),se.lineTo(104,232),se.lineTo(190,108),se.lineTo(134,108),se.closePath(),se.stroke()},se=>{for(let xe=0;xe<7;xe++){let A=30+Math.abs(Math.sin(xe*1.9))*85;se.beginPath(),se.moveTo(38+xe*30,128-A),se.lineTo(38+xe*30,128+A),se.stroke()}},se=>{se.beginPath(),se.moveTo(60,60),se.lineTo(196,60),se.lineTo(128,140),se.closePath(),se.stroke(),se.beginPath(),se.moveTo(128,140),se.lineTo(128,214),se.moveTo(88,218),se.lineTo(168,218),se.stroke(),se.beginPath(),se.arc(178,50,16,0,7),se.stroke()},se=>{for(let xe=0;xe<3;xe++){se.beginPath();for(let A=24;A<=232;A+=4){let w=80+xe*48+Math.sin(A*.06+xe)*20;A===24?se.moveTo(A,w):se.lineTo(A,w)}se.stroke()}},se=>{se.beginPath();for(let xe=0;xe<=10;xe++){let A=xe%2?42:96,w=-Math.PI/2+xe*Math.PI/5;xe?se.lineTo(128+Math.cos(w)*A,132+Math.sin(w)*A):se.moveTo(128+Math.cos(w)*A,132+Math.sin(w)*A)}se.closePath(),se.stroke()},se=>{for(let xe=0;xe<3;xe++)se.strokeRect(36+xe*22,36+xe*22,184-xe*44,184-xe*44)}].forEach((se,xe)=>{pe.save(),pe.translate(xe%4*256,(xe>>2)*256),pe.strokeStyle="rgba(255,255,255,.16)",pe.lineWidth=26,se(pe),pe.strokeStyle="rgba(255,255,255,.40)",pe.lineWidth=15,se(pe),pe.strokeStyle="#fff",pe.lineWidth=7,se(pe),pe.restore()})},{srgb:!1,aniso:4}),de=[],be=[];for(let pe=0;pe<n.signs;pe++){let Te=(pe+.5)*i.L/n.signs,le=pe%2?1:-1,He=d(Te);if(z(Te,le,2))continue;let se=o+F(He,le)+3.4,xe=f(He,le*se,5.5+a()*7);if(i.dist(xe[0],xe[2])<o+3)continue;let A=pe*.381%1,w=new Oe().setHSL([.93,.52,.08,.6,.8,0][pe%6],.92,.55),Q=2.6+a()*2.6;de.push({x:xe[0],y:xe[1],z:xe[2],ry:p(He)+Math.PI+le*.35,s:Ji(Q,Q,1),c:w,slot:pe%8}),be.push({x:xe[0],y:xe[1],z:xe[2],s:Q*4.2,c:[w.r*.55,w.g*.55,w.b*.55]})}let Ie=gn(new Dt({uniforms:{...nt,t:{value:G}},side:2,depthWrite:!1,vertexShader:"attribute float aS; varying vec2 vU; varying vec3 vC; varying float vS; void main(){ vS=aS; vU=(vec2(mod(aS,4.),1.-floor(aS/4.))+uv)*vec2(.25,.5); vC=instanceColor; gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.); }",fragmentShader:"uniform sampler2D t; uniform float uTime; varying vec2 vU; varying vec3 vC; varying float vS; void main(){ vec4 a=texture2D(t,vU); float fl=.88+.12*sin(uTime*31.+vS*9.)*step(6.5,vS); gl_FragColor=vec4((vC*7.+smoothstep(.8,1.,a.r*a.a)*5.)*a.r*a.a*fl,1.); }"}),!0),Ce=new Yt(1,1),Ne=v(Ce,Ie,de,{cast:!1,recv:!1});Ne.geometry.setAttribute("aS",new Pt(new Float32Array(de.map(pe=>pe.slot)),1)),u(Ne),ce(be);{let pe=[],le=[-150,215],He=[];for(let Q of le){pe.push(Sn(1500,1.3,11,y,11.5,Q)),pe.push(Sn(1500,1,.25,y,11.5+1.1,Q-5.4)),pe.push(Sn(1500,1,.25,y,11.5+1.1,Q+5.4));for(let Se=-600;Se<900;Se+=44)i.dist(Se,Q)>o+5&&i.dist(Se,Q+4)>o+4&&i.dist(Se,Q-4)>o+4&&pe.push(Sn(2.2,11.5,2.2,Se,11.5/2,Q))}let se=new tt(Ai(pe),Gt({color:3882050,roughness:.8}));u(se),se.frustumCulled=!1,s.add(se);let xe=[];for(let Q of le)for(let Se=0;Se<4;Se++){let ye=new Yt(1500,.32);ye.translate(y,11.5+1.35+Se%2*.35,Q+(Se<2?-2.6-Se:2.6+Se-2)),ye.deleteAttribute("normal");let Le=new Float32Array(12);for(let De=0;De<4;De++)Le.set(Se<2?[1,.1,.05]:[1,.85,.62],De*3);ye.setAttribute("color",new yt(Le,3)),xe.push(ye)}let A=gn(new Dt({uniforms:{...nt},vertexColors:!0,side:2,depthWrite:!1,vertexShader:"varying vec3 vC; varying vec3 vW; void main(){vC=color; vW=position; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:"uniform float uTime; uniform sampler2D uNoise; varying vec3 vC; varying vec3 vW; void main(){ float d=vC.g>.5?1.:-1.; float n=texture2D(uNoise,vec2((vW.x*d+uTime*34.)/420.,vW.z*.13+vW.y*.31)).b; float a=smoothstep(.47,.72,n); gl_FragColor=vec4(vC*(.25+a*5.),1.); }"}),!0),w=new tt(Ai(xe),A);w.frustumCulled=!1,u(w),s.add(w)}let D=[],it=on(128,128,pe=>{pe.fillStyle="#000",pe.fillRect(0,0,128,128),pe.fillStyle="#fff",pe.beginPath(),pe.moveTo(28,16),pe.lineTo(76,64),pe.lineTo(28,112),pe.lineTo(56,112),pe.lineTo(104,64),pe.lineTo(56,16),pe.fill()});for(let pe=0;pe<r;pe+=2){let Te=i.wide[pe];if(Math.abs(Te)>.013){let le=Te>0?-1:1,He=f(pe,le*(o+F(pe,le)+.05),1.75);D.push({x:He[0],y:He[1],z:He[2],ry:p(pe)-le*Math.PI/2,s:Ji(le>0?1:-1,1,1)})}}if(D.length){let pe=new kt({map:it,color:new Oe(5,2.1,.25),side:2});u(v(new Yt(1.25,1.1),pe,D,{cast:!1}))}}if(c){let[k]=[L],j=new Co(1,3);{let he=j.attributes.position;for(let U=0;U<he.count;U++){let N=he.getX(U),W=he.getY(U),Z=he.getZ(U),G=1+.22*Math.sin(N*3.1+W*2.2)+.16*Math.sin(Z*4.3-N*2)+.09*Math.sin(W*7+Z*6),de=be=>Math.sign(be)*Math.min(Math.abs(be),.7);he.setXYZ(U,de(N)*G*1.25,de(W)*G*.85,de(Z)*G*1.1)}j.computeVertexNormals()}let I=Gt({map:k,roughness:1,color:16777215},{map:"vec3 w3=normalize((vec4(normalize(vNormal),0.)*viewMatrix).xyz); vec3 ww=abs(w3); ww/=ww.x+ww.y+ww.z; vec3 c=texture2D(map,wPos.yz/1.7).rgb*ww.x+texture2D(map,wPos.xz/1.7).rgb*ww.y+texture2D(map,wPos.xy/1.7).rgb*ww.z; diffuseColor.rgb=c*vec3(.72,.60,.48)*(.55+.6*texture2D(uNoise,wPos.xz/5.+wPos.y*.2).g); diffuseColor.rgb*=.6+.4*w3.y;"}),ae=[];for(let he=0;he<n.rocks;he++){let U=a()*i.L,N=a()<.5?1:-1,W=d(U),Z=.3+a()*a()*30,G=f(W,N*(o+F(W,N)+Z));if(i.dist(G[0],G[2])<o+2.2)continue;let de=(a()<.8?.22+a()*.5:.8+a()*2.4)*(Z<1.5?.8:1);ae.push({x:G[0],y:(Z<4?f(W,0)[1]+.75:M(G[0],G[2]).h)+de*.12,z:G[2],ry:a()*6,rx:a()*.5,s:Ji(de*(1+a()*.6),de*(.6+a()*.5),de)})}u(v(j,I,ae));let te=[[60,150,1],[430,510,-1],[900,980,1],[1400,1480,-1],[1950,2040,1],[K-90,K-10,-1]],fe=[];for(let[he,U,N]of te){R.push({a:he,b:U,side:N});for(let G=0;G<3;G++){let de=[];for(let Ie=d(he);Ie<=d(U);Ie+=2){let Ce=N*(o+F(Ie,N)+2.6+G*1.1),Ne=f(Ie,Ce),D=M(Ne[0],Ne[2]).h;de.push([[Ne[0],D+.1+G*.25,Ne[2]],[Ne[0],D+1.75+G*.25,Ne[2]]])}let be=new tt(An(de,(Ie,Ce)=>[Ie*i.ds*2/.9+G*9.1,G+Ce*.999+5e-4],!1),C);be.receiveShadow=!0,be.castShadow=!0,u(be),s.add(be)}let W=[];for(let G=d(he);G<=d(U);G+=1){let de=f(G,N*(o+F(G,N)+1.4)),be=de[1]+1.75;W.push([[de[0],be,de[2]],[de[0],be+.09,de[2]]]),G%2&&fe.push({x:de[0],y:de[1]+1.25,z:de[2]})}let Z=new tt(An(W,(G,de)=>[G*i.ds,de],!1),Gt({side:2},{pv:"varying vec2 vR;",v0:"vR=uv;",pf:"varying vec2 vR;",map:"diffuseColor.rgb=mix(vec3(.5,.03,.02),vec3(.6),step(.5,fract(vR.x*1.6+vR.y*.3)));"}));u(Z),s.add(Z)}v(new zn(.03,.03,1.3,5),Gt({color:4865068,roughness:1}),fe)}return h}function kp(i){let e=new Map,t=new Map,n=i.clone();return Hp(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Hp(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Hp(i.children[n],e.children[n],t)}var Gr=class extends yi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Su(t)}),this.register(function(t){return new wu(t)}),this.register(function(t){return new Tu(t)}),this.register(function(t){return new Du(t)}),this.register(function(t){return new Uu(t)}),this.register(function(t){return new Fu(t)}),this.register(function(t){return new Au(t)}),this.register(function(t){return new Ru(t)}),this.register(function(t){return new Cu(t)}),this.register(function(t){return new Pu(t)}),this.register(function(t){return new bu(t)}),this.register(function(t){return new Iu(t)}),this.register(function(t){return new Eu(t)}),this.register(function(t){return new Nu(t)}),this.register(function(t){return new Lu(t)}),this.register(function(t){return new yu(t)}),this.register(function(t){return new xc(t,mt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new xc(t,mt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Ou(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=Xi.extractUrlBase(e);o=Xi.resolveURL(c,this.path)}else o=Xi.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new wr(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Xp){try{o[mt.KHR_BINARY_GLTF]=new Bu(e)}catch(u){s&&s(u);return}r=JSON.parse(o[mt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new qu(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case mt.KHR_MATERIALS_UNLIT:o[u]=new Mu;break;case mt.KHR_DRACO_MESH_COMPRESSION:o[u]=new zu(r,this.dracoLoader);break;case mt.KHR_TEXTURE_TRANSFORM:o[u]=new ku;break;case mt.KHR_MESH_QUANTIZATION:o[u]=new Hu;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function Wy(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Zt(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var mt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},yu=class{constructor(e){this.parser=e,this.name=mt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new Oe(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],En);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Fs(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Uo(h),c.distance=u;break;case"spot":c=new Us(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Ri(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},Mu=class{constructor(){this.name=mt.KHR_MATERIALS_UNLIT}getMaterialType(){return kt}extendParams(e,t,n){let s=[];e.color=new Oe(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],En),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Vt))}return Promise.all(s)}},bu=class{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Su=class{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?un:null}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Me(r,r)}return Promise.all(s)}},wu=class{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?un:null}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},Tu=class{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?un:null}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Eu=class{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?un:null}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},Au=class{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_SHEEN}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?un:null}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new Oe(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],En)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Vt)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},Ru=class{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?un:null}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},Cu=class{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_VOLUME}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?un:null}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Oe().setRGB(r[0],r[1],r[2],En),Promise.all(s)}},Pu=class{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_IOR}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?un:null}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Iu=class{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?un:null}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Oe().setRGB(r[0],r[1],r[2],En),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Vt)),Promise.all(s)}},Lu=class{constructor(e){this.parser=e,this.name=mt.EXT_MATERIALS_BUMP}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?un:null}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},Nu=class{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?un:null}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},Du=class{constructor(e){this.parser=e,this.name=mt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Uu=class{constructor(e){this.parser=e,this.name=mt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},Fu=class{constructor(e){this.parser=e,this.name=mt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},xc=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,f=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,s.mode,s.filter),d})})}else return null}},Ou=class{constructor(e){this.name=mt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==Qn.TRIANGLES&&c.mode!==Qn.TRIANGLE_STRIP&&c.mode!==Qn.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,d=[];for(let p of u){let v=new Ye,m=new O,g=new $t,_=new O(1,1,1),b=new Ln(p.geometry,p.material,f);for(let E=0;E<f;E++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,E),l.ROTATION&&g.fromBufferAttribute(l.ROTATION,E),l.SCALE&&_.fromBufferAttribute(l.SCALE,E),b.setMatrixAt(E,v.compose(m,g,_));let y=null;for(let E in l)if(E==="_COLOR_0"){let M=l[E];b.instanceColor=new Pt(M.array,M.itemSize,M.normalized)}else if(E!=="TRANSLATION"&&E!=="ROTATION"&&E!=="SCALE"){if(y===null){let x=b.geometry;y=new wt,y.name=x.name;for(let S in x.attributes)y.setAttribute(S,x.attributes[S]);for(let S in x.morphAttributes)y.morphAttributes[S]=x.morphAttributes[S];x.index!==null&&y.setIndex(x.index),y.morphTargetsRelative=x.morphTargetsRelative;for(let S of x.groups)y.addGroup(S.start,S.count,S.materialIndex);x.boundingBox!==null&&(y.boundingBox=x.boundingBox.clone()),x.boundingSphere!==null&&(y.boundingSphere=x.boundingSphere.clone()),y.drawRange.start=x.drawRange.start,y.drawRange.count=x.drawRange.count,y.userData=Object.assign({},x.userData),b.geometry=y}let M=l[E];y.setAttribute(E,new Pt(M.array,M.itemSize,M.normalized))}Xt.prototype.copy.call(b,p),this.parser.assignFinalMaterial(b),d.push(b)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},Xp="glTF",ea=12,Gp={JSON:1313821514,BIN:5130562},Bu=class{constructor(e){this.name=mt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,ea),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Xp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-ea,r=new DataView(e,ea),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===Gp.JSON){let c=new Uint8Array(e,ea+o,a);this.content=n.decode(c)}else if(l===Gp.BIN){let c=ea+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},zu=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=mt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let h in o){let u=Vu[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=Vu[h]||h.toLowerCase();if(o[h]!==void 0){let f=n.accessors[e.attributes[h]],d=Hr[f.componentType];c[u]=d.name,l[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){s.decodeDracoFile(h,function(d){for(let p in d.attributes){let v=d.attributes[p],m=l[p];m!==void 0&&(v.normalized=m)}u(d)},a,c,En,f)})})}},ku=class{constructor(){this.name=mt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Hu=class{constructor(){this.name=mt.KHR_MESH_QUANTIZATION}},vc=class extends _i{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=s-t,u=(n-t)/h,f=u*u,d=f*u,p=e*c,v=p-c,m=-2*d+3*f,g=d-f,_=1-m,b=g-f+u;for(let y=0;y!==a;y++){let E=o[v+y+a],M=o[v+y+l]*h,x=o[p+y+a],S=o[p+y]*h;r[y]=_*E+b*M+m*x+g*S}return r}},qy=new $t,Gu=class extends vc{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return qy.fromArray(r).normalize().toArray(r),r}},Qn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Hr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Vp={9728:Ot,9729:Ct,9984:Nr,9985:_l,9986:Go,9987:$n},Wp={33071:Cn,33648:lr,10497:Yn},xu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Vu={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ps={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Xy={CUBICSPLINE:void 0,LINEAR:Es,STEP:Ts},vu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Yy(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Wt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:bi})),i.DefaultMaterial}function Ws(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Ri(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Zy(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;o.push(f)}if(s){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;a.push(f)}if(r){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],f=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function Ky(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Jy(i){let e,t=i.extensions&&i.extensions[mt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+_u(t.attributes):e=i.indices+":"+_u(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+_u(i.targets[n]);return e}function _u(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Wu(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function $y(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var jy=new Ye,qu=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Wy,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?(this.textureLoader=new Ds(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Fo(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new wr(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return Ws(r,a,s),Ri(a,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,h]of o.children.entries())r(h,a.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[mt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(Xi.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=xu[s.type],a=Hr[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new yt(c,o,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=xu[s.type],c=Hr[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0,v,m;if(d&&d!==u){let g=Math.floor(f/d),_="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+g+":"+s.count,b=t.cache.get(_);b||(v=new c(a,g*d,s.count*d/h),b=new xr(v,d/h),t.cache.add(_,b)),m=new vr(b,l,f%d/h,p)}else a===null?v=new c(s.count*l):v=new c(a,f,s.count*l),m=new yt(v,l,p);if(s.sparse!==void 0){let g=xu.SCALAR,_=Hr[s.sparse.indices.componentType],b=s.sparse.indices.byteOffset||0,y=s.sparse.values.byteOffset||0,E=new _(o[1],b,s.sparse.count*g),M=new c(o[2],y,s.sparse.count*l);a!==null&&(m=new yt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let x=0,S=E.length;x<S;x++){let L=E[x];if(m.setX(L,M[x*l]),l>=2&&m.setY(L,M[x*l+1]),l>=3&&m.setZ(L,M[x*l+2]),l>=4&&m.setW(L,M[x*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=p}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return h.magFilter=Vp[f.magFilter]||Ct,h.minFilter=Vp[f.minFilter]||$n,h.wrapS=Wp[f.wrapS]||Yn,h.wrapT=Wp[f.wrapT]||Yn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Ot&&h.minFilter!==Ct,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());let o=s.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1,h;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)h=n.getDependency("bufferView",o.bufferView).then(function(f){return new Promise(function(d,p){t.parse(f,d,p)})});else{if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(f){c=!0;let d=new Blob([f],{type:o.mimeType});return l=a.createObjectURL(d),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(l).then(function(f){return new Promise(function(d,p){let v=d;t.isImageBitmapLoader===!0&&(v=function(m){let g=new tn(m);g.needsUpdate=!0,d(g)}),t.load(Xi.resolveURL(f,r.path),v,void 0,p)})})}let u=h.then(function(f){return c===!0&&a.revokeObjectURL(l),Ri(f,o),f.userData.mimeType=o.mimeType||$y(o.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),f});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[mt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[mt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[mt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Mr,In.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new yr,In.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Wt}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[mt.KHR_MATERIALS_UNLIT]){let u=s[mt.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new Oe(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],En),a.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",u.baseColorTexture,Vt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Kn);let h=r.alphaMode||vu.OPAQUE;if(h===vu.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===vu.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==kt&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Me(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==kt&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==kt){let u=r.emissiveFactor;a.emissive=new Oe().setRGB(u[0],u[1],u[2],En)}return r.emissiveTexture!==void 0&&o!==kt&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Vt)),Promise.all(c).then(function(){let u=new o(a);return r.name&&(u.name=r.name),Ri(u,r),t.associations.set(u,{materials:e}),r.extensions&&Ws(s,u,r),u})}createUniqueName(e){let t=Lt.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[mt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return qp(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],h=Jy(c),u=s[h];if(u)o.push(u.promise);else{let f;c.extensions&&c.extensions[mt.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=qp(new wt,c,t),c.mode===Qn.TRIANGLE_STRIP?f=f.then(d=>gu(d,Ko)):c.mode===Qn.TRIANGLE_FAN&&(f=f.then(d=>gu(d,Ur))),s[h]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let h=o[l].material===void 0?Yy(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(async function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let d=0,p=h.length;d<p;d++){let v=h[d],m=o[d],g,_=c[d];if(m.mode===Qn.TRIANGLES||m.mode===Qn.TRIANGLE_STRIP||m.mode===Qn.TRIANGLE_FAN||m.mode===void 0){let b=r.isSkinnedMesh===!0,y=v.hasAttribute("skinIndex")&&v.hasAttribute("skinWeight");b&&y===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),g=b&&y?new fo(v,_):new tt(v,_),g.isSkinnedMesh===!0&&g.normalizeSkinWeights()}else if(m.mode===Qn.LINES)g=new mo(v,_);else if(m.mode===Qn.LINE_STRIP)g=new Rs(v,_);else if(m.mode===Qn.LINE_LOOP)g=new go(v,_);else if(m.mode===Qn.POINTS)g=new xo(v,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(g.geometry.morphAttributes).length>0&&Ky(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),Ri(g,r),m.extensions&&Ws(s,g,m),t.assignFinalMaterial(g),u.push(g)}for(let d=0,p=u.length;d<p;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&Ws(s,u[0],r),u[0];let f=new Nt;r.extensions&&Ws(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,p=u.length;d<p;d++)f.add(u[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Jt(rc.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new qi(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ri(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],l=[];for(let c=0,h=o.length;c<h;c++){let u=o[c];if(u){a.push(u);let f=new Ye;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new po(a,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],h=[];for(let u=0,f=s.channels.length;u<f;u++){let d=s.channels[u],p=s.samplers[d.sampler],v=d.target,m=v.node,g=s.parameters!==void 0?s.parameters[p.input]:p.input,_=s.parameters!==void 0?s.parameters[p.output]:p.output;v.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",g)),l.push(this.getDependency("accessor",_)),c.push(p),h.push(v))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],p=u[2],v=u[3],m=u[4],g=[];for(let b=0,y=f.length;b<y;b++){let E=f[b],M=d[b],x=p[b],S=v[b],L=m[b];if(E===void 0)continue;E.updateMatrix&&E.updateMatrix();let R=n._createAnimationTracks(E,M,x,S,L);if(R)for(let z=0;z<R.length;z++)g.push(R[z])}let _=new No(r,void 0,g);return Ri(_,s),_})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,jy)});for(let d=0,p=u.length;d<p;d++)h.add(u[d]);if(h.userData.pivot!==void 0&&u.length>0){let d=h.userData.pivot,p=u[0];h.pivot=new O().fromArray(d),h.position.x-=d[0],h.position.y-=d[1],h.position.z-=d[2],p.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new _r:c.length>1?h=new Nt:c.length===1?h=c[0]:h=new Xt,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=o),Ri(h,r),r.extensions&&Ws(n,h,r),r.matrix!==void 0){let u=new Ye;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new Nt;n.name&&(r.name=s.createUniqueName(n.name)),Ri(r,n),n.extensions&&Ws(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++){let f=l[h];f.parent!==null?r.add(kp(f)):r.add(f)}let c=h=>{let u=new Map;for(let[f,d]of s.associations)(f instanceof In||f instanceof tn)&&u.set(f,d);return h.traverse(f=>{let d=s.associations.get(f);d!=null&&u.set(f,d)}),u};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,l=[];function c(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}ps[r.path]===ps.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(a);let h;switch(ps[r.path]){case ps.weights:h=Gi;break;case ps.rotation:h=Vi;break;case ps.translation:case ps.scale:h=hs;break;default:n.itemSize===1?h=Gi:h=hs;break}let u=s.interpolation!==void 0?Xy[s.interpolation]:Es,f=this._getArrayFromAccessor(n);for(let d=0,p=l.length;d<p;d++){let v=new h(l[d]+"."+ps[r.path],t.array,f,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(v),o.push(v)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Wu(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Vi?Gu:vc;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Qy(i,e,t){let n=e.attributes,s=new Bn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new O(l[0],l[1],l[2]),new O(c[0],c[1],c[2])),a.normalized){let h=Wu(Hr[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new O,l=new O;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],d=f.min,p=f.max;if(d!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),f.normalized){let v=Wu(Hr[f.componentType]);l.multiplyScalar(v)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new Pn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function qp(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(let o in n){let a=Vu[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return pt.workingColorSpace!==En&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${pt.workingColorSpace}" not supported.`),Ri(i,e),Qy(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?Zy(i,e.targets,t):i})}var ta=[{n:"Czerwie\u0144 wy\u015Bcigowa",c:8913666},{n:"Biel per\u0142owa",c:12171960},{n:"B\u0142\u0119kit nocy",c:403038},{n:"Ziele\u0144 le\u015Bna",c:277020},{n:"\u017B\xF3\u0142\u0107 toru",c:12614146},{n:"Grafit",c:1513756},{n:"Pomara\u0144cz",c:12137474},{n:"Srebro",c:7633278}],e1=[[741219,3],[11842995,1],[1118997,2],[11561474,4],[336463,5],[6162952,1],[671520,4],[9146516,3],[11022850,2],[2756421,5],[12171440,4]],t1=[[.955,.384,1.486],[-.955,.384,1.486],[.962,.384,-1.314],[-.962,.384,-1.314]],_c=null;async function n1(){if(_c)return _c;let[i,e]=await Promise.all([new Gr().loadAsync("assets/car.glb"),ln("car_ao.webp",!1,!1)]);e.flipY=!1,e.needsUpdate=!0;let t=[{},{},{}];return i.scene.traverse(n=>{if(n.isMesh){let s=n.name.match(/^L(\d)_(.+)$/);s&&(n.updateMatrixWorld(!0),t[s[1]][s[2]]=n.geometry)}}),_c={L:t,ao:e},_c}function i1(){return on(1024,1024,i=>{i.fillStyle="#000",i.fillRect(0,0,1024,1024),i.textAlign="center",i.textBaseline="middle",i.fillStyle="#fff",[27,8,14,33,46,5,62,19,88,21,75,9,3,54,77,12].forEach((t,n)=>{let s=n%4*256+128,r=(n>>2)*256+136;i.font='italic 900 168px "Arial Black",Arial,sans-serif',i.save(),i.translate(s,r),i.scale(t>9?.8:1,1.05),i.fillText(t,-6,0),i.restore()})},{srgb:!1})}var yc=`
varying vec3 vO; varying vec3 vON; varying vec4 vCar; varying vec2 vAo; varying float vSpd; uniform sampler2D tNum; uniform sampler2D tAo; uniform float uCock; float vGr=0.;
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
float drops(vec3 p,vec3 n,out vec3 dn){ dn=vec3(0.); vec3 a=abs(n); vec2 q=a.y>.6?p.xz:(a.x>.5?p.zy:p.xy); q*=46.; vec2 i=floor(q),f=fract(q)-.5; float h=h21(i); vec2 o=(vec2(h,fract(h*37.))-.5)*.55; float r=.12+.24*fract(h*91.); vec2 e=f-o; float d=length(e); float m=smoothstep(r,r*.75,d)*step(.42,h); dn=vec3(e.x,0.,e.y)*m*2.6; return m; }`,s1="attribute vec4 aCar; varying vec3 vO; varying vec3 vON; varying vec4 vCar; varying vec2 vAo;",r1="vO=position; vON=normal; vCar=aCar; vAo=uv;",o1=`{ vec3 Vw=normalize(wPos-cameraPosition); vec3 nw=normalize((vec4(normal,0.)*viewMatrix).xyz); vec3 rw=reflect(Vw,nw); float s=vCar.w; float low=smoothstep(-.10,.02,rw.y)*(1.-smoothstep(.10,.34,rw.y)); float az=atan(rw.x,rw.z)*3.; float fr=.04+.96*pow(1.-max(dot(-Vw,nw),0.),5.);
  float b=texture2D(uNoise,vec2(az*.11+s*.013,.3)).b; outgoingLight*=mix(1.,.62+.76*b,low*.8);
  if(uNight>.5){ float t=7.2/max(rw.y,.03); float zz=wPos.z*0.+dot(rw.xz,vec2(sin(vHead),cos(vHead)))*t+s; float P=36.; float d=abs(mod(zz+P*.5,P)-P*.5); float xx=dot(rw.xz,vec2(cos(vHead),-sin(vHead)))*t; float hit=step(.04,rw.y)*exp(-d*d*.10)*exp(-pow(abs(abs(xx)-4.5),2.)*.10); hit*=clamp(1.3-fwidth(zz)*.12,0.,1.); outgoingLight+=vec3(1.,.70,.40)*hit*(fr*7.+.16)*GLOSS; 
    float k=floor(zz/54.); float hh=h11(k+3.); vec3 nc=mix(.55+.45*cos(6.283*(hh+vec3(0.,.33,.67))),vec3(1.,.12,.45),step(.6,hh)); float side=smoothstep(.0,.12,rw.y)*(1.-smoothstep(.25,.6,rw.y)); outgoingLight+=nc*side*(fr*1.2+.02)*GLOSS*(.4+.6*sin(zz*.35)*sin(zz*.11)); } }`,Yp=i=>`float aoT=vAo.x>=0.?texture2D(tAo,vAo).r:1.; aoT=mix(1.,aoT,${i}); aoT*=smoothstep(-.12,.42,vO.y+.10*max(vON.y,0.)+.05)*.55+.45; reflectedLight.indirectDiffuse*=aoT; reflectedLight.indirectSpecular*=mix(1.,aoT,.75);
#ifdef USE_CLEARCOAT
clearcoatSpecularIndirect*=mix(1.,aoT,.6);
#endif
`;async function Zp(i,e,t,n){let{L:s,ao:r}=await n1(),o={value:0},a={tNum:{value:i1()},tAo:{value:r}},l=()=>nt.uWet.value>.5,c=J=>{let V={...a,uCock:J===0?o:{value:0}},C=(ee,ne={},we=!1)=>mn(new(we?un:Wt)(ee),{mask:J,u:V,pv:s1+"varying float vHead;",v0:r1+"vHead=atan(instanceMatrix[2].x,instanceMatrix[2].z);",pf:yc+`
varying float vHead;
#define GLOSS `+(ne.gloss??"1.")+`
`,ao:Yp(".9"),...ne,end:(ne.end||"")+(ne.flow===!1?"":o1)}),q={paint:C({color:16777215,roughness:.45,metalness:0,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:1.15,ior:1.5,specularIntensity:.45},{flow:!0,lp:"material.clearcoat*=(1.-vGr)*(1.-mud);",map:"if(uCock>.5&&vO.z<1.5) discard; diffuseColor.rgb=livery(vColor.rgb); float mud=uMud*smoothstep(.75,.10,vO.y+.25*texture2D(uNoise,vO.zy*.9).g)*smoothstep(.25,.6,texture2D(uNoise,vO.zy*1.7+vO.x).b+.25); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.20,.125,.07),mud*.85);",rough:"roughnessFactor=mix(roughnessFactor,.95,max(mud,vGr*.7));",nrm:J===0?"vec3 dn; float dm=0.; if(uWet>.5){ dm=drops(vO,vON,dn); normal=normalize(normal+mat3(viewMatrix)*dn*.55*uRain); }":"",pf:yc+`
varying float vHead;
#define GLOSS 1.
`,ao:Yp(".9")},!0),carbon:C({roughness:.34,metalness:0,envMapIntensity:.95},{map:"if(uCock>.5&&vO.z<1.5) discard; "+"vec3 q3=vO*62.; vec2 cq=abs(vON.y)>.6?q3.xz:(abs(vON.x)>.6?q3.zy:q3.xy); vec2 ci=floor(cq); float ck=mod(ci.x+ci.y,2.); vec2 cf=fract(cq); float wv=ck>.5?abs(cf.x-.5):abs(cf.y-.5); float cfd=clamp(1.-length(fwidth(cq))*.7,0.,1.); diffuseColor.rgb=vec3(.016)+vec3(.022)*mix(.5,(1.-wv*2.)*(.6+.4*ck),cfd);",gloss:".5"}),black:C({color:657931,roughness:.62},{flow:!1}),paint2:C({color:855568,roughness:.25},{gloss:".6"}),glass:C({color:329223,roughness:.03,transparent:!0,opacity:.62,metalness:0,envMapIntensity:1.25},{gloss:".8",map:"float ban=step(.985,vO.y+step(vO.z,.0)*-1.)*step(.1,vO.z)*step(vON.y*0.+abs(vO.x),.70); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.01),ban); float gA=mix(.52,.96,ban);",end:"{ float f=pow(1.-max(dot(normalize(vViewPosition),normal),0.),4.); diffuseColor.a=clamp(gA+f*.5+dot(reflectedLight.indirectSpecular+reflectedLight.directSpecular,vec3(.33))*.8,0.,1.); outgoingLight/=max(diffuseColor.a,.3)*.9+.1; }"}),mirror:C({color:10133668,roughness:.06,metalness:1}),rim:C({color:1447706,roughness:.3,metalness:.75},{}),tow:C({color:10094598,roughness:.5},{flow:!1}),driver:C({color:12171702,roughness:.18},{gloss:".4",map:"diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.35,.02,.02),step(.045,abs(vO.x-.36))*step(abs(vO.x-.36),.075));"}),visor:C({color:789778,roughness:.05,metalness:.6}),suit:C({color:1776930,roughness:.9},{flow:!1}),cage:C({color:1842463,roughness:.5},{flow:!1}),head:C({color:2763822,roughness:.12,metalness:.3,emissive:16777215},{flow:!1,emi:"totalEmissiveRadiance=vec3(1.,.97,.90)*uHead*(.55+.45*step(.35,fract(abs(vO.x)*24.)));",pf:yc+`
varying float vHead; uniform float uHead;
#define GLOSS 1.
`}),tail:C({color:2097666,roughness:.2,emissive:16777215},{flow:!1,emi:"totalEmissiveRadiance=vec3(1.,.025,.012)*(uTail+vCar.z*9.);",pf:yc+`
varying float vHead; uniform float uTail;
#define GLOSS 1.
`}),rain:C({color:2097666,emissive:16777215},{flow:!1,emi:"totalEmissiveRadiance=vec3(1.,.02,.01)*uWet*step(.5,fract(uTime*3.7+vCar.x*.37))*14.;"})};{let ee=q.paint.onBeforeCompile;q.paint.onBeforeCompile=ne=>{ee(ne),ne.fragmentShader=ne.fragmentShader.replace("#include <color_fragment>","")}}q.wiper=q.black;for(let ee of["head","tail"]){let ne=q[ee].onBeforeCompile;q[ee].onBeforeCompile=we=>{ne(we),we.uniforms.uHead=h,we.uniforms.uTail=u}}return q},h={value:3},u={value:.5},f=J=>({tyre:mn(new Wt({color:723724,roughness:.82}),{mask:J,pv:"varying vec3 vO;",v0:"vO=position;",pf:"varying vec3 vO;",map:"float r=length(vO.yz); float side=smoothstep(.118,.128,abs(vO.x)); float band=smoothstep(.330,.332,r)*(1.-smoothstep(.340,.342,r))*side; float an=atan(vO.y,vO.z); band*=step(.16,abs(fract(an/6.2832*2.)-.5)); diffuseColor.rgb=mix(vec3(.016,.016,.017)*(1.+.5*sin(r*900.)*side*.3),vec3(.42,.28,.02),band); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.13,.085,.05),uMud*.6);",rough:"roughnessFactor=mix(.86,.5,uWet*.6+side*.2);"}),rim:mn(new Wt({color:1710878,metalness:.85,roughness:.32}),{mask:J,pv:"varying vec3 vO;",v0:"vO=position;",pf:"varying vec3 vO;",map:"float r=length(vO.yz); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.40,.41,.43),smoothstep(.283,.287,r)); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.45,.24,.03),smoothstep(.040,.036,r)); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.13,.085,.05),uMud*.5);"}),disc:mn(new Wt({color:4867908,metalness:.8,roughness:.4}),{mask:J,pv:"varying vec3 vO;",v0:"vO=position;",pf:"varying vec3 vO; uniform float uBrk;",emi:"totalEmissiveRadiance+=vec3(1.,.16,.02)*uBrk*smoothstep(.10,.17,length(vO.yz));"}),cal:mn(new Wt({color:9045765,roughness:.4}),{mask:J})});for(let J in f);let d={value:0},p=(()=>{let J=[[.285,-.128],[.3,-.142],[.34,-.146],[.368,-.14],[.381,-.12],[.384,-.09],[.384,.09],[.381,.12],[.368,.14],[.34,.146],[.3,.142],[.285,.128]].map(C=>new Me(C[0],C[1])),V=new ki(J,40);return V.rotateZ(-Math.PI/2),V})(),v=new xi(.286,28);v.rotateY(Math.PI/2),v.translate(.128,0,0);let m=on(256,256,J=>{let V=J.createImageData(256,256);for(let C=0;C<256;C++)for(let B=0;B<256;B++){let q=Math.hypot(B-127.5,C-127.5)/128,ee=.09+.05*Math.sin(q*22)+.09*Ue((q-.84)*9,0,1)*2;ee+=q<.14?.1:0;let ne=(C*256+B)*4;V.data[ne]=V.data[ne+1]=V.data[ne+2]=ee*255,V.data[ne+3]=q<1?q<.13?60:215:0}J.putImageData(V,0,0)}),g=new Xt,_=new Ye,b=new Ye,y=new $t,E=new cn,M=new O(1,1,1),x=new O;class S{constructor(V,C,B,q,ee){this.max=C,this.car=new Pt(new Float32Array(C*4),4),this.car.setUsage(Gn),this.im=new Pt(new Float32Array(C*16),16),this.im.setUsage(Gn),this.col=new Pt(new Float32Array(C*3),3),this.parts={},this.M=c(B),this.grp=new Nt;for(let K in s[V]){if(K.startsWith("w_"))continue;let oe=s[V][K].clone();oe.setAttribute("aCar",this.car);let ce=new Ln(oe,this.M[K]||this.M.black,C);ce.instanceMatrix=this.im,K==="paint"&&(ce.instanceColor=this.col),ce.frustumCulled=!1,ce.castShadow=ee&&["paint","carbon","black"].includes(K),ce.receiveShadow=V<2,K==="glass"&&(ce.renderOrder=8),this.parts[K]=ce,this.grp.add(ce)}this.W=f(B),this.wi=new Pt(new Float32Array(C*64),16),this.wi.setUsage(Gn),this.wh=[];let ne=this.W.disc.onBeforeCompile;this.W.disc.onBeforeCompile=K=>{ne(K),K.uniforms.uBrk=d};let we=(K,oe,ce)=>{let k=new Ln(K,oe,C*4);return k.instanceMatrix=this.wi,k.frustumCulled=!1,k.castShadow=ee&&ce==="tyre",k.receiveShadow=V<2,this.wh.push(k),this.grp.add(k),k};if(we(p,this.W.tyre,"tyre"),s[q].w_rim&&we(s[q].w_rim,this.W.rim,"rim"),V<2){we(s[V].w_disc,this.W.disc),this.ci=new Pt(new Float32Array(C*64),16);let K=we(s[V].w_caliper,this.W.cal);K.instanceMatrix=this.ci}this.bm=gn(new Wt({map:m,transparent:!0,metalness:.6,roughness:.35,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2})),this.bl=we(v,this.bm),this.bl.renderOrder=3,this.bl.castShadow=!1,this.n=0,i.add(this.grp)}begin(){this.n=0}push(V){if(this.n>=this.max)return;let C=this.n++;V.mat.toArray(this.im.array,C*16),this.car.array.set([V.num,V.liv,V.brake,V.s%1e5],C*4),this.col.array.set([V.color.r,V.color.g,V.color.b],C*3);for(let B=0;B<4;B++){let q=t1[B],ee=B%2?-1:1;E.set(0,(B<2?V.steer:0)+(ee<0?Math.PI:0),0,"YXZ"),E.x=0,y.setFromEuler(E),x.set(q[0],q[1]+V.susp[B],q[2]),_.compose(x,y,M),b.multiplyMatrices(V.mat,_),this.ci&&b.toArray(this.ci.array,(C*4+B)*16),_.makeRotationX(ee*V.spin),b.multiply(_),b.toArray(this.wi.array,(C*4+B)*16)}}end(){for(let V in this.parts)this.parts[V].count=this.n;for(let V of this.wh)V.count=this.n*4;this.im.needsUpdate=this.car.needsUpdate=this.wi.needsUpdate=this.col.needsUpdate=!0,this.ci&&(this.ci.needsUpdate=!0)}layers(V,C){this.grp.traverse(B=>C?B.layers.enable(V):B.layers.disable(V))}}let L=new S(0,1,0,0,!1),R=new S(1,n+1,.1,1,!1),z=new S(2,n+1,.1,2,!0),F=new S(2,n+1,0,2,!0);F.grp.traverse(J=>{J.isMesh&&(J.layers.set(1),J.layers.enable(3),J.castShadow=["paint","carbon","black"].some(V=>F.parts[V]===J)||J===F.wh[0])}),z.grp.traverse(J=>{J.isMesh&&(J.castShadow=!1)});let P=on(128,256,(J,V,C)=>{let B=J.createImageData(V,C);for(let q=0;q<C;q++)for(let ee=0;ee<V;ee++){let ne=Math.max(Math.abs(ee/V-.5)-.24,0)/.26,we=Math.max(Math.abs(q/C-.5)-.34,0)/.16,K=Math.pow(Ue(1-Math.hypot(ne,we),0,1),1.6);B.data[(q*V+ee)*4+3]=K*255}J.putImageData(B,0,0)},{srgb:!1}),Y=new Yt(3.3,6);Y.rotateX(-Math.PI/2);let $=new Ln(Y,gn(new kt({map:P,color:0,opacity:.88,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3})),n+1);return $.frustumCulled=!1,$.renderOrder=1,$.layers.enable(2),i.add($),{uCock:o,player:L,near:R,far:z,cast:F,blob:$,uHead:h,uTail:u,uBrk:d,RIV:e1,L:s}}function Xu(i){return Object.assign({mat:new Ye,num:0,liv:0,brake:0,s:0,color:new Oe,steer:0,spin:0,susp:[0,0,0,0]},i)}var Ut=(i,e,t)=>new O(i,e,t);async function Kp(){let i=new Nt,e="varying vec3 vO; varying vec3 vON;",t="vO=position; vON=normal;",n=(C,B="",q={})=>mn(new Wt(C),{mask:0,pv:e,v0:t,map:B,...q,pf:e+(q.pf||"")}),s=C=>`vec3 an=abs(vON); vec3 q3=vO*${C}.; vec2 cq=an.y>.62?q3.xz:(an.x>.62?q3.zy:q3.xy); vec2 ci=floor(cq); float ck=step(1.5,mod(ci.x+ci.y,4.)); vec2 cf=fract(cq); float wv=ck>.5?cos((cf.x-.5)*3.1):cos((cf.y-.5)*3.1); float cfd=clamp(1.25-max(fwidth(cq).x,fwidth(cq).y)*1.6,0.,1.); vec3 rv=reflect(normalize(wPos-cameraPosition),normalize((vec4(normalize(vNormal),0.)*viewMatrix).xyz)); float sh=ck>.5?rv.x:rv.z; float thr=mix(.5,wv*(.55+.45*sh*(ck>.5?1.:-1.)),cfd); diffuseColor.rgb*=.35+1.5*thr;`,r=n({color:3816513,roughness:.27,metalness:.35,envMapIntensity:1.9,side:2},s(260),{rough:"roughnessFactor=mix(.42,.22,thr);"}),o=n({color:2829617,roughness:.48,envMapIntensity:1.6,side:2},s(210)),a=n({color:1447448,roughness:.7,envMapIntensity:1.3},"float gr=texture2D(uNoise,vO.xy*9.+vO.z*7.).b; diffuseColor.rgb*=.7+.6*gr;"),l=n({color:1316119,roughness:.38,envMapIntensity:1.3,side:2}),c=n({color:9146260,roughness:.32,metalness:1}),h=n({color:328966,roughness:.9,envMapIntensity:.3,side:2}),u=n({color:1776414,roughness:.92,envMapIntensity:1.1,side:2},"float gr=texture2D(uNoise,vO.xz*5.).b*.6+texture2D(uNoise,vO.xz*23.).a*.4; diffuseColor.rgb*=.6+.7*gr;"),f=(C,B,q=i)=>{let ee=new tt(C,B);return ee.frustumCulled=!1,ee.receiveShadow=!0,q.add(ee),ee},d=(C,B,q,ee,ne,we,K=0,oe=0,ce=0,k=0)=>{let j;if(k){let I=new vi,ae=C/2-k,te=B/2-k;I.absarc(ae,te,k,0,Math.PI/2),I.absarc(-ae,te,k,Math.PI/2,Math.PI),I.absarc(-ae,-te,k,Math.PI,1.5*Math.PI),I.absarc(ae,-te,k,1.5*Math.PI,2*Math.PI),j=new cs(I,{depth:q,bevelEnabled:!0,bevelSize:k*.25,bevelThickness:k*.25,bevelSegments:2,curveSegments:5}),j.translate(0,0,-q/2)}else j=new hn(C,B,q);return j.applyMatrix4(new Ye().compose(Ut(ee,ne,we),new $t().setFromEuler(new cn(K,oe,ce)),Ut(1,1,1))),j},p=(C,B,q,ee,ne,we=Math.PI/2,K=C,oe=24)=>{let ce=new zn(K,C,B,oe);return ce.rotateX(we),ce.translate(q,ee,ne),ce},v=C=>Ai(C.map(B=>{let q=B.index?B.toNonIndexed():B;for(let ee in q.attributes)["position","normal","uv"].includes(ee)||q.deleteAttribute(ee);return q})),m=.36;{let C=oe=>Math.pow(Math.max(0,Math.cos(Ue((oe-m)/.27,-1,1)*Math.PI/2)),.55),B=[],q=[];for(let oe=0;oe<=72;oe++){let ce=.94-1.88*oe/72,k=C(ce),j=Math.abs(ce)/.94,I=.765+.075*k-.035*j*j,ae=.66-.045*k+.1*j*j,te=1.58-.42*j*j;B.push([[ce,.795-.02*j,te],[ce,.805+.012*k,te-.25],[ce,.8+.032*k-.015*j,ae+.32],[ce,I+.012,ae+.1],[ce,I+.004,ae+.02],[ce,I-.008,ae],[ce,I-.022,ae+.006]]);let fe=k>.02?1:0;q.push([[ce,I-.018,ae+.006],[ce,I-.03,ae+.06*fe+.012],[ce,.655,ae+.09*fe+.015],[ce,.6,ae+.03],[ce,.36,ae+.12]])}f(An(B,(oe,ce)=>[oe,ce],!1),o),f(An(q,(oe,ce)=>[oe,ce],!1),r);let ne=[];for(let oe=0;oe<=72;oe++){let ce=.94-1.88*oe/72,k=C(ce),j=Math.abs(ce)/.94;ne.push(Ut(ce,.765+.075*k-.035*j*j-.01,.66-.045*k+.1*j*j-.001))}f(new Ns(new ls(ne),120,.0052,8),a);let we=[];for(let oe of[-.42,-.05,.76])for(let ce=0;ce<9;ce++)we.push(d(.004,.006,.09,oe+(ce-4)*.013,.812,1.12,-.02,.25));f(v(we),h);let K=[];for(let oe=0;oe<14;oe++){let ce=.88-oe*.135;if(Math.abs(ce-m)<.24)continue;let k=Math.abs(ce)/.94;K.push(p(.0055,.006,ce,.7,.688+.1*k*k-.005,Math.PI/2,.0045,12))}f(v(K),c)}let g=document.createElement("canvas");g.width=1024,g.height=400;let _=new Cs(g);_.colorSpace=Vt,_.anisotropy=8;let b=new Nt;b.position.set(m,.779,.6),b.rotation.set(-.2,Math.PI,0,"YXZ"),i.add(b),f(d(.372,.152,.016,0,0,-.012,0,0,0,.012),l,b);let y=new kt({map:_,color:new Oe(1.25,1.25,1.25)});mn.length;let E=new tt(new Yt(.358,.14),y);E.position.z=.0025,E.frustumCulled=!1,b.add(E),Yu(y);let M=[];for(let C=0;C<10;C++){let B=new kt({color:328965});Yu(B);let q=new tt(new hn(.017,.0055,.004),B);q.position.set((C-4.5)*.024,.0745,.0035),q.frustumCulled=!1,b.add(q),M.push(B)}let x=new Nt,S=new Nt;S.position.set(m,.64,.43),S.rotation.x=.36,S.add(x),i.add(S);{let C=new vi,B=[[0,.032],[.05,.036],[.082,.066],[.108,.084],[.132,.078],[.142,.052],[.136,.015],[.128,-.03],[.122,-.066],[.096,-.092],[.055,-.1],[0,-.102]],q=[...B,...B.slice(1,-1).reverse().map(I=>[-I[0],I[1]])];C.moveTo(...q[0]),C.splineThru(q.slice(1).concat([q[0]]).map(I=>new Me(...I)));for(let I of[1,-1]){let ae=new Ps;ae.moveTo(I*.104,-.012),ae.bezierCurveTo(I*.09,-.012,I*.084,-.03,I*.086,-.046),ae.bezierCurveTo(I*.088,-.066,I*.104,-.07,I*.109,-.056),ae.bezierCurveTo(I*.114,-.04,I*.116,-.012,I*.104,-.012),C.holes.push(ae)}let ee=new cs(C,{depth:.014,bevelEnabled:!0,bevelSize:.0035,bevelThickness:.0035,bevelSegments:3,curveSegments:40});ee.translate(0,0,-.007),f(ee,r,x);for(let I of[1,-1]){let ae=new ls([Ut(I*.088,.08,0),Ut(I*.122,.092,-.002),Ut(I*.146,.07,-.004),Ut(I*.149,.03,-.004),Ut(I*.143,-.012,-.003),Ut(I*.137,-.055,-.002),Ut(I*.116,-.094,0),Ut(I*.085,-.1,0)]),te=new Ns(ae,64,.0165,14),fe=te.attributes.position;for(let N=0;N<=64;N++){let W=N/64,Z=.72+.4*Bt(0,.22,W)*(1-Bt(.8,1,W))+.05*Math.cos(W*38)*Bt(.3,.4,W)*(1-Bt(.65,.75,W)),G=ae.getPointAt(W);for(let de=0;de<=14;de++){let be=N*15+de;fe.setXYZ(be,G.x+(fe.getX(be)-G.x)*Z,G.y+(fe.getY(be)-G.y)*Z,G.z+(fe.getZ(be)-G.z)*Z*1.12)}}te.computeVertexNormals(),f(te,a,x);let he=new vi;he.moveTo(I*.052,.03),he.bezierCurveTo(I*.07,.05,I*.088,.076,I*.112,.074),he.bezierCurveTo(I*.13,.066,I*.128,.01,I*.121,-.004),he.bezierCurveTo(I*.108,-.012,I*.088,-.01,I*.078,-.028),he.bezierCurveTo(I*.07,-.05,I*.05,-.05,I*.048,-.03),he.closePath();let U=new cs(he,{depth:.006,bevelEnabled:!0,bevelSize:.002,bevelThickness:.002,bevelSegments:2,curveSegments:14});U.translate(0,0,-.018),f(U,l,x),f(d(.052,.075,.004,I*.1,.022,.03,0,I*.25,I*.12,.008),r,x)}let ne=[[.062,.022,11538952,1],[.084,.046,12618248,2],[.108,.058,1382170,3],[.106,.034,10817288,4],[.086,.018,805536,5],[.108,.01,682536,6],[.062,-.004,12618248,7]],we=on(1024,128,I=>{I.fillStyle="#000",I.fillRect(0,0,1024,128),I.strokeStyle=I.fillStyle="#fff",I.lineWidth=9,I.lineCap="round",[()=>{I.beginPath(),I.arc(64,64,30,0,7),I.stroke()},()=>{I.beginPath(),I.moveTo(64,28),I.lineTo(64,100),I.moveTo(28,64),I.lineTo(100,64),I.stroke()},()=>{I.beginPath(),I.moveTo(28,64),I.lineTo(100,64),I.stroke()},()=>{I.beginPath(),I.moveTo(74,20),I.lineTo(42,68),I.lineTo(84,62),I.lineTo(54,108),I.stroke()},()=>{for(let te=0;te<3;te++)I.beginPath(),I.moveTo(56,40+te*24),I.lineTo(104,40+te*24),I.stroke();I.beginPath(),I.arc(50,64,30,1.57,4.71),I.fill()},()=>{I.beginPath(),I.moveTo(36,88),I.lineTo(64,36),I.lineTo(92,88),I.closePath(),I.stroke()},()=>{I.beginPath(),I.arc(64,64,30,-2.4,2),I.stroke(),I.beginPath(),I.moveTo(64,64),I.lineTo(64,28),I.stroke()}].forEach((te,fe)=>{I.save(),I.translate(fe*128,0),te(),I.restore()})},{srgb:!1}),K=[],oe=[];for(let I of[1,-1])for(let[ae,te,fe,he]of ne){let U=I*ae;K.push((()=>{let G=new Io(.0088,.0016,8,24);return G.translate(U,te,-.0205),G})()),oe.push(p(.0085,.004,U,te,-.0195));let N=I<0?[805536,682536,10817288,1382170,12618248,9079950,11538952][he-1]:fe,W=n({color:N,roughness:.34,emissive:new Oe(N).multiplyScalar(.12)},`vec2 bu=(vO.xy-vec2(${U.toFixed(4)},${te.toFixed(4)}))/.0068; bu.x=-bu.x; if(vON.z<-.6&&max(abs(bu.x),abs(bu.y))<1.){ float ii=texture2D(tI,vec2((${he-1}.+bu.x*.42+.5)/8.,bu.y*.42+.5)).r; diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.62),ii); }`,{pf:"uniform sampler2D tI;",u:{tI:{value:we}}}),Z=new Ls(.0069,20,10,0,6.283,0,1.25);Z.rotateX(-Math.PI/2),Z.scale(1,1,.55),Z.translate(U,te,-.0205),f(Z,W,x)}f(v(K),c,x),f(v(oe),h,x);let ce=on(256,256,I=>{I.fillStyle="#0b0b0c",I.beginPath(),I.arc(128,128,128,0,7),I.fill(),I.strokeStyle="#d8d8d4";for(let ae=0;ae<24;ae++){let te=ae/24*6.283;I.lineWidth=ae%2?3:7,I.beginPath(),I.moveTo(128+Math.cos(te)*(ae%2?104:96),128+Math.sin(te)*(ae%2?104:96)),I.lineTo(128+Math.cos(te)*120,128+Math.sin(te)*120),I.stroke()}I.strokeStyle="#b01208",I.lineWidth=9,I.beginPath(),I.arc(128,128,122,-.5,.6),I.stroke()}),k=n({map:ce,roughness:.5},"",{keepMap:!0});for(let[I,ae,te,fe]of[[.043,-.066,.0195,1711135],[-.043,-.066,.0195,1711135],[0,-.082,.0125,8129799]]){let he=new xi(te,40);he.rotateY(Math.PI),he.translate(I,ae,-.0112),f(he,k,x),f(v([p(te*.6,.013,I,ae,-.017,-Math.PI/2,te*.52,20),d(te*.16,te*1.05,.004,I,ae,-.0245)]),n({color:fe,roughness:.4}),x);let U=d(te*.1,te*.45,.002,I,ae+te*.28,-.0268);f(U,n({color:14211284,roughness:.5}),x)}let j=[];for(let I=0;I<6;I++){let ae=I/6*6.283+.52;j.push(p(.0032,.004,Math.cos(ae)*.026,-.022+Math.sin(ae)*.026,-.0125,Math.PI/2,.0028,6))}f(v(j),c,x),f(p(.036,.004,0,-.022,-.0108,Math.PI/2,.036,40),o,x),f(p(.013,.006,0,-.022,-.0125,Math.PI/2,.012,30),c,x);for(let I of[1,-1])f(p(.0062,.008,I*.113,.0735,-.019,-Math.PI/2,.005,16),c,x);f(p(.032,.05,0,-.022,.034),c,x),f(p(.026,.4,0,-.022,.24),l,x)}{let C=await new Gr().loadAsync("assets/handR.glb"),B;C.scene.updateMatrixWorld(!0),C.scene.traverse(G=>{G.isSkinnedMesh&&(B=G)});let q=B.geometry.clone(),ee=B.skeleton.bones,ne=ee.map(G=>G.name),we=ee.map(G=>G.getWorldPosition(Ut(0,0,0))),K=ee.map(()=>new Ye),oe=(G,de,be)=>new Ye().makeTranslation(G.x,G.y,G.z).multiply(new Ye().makeRotationAxis(de.clone().normalize(),be)).multiply(new Ye().makeTranslation(-G.x,-G.y,-G.z)),ce={"index-finger":[0,.72,1.05,.55],"middle-finger":[0,.95,1.15,.65],"ring-finger":[0,1.02,1.15,.7],"pinky-finger":[0,1.05,1.1,.65]};for(let G in ce){let de=new Ye;["metacarpal","phalanx-proximal","phalanx-intermediate","phalanx-distal","tip"].forEach((be,Ie)=>{let Ce=ne.indexOf(G+"-"+be);Ce<0||(ce[G][Ie]&&(de=de.clone().multiply(oe(we[Ce],Ut(0,0,-1),ce[G][Ie]))),K[Ce]=de)})}{let G=new Ye;["metacarpal","phalanx-proximal","phalanx-distal","tip"].forEach((de,be)=>{let Ie=ne.indexOf("thumb-"+de);if(Ie<0)return;let Ce=[.1,.3,.45][be];Ce&&(G=G.clone().multiply(oe(we[Ie],be?Ut(0,.7,-.6):Ut(1,0,0),Ce))),K[Ie]=G})}let k=q.attributes.position,j=q.attributes.normal,I=q.attributes.skinIndex,ae=q.attributes.skinWeight,te=Ut(0,0,0),fe=Ut(0,0,0),he=Ut(0,0,0),U=new Float32Array(k.count*3);for(let G=0;G<k.count;G++){te.fromBufferAttribute(k,G),fe.fromBufferAttribute(j,G).normalize(),U.set([te.x,te.y,te.z],G*3),te.addScaledVector(fe,.0021),he.set(0,0,0);let de=Ut(0,0,0);for(let be=0;be<4;be++){let Ie=ae.getComponent(G,be);if(!Ie)continue;let Ce=K[I.getComponent(G,be)];he.addScaledVector(te.clone().applyMatrix4(Ce),Ie),de.addScaledVector(fe.clone().transformDirection(Ce),Ie)}k.setXYZ(G,he.x,he.y,he.z),de.normalize(),j.setXYZ(G,de.x,de.y,de.z)}let N=new wt;N.setAttribute("position",k.clone()),N.setAttribute("normal",j.clone()),N.setAttribute("aRest",new yt(U,3)),N.setIndex(q.index.clone());let W=n({color:2369067,roughness:.85,envMapIntensity:1.8},`vec3 r=vRest; float kn=texture2D(uNoise,r.yz*26.).b; vec2 mesh=fract(r.yz*620.+vec2(0.,.5*step(.5,fract(r.y*310.)))); float ms=smoothstep(.25,.45,length(mesh-.5)); float bk=smoothstep(.034,.046,r.x); diffuseColor.rgb*=.55+.55*kn+.25*ms*bk;
       float seam=0.; float w=.0011; float zf=r.z; if(r.y>-.030){ float d1=abs(length((r.yz-vec2(.012,.012))*vec2(1.,1.25))-.034); seam=max(seam,(1.-smoothstep(w*.5,w,d1))*bk);} 
       for(int k=0;k<3;k++){ float zc=-.003+float(k)*.017+ (r.y+.03)*-.13*(float(k)-.5); float d2=abs(zf-zc); seam=max(seam,(1.-smoothstep(w*.5,w,d2))*bk*step(r.y,-.030)*step(-.072,r.y)); }
       float cuff=step(.052,r.y); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.42,.42,.41),clamp(seam,0.,1.)*.85); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.33,.028,.02),smoothstep(.0008,.0,abs(r.y-.050)-.0018)); float pal=smoothstep(.026,.018,r.x); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.055,.05,.048)*(.6+.8*kn),pal*.7);`,{pf:"varying vec3 vRest;"});{let G=W.onBeforeCompile;W.onBeforeCompile=de=>{G(de),de.vertexShader=de.vertexShader.replace("varying vec3 vO;","attribute vec3 aRest; varying vec3 vRest; varying vec3 vO;").replace("vO=position;","vO=position; vRest=aRest;")}}let Z=n({color:1974568,roughness:.9,envMapIntensity:1.3},"float an2=atan(vO.x,vO.z); float f=texture2D(uNoise,vec2(an2*.35,vO.y*2.6)).g; float f2=texture2D(uNoise,vec2(an2*.12+vO.y*1.3,vO.y*4.)).r; diffuseColor.rgb*=.40+.9*f*f2*2.; float st=smoothstep(.004,.003,abs(abs(an2-.4)-.34)*.045); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.40,.03,.022)*(.5+f),st*.9); float cf=smoothstep(.006,.0,vO.y); ");for(let G of[-1,1]){let de=new Nt,be=N;if(G>0){be=N.clone();let le=be.attributes.position,He=be.attributes.normal;for(let xe=0;xe<le.count;xe++)le.setX(xe,-le.getX(xe)),He.setX(xe,-He.getX(xe));let se=be.index.array.slice();for(let xe=0;xe<se.length;xe+=3){let A=se[xe];se[xe]=se[xe+1],se[xe+1]=A}be.setIndex(new yt(se,1))}let Ie=new Ye().makeBasis(Ut((G<0,-1),0,0),Ut(0,0,-1),Ut(0,-1,0)),Ce=new tt(be,W);Ce.frustumCulled=!1,Ce.receiveShadow=!0,Ce.matrixAutoUpdate=!1;let Ne=Ut(G<0?-.004:.004,-.04,.014);Ce.matrix.copy(Ie).multiply(new Ye().makeTranslation(-Ne.x,-Ne.y,-Ne.z)),de.add(Ce),de.position.set(G*.148,.02,-.002),de.rotation.set(-.3,G*.42,G*-.1,"YXZ"),de.scale.setScalar(1.06),x.add(de);let D=Ut(G*.038,.002,-.092),it=[];for(let le=0;le<=14;le++){let He=le/14;it.push(new Me((.0325+.021*Bt(0,.55,He)+.0016*Math.sin(He*46)+.0012*Math.sin(He*23+G))*(le===0?.86:1),He*.34))}let pe=new ki(it,28),Te=new tt(pe,Z);Te.frustumCulled=!1,Te.receiveShadow=!0,Te.position.copy(D),Te.quaternion.setFromUnitVectors(Ut(0,1,0),Ut(G*.3,-.42,-.86).normalize()),Te.scale.set(1,1,.86),de.add(Te)}}let L=(C,B,q=24)=>new Ns(new ls(C.map(ee=>Ut(...ee)),!1,"catmullrom",.4),q,B,12),R=n({color:1513499,roughness:.3,envMapIntensity:1.4});for(let C of[1,-1]){f(L([[C*.7,1.13,-.1],[C*.74,1.1,.18],[C*.855,.94,.72],[C*.93,.8,1.18],[C*.95,.55,1.3]],.024),R),f(L([[C*.76,1.12,.02],[C*.815,1.07,.28],[C*.92,.93,.78],[C*.985,.79,1.25]],.04),o),f(L([[C*.93,.8,1.18],[C*.93,.63,.5],[C*.92,.6,-.2]],.022),R);let B=[];for(let q=0;q<=16;q++){let ee=1.35-q*.12;B.push([[C*.985,.8,ee],[C*.95,.808,ee],[C*.925,.785,ee],[C*.935,.62,ee],[C*.93,.3,ee]])}f(An(C>0?B:B.map(q=>q),(q,ee)=>[q,ee],!1),r)}f(L([[-.78,1.085,.1],[-.4,1.135,.1],[0,1.15,.1],[.4,1.135,.1],[.78,1.085,.1]],.03),o);{let C=new hn(2.1,.02,2.2);C.translate(0,.32,.3);let B=new hn(2.1,.5,.02);B.translate(0,.5,.92),f(v([C,B]),h)}{let C=new Nt;C.position.set(-.06,.575,.575),C.rotation.set(.62,0,0),i.add(C),f(d(.17,.2,.03,0,0,0,0,0,0,.012),r,C);let B=[],q=[];for(let ne=0;ne<4;ne++)for(let we=0;we<5;we++){let K=new Nt,oe=[[0,1,10227464,.9],[3,0,686636,.9],[1,3,805536,.5]].find(j=>j[0]===ne&&j[1]===we),ce=n({color:oe?oe[2]:1513756,roughness:.45,emissive:new Oe(oe?oe[2]:0).multiplyScalar(oe?oe[3]*2.2:0)});f(d(.027,.026,.008,(1.5-ne)*.034,(2-we)*.033,-.021,0,0,0,.004),ce,C);let k=d(.01,.0018,.001,(1.5-ne)*.034,(2-we)*.033+((ne+we)%3-1)*.004,-.0278);q.push(k)}f(v(q),n({color:11053220,roughness:.6}),C);let ee=[];for(let ne=0;ne<5;ne++)ee.push(p(.008,.006,.1-ne*0+0,.7-ne*0,0,0));for(let ne=0;ne<4;ne++){let we=.085-ne*.052,K=.712;f(p(.0085,.006,we,K,.672),c),f(p(.0028,.022,we,K+.002,.66,Math.PI/2+.35,.0042,10),c)}for(let ne=0;ne<3;ne++){let we=.66+ne*.052;f(p(.0085,.006,we,.7,.705+.02*ne),c),f(p(.006,.012,we,.7,.698+.02*ne),n({color:[11538952,12618248,682536][ne],roughness:.35}))}}let z=new kt({color:16777215});Yu(z);let F=[];for(let C of[1,-1]){let B=new Nt;B.position.set(C>0?1.1:-.86,C>0?.915:.9,C>0?1.02:1.32),B.rotation.y=Math.PI+(C>0?.4:-.58),B.scale.setScalar(1.45),i.add(B);let q=new vi,ee=.105,ne=.056;q.moveTo(-ee,-ne*.7),q.bezierCurveTo(-ee,-ne,-ee*.8,-ne,-ee*.6,-ne),q.lineTo(ee*.6,-ne*.85),q.bezierCurveTo(ee,-ne*.8,ee,ne*.2,ee*.9,ne*.6),q.bezierCurveTo(ee*.7,ne*1.05,-ee*.6,ne*1.05,-ee*.85,ne*.8),q.bezierCurveTo(-ee,ne*.6,-ee,0,-ee,-ne*.7);let we=new cs(q,{depth:.02,bevelEnabled:!0,bevelSize:.01,bevelThickness:.045,bevelSegments:6,curveSegments:14});we.translate(0,0,-.07),f(we,r,B);let K=new Po(q,20),oe=K.attributes.position,ce=K.attributes.uv;for(let j=0;j<oe.count;j++){let I=(oe.getX(j)/ee+1)/2,ae=(oe.getY(j)/ne+1)/2;ce.setXY(j,C>0?.52+(1-I)*.46:.02+(1-I)*.46,.12+ae*.72)}K.scale(.96,.94,1),K.translate(0,0,5e-4);let k=new tt(K,z);k.frustumCulled=!1,B.add(k),F.push(k),f(L([[0,-.05,-.04],[C*-.02,-.1,-.02],[C*-.06,-.16,0]],.014),l,B)}f(L([[.1,.812,1.52],[-.1,.835,1.36],[-.34,.842,1.3],[-.5,.838,1.33]],.0065),l),f(L([[.02,.822,1.42],[-.2,.842,1.325],[-.52,.84,1.315]],.0035),h);let P=g.getContext("2d"),Y=0,$='"Bahnschrift","DIN Alternate","Roboto Condensed","Arial Narrow",Arial,sans-serif',J=(C,B,q,ee,ne="#fff",we="left",K=600)=>{P.font=K+" "+ee+"px "+$,P.fillStyle=ne,P.textAlign=we,P.fillText(C,B,q)};function V(C,B){if(B-Y<66)return;Y=B,P.fillStyle="#030507",P.fillRect(0,0,1024,400),P.textBaseline="alphabetic";let q=P.createLinearGradient(0,60,0,400);q.addColorStop(0,"#0b1a30"),q.addColorStop(1,"#05080c");let ee=40,ne=Math.round(Ue((C.rpm-2e3)/6600,0,1)*ee);for(let oe=0;oe<ee;oe++)P.fillStyle=oe<ne?oe>35?"#ff2b1c":oe>28?"#ffb300":"#25d95a":"#1b2126",P.fillRect(14+oe*25,10,20,26);J(C.gear,96,206,190,C.rpm>8200?"#ff4330":"#fff","center",700),J("BIEG",96,252,40,"#9fb0bd","center"),J(String(Math.round(C.rpm/10)*10),96,306,44,"#fff","center"),P.fillStyle=q,P.fillRect(196,50,238,266),J("OSTATNIE",315,88,38,"#9fb0bd","center"),J(C.last,315,132,46,"#fff","center"),J("NAJLEPSZE",315,178,38,"#9fb0bd","center"),J(C.best,315,222,46,"#cda0ff","center"),J("OKR. "+C.lap,315,292,54,"#fff","center",700),P.strokeStyle="#4a5b68",P.lineWidth=3,P.strokeRect(448,50,320,266),J("POZ. "+C.pos,464,92,40,"#fff","left",700),J(C.delta,756,92,34,"#ffb13d","right"),J(String(C.kmh),608,240,164,"#fff","center",700),J("km/h",608,296,40,"#9fb0bd","center");let we=(oe,ce,k,j,I)=>{J(k,oe,350,34,"#9fb0bd"),P.fillStyle="#171d22",P.fillRect(oe,360,ce,30),P.fillStyle=I,P.fillRect(oe,360,ce*j,30)};if(we(16,220,"HAMULEC",C.brk,"#ff3b2b"),we(254,220,"GAZ",C.thr,"#2bd45c"),we(492,276,"NITRO",C.nitro,"#2fa8ff"),J("OLEJ "+C.oil+"\xB0",900,346,36,"#dfe6ea","center"),J("OPONY "+C.tr+"\xB0",900,386,36,C.tc==="W\u0141."?"#dfe6ea":"#ffb13d","center"),C.map){P.save(),P.translate(898,184);let oe=C.map.scale*1.75;P.strokeStyle="#d5dde3",P.lineWidth=7,P.beginPath(),C.map.pts.forEach((ce,k)=>{let j=-(ce[0]-C.map.cx)*oe,I=-(ce[1]-C.map.cz)*oe;k?P.lineTo(j,I):P.moveTo(j,I)}),P.closePath(),P.stroke();for(let ce of C.map.cars)P.fillStyle=ce[2]?"#ff3b2b":"#9fb0bd",P.beginPath(),P.arc(-(ce[0]-C.map.cx)*oe,-(ce[1]-C.map.cz)*oe,ce[2]?11:7,0,7),P.fill();P.restore()}_.needsUpdate=!0;let K=Math.round(Ue((C.rpm-5600)/2700,0,1)*10);M.forEach((oe,ce)=>{let k=ce<K&&!(K>=10&&B%140<60);oe.color.set(k?ce<4?1638208:ce<7?16761856:16716808:658188),k&&oe.color.multiplyScalar(3.2)})}return{root:i,wheel:x,draw:V,mirrorMat:z}}function Yu(i){return i.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace("#include <opaque_fragment>",`#include <opaque_fragment>
gl_FragColor.a=0.;`)},i.customProgramCacheKey=()=>"mb0",i}var a1="varying vec2 vU; void main(){ vU=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }",Mc=class{constructor(e){this.r=e,this.cam=new qi(-1,1,1,-1,0,1);let t=new wt;t.setAttribute("position",new yt(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),this.quad=new tt(t),this.quad.frustumCulled=!1,this.sc=new zi,this.sc.add(this.quad);let n=(s,r,o={})=>new Dt({vertexShader:a1,fragmentShader:`#define TL(s,u) textureLod(s,u,0.)
`+s,uniforms:r,defines:o,depthTest:!1,depthWrite:!1});this.M=n,this.mb=null,this.u={t:{value:null},d:{value:null},iVP:{value:new Ye},pVP:{value:new Ye},str:{value:1},px:{value:new Me},edge:{value:0},ctr:{value:new Me(.5,.5)}},this.pre=n("uniform sampler2D t; uniform vec2 px; uniform float th; varying vec2 vU; vec3 s(vec2 o){vec3 c=min(TL(t,vU+o*px).rgb,vec3(24.)); float l=max(c.r,max(c.g,c.b)); return c*smoothstep(th*.6,th*1.8,l)/(1.+l*.08);} void main(){ gl_FragColor=vec4((s(vec2(-1.))+s(vec2(1.,-1.))+s(vec2(-1.,1.))+s(vec2(1.)))*.25,1.); }",{t:{value:null},px:{value:new Me},th:{value:1}}),this.dn=n("uniform sampler2D t; uniform vec2 px; varying vec2 vU; void main(){ vec3 c=TL(t,vU).rgb*4.; c+=TL(t,vU+px).rgb+TL(t,vU-px).rgb+TL(t,vU+vec2(px.x,-px.y)).rgb+TL(t,vU-vec2(px.x,-px.y)).rgb; gl_FragColor=vec4(c/8.,1.); }",{t:{value:null},px:{value:new Me}}),this.up=n("uniform sampler2D t,b; uniform vec2 px; uniform float w; varying vec2 vU; void main(){ vec3 c=vec3(0.); c+=TL(t,vU+vec2(-px.x*2.,0.)).rgb+TL(t,vU+vec2(px.x*2.,0.)).rgb+TL(t,vU+vec2(0.,px.y*2.)).rgb+TL(t,vU-vec2(0.,px.y*2.)).rgb; c+=2.*(TL(t,vU+px).rgb+TL(t,vU-px).rgb+TL(t,vU+vec2(px.x,-px.y)).rgb+TL(t,vU-vec2(px.x,-px.y)).rgb); gl_FragColor=vec4(TL(b,vU).rgb+c/12.*w,1.); }",{t:{value:null},b:{value:null},px:{value:new Me},w:{value:1}}),this.ray=n("uniform sampler2D t,d; uniform vec2 sun; uniform float asp; varying vec2 vU; float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);} void main(){ vec2 dl=(sun-vU)/22.; vec2 ip=mod(floor(gl_FragCoord.xy),4.); float bn=mod(ip.x*5.+ip.y*7.+floor(ip.x*.5)*2.,16.)/16.; vec2 p=vU+dl*bn; vec3 a=vec3(0.); float w=1.; for(int i=0;i<20;i++){ vec2 q=clamp(p,0.,1.); float z=TL(d,q).r; vec3 c=min(TL(t,q).rgb,vec3(3.)); vec2 e=(q-sun)*vec2(asp,1.); a+=c*step(.99999,z)*smoothstep(.75,.0,length(e))*w; w*=.955; p+=dl; } gl_FragColor=vec4(a/20.,1.); }",{t:{value:null},d:{value:null},sun:{value:new Me},asp:{value:1}}),this.rb=n("uniform sampler2D t; uniform vec2 px; varying vec2 vU; void main(){ vec3 c=vec3(0.); for(int i=-2;i<=1;i++)for(int j=-2;j<=1;j++) c+=TL(t,vU+(vec2(float(i),float(j))+.5)*px).rgb; gl_FragColor=vec4(c/16.,1.); }",{t:{value:null},px:{value:new Me}}),this.fin=n(`uniform sampler2D t,bl,ry,uNoise,dz; uniform float exp0,blS,ryS,uTime,sat,con,vig,asp,flS,drp,hit,fade,spd,dcut; uniform vec2 sun; uniform vec3 lift,gain,sunC; varying vec2 vU;
      vec3 aces(vec3 x){ return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.); }
      float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}
      vec2 dropl(vec2 uv,out float m){ m=0.; vec2 o=vec2(0.); for(int k=0;k<2;k++){ float sc=k==0?11.:23.; vec2 q=uv*vec2(asp,1.)*sc; q+= (uv-.5)*0.; vec2 i=floor(q); float r=h(i+float(k)*7.); float t=uTime*(.25+r*.3)+r*13.; float ft=fract(t); vec2 f=fract(q)-.5-(vec2(h(i+floor(t)),h(i+3.+floor(t)))-.5)*.6; float R=(.10+.20*r)*smoothstep(1.,.75,ft)*smoothstep(0.,.04,ft); float d=length(f*vec2(1.,.85)); float a=smoothstep(R,R*.6,d)*step(.55,r); o+=f*a*.10; m=max(m,a);} return o; }
      void main(){ vec2 uv=vU; float dm=0.; if(drp>.01&&TL(dz,uv).r>dcut){ vec2 o=dropl(uv,dm); uv-=o*drp; }
        vec2 c0=(uv-.5); float r2=dot(c0,c0); vec2 ca=c0*r2*.0035*(1.+spd*1.6); if(dcut>0.&&TL(dz,uv).r<dcut)ca=vec2(0.); vec4 b0=TL(t,uv); vec3 c=vec3(TL(t,uv+ca).r,b0.g,TL(t,uv-ca).b);
        c+=TL(bl,uv).rgb*blS; c+=TL(ry,uv).rgb*ryS*vec3(1.,.80,.55);
        float fv=0.; if(flS>.001){ for(int i=0;i<8;i++){ float a=float(i)*2.4,r=.002+.0022*float(i); vec2 q=sun+vec2(cos(a)/asp,sin(a))*r; fv+=(q.x<0.||q.x>1.||q.y<0.||q.y>1.)?.5:step(.99999,TL(dz,q).r); } fv/=8.; }
        if(flS*fv>.001){ vec2 a=vec2(asp,1.); vec2 p=(uv-.5)*a,s=(sun-.5)*a; vec3 f=vec3(0.); float ds=length(p-s); f+=sunC*.22*exp(-ds*3.2); f+=sunC*.35*exp(-abs(p.y-s.y)*110.)*exp(-abs(p.x-s.x)*3.2)*.45;
          float an=atan(p.y-s.y,p.x-s.x); f+=sunC*.11*exp(-ds*8.)*pow(abs(sin(an*5.+.3)),40.)*3.; f+=sunC*.05*exp(-ds*6.)*pow(abs(sin(an*13.+1.)),30.)*2.; vec2 g1=p+s*.45,g2=p+s*.9,g3=p-s*.35,g4=p+s*1.5; f+=vec3(.9,.35,.15)*.05*smoothstep(.10,.085,length(g1))*(.4+length(g1)*6.); f+=vec3(.2,.55,.35)*.035*smoothstep(.17,.15,length(g2)); f+=vec3(.35,.4,.9)*.045*smoothstep(.045,.03,length(g3)); f+=vec3(.9,.6,.3)*.03*smoothstep(.26,.22,length(g4))*smoothstep(.12,.24,length(g4)); c+=f*flS*fv; }
        c*=exp0; c*=1.-vig*smoothstep(.10,.62,r2*1.35); c=aces(c);
        c=pow(c,vec3(1./2.2)); float l=dot(c,vec3(.3,.59,.11)); c=mix(vec3(l),c,sat); c=(c-.5)*con+.5; c=c*gain+lift*(1.-c)*(1.-l); c+=(h(gl_FragCoord.xy+fract(uTime)*91.)-.5)*.016; c=mix(c,vec3(.6,.05,.02),hit*r2*1.2); c*=fade; gl_FragColor=vec4(clamp(c,0.,1.),dot(clamp(c,0.,1.),vec3(.3,.59,.11))); }`,{t:{value:null},bl:{value:null},ry:{value:null},dz:{value:null},uNoise:nt.uNoise,exp0:{value:1},blS:{value:.05},ryS:{value:0},uTime:nt.uTime,sat:{value:1},con:{value:1.05},vig:{value:.35},asp:{value:1},flS:{value:0},drp:{value:0},dcut:{value:0},hit:{value:0},fade:{value:1},spd:{value:0},sun:{value:new Me},lift:{value:new O},gain:{value:new O(1,1,1)},sunC:{value:new O(1,.7,.4)}}),this.out=n(`uniform sampler2D t; uniform vec2 px; uniform float shp; varying vec2 vU; void main(){ vec4 m=TL(t,vU); 
      #ifdef FXAA
      float nw=TL(t,vU+vec2(-1.,1.)*px).a,ne=TL(t,vU+px).a,sw=TL(t,vU-px).a,se=TL(t,vU+vec2(1.,-1.)*px).a; float mn=min(m.a,min(min(nw,ne),min(sw,se))),mx=max(m.a,max(max(nw,ne),max(sw,se)));
      if(mx-mn>max(.05,mx*.12)){ vec2 d=vec2(-((nw+ne)-(sw+se)),((nw+sw)-(ne+se))); d=vec2(d.x,d.y); float rd=max((nw+ne+sw+se)*.03125,.0078); float k=1./(min(abs(d.x),abs(d.y))+rd); d=clamp(d*k,-6.,6.)*px; vec3 A=.5*(TL(t,vU-d*.1667).rgb+TL(t,vU+d*.1667).rgb); vec3 B=A*.5+.25*(TL(t,vU-d*.5).rgb+TL(t,vU+d*.5).rgb); float lb=dot(B,vec3(.3,.59,.11)); m.rgb=(lb<mn||lb>mx)?A:B; }
      #endif
      vec3 n=TL(t,vU+vec2(0.,px.y)).rgb,s=TL(t,vU-vec2(0.,px.y)).rgb,e=TL(t,vU+vec2(px.x,0.)).rgb,w=TL(t,vU-vec2(px.x,0.)).rgb; vec3 lo=min(m.rgb,min(min(n,s),min(e,w))),hi=max(m.rgb,max(max(n,s),max(e,w))); vec3 am=sqrt(clamp(min(lo,1.-hi)/max(hi,.001),0.,1.)); vec3 W=-am*shp; gl_FragColor=vec4(clamp((m.rgb+(n+s+e+w)*W)/(1.+4.*W),0.,1.),1.); }`,{t:{value:null},px:{value:new Me},shp:{value:.12}},{FXAA:1}),this.rt={},this.pVP=new Ye,this.first=!0}setup(e,t,n){this.dispose();let s=dn,r={type:s,depthBuffer:!1,minFilter:Ct,magFilter:Ct},o=(u,f,d=r)=>new nn(Math.max(2,Math.round(u)),Math.max(2,Math.round(f)),d),a=o(e,t,{type:s,samples:n.msaa,minFilter:Ct,magFilter:Ct});a.depthTexture=new li(a.width,a.height,Hn),a.depthTexture.format=Zn,this.rt.main=a,this.rt.mb=o(e,t),this.rt.ldr=o(e,t,{depthBuffer:!1,minFilter:Ct,magFilter:Ct}),this.b=[],this.c=[];let l=e/2,c=t/2,h=n.lvl===0?4:5;for(let u=0;u<h;u++)this.b.push(o(l,c)),u<h-1&&this.c.push(o(l,c)),l/=2,c/=2;n.rays&&(this.rt.ray=o(e/4,t/4),this.rt.ray2=o(e/4,t/4)),this.w=a.width,this.h=a.height,this.Q=n,this.mb?.dispose(),this.mb=this.M(`uniform sampler2D t,d; uniform mat4 iVP,pVP; uniform float str,edge; uniform vec2 px,ctr; varying vec2 vU; float h(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
      void main(){ vec4 c=TL(t,vU); float z=TL(d,vU).r; vec4 p=iVP*vec4(vec3(vU,z)*2.-1.,1.); p/=p.w; vec4 q=pVP*p; vec2 o=q.xy/q.w*.5+.5; vec2 v=(vU-o)*str; float r=length((vU-ctr)*vec2(1.,.8)); v+=(vU-ctr)*edge*smoothstep(.30,.85,r); 
        float l=length(v); float mx=.075; if(l>mx)v*=mx/l; v*=c.a; if(l*c.a<px.x*.7){gl_FragColor=vec4(min(c.rgb,vec3(30.)),c.a);return;} float j=h(gl_FragCoord.xy)-.5; vec3 a=min(c.rgb,vec3(30.)); float w=1.; for(int i=0;i<N;i++){ float f=(float(i)+.5+j)/float(N)-.5; vec4 s=TL(t,clamp(vU+v*f,0.,1.)); float k=mix(.02,1.,smoothstep(.0,.6,s.a)); a+=min(s.rgb,vec3(12.))*k; w+=k; } gl_FragColor=vec4(a/w,c.a); }`,this.u,{N:n.mb}),this.first=!0}dispose(){for(let e in this.rt)this.rt[e]?.dispose();for(let e of[...this.b||[],...this.c||[]])e.dispose();this.rt={}}pass(e,t){this.quad.material=e,this.r.setRenderTarget(t),this.r.render(this.sc,this.cam)}render(e,t){let n=this.r,s=this.rt,r=this.w,o=this.h,a=new Ye().multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse);(this.first||t.cut)&&(this.pVP.copy(a),this.first=!1);let l=this.u;l.t.value=s.main.texture,l.d.value=s.main.depthTexture,l.iVP.value.copy(a).invert(),l.pVP.value.copy(this.pVP),l.str.value=t.shutter,l.edge.value=t.edge,l.px.value.set(1/r,1/o),l.ctr.value.set(.5,t.cy??.5),this.pass(this.mb,s.mb),this.pVP.copy(a);let c=this.pre.uniforms;c.t.value=s.mb.texture,c.px.value.set(1/r,1/o),c.th.value=t.th,this.pass(this.pre,this.b[0]);for(let f=1;f<this.b.length;f++){let d=this.b[f-1];this.dn.uniforms.t.value=d.texture,this.dn.uniforms.px.value.set(1/d.width,1/d.height),this.pass(this.dn,this.b[f])}let h=this.b[this.b.length-1];for(let f=this.b.length-2;f>=0;f--){let d=this.up.uniforms;d.t.value=h.texture,d.b.value=this.b[f].texture,d.px.value.set(.5/h.width,.5/h.height),d.w.value=1.1,this.pass(this.up,this.c[f]),h=this.c[f]}let u=this.fin.uniforms;if(u.ryS.value=0,s.ray&&t.sun&&t.rays>0){let f=this.ray.uniforms;f.t.value=s.main.texture,f.d.value=s.main.depthTexture,f.sun.value.copy(t.sun),f.asp.value=r/o,this.pass(this.ray,s.ray),this.rb.uniforms.t.value=s.ray.texture,this.rb.uniforms.px.value.set(1/s.ray.width,1/s.ray.height),this.pass(this.rb,s.ray2),u.ry.value=s.ray2.texture,u.ryS.value=t.rays}else u.ry.value=this.b[0].texture;u.t.value=s.mb.texture,u.dz.value=s.main.depthTexture,u.bl.value=h.texture,u.asp.value=r/o,u.flS.value=t.flare,t.sun&&u.sun.value.copy(t.sun);for(let f of["exp0","blS","sat","con","vig","drp","hit","fade","spd","dcut"])t[f]!==void 0&&(u[f].value=t[f]);t.lift&&u.lift.value.set(...t.lift),t.gain&&u.gain.value.set(...t.gain),this.pass(this.fin,s.ldr),this.out.uniforms.t.value=s.ldr.texture,this.out.uniforms.px.value.set(1/r,1/o),this.out.uniforms.shp.value=t.shp??.14,this.pass(this.out,null)}};var bc=class{constructor(e,t,n,s){this.max=t.parts,this.n=0,this.i=0;let r=this.max;this.p=new Float32Array(r*4),this.c=new Float32Array(r*4),this.e=new Float32Array(r*4),this.v=new Float32Array(r*3),this.l=new Float32Array(r*2),this.g=new Float32Array(r*4);let o=on(256,256,(c,h)=>{let u=c.createImageData(h,h),f=Ki(3),d=[];for(let p=0;p<46;p++){let v=f()*6.28,m=Math.sqrt(f())*.6;d.push([Math.cos(v)*m,Math.sin(v)*m,.1+f()*.24,f()*.6+.4])}for(let p=0;p<h;p++)for(let v=0;v<h;v++){let m=v/h*2-1,g=p/h*2-1,_=0,b=0;for(let S of d){let L=Math.hypot(m-S[0],g-S[1])/S[2];if(L<1.6){let R=Math.exp(-L*L*2.2)*S[3];_+=R,b+=R*(S[1]*-.8+.5)}}let y=Math.hypot(m,g),E=(1-Math.exp(-_*1.25))*Ue((1-y)*3,0,1),M=(p*h+v)*4,x=Ue(.62+.38*(_>0?b/_:0),0,1)*255;u.data[M]=u.data[M+1]=u.data[M+2]=x,u.data[M+3]=E*255}c.putImageData(u,0,0)},{srgb:!1}),a=new Mi,l=new Yt(1,1);a.index=l.index,a.setAttribute("position",l.attributes.position),this.aP=new Pt(this.p,4),this.aC=new Pt(this.c,4),this.aE=new Pt(this.e,4);for(let[c,h]of[["aP",this.aP],["aC",this.aC],["aE",this.aE]])h.setUsage(Gn),a.setAttribute(c,h);if(a.instanceCount=r,this.mat=gn(new Dt({uniforms:{...nt,t:{value:o}},depthWrite:!1,vertexShader:`attribute vec4 aP,aC,aE; varying vec2 vU; varying vec4 vC; varying vec3 vW; varying float vK; void main(){ vK=aE.w; vC=aC; if(aC.a<=.001){ gl_Position=vec4(2.,2.,2.,1.); return; } vU=position.xy+.5; vec4 p=viewMatrix*vec4(aP.xyz,1.); float a=aE.x; vec2 o=mat2(cos(a),-sin(a),sin(a),cos(a))*position.xy*aP.w; 
        if(aE.w>1.5){ vec3 vv=mat3(viewMatrix)*vec3(aE.y,0.,aE.z); vec2 d=normalize(vv.xy+1e-4); o=position.x*aP.w*vec2(-d.y,d.x)*.5+position.y*aP.w*d*(1.+length(vv.xy)*.12); }
        p.xy+=o; vW=aP.xyz+vec3(0.,position.y*aP.w,0.); vC.a*=smoothstep(1.6,6.5,-p.z); gl_Position=projectionMatrix*p; }`,fragmentShader:`uniform sampler2D t; uniform vec3 uSunCol,uAmb; varying vec2 vU; varying vec4 vC; varying vec3 vW; varying float vK; ${Gs}
        void main(){ if(vK>.5){ float d=length(vU-.5)*2.; if(vK<1.5&&d*(1.+.35*sin(atan(vU.y-.5,vU.x-.5)*3.+vC.a*9.+vW.x))>.85) discard; vec3 c=vC.rgb; if(vK<1.5) c*=(uAmb*.8+uSunCol*.05)*(.6+.6*vU.y); gl_FragColor=vec4(applyFog(c,vW,cameraPosition),vC.a*(vK>1.5?smoothstep(1.,.2,d):1.)); return; }
          vec4 s=texture2D(t,vU); vec3 V=normalize(vW-cameraPosition); float cs=cloudShadow(vW); float f=pow(max(dot(V,uSunDir),0.),4.); vec3 L=uAmb*1.0+uSunCol*cs*(.16+.65*f); gl_FragColor=vec4(applyFog(vC.rgb*L*(.55+.6*s.r),vW,cameraPosition),s.a*vC.a); }`})),this.m=new tt(a,this.mat),this.m.frustumCulled=!1,this.m.renderOrder=12,e.add(this.m),t.rainN&&n.rain>0){let c=Math.round(t.rainN*n.rain),h=Ki(1),u=new Mi;u.index=l.index,u.setAttribute("position",l.attributes.position);let f=new Float32Array(c*4);for(let v=0;v<c*4;v++)f[v]=h();u.setAttribute("aR",new Pt(f,4)),u.instanceCount=c,this.uV={value:new O};let d=gn(new Dt({uniforms:{...nt,uV:this.uV},depthWrite:!1,side:2,vertexShader:"attribute vec4 aR; uniform vec3 uV; uniform float uTime; varying float vA; varying vec2 vU; void main(){ vec3 B=vec3(26.,14.,26.); vec3 p=aR.xyz*B; p.y-=uTime*(17.+aR.w*6.); p.x+=uTime*2.2; vec3 c=cameraPosition; p=mod(p-c+B*.5,B)-B*.5+c; vec3 vel=vec3(2.2,-(17.+aR.w*6.),0.)-uV*.55; vec3 dir=normalize(vel); float len=length(vel)*.017; vec3 e=normalize(cross(dir,p-c)); float d=length(p-c); vec3 w=p+dir*position.y*len+e*position.x*(.0035+d*.0006); vA=smoothstep(.9,3.,d)*smoothstep(13.,7.,d); vU=position.xy; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }",fragmentShader:"uniform vec3 uAmb,uSunCol; uniform float uNight; varying float vA; varying vec2 vU; void main(){ gl_FragColor=vec4(uAmb*1.5+vec3(.05)+vec3(.30,.24,.18)*uNight,vA*.30*(1.-abs(vU.x*2.))*(1.-abs(vU.y*2.))); }"})),p=new tt(u,d);p.frustumCulled=!1,p.renderOrder=14,e.add(p),this.rain=p}this.sk={n:t.lvl>1?900:420,i:0};{let c=this.sk.n,h=new wt;this.sk.p=new Float32Array(c*12),this.sk.a=new Float32Array(c*4),h.setAttribute("position",new yt(this.sk.p,3).setUsage(Gn)),h.setAttribute("aA",new yt(this.sk.a,1).setUsage(Gn));let u=[];for(let d=0;d<c;d++){let p=d*4;u.push(p,p+1,p+2,p+2,p+1,p+3)}h.setIndex(u),this.sk.g=h;let f=new tt(h,gn(new Dt({depthWrite:!1,side:2,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,uniforms:{c:{value:n.gravel?new Oe(.05,.03,.018):new Oe(.008,.008,.009)}},vertexShader:"attribute float aA; varying float vA; void main(){vA=aA;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:"uniform vec3 c; varying float vA; void main(){gl_FragColor=vec4(c,vA);}"})));f.frustumCulled=!1,f.renderOrder=1,e.add(f),this.sk.last={}}if(this.trails=null,n.trails){let u=new wt,f=new Float32Array(336*6),d=new Float32Array(336*2);u.setAttribute("position",new yt(f,3).setUsage(Gn)),u.setAttribute("aA",new yt(d,1).setUsage(Gn));let p=[];for(let m=0;m<24;m++)for(let g=0;g<13;g++){let _=(m*14+g)*2;p.push(_,_+1,_+2,_+2,_+1,_+3)}u.setIndex(p);let v=new tt(u,gn(new Dt({depthWrite:!1,side:2,vertexShader:"attribute float aA; varying float vA; void main(){vA=aA*smoothstep(5.,20.,length(cameraPosition-position));gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:"varying float vA; void main(){gl_FragColor=vec4(vec3(1.,.05,.03)*vA*vA*2.6,1.);}"}),!0));v.frustumCulled=!1,v.renderOrder=9,v.layers.enable(1),e.add(v),this.trails={p:f,a:d,g:u,S:14,h:Array.from({length:12},()=>[])}}if(this.beams=null,n.beams){let h=new zn(.1,2.5,17,14,1,!0);h.translate(0,-8.5,0),h.rotateX(-Math.PI/2),this.bm=new Ln(h,gn(new Dt({uniforms:{...nt,uB:{value:n.beams}},depthWrite:!1,side:2,vertexShader:"varying float vZ; varying vec3 vN; varying vec3 vP; void main(){ vZ=position.z/17.; mat4 m=modelMatrix*instanceMatrix; vec4 w=m*vec4(position,1.); vN=normalize(mat3(m)*normal); vP=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:"uniform float uB,uTime; uniform sampler2D uNoise; varying float vZ; varying vec3 vN; varying vec3 vP; void main(){ vec3 V=normalize(cameraPosition-vP); float e=abs(dot(V,normalize(vN))); float n=texture2D(uNoise,vP.xz*.05+vec2(uTime*.06,vP.y*.1)).g; float d=length(cameraPosition-vP); gl_FragColor=vec4(vec3(1.,.95,.85)*uB*pow(max(e,1e-3),1.6)*pow(clamp(1.-vZ,0.,1.),1.7)*(.35+n)*smoothstep(1.5,7.,d),1.); }"}),!0),24),this.bm.frustumCulled=!1,this.bm.renderOrder=11,e.add(this.bm),this.beams=!0;let u=new Yt(1,1);u.rotateX(-Math.PI/2);let f=on(128,256,(d,p,v)=>{let m=d.createImageData(p,v);for(let g=0;g<v;g++)for(let _=0;_<p;_++){let b=1-g/v,y=(_/p-.5)*2,E=.18+.75*b,M=Math.exp(-Math.pow((Math.abs(y)-E*.35)/(E*.42),2))*Math.pow(1-b,.9)*Ue(b*9,0,1);M*=Ue((1-Math.abs(y))*5,0,1);let x=(g*p+_)*4;m.data[x]=m.data[x+1]=m.data[x+2]=M*255,m.data[x+3]=255}d.putImageData(m,0,0)},{srgb:!1});this.pool=new Ln(u,gn(new kt({map:f,color:new Oe(.3,.28,.24),depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}),!0),12),this.pool.frustumCulled=!1,this.pool.renderOrder=2,e.add(this.pool)}{let h=new Mi;h.index=l.index,h.setAttribute("position",l.attributes.position),this.gp=new Pt(new Float32Array(192),4),this.gc=new Pt(new Float32Array(144),3),this.gp.setUsage(Gn),this.gc.setUsage(Gn),h.setAttribute("aP",this.gp),h.setAttribute("aC",this.gc);let u=new tt(h,gn(new Dt({uniforms:{t:{value:s}},depthWrite:!1,vertexShader:"attribute vec4 aP; attribute vec3 aC; varying vec2 vU; varying vec3 vC; void main(){vU=position.xy+.5;vC=aC;vec4 p=viewMatrix*vec4(aP.xyz,1.);p.xy+=position.xy*aP.w;p.z+=.25;gl_Position=projectionMatrix*p;}",fragmentShader:"uniform sampler2D t; varying vec2 vU; varying vec3 vC; void main(){gl_FragColor=vec4(vC*texture2D(t,vU).r,1.);}"}),!0));u.frustumCulled=!1,u.renderOrder=13,u.layers.enable(1),u.layers.enable(2),e.add(u)}this.mt=new Ye,this.m2=new Ye,this.v1=new O,this.v2=new O}spawn(e,t,n,s,r,o,a,l,c,h,u,f,d,p=0,v=0,m=1.5){let g=this.i;this.i=(g+1)%this.max,this.p.set([e,t,n,a],g*4),this.c.set([h,u,f,d],g*4),this.e.set([Math.random()*6.28,s,o,p],g*4),this.v.set([s,r,o],g*3),this.l.set([c,c],g*2),this.g.set([l,d,v,m],g*4)}step(e,t){let{p:n,c:s,e:r,v:o,l:a,g:l}=this;for(let c=0;c<this.max;c++){if(a[c*2]<=0){s[c*4+3]!==0&&(s[c*4+3]=0);continue}a[c*2]-=e;let h=Math.max(0,a[c*2]/a[c*2+1]),u=c*3,f=c*4,d=Math.exp(-l[f+3]*e);o[u]*=d,o[u+2]*=d,o[u+1]=o[u+1]*d-l[f+2]*e,n[f]+=o[u]*e,n[f+1]+=o[u+1]*e,n[f+2]+=o[u+2]*e,r[f+3]>0&&n[f+1]<t+.03&&(n[f+1]=t+.03,o[u+1]*=-.38,o[u]*=.6,o[u+2]*=.6),n[f+3]+=l[f]*e,s[f+3]=a[c*2]<=0?0:l[f+1]*(r[f+3]>0?Math.min(1,h*4):h*Math.min(1,(1-h)*9+.25)),r[f]+=e*.35*(c%2?1:-1)}this.aP.needsUpdate=this.aC.needsUpdate=this.aE.needsUpdate=!0}skid(e,t,n,s,r,o,a,l){let c=this.sk,h=c.last[e],u=[t-r*a,n+.015,s-o*a,t+r*a,n+.015,s+o*a];if(h&&l>0){let f=Math.hypot(h[0]-u[0],h[2]-u[2]);if(f<.55)return;if(f<4){let d=c.i*12;c.p.set(h.slice(0,6),d),c.p.set(u,d+6),c.a.set([h[6],h[6],l,l],c.i*4),c.i=(c.i+1)%c.n,c.g.attributes.position.needsUpdate=c.g.attributes.aA.needsUpdate=!0}}c.last[e]=l>0?[...u,l]:null}cars(e,t,n,s){let r=this.v1,o=this.gp.array,a=this.gc.array,l=0,c=this.trails;e.forEach((h,u)=>{let f=[[.62,.66,2.22,1],[-.62,.66,2.22,1],[.56,.9,-1.97,0],[-.56,.9,-1.97,0]];for(let d of f){r.set(d[0],d[1],d[2]).applyMatrix4(h.mat);let p=r.clone().sub(n),v=p.length();p.multiplyScalar(1/v);let m=h.mat.elements,g=(m[8]*p.x+m[9]*p.y+m[10]*p.z)*(d[3]?-1:1),_=Ue(g*1.4,0,1);s&&h.isP&&(_=0);let b=Ue(v*.1+.35,0,1.6),y=t.lights*_*_;if(o.set([r.x,r.y,r.z,d[3]?(1.3+.75*b)*(t.lights>.6?1:.7):.62+.34*b],l*4),d[3])a.set([1.8*y,1.65*y,1.35*y],l*3);else{let E=(.3*t.lights+h.brake*.62)*_*_;a.set([1.3*E,.05*E,.02*E],l*3)}l++}if(this.beams){for(let d of[0,1])this.mt.makeTranslation(d?.62:-.62,.66,2.2),this.m2.multiplyMatrices(h.mat,this.mt),this.bm.setMatrixAt(u*2+d,this.m2);this.mt.makeScale(9,1,26).setPosition(0,.03,15.5),this.m2.multiplyMatrices(h.mat,this.mt),this.pool.setMatrixAt(u,this.m2)}if(c){let d=c.h[u],p=r.set(.56,.88,-1.95).applyMatrix4(h.mat).toArray(),v=r.set(-.56,.88,-1.95).applyMatrix4(h.mat).toArray();(!d.length||Math.hypot(d[0][0][0]-p[0],d[0][0][2]-p[2])>1.3)&&(d.unshift([p,v]),d.length>c.S-1&&d.pop()),d.length>1&&Math.hypot(d[0][0][0]-d[1][0][0],d[0][0][2]-d[1][0][2])>30&&(d.length=1);for(let m=0;m<2;m++)for(let g=0;g<c.S;g++){let _=g===0?m?v:p:(d[Math.min(g-1,d.length-1)]||[p,v])[m],b=((u*2+m)*c.S+g)*2;c.p.set([_[0],_[1]-.022,_[2],_[0],_[1]+.022,_[2]],b*3),c.a[b]=c.a[b+1]=h.isP?0:Math.pow(1-g/(c.S-1),1.3)*(h.v>12?1:h.v/12)}}}),this.gp.needsUpdate=this.gc.needsUpdate=!0,this.beams&&(this.bm.instanceMatrix.needsUpdate=this.pool.instanceMatrix.needsUpdate=!0),c&&(c.g.attributes.position.needsUpdate=c.g.attributes.aA.needsUpdate=!0)}};var Sc=class{constructor(){this.on=!0,this.c=null}start(){if(this.c){this.c.resume?.();return}let e=window.AudioContext||window.webkitAudioContext;if(!e)return;let t=this.c=new e;this.out=t.createDynamicsCompressor(),this.vol=t.createGain(),this.vol.gain.value=this.on?.55:0,this.out.connect(this.vol).connect(t.destination);let n=t.createBuffer(1,t.sampleRate*2,t.sampleRate),s=n.getChannelData(0);for(let a=0;a<s.length;a++)s[a]=Math.random()*2-1;this.nb=n;let r=a=>{let l=t.createGain();l.gain.value=0;let c=t.createBiquadFilter();c.type="lowpass",c.frequency.value=900,c.Q.value=1.2;let h=t.createWaveShaper(),u=new Float32Array(512);for(let d=0;d<512;d++){let p=d/256-1;u[d]=Math.tanh(p*2.6)}h.curve=u;let f=[[.5,"sawtooth",.42],[1,"sawtooth",.34],[1.5,"square",.1],[2,"sawtooth",.16],[3.02,"triangle",.12]].map(([d,p,v])=>{let m=t.createOscillator();m.type=p;let g=t.createGain();return g.gain.value=v,m.connect(g).connect(h),m.start(),[m,d]});return h.connect(c).connect(l).connect(this.out),{g:l,f:c,o:f}};this.e=r(),this.r=r();let o=(a,l,c)=>{let h=t.createBufferSource();h.buffer=n,h.loop=!0;let u=t.createBiquadFilter();u.type=a,u.frequency.value=l,u.Q.value=c;let f=t.createGain();return f.gain.value=0,h.connect(u).connect(f).connect(this.out),h.start(0,Math.random()),{f:u,g:f}};this.tyre=o("bandpass",900,3),this.wind=o("bandpass",500,.5),this.rain=o("highpass",2500,.4),this.nitro=o("bandpass",1800,.8),this.road=o("lowpass",180,.7)}set(e,t,n=.06){e.setTargetAtTime(t,this.c.currentTime,n)}upd(e){if(!this.c)return;let t=e.rpm/60*2.5*.5+18;for(let[s,r]of this.e.o)this.set(s.frequency,t*r,.025);this.set(this.e.f.frequency,(e.inside?520:900)+e.thr*(e.inside?1500:3200)+e.rpm*.18),this.set(this.e.g.gain,e.active?(.1+.14*e.thr)*(e.inside?1.1:1):0);let n=e.rv/60*2.5*.5*110+30;for(let[s,r]of this.r.o)this.set(s.frequency,n*r,.08);this.set(this.r.f.frequency,700+1400*e.rn),this.set(this.r.g.gain,e.active?.09*e.rn:0),this.set(this.tyre.g.gain,e.active?Ue(e.slip,0,1)*(e.gravel?.05:.13):0),this.set(this.tyre.f.frequency,e.gravel?420:760+e.slip*420),this.set(this.wind.g.gain,e.active?e.v/80*.07:0),this.set(this.wind.f.frequency,350+e.v*9),this.set(this.rain.g.gain,e.active||e.menu?e.rain*.035:0),this.set(this.nitro.g.gain,e.nitro?.12:0),this.set(this.road.g.gain,e.active?e.rough*.5+e.v/80*.06:0)}beep(e,t=.16,n=.22){if(!this.c)return;let s=this.c,r=s.createOscillator(),o=s.createGain();r.frequency.value=e,r.type="triangle",o.gain.setValueAtTime(n,s.currentTime),o.gain.exponentialRampToValueAtTime(.001,s.currentTime+t),r.connect(o).connect(this.out),r.start(),r.stop(s.currentTime+t)}hit(e){if(!this.c)return;let t=this.c,n=t.createBufferSource();n.buffer=this.nb;let s=t.createBiquadFilter();s.type="lowpass",s.frequency.value=260+e*1100;let r=t.createGain();r.gain.setValueAtTime(Ue(e,.1,1)*.9,t.currentTime),r.gain.exponentialRampToValueAtTime(.001,t.currentTime+.38),n.connect(s).connect(r).connect(this.out),n.start(0,Math.random(),.4)}toggle(){return this.on=!this.on,this.c&&this.set(this.vol.gain,this.on?.55:0,.02),this.on}};var Jp=[0,17,27,38,50,63,77,92];function na(i,e){return Ue(1400+7300*i/Jp[e],1500,8900)}var wc=class{constructor(e,t){this.t=e,this.m=t,this.q={}}place(e,t){let n=this.t.at(e,t,this.q);return this.x=n.x,this.z=n.z,this.h=Math.atan2(n.tx,n.tz),this.vx=this.vz=0,this.v=0,this.vl=0,this.r=0,this.st=0,this.loc=this.t.locate(this.x,this.z),this.prog=e,this.lastS=this.loc.s,this.gear=1,this.nitro=.35,this.drift=0,this.dscore=0,this.off=!1,this.rough=0,this.hitT=9,this.shake=0,this.spin=0,this.thr=this.brk=0,this.nOn=!1,this.wrong=0,this.slip=0,this.pitch=this.roll=0,this.ax=0,this.alat=0,this.ghost=0,this}step(e,t,n){let s=this.m,r=this.t,o=Math.sin(this.h),a=Math.cos(this.h),l=this.vx*o+this.vz*a,c=this.vx*a-this.vz*o;this.thr=n?t.gas:0,this.brk=t.brake;let h=Ue(t.steer,-1,1),u=Math.abs(h)>Math.abs(this.st)&&h*this.st>=0?t.analog?11:4.6-2*Ue(l/75,0,1):9;this.st=pn(this.st,h,u,e),this.nOn=!!(t.nitro&&this.nitro>0&&n&&l>4&&this.thr>.1),this.nOn&&(this.nitro=Math.max(0,this.nitro-e*.215));let f=Math.abs(this.loc.d)-r.W,d=f>0&&f<1.2;this.off=f>1.4;let p=(this.off?s.grip*.58:s.grip)*(1+Ue(l/80,0,1)*s.aero),v=0,m=this.nOn?1.62:1;this.thr>0&&(v+=this.thr*Math.min(s.acc*m,s.pow*m/Math.max(l,6)));let g=s.top*(this.nOn?1.13:1);v*=Ue((g-l)/7,0,1),v-=9e-4*l*l*(this.nOn?.6:1)+.25+(this.thr<.05?1.6:0),this.off&&(v-=Ue(l*.16,0,s.gravel?1.5:7.5)),this.brk>0&&(l>.8?v-=this.brk*s.brake*(this.off?.55:1):n&&(v-=this.brk*4.5*Ue((9+l)/6,0,1))),l<.3&&v<0&&this.brk<.05&&(v=(l>0,-l*3));let _=Math.abs(l),b=1/Ht(6.2,13,Ue(_/60,0,1)),y=this.st*Math.min(b,p*1.1/Math.max(_*_,18));this.brk>.25&&_>15&&Math.abs(this.st)>.45||s.slide&&_>11&&Math.abs(this.st)>.72&&(this.thr>.5||this.brk>.2)?this.drift=Math.min(1,this.drift+e*(s.slide?3.2:2.6)):this.drift=Math.max(0,this.drift-e*(Math.abs(this.st)>.3&&this.thr>.3?.55:2.2));let M=y*l*(1+this.drift*.62);this.r=pn(this.r,M,Ht(11,5.5,this.drift),e);let x=p*Ht(1.28,.7,this.drift),S=-c*Ht(13,4.2,this.drift),L=Ue(S,-x,x);c+=L*e;let R=Math.atan2(c,Math.max(_,1));Math.abs(R)>.62&&(this.r*=1-e*4.5),this.slip=_>5?Math.abs(R):0,this.drift>.3&&_>12&&(v-=Math.abs(Math.sin(R))*3.2),l+=v*e,l=Math.max(l,-9),this.ax=pn(this.ax,v,8,e),this.alat=pn(this.alat,this.r*l,8,e),this.vx=o*l+a*c,this.vz=a*l-o*c,this.h+=this.r*e,this.x+=this.vx*e,this.z+=this.vz*e,this.v=l,this.vl=c,this.spin+=l*e/.384,this.loc=r.locate(this.x,this.z,this.loc.i);let z=this.loc,F=r.W,P=(z.d>0?r.bl:r.br)[z.i]+F-1.02;this.hitT+=e;let Y=null;if(Math.abs(z.d)>P){let V=Math.sign(z.d),C=r.tz[z.i]*V,B=-r.tx[z.i]*V,q=Math.abs(z.d)-P;this.x-=C*q,this.z-=B*q;let ee=this.vx*C+this.vz*B;if(ee>0){let ne=Ue(ee/13,0,1);this.vx-=C*ee*1.28,this.vz-=B*ee*1.28;let we=1-.52*ne-.004;this.vx*=we,this.vz*=we;let oe=Math.atan2(r.tx[z.i],r.tz[z.i])-this.h;for(;oe>Math.PI;)oe-=6.28318;for(;oe<-Math.PI;)oe+=6.28318;Math.abs(oe)<1.6&&(this.h+=oe*Ue(.1+ne*.5,0,.6)),this.r*=.4,this.drift*=.4,ee>1.6&&(Y={type:"wall",v:ne,x:this.x+C,z:this.z+B},this.hitT=0,this.shake=Math.max(this.shake,ne*1.1+.15))}z.d=V*P}let $=z.s-this.lastS;$>r.L/2&&($-=r.L),$<-r.L/2&&($+=r.L),this.prog+=$,this.lastS=z.s;let J=this.vx*r.tx[z.i]+this.vz*r.tz[z.i];if(this.wrong=J<-3?this.wrong+e:0,this.rough=(this.off?1:d?.65:s.gravel?.42:.04)*Ue(_/22,0,1),this.shake=pn(this.shake,0,4.5,e),this.gain=0,this.slip>.13&&_>14&&!this.off&&this.hitT>.6){let V=Ue(this.slip/.45,0,1);this.gain=e*(.05+.13*V),this.nitro=Math.min(1,this.nitro+this.gain),this.dscore+=e*V*60}return l<1&&this.brk>0&&l<-.3?this.gear=0:(this.gear===0&&(this.gear=1),na(_,this.gear)>8450&&this.gear<7?this.gear++:this.gear>1&&_<Jp[this.gear-1]*.7&&this.gear--),Y}reset(){let e=this.loc.s,t=this.prog,n=this.t.at(e,Ue(this.loc.d,-3,3),{});this.x=n.x,this.z=n.z,this.h=Math.atan2(n.tx,n.tz),this.vx=n.tx*8,this.vz=n.tz*8,this.r=0,this.drift=0,this.loc=this.t.locate(n.x,n.z),this.lastS=this.loc.s,this.prog=t,this.ghost=2}},Tc=class{constructor(e,t,n,s){this.t=e,this.i=n,this.sk=Ht(.955,.845,n/(s-1))+n%3*.006,this.q={},this.m=t}place(e,t){return this.prog=e,this.d=t,this.dv=0,this.v=0,this.off=t,this.brk=0,this.spin=0,this.hd=0,this.bump=0,this.yaw=0,this.pd=1e9,this.cd=0,this.fin=0,this.upd(0),this}step(e,t,n,s,r){let o=this.t,a=o.N,l=(this.prog%o.L+o.L)%o.L,c=Math.floor(l/o.ds)%a,h=r[(c+2)%a]*this.sk,u=s.prog-this.prog;h*=1+Ue(u/420,-.075,.05),this.bump=Math.max(0,this.bump-e),this.bump>0&&(h*=.82);let f=o.line[(c+5)%a]*.82+Math.sin(this.i*2.4)*.7,d=99;for(let _ of n){if(_===this)continue;let b=_.prog-this.prog;if(b>0&&b<26&&Math.abs(_.d-this.d)<2.3){if(_.v<this.v+3||b<9){let y=Math.abs(this.d-_.d)>.8?Math.sign(this.d-_.d):_.d>0?-1:1,E=_.d+y*2.9;Math.abs(E)>o.W-1.25&&(E=_.d-y*2.9),f=Ht(f,E,Bt(26,7,b)),b<8.5&&Math.abs(_.d-this.d)<1.9&&(d=Math.min(d,_.v-(8.5-b)*.7))}}else Math.abs(b)<=6&&Math.abs(_.d-this.d)<2.9&&(f=_.d+Math.sign(this.d-_.d||1)*3)}f=Ue(f,-o.W+1.25,o.W-1.25),h=Math.min(h,Math.max(d,4));let p=t?h>this.v?Math.min(this.m.acc*1,this.m.pow/Math.max(this.v,7))*(this.v<h-1?1:.4):-Math.min(this.m.brake*1.05,(this.v-h)*4):-this.v*3;this.brk=pn(this.brk,p<-3.5?1:0,14,e),this.v=Math.max(0,this.v+p*e);let v=this.d;this.dv=pn(this.dv,Ue((f-this.d)*1.4,-3.6,3.6)*Ue(this.v/16,0,1),4.5,e),this.d+=this.dv*e;let m=o.W+1;Math.abs(this.d)>m&&(this.d=Math.sign(this.d)*m,this.dv*=-.3);let g=o.smK[c];this.prog+=this.v*e/(1-Ue(g*this.d,-.3,.3)),this.spin+=this.v*e/.384,this.hd=pn(this.hd,Math.atan2(this.dv,Math.max(this.v,7)),9,e),this.yaw=pn(this.yaw,0,3,e),this.ax=p,this.upd(e)}upd(){let e=this.t.at(this.prog,this.d,this.q);this.x=e.x,this.z=e.z,this.h=Math.atan2(e.tx,e.tz)+this.hd+this.yaw+(this.m.slide?-Ue(e.k*7,-.22,.22)*0+Ue(e.k*6,-.2,.2):0),this.y=e.y,this.ty=e.ty,this.k=e.k,this.vx=e.tx*this.v+e.tz*this.dv,this.vz=e.tz*this.v-e.tx*this.dv}};function $p(i,e){if(i.ghost>0)return null;let t=e.x-i.x,n=e.z-i.z;if(t*t+n*n>30)return null;let s=null;for(let f of[1.12,0,-1.12])for(let d of[1.12,0,-1.12]){let p=i.x+Math.sin(i.h)*f*1.12,v=i.z+Math.cos(i.h)*f*1.12,m=e.x+Math.sin(e.h)*d*1.12,g=e.z+Math.cos(e.h)*d*1.12,_=m-p,b=g-v,y=Math.hypot(_,b);y<2.06&&(!s||y<s.d)&&(s={d:y,nx:_/(y||1),nz:b/(y||1),x:(p+m)/2,z:(v+g)/2})}if(!s)return null;let{nx:r,nz:o,d:a}=s,l=2.06-a;i.x-=r*l*.6,i.z-=o*l*.6;let c=r*e.q.tz-o*e.q.tx,h=r*e.q.tx+o*e.q.tz;e.d+=c*l*.5;let u=(i.vx-e.vx)*r+(i.vz-e.vz)*o;if(u>0){let f=u*.62;i.vx-=r*f,i.vz-=o*f;let d=1-Ue(u/26,0,.35);return i.vx*=d,i.vz*=d,e.v=Math.max(0,e.v+h*f*.8),e.dv+=c*f*.9,e.yaw+=Ue(c*h*-u*.03,-.25,.25),e.bump=.9,u>1.2&&(i.shake=Math.max(i.shake,Ue(u/12,.12,1)),i.hitT=0),{type:"car",v:Ue(u/13,0,1),x:s.x,z:s.z,rv:u}}return{type:"touch",v:0,rv:0,x:s.x,z:s.z}}var qe=i=>document.getElementById(i),Un=(i=0,e=0,t=0)=>new O(i,e,t),hi=3,gs=12,Ii=i=>i==null||!isFinite(i)?"\u2013":Math.floor(i/60)+":"+(i%60).toFixed(3).padStart(6,"0"),Pi={get(i,e){try{return JSON.parse(localStorage.getItem("petla_"+i))??e}catch{return e}},set(i,e){try{localStorage.setItem("petla_"+i,JSON.stringify(e))}catch{}}},ef=matchMedia("(pointer:coarse)").matches||navigator.maxTouchPoints>1&&/iPhone|iPad|Android/i.test(navigator.userAgent),At,ra,ei=new Sc;try{At=new hc({canvas:qe("c"),antialias:!1,alpha:!1,powerPreference:"high-performance",stencil:!1})}catch(i){throw qe("err").hidden=!1,qe("errT").textContent="Ta przegl\u0105darka nie obs\u0142uguje WebGL 2. Zaktualizuj j\u0105 albo w\u0142\u0105cz przyspieszenie sprz\u0119towe.",i}At.shadowMap.enabled=!0;At.shadowMap.type=Os;At.toneMapping=Jn;At.autoClear=!0;At.info.autoReset=!1;nt.uNoise.value=Up();ra=new Mc(At);var ms=(()=>{let i=At.getContext(),e=i.getExtension("WEBGL_debug_renderer_info");return e?String(i.getParameter(e.UNMASKED_RENDERER_WEBGL)):""})();function l1(){let i=navigator.deviceMemory||4,e=navigator.hardwareConcurrency||4;return ef?/Apple/.test(ms)||/Adreno \(TM\) [78]\d\d|Mali-G7[1-9]|Immortalis|Xclipse/.test(ms)?1:0:/RTX|RX (6|7|9)\d{3}|Apple M[2-9]|Arc/i.test(ms)?3:/GTX 1[0-6]|GTX 9[78]|RX 5|Apple/i.test(ms)?2:/SwiftShader|llvmpipe|Basic Render/i.test(ms)?0:/Intel|MX\d|GT \d|Radeon\(TM\) Graphics|Vega/i.test(ms)?e>=8&&/Iris|Xe|Vega|Radeon/i.test(ms)?1:0:i>=8&&e>=8?2:1}var Ze={mode:Pi.get("mode","zloto"),color:Pi.get("color",0),q:Pi.get("q",null)??l1(),auto:Pi.get("auto",!0),snd:Pi.get("snd",!0),tilt:!1,cam:0,state:"menu"};Vs[Ze.mode]||(Ze.mode="zloto");var ge=null,$u=0,Vn=1,Rc={w:0,h:0};async function c1(i,e=()=>{}){let t=++$u;kr.cv=[];let n=Vs[i],s=dc[Ze.q],r=new zi,o=async M=>{if(e(M),await new Promise(x=>setTimeout(x,0)),t!==$u){let x=new Error("przerwano");throw x.abort=!0,x}};await o(.05);let a=new pc(n.track);await o(.12),nt.uWet.value=n.wet,nt.uRain.value=n.rain,nt.uNight.value=n.night,nt.uMud.value=n.mud||0,nt.uSunDir.value.copy(n.sun).normalize(),nt.uSunCol.value.setRGB(...n.lightC).multiplyScalar(n.lightI),nt.uFogCol.value.setRGB(...n.fogC),nt.uFogSun.value.setRGB(...n.fogS),nt.uFogP.value.set(...n.fog),nt.uCloud.value.set(n.cloud[0],n.cloud[1],.13,.41),nt.uAmb.value.setRGB(...n.amb);let l=new mc;await l.load(n.sky,s.hi&&At.capabilities.maxTextureSize>=8192),await o(.25);let c=nt.uSunDir.value;if(Object.assign(l.u.uRot,{value:n.sunU-Math.atan2(c.z,c.x)/6.2831853}),l.u.uMode.value=n.skyMode,l.u.uGain.value=n.gain,l.u.uSunDisk.value=n.disk,l.u.uGround.value.setRGB(...n.ground),r.add(l.mesh),n.night){let M=Ki(4),x=(S,L,R,z,F,P)=>{let Y=new tt(new Yt(L,R),new kt({color:new Oe(...S),side:2}));Y.position.set(z,F,P),Y.lookAt(0,0,0),l.envScene.add(Y)};for(let S=0;S<9;S++)for(let L of[-1,1]){x([9,6.2,3.4],1.6,.5,L*7,8,-40+S*10);let R=M();x(R<.4?[2.6,.25,1.1]:R<.7?[.25,1.6,2.6]:[2.4,1.3,.5],4+M()*5,1.2+M()*2,L*(15+M()*4),3+M()*8,-44+S*11)}}r.environment=l.env(At),r.environmentIntensity=n.envI,await Op(a,n.track,r,s),await o(.45);let h=await zp(a,n.track,r,s);await o(.7);let u=new Fs(new Oe(...n.lightC),n.lightI);u.castShadow=!0;let f=s.shR;Object.assign(u.shadow.camera,{left:-f,right:f,top:f,bottom:-f,near:10,far:460}),u.shadow.mapSize.set(s.shadow,s.shadow),u.shadow.bias=-7e-4,u.shadow.normalBias=.035,u.shadow.radius=1.6,u.layers.enable(1),u.layers.enable(2),r.add(u,u.target);let d=null;n.spot&&(d=new Us(16773596,n.spot,110,.46,.85,.8),d.layers.enable(1),d.layers.enable(2),r.add(d,d.target));let p=await Zp(r,s,null,gs-1);await o(.85);let v=await Kp();v.root.matrixAutoUpdate=!1,v.root.visible=!1,r.add(v.root),p.uHead.value=n.lights*4.2+.8,p.uTail.value=.25+n.lights*1.5;let m=new bc(r,s,{rain:n.rain,gravel:n.phys.gravel,trails:n.trails,beams:n.beams,lights:n.lights},h.glowT);if(h.flood){h.flood.color.setRGB(...n.flood),h.floodGlow.material.uniforms.k={value:1},h.floodGlow.scale.setScalar(1),h.floodGlow.visible=n.floodG>.02;let M=h.floodGlow.geometry.attributes.aC;for(let x=0;x<M.array.length;x++)M.array[x]*=n.floodG}let g=new Jt(55,1,.3,4200),_=new Jt,b=new Jt(34,3,.5,900);_.layers.set(1),b.layers.set(2);let y={cvT:kr.cv,modeKey:i,mode:n,Q:s,qi:Ze.q,scene:r,track:a,sky:l,light:u,spot:d,cars:p,cock:v,fx:m,sc:h,cam:g,rcam:_,mcam:b};y.mrt=new nn(s.lvl>1?768:384,s.lvl>1?256:128,{type:dn}),v.mirrorMat.map=y.mrt.texture,n.wet?(y.rrt=new nn(16,16,{type:dn,samples:s.lvl>2?4:0}),nt.uRefl.value=y.rrt.texture,nt.uReflOn.value=1):(nt.uReflOn.value=0,nt.uRefl.value=nt.uNoise.value);let E=a.speedProfile(...n.prof);y.prof=E,y.player=new wc(a,n.phys),y.riv=[];for(let M=0;M<gs-1;M++)y.riv.push(new Tc(a,n.phys,M,gs-1));y.pc=Xu({num:0,liv:0,isP:!0}),y.pc.color.setHex(ta[Ze.color].c),y.rc=y.riv.map((M,x)=>{let S=Xu({num:x+1,liv:p.RIV[x][1]});return S.color.setHex(p.RIV[x][0]),S}),y.minimap=(()=>{let M=1e9,x=-1e9,S=1e9,L=-1e9,R=[];for(let F=0;F<a.N;F+=5){let P=a.x[F],Y=a.z[F];R.push([P,Y]),M=Math.min(M,P),x=Math.max(x,P),S=Math.min(S,Y),L=Math.max(L,Y)}let z=Math.max(x-M,L-S);return{pts:R,cx:(M+x)/2,cz:(S+L)/2,sp:z}})(),await o(.88);{let M=new nn(4,4,{type:dn,samples:s.msaa}),x=S=>{At.setRenderTarget(M);let L=At.compileAsync(r,S);return At.setRenderTarget(null),L};v.root.visible=!0;try{await x(g)}catch{}v.root.visible=!1,M.dispose()}return await o(.96),ge&&h1(ge),ge=y,y.pc.color.setHex(ta[Ze.color].c),Vr(!0),tf(),nf(0),g.position.set(0,3,-10),e(1),y}function h1(i){for(let e of i.cvT)e.dispose();for(let e of kr.file)e.dispose();i.scene.traverse(e=>{if(e.geometry?.dispose(),e.material)for(let t of[].concat(e.material)){for(let n in t)t[n]?.isTexture&&t[n].dispose();t.dispose()}e.shadow?.map&&e.shadow.dispose?.(),e.isInstancedMesh&&e.dispose()}),i.mrt.dispose(),i.rrt?.dispose(),i.sky.rt?.dispose()}var Re={};function tf(){let i=ge.track.L;ge.riv.forEach((e,t)=>e.place(i-4.6-t*8,(t%2?-2.6:2.6)*(ge.track.W/6.6))),ge.player.place(i-4.6-(gs-1)*8,-2.6*(ge.track.W/6.6));for(let e of ge.riv)e.prog-=i;ge.player.prog-=i,Object.assign(Re,{t:0,lapT:0,lap:1,best:null,last:null,pts:0,cd:null,go:!1,done:!1,res:null,passed:ge.riv.map(()=>-99),ahead:ge.riv.map(()=>!0),clean:9,ovt:0,cleanOvt:0,walls:0,hits:0,nitroOvt:0,nitroDrift:0,maxLap:0,drAcc:0,laps:[],delta:null,fin:[]}),Re.pl=null}function Vr(i){let e=innerWidth,t=innerHeight,n=dc[ge?ge.qi:Ze.q],s=Math.min(devicePixelRatio||1,n.dpr||2),r=e*s*n.scale*Vn,o=t*s*n.scale*Vn,a=Math.min(1,Math.sqrt(n.maxPx/(r*o)));r=Math.round(r*a),o=Math.round(o*a),!(!i&&r===Rc.w&&o===Rc.h)&&(Rc={w:r,h:o,cw:e,ch:t},At.setPixelRatio(1),At.setSize(Math.round(e*s),Math.round(t*s),!1),ra.setup(r,o,n),nt.uRes.value.set(r,o),ge&&(ge.cam.aspect=e/t,ge.cam.updateProjectionMatrix(),ge.rrt&&ge.rrt.setSize(Math.round(r*n.refl),Math.round(o*n.refl))))}addEventListener("resize",()=>Vr(!1));var Rn={},Ci={steer:0,gas:0,brake:0,nitro:!1,analog:!1},$i={L:0,R:0,G:0,B:0,N:0},oa={v:0,on:!1};addEventListener("keydown",i=>{i.target.tagName==="INPUT"&&i.code!=="Escape"||(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(i.code)&&Ze.state!=="menu"&&i.preventDefault(),!i.repeat&&(Rn[i.code]=1,Ze.state==="race"?(i.code==="KeyC"&&rf(),i.code==="KeyR"&&Re.go&&!Re.done&&ge.player.reset(),(i.code==="Escape"||i.code==="KeyP")&&qr(!0)):Ze.state==="pause"&&i.code==="Escape"&&qr(!1)))});addEventListener("keyup",i=>{Rn[i.code]=0});addEventListener("blur",()=>{for(let i in Rn)Rn[i]=0;Ze.state==="race"&&!St.on&&qr(!0)});document.addEventListener("visibilitychange",()=>{document.hidden&&Ze.state==="race"&&!St.on&&qr(!0)});for(let i of["L","R","G","B","N"]){let e=qe("t"+i),t=n=>s=>{if(s.preventDefault(),n)try{e.setPointerCapture(s.pointerId)}catch{}$i[i]=n,e.classList.toggle("on",!!n)};e.addEventListener("pointerdown",t(1));for(let n of["pointerup","pointercancel","lostpointercapture"])e.addEventListener(n,t(0));e.addEventListener("contextmenu",n=>n.preventDefault())}function rm(i,e,t){let n;Math.abs(i)>90&&t%180!==0&&(i=Math.sign(i)*180-i);let s=(t%360+360)%360;s===90?n=i:s===270?n=-i:s===180?n=-e:n=e;let r=2.5,o=Math.abs(n)<r?0:(n-Math.sign(n)*r)/24;return Ue(-o,-1,1)}function jp(i){i.beta!=null&&(oa.on=!0,oa.v=rm(i.beta,i.gamma,screen.orientation?.angle??window.orientation??90))}async function u1(i){if(removeEventListener("deviceorientation",jp),oa.on=!1,Ze.tilt=!1,document.body.classList.remove("tilt"),!i)return!0;try{if(!window.isSecureContext)throw new Error("https");let e=window.DeviceOrientationEvent;if(!e)throw new Error("brak");if(typeof e.requestPermission=="function"&&await e.requestPermission()!=="granted")throw new Error("odmowa");return addEventListener("deviceorientation",jp),Ze.tilt=!0,document.body.classList.add("tilt"),!0}catch(e){return qe("oTilt").checked=!1,Xs(e.message==="https"?"Przechylanie dzia\u0142a tylko przez bezpieczne po\u0142\u0105czenie (https)":e.message==="odmowa"?"Brak zgody na czujnik ruchu":"Ten telefon nie udost\u0119pnia czujnika ruchu",!0),!1}}function f1(){let i=Rn.ArrowLeft||Rn.KeyA||$i.L,e=Rn.ArrowRight||Rn.KeyD||$i.R;Ci.analog=!1,Ci.steer=(i?1:0)-(e?1:0),Ze.tilt&&oa.on&&!Ci.steer&&(Ci.steer=oa.v,Ci.analog=!0),Ci.gas=Rn.ArrowUp||Rn.KeyW||$i.G?1:0,Ci.brake=Rn.ArrowDown||Rn.KeyS||$i.B?1:0,Ci.nitro=!!(Rn.Space||$i.N)}function d1(i,e=.93){let t=ge.track,n=9+i.v*.42,s=t.at(i.loc.s+n,0,{}),r=s.line*.9,o=1e9,a=99,l=ge.riv.filter(v=>{let m=v.prog-i.prog;return m>-6&&m<32});if(l.length){let v=r;for(let m=-t.W+1.3;m<=t.W-1.3;m+=.6){let g=Math.abs(m-v)*.12+Math.abs(m-i.loc.d)*.22;for(let _ of l){let b=_.prog-i.prog,y=3-Math.abs(_.d-m);y>0&&(g+=y*(b<7?3:1.6*(1-b/40))),b<6&&(_.d-i.loc.d)*(_.d-m)<0&&(g+=8)}g<o&&(o=g,r=m)}for(let m of l){let g=m.prog-i.prog;g>3&&g<12&&Math.abs(m.d-i.loc.d)<2.2&&(a=Math.min(a,m.v+(g-6)*.8))}}r=Ue(r,-t.W+1.3,t.W-1.3);let c=s.x+s.tz*r,h=s.z-s.tx*r,u=Math.atan2(c-i.x,h-i.z)-i.h;for(;u>Math.PI;)u-=6.28318;for(;u<-Math.PI;)u+=6.28318;let f=Math.min(a,ge.prof[(i.loc.i+3)%t.N]*e),d=2*Math.sin(u)/n,p=Math.min(1/Ht(6.2,13,Ue(i.v/60,0,1)),ge.mode.phys.grip*1.1/Math.max(i.v*i.v,18));return{steer:Ue(d/p,-1,1),gas:i.v<f?1:0,brake:i.v>f+1.2?Ue((i.v-f)/5,.2,1):0,nitro:i.nitro>.6&&Math.abs(s.k)<.002||i.nOn&&i.nitro>.05&&Math.abs(s.k)<.004,analog:!0}}var St={on:!1,auto:!1,speed:1,log:[]},sa=0;function Xs(i,e){let t=qe("msg");if(e){let n=qe("colN");n.textContent=i;return}t.textContent=i,t.classList.add("s"),sa=1.6}function om(){let i=1,e=ge.player.prog;for(let t of ge.riv)(t.prog>e||t.fin&&!Re.done)&&(i+=t.prog>e||t.fin?1:0);return i}function ju(i){let e=ge.player,t=ge.mode,n=Ze.state==="race";if(n&&Re.cd!=null){let h=Math.ceil(Re.cd);Re.cd-=i;let u=Math.ceil(Re.cd);u!==h&&(u>0&&u<=3?(Qp(String(u)),ei.beep(440)):u===0&&(Qp("START!"),ei.beep(880,.5),Re.go=!0,Re.cd=null)),ge.sc.startLights.forEach((d,p)=>d.color.setRGB(Re.go?.04:(Re.cd??0)<4-p*.62?11:.1,Re.go?7:.01,Re.go?.6:.01))}let s=n?Re.go:!0,r=!n||Re.done||St.auto;(!n||Ze.state==="race")&&f1();let o=r?d1(e,n?St.auto&&!Re.done?1:.72:.8):Ci;e.ghost>0&&(e.ghost-=i);let a=e.nitro,l=e.step(i,o,s);Re.nitroDrift+=e.gain,e.hitR=(e.hitR??9)+i;let c=[e,...ge.riv].map(h=>({prog:h.prog,d:h.loc?h.loc.d:h.d,v:h.v,c:h}));for(let h=0;h<ge.riv.length;h++){let u=c[h+1];ge.riv[h].step(i,s,c.filter(f=>f!==u),e,ge.prof)}l&&(Re.walls++,e.hitR=0,ei.hit(l.v),em(l));for(let h=0;h<ge.riv.length;h++){let u=$p(e,ge.riv[h]);u&&u.rv>1&&(e.hitR>.5&&Re.hits++,e.hitR=0,ei.hit(u.v*.8+.1),em(u))}if(!(!n||!Re.go)){if(!Re.done){Re.t+=i,Re.lapT+=i;let h=ge.track.L,u=Math.floor(e.prog/h)+1;if(u>Re.maxLap){if(Re.maxLap>0){Re.last=Re.lapT,Re.laps.push(Re.lapT);let d=Re.best==null||Re.lapT<Re.best;d&&(Re.best=Re.lapT),Xs(d&&Re.laps.length>1?"Najlepsze okr\u0105\u017Cenie "+Ii(Re.last):"Okr\u0105\u017Cenie "+Ii(Re.last)),Re.lapT=0}if(Re.maxLap=u,Re.lap=Math.min(u,hi),u===hi&&Xs("Ostatnie okr\u0105\u017Cenie"),u>hi)return p1()}if(ge.riv.forEach((d,p)=>{let v=e.prog-d.prog;if(Re.ahead[p]&&v>4.5){if(Re.ahead[p]=!1,Re.t-Re.passed[p]>9&&Re.t>1.5)if(Re.passed[p]=Re.t,Re.ovt++,e.hitR>2.2){Re.cleanOvt++,Re.pts+=150;let m=e.nitro;e.nitro=Math.min(1,e.nitro+.24),Re.nitroOvt+=e.nitro-m,Xs("Czyste wyprzedzenie +150"),ei.beep(990,.12,.12)}else Re.pts+=60,Xs("Wyprzedzenie +60")}else!Re.ahead[p]&&v<-4.5&&(Re.ahead[p]=!0)}),e.gain>0)Re.drAcc+=i;else if(Re.drAcc>0){if(Re.drAcc>.7){let d=Math.round(Re.drAcc*40);Re.pts+=d,sa<.3&&Xs("Po\u015Blizg +"+d)}Re.drAcc=0}let f=null;for(let d of ge.riv){let p=d.prog-e.prog;p>0&&(!f||p<f.g)&&(f={g:p,r:d})}Re.gap=f?f.g/Math.max(e.v,12):null}ge.riv.forEach((h,u)=>{!h.fin&&h.prog>=hi*ge.track.L&&(h.fin=Re.t)})}}function p1(){Re.done=!0;let i=1+ge.riv.filter(s=>s.fin).length;Re.pos=i,Re.pts+=Math.max(0,gs-i)*50,Re.lap=hi;let e=ge.track.L,t=ge.riv.map((s,r)=>({n:"Rywal nr "+[27,8,14,33,46,5,62,19,88,21,75,9][r+1],t:s.fin||Re.t+Math.max(.05,(hi*e-s.prog)/Math.max(30,e/(Re.t/hi)))}));t.push({n:"Ty",t:Re.t,me:1}),t.sort((s,r)=>s.t-r.t),Re.res=t,St.log.push({mode:ge.modeKey,pos:i,t:Re.t,best:Re.best,laps:Re.laps,pts:Re.pts,ovt:Re.ovt,clean:Re.cleanOvt,walls:Re.walls,hits:Re.hits,nitroOvt:Re.nitroOvt,nitroDrift:Re.nitroDrift}),ei.beep(660,.2),setTimeout(()=>ei.beep(990,.4),180),setTimeout(()=>{if(!(Ze.state!=="race"||!Re.done)){qe("fH").textContent=i===1?"Zwyci\u0119stwo":i<=3?"Podium":"Meta",qe("fP").textContent=i+"/"+gs,qe("fT").textContent=Ii(Re.t),qe("fB").textContent=Ii(Re.best),qe("fS").textContent=Re.pts,qe("fL").innerHTML="";for(let s of t){let r=document.createElement("li");r.textContent=s.n+"  "+Ii(s.t),s.me&&(r.className="me"),qe("fL").append(r)}qe("fin").hidden=!1,qe("hud").hidden=!0,qe("touch").hidden=!0,qe("fRe").focus({preventScroll:!0})}},St.on?300:1700)}function Qp(i){let e=qe("count");e.textContent=i,e.style.fontSize=i.length>2?"clamp(60px,20vh,170px)":"",e.classList.remove("a"),e.offsetWidth,e.classList.add("a")}function em(i){let e=ge.track.y[ge.player.loc.i]+.45,t=Math.round(6+i.v*26);for(let n=0;n<t;n++)ge.fx.spawn(i.x,e+Math.random()*.4,i.z,ge.player.vx*.6+(Math.random()-.5)*9,1+Math.random()*4,ge.player.vz*.6+(Math.random()-.5)*9,.03+Math.random()*.03,0,.35+Math.random()*.5,7,3.6,1.1,1,2,9,.6);if(i.v>.25)for(let n=0;n<5;n++)ge.fx.spawn(i.x,e,i.z,ge.player.vx*.4,1,ge.player.vz*.4,.8,1.6,.9,.32,.3,.28,.32)}var Qu=new $t,tm=new cn,vt=Un(),m1=Un(1,1,1);function nm(i,e,t,n,s,r){let o=r?Ue(e.ax*.0024,-.034,.026):Ue((e.ax||0)*.0018,-.02,.018),a=r?Ue(e.alat*.0021,-.042,.042):Ue(e.v*e.v*(e.k||0)*.0021,-.04,.04);tm.set(-Math.atan(n)-o,e.h,-a*-1*-1,"YXZ"),Qu.setFromEuler(tm);let l=r?e.rough*(Math.random()-.5)*.035:0;vt.set(e.x,t+l,e.z),i.mat.compose(vt,Qu,m1),i.spin=e.spin%6.28318,i.v=e.v,i.s=e.prog,i.brake=r?e.brk>.1?1:0:e.brk>.4?1:0,i.steer=r?e.st*Ht(.42,.14,Ue(e.v/60,0,1)):Ue((e.k||0)*3.2,-.3,.3);for(let c=0;c<4;c++)i.susp[c]=0}function nf(i){let e=ge.player,t=ge.track,n=t.at(e.loc.s,0,{}),s=(ge.mode.phys.gravel,0);e.y=n.y+s+(ge.mode.phys.gravel&&Math.abs(e.loc.d)>t.W?Bt(0,2.2,Math.abs(e.loc.d)-t.W)*.55:0);let r=Math.cos(e.h-Math.atan2(n.tx,n.tz));nm(ge.pc,e,e.y,n.ty*r,i,!0),ge.riv.forEach((o,a)=>nm(ge.rc[a],o,o.y,o.ty,i,!1))}var xt={pos:Un(),look:Un(),h:0,fov:60,init:!1,t:0,sx:0};function am(i){let e=ge.player,t=ge.cam,n=Ze.state==="menu",s=Ue(e.v/80,0,1.1),r=!n&&!Re.done&&Ze.cam===2,o=!n&&!Re.done&&Ze.cam===1,a=.3,l,c=ge.pc.mat,h=e.shake,u=Math.random()-.5,f=Math.random()-.5,d=s*s*.006+e.rough*.018+(e.nOn?.006:0)+h*.08;if(St.shot){let v=St.shot;vt.set(...v.p).applyMatrix4(c),t.position.copy(vt),t.up.set(0,1,0),vt.set(...v.l).applyMatrix4(c),t.lookAt(vt),l=v.f,xt.init=!1}else if(r)a=.045,vt.set(.36+Ue(e.alat*-.0011,-.03,.03),.965+f*d*.35,-.1+Ue(-e.ax*.0016,-.02,.028)).applyMatrix4(c),t.position.copy(vt),xt.sx=pn(xt.sx,e.st*.1,4,i),vt.set(.36+xt.sx*10+u*d*2,.965-.165*10*1+f*d*2+0,-.1+10).applyMatrix4(c),t.up.set(0,1,0).applyQuaternion(Qu.setFromRotationMatrix(c)),t.lookAt(vt),l=t.aspect>1.9?52:58,l+=s*3+(e.nOn?3:0);else if(o)a=.12,vt.set(0,1.02+f*d*.5,1.5).applyMatrix4(c),t.position.copy(vt),vt.set(xt.sx*10+u*d*2,1.02-.85+f*d*2,11.5).applyMatrix4(c),xt.sx=pn(xt.sx,e.st*.06,4,i),t.up.set(0,1,0),t.lookAt(vt),l=56+s*9+(e.nOn?6:0);else if(n){xt.t+=i;let v=xt.t*.09+2.62+Math.sin(xt.t*.05)*.4,m=5.7;vt.set(Math.sin(v)*m-.6,1.02+.35*Math.sin(xt.t*.13),Math.cos(v)*m).applyMatrix4(c),t.position.copy(vt),t.up.set(0,1,0);let g=innerWidth>820;vt.set(0,.62,0).applyMatrix4(c);let _=Un(t.position.z-vt.z,0,-(t.position.x-vt.x)).normalize();vt.addScaledVector(_,g?-1.5:0),t.lookAt(vt),l=44,xt.init=!1}else if(Re.done){xt.t+=i;let v=2.5+xt.t*.16;vt.set(Math.sin(v)*6.4,1.35,Math.cos(v)*6.4).applyMatrix4(c),t.position.copy(vt),t.up.set(0,1,0),vt.set(0,.6,0).applyMatrix4(c),t.lookAt(vt),l=48,xt.init=!1}else{let v=e.v>6?Math.atan2(e.vx,e.vz):e.h,m=e.h+Ue(im(v,e.h),-.5,.5)*.55;xt.init||(xt.h=m,xt.init=!0,xt.d=5.4),xt.h+=im(m,xt.h)*(1-Math.exp(-7.5*i)),xt.d=pn(xt.d,5.15+s*.75+(e.nOn?.75:0)-Ue(-e.ax*.02,0,.35),4,i);let g=Math.sin(xt.h),_=Math.cos(xt.h),b=ge.track.at(e.loc.s-xt.d,0,{}).y;t.position.set(e.x-g*xt.d+u*d,Math.max(e.y+1.72,b+1.45)+f*d,e.z-_*xt.d);let y=ge.track.at(e.loc.s+14,0,{}).y;t.up.set(0,1,0),vt.set(e.x+g*7+u*d*2,Ht(e.y,y,.6)+.78+f*d*2,e.z+_*7),t.lookAt(vt),t.rotateZ(Ue(-e.alat*.0011,-.03,.03)*-1),l=52+s*13+(e.nOn?9:0);let E=ge.track.locate(t.position.x,t.position.z,e.loc.i),M=(E.d>0?ge.track.bl:ge.track.br)[E.i]+ge.track.W-.25;if(Math.abs(E.d)>M){let x=Math.abs(E.d)-M,S=Math.sign(E.d);t.position.x-=ge.track.tz[E.i]*S*x,t.position.z+=ge.track.tx[E.i]*S*x}}innerWidth/innerHeight<1&&!n&&(l*=1.2),xt.fov=pn(xt.fov,l,xt.key===Ze.cam+Ze.state+Re.done?5:99,i);let p=xt.key!==Ze.cam+Ze.state+Re.done;return xt.key=Ze.cam+Ze.state+Re.done,t.near=a,t.fov=xt.fov,t.updateProjectionMatrix(),t.updateMatrixWorld(!0),{inside:r,hood:o,cut:p}}var im=(i,e)=>{let t=i-e;for(;t>Math.PI;)t-=6.28318531;for(;t<-Math.PI;)t+=6.28318531;return t},g1=0;function lm(i){let e=ge.fx,t=ge.player,n=ge.mode,s=Math.random;g1+=i;let r=[.45,.7,1,1.35][ge.qi],o=[[ge.pc,t,1]];for(let a=0;a<ge.riv.length;a++){let l=ge.riv[a];Math.abs(l.prog-t.prog)<95&&o.push([ge.rc[a],l,.45])}for(let[a,l,c]of o){let h=l.v;if(h<4)continue;let u=a.mat.elements,f=l.vx,d=l.vz;for(let p of[1,-1]){let v=u[0]*p*.95+u[8]*-1.55+u[12],m=u[2]*p*.95+u[10]*-1.55+u[14],g=u[13];if(n.wet){let _=h*.55*r*c*i*n.rain**.5;for(let b=_+s();b>=1;b--)e.spawn(v+(s()-.5)*.3,g+.18,m+(s()-.5)*.3,f*.62+(s()-.5)*2.2+u[0]*p*.9,1.1+s()*2.1*h/60,d*.62+(s()-.5)*2.2+u[2]*p*.9,.42,3+h*.03,.55+s()*.55,.74,.78,.82,(n.night?.1:.17)*Ue(h/40,.2,1),0,.8,1.3);c===1&&s()<h*r*i*.6&&e.spawn(v,g+.2,m,f*.55+(s()-.5)*5,1.5+s()*3,d*.55+(s()-.5)*5,.018+s()*.02,0,.6,1.1,1.15,1.2,.5,1,9.8,.3)}else if(n.phys.gravel){let _=l===t?1+t.slip*2.5+t.thr*.3:1,b=h*.62*r*c*i*_;for(let y=b+s();y>=1;y--)e.spawn(v+(s()-.5)*.4,g+.15,m+(s()-.5)*.4,f*.3+(s()-.5)*2.5,.8+s()*1.7,d*.3+(s()-.5)*2.5,.6,2.3+s()*1.6,1.3+s()*1.4,.56,.42,.29,.17*Ue(h/25,.25,1)*(c<1?.7:1),0,-.12,1.2);s()<h*r*i*(.5*c)*_&&e.spawn(v,g+.12,m,f*(.25+s()*.5)+(s()-.5)*6,2+s()*4.5,d*(.25+s()*.5)+(s()-.5)*6,.025+s()*.05,0,1.1,.3,.22,.15,1,1,9.8,.15)}else if(l===t){let _=Bt(.13,.38,t.slip)+(t.brk>.6&&h>12&&t.thr<.1?.22:0)+(t.off?.5:0),b=_*30*r*i;for(let y=b+s();y>=1;y--)e.spawn(v+(s()-.5)*.3,g+.15,m+(s()-.5)*.3,f*.28+(s()-.5)*1.5,.5+s(),d*.28+(s()-.5)*1.5,.55,2.6,1.1+s()*.8,...t.off?[.4,.33,.22]:[.62,.61,.6],.26*_,0,-.25,1.4)}if(l===t){let _=t.off?0:n.phys.gravel?Ue(.15+t.slip*1.5,0,.5):n.wet?0:Bt(.12,.32,t.slip)*.75+(t.brk>.8&&h>10&&t.ax<-11?.3:0);e.skid(p,v,g+(n.phys.gravel,0),m,u[0],u[2],.13,_>.04?_:0)}}}if(t.nOn&&Ze.state==="race")for(let a=0;a<2;a++){let l=a?1:-1,c=ge.pc.mat.elements;e.spawn(c[0]*l*.13+c[4]*.47+c[8]*-2.05+c[12],c[1]*l*.13+c[5]*.47+c[9]*-2.05+c[13],c[2]*l*.13+c[6]*.47+c[10]*-2.05+c[14],t.vx-c[8]*7,0,t.vz-c[10]*7,.26,-.9,.09,.7,2,6.5,.75,2,0,0)}}var Zu=0,ia=0,Cc=0,Ec=[],Ku=0,x1=new Me;function v1(){let i=ge.cam,e=ge.rcam,t=ge.player,n=ge.track.at(t.loc.s+8,0,{}),s=Un(-n.tx*n.ty,1,-n.tz*n.ty).normalize(),r=Un(n.x,n.y+.01,n.z),o=(d,p)=>{let v=s.dot(p?vt.copy(d).sub(r):d);return d.clone().addScaledVector(s,-2*v)},a=i.matrixWorld.elements,l=o(Un(a[12],a[13],a[14]),!0),c=o(Un(a[0],a[1],a[2])).negate(),h=o(Un(a[4],a[5],a[6])),u=o(Un(a[8],a[9],a[10]));e.matrixAutoUpdate=!1,e.matrixWorldAutoUpdate=!1,e.matrixWorld.makeBasis(c,h,u).setPosition(l),e.matrixWorldInverse.copy(e.matrixWorld).invert(),e.projectionMatrix.copy(i.projectionMatrix);let f=e.projectionMatrix.elements;f[8]=-f[8],e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}function cm(i,e){let t=ge,n=t.cars,s=t.player,r=t.mode,o=t.Q;Cc++,n.player.begin(),n.player.push(t.pc),n.player.end(),n.near.begin(),n.far.begin(),n.cast.begin();let a=t.cam.position;t.rc.forEach(M=>{let x=M.mat.elements;(Math.hypot(x[12]-a.x,x[14]-a.z)<(o.lvl>1?75:42)?n.near:n.far).push(M),n.cast.push(M)});let l=n.cast.n;n.cast.push(t.pc),n.cast.end(),n.near.end(),n.far.end(),[t.pc,...t.rc].forEach((M,x)=>n.blob.setMatrixAt(x,M.mat)),n.blob.instanceMatrix.needsUpdate=!0,n.uBrk.value=pn(n.uBrk.value,s.brk>.5&&s.v>18?1.6:0,s.brk>.5?1.2:.6,i);let h=n.player.parts;for(let M of["driver","suit","visor","cage","black","glass"])h[M]&&(h[M].visible=!e.inside&&!(e.hood&&M==="glass"));h.wiper&&(h.wiper.visible=!e.inside);for(let M of n.player.wh)M.visible=!e.inside;n.player.bm.opacity=Bt(9,30,s.v)*.86,n.near.bm.opacity=.86,n.player.bl.visible=!e.inside&&s.v>8,t.cock.root.visible=e.inside,n.uCock.value=e.inside?1:0;let u=t.light,f=Un(Math.sin(s.h),0,Math.cos(s.h)),d=Un(s.x,s.y,s.z).addScaledVector(f,o.shR*(e.inside||e.hood?.75:.55)),p=r.light,v=o.shR*2/o.shadow;u.target.position.copy(d),u.position.copy(d).addScaledVector(p,230),u.updateMatrixWorld();{let M=new Ye().lookAt(u.position,u.target.position,Un(0,1,0)),x=M.clone().invert(),S=d.clone().applyMatrix4(x);S.x=Math.round(S.x/v)*v,S.y=Math.round(S.y/v)*v,S.applyMatrix4(M),u.position.add(S).sub(d),u.target.position.copy(S)}if(u.target.updateMatrixWorld(),t.spot){let M=t.pc.mat;t.spot.position.set(0,.75,2.1).applyMatrix4(M),t.spot.target.position.set(0,-.35,17).applyMatrix4(M),t.spot.target.updateMatrixWorld()}if(e.inside&&(t.cock.root.matrix.copy(t.pc.mat),t.cock.root.matrixWorldNeedsUpdate=!0,t.cock.wheel.rotation.z=s.st*Ht(.95,.42,Ue(s.v/60,0,1)),t.cock.draw(y1(),performance.now())),nt.uCloud.value.z+=i*r.wind[0],nt.uCloud.value.w+=i*r.wind[1],t.fx.uV&&t.fx.uV.value.set(s.vx,0,s.vz),At.info.reset(),e.inside&&Cc%o.mir===0){for(let R of n.cast.grp.children)R.count!==void 0&&R.layers.enable(2);let M=[];for(let R in n.cast.parts)M.push(n.cast.parts[R]),n.cast.parts[R].count=l;for(let R of n.cast.wh)R.count=l*4;let x=t.mcam;vt.set(0,1.02,-1.3).applyMatrix4(t.pc.mat),x.position.copy(vt),vt.set(0,.75,-14).applyMatrix4(t.pc.mat),x.up.set(0,1,0),x.lookAt(vt),x.updateMatrixWorld();let S=At.shadowMap.autoUpdate;At.shadowMap.autoUpdate=!1;let L=nt.uReflOn.value;nt.uReflOn.value=0,At.setRenderTarget(t.mrt),At.render(t.scene,x),nt.uReflOn.value=L,At.shadowMap.autoUpdate=S;for(let R of M)R.count=l+1;for(let R of n.cast.wh)R.count=(l+1)*4;for(let R of n.cast.grp.children)R.layers.disable(2)}if(t.rrt){v1();let M=At.shadowMap.autoUpdate;At.shadowMap.autoUpdate=!1,nt.uReflOn.value=0,At.setRenderTarget(t.rrt),At.render(t.scene,t.rcam),At.shadowMap.autoUpdate=M,nt.uReflOn.value=1}At.setRenderTarget(ra.rt.main),At.render(t.scene,t.cam);let m=null;vt.copy(nt.uSunDir.value).multiplyScalar(1e3).add(a).project(t.cam);let g=f.set(0,0,-1).applyQuaternion(t.cam.quaternion).dot(nt.uSunDir.value),_=0,b=0;if(g>.05){m=x1.set(vt.x*.5+.5,vt.y*.5+.5);let M=Math.max(Math.abs(vt.x),Math.abs(vt.y));_=r.flare*Bt(1.55,.8,M),b=r.rays*Bt(2.4,1,M);let x=.72+.28*Math.sin(nt.uTime.value*.21);_*=x*_1(m),b*=x}let y=Ue(s.v/75,0,1.2),E=Ue(i*60,.4,2.5);ra.render(t.cam,{shutter:.72/E*(Ze.state==="menu"?.8:1),edge:(e.inside?.01:.018)*y*y+(s.nOn?.032:0),cy:.5,th:1.15,sun:m,flare:_*(e.inside?.7:1),rays:b,exp0:r.exp,blS:r.bloom,sat:r.sat,con:r.con,vig:r.vig,lift:r.lift,gain:r.gainC,drp:e.inside||e.hood?Ue(r.rain,0,1):0,hit:Ue(s.shake*.7,0,.6),dcut:e.inside?(1-t.cam.near/1.75)/(1-t.cam.near/t.cam.far):0,fade:1,spd:y+(s.nOn?.8:0),cut:e.cut||t.cutN-- >0,shp:o.lvl<2?.17:.12})}var sm=1,nw=new Oo;function _1(i){return sm=pn(sm,i.x>-.1&&i.x<1.1&&i.y>-.1&&i.y<1.1?1:.6,6,.016)}function y1(){let i=ge.player,e=Re,t=Math.abs(i.v);return{gear:i.gear===0?"W":String(i.gear),rpm:Ue(na(t,Math.max(1,i.gear))+Math.random()*40,1500,8900),kmh:Math.round(t*3.6),last:Ii(e.last),best:Ii(e.best),lap:Math.min(e.lap,hi)+"/"+hi,pos:om()+"/"+gs,delta:e.gap!=null?"+"+Math.min(e.gap,99).toFixed(2)+" s":"prowadzisz",oil:112+Math.round(4*Math.sin(e.t*.05)),water:96+Math.round(3*Math.sin(e.t*.04+1)),fuel:(42.6-e.t*.045).toFixed(1),tf:Math.round((ge.mode.wet?64:88)+i.slip*30+Math.min(e.t*.05,6)),tr:Math.round((ge.mode.wet?66:91)+i.slip*40+Math.min(e.t*.05,6)),brk:i.brk,thr:i.thr,nitro:i.nitro,tc:i.slip>.12?"PRACUJE":"W\u0141.",map:{pts:ge.minimap.pts,cx:ge.minimap.cx,cz:ge.minimap.cz,scale:210/ge.minimap.sp*.62,cars:[...ge.riv.filter((n,s)=>s%2===0).map(n=>[n.x,n.z,0]),[i.x,i.z,1]]}}}var bt=qe("map").getContext("2d");function hm(){let i=ge.player,e=Re,t=Math.abs(i.v),n=e.done?e.pos:om();qe("hPos").textContent=n,qe("hOf").textContent="/"+gs,qe("hLap").textContent=Math.min(e.lap,hi)+"/"+hi,qe("hPts").textContent=e.pts,qe("hT").textContent=Ii(e.lapT),qe("hL").textContent=Ii(e.last),qe("hB").textContent=Ii(e.best),qe("hS").textContent=Math.round(t*3.6),qe("hG").textContent=i.gear===0?"W":i.gear;let s=Ue((na(t,Math.max(1,i.gear))-1400)/7300,0,1);qe("hR").style.transform=`scaleX(${s.toFixed(3)})`,qe("hR").className=s>.93?"r":"",qe("hN").style.transform=`scaleX(${i.nitro.toFixed(3)})`,qe("hN").className=i.nOn?"on":"",qe("wrong").hidden=!(i.wrong>1),document.body.classList.toggle("kokpit",Ze.cam===2&&!e.done);let r=ge.minimap,o=262/r.sp;bt.setTransform(1,0,0,1,0,0),bt.clearRect(0,0,300,300),bt.translate(150,150);let a=c=>-(c-r.cx)*o,l=c=>-(c-r.cz)*o;bt.lineJoin="round";for(let[c,h]of[[13,"rgba(8,9,11,.7)"],[6,"#f1efe9"]])bt.lineWidth=c,bt.strokeStyle=h,bt.beginPath(),r.pts.forEach((u,f)=>f?bt.lineTo(a(u[0]),l(u[1])):bt.moveTo(a(u[0]),l(u[1]))),bt.closePath(),bt.stroke();bt.fillStyle="#c4261b",bt.fillRect(a(ge.track.x[0])-9,l(ge.track.z[0])-2,18,4),ge.riv.forEach((c,h)=>{bt.fillStyle="#"+ge.rc[h].color.clone().lerp(new Oe(1,1,1),.18).getHexString(),bt.strokeStyle="#0b0c0e",bt.lineWidth=2,bt.beginPath(),bt.arc(a(c.x),l(c.z),8.5,0,7),bt.fill(),bt.stroke()}),bt.save(),bt.translate(a(i.x),l(i.z)),bt.rotate(-i.h),bt.fillStyle="#ffb84a",bt.strokeStyle="#0b0c0e",bt.lineWidth=2.5,bt.beginPath(),bt.moveTo(0,-16),bt.lineTo(11,11),bt.lineTo(0,6),bt.lineTo(-11,11),bt.closePath(),bt.fill(),bt.stroke(),bt.restore()}var qs=[],Ju=0;function M1(i){let e=At.getContext();for(;qs.length&&e.clientWaitSync(qs[0],0,0)!==e.TIMEOUT_EXPIRED;)e.deleteSync(qs.shift());if(qs.length<3)return Ju=i,!1;if(i-Ju>600){for(;qs.length;)e.deleteSync(qs.shift());return Ju=i,!1}return!0}function b1(){let i=At.getContext(),e=i.fenceSync(i.SYNC_GPU_COMMANDS_COMPLETE,0);e&&qs.push(e),i.flush()}function um(i){if(requestAnimationFrame(um),ge&&Ze.state!=="load"&&!St.hold&&M1(i))return;if(!ge||Ze.state==="load"){Zu=i;return}let e=(i-Zu)/1e3;if(Zu=i,!(e>0)||St.hold)return;let t=e;e=Math.min(e,.1),Ze.state==="pause"&&(e=0);let n=1/120,s=St.on?St.speed:1;if(e>0){ia+=e*s;let c=0;for(;ia>=n&&c<St.max;)ju(n),ia-=n,c++;c>=St.max&&(ia=0),nt.uTime.value+=e}nf(e);let r=am(Math.max(e,1e-4));e>0&&(lm(e),ge.fx.step(e,ge.player.y)),ge.fx.cars([ge.pc,...ge.rc],ge.mode,ge.cam.position,r.inside||r.hood),Ze.state!=="pause"||Cc%10===0?(cm(Math.max(e,1/240),r),b1(),St.fr=(St.fr||0)+1,St.ft&&St.ft.push(performance.now())):Cc++,sa>0&&(sa-=e,sa<=0&&qe("msg").classList.remove("s")),Ku+=t,Ku>.05&&Ze.state==="race"&&(Ku=0,hm());let o=ge.player,a=null,l=1e9;for(let c of ge.riv){let h=Math.hypot(c.x-o.x,c.z-o.z);h<l&&(l=h,a=c)}if(ei.upd({active:Ze.state==="race",menu:Ze.state==="menu",rpm:na(Math.abs(o.v),Math.max(1,o.gear)),thr:Re.go?o.thr:Rn.ArrowUp||Rn.KeyW||$i.G?.6:0,inside:r.inside,rv:a?Ue(a.v/80,0,1):0,rn:Ue(1-l/40,0,1),slip:Ue((o.slip-.08)*3+(o.brk>.7&&o.v>15?.18:0),0,1),gravel:ge.mode.phys.gravel,v:Math.abs(o.v),rain:ge.mode.rain,nitro:o.nOn,rough:o.rough*.2}),Ec.push(t),Ec.length>=45){let c=[...Ec].sort((h,u)=>h-u)[22];if(St.fps=1/c,Ec.length=0,Ze.auto&&!St.fix&&Ze.state!=="pause"){let h=Vn;St.pm&&c>St.pm*.96&&(St.no=(St.no||0)+1),St.pm=0,c>1/52?(St.no||0)<3&&(St.pm=c,Vn=Math.max(.6,Vn*(c>1/40?.86:.93))):c<1/58&&Vn<1&&(St.up=(St.up||0)+1)>6&&(Vn=Math.min(1,Vn*1.05),St.up=0),h!==Vn&&Vr(!1)}}}St.max=60;function S1(){let i=qe("modes");for(let e in Vs){let t=document.createElement("button");t.setAttribute("role","radio"),t.dataset.k=e,t.style.backgroundImage=`url(assets/m_${e}.webp)`,t.innerHTML=`<span>${Vs[e].n}<small>${Vs[e].o}</small></span>`,t.onclick=()=>{Ze.mode=e,Pi.set("mode",e),Ac(),Wr()},i.append(t)}ta.forEach((e,t)=>{let n=document.createElement("button");n.setAttribute("role","radio"),n.setAttribute("aria-label",e.n),n.style.background="#"+new Oe(e.c).multiplyScalar(1.25).getHexString(),n.onclick=()=>{Ze.color=t,Pi.set("color",t),ge&&ge.pc.color.setHex(e.c),Ac()},qe("cols").append(n)}),dc.forEach((e,t)=>{let n=document.createElement("button");n.setAttribute("role","radio"),n.textContent=e.n,n.onclick=()=>{Ze.q=t,Vn=1,St.no=0,Pi.set("q",t),Ac(),Wr()},qe("qual").append(n)}),qe("yr").textContent=new Date().getFullYear(),qe("oAuto").checked=Ze.auto,qe("oAuto").onchange=e=>{Ze.auto=e.target.checked,Pi.set("auto",Ze.auto),Vn=1,Vr(!1)},qe("oSnd").checked=Ze.snd,ei.on=Ze.snd,qe("oSnd").onchange=e=>{Ze.snd=e.target.checked,Pi.set("snd",Ze.snd),ei.on!==Ze.snd&&ei.toggle()},qe("oTilt").onchange=e=>u1(e.target.checked),qe("go").onclick=fm,qe("pGo").onclick=()=>qr(!1),qe("pRe").onclick=qe("fRe").onclick=sf,qe("pMe").onclick=qe("fMe").onclick=dm,qe("bCam").onclick=rf,qe("bPause").onclick=()=>qr(!0),ef&&document.body.classList.add("touch"),Ac()}function Ac(){for(let i of qe("modes").children)i.setAttribute("aria-checked",i.dataset.k===Ze.mode);[...qe("cols").children].forEach((i,e)=>i.setAttribute("aria-checked",e===Ze.color)),[...qe("qual").children].forEach((i,e)=>i.setAttribute("aria-checked",e===Ze.q)),qe("colN").textContent=ta[Ze.color].n}var Pc=null;function Wr(){let i=Ze.mode;return Pc=c1(i,e=>{qe("loadB").style.transform=`scaleX(${e})`}).catch(e=>(e.abort||w1(e),null)),Pc}function w1(i){console.error(i),qe("err").hidden=!1,qe("errT").textContent="Szczeg\xF3\u0142y: "+(i.message||i)+". Od\u015Bwie\u017C stron\u0119; je\u015Bli to nie pomo\u017Ce, wybierz ni\u017Csz\u0105 jako\u015B\u0107 grafiki."}async function fm(){if(ei.start(),ef&&!St.on)try{await document.documentElement.requestFullscreen?.({navigationUI:"hide"}),await screen.orientation?.lock?.("landscape")}catch{}qe("menu").hidden=!0,(!ge||ge.modeKey!==Ze.mode||ge.qi!==Ze.q)&&(qe("load").hidden=!1,qe("loadT").textContent="Wczytywanie: "+Vs[Ze.mode].n,await(Pc&&$u?Pc:Wr())||await Wr(),qe("load").hidden=!0),sf()}function sf(){qe("fin").hidden=qe("pause").hidden=!0,tf(),xt.init=!1,Re.cd=4.2,Ze.state="race",ge.cutN=4;for(let i in ge.fx.sk.last)ge.fx.sk.last[i]=null;ge.fx.sk.a.fill(0),ge.fx.sk.g.attributes.aA.needsUpdate=!0,qe("hud").hidden=!1,qe("touch").hidden=!document.body.classList.contains("touch"),qe("msg").classList.remove("s"),document.activeElement?.blur?.(),ia=0}function qr(i){if(!(i&&Ze.state!=="race"||i&&Re.done||!i&&Ze.state!=="pause"))if(Ze.state=i?"pause":"race",qe("pause").hidden=!i,i){for(let e in $i)$i[e]=0;qe("pGo").focus()}else document.activeElement?.blur?.()}function dm(){qe("fin").hidden=qe("pause").hidden=!0,qe("hud").hidden=qe("touch").hidden=!0,qe("menu").hidden=!1,Ze.state="menu",tf(),Re.go=!0,xt.t=0,ge.cutN=4}function rf(){Ze.cam=(Ze.cam+1)%3,Xs(["Kamera za autem","Kamera na masce","Kokpit"][Ze.cam]),ge.cutN=2}new URLSearchParams(location.search).has("test")&&(St.on=!0,window.__gra={T:St,S:Ze,race:Re,G:nt,get W(){return ge},get size(){return Rc},get dyn(){return Vn},set dyn(i){Vn=i,Vr(!1)},bg:Wr,startRace:fm,restart:sf,toMenu:dm,nextCam:rf,resize:Vr,tiltSteer:rm,renderer:At,post:ra,gpu:ms,inp:Ci,cs:xt,stepOnce(i){ju(i)},frame(i=1/60){nt.uTime.value+=i;let e=Math.round(i*120);for(let n=0;n<e;n++)ju(1/120);nf(i);let t=am(i);lm(i),ge.fx.step(i,ge.player.y),ge.fx.cars([ge.pc,...ge.rc],ge.mode,ge.cam.position,t.inside||t.hood),cm(i,t),hm()}});S1();Ze.mode&&Wr().then(()=>{});requestAnimationFrame(um);export{rm as tiltSteer};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
