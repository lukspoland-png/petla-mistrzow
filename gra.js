var ip=0,ou=1,sp=2;var au=0,Ns=1,rp=2,eo=3,Ki=0,Dn=1,gi=2,ur=0,to=1,lu=2,cu=3,hu=4,pa=5;var fr=100,op=101,ap=102,lp=103,cp=104,ma=200,no=201,hp=202,up=203,io=204,so=205,fp=206,dp=207,pp=208,mp=209,gp=210,vp=211,xp=212,yp=213,_p=214,yl=0,_l=1,Ml=2,Es=3,bl=4,Sl=5,wl=6,El=7,uu=0,Mp=1,bp=2,vi=0,fu=1,du=2,pu=3,mu=4,gu=5,vu=6,xu=7,Wh="attached",Sp="detached",yu=300,ms=301,Ds=302,ga=303,va=304,Tn=1e3,ui=1001,Ur=1002,Gt=1003,ro=1004;var xa=1005;var bt=1006,Yl=1007;var ni=1008;var ii=1009,_u=1010,Mu=1011,oo=1012,Kl=1013,Ii=1014,An=1015,Kt=1016,Zl=1017,$l=1018,gs=1020,bu=35902,Su=35899,wu=1021,Eu=1022,si=1023,Gi=1026,xi=1027,Jl=1028,jl=1029,Us=1030,Ql=1031;var ec=1033,ya=33776,_a=33777,Ma=33778,ba=33779,tc=35840,nc=35841,ic=35842,sc=35843,rc=36196,oc=37492,ac=37496,lc=37488,cc=37489,Sa=37490,hc=37491,uc=37808,fc=37809,dc=37810,pc=37811,mc=37812,gc=37813,vc=37814,xc=37815,yc=37816,_c=37817,Mc=37818,bc=37819,Sc=37820,wc=37821,Ec=36492,Tc=36494,Ac=36495,Rc=36283,Cc=36284,wa=36285,Pc=36286;var Qs=2300,er=2301,vl=2302,qh=2303,Xh=2400,Yh=2401,Kh=2402,wp=2500;var Tu=0,Ea=1,ao=2,Ep=3200;var Ic=0,Tp=1,Li="",rn="srgb",qn="srgb-linear",Bo="linear",zt="srgb";var xl=7680,Au=7681;var Ru=517;var Lc=519,Ap=512,Rp=513,Cp=514,Cu=515,Pp=516,Ip=517,Pu=518,Iu=519,Lu=35044,un=35048;var Nu="300 es",fi=2e3,Fr=2001;function R0(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var C0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(C0.Float16Array=Float16Array);function P0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Or(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Lp(){let i=Or("canvas");return i.style.display="block",i}var od={},zr=null;function ko(...i){let e="THREE."+i.shift();zr?zr("log",e,...i):console.log(e,...i)}function Np(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function at(...i){i=Np(i);let e="THREE."+i.shift();if(zr)zr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ht(...i){i=Np(i);let e="THREE."+i.shift();if(zr)zr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function di(...i){let e=i.join(" ");e in od||(od[e]=!0,at(...i))}function Dp(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Up={[yl]:yl,[Ml]:wl,[bl]:bl,[Es]:Sl,[_l]:_l,[wl]:Ml,[El]:El,[Sl]:Es},Vi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},zn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ad=1234567,Uo=Math.PI/180,tr=180/Math.PI;function Ni(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(zn[i&255]+zn[i>>8&255]+zn[i>>16&255]+zn[i>>24&255]+"-"+zn[e&255]+zn[e>>8&255]+"-"+zn[e>>16&15|64]+zn[e>>24&255]+"-"+zn[t&63|128]+zn[t>>8&255]+"-"+zn[t>>16&255]+zn[t>>24&255]+zn[n&255]+zn[n>>8&255]+zn[n>>16&255]+zn[n>>24&255]).toLowerCase()}function St(i,e,t){return Math.max(e,Math.min(t,i))}function Du(i,e){return(i%e+e)%e}function I0(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function L0(i,e,t){return i!==e?(t-i)/(e-i):0}function Fo(i,e,t){return(1-t)*i+t*e}function N0(i,e,t,n){return Fo(i,e,1-Math.exp(-t*n))}function D0(i,e=1){return e-Math.abs(Du(i,e*2)-e)}function U0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function F0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function O0(i,e){return i+Math.floor(Math.random()*(e-i+1))}function z0(i,e){return i+Math.random()*(e-i)}function B0(i){return i*(.5-Math.random())}function k0(i){i!==void 0&&(ad=i);let e=ad+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function H0(i){return i*Uo}function G0(i){return i*tr}function V0(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function W0(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Ta(i){return Math.pow(2,Math.floor(Math.log2(i)))}function q0(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*u,l*d,a*c);break;case"YZY":i.set(l*d,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*d,a*h,a*c);break;case"XZX":i.set(a*h,l*g,l*f,a*c);break;case"YXY":i.set(l*f,a*h,l*g,a*c);break;case"ZYZ":i.set(l*g,l*f,a*h,a*c);break;default:at("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Nc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Uu(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Nc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Fu(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Nc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Dc={DEG2RAD:Uo,RAD2DEG:tr,generateUUID:Ni,clamp:St,euclideanModulo:Du,mapLinear:I0,inverseLerp:L0,lerp:Fo,damp:N0,pingpong:D0,smoothstep:U0,smootherstep:F0,randInt:O0,randFloat:z0,randFloatSpread:B0,seededRandom:k0,degToRad:H0,radToDeg:G0,isPowerOfTwo:V0,ceilPowerOfTwo:W0,floorPowerOfTwo:Ta,setQuaternionFromProperEuler:q0,normalize:Fu,denormalize:Uu},Me=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=St(this.x,e.x,t.x),this.y=St(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=St(this.x,e,t),this.y=St(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(St(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(St(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},hn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],g=r[o+2],m=r[o+3];if(u!==m||l!==d||c!==f||h!==g){let p=l*d+c*f+h*g+u*m;p<0&&(d=-d,f=-f,g=-g,m=-m,p=-p);let v=1-a;if(p<.9995){let y=Math.acos(p),_=Math.sin(y);v=Math.sin(v*y)/_,a=Math.sin(a*y)/_,l=l*v+d*a,c=c*v+f*a,h=h*v+g*a,u=u*v+m*a}else{l=l*v+d*a,c=c*v+f*a,h=h*v+g*a,u=u*v+m*a;let y=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=y,c*=y,h*=y,u*=y}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+h*u+l*f-c*d,e[t+1]=l*g+h*d+c*u-a*f,e[t+2]=c*g+h*f+a*d-l*u,e[t+3]=h*g-a*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),d=l(n/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:at("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(St(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ld.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ld.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=St(this.x,e.x,t.x),this.y=St(this.y,e.y,t.y),this.z=St(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=St(this.x,e,t),this.y=St(this.y,e,t),this.z=St(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(St(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return mh.copy(this).projectOnVector(e),this.sub(mh)}reflect(e){return this.sub(mh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(St(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},mh=new V,ld=new hn,dt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],m=s[0],p=s[3],v=s[6],y=s[1],_=s[4],S=s[7],w=s[2],b=s[5],x=s[8];return r[0]=o*m+a*y+l*w,r[3]=o*p+a*_+l*b,r[6]=o*v+a*S+l*x,r[1]=c*m+h*y+u*w,r[4]=c*p+h*_+u*b,r[7]=c*v+h*S+u*x,r[2]=d*m+f*y+g*w,r[5]=d*p+f*_+g*b,r[8]=d*v+f*S+g*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,g=t*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/g;return e[0]=u*m,e[1]=(s*c-h*n)*m,e[2]=(a*n-s*o)*m,e[3]=d*m,e[4]=(h*t-s*l)*m,e[5]=(s*r-a*t)*m,e[6]=f*m,e[7]=(n*l-c*t)*m,e[8]=(o*t-n*r)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return di("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(gh.makeScale(e,t)),this}rotate(e){return di("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(gh.makeRotation(-e)),this}translate(e,t){return di("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(gh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},gh=new dt,cd=new dt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hd=new dt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function X0(){let i={enabled:!0,workingColorSpace:qn,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===zt&&(s.r=cs(s.r),s.g=cs(s.g),s.b=cs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===zt&&(s.r=Dr(s.r),s.g=Dr(s.g),s.b=Dr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Li?Bo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[qn]:{primaries:e,whitePoint:n,transfer:Bo,toXYZ:cd,fromXYZ:hd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:rn},outputColorSpaceConfig:{drawingBufferColorSpace:rn}},[rn]:{primaries:e,whitePoint:n,transfer:zt,toXYZ:cd,fromXYZ:hd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:rn}}}),i}var Et=X0();function cs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Dr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var _r,Tl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{_r===void 0&&(_r=Or("canvas")),_r.width=e.width,_r.height=e.height;let s=_r.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=_r}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Or("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=cs(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(cs(t[n]/255)*255):t[n]=cs(t[n]);return{data:t,width:e.width,height:e.height}}else return at("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Y0=0,Br=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Y0++}),this.uuid=Ni(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(vh(s[o].image)):r.push(vh(s[o]))}else r=vh(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function vh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Tl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(at("Texture: Unable to serialize Texture."),{})}var K0=0,xh=new V,vn=class i extends Vi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ui,s=ui,r=bt,o=ni,a=si,l=ii,c=i.DEFAULT_ANISOTROPY,h=Li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:K0++}),this.uuid=Ni(),this.name="",this.source=new Br(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Me(0,0),this.repeat=new Me(1,1),this.center=new Me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new dt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(xh).x}get height(){return this.source.getSize(xh).y}get depth(){return this.source.getSize(xh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){at(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){at(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==yu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Tn:e.x=e.x-Math.floor(e.x);break;case ui:e.x=e.x<0?0:1;break;case Ur:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Tn:e.y=e.y-Math.floor(e.y);break;case ui:e.y=e.y<0?0:1;break;case Ur:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};vn.DEFAULT_IMAGE=null;vn.DEFAULT_MAPPING=yu;vn.DEFAULT_ANISOTROPY=1;var vt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=St(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],m=l[2],p=l[6],v=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-m)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+m)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+v-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,S=(f+1)/2,w=(v+1)/2,b=(h+d)/4,x=(u+m)/4,M=(g+p)/4;return _>S&&_>w?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=b/n,r=x/n):S>w?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=b/s,r=M/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=x/r,s=M/r),this.set(n,s,r,t),this}let y=Math.sqrt((p-g)*(p-g)+(u-m)*(u-m)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(p-g)/y,this.y=(u-m)/y,this.z=(d-h)/y,this.w=Math.acos((c+f+v-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=St(this.x,e.x,t.x),this.y=St(this.y,e.y,t.y),this.z=St(this.z,e.z,t.z),this.w=St(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=St(this.x,e,t),this.y=St(this.y,e,t),this.z=St(this.z,e,t),this.w=St(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(St(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Al=class extends Vi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new vt(0,0,e,t),this.scissorTest=!1,this.viewport=new vt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new vn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:bt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Br(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zt=class extends Al{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ho=class extends vn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Gt,this.minFilter=Gt,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var nr=class extends vn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Gt,this.minFilter=Gt,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Go=class extends Zt{constructor(e=1,t=1,n=1,s={}){super(e,t,s),this.isWebGL3DRenderTarget=!0,this.depth=n,this.texture=new nr(null,e,t,n),this._setTextureOptions(s),this.texture.isRenderTargetTexture=!0}},Ye=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,l,c,h,u,d,f,g,m,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,u,d,f,g,m,p)}set(e,t,n,s,r,o,a,l,c,h,u,d,f,g,m,p){let v=this.elements;return v[0]=e,v[4]=t,v[8]=n,v[12]=s,v[1]=r,v[5]=o,v[9]=a,v[13]=l,v[2]=c,v[6]=h,v[10]=u,v[14]=d,v[3]=f,v[7]=g,v[11]=m,v[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Mr.setFromMatrixColumn(e,0).length(),r=1/Mr.setFromMatrixColumn(e,1).length(),o=1/Mr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,f=o*u,g=a*h,m=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+g*c,t[5]=d-m*c,t[9]=-a*l,t[2]=m-d*c,t[6]=g+f*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,g=c*h,m=c*u;t[0]=d+m*a,t[4]=g*a-f,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-g,t[6]=m+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,g=c*h,m=c*u;t[0]=d-m*a,t[4]=-o*u,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*h,t[9]=m-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*h,f=o*u,g=a*h,m=a*u;t[0]=l*h,t[4]=g*c-f,t[8]=d*c+m,t[1]=l*u,t[5]=m*c+d,t[9]=f*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*c,g=a*l,m=a*c;t[0]=l*h,t[4]=m-d*u,t[8]=g*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*u+g,t[10]=d-m*u}else if(e.order==="XZY"){let d=o*l,f=o*c,g=a*l,m=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+m,t[5]=o*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=a*h,t[10]=m*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Z0,e,$0)}lookAt(e,t,n){let s=this.elements;return oi.subVectors(e,t),oi.lengthSq()===0&&(oi.z=1),oi.normalize(),_s.crossVectors(n,oi),_s.lengthSq()===0&&(Math.abs(n.z)===1?oi.x+=1e-4:oi.z+=1e-4,oi.normalize(),_s.crossVectors(n,oi)),_s.normalize(),Ba.crossVectors(oi,_s),s[0]=_s.x,s[4]=Ba.x,s[8]=oi.x,s[1]=_s.y,s[5]=Ba.y,s[9]=oi.y,s[2]=_s.z,s[6]=Ba.z,s[10]=oi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],m=n[6],p=n[10],v=n[14],y=n[3],_=n[7],S=n[11],w=n[15],b=s[0],x=s[4],M=s[8],P=s[12],R=s[1],B=s[5],O=s[9],k=s[13],Z=s[2],ne=s[6],te=s[10],Q=s[14],oe=s[3],se=s[7],de=s[11],Re=s[15];return r[0]=o*b+a*R+l*Z+c*oe,r[4]=o*x+a*B+l*ne+c*se,r[8]=o*M+a*O+l*te+c*de,r[12]=o*P+a*k+l*Q+c*Re,r[1]=h*b+u*R+d*Z+f*oe,r[5]=h*x+u*B+d*ne+f*se,r[9]=h*M+u*O+d*te+f*de,r[13]=h*P+u*k+d*Q+f*Re,r[2]=g*b+m*R+p*Z+v*oe,r[6]=g*x+m*B+p*ne+v*se,r[10]=g*M+m*O+p*te+v*de,r[14]=g*P+m*k+p*Q+v*Re,r[3]=y*b+_*R+S*Z+w*oe,r[7]=y*x+_*B+S*ne+w*se,r[11]=y*M+_*O+S*te+w*de,r[15]=y*P+_*k+S*Q+w*Re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],m=e[7],p=e[11],v=e[15],y=l*f-c*d,_=a*f-c*u,S=a*d-l*u,w=o*f-c*h,b=o*d-l*h,x=o*u-a*h;return t*(m*y-p*_+v*S)-n*(g*y-p*w+v*b)+s*(g*_-m*w+v*x)-r*(g*S-m*b+p*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],m=e[13],p=e[14],v=e[15],y=t*a-n*o,_=t*l-s*o,S=t*c-r*o,w=n*l-s*a,b=n*c-r*a,x=s*c-r*l,M=h*m-u*g,P=h*p-d*g,R=h*v-f*g,B=u*p-d*m,O=u*v-f*m,k=d*v-f*p,Z=y*k-_*O+S*B+w*R-b*P+x*M;if(Z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let ne=1/Z;return e[0]=(a*k-l*O+c*B)*ne,e[1]=(s*O-n*k-r*B)*ne,e[2]=(m*x-p*b+v*w)*ne,e[3]=(d*b-u*x-f*w)*ne,e[4]=(l*R-o*k-c*P)*ne,e[5]=(t*k-s*R+r*P)*ne,e[6]=(p*S-g*x-v*_)*ne,e[7]=(h*x-d*S+f*_)*ne,e[8]=(o*O-a*R+c*M)*ne,e[9]=(n*R-t*O-r*M)*ne,e[10]=(g*b-m*S+v*y)*ne,e[11]=(u*S-h*b-f*y)*ne,e[12]=(a*P-o*B-l*M)*ne,e[13]=(t*B-n*P+s*M)*ne,e[14]=(m*_-g*w-p*y)*ne,e[15]=(h*w-u*_+d*y)*ne,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,g=r*u,m=o*h,p=o*u,v=a*u,y=l*c,_=l*h,S=l*u,w=n.x,b=n.y,x=n.z;return s[0]=(1-(m+v))*w,s[1]=(f+S)*w,s[2]=(g-_)*w,s[3]=0,s[4]=(f-S)*b,s[5]=(1-(d+v))*b,s[6]=(p+y)*b,s[7]=0,s[8]=(g+_)*x,s[9]=(p-y)*x,s[10]=(1-(d+m))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Mr.set(s[0],s[1],s[2]).length(),a=Mr.set(s[4],s[5],s[6]).length(),l=Mr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),bi.copy(this);let c=1/o,h=1/a,u=1/l;return bi.elements[0]*=c,bi.elements[1]*=c,bi.elements[2]*=c,bi.elements[4]*=h,bi.elements[5]*=h,bi.elements[6]*=h,bi.elements[8]*=u,bi.elements[9]*=u,bi.elements[10]*=u,t.setFromRotationMatrix(bi),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=fi,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),g,m;if(l)g=r/(o-r),m=o*r/(o-r);else if(a===fi)g=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===Fr)g=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=fi,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),g,m;if(l)g=1/(o-r),m=o/(o-r);else if(a===fi)g=-2/(o-r),m=-(o+r)/(o-r);else if(a===Fr)g=-1/(o-r),m=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Mr=new V,bi=new Ye,Z0=new V(0,0,0),$0=new V(1,1,1),_s=new V,Ba=new V,oi=new V,ud=new Ye,fd=new hn,Pn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(St(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-St(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(St(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-St(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(St(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-St(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:at("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ud.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ud,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return fd.setFromEuler(this),this.setFromQuaternion(fd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Pn.DEFAULT_ORDER="XYZ";var kr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},J0=0,dd=new V,br=new hn,is=new Ye,ka=new V,wo=new V,j0=new V,Q0=new hn,pd=new V(1,0,0),md=new V(0,1,0),gd=new V(0,0,1),vd={type:"added"},eg={type:"removed"},Sr={type:"childadded",child:null},yh={type:"childremoved",child:null},_h=!0,Mh=!0,Qt=class i extends Vi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:J0++}),this.uuid=Ni(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new V,t=new Pn,n=new hn,s=new V(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ye},normalMatrix:{value:new dt}}),this.matrix=new Ye,this.matrixWorld=new Ye,this.matrixAutoUpdate=_h,this.matrixWorldAutoUpdate=Mh,this.matrixWorldNeedsUpdate=!1,this.layers=new kr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return br.setFromAxisAngle(e,t),this.quaternion.multiply(br),this}rotateOnWorldAxis(e,t){return br.setFromAxisAngle(e,t),this.quaternion.premultiply(br),this}rotateX(e){return this.rotateOnAxis(pd,e)}rotateY(e){return this.rotateOnAxis(md,e)}rotateZ(e){return this.rotateOnAxis(gd,e)}translateOnAxis(e,t){return dd.copy(e).applyQuaternion(this.quaternion),this.position.add(dd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(pd,e)}translateY(e){return this.translateOnAxis(md,e)}translateZ(e){return this.translateOnAxis(gd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(is.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ka.copy(e):ka.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),wo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?is.lookAt(wo,ka,this.up):is.lookAt(ka,wo,this.up),this.quaternion.setFromRotationMatrix(is),s&&(is.extractRotation(s.matrixWorld),br.setFromRotationMatrix(is),this.quaternion.premultiply(br.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ht("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(vd),Sr.child=e,this.dispatchEvent(Sr),Sr.child=null):ht("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(eg),yh.child=e,this.dispatchEvent(yh),yh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),is.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),is.multiply(e.parent.matrixWorld)),e.applyMatrix4(is),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(vd),Sr.child=e,this.dispatchEvent(Sr),Sr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wo,e,j0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wo,Q0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return di('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),_h}static set DEFAULT_MATRIX_AUTO_UPDATE(e){di('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),_h=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return di('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Mh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){di('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Mh=e}};Qt.DEFAULT_UP=new V(0,1,0);var Ot=class extends Qt{constructor(){super(),this.isGroup=!0,this.type="Group"}},tg={type:"move"},Hr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ot,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ot,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ot,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let m of e.hand.values()){let p=t.getJointPose(m,n),v=this._getHandJoint(c,m);p!==null&&(v.matrix.fromArray(p.transform.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=p.radius),v.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(tg)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ot;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Fp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Si={h:0,s:0,l:0},Ks={h:0,s:0,l:0};function bh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var He=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=rn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Et.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Et.workingColorSpace){return this.r=e,this.g=t,this.b=n,Et.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Et.workingColorSpace){if(e=Du(e,1),t=St(t,0,1),n=St(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=bh(o,r,e+1/3),this.g=bh(o,r,e),this.b=bh(o,r,e-1/3)}return Et.colorSpaceToWorking(this,s),this}setStyle(e,t=rn){function n(r){r!==void 0&&parseFloat(r)<1&&at("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:at("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);at("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=rn){let n=Fp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):at("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=cs(e.r),this.g=cs(e.g),this.b=cs(e.b),this}copyLinearToSRGB(e){return this.r=Dr(e.r),this.g=Dr(e.g),this.b=Dr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=rn){return Et.workingToColorSpace(Bn.copy(this),e),Math.round(St(Bn.r*255,0,255))*65536+Math.round(St(Bn.g*255,0,255))*256+Math.round(St(Bn.b*255,0,255))}getHexString(e=rn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Et.workingColorSpace){Et.workingToColorSpace(Bn.copy(this),t);let n=Bn.r,s=Bn.g,r=Bn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Et.workingColorSpace){return Et.workingToColorSpace(Bn.copy(this),t),e.r=Bn.r,e.g=Bn.g,e.b=Bn.b,e}getStyle(e=rn){Et.workingToColorSpace(Bn.copy(this),e);let t=Bn.r,n=Bn.g,s=Bn.b;return e!==rn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Si),this.setHSL(Si.h+e,Si.s+t,Si.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Si),e.getHSL(Ks),Si.s===0&&(Si.h=Ks.h),Ks.s===0&&(Ks.h=Si.h);let n=Fo(Si.h,Ks.h,t),s=Fo(Si.s,Ks.s,t),r=Fo(Si.l,Ks.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Bn=new He;He.NAMES=Fp;var Ai=class extends Qt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pn,this.environmentIntensity=1,this.environmentRotation=new Pn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},wi=new V,ss=new V,Sh=new V,rs=new V,wr=new V,Er=new V,xd=new V,wh=new V,Eh=new V,Th=new V,Ah=new vt,Rh=new vt,Ch=new vt,Vo=class i{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),wi.subVectors(e,t),s.cross(wi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){wi.subVectors(s,t),ss.subVectors(n,t),Sh.subVectors(e,t);let o=wi.dot(wi),a=wi.dot(ss),l=wi.dot(Sh),c=ss.dot(ss),h=ss.dot(Sh),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,rs)===null?!1:rs.x>=0&&rs.y>=0&&rs.x+rs.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,rs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,rs.x),l.addScaledVector(o,rs.y),l.addScaledVector(a,rs.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Ah.setScalar(0),Rh.setScalar(0),Ch.setScalar(0),Ah.fromBufferAttribute(e,t),Rh.fromBufferAttribute(e,n),Ch.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Ah,r.x),o.addScaledVector(Rh,r.y),o.addScaledVector(Ch,r.z),o}static isFrontFacing(e,t,n,s){return wi.subVectors(n,t),ss.subVectors(e,t),wi.cross(ss).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return wi.subVectors(this.c,this.b),ss.subVectors(this.a,this.b),wi.cross(ss).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;wr.subVectors(s,n),Er.subVectors(r,n),wh.subVectors(e,n);let l=wr.dot(wh),c=Er.dot(wh);if(l<=0&&c<=0)return t.copy(n);Eh.subVectors(e,s);let h=wr.dot(Eh),u=Er.dot(Eh);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(n).addScaledVector(wr,o);Th.subVectors(e,r);let f=wr.dot(Th),g=Er.dot(Th);if(g>=0&&f<=g)return t.copy(r);let m=f*c-l*g;if(m<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(Er,a);let p=h*g-f*u;if(p<=0&&u-h>=0&&f-g>=0)return xd.subVectors(r,s),a=(u-h)/(u-h+(f-g)),t.copy(s).addScaledVector(xd,a);let v=1/(p+m+d);return o=m*v,a=d*v,t.copy(n).addScaledVector(wr,o).addScaledVector(Er,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},li=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ei.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ei.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ei.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ei):Ei.fromBufferAttribute(r,o),Ei.applyMatrix4(e.matrixWorld),this.expandByPoint(Ei);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ha.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ha.copy(n.boundingBox)),Ha.applyMatrix4(e.matrixWorld),this.union(Ha)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Ei),Ei.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Eo),Ga.subVectors(this.max,Eo),Tr.subVectors(e.a,Eo),Ar.subVectors(e.b,Eo),Rr.subVectors(e.c,Eo),!Ph(ng,Tr,Ar,Rr,Ga)))return!1;Ms.subVectors(Ar,Tr),bs.subVectors(Rr,Ar),Zs.subVectors(Tr,Rr);let t=[0,-Ms.z,Ms.y,0,-bs.z,bs.y,0,-Zs.z,Zs.y,Ms.z,0,-Ms.x,bs.z,0,-bs.x,Zs.z,0,-Zs.x,-Ms.y,Ms.x,0,-bs.y,bs.x,0,-Zs.y,Zs.x,0];return Ph(t,Tr,Ar,Rr,Ga)?(Va.crossVectors(Ms,bs),t=[Va.x,Va.y,Va.z],Ph(t,Tr,Ar,Rr,Ga)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ei).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ei).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(os[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),os[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),os[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),os[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),os[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),os[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),os[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),os[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(os),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},os=[new V,new V,new V,new V,new V,new V,new V,new V],Ei=new V,Ha=new li,Tr=new V,Ar=new V,Rr=new V,Ms=new V,bs=new V,Zs=new V,Eo=new V,Ga=new V,Va=new V,$s=new V,ng=[1,0,0,0,1,0,0,0,1];function Ph(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){$s.fromArray(i,r);let a=s.x*Math.abs($s.x)+s.y*Math.abs($s.y)+s.z*Math.abs($s.z),l=e.dot($s),c=t.dot($s),h=n.dot($s);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var pn=new V,Wa=new Me,ig=0,ft=class extends Vi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ig++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Lu,this.updateRanges=[],this.gpuType=An,this.version=0,this._normalizationScale=e!==void 0?Nc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Wa.fromBufferAttribute(this,t),Wa.applyMatrix3(e),this.setXY(t,Wa.x,Wa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.applyMatrix3(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.applyMatrix4(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.applyNormalMatrix(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.transformDirection(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Uu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Fu(e,this.array)}};var ir=class extends ft{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var sr=class extends ft{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var _t=class extends ft{constructor(e,t,n){super(new Float32Array(e),t,n)}},sg=new li,To=new V,Ih=new V,Jn=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):sg.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;To.subVectors(e,this.center);let t=To.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(To,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ih.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(To.copy(e.center).add(Ih)),this.expandByPoint(To.copy(e.center).sub(Ih))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},rg=0,hi=new Ye,Lh=new Qt,Cr=new V,ai=new li,Ao=new li,zi=new V,qa=new V,Xa=new V,Mt=class i extends Vi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:rg++}),this.uuid=Ni(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(R0(e)?sr:ir)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new dt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return hi.makeRotationFromQuaternion(e),this.applyMatrix4(hi),this}rotateX(e){return hi.makeRotationX(e),this.applyMatrix4(hi),this}rotateY(e){return hi.makeRotationY(e),this.applyMatrix4(hi),this}rotateZ(e){return hi.makeRotationZ(e),this.applyMatrix4(hi),this}translate(e,t,n){return hi.makeTranslation(e,t,n),this.applyMatrix4(hi),this}scale(e,t,n){return hi.makeScale(e,t,n),this.applyMatrix4(hi),this}lookAt(e){return Lh.lookAt(e),Lh.updateMatrix(),this.applyMatrix4(Lh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Cr).negate(),this.translate(Cr.x,Cr.y,Cr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new _t(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&at("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new li);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ht("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];ai.setFromBufferAttribute(r),this.morphTargetsRelative?(qa.addVectors(this.boundingBox.min,ai.min),Xa.addVectors(this.boundingBox.max,ai.max),this.boundingBox.expandByPoint(qa),this.boundingBox.expandByPoint(Xa)):(this.boundingBox.expandByPoint(ai.min),this.boundingBox.expandByPoint(ai.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ht('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Jn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ht("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){let n=this.boundingSphere.center;if(ai.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Ao.setFromBufferAttribute(a),this.morphTargetsRelative?(qa.addVectors(ai.min,Ao.min),Xa.addVectors(ai.max,Ao.max),ai.expandByPoint(qa),ai.expandByPoint(Xa)):(ai.expandByPoint(Ao.min),ai.expandByPoint(Ao.max))}ai.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)zi.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(zi));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)zi.fromBufferAttribute(a,c),l&&(Cr.fromBufferAttribute(e,c),zi.add(Cr)),s=Math.max(s,n.distanceToSquared(zi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ht('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ht("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new ft(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)a[P]=new V,l[P]=new V;let h=new V,u=new V,d=new V,f=new Me,g=new Me,m=new Me,p=new V,v=new V;function y(P,R,B){c[P]=c[R]=c[B]=1,h.fromBufferAttribute(n,P),u.fromBufferAttribute(n,R),d.fromBufferAttribute(n,B),f.fromBufferAttribute(r,P),g.fromBufferAttribute(r,R),m.fromBufferAttribute(r,B),u.sub(h),d.sub(h),g.sub(f),m.sub(f);let O=1/(g.x*m.y-m.x*g.y);isFinite(O)&&(p.copy(u).multiplyScalar(m.y).addScaledVector(d,-g.y).multiplyScalar(O),v.copy(d).multiplyScalar(g.x).addScaledVector(u,-m.x).multiplyScalar(O),a[P].add(p),a[R].add(p),a[B].add(p),l[P].add(v),l[R].add(v),l[B].add(v))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let P=0,R=_.length;P<R;++P){let B=_[P],O=B.start,k=B.count;for(let Z=O,ne=Math.min(e.count,O+k);Z<ne;Z+=3)y(e.getX(Z+0),e.getX(Z+1),e.getX(Z+2))}let S=new V,w=new V,b=new V,x=new V;function M(P){b.fromBufferAttribute(s,P),x.copy(b);let R=a[P];S.copy(R),S.sub(b.multiplyScalar(b.dot(R))).normalize(),S.lengthSq()===0&&(Math.abs(x.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(x,S).normalize()),w.crossVectors(x,R);let O=w.dot(l[P])<0?-1:1;o.setXYZW(P,S.x,S.y,S.z,O)}for(let P=0,R=n.count;P<R;++P)c[P]&&M(P);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new ft(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new V,r=new V,o=new V,a=new V,l=new V,c=new V,h=new V,u=new V;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),m=e.getX(d+1),p=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,m),o.fromBufferAttribute(t,p),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,m),c.fromBufferAttribute(n,p),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(m,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)zi.fromBufferAttribute(e,t),zi.normalize(),e.setXYZ(t,zi.x,zi.y,zi.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let m=0,p=l.length;m<p;m++){a.isInterleavedBufferAttribute?f=l[m]*a.data.stride+a.offset:f=l[m]*h;for(let v=0;v<h;v++)d[g++]=c[f++]}return new ft(d,h,u)}if(this.index===null)return at("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Lu,this.updateRanges=[],this.version=0,this.uuid=Ni()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=yd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=yd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function yd(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ni()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Wn=new V,Vr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Nc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Wn.fromBufferAttribute(this,t),Wn.applyMatrix4(e),this.setXYZ(t,Wn.x,Wn.y,Wn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Wn.fromBufferAttribute(this,t),Wn.applyNormalMatrix(e),this.setXYZ(t,Wn.x,Wn.y,Wn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Wn.fromBufferAttribute(this,t),Wn.transformDirection(e),this.setXYZ(t,Wn.x,Wn.y,Wn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){ko("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new ft(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){ko("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Uu(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Fu(e,this.data.array)}},Nh=new V,og=new V,ag=new dt,Ti=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Nh.subVectors(n,t).cross(og.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Nh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ag.getNormalMatrix(e),s=this.coplanarPoint(Nh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},lg=0,jn=class extends Vi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:lg++}),this.uuid=Ni(),this.name="",this.type="Material",this.blending=to,this.side=Ki,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=io,this.blendDst=so,this.blendEquation=fr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new He(0,0,0),this.blendAlpha=0,this.depthFunc=Es,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Lc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xl,this.stencilZFail=xl,this.stencilZPass=xl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){at(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){at(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new He().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Ti().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Me().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Me().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var as=new V,Dh=new V,Ya=new V,Ka=new V,Ts=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,as)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=as.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(as.copy(this.origin).addScaledVector(this.direction,t),as.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Dh.copy(e).add(t).multiplyScalar(.5),Ya.copy(t).sub(e).normalize(),Ka.copy(this.origin).sub(Dh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Ya),a=Ka.dot(this.direction),l=-Ka.dot(Ya),c=Ka.lengthSq(),h=Math.abs(1-o*o),u,d,f,g;if(h>0)if(u=o*l-a,d=o*a-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let m=1/h;u*=m,d*=m,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Dh).addScaledVector(Ya,d),f}intersectSphere(e,t){if(e.radius<0)return null;as.subVectors(e.center,this.origin);let n=as.dot(this.direction),s=as.dot(as)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,as)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=e.x-o.x,d=e.y-o.y,f=e.z-o.z,g=t.x-o.x,m=t.y-o.y,p=t.z-o.z,v=n.x-o.x,y=n.y-o.y,_=n.z-o.z,S=Math.abs(l),w=Math.abs(c),b=Math.abs(h),x,M,P,R,B,O,k,Z,ne,te,Q,oe;if(S>=w&&S>=b?(P=l,O=u,ne=g,oe=v,l>=0?(x=c,M=h,R=d,B=f,k=m,Z=p,te=y,Q=_):(x=h,M=c,R=f,B=d,k=p,Z=m,te=_,Q=y)):w>=b?(P=c,O=d,ne=m,oe=y,c>=0?(x=h,M=l,R=f,B=u,k=p,Z=g,te=_,Q=v):(x=l,M=h,R=u,B=f,k=g,Z=p,te=v,Q=_)):(P=h,O=f,ne=p,oe=_,h>=0?(x=l,M=c,R=u,B=d,k=g,Z=m,te=v,Q=y):(x=c,M=l,R=d,B=u,k=m,Z=g,te=y,Q=v)),P===0)return null;let se=x/P,de=M/P,Re=1/P,De=R-se*O,$e=B-de*O,ce=k-se*ne,re=Z-de*ne,Ce=te-se*oe,Oe=Q-de*oe,ve=Ce*re-Oe*ce,je=De*Oe-$e*Ce,J=ce*$e-re*De;if(s){if(ve<0||je<0||J<0)return null}else if((ve<0||je<0||J<0)&&(ve>0||je>0||J>0))return null;let C=ve+je+J;if(C===0)return null;let Y=Re*(ve*O+je*ne+J*oe);return(C>0?Y<0:Y>0)?null:this.at(Y/C,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Vt=class extends jn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new He(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.combine=uu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},_d=new Ye,Js=new Ts,Za=new Jn,Md=new V,$a=new V,Ja=new V,ja=new V,bd=new V,Sd=new V,wd=new V,Qa=new Me,el=new Me,tl=new Me,Uh=new vt,nl=new vt,Ed=new V,il=new V,et=class extends Qt{constructor(e=new Mt,t=new Vt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){nl.setScalar(0);for(let c=0,h=o.length;c<h;c++){let u=l[c];u!==0&&(Uh.fromBufferAttribute(o[c],t),a?nl.addScaledVector(Uh,u):nl.addScaledVector(Uh.sub(n),u))}n.add(nl)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Za.copy(n.boundingSphere),Za.applyMatrix4(r),Js.copy(e.ray).recast(e.near),!(Za.containsPoint(Js.origin)===!1&&(Js.intersectSphere(Za,Md)===null||Js.origin.distanceToSquared(Md)>(e.far-e.near)**2))&&(_d.copy(r).invert(),Js.copy(e.ray).applyMatrix4(_d),!(n.boundingBox!==null&&Js.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Js)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,m=d.length;g<m;g++){let p=d[g],v=o[p.materialIndex],y=Math.max(p.start,f.start),_=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let S=y,w=_;S<w;S+=3){let b=a.getX(S),x=a.getX(S+1),M=a.getX(S+2);s=sl(this,v,e,n,c,h,u,b,x,M),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),m=Math.min(a.count,f.start+f.count);for(let p=g,v=m;p<v;p+=3){let y=a.getX(p),_=a.getX(p+1),S=a.getX(p+2);s=sl(this,o,e,n,c,h,u,y,_,S),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,m=d.length;g<m;g++){let p=d[g],v=o[p.materialIndex],y=Math.max(p.start,f.start),_=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let S=y,w=_;S<w;S+=3){let b=S,x=S+1,M=S+2;s=sl(this,v,e,n,c,h,u,b,x,M),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),m=Math.min(l.count,f.start+f.count);for(let p=g,v=m;p<v;p+=3){let y=p,_=p+1,S=p+2;s=sl(this,o,e,n,c,h,u,y,_,S),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function cg(i,e,t,n,s,r,o,a){let l;if(e.side===Dn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Ki,a),l===null)return null;il.copy(a),il.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(il);return c<t.near||c>t.far?null:{distance:c,point:il.clone(),object:i}}function sl(i,e,t,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,$a),i.getVertexAttribute("position",l,Ja),i.getVertexAttribute("position",c,ja);let h=cg(i,e,t,n,$a,Ja,ja,Ed);if(h){let u=new V;Vo.getBarycoord(Ed,$a,Ja,ja,u),s&&(i.getVertexAttribute("uv",a,Qa),i.getVertexAttribute("uv",l,el),i.getVertexAttribute("uv",c,tl),h.uv=new Me().addScaledVector(Qa,u.x).addScaledVector(el,u.y).addScaledVector(tl,u.z)),r&&(i.getVertexAttribute("uv1",a,Qa),i.getVertexAttribute("uv1",l,el),i.getVertexAttribute("uv1",c,tl),h.uv1=new Me().addScaledVector(Qa,u.x).addScaledVector(el,u.y).addScaledVector(tl,u.z)),o&&(i.getVertexAttribute("normal",a,bd),i.getVertexAttribute("normal",l,Sd),i.getVertexAttribute("normal",c,wd),h.normal=new V().addScaledVector(bd,u.x).addScaledVector(Sd,u.y).addScaledVector(wd,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new V,materialIndex:0};Vo.getNormal($a,Ja,ja,d.normal),h.face=d,h.barycoord=u}return h}var Ro=new vt,Td=new vt,Ad=new vt,Rd=new vt,Co=new vt,rl=new V,Fh=new Jn,Cd=new Ye,Oh=new Ts,Wo=class extends et{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Wh,this.bindMatrix=new Ye,this.bindMatrixInverse=new Ye,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new li),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,rl),this.boundingBox.expandByPoint(rl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Jn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,rl),this.boundingSphere.expandByPoint(rl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Fh.copy(this.boundingSphere),Fh.applyMatrix4(s),e.ray.intersectsSphere(Fh)!==!1&&(Cd.copy(s).invert(),Oh.copy(e.ray).applyMatrix4(Cd),!(this.boundingBox!==null&&Oh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Oh)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(Co.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,Co),n.x=Co.x,n.y=Co.y,n.z=Co.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new vt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Wh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Sp?this.bindMatrixInverse.copy(this.bindMatrix).invert():at("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Td.fromBufferAttribute(s.attributes.skinIndex,e),Ad.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Ro.copy(t),t.set(0,0,0,0)):(Ro.set(t.x,t.y,t.z,1),t.set(0,0,0)),Ro.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=Ad.getComponent(r);if(o!==0){let a=Td.getComponent(r);Rd.copy(Ro).applyMatrix4(n.boneInverses[a]).applyMatrix4(n.bones[a].matrixWorld),t.addScaledVector(Rd,o)}}return t.isVector4&&(t.w=Ro.w),t.applyMatrix4(this.bindMatrixInverse)}},Wr=class extends Qt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Wi=class extends vn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=Gt,h=Gt,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Pd=new Ye,hg=new Ye,qo=class i{constructor(e=[],t=[]){this.uuid=Ni(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){at("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Ye)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ye;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:hg;Pd.multiplyMatrices(a,t[r]),Pd.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Wi(t,e,e,si,An);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(at("Skeleton: No bone found with UUID:",r),o=new Wr),this.bones.push(o),this.boneInverses.push(new Ye().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},It=class extends ft{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Pr=new Ye,Id=new Ye,ol=[],Ld=new li,ug=new Ye,Po=new et,Io=new Jn,Qn=class extends et{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new It(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,ug)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new li),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Pr),Ld.copy(e.boundingBox).applyMatrix4(Pr),this.boundingBox.union(Ld)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Jn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Pr),Io.copy(e.boundingSphere).applyMatrix4(Pr),this.boundingSphere.union(Io)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Po.geometry=this.geometry,Po.material=this.material,Po.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Io.copy(this.boundingSphere),Io.applyMatrix4(n),e.ray.intersectsSphere(Io)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Pr),Id.multiplyMatrices(n,Pr),Po.matrixWorld=Id,Po.raycast(e,ol);for(let o=0,a=ol.length;o<a;o++){let l=ol[o];l.instanceId=r,l.object=this,t.push(l)}ol.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new It(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Wi(new Float32Array(s*this.count),s,this.count,Jl,An));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},js=new Jn,fg=new Me(.5,.5),al=new V,As=class{constructor(e=new Ti,t=new Ti,n=new Ti,s=new Ti,r=new Ti,o=new Ti){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=fi,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],g=r[8],m=r[9],p=r[10],v=r[11],y=r[12],_=r[13],S=r[14],w=r[15];if(s[0].setComponents(c-o,f-h,v-g,w-y).normalize(),s[1].setComponents(c+o,f+h,v+g,w+y).normalize(),s[2].setComponents(c+a,f+u,v+m,w+_).normalize(),s[3].setComponents(c-a,f-u,v-m,w-_).normalize(),n)s[4].setComponents(l,d,p,S).normalize(),s[5].setComponents(c-l,f-d,v-p,w-S).normalize();else if(s[4].setComponents(c-l,f-d,v-p,w-S).normalize(),t===fi)s[5].setComponents(c+l,f+d,v+p,w+S).normalize();else if(t===Fr)s[5].setComponents(l,d,p,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),js.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),js.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(js)}intersectsSprite(e){js.center.set(0,0,0);let t=fg.distanceTo(e.center);return js.radius=.7071067811865476+t,js.applyMatrix4(e.matrixWorld),this.intersectsSphere(js)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(al.x=s.normal.x>0?e.max.x:e.min.x,al.y=s.normal.y>0?e.max.y:e.min.y,al.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(al)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Nd=new Ye,Rl=class i{constructor(){this.coordinateSystem=fi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Nd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new As),n[s].setFromProjectionMatrix(Nd,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new As),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var qr=class extends jn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new He(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Cl=new V,Pl=new V,Dd=new Ye,Lo=new Ts,ll=new Jn,zh=new V,Ud=new V,rr=class extends Qt{constructor(e=new Mt,t=new qr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Cl.fromBufferAttribute(t,s-1),Pl.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Cl.distanceTo(Pl);e.setAttribute("lineDistance",new _t(n,1))}else at("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ll.copy(n.boundingSphere),ll.applyMatrix4(s),ll.radius+=r,e.ray.intersectsSphere(ll)===!1)return;Dd.copy(s).invert(),Lo.copy(e.ray).applyMatrix4(Dd);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let m=f,p=g-1;m<p;m+=c){let v=h.getX(m),y=h.getX(m+1),_=cl(this,e,Lo,l,v,y,m);_&&t.push(_)}if(this.isLineLoop){let m=h.getX(g-1),p=h.getX(f),v=cl(this,e,Lo,l,m,p,g-1);v&&t.push(v)}}else{let f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let m=f,p=g-1;m<p;m+=c){let v=cl(this,e,Lo,l,m,m+1,m);v&&t.push(v)}if(this.isLineLoop){let m=cl(this,e,Lo,l,g-1,f,g-1);m&&t.push(m)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function cl(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(Cl.fromBufferAttribute(a,s),Pl.fromBufferAttribute(a,r),t.distanceSqToSegment(Cl,Pl,zh,Ud)>n)return;zh.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(zh);if(!(c<e.near||c>e.far))return{distance:c,point:Ud.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Fd=new V,Od=new V,Xo=class extends rr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Fd.fromBufferAttribute(t,s),Od.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Fd.distanceTo(Od);e.setAttribute("lineDistance",new _t(n,1))}else at("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Yo=class extends rr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Xr=class extends jn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new He(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},zd=new Ye,Zh=new Ts,hl=new Jn,ul=new V,Ko=class extends Qt{constructor(e=new Mt,t=new Xr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),hl.copy(n.boundingSphere),hl.applyMatrix4(s),hl.radius+=r,e.ray.intersectsSphere(hl)===!1)return;zd.copy(s).invert(),Zh.copy(e.ray).applyMatrix4(zd);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=d,m=f;g<m;g++){let p=c.getX(g);ul.fromBufferAttribute(u,p),Bd(ul,p,l,s,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=d,m=f;g<m;g++)ul.fromBufferAttribute(u,g),Bd(ul,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Bd(i,e,t,n,s,r,o){let a=Zh.distanceSqToPoint(i);if(a<t){let l=new V;Zh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Zo=class extends vn{constructor(e=[],t=ms,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},or=class extends vn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ri=class extends vn{constructor(e,t,n=Ii,s,r,o,a=Gt,l=Gt,c,h=Gi,u=1){if(h!==Gi&&h!==xi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Br(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},$o=class extends Ri{constructor(e,t=Ii,n=ms,s,r,o=Gt,a=Gt,l,c=Gi){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Jo=class extends vn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},mn=class i extends Mt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new _t(c,3)),this.setAttribute("normal",new _t(h,3)),this.setAttribute("uv",new _t(u,2));function g(m,p,v,y,_,S,w,b,x,M,P){let R=S/x,B=w/M,O=S/2,k=w/2,Z=b/2,ne=x+1,te=M+1,Q=0,oe=0,se=new V;for(let de=0;de<te;de++){let Re=de*B-k;for(let De=0;De<ne;De++){let $e=De*R-O;se[m]=$e*y,se[p]=Re*_,se[v]=Z,c.push(se.x,se.y,se.z),se[m]=0,se[p]=0,se[v]=b>0?1:-1,h.push(se.x,se.y,se.z),u.push(De/x),u.push(1-de/M),Q+=1}}for(let de=0;de<M;de++)for(let Re=0;Re<x;Re++){let De=d+Re+ne*de,$e=d+Re+ne*(de+1),ce=d+(Re+1)+ne*(de+1),re=d+(Re+1)+ne*de;l.push(De,$e,re),l.push($e,ce,re),oe+=6}a.addGroup(f,oe,P),f+=oe,d+=Q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var pi=class i extends Mt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new V,h=new Me;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=n+u/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new _t(o,3)),this.setAttribute("normal",new _t(a,3)),this.setAttribute("uv",new _t(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},In=class i extends Mt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,m=[],p=n/2,v=0;y(),o===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new _t(u,3)),this.setAttribute("normal",new _t(d,3)),this.setAttribute("uv",new _t(f,2));function y(){let S=new V,w=new V,b=0,x=(t-e)/n;for(let M=0;M<=r;M++){let P=[],R=M/r,B=R*(t-e)+e;for(let O=0;O<=s;O++){let k=O/s,Z=k*l+a,ne=Math.sin(Z),te=Math.cos(Z);w.x=B*ne,w.y=-R*n+p,w.z=B*te,u.push(w.x,w.y,w.z),S.set(ne,x,te).normalize(),d.push(S.x,S.y,S.z),f.push(k,1-R),P.push(g++)}m.push(P)}for(let M=0;M<s;M++)for(let P=0;P<r;P++){let R=m[P][M],B=m[P+1][M],O=m[P+1][M+1],k=m[P][M+1];(e>0||P!==0)&&(h.push(R,B,k),b+=3),(t>0||P!==r-1)&&(h.push(B,O,k),b+=3)}c.addGroup(v,b,0),v+=b}function _(S){let w=g,b=new Me,x=new V,M=0,P=S===!0?e:t,R=S===!0?1:-1;for(let O=1;O<=s;O++)u.push(0,p*R,0),d.push(0,R,0),f.push(.5,.5),g++;let B=g;for(let O=0;O<=s;O++){let Z=O/s*l+a,ne=Math.cos(Z),te=Math.sin(Z);x.x=P*te,x.y=p*R,x.z=P*ne,u.push(x.x,x.y,x.z),d.push(0,R,0),b.x=ne*.5+.5,b.y=te*.5*R+.5,f.push(b.x,b.y),g++}for(let O=0;O<s;O++){let k=w+O,Z=B+O;S===!0?h.push(Z,Z+1,k):h.push(Z+1,Z,k),M+=3}c.addGroup(v,M,S===!0?1:2),v+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},jo=class i extends In{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Il=class i extends Mt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new _t(r,3)),this.setAttribute("normal",new _t(r.slice(),3)),this.setAttribute("uv",new _t(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let _=new V,S=new V,w=new V;for(let b=0;b<t.length;b+=3)f(t[b+0],_),f(t[b+1],S),f(t[b+2],w),l(_,S,w,y)}function l(y,_,S,w){let b=w+1,x=[];for(let M=0;M<=b;M++){x[M]=[];let P=y.clone().lerp(S,M/b),R=_.clone().lerp(S,M/b),B=b-M;for(let O=0;O<=B;O++)O===0&&M===b?x[M][O]=P:x[M][O]=P.clone().lerp(R,O/B)}for(let M=0;M<b;M++)for(let P=0;P<2*(b-M)-1;P++){let R=Math.floor(P/2);P%2===0?(d(x[M][R+1]),d(x[M+1][R]),d(x[M][R])):(d(x[M][R+1]),d(x[M+1][R+1]),d(x[M+1][R]))}}function c(y){let _=new V;for(let S=0;S<r.length;S+=3)_.x=r[S+0],_.y=r[S+1],_.z=r[S+2],_.normalize().multiplyScalar(y),r[S+0]=_.x,r[S+1]=_.y,r[S+2]=_.z}function h(){let y=new V;for(let _=0;_<r.length;_+=3){y.x=r[_+0],y.y=r[_+1],y.z=r[_+2];let S=p(y)/2/Math.PI+.5,w=v(y)/Math.PI+.5;o.push(S,1-w)}g(),u()}function u(){for(let y=0;y<o.length;y+=6){let _=o[y+0],S=o[y+2],w=o[y+4],b=Math.max(_,S,w),x=Math.min(_,S,w);b>.9&&x<.1&&(_<.2&&(o[y+0]+=1),S<.2&&(o[y+2]+=1),w<.2&&(o[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function f(y,_){let S=y*3;_.x=e[S+0],_.y=e[S+1],_.z=e[S+2]}function g(){let y=new V,_=new V,S=new V,w=new V,b=new Me,x=new Me,M=new Me;for(let P=0,R=0;P<r.length;P+=9,R+=6){y.set(r[P+0],r[P+1],r[P+2]),_.set(r[P+3],r[P+4],r[P+5]),S.set(r[P+6],r[P+7],r[P+8]),b.set(o[R+0],o[R+1]),x.set(o[R+2],o[R+3]),M.set(o[R+4],o[R+5]),w.copy(y).add(_).add(S).divideScalar(3);let B=p(w);m(b,R+0,y,B),m(x,R+2,_,B),m(M,R+4,S,B)}}function m(y,_,S,w){w<0&&y.x===1&&(o[_]=y.x-1),S.x===0&&S.z===0&&(o[_]=w/2/Math.PI+.5)}function p(y){return Math.atan2(y.z,-y.x)}function v(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var ci=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){at("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new Me:new V);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new V,s=[],r=[],o=[],a=new V,l=new Ye;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new V)}r[0]=new V,o[0]=new V;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(St(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(St(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Yr=class extends ci{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Me){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ll=class extends Yr{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Ou(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var kd=new V,Hd=new V,Bh=new Ou,kh=new Ou,Hh=new Ou,mi=class extends ci{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new V){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Hd.subVectors(s[0],s[1]).add(s[0]),c=Hd);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(kd.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=kd),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(h),f);m<1e-4&&(m=1),g<1e-4&&(g=m),p<1e-4&&(p=m),Bh.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,m,p),kh.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,m,p),Hh.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,m,p)}else this.curveType==="catmullrom"&&(Bh.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),kh.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Hh.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Bh.calc(l),kh.calc(l),Hh.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new V().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Gd(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function dg(i,e){let t=1-i;return t*t*e}function pg(i,e){return 2*(1-i)*i*e}function mg(i,e){return i*i*e}function Oo(i,e,t,n){return dg(i,e)+pg(i,t)+mg(i,n)}function gg(i,e){let t=1-i;return t*t*t*e}function vg(i,e){let t=1-i;return 3*t*t*i*e}function xg(i,e){return 3*(1-i)*i*i*e}function yg(i,e){return i*i*i*e}function zo(i,e,t,n,s){return gg(i,e)+vg(i,t)+xg(i,n)+yg(i,s)}var Qo=class extends ci{constructor(e=new Me,t=new Me,n=new Me,s=new Me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Me){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(zo(e,s.x,r.x,o.x,a.x),zo(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Nl=class extends ci{constructor(e=new V,t=new V,n=new V,s=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new V){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(zo(e,s.x,r.x,o.x,a.x),zo(e,s.y,r.y,o.y,a.y),zo(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ea=class extends ci{constructor(e=new Me,t=new Me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Me){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Kr=class extends ci{constructor(e=new V,t=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new V){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ta=class extends ci{constructor(e=new Me,t=new Me,n=new Me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Me){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Oo(e,s.x,r.x,o.x),Oo(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},na=class extends ci{constructor(e=new V,t=new V,n=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new V){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Oo(e,s.x,r.x,o.x),Oo(e,s.y,r.y,o.y),Oo(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ia=class extends ci{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Me){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Gd(a,l.x,c.x,h.x,u.x),Gd(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Me().fromArray(s))}return this}},Dl=Object.freeze({__proto__:null,ArcCurve:Ll,CatmullRomCurve3:mi,CubicBezierCurve:Qo,CubicBezierCurve3:Nl,EllipseCurve:Yr,LineCurve:ea,LineCurve3:Kr,QuadraticBezierCurve:ta,QuadraticBezierCurve3:na,SplineCurve:ia}),Ul=class extends ci{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Dl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Dl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Rs=class extends Ul{constructor(e){super(),this.type="Path",this.currentPoint=new Me,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ea(this.currentPoint.clone(),new Me(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new ta(this.currentPoint.clone(),new Me(e,t),new Me(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Qo(this.currentPoint.clone(),new Me(e,t),new Me(n,s),new Me(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ia(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new Yr(e,t,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ln=class extends Rs{constructor(e){super(e),this.uuid=Ni(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Rs().fromJSON(s))}return this}};function _g(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Op(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Eg(i,e,r,t)),i.length>80*t){a=i[0],l=i[1];let h=a,u=l;for(let d=t;d<s;d+=t){let f=i[d],g=i[d+1];f<a&&(a=f),g<l&&(l=g),f>h&&(h=f),g>u&&(u=g)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return sa(r,o,t,a,l,c,0),o}function Op(i,e,t,n,s){let r;if(s===Fg(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=Vd(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Vd(o/n|0,i[o],i[o+1],r);return r&&Zr(r,r.next)&&(oa(r),r=r.next),r}function ar(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Zr(t,t.next)||jt(t.prev,t,t.next)===0)){if(oa(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function sa(i,e,t,n,s,r,o){if(!i)return;!o&&r&&Pg(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?bg(i,n,s,r):Mg(i)){e.push(l.i,i.i,c.i),oa(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Sg(ar(i),e),sa(i,e,t,n,s,r,2)):o===2&&wg(i,e,t,n,s,r):sa(ar(i),e,t,n,s,r,1);break}}}function Mg(i){let e=i.prev,t=i,n=i.next;if(jt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),d=Math.max(s,r,o),f=Math.max(a,l,c),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&No(s,a,r,l,o,c,g.x,g.y)&&jt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function bg(i,e,t,n){let s=i.prev,r=i,o=i.next;if(jt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,d=o.y,f=Math.min(a,l,c),g=Math.min(h,u,d),m=Math.max(a,l,c),p=Math.max(h,u,d),v=$h(f,g,e,t,n),y=$h(m,p,e,t,n),_=i.prevZ,S=i.nextZ;for(;_&&_.z>=v&&S&&S.z<=y;){if(_.x>=f&&_.x<=m&&_.y>=g&&_.y<=p&&_!==s&&_!==o&&No(a,h,l,u,c,d,_.x,_.y)&&jt(_.prev,_,_.next)>=0||(_=_.prevZ,S.x>=f&&S.x<=m&&S.y>=g&&S.y<=p&&S!==s&&S!==o&&No(a,h,l,u,c,d,S.x,S.y)&&jt(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;_&&_.z>=v;){if(_.x>=f&&_.x<=m&&_.y>=g&&_.y<=p&&_!==s&&_!==o&&No(a,h,l,u,c,d,_.x,_.y)&&jt(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;S&&S.z<=y;){if(S.x>=f&&S.x<=m&&S.y>=g&&S.y<=p&&S!==s&&S!==o&&No(a,h,l,u,c,d,S.x,S.y)&&jt(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function Sg(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Zr(n,s)&&Bp(n,t,t.next,s)&&ra(n,s)&&ra(s,n)&&(e.push(n.i,t.i,s.i),oa(t),oa(t.next),t=i=s),t=t.next}while(t!==i);return ar(t)}function wg(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Ng(o,a)){let l=kp(o,a);o=ar(o,o.next),l=ar(l,l.next),sa(o,e,t,n,s,r,0),sa(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Eg(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=Op(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Lg(c))}s.sort(Tg);for(let r=0;r<s.length;r++)t=Ag(s[r],t);return t}function Tg(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Ag(i,e){let t=Rg(i,e);if(!t)return e;let n=kp(t,i);return ar(n,n.next),ar(t,t.next)}function Rg(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(Zr(i,t))return t;do{if(Zr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&zp(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);ra(t,i)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&Cg(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function Cg(i,e){return jt(i.prev,i,e.prev)<0&&jt(e.next,i,i.next)<0}function Pg(i,e,t,n){let s=i;do s.z===0&&(s.z=$h(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Ig(s)}function Ig(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function $h(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Lg(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function zp(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function No(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&zp(i,e,t,n,s,r,o,a)}function Ng(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Dg(i,e)&&(ra(i,e)&&ra(e,i)&&Ug(i,e)&&(jt(i.prev,i,e.prev)||jt(i,e.prev,e))||Zr(i,e)&&jt(i.prev,i,i.next)>0&&jt(e.prev,e,e.next)>0)}function jt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Zr(i,e){return i.x===e.x&&i.y===e.y}function Bp(i,e,t,n){let s=dl(jt(i,e,t)),r=dl(jt(i,e,n)),o=dl(jt(t,n,i)),a=dl(jt(t,n,e));return!!(s!==r&&o!==a||s===0&&fl(i,t,e)||r===0&&fl(i,n,e)||o===0&&fl(t,i,n)||a===0&&fl(t,e,n))}function fl(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function dl(i){return i>0?1:i<0?-1:0}function Dg(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Bp(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function ra(i,e){return jt(i.prev,i,i.next)<0?jt(i,e,i.next)>=0&&jt(i,i.prev,e)>=0:jt(i,e,i.prev)<0||jt(i,i.next,e)<0}function Ug(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function kp(i,e){let t=Jh(i.i,i.x,i.y),n=Jh(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Vd(i,e,t,n){let s=Jh(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function oa(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Jh(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Fg(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var jh=class{static triangulate(e,t,n=2){return _g(e,t,n)}},ki=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Wd(e),qd(n,e);let o=e.length;t.forEach(Wd);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,qd(n,t[l]);let a=jh.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Wd(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function qd(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var kn=class i extends Mt{constructor(e=new Ln([new Me(.5,.5),new Me(-.5,.5),new Me(-.5,-.5),new Me(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new _t(s,3)),this.setAttribute("uv",new _t(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,m=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,v=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:Og,_,S=!1,w,b,x,M;if(v){_=v.getSpacedPoints(h),S=!0,d=!1;let I=v.isCatmullRomCurve3?v.closed:!1;w=v.computeFrenetFrames(h,I),b=new V,x=new V,M=new V}d||(p=0,f=0,g=0,m=0);let P=a.extractPoints(c),R=P.shape,B=P.holes;!ki.isClockWise(R)&&(R=R.reverse());for(let I=0,W=B.length;I<W;I++){let z=B[I];ki.isClockWise(z)&&(B[I]=z.reverse())}function k(I){let z=10000000000000001e-36,G=I[0];for(let D=1;D<=I.length;D++){let F=D%I.length,L=I[F],X=L.x-G.x,ae=L.y-G.y,Ae=X*X+ae*ae,U=Math.max(Math.abs(L.x),Math.abs(L.y),Math.abs(G.x),Math.abs(G.y)),ke=z*U*U;if(Ae<=ke){I.splice(F,1),D--;continue}G=L}}k(R),B.forEach(k);let Z=B.length,ne=R;for(let I=0;I<Z;I++){let W=B[I];R=R.concat(W)}function te(I,W,z){return W||ht("ExtrudeGeometry: vec does not exist"),I.clone().addScaledVector(W,z)}let Q=R.length;function oe(I,W,z){let G,D,F,L=I.x-W.x,X=I.y-W.y,ae=z.x-I.x,Ae=z.y-I.y,U=L*L+X*X,ke=L*Ae-X*ae;if(Math.abs(ke)>Number.EPSILON){let we=Math.sqrt(U),be=Math.sqrt(ae*ae+Ae*Ae),ee=W.x-X/we,Le=W.y+L/we,pe=z.x-Ae/be,ue=z.y+ae/be,A=((pe-ee)*Ae-(ue-Le)*ae)/(L*Ae-X*ae);G=ee+L*A-I.x,D=Le+X*A-I.y;let E=G*G+D*D;if(E<=2)return new Me(G,D);F=Math.sqrt(E/2)}else{let we=!1;L>Number.EPSILON?ae>Number.EPSILON&&(we=!0):L<-Number.EPSILON?ae<-Number.EPSILON&&(we=!0):Math.sign(X)===Math.sign(Ae)&&(we=!0),we?(G=-X,D=L,F=Math.sqrt(U)):(G=L,D=X,F=Math.sqrt(U/2))}return new Me(G/F,D/F)}let se=[];for(let I=0,W=ne.length,z=W-1,G=I+1;I<W;I++,z++,G++)z===W&&(z=0),G===W&&(G=0),se[I]=oe(ne[I],ne[z],ne[G]);let de=[],Re,De=se.concat();for(let I=0,W=Z;I<W;I++){let z=B[I];Re=[];for(let G=0,D=z.length,F=D-1,L=G+1;G<D;G++,F++,L++)F===D&&(F=0),L===D&&(L=0),Re[G]=oe(z[G],z[F],z[L]);de.push(Re),De=De.concat(Re)}let $e;if(p===0)$e=ki.triangulateShape(ne,B);else{let I=[],W=[];for(let z=0;z<p;z++){let G=z/p,D=f*Math.cos(G*Math.PI/2),F=g*Math.sin(G*Math.PI/2)+m;for(let L=0,X=ne.length;L<X;L++){let ae=te(ne[L],se[L],F);je(ae.x,ae.y,-D),G===0&&I.push(ae)}for(let L=0,X=Z;L<X;L++){let ae=B[L];Re=de[L];let Ae=[];for(let U=0,ke=ae.length;U<ke;U++){let we=te(ae[U],Re[U],F);je(we.x,we.y,-D),G===0&&Ae.push(we)}G===0&&W.push(Ae)}}$e=ki.triangulateShape(I,W)}let ce=$e.length,re=g+m;for(let I=0;I<Q;I++){let W=d?te(R[I],De[I],re):R[I];S?(x.copy(w.normals[0]).multiplyScalar(W.x),b.copy(w.binormals[0]).multiplyScalar(W.y),M.copy(_[0]).add(x).add(b),je(M.x,M.y,M.z)):je(W.x,W.y,0)}for(let I=1;I<=h;I++)for(let W=0;W<Q;W++){let z=d?te(R[W],De[W],re):R[W];S?(x.copy(w.normals[I]).multiplyScalar(z.x),b.copy(w.binormals[I]).multiplyScalar(z.y),M.copy(_[I]).add(x).add(b),je(M.x,M.y,M.z)):je(z.x,z.y,u/h*I)}for(let I=p-1;I>=0;I--){let W=I/p,z=f*Math.cos(W*Math.PI/2),G=g*Math.sin(W*Math.PI/2)+m;for(let D=0,F=ne.length;D<F;D++){let L=te(ne[D],se[D],G);je(L.x,L.y,u+z)}for(let D=0,F=B.length;D<F;D++){let L=B[D];Re=de[D];for(let X=0,ae=L.length;X<ae;X++){let Ae=te(L[X],Re[X],G);S?je(Ae.x,Ae.y+_[h-1].y,_[h-1].x+z):je(Ae.x,Ae.y,u+z)}}}Ce(),Oe();function Ce(){let I=s.length/3;if(d){let W=0,z=Q*W;for(let G=0;G<ce;G++){let D=$e[G];J(D[2]+z,D[1]+z,D[0]+z)}W=h+p*2,z=Q*W;for(let G=0;G<ce;G++){let D=$e[G];J(D[0]+z,D[1]+z,D[2]+z)}}else{for(let W=0;W<ce;W++){let z=$e[W];J(z[2],z[1],z[0])}for(let W=0;W<ce;W++){let z=$e[W];J(z[0]+Q*h,z[1]+Q*h,z[2]+Q*h)}}n.addGroup(I,s.length/3-I,0)}function Oe(){let I=s.length/3,W=0;ve(ne,W),W+=ne.length;for(let z=0,G=B.length;z<G;z++){let D=B[z];ve(D,W),W+=D.length}n.addGroup(I,s.length/3-I,1)}function ve(I,W){let z=I.length;for(;--z>=0;){let G=z,D=z-1;D<0&&(D=I.length-1);for(let F=0,L=h+p*2;F<L;F++){let X=Q*F,ae=Q*(F+1),Ae=W+G+X,U=W+D+X,ke=W+D+ae,we=W+G+ae;C(Ae,U,ke,we)}}}function je(I,W,z){l.push(I),l.push(W),l.push(z)}function J(I,W,z){Y(I),Y(W),Y(z);let G=s.length/3,D=y.generateTopUV(n,s,G-3,G-2,G-1);H(D[0]),H(D[1]),H(D[2])}function C(I,W,z,G){Y(I),Y(W),Y(G),Y(W),Y(z),Y(G);let D=s.length/3,F=y.generateSideWallUV(n,s,D-6,D-3,D-2,D-1);H(F[0]),H(F[1]),H(F[3]),H(F[1]),H(F[2]),H(F[3])}function Y(I){s.push(l[I*3+0]),s.push(l[I*3+1]),s.push(l[I*3+2])}function H(I){r.push(I.x),r.push(I.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return zg(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Dl[s.type]().fromJSON(s)),new i(n,e.options)}},Og={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new Me(r,o),new Me(a,l),new Me(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[s*3],f=e[s*3+1],g=e[s*3+2],m=e[r*3],p=e[r*3+1],v=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new Me(o,1-l),new Me(c,1-u),new Me(d,1-g),new Me(m,1-v)]:[new Me(a,1-l),new Me(h,1-u),new Me(f,1-g),new Me(p,1-v)]}};function zg(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var $r=class i extends Il{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},qi=class i extends Mt{constructor(e=[new Me(0,-.5),new Me(.5,0),new Me(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=St(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,u=new V,d=new Me,f=new V,g=new V,m=new V,p=0,v=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:p=e[y+1].x-e[y].x,v=e[y+1].y-e[y].y,f.x=v*1,f.y=-p,f.z=v*0,m.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),l.push(m.x,m.y,m.z);break;default:p=e[y+1].x-e[y].x,v=e[y+1].y-e[y].y,f.x=v*1,f.y=-p,f.z=v*0,g.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),l.push(f.x,f.y,f.z),m.copy(g)}for(let y=0;y<=t;y++){let _=n+y*h*s,S=Math.sin(_),w=Math.cos(_);for(let b=0;b<=e.length-1;b++){u.x=e[b].x*S,u.y=e[b].y,u.z=e[b].x*w,o.push(u.x,u.y,u.z),d.x=y/t,d.y=b/(e.length-1),a.push(d.x,d.y);let x=l[3*b+0]*S,M=l[3*b+1],P=l[3*b+0]*w;c.push(x,M,P)}}for(let y=0;y<t;y++)for(let _=0;_<e.length-1;_++){let S=_+y*e.length,w=S,b=S+e.length,x=S+e.length+1,M=S+1;r.push(w,b,M),r.push(x,M,b)}this.setIndex(r),this.setAttribute("position",new _t(o,3)),this.setAttribute("uv",new _t(a,2)),this.setAttribute("normal",new _t(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var $t=class i extends Mt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=e/a,d=t/l,f=[],g=[],m=[],p=[];for(let v=0;v<h;v++){let y=v*d-o;for(let _=0;_<c;_++){let S=_*u-r;g.push(S,-y,0),m.push(0,0,1),p.push(_/a),p.push(1-v/l)}}for(let v=0;v<l;v++)for(let y=0;y<a;y++){let _=y+c*v,S=y+c*(v+1),w=y+1+c*(v+1),b=y+1+c*v;f.push(_,S,b),f.push(S,w,b)}this.setIndex(f),this.setAttribute("position",new _t(g,3)),this.setAttribute("normal",new _t(m,3)),this.setAttribute("uv",new _t(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var aa=class i extends Mt{constructor(e=new Ln([new Me(0,.5),new Me(-.5,-.5),new Me(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new _t(s,3)),this.setAttribute("normal",new _t(r,3)),this.setAttribute("uv",new _t(o,2));function c(h){let u=s.length/3,d=h.extractPoints(t),f=d.shape,g=d.holes;ki.isClockWise(f)===!1&&(f=f.reverse());for(let p=0,v=g.length;p<v;p++){let y=g[p];ki.isClockWise(y)===!0&&(g[p]=y.reverse())}let m=ki.triangulateShape(f,g);for(let p=0,v=g.length;p<v;p++){let y=g[p];f=f.concat(y)}for(let p=0,v=f.length;p<v;p++){let y=f[p];s.push(y.x,y.y,0),r.push(0,0,1),o.push(y.x,y.y)}for(let p=0,v=m.length;p<v;p++){let y=m[p],_=y[0]+u,S=y[1]+u,w=y[2]+u;n.push(_,S,w),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Bg(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};function Bg(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var Cs=class i extends Mt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new V,d=new V,f=[],g=[],m=[],p=[];for(let v=0;v<=n;v++){let y=[],_=v/n,S=o+_*a,w=e*Math.cos(S),b=Math.sqrt(e*e-w*w),x=0;v===0&&o===0?x=.5/t:v===n&&l===Math.PI&&(x=-.5/t);for(let M=0;M<=t;M++){let P=M/t,R=s+P*r;u.x=-b*Math.cos(R),u.y=w,u.z=b*Math.sin(R),g.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),p.push(P+x,1-_),y.push(c++)}h.push(y)}for(let v=0;v<n;v++)for(let y=0;y<t;y++){let _=h[v][y+1],S=h[v][y],w=h[v+1][y],b=h[v+1][y+1];(v!==0||o>0)&&f.push(_,S,b),(v!==n-1||l<Math.PI)&&f.push(S,w,b)}this.setIndex(f),this.setAttribute("position",new _t(g,3)),this.setAttribute("normal",new _t(m,3)),this.setAttribute("uv",new _t(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ps=class i extends Mt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=new V,f=new V,g=new V;for(let m=0;m<=n;m++){let p=o+m/n*a;for(let v=0;v<=s;v++){let y=v/s*r;f.x=(e+t*Math.cos(p))*Math.cos(y),f.y=(e+t*Math.cos(p))*Math.sin(y),f.z=t*Math.sin(p),c.push(f.x,f.y,f.z),d.x=e*Math.cos(y),d.y=e*Math.sin(y),g.subVectors(f,d).normalize(),h.push(g.x,g.y,g.z),u.push(v/s),u.push(m/n)}}for(let m=1;m<=n;m++)for(let p=1;p<=s;p++){let v=(s+1)*m+p-1,y=(s+1)*(m-1)+p-1,_=(s+1)*(m-1)+p,S=(s+1)*m+p;l.push(v,y,S),l.push(y,_,S)}this.setIndex(l),this.setAttribute("position",new _t(c,3)),this.setAttribute("normal",new _t(h,3)),this.setAttribute("uv",new _t(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Ci=class i extends Mt{constructor(e=new na(new V(-1,-1,0),new V(-1,1,0),new V(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new V,l=new V,c=new Me,h=new V,u=[],d=[],f=[],g=[];m(),this.setIndex(g),this.setAttribute("position",new _t(u,3)),this.setAttribute("normal",new _t(d,3)),this.setAttribute("uv",new _t(f,2));function m(){for(let _=0;_<t;_++)p(_);p(r===!1?t:0),y(),v()}function p(_){h=e.getPointAt(_/t,h);let S=o.normals[_],w=o.binormals[_];for(let b=0;b<=s;b++){let x=b/s*Math.PI*2,M=Math.sin(x),P=-Math.cos(x);l.x=P*S.x+M*w.x,l.y=P*S.y+M*w.y,l.z=P*S.z+M*w.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function v(){for(let _=1;_<=t;_++)for(let S=1;S<=s;S++){let w=(s+1)*(_-1)+(S-1),b=(s+1)*_+(S-1),x=(s+1)*_+S,M=(s+1)*(_-1)+S;g.push(w,b,M),g.push(b,x,M)}}function y(){for(let _=0;_<=t;_++)for(let S=0;S<=s;S++)c.x=_/t,c.y=S/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Dl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function dr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Xd(s))s.isRenderTargetTexture?(at("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Xd(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Hn(i){let e={};for(let t=0;t<i.length;t++){let n=dr(i[t]);for(let s in n)e[s]=n[s]}return e}function Xd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function kg(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function zu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Et.workingColorSpace}var Hp={clone:dr,merge:Hn},Hg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Gg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ct=class extends jn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Hg,this.fragmentShader=Gg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=dr(e.uniforms),this.uniformsGroups=kg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new He().setHex(s.value);break;case"v2":this.uniforms[n].value=new Me().fromArray(s.value);break;case"v3":this.uniforms[n].value=new V().fromArray(s.value);break;case"v4":this.uniforms[n].value=new vt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new dt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ye().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Fl=class extends Ct{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Wt=class extends jn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new He(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ic,this.normalScale=new Me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Nn=class extends Wt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Me(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new He(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new He(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new He(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return St(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return di('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){di('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Ol=class extends jn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ep,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},zl=class extends jn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ws(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Do(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Vg(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Yd(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=i[a+l]}return s}function Wg(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var Xi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Bl=class extends Xi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Xh,endingEnd:Xh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Yh:r=e,a=2*t-n;break;case Kh:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Yh:o=e,l=2*n-t;break;case Kh:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),m=g*g,p=m*g,v=-d*p+2*d*m-d*g,y=(1+d)*p+(-1.5-2*d)*m+(-.5+d)*g+1,_=(-1-f)*p+(1.5+f)*m+.5*g,S=f*p-f*m;for(let w=0;w!==a;++w)r[w]=v*o[h+w]+y*o[c+w]+_*o[l+w]+S*o[u+w];return r}},kl=class extends Xi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},Hl=class extends Xi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Gl=class extends Xi{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(n-t)/(s-t),m=1-g;for(let p=0;p!==a;++p)r[p]=o[c+p]*m+o[l+p]*g;return r}let d=a*2,f=e-1;for(let g=0;g!==a;++g){let m=o[c+g],p=o[l+g],v=f*d+g*2,y=u[v],_=u[v+1],S=e*d+g*2,w=h[S],b=h[S+1],x=Xg(n,t,y,w,s);r[g]=Gp(x,m,_,b,p)}return r}};function Gp(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function qg(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Xg(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=Gp(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=qg(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var ei=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ws(t,this.TimeBufferType),this.values=ws(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ws(e.times,Array),values:ws(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Do(e.settings)&&(n.settings={inTangents:ws(e.settings.inTangents,Array),outTangents:ws(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Hl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new kl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Bl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Gl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Qs:t=this.InterpolantFactoryMethodDiscrete;break;case er:t=this.InterpolantFactoryMethodLinear;break;case vl:t=this.InterpolantFactoryMethodSmooth;break;case qh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return at("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Qs;case this.InterpolantFactoryMethodLinear:return er;case this.InterpolantFactoryMethodSmooth:return vl;case this.InterpolantFactoryMethodBezier:return qh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Do(this.settings)&&(Kd(this.settings.inTangents,e),Kd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Do(this.settings)&&(Zd(this.settings.inTangents,e),Zd(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ht("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ht("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){ht("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){ht("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&P0(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){ht("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===vl,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let m=t[u+g];if(m!==t[d+g]||m!==t[f+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Do(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Kd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Zd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}ei.prototype.ValueTypeName="";ei.prototype.TimeBufferType=Float32Array;ei.prototype.ValueBufferType=Float32Array;ei.prototype.DefaultInterpolation=er;var hs=class extends ei{constructor(e,t,n){super(e,t,n)}};hs.prototype.ValueTypeName="bool";hs.prototype.ValueBufferType=Array;hs.prototype.DefaultInterpolation=Qs;hs.prototype.InterpolantFactoryMethodLinear=void 0;hs.prototype.InterpolantFactoryMethodSmooth=void 0;var la=class extends ei{constructor(e,t,n,s){super(e,t,n,s)}};la.prototype.ValueTypeName="color";var us=class extends ei{constructor(e,t,n,s){super(e,t,n,s)}};us.prototype.ValueTypeName="number";var Vl=class extends Xi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)hn.slerpFlat(r,0,o,c-a,o,c,l);return r}},fs=class extends ei{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Vl(this.times,this.values,this.getValueSize(),e)}};fs.prototype.ValueTypeName="quaternion";fs.prototype.InterpolantFactoryMethodSmooth=void 0;var ds=class extends ei{constructor(e,t,n){super(e,t,n)}};ds.prototype.ValueTypeName="string";ds.prototype.ValueBufferType=Array;ds.prototype.DefaultInterpolation=Qs;ds.prototype.InterpolantFactoryMethodLinear=void 0;ds.prototype.InterpolantFactoryMethodSmooth=void 0;var Is=class extends ei{constructor(e,t,n,s){super(e,t,n,s)}};Is.prototype.ValueTypeName="vector";var ca=class{constructor(e="",t=-1,n=[],s=wp){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Ni(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Kg(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(ei.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let h=Vg(l);l=Yd(l,1,h),c=Yd(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new us(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],h=c.name.match(r);if(h&&h.length>1){let u=h[1],d=s[u];d||(s[u]=d=[]),d.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Yg(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return us;case"vector":case"vector2":case"vector3":case"vector4":return Is;case"color":return la;case"quaternion":return fs;case"bool":case"boolean":return hs;case"string":return ds}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Kg(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Yg(i.type);if(i.times===void 0){let n=[],s=[];Wg(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),Do(i.settings)&&(t.settings={inTangents:ws(i.settings.inTangents,Float32Array),outTangents:ws(i.settings.outTangents,Float32Array)}),t}var Hi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&($d(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!$d(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function $d(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Wl=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Vp=new Wl,Yi=class{constructor(e){this.manager=e!==void 0?e:Vp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Yi.DEFAULT_MATERIAL_NAME="__DEFAULT";var ls={},Qh=class extends Error{constructor(e,t){super(e),this.response=t}},Jr=class extends Yi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Hi.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(ls[e]!==void 0){ls[e].push({onLoad:t,onProgress:n,onError:s});return}ls[e]=[],ls[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&at("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=ls[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,g=f!==0,m=0,p=new ReadableStream({start(v){y();function y(){u.read().then(({done:_,value:S})=>{if(_)v.close();else{m+=S.byteLength;let w=new ProgressEvent("progress",{lengthComputable:g,loaded:m,total:f});for(let b=0,x=h.length;b<x;b++){let M=h[b];M.onProgress&&M.onProgress(w)}v.enqueue(S),y()}},_=>{v.error(_)})}}});return new Response(p)}else throw new Qh(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(g=>f.decode(g))}}}).then(c=>{Hi.add(`file:${e}`,c);let h=ls[e];delete ls[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=ls[e];if(h===void 0)throw this.manager.itemError(e),c;delete ls[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ir=new WeakMap,ql=class extends Yi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Hi.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=Ir.get(o);u===void 0&&(u=[],Ir.set(o,u)),u.push({onLoad:t,onError:s})}return o}let a=Or("img");function l(){h(),t&&t(this);let u=Ir.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}Ir.delete(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),Hi.remove(`image:${e}`);let d=Ir.get(this)||[];for(let f=0;f<d.length;f++){let g=d[f];g.onError&&g.onError(u)}Ir.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Hi.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var lr=class extends Yi{constructor(e){super(e)}load(e,t,n,s){let r=new vn,o=new ql(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},jr=class extends Qt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new He(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var Gh=new Ye,Jd=new V,jd=new V,Qr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Me(512,512),this.mapType=ii,this.map=null,this.mapPass=null,this.matrix=new Ye,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new As,this._frameExtents=new Me(1,1),this._viewportCount=1,this._viewports=[new vt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Jd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Jd),jd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(jd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Gh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Gh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Fr||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Gh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},pl=new V,ml=new hn,Bi=new V,ha=class extends Qt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ye,this.projectionMatrix=new Ye,this.projectionMatrixInverse=new Ye,this.coordinateSystem=fi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(pl,ml,Bi),Bi.x===1&&Bi.y===1&&Bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(pl,ml,Bi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(pl,ml,Bi),Bi.x===1&&Bi.y===1&&Bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(pl,ml,Bi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ss=new V,Qd=new Me,ep=new Me,cn=class extends ha{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=tr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Uo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return tr*2*Math.atan(Math.tan(Uo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ss.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ss.x,Ss.y).multiplyScalar(-e/Ss.z),Ss.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ss.x,Ss.y).multiplyScalar(-e/Ss.z)}getViewSize(e,t){return this.getViewBounds(e,Qd,ep),t.subVectors(ep,Qd)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Uo*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},eu=class extends Qr{constructor(){super(new cn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=tr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},cr=class extends jr{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Qt.DEFAULT_UP),this.updateMatrix(),this.target=new Qt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new eu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},tu=class extends Qr{constructor(){super(new cn(90,1,.5,500)),this.isPointLightShadow=!0}},ua=class extends jr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new tu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Pi=class extends ha{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},nu=class extends Qr{constructor(){super(new Pi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},hr=class extends jr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Qt.DEFAULT_UP),this.updateMatrix(),this.target=new Qt,this.shadow=new nu}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var ps=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},ti=class extends Mt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Vh=new WeakMap,fa=class extends Yi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&at("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&at("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Hi.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{Vh.has(o)===!0?(s&&s(Vh.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}let a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Hi.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Vh.set(l,c),Hi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Hi.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Lr=-90,Nr=1,Ls=class extends Qt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new cn(Lr,Nr,e,t);s.layers=this.layers,this.add(s);let r=new cn(Lr,Nr,e,t);r.layers=this.layers,this.add(r);let o=new cn(Lr,Nr,e,t);o.layers=this.layers,this.add(o);let a=new cn(Lr,Nr,e,t);a.layers=this.layers,this.add(a);let l=new cn(Lr,Nr,e,t);l.layers=this.layers,this.add(l);let c=new cn(Lr,Nr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===fi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Fr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Xl=class extends cn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Bu="\\[\\]\\.:\\/",Zg=new RegExp("["+Bu+"]","g"),ku="[^"+Bu+"]",$g="[^"+Bu.replace("\\.","")+"]",Jg=/((?:WC+[\/:])*)/.source.replace("WC",ku),jg=/(WCOD+)?/.source.replace("WCOD",$g),Qg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ku),ev=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ku),tv=new RegExp("^"+Jg+jg+Qg+ev+"$"),nv=["material","materials","bones","map"],gl=["__proto__","constructor","prototype"],iu=class{constructor(e,t,n){let s=n||kt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},kt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Zg,"")}static parseTrackName(e){let t=tv.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);nv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){at("PropertyBinding: No target node found for track: "+this.path+".");return}if(gl.includes(n)||gl.includes(t.objectIndex)||gl.includes(s)||gl.includes(r)){ht("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ht("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ht("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ht("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ht("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){ht("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;ht("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){ht("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};kt.Composite=iu;kt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};kt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};kt.prototype.GetterByBindingType=[kt.prototype._getValue_direct,kt.prototype._getValue_array,kt.prototype._getValue_arrayElement,kt.prototype._getValue_toArray];kt.prototype.SetterByBindingTypeAndVersioning=[[kt.prototype._setValue_direct,kt.prototype._setValue_direct_setNeedsUpdate,kt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_array,kt.prototype._setValue_array_setNeedsUpdate,kt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_arrayElement,kt.prototype._setValue_arrayElement_setNeedsUpdate,kt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_fromArray,kt.prototype._setValue_fromArray_setNeedsUpdate,kt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var rM=new Float32Array(1);var tp=new Ye,da=class{constructor(e,t,n=0,s=1/0){this.ray=new Ts(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new kr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):ht("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return tp.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(tp),this}intersectObject(e,t=!0,n=[]){return su(e,this,n,t),n.sort(np),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)su(e[s],this,n,t);return n.sort(np),n}};function np(i,e){return i.distance-e.distance}function su(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)su(r[o],e,t,!0)}}var ru=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function Hu(i,e,t,n){let s=iv(n);switch(t){case wu:return i*e;case Jl:return i*e/s.components*s.byteLength;case jl:return i*e/s.components*s.byteLength;case Us:return i*e*2/s.components*s.byteLength;case Ql:return i*e*2/s.components*s.byteLength;case Eu:return i*e*3/s.components*s.byteLength;case si:return i*e*4/s.components*s.byteLength;case ec:return i*e*4/s.components*s.byteLength;case ya:case _a:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ma:case ba:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case nc:case sc:return Math.max(i,16)*Math.max(e,8)/4;case tc:case ic:return Math.max(i,8)*Math.max(e,8)/2;case rc:case oc:case lc:case cc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ac:case Sa:case hc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case uc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case fc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case dc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case pc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case mc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case gc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case vc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case xc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case yc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case _c:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Mc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case bc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Sc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case wc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ec:case Tc:case Ac:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Rc:case Cc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case wa:case Pc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function iv(i){switch(i){case ii:case _u:return{byteLength:1,components:1};case oo:case Mu:case Kt:return{byteLength:2,components:1};case Zl:case $l:return{byteLength:2,components:4};case Ii:case Kl:case An:return{byteLength:4,components:1};case bu:case Su:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?at("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function um(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function rv(i){let e=new WeakMap;function t(l,c){let h=l.array,u=l.usage,d=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,u),l.onUploadCallback();let g;if(h instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=i.HALF_FLOAT;else if(h instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=i.SHORT;else if(h instanceof Uint32Array)g=i.UNSIGNED_INT;else if(h instanceof Int32Array)g=i.INT;else if(h instanceof Int8Array)g=i.BYTE;else if(h instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let u=c.array,d=c.updateRanges;if(i.bindBuffer(h,l),d.length===0)i.bufferSubData(h,0,u);else{d.sort(s);let f=0;for(let g=1;g<d.length;g++){let m=d[f],p=d[g];p.start<=m.start+m.count+1?m.count=Math.max(m.count,p.start+p.count-m.start):(++f,d[f]=p)}d.length=f+1;for(let g=0,m=d.length;g<m;g++){let p=d[g];i.bufferSubData(h,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var ov=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,av=`#ifdef USE_ALPHAHASH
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
#endif`,lv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,cv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,uv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,fv=`#ifdef USE_AOMAP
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
#endif`,dv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,pv=`#ifdef USE_BATCHING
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
#endif`,mv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,gv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,vv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,xv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,yv=`#ifdef USE_IRIDESCENCE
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
#endif`,_v=`#ifdef USE_BUMPMAP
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
#endif`,Mv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,bv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Sv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,wv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ev=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Tv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Av=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Rv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Cv=`#define PI 3.141592653589793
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
} // validated`,Pv=`vec3 transformedNormal = objectNormal;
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
#endif`,Iv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Lv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Nv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Dv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Uv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Fv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ov=`#ifdef USE_ENVMAP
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
#endif`,zv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Bv=`#ifdef USE_ENVMAP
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
#endif`,kv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Hv=`#ifdef USE_ENVMAP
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
#endif`,Gv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Vv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Wv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,qv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Xv=`#ifdef USE_GRADIENTMAP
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
}`,Yv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Kv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Zv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$v=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Jv=`#ifdef USE_ANISOTROPY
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
#endif`,jv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Qv=`varying vec3 vViewPosition;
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
#endif`,vx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,xx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,yx=`#if defined( USE_MORPHCOLORS )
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
#endif`,_x=`#ifdef USE_MORPHNORMALS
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
#endif`,Ex=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tx=`#ifndef FLAT_SHADED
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
#endif`,zx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Bx=`float roughnessFactor = roughness;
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
#endif`,Kx=`#ifdef USE_SKINNING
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
#endif`,Zx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$x=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Jx=`#if defined( TONE_MAPPING )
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
#endif`,e1=`#ifdef USE_TRANSMISSION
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
#endif`,t1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,n1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,i1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,s1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,r1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,o1=`uniform sampler2D t2D;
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
}`,a1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,l1=`uniform float backgroundBlurriness;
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
}`,c1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,h1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,u1=`#include <common>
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
}`,f1=`#if DEPTH_PACKING == 3200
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
}`,d1=`#define DISTANCE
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
}`,p1=`#define DISTANCE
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
}`,m1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,g1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,v1=`uniform float scale;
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
}`,x1=`uniform vec3 diffuse;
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
}`,y1=`#include <common>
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
}`,_1=`uniform vec3 diffuse;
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
}`,M1=`#define LAMBERT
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
}`,b1=`#define LAMBERT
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
}`,S1=`#define MATCAP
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
}`,w1=`#define MATCAP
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
}`,E1=`#define NORMAL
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
}`,T1=`#define NORMAL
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
}`,A1=`#define PHONG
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
}`,R1=`#define PHONG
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
}`,C1=`#define STANDARD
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
}`,P1=`#define STANDARD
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
}`,I1=`#define TOON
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
}`,L1=`#define TOON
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
}`,N1=`uniform float size;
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
}`,D1=`uniform vec3 diffuse;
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
}`,U1=`#include <common>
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
}`,F1=`uniform vec3 color;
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
}`,O1=`uniform float rotation;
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
}`,z1=`uniform vec3 diffuse;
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
}`,yt={alphahash_fragment:ov,alphahash_pars_fragment:av,alphamap_fragment:lv,alphamap_pars_fragment:cv,alphatest_fragment:hv,alphatest_pars_fragment:uv,aomap_fragment:fv,aomap_pars_fragment:dv,batching_pars_vertex:pv,batching_vertex:mv,begin_vertex:gv,beginnormal_vertex:vv,bsdfs:xv,iridescence_fragment:yv,bumpmap_pars_fragment:_v,clipping_planes_fragment:Mv,clipping_planes_pars_fragment:bv,clipping_planes_pars_vertex:Sv,clipping_planes_vertex:wv,color_fragment:Ev,color_pars_fragment:Tv,color_pars_vertex:Av,color_vertex:Rv,common:Cv,defaultnormal_vertex:Pv,displacementmap_pars_vertex:Iv,displacementmap_vertex:Lv,emissivemap_fragment:Nv,emissivemap_pars_fragment:Dv,colorspace_fragment:Uv,colorspace_pars_fragment:Fv,envmap_fragment:Ov,envmap_common_pars_fragment:zv,envmap_pars_fragment:Bv,envmap_pars_vertex:kv,envmap_physical_pars_fragment:Jv,envmap_vertex:Hv,fog_vertex:Gv,fog_pars_vertex:Vv,fog_fragment:Wv,fog_pars_fragment:qv,gradientmap_pars_fragment:Xv,lightmap_pars_fragment:Yv,lights_lambert_fragment:Kv,lights_lambert_pars_fragment:Zv,lights_pars_begin:$v,lights_toon_fragment:jv,lights_toon_pars_fragment:Qv,lights_phong_fragment:ex,lights_phong_pars_fragment:tx,lights_physical_fragment:nx,lights_physical_pars_fragment:ix,lights_fragment_begin:sx,lights_fragment_maps:rx,lights_fragment_end:ox,lightprobes_pars_fragment:ax,logdepthbuf_fragment:lx,logdepthbuf_pars_fragment:cx,logdepthbuf_pars_vertex:hx,logdepthbuf_vertex:ux,map_fragment:fx,map_pars_fragment:dx,map_particle_fragment:px,map_particle_pars_fragment:mx,metalnessmap_fragment:gx,metalnessmap_pars_fragment:vx,morphinstance_vertex:xx,morphcolor_vertex:yx,morphnormal_vertex:_x,morphtarget_pars_vertex:Mx,morphtarget_vertex:bx,normal_fragment_begin:Sx,normal_fragment_maps:wx,normal_pars_fragment:Ex,normal_pars_vertex:Tx,normal_vertex:Ax,normalmap_pars_fragment:Rx,clearcoat_normal_fragment_begin:Cx,clearcoat_normal_fragment_maps:Px,clearcoat_pars_fragment:Ix,iridescence_pars_fragment:Lx,opaque_fragment:Nx,packing:Dx,premultiplied_alpha_fragment:Ux,project_vertex:Fx,dithering_fragment:Ox,dithering_pars_fragment:zx,roughnessmap_fragment:Bx,roughnessmap_pars_fragment:kx,shadowmap_pars_fragment:Hx,shadowmap_pars_vertex:Gx,shadowmap_vertex:Vx,shadowmask_pars_fragment:Wx,skinbase_vertex:qx,skinning_pars_vertex:Xx,skinning_vertex:Yx,skinnormal_vertex:Kx,specularmap_fragment:Zx,specularmap_pars_fragment:$x,tonemapping_fragment:Jx,tonemapping_pars_fragment:jx,transmission_fragment:Qx,transmission_pars_fragment:e1,uv_pars_fragment:t1,uv_pars_vertex:n1,uv_vertex:i1,worldpos_vertex:s1,background_vert:r1,background_frag:o1,backgroundCube_vert:a1,backgroundCube_frag:l1,cube_vert:c1,cube_frag:h1,depth_vert:u1,depth_frag:f1,distance_vert:d1,distance_frag:p1,equirect_vert:m1,equirect_frag:g1,linedashed_vert:v1,linedashed_frag:x1,meshbasic_vert:y1,meshbasic_frag:_1,meshlambert_vert:M1,meshlambert_frag:b1,meshmatcap_vert:S1,meshmatcap_frag:w1,meshnormal_vert:E1,meshnormal_frag:T1,meshphong_vert:A1,meshphong_frag:R1,meshphysical_vert:C1,meshphysical_frag:P1,meshtoon_vert:I1,meshtoon_frag:L1,points_vert:N1,points_frag:D1,shadow_vert:U1,shadow_frag:F1,sprite_vert:O1,sprite_frag:z1},pr=class extends Zt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Zo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new mn(5,5,5),r=new Ct({name:"CubemapFromEquirect",uniforms:dr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Dn,blending:ur});r.uniforms.tEquirect.value=t;let o=new et(s,r),a=t.minFilter;return t.minFilter===ni&&(t.minFilter=bt),new Ls(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Oc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Ls(1,10,null),this._boxMesh=new et(new mn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===ms||e.mapping===Ds?(this._cubemapMaterial===null&&(this._cubemapMaterial=qp(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Wp(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=qp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Wp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function zc(i,e,t){return new pr(i,{minFilter:ni,generateMipmaps:e,type:Kt,colorSpace:qn,depthBuffer:t})}function ho(i,e,t){return new Ct({name:i,uniforms:e,vertexShader:yt.cube_vert,fragmentShader:t,side:Dn,blending:ur,depthTest:!1,depthWrite:!1})}function Wp(i){return ho(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function qp(i){return ho(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var B1=256,Xp=256,k1=512,Wu=class{constructor(e){this._cubeMapGenerator=new Oc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Ta(6/r),16),B1),a=Math.min(2*o,Xp),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=zc(o,!1,!1),n.texture.minFilter=bt);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=H1());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/a),d.sourceSize.value=a,d.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===ms||e.mapping===Ds?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Ta(s),Xp),k1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=zc(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function H1(){return ho("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ze={common:{diffuse:{value:new He(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new dt},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new dt}},envmap:{envMap:{value:null},envMapRotation:{value:new dt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new dt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new dt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new dt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new dt},normalScale:{value:new Me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new dt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new dt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new dt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new dt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new He(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new He(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0},uvTransform:{value:new dt}},sprite:{diffuse:{value:new He(16777215)},opacity:{value:1},center:{value:new Me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new dt},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0}}},$i={basic:{uniforms:Hn([Ze.common,Ze.specularmap,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.fog]),vertexShader:yt.meshbasic_vert,fragmentShader:yt.meshbasic_frag},lambert:{uniforms:Hn([Ze.common,Ze.specularmap,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.fog,Ze.lights,{emissive:{value:new He(0)},envMapIntensity:{value:1}}]),vertexShader:yt.meshlambert_vert,fragmentShader:yt.meshlambert_frag},phong:{uniforms:Hn([Ze.common,Ze.specularmap,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.fog,Ze.lights,{emissive:{value:new He(0)},specular:{value:new He(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:yt.meshphong_vert,fragmentShader:yt.meshphong_frag},standard:{uniforms:Hn([Ze.common,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.roughnessmap,Ze.metalnessmap,Ze.fog,Ze.lights,{emissive:{value:new He(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:yt.meshphysical_vert,fragmentShader:yt.meshphysical_frag},toon:{uniforms:Hn([Ze.common,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.gradientmap,Ze.fog,Ze.lights,{emissive:{value:new He(0)}}]),vertexShader:yt.meshtoon_vert,fragmentShader:yt.meshtoon_frag},matcap:{uniforms:Hn([Ze.common,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.fog,{matcap:{value:null}}]),vertexShader:yt.meshmatcap_vert,fragmentShader:yt.meshmatcap_frag},points:{uniforms:Hn([Ze.points,Ze.fog]),vertexShader:yt.points_vert,fragmentShader:yt.points_frag},dashed:{uniforms:Hn([Ze.common,Ze.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:yt.linedashed_vert,fragmentShader:yt.linedashed_frag},depth:{uniforms:Hn([Ze.common,Ze.displacementmap]),vertexShader:yt.depth_vert,fragmentShader:yt.depth_frag},normal:{uniforms:Hn([Ze.common,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,{opacity:{value:1}}]),vertexShader:yt.meshnormal_vert,fragmentShader:yt.meshnormal_frag},sprite:{uniforms:Hn([Ze.sprite,Ze.fog]),vertexShader:yt.sprite_vert,fragmentShader:yt.sprite_frag},background:{uniforms:{uvTransform:{value:new dt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:yt.background_vert,fragmentShader:yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new dt}},vertexShader:yt.backgroundCube_vert,fragmentShader:yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:yt.cube_vert,fragmentShader:yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:yt.equirect_vert,fragmentShader:yt.equirect_frag},distance:{uniforms:Hn([Ze.common,Ze.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:yt.distance_vert,fragmentShader:yt.distance_frag},shadow:{uniforms:Hn([Ze.lights,Ze.fog,{color:{value:new He(0)},opacity:{value:1}}]),vertexShader:yt.shadow_vert,fragmentShader:yt.shadow_frag}};$i.physical={uniforms:Hn([$i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new dt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new dt},clearcoatNormalScale:{value:new Me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new dt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new dt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new dt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new dt},sheen:{value:0},sheenColor:{value:new He(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new dt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new dt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new dt},transmissionSamplerSize:{value:new Me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new dt},attenuationDistance:{value:0},attenuationColor:{value:new He(0)},specularColor:{value:new He(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new dt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new dt},anisotropyVector:{value:new Me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new dt}}]),vertexShader:yt.meshphysical_vert,fragmentShader:yt.meshphysical_frag};var Uc={r:0,b:0,g:0},G1=new Ye,fm=new dt;fm.set(-1,0,0,0,1,0,0,0,1);function V1(i,e,t,n,s,r){let o=new He(0),a=s===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,g=null;function m(w){let b=w.isScene===!0?w.background:null;if(b&&b.isTexture){let x=b.mapping;(x===ms||x===Ds||x===ga||x===va)&&w.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=p(w):b=e.get(b)}return b}function p(w){let b=w.background,x=f.get(w);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},f.set(w,x));let M=w.backgroundBlurriness;if(x.texture!==b||x.version!==b.pmremVersion||x.blurriness!==M){let P=b.image;if(!(P&&(b.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;g===null&&(g=new Wu(i)),x.renderTarget=g.fromTexture(b,M,x.renderTarget),x.texture!==b&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),b.addEventListener("dispose",x.onTextureDispose),x.texture=b),x.version=b.pmremVersion,x.blurriness=M}return x.renderTarget.texture}function v(w){let b=!1,x=m(w);x===null?_(o,a):x&&x.isColor&&(_(x,1),b=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(w,b){let x=m(b);x&&x.isCubeTexture?(c===void 0&&(c=new et(new mn(1,1,1),new Ct({name:"BackgroundCubeMaterial",uniforms:dr($i.backgroundCube.uniforms),vertexShader:$i.backgroundCube.vertexShader,fragmentShader:$i.backgroundCube.fragmentShader,side:Dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,P,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(G1.makeRotationFromEuler(b.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(fm),c.material.toneMapped=Et.getTransfer(x.colorSpace)!==zt,(h!==x||u!==x.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,d=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new et(new $t(2,2),new Ct({name:"BackgroundMaterial",uniforms:dr($i.background.uniforms),vertexShader:$i.background.vertexShader,fragmentShader:$i.background.fragmentShader,side:Ki,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=Et.getTransfer(x.colorSpace)!==zt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,u=x.version,d=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function _(w,b){w.getRGB(Uc,zu(i)),t.buffers.color.setClear(Uc.r,Uc.g,Uc.b,b,r)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return o},setClearColor:function(w,b=1){o.set(w),a=b,_(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(w){a=w,_(o,a)},render:v,addToRenderList:y,dispose:S}}function W1(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(B,O,k,Z,ne){let te=!1,Q=u(B,Z,k,O);r!==Q&&(r=Q,c(r.object)),te=f(B,Z,k,ne),te&&g(B,Z,k,ne),ne!==null&&e.update(ne,i.ELEMENT_ARRAY_BUFFER),(te||o)&&(o=!1,S(B,O,k,Z),ne!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(ne).buffer))}function l(){return i.createVertexArray()}function c(B){return i.bindVertexArray(B)}function h(B){return i.deleteVertexArray(B)}function u(B,O,k,Z){let ne=Z.wireframe===!0,te=n[O.id];te===void 0&&(te={},n[O.id]=te);let Q=B.isInstancedMesh===!0?B.id:0,oe=te[Q];oe===void 0&&(oe={},te[Q]=oe);let se=oe[k.id];se===void 0&&(se={},oe[k.id]=se);let de=se[ne];return de===void 0&&(de=d(l()),se[ne]=de),de}function d(B){let O=[],k=[],Z=[];for(let ne=0;ne<t;ne++)O[ne]=0,k[ne]=0,Z[ne]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:k,attributeDivisors:Z,object:B,attributes:{},index:null}}function f(B,O,k,Z){let ne=r.attributes,te=O.attributes,Q=0,oe=k.getAttributes();for(let se in oe)if(oe[se].location>=0){let Re=ne[se],De=te[se];if(De===void 0&&(se==="instanceMatrix"&&B.instanceMatrix&&(De=B.instanceMatrix),se==="instanceColor"&&B.instanceColor&&(De=B.instanceColor)),Re===void 0||Re.attribute!==De||De&&Re.data!==De.data)return!0;Q++}return r.attributesNum!==Q||r.index!==Z}function g(B,O,k,Z){let ne={},te=O.attributes,Q=0,oe=k.getAttributes();for(let se in oe)if(oe[se].location>=0){let Re=te[se];Re===void 0&&(se==="instanceMatrix"&&B.instanceMatrix&&(Re=B.instanceMatrix),se==="instanceColor"&&B.instanceColor&&(Re=B.instanceColor));let De={};De.attribute=Re,Re&&Re.data&&(De.data=Re.data),ne[se]=De,Q++}r.attributes=ne,r.attributesNum=Q,r.index=Z}function m(){let B=r.newAttributes;for(let O=0,k=B.length;O<k;O++)B[O]=0}function p(B){v(B,0)}function v(B,O){let k=r.newAttributes,Z=r.enabledAttributes,ne=r.attributeDivisors;k[B]=1,Z[B]===0&&(i.enableVertexAttribArray(B),Z[B]=1),ne[B]!==O&&(i.vertexAttribDivisor(B,O),ne[B]=O)}function y(){let B=r.newAttributes,O=r.enabledAttributes;for(let k=0,Z=O.length;k<Z;k++)O[k]!==B[k]&&(i.disableVertexAttribArray(k),O[k]=0)}function _(B,O,k,Z,ne,te,Q){Q===!0?i.vertexAttribIPointer(B,O,k,ne,te):i.vertexAttribPointer(B,O,k,Z,ne,te)}function S(B,O,k,Z){m();let ne=Z.attributes,te=k.getAttributes(),Q=O.defaultAttributeValues;for(let oe in te){let se=te[oe];if(se.location>=0){let de=ne[oe];if(de===void 0&&(oe==="instanceMatrix"&&B.instanceMatrix&&(de=B.instanceMatrix),oe==="instanceColor"&&B.instanceColor&&(de=B.instanceColor)),de!==void 0){let Re=de.normalized,De=de.itemSize,$e=e.get(de);if($e===void 0)continue;let ce=$e.buffer,re=$e.type,Ce=$e.bytesPerElement,Oe=re===i.INT||re===i.UNSIGNED_INT||de.gpuType===Kl;if(de.isInterleavedBufferAttribute){let ve=de.data,je=ve.isInterleavedBuffer===!0?ve.stride:ve.itemSize,J=de.offset;if(ve.isInstancedInterleavedBuffer||ve.isInstancedBufferAttribute){for(let C=0;C<se.locationSize;C++)v(se.location+C,ve.meshPerAttribute);B.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let C=0;C<se.locationSize;C++)p(se.location+C);i.bindBuffer(i.ARRAY_BUFFER,ce);for(let C=0;C<se.locationSize;C++)_(se.location+C,De/se.locationSize,re,Re,je*Ce,(J+De/se.locationSize*C)*Ce,Oe)}else{if(de.isInstancedBufferAttribute){for(let ve=0;ve<se.locationSize;ve++)v(se.location+ve,de.meshPerAttribute);B.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let ve=0;ve<se.locationSize;ve++)p(se.location+ve);i.bindBuffer(i.ARRAY_BUFFER,ce);for(let ve=0;ve<se.locationSize;ve++)_(se.location+ve,De/se.locationSize,re,Re,De*Ce,De/se.locationSize*ve*Ce,Oe)}}else if(Q!==void 0){let Re=Q[oe];if(Re!==void 0)switch(Re.length){case 2:i.vertexAttrib2fv(se.location,Re);break;case 3:i.vertexAttrib3fv(se.location,Re);break;case 4:i.vertexAttrib4fv(se.location,Re);break;default:i.vertexAttrib1fv(se.location,Re)}}}}y()}function w(){P();for(let B in n){let O=n[B];for(let k in O){let Z=O[k];for(let ne in Z){let te=Z[ne];for(let Q in te)h(te[Q].object),delete te[Q];delete Z[ne]}}delete n[B]}}function b(B){if(n[B.id]===void 0)return;let O=n[B.id];for(let k in O){let Z=O[k];for(let ne in Z){let te=Z[ne];for(let Q in te)h(te[Q].object),delete te[Q];delete Z[ne]}}delete n[B.id]}function x(B){for(let O in n){let k=n[O];for(let Z in k){let ne=k[Z];if(ne[B.id]===void 0)continue;let te=ne[B.id];for(let Q in te)h(te[Q].object),delete te[Q];delete ne[B.id]}}}function M(B){for(let O in n){let k=n[O],Z=B.isInstancedMesh===!0?B.id:0,ne=k[Z];if(ne!==void 0){for(let te in ne){let Q=ne[te];for(let oe in Q)h(Q[oe].object),delete Q[oe];delete ne[te]}delete k[Z],Object.keys(k).length===0&&delete n[O]}}}function P(){R(),o=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:R,dispose:w,releaseStatesOfGeometry:b,releaseStatesOfObject:M,releaseStatesOfProgram:x,initAttributes:m,enableAttribute:p,disableUnusedAttributes:y}}function q1(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function X1(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==si&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let M=x===Kt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==ii&&x!==An&&!M&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(at("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&at("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&at("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),v=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:m,maxCubemapSize:p,maxAttributes:v,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:S,maxSamples:w,samples:b}}function Y1(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Ti,a=new dt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,m=u.clipIntersection,p=u.clipShadows,v=i.get(u);if(!s||g===null||g.length===0||r&&!p)r?h(null):c();else{let y=r?0:n,_=y*4,S=v.clippingState||null;l.value=S,S=h(g,d,_,f);for(let w=0;w!==_;++w)S[w]=t[w];v.clippingState=S,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,g){let m=u!==null?u.length:0,p=null;if(m!==0){if(p=l.value,g!==!0||p===null){let v=f+m*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(p===null||p.length<v)&&(p=new Float32Array(v));for(let _=0,S=f;_!==m;++_,S+=4)o.copy(u[_]).applyMatrix4(y,a),o.normal.toArray(p,S),p[S+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=m,e.numIntersection=0,p}}var Yp=256,K1=3,Z1=20,dm=256,pm=16,$1=3,J1=new V,j1=new He,co=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Oc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=J1}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,m=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,m===null&&(e.background=l.getClearColor(j1));let p=new Ls(n,s,h);return p.position.copy(a),p.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=g,e.background=m,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Yp,Ta(e))}_fromTexture(e,t){e.mapping===ms||e.mapping===Ds?this._setSize(e.image.length===0?Yp:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=zc(e,!1,!1),n=Math.log2(e)-K1;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=zc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Q1(),this._integrationMaterial=ey());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/pm);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-$1)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(dm*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=ty());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function Q1(){return ho("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${dm}u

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
	`)}function ey(){return ho("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:pm}},`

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
	`)}function ty(){return ho("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Z1}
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
	`)}function ny(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===ga||f===va)if(e.has(d)){let g=e.get(d).texture;return a(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let m=new pr(g.height);return m.fromEquirectangularTexture(i,d),e.set(d,m),d.addEventListener("dispose",c),a(m.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,g=f===ga||f===va,m=f===ms||f===Ds;if(g||m){let p=t.get(d),v=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==v)return n===null&&(n=new co(i)),p=g?n.fromEquirectangular(d,p):n.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),p.texture;if(p!==void 0)return p.texture;{let y=d.image;return g&&y&&y.height>0||m&&y&&l(y)?(n===null&&(n=new co(i)),p=g?n.fromEquirectangular(d):n.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),d.addEventListener("dispose",h),p.texture):null}}}return d}function a(d,f){return f===ga?d.mapping=ms:f===va&&(d.mapping=Ds),d}function l(d){let f=0,g=6;for(let m=0;m<g;m++)d[m]!==void 0&&f++;return f===g}function c(d){let f=d.target;f.removeEventListener("dispose",c);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function iy(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&di("WebGLRenderer: "+n+" extension not supported."),s}}}function sy(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let p in g.attributes)e.remove(g.attributes[p]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let m=r.get(g);m&&(e.remove(m),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,m){return s[m.id]!==void 0||(m.addEventListener("dispose",a),s[m.id]=new WeakRef(m),o.register(m,m.id,m),t.memory.geometries++),m}function h(g){let m=g.attributes;for(let p in m)e.update(m[p],i.ARRAY_BUFFER)}function u(g){let m=g.index,p=g.attributes.position,v=0;if(p===void 0)return;let y=m!==null?m.count:p.count-1,_=p.count>=65535?sr:ir,S=new _(Math.ceil(y/3)*6,1),w=S.array;if(m!==null){let x=m.array;v=m.version;for(let M=0,P=0;M<y;M+=3){let R=x[M+0],B=x[M+1],O=x[M+2];w[P++]=R,w[P++]=B,w[P++]=B,w[P++]=O,w[P++]=O,w[P++]=R}}else{v=p.version;for(let x=0,M=0;x<y;x+=3){let P=x+0,R=x+1,B=x+2;w[M++]=P,w[M++]=R,w[M++]=R,w[M++]=B,w[M++]=B,w[M++]=P}}S.version=v;let b=r.get(g);b&&e.remove(b),r.set(g,S)}function d(g){let m=r.get(g);if(m){let p=g.index;p!==null&&m.version<p.version&&u(g)}else u(g);return r.get(g)}function f(){for(let g in s){let m=s[g].deref();m!==void 0&&l(m)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function ry(i,e,t){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*o),t.update(d,n,1)}function c(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*o,f),t.update(d,n,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let m=0;for(let p=0;p<f;p++)m+=d[p];t.update(m,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function oy(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:ht("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function ay(i,e,t){let n=new WeakMap,s=new vt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let P=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",P)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],v=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],_=0;f===!0&&(_=1),g===!0&&(_=2),m===!0&&(_=3);let S=a.attributes.position.count*_,w=1;S>e.maxTextureSize&&(w=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let b=new Float32Array(S*w*4*u),x=new Ho(b,S,w,u);x.type=An,x.needsUpdate=!0;let M=_*4;for(let R=0;R<u;R++){let B=p[R],O=v[R],k=y[R],Z=S*w*4*R;for(let ne=0;ne<B.count;ne++){let te=ne*M;f===!0&&(s.fromBufferAttribute(B,ne),b[Z+te+0]=s.x,b[Z+te+1]=s.y,b[Z+te+2]=s.z,b[Z+te+3]=0),g===!0&&(s.fromBufferAttribute(O,ne),b[Z+te+4]=s.x,b[Z+te+5]=s.y,b[Z+te+6]=s.z,b[Z+te+7]=0),m===!0&&(s.fromBufferAttribute(k,ne),b[Z+te+8]=s.x,b[Z+te+9]=s.y,b[Z+te+10]=s.z,b[Z+te+11]=k.itemSize===4?s.w:1)}}d={count:u,texture:x,size:new Me(S,w)},n.set(a,d),a.addEventListener("dispose",P)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let m=0;m<c.length;m++)f+=c[m];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function ly(i,e,t,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var cy={[fu]:"LINEAR_TONE_MAPPING",[du]:"REINHARD_TONE_MAPPING",[pu]:"CINEON_TONE_MAPPING",[mu]:"ACES_FILMIC_TONE_MAPPING",[vu]:"AGX_TONE_MAPPING",[xu]:"NEUTRAL_TONE_MAPPING",[gu]:"CUSTOM_TONE_MAPPING"};function hy(i,e,t,n,s,r){let o=new Zt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Mt;h.setAttribute("position",new _t([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new _t([0,2,0,0,2,0],2));let u=new Fl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new et(h,u),f=new Pi(-1,1,1,-1,0,1),g=null,m=null,p=!1,v,y=null,_=[],S=!1,w=performance.now();this.setSize=function(b,x){o.setSize(b,x),a!==null&&a.setSize(b,x),l!==null&&l.setSize(b,x);for(let M=0;M<_.length;M++){let P=_[M];P.setSize&&P.setSize(b,x)}},this.setEffects=function(b){_=b,S=_.length>0&&_[0].isRenderPass===!0;let x=o.width,M=o.height;_.length>0&&a===null&&(a=new Zt(x,M,{type:Kt,depthBuffer:!1,stencilBuffer:!1}),l=new Zt(x,M,{type:Kt,depthBuffer:!1,stencilBuffer:!1}));let P=s===!0&&_.some(R=>R.needsDepthTexture===!0);P!==(o.depthTexture!==null)&&(P===!0&&c===null&&(c=new Ri(x,M),r===!0&&(c.format=xi,c.type=gs)),o.dispose(),o.depthTexture=P?c:null,o.resolveDepthBuffer=P,o.storeMultisampledDepthBuffer=P);for(let R=0;R<_.length;R++){let B=_[R];B.setSize&&B.setSize(x,M),P&&B.needsDepthTexture===!0&&B.setDepthTexture&&B.setDepthTexture(c)}},this.begin=function(b,x){if(p||b.toneMapping===vi&&_.length===0)return!1;if(y=x,x!==null){let M=x.width,P=x.height;(o.width!==M||o.height!==P)&&this.setSize(M,P)}return S===!1&&b.setRenderTarget(o),v=b.toneMapping,b.toneMapping=vi,!0},this.hasRenderPass=function(){return S},this.end=function(b){b.toneMapping=v,p=!0;let x=performance.now(),M=(x-w)/1e3;w=x;let P=o,R=a;for(let B=0;B<_.length;B++){let O=_[B];O.enabled!==!1&&(O.render(b,R,P,M),O.needsSwap!==!1&&(P=R,R=R===a?l:a))}if(g!==b.outputColorSpace||m!==b.toneMapping){g=b.outputColorSpace,m=b.toneMapping,u.defines={},Et.getTransfer(g)===zt&&(u.defines.SRGB_TRANSFER="");let B=cy[m];B&&(u.defines[B]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=P.texture,b.setRenderTarget(y),b.render(d,f),y=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var mm=new vn,gm=new Ri(1,1),vm=new $o(1),xm=new Ho,ym=new nr,_m=new Zo,Kp=[],Zp=[],$p=new Float32Array(16),Jp=new Float32Array(9),jp=new Float32Array(4);function uo(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Kp[s];if(r===void 0&&(r=new Float32Array(s),Kp[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function xn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function yn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function kc(i,e){let t=Zp[e];t===void 0&&(t=new Int32Array(e),Zp[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function uy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function fy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xn(t,e))return;i.uniform2fv(this.addr,e),yn(t,e)}}function dy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(xn(t,e))return;i.uniform3fv(this.addr,e),yn(t,e)}}function py(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xn(t,e))return;i.uniform4fv(this.addr,e),yn(t,e)}}function my(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(xn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),yn(t,e)}else{if(xn(t,n))return;jp.set(n),i.uniformMatrix2fv(this.addr,!1,jp),yn(t,n)}}function gy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(xn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),yn(t,e)}else{if(xn(t,n))return;Jp.set(n),i.uniformMatrix3fv(this.addr,!1,Jp),yn(t,n)}}function vy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(xn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),yn(t,e)}else{if(xn(t,n))return;$p.set(n),i.uniformMatrix4fv(this.addr,!1,$p),yn(t,n)}}function xy(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function yy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xn(t,e))return;i.uniform2iv(this.addr,e),yn(t,e)}}function _y(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xn(t,e))return;i.uniform3iv(this.addr,e),yn(t,e)}}function My(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xn(t,e))return;i.uniform4iv(this.addr,e),yn(t,e)}}function by(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Sy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xn(t,e))return;i.uniform2uiv(this.addr,e),yn(t,e)}}function wy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xn(t,e))return;i.uniform3uiv(this.addr,e),yn(t,e)}}function Ey(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xn(t,e))return;i.uniform4uiv(this.addr,e),yn(t,e)}}function Hc(i){return i.version===0&&(i.compareFunction=Iu,i.needsUpdate=!0),i}function Ty(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Hc(gm):r=mm,t.setTexture2D(e||r,s)}function Ay(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||ym,s)}function Ry(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Hc(vm):r=_m,t.setTextureCube(e||r,s)}function Cy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||xm,s)}function Py(i){switch(i){case 5126:return uy;case 35664:return fy;case 35665:return dy;case 35666:return py;case 35674:return my;case 35675:return gy;case 35676:return vy;case 5124:case 35670:return xy;case 35667:case 35671:return yy;case 35668:case 35672:return _y;case 35669:case 35673:return My;case 5125:return by;case 36294:return Sy;case 36295:return wy;case 36296:return Ey;case 35678:case 36198:case 36298:case 36306:case 35682:return Ty;case 35679:case 36299:case 36307:return Ay;case 35680:case 36300:case 36308:case 36293:return Ry;case 36289:case 36303:case 36311:case 36292:return Cy}}function Iy(i,e){i.uniform1fv(this.addr,e)}function Ly(i,e){let t=uo(e,this.size,2);i.uniform2fv(this.addr,t)}function Ny(i,e){let t=uo(e,this.size,3);i.uniform3fv(this.addr,t)}function Dy(i,e){let t=uo(e,this.size,4);i.uniform4fv(this.addr,t)}function Uy(i,e){let t=uo(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Fy(i,e){let t=uo(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Oy(i,e){let t=uo(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function zy(i,e){i.uniform1iv(this.addr,e)}function By(i,e){i.uniform2iv(this.addr,e)}function ky(i,e){i.uniform3iv(this.addr,e)}function Hy(i,e){i.uniform4iv(this.addr,e)}function Gy(i,e){i.uniform1uiv(this.addr,e)}function Vy(i,e){i.uniform2uiv(this.addr,e)}function Wy(i,e){i.uniform3uiv(this.addr,e)}function qy(i,e){i.uniform4uiv(this.addr,e)}function Xy(i,e,t){let n=this.cache,s=e.length,r=kc(t,s);xn(n,r)||(i.uniform1iv(this.addr,r),yn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Hc(gm):o=mm;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function Yy(i,e,t){let n=this.cache,s=e.length,r=kc(t,s);xn(n,r)||(i.uniform1iv(this.addr,r),yn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||ym,r[o])}function Ky(i,e,t){let n=this.cache,s=e.length,r=kc(t,s);xn(n,r)||(i.uniform1iv(this.addr,r),yn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Hc(vm):o=_m;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function Zy(i,e,t){let n=this.cache,s=e.length,r=kc(t,s);xn(n,r)||(i.uniform1iv(this.addr,r),yn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||xm,r[o])}function $y(i){switch(i){case 5126:return Iy;case 35664:return Ly;case 35665:return Ny;case 35666:return Dy;case 35674:return Uy;case 35675:return Fy;case 35676:return Oy;case 5124:case 35670:return zy;case 35667:case 35671:return By;case 35668:case 35672:return ky;case 35669:case 35673:return Hy;case 5125:return Gy;case 36294:return Vy;case 36295:return Wy;case 36296:return qy;case 35678:case 36198:case 36298:case 36306:case 35682:return Xy;case 35679:case 36299:case 36307:return Yy;case 35680:case 36300:case 36308:case 36293:return Ky;case 36289:case 36303:case 36311:case 36292:return Zy}}var qu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Py(t.type)}},Xu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=$y(t.type)}},Yu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Gu=/(\w+)(\])?(\[|\.)?/g;function Qp(i,e){i.seq.push(e),i.map[e.id]=e}function Jy(i,e,t){let n=i.name,s=n.length;for(Gu.lastIndex=0;;){let r=Gu.exec(n),o=Gu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Qp(t,c===void 0?new qu(a,i,e):new Xu(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new Yu(a),Qp(t,u)),t=u}}}var lo=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);Jy(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function em(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var jy=37297,Qy=0;function e_(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var tm=new dt;function t_(i){Et._getMatrix(tm,Et.workingColorSpace,i);let e=`mat3( ${tm.elements.map(t=>t.toFixed(4))} )`;switch(Et.getTransfer(i)){case Bo:return[e,"LinearTransferOETF"];case zt:return[e,"sRGBTransferOETF"];default:return at("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function nm(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+e_(i.getShaderSource(e),a)}else return r}function n_(i,e){let t=t_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var i_={[fu]:"Linear",[du]:"Reinhard",[pu]:"Cineon",[mu]:"ACESFilmic",[vu]:"AgX",[xu]:"Neutral",[gu]:"Custom"};function s_(i,e){let t=i_[e];return t===void 0?(at("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Fc=new V;function r_(){Et.getLuminanceCoefficients(Fc);let i=Fc.x.toFixed(4),e=Fc.y.toFixed(4),t=Fc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function o_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ra).join(`
`)}function a_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function l_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Ra(i){return i!==""}function im(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function sm(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var c_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ku(i){return i.replace(c_,h_)}function h_(i,e){let t=yt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Ku(t)}var u_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function rm(i){return i.replace(u_,f_)}function f_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function om(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var d_={[Ns]:"SHADOWMAP_TYPE_PCF",[eo]:"SHADOWMAP_TYPE_VSM"};function p_(i){return d_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var m_={[Ds]:"ENVMAP_MODE_REFRACTION"};function g_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":m_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var v_={[uu]:"ENVMAP_BLENDING_MULTIPLY",[Mp]:"ENVMAP_BLENDING_MIX",[bp]:"ENVMAP_BLENDING_ADD"};function x_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":v_[i.combine]||"ENVMAP_BLENDING_NONE"}function y_(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=p_(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=g_(t),u=x_(t),d=o_(t),f=a_(r),g=s.createProgram(),m,p,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Ra).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Ra).join(`
`),p.length>0&&(p+=`
`)):(m=[om(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ra).join(`
`),p=[om(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==vi?"#define TONE_MAPPING":"",t.toneMapping!==vi?yt.tonemapping_pars_fragment:"",t.toneMapping!==vi?s_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",yt.colorspace_pars_fragment,n_("linearToOutputTexel",t.outputColorSpace),r_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ra).join(`
`)),o=Ku(o),o=im(o,t),o=sm(o,t),a=Ku(a),a=im(a,t),a=sm(a,t),o=rm(o),a=rm(a),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Nu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Nu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=v+m+o,_=v+p+a,S=em(s,s.VERTEX_SHADER,y),w=em(s,s.FRAGMENT_SHADER,_);s.attachShader(g,S),s.attachShader(g,w),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function b(R){if(i.debug.checkShaderErrors){let B=s.getProgramInfoLog(g)||"",O=s.getShaderInfoLog(S)||"",k=s.getShaderInfoLog(w)||"",Z=B.trim(),ne=O.trim(),te=k.trim(),Q=!0,oe=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(Q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,S,w);else{let se=nm(s,S,"vertex"),de=nm(s,w,"fragment");ht("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+Z+`
`+se+`
`+de)}else Z!==""?at("WebGLProgram: Program Info Log:",Z):(ne===""||te==="")&&(oe=!1);oe&&(R.diagnostics={runnable:Q,programLog:Z,vertexShader:{log:ne,prefix:m},fragmentShader:{log:te,prefix:p}})}s.deleteShader(S),s.deleteShader(w),x=new lo(s,g),M=l_(s,g)}let x;this.getUniforms=function(){return x===void 0&&b(this),x};let M;this.getAttributes=function(){return M===void 0&&b(this),M};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(g,jy)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Qy++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=S,this.fragmentShader=w,this}var __=0,Zu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new $u(e),t.set(e,n)),n}},$u=class{constructor(e){this.id=__++,this.code=e,this.usedTimes=0}};function M_(i){return i===Us||i===Sa||i===wa}function b_(i,e,t,n,s,r){let o=new kr,a=new Zu,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,M,P,R,B,O){let k=R.fog,Z=B.geometry,ne=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,te=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,Q=e.get(x.envMap||ne,te),oe=d[x.type],se=n.precision;x.precision!==null&&(se=n.getMaxPrecision(x.precision),se!==x.precision&&at("WebGLProgram.getParameters:",x.precision,"not supported, using",se,"instead."));let de=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Re=de!==void 0?de.length:0,De=0;Z.morphAttributes.position!==void 0&&(De=1),Z.morphAttributes.normal!==void 0&&(De=2),Z.morphAttributes.color!==void 0&&(De=3);let $e,ce,re,Ce;if(oe){let Ve=$i[oe];$e=Ve.vertexShader,ce=Ve.fragmentShader}else{$e=x.vertexShader,ce=x.fragmentShader;let Ve=a.getVertexShaderStage(x),xt=a.getFragmentShaderStage(x);a.update(x,Ve,xt),re=Ve.id,Ce=xt.id}let Oe=i.getRenderTarget(),ve=i.state.buffers.depth.getReversed(),je=B.isInstancedMesh===!0,J=B.isBatchedMesh===!0,C=!!x.map,Y=!!x.matcap,H=!!Q,I=H&&Q.isPMREMTexture===!0,W=!!x.aoMap,z=!!x.lightMap,G=!!x.bumpMap&&x.wireframe===!1,D=!!x.normalMap,F=!!x.displacementMap,L=!!x.emissiveMap,X=!!x.metalnessMap,ae=!!x.roughnessMap,Ae=x.anisotropy>0,U=x.clearcoat>0,ke=x.diffuseRoughness>0,we=x.dispersion>0,be=x.retroreflectivity>0,ee=x.iridescence>0,Le=x.sheen>0,pe=x.transmission>0,ue=Ae&&!!x.anisotropyMap,A=U&&!!x.clearcoatMap,E=U&&!!x.clearcoatNormalMap,$=U&&!!x.clearcoatRoughnessMap,_e=ke&&!!x.diffuseRoughnessMap,ge=ee&&!!x.iridescenceMap,ze=ee&&!!x.iridescenceThicknessMap,Be=Le&&!!x.sheenColorMap,xe=Le&&!!x.sheenRoughnessMap,K=!!x.specularMap,Ee=!!x.specularColorMap,Te=!!x.specularIntensityMap,N=pe&&!!x.transmissionMap,q=pe&&!!x.thicknessMap,ie=!!x.gradientMap,ye=!!x.alphaMap,Ne=x.alphaTest>0,Ue=!!x.alphaHash,We=!!x.extensions,Se=vi;x.toneMapped&&(Oe===null||Oe.isXRRenderTarget===!0)&&(Se=i.toneMapping);let ot=I?Q.isCompressedCubeTexture?Q.image[0].mipmaps:Q.mipmaps:null,Je={shaderID:oe,shaderType:x.type,shaderName:x.name,vertexShader:$e,fragmentShader:ce,defines:x.defines,customVertexShaderID:re,customFragmentShaderID:Ce,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:se,batching:J,batchingColor:J&&B._colorsTexture!==null,instancing:je,instancingColor:je&&B.instanceColor!==null,instancingMorph:je&&B.morphTexture!==null,outputColorSpace:Oe===null?i.outputColorSpace:Oe.isXRRenderTarget===!0?Oe.texture.colorSpace:Et.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:C,matcap:Y,envMap:H,envMapMode:H&&Q.mapping,envMapPMREM:I,envMapMaxLod:I?ot.length-1:null,envMapSize:I?ot[0].width:null,aoMap:W,lightMap:z,bumpMap:G,normalMap:D,displacementMap:F,emissiveMap:L,normalMapObjectSpace:D&&x.normalMapType===Tp,normalMapTangentSpace:D&&x.normalMapType===Ic,packedNormalMap:D&&x.normalMapType===Ic&&M_(x.normalMap.format),metalnessMap:X,roughnessMap:ae,anisotropy:Ae,anisotropyMap:ue,clearcoat:U,clearcoatMap:A,clearcoatNormalMap:E,clearcoatRoughnessMap:$,diffuseRoughness:ke,diffuseRoughnessMap:_e,dispersion:we,retroreflection:be,iridescence:ee,iridescenceMap:ge,iridescenceThicknessMap:ze,sheen:Le,sheenColorMap:Be,sheenRoughnessMap:xe,specularMap:K,specularColorMap:Ee,specularIntensityMap:Te,transmission:pe,transmissionMap:N,thicknessMap:q,gradientMap:ie,opaque:x.transparent===!1&&x.blending===to&&x.alphaToCoverage===!1,alphaMap:ye,alphaTest:Ne,alphaHash:Ue,combine:x.combine,mapUv:C&&f(x.map.channel),aoMapUv:W&&f(x.aoMap.channel),lightMapUv:z&&f(x.lightMap.channel),bumpMapUv:G&&f(x.bumpMap.channel),normalMapUv:D&&f(x.normalMap.channel),displacementMapUv:F&&f(x.displacementMap.channel),emissiveMapUv:L&&f(x.emissiveMap.channel),metalnessMapUv:X&&f(x.metalnessMap.channel),roughnessMapUv:ae&&f(x.roughnessMap.channel),anisotropyMapUv:ue&&f(x.anisotropyMap.channel),clearcoatMapUv:A&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:E&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:_e&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:ge&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:ze&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:Be&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:xe&&f(x.sheenRoughnessMap.channel),specularMapUv:K&&f(x.specularMap.channel),specularColorMapUv:Ee&&f(x.specularColorMap.channel),specularIntensityMapUv:Te&&f(x.specularIntensityMap.channel),transmissionMapUv:N&&f(x.transmissionMap.channel),thicknessMapUv:q&&f(x.thicknessMap.channel),alphaMapUv:ye&&f(x.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(D||Ae),vertexNormals:!!Z.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!Z.attributes.uv&&(C||ye),fog:!!k,useFog:x.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||Z.attributes.normal===void 0&&D===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ve,skinning:B.isSkinnedMesh===!0,hasPositionAttribute:Z.attributes.position!==void 0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:Re,morphTextureStride:De,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(Ve=>Ve.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:Se,decodeVideoTexture:C&&x.map.isVideoTexture===!0&&Et.getTransfer(x.map.colorSpace)===zt,decodeVideoTextureEmissive:L&&x.emissiveMap.isVideoTexture===!0&&Et.getTransfer(x.emissiveMap.colorSpace)===zt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===gi,flipSided:x.side===Dn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:We&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(We&&x.extensions.multiDraw===!0||J)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Je.vertexUv1s=l.has(1),Je.vertexUv2s=l.has(2),Je.vertexUv3s=l.has(3),l.clear(),Je}function m(x){let M=[];if(x.shaderID?M.push(x.shaderID):(M.push(x.customVertexShaderID),M.push(x.customFragmentShaderID)),x.defines!==void 0)for(let P in x.defines)M.push(P),M.push(x.defines[P]);return x.isRawShaderMaterial===!1&&(p(M,x),v(M,x)),M.push(x.customProgramCacheKey),M.join()}function p(x,M){x.push(M.precision),x.push(M.outputColorSpace),x.push(M.envMapMode),x.push(M.envMapPMREM),x.push(M.envMapMaxLod),x.push(M.envMapSize),x.push(M.mapUv),x.push(M.alphaMapUv),x.push(M.lightMapUv),x.push(M.aoMapUv),x.push(M.bumpMapUv),x.push(M.normalMapUv),x.push(M.displacementMapUv),x.push(M.emissiveMapUv),x.push(M.metalnessMapUv),x.push(M.roughnessMapUv),x.push(M.anisotropyMapUv),x.push(M.clearcoatMapUv),x.push(M.clearcoatNormalMapUv),x.push(M.clearcoatRoughnessMapUv),x.push(M.diffuseRoughnessMapUv),x.push(M.iridescenceMapUv),x.push(M.iridescenceThicknessMapUv),x.push(M.sheenColorMapUv),x.push(M.sheenRoughnessMapUv),x.push(M.specularMapUv),x.push(M.specularColorMapUv),x.push(M.specularIntensityMapUv),x.push(M.transmissionMapUv),x.push(M.thicknessMapUv),x.push(M.combine),x.push(M.fogExp2),x.push(M.sizeAttenuation),x.push(M.morphTargetsCount),x.push(M.numSunLights),x.push(M.numDirLights),x.push(M.numPointLights),x.push(M.numSpotLights),x.push(M.numSpotLightMaps),x.push(M.numHemiLights),x.push(M.numRectAreaLights),x.push(M.numSunLightShadows),x.push(M.numDirLightShadows),x.push(M.numPointLightShadows),x.push(M.numSpotLightShadows),x.push(M.numSpotLightShadowsWithMaps),x.push(M.numLightProbeGrids),x.push(M.shadowMapType),x.push(M.toneMapping),x.push(M.numClippingPlanes),x.push(M.numClipIntersection),x.push(M.depthPacking)}function v(x,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function y(x){let M=d[x.type],P;if(M){let R=$i[M];P=Hp.clone(R.uniforms)}else P=x.uniforms;return P}function _(x,M){let P=h.get(M);return P!==void 0?++P.usedTimes:(P=new y_(i,M,x,s),c.push(P),h.set(M,P)),P}function S(x){if(--x.usedTimes===0){let M=c.indexOf(x);c[M]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function w(x){a.remove(x)}function b(){a.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:y,acquireProgram:_,releaseProgram:S,releaseShaderCache:w,programs:c,dispose:b}}function S_(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function w_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function am(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function lm(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,g,m,p,v){let y=i[e];return y===void 0?(y={id:d.id,object:d,geometry:f,material:g,materialVariant:o(d),groupOrder:m,renderOrder:d.renderOrder,z:p,group:v},i[e]=y):(y.id=d.id,y.object=d,y.geometry=f,y.material=g,y.materialVariant=o(d),y.groupOrder=m,y.renderOrder=d.renderOrder,y.z=p,y.group=v),e++,y}function l(d,f,g,m,p,v,y){y.reversedDepth===!0&&(p=-p);let _=a(d,f,g,m,p,v);g.transmission>0?n.push(_):g.transparent===!0?s.push(_):t.push(_)}function c(d,f,g,m,p,v){let y=a(d,f,g,m,p,v);g.transmission>0?n.unshift(y):g.transparent===!0?s.unshift(y):t.unshift(y)}function h(d,f){t.length>1&&t.sort(d||w_),n.length>1&&n.sort(f||am),s.length>1&&s.sort(f||am)}function u(){for(let d=e,f=i.length;d<f;d++){let g=i[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function E_(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new lm,i.set(n,[o])):s>=r.length?(o=new lm,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function T_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new V,color:new He};break;case"SpotLight":t={position:new V,direction:new V,color:new He,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new He,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new He,groundColor:new He};break;case"RectAreaLight":t={color:new He,position:new V,halfWidth:new V,halfHeight:new V};break}return i[e.id]=t,t}}}function A_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var R_=0;function C_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function P_(i){let e=new T_,t=A_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new V,r=new Ye,o=new Ye;function a(c){let h=0,u=0,d=0,f=0,g=0,m=0,p=0,v=0,y=0,_=0,S=0,w=0,b=0,x=0,M=0,P=0;c.sort(C_);for(let B=0,O=c.length;B<O;B++){let k=c[B],Z=k.color,ne=k.intensity,te=k.distance,Q=null;if(k.shadow&&k.shadow.map&&(k.shadow.map.texture.format===Us?Q=k.shadow.map.texture:Q=k.shadow.map.depthTexture||k.shadow.map.texture),k.isAmbientLight)h+=Z.r*ne,u+=Z.g*ne,d+=Z.b*ne;else if(k.isSunLight){let oe=e.get(k);if(oe.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let se=k.shadow,de=t.get(k);de.shadowIntensity=se.intensity,de.shadowBias=se.bias,de.shadowNormalBias=se.normalBias,de.shadowRadius=se.radius,de.shadowMapSize.copy(se.mapSize).multiply(se.getFrameExtents()),n.sunShadow[g]=de,n.sunShadowMap[g]=Q;let Re=se.getViewportCount();for(let De=0;De<Re;De++)n.sunShadowMatrix[m+De]=se.getMatrix(De),n.sunShadowCascade[m+De]=se._cascadeData[De];m+=Re,g++}n.sun[f]=oe,f++}else if(k.isDirectionalLight){let oe=e.get(k);if(oe.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let se=k.shadow,de=t.get(k);de.shadowIntensity=se.intensity,de.shadowBias=se.bias,de.shadowNormalBias=se.normalBias,de.shadowRadius=se.radius,de.shadowMapSize=se.mapSize,n.directionalShadow[p]=de,n.directionalShadowMap[p]=Q,n.directionalShadowMatrix[p]=k.shadow.matrix,w++}n.directional[p]=oe,p++}else if(k.isSpotLight){let oe=e.get(k);oe.position.setFromMatrixPosition(k.matrixWorld),oe.color.copy(Z).multiplyScalar(ne),oe.distance=te,oe.coneCos=Math.cos(k.angle),oe.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),oe.decay=k.decay,n.spot[y]=oe;let se=k.shadow;if(k.map&&(n.spotLightMap[M]=k.map,M++,se.updateMatrices(k),k.castShadow&&P++),n.spotLightMatrix[y]=se.matrix,k.castShadow){let de=t.get(k);de.shadowIntensity=se.intensity,de.shadowBias=se.bias,de.shadowNormalBias=se.normalBias,de.shadowRadius=se.radius,de.shadowMapSize=se.mapSize,n.spotShadow[y]=de,n.spotShadowMap[y]=Q,x++}y++}else if(k.isRectAreaLight){let oe=e.get(k);oe.color.copy(Z).multiplyScalar(ne),oe.halfWidth.set(k.width*.5,0,0),oe.halfHeight.set(0,k.height*.5,0),n.rectArea[_]=oe,_++}else if(k.isPointLight){let oe=e.get(k);if(oe.color.copy(k.color).multiplyScalar(k.intensity),oe.distance=k.distance,oe.decay=k.decay,k.castShadow){let se=k.shadow,de=t.get(k);de.shadowIntensity=se.intensity,de.shadowBias=se.bias,de.shadowNormalBias=se.normalBias,de.shadowRadius=se.radius,de.shadowMapSize=se.mapSize,de.shadowCameraNear=se.camera.near,de.shadowCameraFar=se.camera.far,n.pointShadow[v]=de,n.pointShadowMap[v]=Q,n.pointShadowMatrix[v]=k.shadow.matrix,b++}n.point[v]=oe,v++}else if(k.isHemisphereLight){let oe=e.get(k);oe.skyColor.copy(k.color).multiplyScalar(ne),oe.groundColor.copy(k.groundColor).multiplyScalar(ne),n.hemi[S]=oe,S++}}_>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ze.LTC_FLOAT_1,n.rectAreaLTC2=Ze.LTC_FLOAT_2):(n.rectAreaLTC1=Ze.LTC_HALF_1,n.rectAreaLTC2=Ze.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let R=n.hash;(R.sunLength!==f||R.directionalLength!==p||R.pointLength!==v||R.spotLength!==y||R.rectAreaLength!==_||R.hemiLength!==S||R.numSunShadows!==g||R.numDirectionalShadows!==w||R.numPointShadows!==b||R.numSpotShadows!==x||R.numSpotMaps!==M)&&(n.sun.length=f,n.directional.length=p,n.spot.length=y,n.rectArea.length=_,n.point.length=v,n.hemi.length=S,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=m,n.sunShadowCascade.length=m,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+M-P,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=P,R.sunLength=f,R.directionalLength=p,R.pointLength=v,R.spotLength=y,R.rectAreaLength=_,R.hemiLength=S,R.numSunShadows=g,R.numDirectionalShadows=w,R.numPointShadows=b,R.numSpotShadows=x,R.numSpotMaps=M,n.version=R_++)}function l(c,h){let u=0,d=0,f=0,g=0,m=0,p=0,v=h.matrixWorldInverse;for(let y=0,_=c.length;y<_;y++){let S=c[y];if(S.isSunLight){let w=n.sun[u];w.direction.setFromMatrixPosition(S.matrixWorld),w.direction.transformDirection(v),u++}else if(S.isDirectionalLight){let w=n.directional[d];w.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(v),d++}else if(S.isSpotLight){let w=n.spot[g];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(v),w.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(v),g++}else if(S.isRectAreaLight){let w=n.rectArea[m];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(v),o.identity(),r.copy(S.matrixWorld),r.premultiply(v),o.extractRotation(r),w.halfWidth.set(S.width*.5,0,0),w.halfHeight.set(0,S.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),m++}else if(S.isPointLight){let w=n.point[f];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(v),f++}else if(S.isHemisphereLight){let w=n.hemi[p];w.direction.setFromMatrixPosition(S.matrixWorld),w.direction.transformDirection(v),p++}}}return{setup:a,setupView:l,state:n}}function cm(i){let e=new P_(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):t.push(u)}function a(u){n.push(u)}function l(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function I_(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new cm(i),e.set(s,[a])):r>=o.length?(a=new cm(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var L_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,N_=`uniform sampler2D shadow_pass;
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
}`,D_=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],U_=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],hm=new Ye,Aa=new V,Vu=new V;function F_(i,e,t){let n=new As,s=new Me,r=new Me,o=new vt,a=new Ol,l=new zl,c={},h=t.maxTextureSize,u={[Ki]:Dn,[Dn]:Ki,[gi]:gi},d=new Ct({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Me},radius:{value:4}},vertexShader:L_,fragmentShader:N_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new Mt;g.setAttribute("position",new ft(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let m=new et(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ns;let v=this.type;this.render=function(b,x,M){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;this.type===rp&&(at("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ns);let P=i.getRenderTarget(),R=i.getActiveCubeFace(),B=i.getActiveMipmapLevel(),O=i.state;O.setBlending(ur),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let k=v!==this.type;k&&x.traverse(function(Z){Z.material&&(Array.isArray(Z.material)?Z.material.forEach(ne=>ne.needsUpdate=!0):Z.material.needsUpdate=!0)});for(let Z=0,ne=b.length;Z<ne;Z++){let te=b[Z],Q=te.shadow;if(Q===void 0){at("WebGLShadowMap:",te,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;s.copy(Q.mapSize);let oe=Q.getFrameExtents();s.multiply(oe),r.copy(Q.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/oe.x),s.x=r.x*oe.x,Q.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/oe.y),s.y=r.y*oe.y,Q.mapSize.y=r.y));let se=i.state.buffers.depth.getReversed();if(Q.camera._reversedDepth=se,Q.map===null||k===!0){if(Q.map!==null&&(Q.map.depthTexture!==null&&(Q.map.depthTexture.dispose(),Q.map.depthTexture=null),Q.map.dispose()),this.type===eo){if(te.isPointLight){at("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Q.map=new Zt(s.x,s.y,{format:Us,type:Kt,minFilter:bt,magFilter:bt,generateMipmaps:!1}),Q.map.texture.name=te.name+".shadowMap",Q.map.depthTexture=new Ri(s.x,s.y,An),Q.map.depthTexture.name=te.name+".shadowMapDepth",Q.map.depthTexture.format=Gi,Q.map.depthTexture.compareFunction=null,Q.map.depthTexture.minFilter=Gt,Q.map.depthTexture.magFilter=Gt}else te.isPointLight?(Q.map=new pr(s.x),Q.map.depthTexture=new $o(s.x,Ii)):(Q.map=new Zt(s.x,s.y),Q.map.depthTexture=new Ri(s.x,s.y,Ii)),Q.map.depthTexture.name=te.name+".shadowMap",Q.map.depthTexture.format=Gi,this.type===Ns?(Q.map.depthTexture.compareFunction=se?Pu:Cu,Q.map.depthTexture.minFilter=bt,Q.map.depthTexture.magFilter=bt):(Q.map.depthTexture.compareFunction=null,Q.map.depthTexture.minFilter=Gt,Q.map.depthTexture.magFilter=Gt);Q.camera.updateProjectionMatrix()}Q.map.isWebGLCubeRenderTarget!==!0&&(Q.map.width!==s.x||Q.map.height!==s.y)&&Q.map.setSize(s.x,s.y);let de=Q.map.isWebGLCubeRenderTarget?6:Q.getViewportCount();te.isPointLight!==!0&&Q.updateMatrices(te,M);let Re=(Q.camera.layers.mask&4294967294)!==0?Q.camera.layers:M.layers;for(let De=0;De<de;De++){let $e=Q.getCamera(De);if(te.isPointLight){let ce=Q.camera,re=Q.matrix,Ce=te.distance||ce.far;Ce!==ce.far&&(ce.far=Ce,ce.updateProjectionMatrix()),Aa.setFromMatrixPosition(te.matrixWorld),ce.position.copy(Aa),Vu.copy(ce.position),Vu.add(D_[De]),ce.up.copy(U_[De]),ce.lookAt(Vu),ce.updateMatrixWorld(),re.makeTranslation(-Aa.x,-Aa.y,-Aa.z),hm.multiplyMatrices(ce.projectionMatrix,ce.matrixWorldInverse),Q._frustum.setFromProjectionMatrix(hm,ce.coordinateSystem,ce.reversedDepth)}if(Q.map.isWebGLCubeRenderTarget)i.setRenderTarget(Q.map,De),i.clear();else{De===0&&(i.setRenderTarget(Q.map),i.clear());let ce=Q.getViewport(De);o.set(r.x*ce.x,r.y*ce.y,r.x*ce.z,r.y*ce.w),O.viewport(o)}n=Q.getFrustum(De),S(x,M,$e,te,Re,this.type)}Q.isPointLightShadow!==!0&&this.type===eo&&y(Q,M),Q.needsUpdate=!1}v=this.type,p.needsUpdate=!1,i.setRenderTarget(P,R,B)};function y(b,x){let M=e.update(m);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new Zt(s.x,s.y,{format:Us,type:Kt}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),d.uniforms.shadow_pass.value=b.map.depthTexture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(x,null,M,d,m,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(x,null,M,f,m,null)}function _(b,x,M,P){let R=null,B=M.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(B!==void 0)R=B;else if(R=M.isPointLight===!0?l:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let O=R.uuid,k=x.uuid,Z=c[O];Z===void 0&&(Z={},c[O]=Z);let ne=Z[k];ne===void 0&&(ne=R.clone(),Z[k]=ne,x.addEventListener("dispose",w)),R=ne}if(R.visible=x.visible,R.wireframe=x.wireframe,P===eo?R.side=x.shadowSide!==null?x.shadowSide:x.side:R.side=x.shadowSide!==null?x.shadowSide:u[x.side],R.alphaMap=x.alphaMap,R.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,R.map=x.map,R.clipShadows=x.clipShadows,R.clippingPlanes=x.clippingPlanes,R.clipIntersection=x.clipIntersection,R.displacementMap=x.displacementMap,R.displacementScale=x.displacementScale,R.displacementBias=x.displacementBias,R.wireframeLinewidth=x.wireframeLinewidth,R.linewidth=x.linewidth,M.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let O=i.properties.get(R);O.light=M}return R}function S(b,x,M,P,R,B){if(b.visible===!1)return;if(b.layers.test(R)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&B===eo)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,b.matrixWorld);let Z=e.update(b),ne=b.material;if(Array.isArray(ne)){let te=Z.groups;for(let Q=0,oe=te.length;Q<oe;Q++){let se=te[Q],de=ne[se.materialIndex];if(de&&de.visible){let Re=_(b,de,P,B);b.onBeforeShadow(i,b,x,M,Z,Re,se),i.renderBufferDirect(M,null,Z,Re,b,se),b.onAfterShadow(i,b,x,M,Z,Re,se)}}}else if(ne.visible){let te=_(b,ne,P,B);b.onBeforeShadow(i,b,x,M,Z,te,null),i.renderBufferDirect(M,null,Z,te,b,null),b.onAfterShadow(i,b,x,M,Z,te,null)}}let k=b.children;for(let Z=0,ne=k.length;Z<ne;Z++)S(k[Z],x,M,P,R,B)}function w(b){b.target.removeEventListener("dispose",w);for(let M in c){let P=c[M],R=b.target.uuid;R in P&&(P[R].dispose(),delete P[R])}}}function O_(i,e){function t(){let N=!1,q=new vt,ie=null,ye=new vt(0,0,0,0);return{setMask:function(Ne){ie!==Ne&&!N&&(i.colorMask(Ne,Ne,Ne,Ne),ie=Ne)},setLocked:function(Ne){N=Ne},setClear:function(Ne,Ue,We,Se,ot){ot===!0&&(Ne*=Se,Ue*=Se,We*=Se),q.set(Ne,Ue,We,Se),ye.equals(q)===!1&&(i.clearColor(Ne,Ue,We,Se),ye.copy(q))},reset:function(){N=!1,ie=null,ye.set(-1,0,0,0)}}}function n(){let N=!1,q=!1,ie=null,ye=null,Ne=null;return{setReversed:function(Ue){if(q!==Ue){let We=e.get("EXT_clip_control");Ue?We.clipControlEXT(We.LOWER_LEFT_EXT,We.ZERO_TO_ONE_EXT):We.clipControlEXT(We.LOWER_LEFT_EXT,We.NEGATIVE_ONE_TO_ONE_EXT),q=Ue;let Se=Ne;Ne=null,this.setClear(Se)}},getReversed:function(){return q},setTest:function(Ue){Ue?ve(i.DEPTH_TEST):je(i.DEPTH_TEST)},setMask:function(Ue){ie!==Ue&&!N&&(i.depthMask(Ue),ie=Ue)},setFunc:function(Ue){if(q&&(Ue=Up[Ue]),ye!==Ue){switch(Ue){case yl:i.depthFunc(i.NEVER);break;case _l:i.depthFunc(i.ALWAYS);break;case Ml:i.depthFunc(i.LESS);break;case Es:i.depthFunc(i.LEQUAL);break;case bl:i.depthFunc(i.EQUAL);break;case Sl:i.depthFunc(i.GEQUAL);break;case wl:i.depthFunc(i.GREATER);break;case El:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ye=Ue}},setLocked:function(Ue){N=Ue},setClear:function(Ue){Ne!==Ue&&(Ne=Ue,q&&(Ue=1-Ue),i.clearDepth(Ue))},reset:function(){N=!1,ie=null,ye=null,Ne=null,q=!1}}}function s(){let N=!1,q=null,ie=null,ye=null,Ne=null,Ue=null,We=null,Se=null,ot=null;return{setTest:function(Je){N||(Je?ve(i.STENCIL_TEST):je(i.STENCIL_TEST))},setMask:function(Je){q!==Je&&!N&&(i.stencilMask(Je),q=Je)},setFunc:function(Je,Ve,xt){(ie!==Je||ye!==Ve||Ne!==xt)&&(i.stencilFunc(Je,Ve,xt),ie=Je,ye=Ve,Ne=xt)},setOp:function(Je,Ve,xt){(Ue!==Je||We!==Ve||Se!==xt)&&(i.stencilOp(Je,Ve,xt),Ue=Je,We=Ve,Se=xt)},setLocked:function(Je){N=Je},setClear:function(Je){ot!==Je&&(i.clearStencil(Je),ot=Je)},reset:function(){N=!1,q=null,ie=null,ye=null,Ne=null,Ue=null,We=null,Se=null,ot=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,g=[],m=null,p=!1,v=null,y=null,_=null,S=null,w=null,b=null,x=null,M=new He(0,0,0),P=0,R=!1,B=null,O=null,k=null,Z=null,ne=null,te=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Q=!1,oe=0,se=i.getParameter(i.VERSION);se.indexOf("WebGL")!==-1?(oe=parseFloat(/^WebGL (\d)/.exec(se)[1]),Q=oe>=1):se.indexOf("OpenGL ES")!==-1&&(oe=parseFloat(/^OpenGL ES (\d)/.exec(se)[1]),Q=oe>=2);let de=null,Re={},De=i.getParameter(i.SCISSOR_BOX),$e=i.getParameter(i.VIEWPORT),ce=new vt().fromArray(De),re=new vt().fromArray($e);function Ce(N,q,ie,ye){let Ne=new Uint8Array(4),Ue=i.createTexture();i.bindTexture(N,Ue),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let We=0;We<ie;We++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(q,0,i.RGBA,1,1,ye,0,i.RGBA,i.UNSIGNED_BYTE,Ne):i.texImage2D(q+We,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ne);return Ue}let Oe={};Oe[i.TEXTURE_2D]=Ce(i.TEXTURE_2D,i.TEXTURE_2D,1),Oe[i.TEXTURE_CUBE_MAP]=Ce(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Oe[i.TEXTURE_2D_ARRAY]=Ce(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Oe[i.TEXTURE_3D]=Ce(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ve(i.DEPTH_TEST),o.setFunc(Es),D(!1),F(ou),ve(i.CULL_FACE),z(ur);function ve(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function je(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function J(N,q){return N===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===q&&d[i.READ_FRAMEBUFFER]===q?!1:(i.bindFramebuffer(i.FRAMEBUFFER,q),d[i.DRAW_FRAMEBUFFER]=q,d[i.READ_FRAMEBUFFER]=q,!0):d[N]===q?!1:(i.bindFramebuffer(N,q),d[N]=q,!0)}function C(N){return N===i.FRAMEBUFFER&&(N=i.DRAW_FRAMEBUFFER),d[N]||null}function Y(N,q){let ie=g,ye=!1;if(N){ie=f.get(q),ie===void 0&&(ie=[],f.set(q,ie));let Ne=N.textures;if(ie.length!==Ne.length||ie[0]!==i.COLOR_ATTACHMENT0){for(let Ue=0,We=Ne.length;Ue<We;Ue++)ie[Ue]=i.COLOR_ATTACHMENT0+Ue;ie.length=Ne.length,ye=!0}}else ie[0]!==i.BACK&&(ie[0]=i.BACK,ye=!0);ye&&i.drawBuffers(ie)}function H(N){return m!==N?(i.useProgram(N),m=N,!0):!1}let I={[fr]:i.FUNC_ADD,[op]:i.FUNC_SUBTRACT,[ap]:i.FUNC_REVERSE_SUBTRACT};I[lp]=i.MIN,I[cp]=i.MAX;let W={[ma]:i.ZERO,[no]:i.ONE,[hp]:i.SRC_COLOR,[io]:i.SRC_ALPHA,[gp]:i.SRC_ALPHA_SATURATE,[pp]:i.DST_COLOR,[fp]:i.DST_ALPHA,[up]:i.ONE_MINUS_SRC_COLOR,[so]:i.ONE_MINUS_SRC_ALPHA,[mp]:i.ONE_MINUS_DST_COLOR,[dp]:i.ONE_MINUS_DST_ALPHA,[vp]:i.CONSTANT_COLOR,[xp]:i.ONE_MINUS_CONSTANT_COLOR,[yp]:i.CONSTANT_ALPHA,[_p]:i.ONE_MINUS_CONSTANT_ALPHA};function z(N,q,ie,ye,Ne,Ue,We,Se,ot,Je){if(N===ur){p===!0&&(je(i.BLEND),p=!1);return}if(p===!1&&(ve(i.BLEND),p=!0),N!==pa){if(N!==v||Je!==R){if((y!==fr||w!==fr)&&(i.blendEquation(i.FUNC_ADD),y=fr,w=fr),Je)switch(N){case to:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case lu:i.blendFunc(i.ONE,i.ONE);break;case cu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case hu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ht("WebGLState: Invalid blending: ",N);break}else switch(N){case to:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case lu:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case cu:ht("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case hu:ht("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ht("WebGLState: Invalid blending: ",N);break}_=null,S=null,b=null,x=null,M.set(0,0,0),P=0,v=N,R=Je}return}Ne=Ne||q,Ue=Ue||ie,We=We||ye,(q!==y||Ne!==w)&&(i.blendEquationSeparate(I[q],I[Ne]),y=q,w=Ne),(ie!==_||ye!==S||Ue!==b||We!==x)&&(i.blendFuncSeparate(W[ie],W[ye],W[Ue],W[We]),_=ie,S=ye,b=Ue,x=We),(Se.equals(M)===!1||ot!==P)&&(i.blendColor(Se.r,Se.g,Se.b,ot),M.copy(Se),P=ot),v=N,R=!1}function G(N,q){N.side===gi?je(i.CULL_FACE):ve(i.CULL_FACE);let ie=N.side===Dn;q&&(ie=!ie),D(ie),N.blending===to&&N.transparent===!1?z(ur):z(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);let ye=N.stencilWrite;a.setTest(ye),ye&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),X(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ve(i.SAMPLE_ALPHA_TO_COVERAGE):je(i.SAMPLE_ALPHA_TO_COVERAGE)}function D(N){B!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),B=N)}function F(N){N!==ip?(ve(i.CULL_FACE),N!==O&&(N===ou?i.cullFace(i.BACK):N===sp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):je(i.CULL_FACE),O=N}function L(N){N!==k&&(Q&&i.lineWidth(N),k=N)}function X(N,q,ie){N?(ve(i.POLYGON_OFFSET_FILL),(Z!==q||ne!==ie)&&(Z=q,ne=ie,o.getReversed()&&(q=-q,ie=-ie),i.polygonOffset(q,ie))):je(i.POLYGON_OFFSET_FILL)}function ae(N){N?ve(i.SCISSOR_TEST):je(i.SCISSOR_TEST)}function Ae(N){N===void 0&&(N=i.TEXTURE0+te-1),de!==N&&(i.activeTexture(N),de=N)}function U(N,q,ie){ie===void 0&&(de===null?ie=i.TEXTURE0+te-1:ie=de);let ye=Re[ie];ye===void 0&&(ye={type:void 0,texture:void 0},Re[ie]=ye),(ye.type!==N||ye.texture!==q)&&(de!==ie&&(i.activeTexture(ie),de=ie),i.bindTexture(N,q||Oe[N]),ye.type=N,ye.texture=q)}function ke(){let N=Re[de];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function we(){try{i.compressedTexImage2D(...arguments)}catch(N){ht("WebGLState:",N)}}function be(){try{i.compressedTexImage3D(...arguments)}catch(N){ht("WebGLState:",N)}}function ee(){try{i.texSubImage2D(...arguments)}catch(N){ht("WebGLState:",N)}}function Le(){try{i.texSubImage3D(...arguments)}catch(N){ht("WebGLState:",N)}}function pe(){try{i.compressedTexSubImage2D(...arguments)}catch(N){ht("WebGLState:",N)}}function ue(){try{i.compressedTexSubImage3D(...arguments)}catch(N){ht("WebGLState:",N)}}function A(){try{i.texStorage2D(...arguments)}catch(N){ht("WebGLState:",N)}}function E(){try{i.texStorage3D(...arguments)}catch(N){ht("WebGLState:",N)}}function $(){try{i.texImage2D(...arguments)}catch(N){ht("WebGLState:",N)}}function _e(){try{i.texImage3D(...arguments)}catch(N){ht("WebGLState:",N)}}function ge(N){return u[N]!==void 0?u[N]:i.getParameter(N)}function ze(N,q){u[N]!==q&&(i.pixelStorei(N,q),u[N]=q)}function Be(N){ce.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),ce.copy(N))}function xe(N){re.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),re.copy(N))}function K(N,q){let ie=c.get(q);ie===void 0&&(ie=new WeakMap,c.set(q,ie));let ye=ie.get(N);ye===void 0&&(ye=i.getUniformBlockIndex(q,N.name),i.uniformBlockBinding(q,ye,ye),ie.set(N,ye))}function Ee(N,q,ie){let Ne=c.get(q).get(N);l[Ne]!==ie&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ne,ie),l[Ne]=ie)}function Te(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},de=null,Re={},d={},l={},f=new WeakMap,g=[],m=null,p=!1,v=null,y=null,_=null,S=null,w=null,b=null,x=null,M=new He(0,0,0),P=0,R=!1,B=null,O=null,k=null,Z=null,ne=null,ce.set(0,0,i.canvas.width,i.canvas.height),re.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ve,disable:je,bindFramebuffer:J,getBoundFramebuffer:C,drawBuffers:Y,useProgram:H,setBlending:z,setMaterial:G,setFlipSided:D,setCullFace:F,setLineWidth:L,setPolygonOffset:X,setScissorTest:ae,activeTexture:Ae,bindTexture:U,unbindTexture:ke,compressedTexImage2D:we,compressedTexImage3D:be,texImage2D:$,texImage3D:_e,pixelStorei:ze,getParameter:ge,updateUBOMapping:K,uniformBlockBinding:Ee,texStorage2D:A,texStorage3D:E,texSubImage2D:ee,texSubImage3D:Le,compressedTexSubImage2D:pe,compressedTexSubImage3D:ue,scissor:Be,viewport:xe,reset:Te}}function z_(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Me,h=new WeakMap,u=new Set,d,f=new WeakMap,g=new Set,m=new FinalizationRegistry(A=>g.delete(A)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(A,E){return p?new OffscreenCanvas(A,E):Or("canvas")}function y(A,E,$){let _e=1,ge=ue(A);if((ge.width>$||ge.height>$)&&(_e=$/Math.max(ge.width,ge.height)),_e<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let ze=Math.floor(_e*ge.width),Be=Math.floor(_e*ge.height);d===void 0&&(d=v(ze,Be));let xe=E?v(ze,Be):d;return xe.width=ze,xe.height=Be,xe.getContext("2d").drawImage(A,0,0,ze,Be),at("WebGLRenderer: Texture has been resized from ("+ge.width+"x"+ge.height+") to ("+ze+"x"+Be+")."),xe}else return"data"in A&&at("WebGLRenderer: Image in DataTexture is too big ("+ge.width+"x"+ge.height+")."),A;return A}function _(A){return A.type===An&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:A.generateMipmaps}function S(A){i.generateMipmap(A)}function w(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(A,E,$,_e,ge,ze=!1){if(A!==null){if(i[A]!==void 0)return i[A];at("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let Be;_e&&(Be=e.get("EXT_texture_norm16"),Be||at("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let xe=E;if(E===i.RED&&($===i.FLOAT&&(xe=i.R32F),$===i.HALF_FLOAT&&(xe=i.R16F),$===i.UNSIGNED_BYTE&&(xe=i.R8),$===i.UNSIGNED_SHORT&&Be&&(xe=Be.R16_EXT),$===i.SHORT&&Be&&(xe=Be.R16_SNORM_EXT)),E===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(xe=i.R8UI),$===i.UNSIGNED_SHORT&&(xe=i.R16UI),$===i.UNSIGNED_INT&&(xe=i.R32UI),$===i.BYTE&&(xe=i.R8I),$===i.SHORT&&(xe=i.R16I),$===i.INT&&(xe=i.R32I)),E===i.RG&&($===i.FLOAT&&(xe=i.RG32F),$===i.HALF_FLOAT&&(xe=i.RG16F),$===i.UNSIGNED_BYTE&&(xe=i.RG8),$===i.UNSIGNED_SHORT&&Be&&(xe=Be.RG16_EXT),$===i.SHORT&&Be&&(xe=Be.RG16_SNORM_EXT)),E===i.RG_INTEGER&&($===i.UNSIGNED_BYTE&&(xe=i.RG8UI),$===i.UNSIGNED_SHORT&&(xe=i.RG16UI),$===i.UNSIGNED_INT&&(xe=i.RG32UI),$===i.BYTE&&(xe=i.RG8I),$===i.SHORT&&(xe=i.RG16I),$===i.INT&&(xe=i.RG32I)),E===i.RGB_INTEGER&&($===i.UNSIGNED_BYTE&&(xe=i.RGB8UI),$===i.UNSIGNED_SHORT&&(xe=i.RGB16UI),$===i.UNSIGNED_INT&&(xe=i.RGB32UI),$===i.BYTE&&(xe=i.RGB8I),$===i.SHORT&&(xe=i.RGB16I),$===i.INT&&(xe=i.RGB32I)),E===i.RGBA_INTEGER&&($===i.UNSIGNED_BYTE&&(xe=i.RGBA8UI),$===i.UNSIGNED_SHORT&&(xe=i.RGBA16UI),$===i.UNSIGNED_INT&&(xe=i.RGBA32UI),$===i.BYTE&&(xe=i.RGBA8I),$===i.SHORT&&(xe=i.RGBA16I),$===i.INT&&(xe=i.RGBA32I)),E===i.RGB&&($===i.UNSIGNED_SHORT&&Be&&(xe=Be.RGB16_EXT),$===i.SHORT&&Be&&(xe=Be.RGB16_SNORM_EXT),$===i.UNSIGNED_INT_5_9_9_9_REV&&(xe=i.RGB9_E5),$===i.UNSIGNED_INT_10F_11F_11F_REV&&(xe=i.R11F_G11F_B10F)),E===i.RGBA){let K=ze?Bo:Et.getTransfer(ge);$===i.FLOAT&&(xe=i.RGBA32F),$===i.HALF_FLOAT&&(xe=i.RGBA16F),$===i.UNSIGNED_BYTE&&(xe=K===zt?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT&&Be&&(xe=Be.RGBA16_EXT),$===i.SHORT&&Be&&(xe=Be.RGBA16_SNORM_EXT),$===i.UNSIGNED_SHORT_4_4_4_4&&(xe=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(xe=i.RGB5_A1)}return(xe===i.R16F||xe===i.R32F||xe===i.RG16F||xe===i.RG32F||xe===i.RGBA16F||xe===i.RGBA32F)&&e.get("EXT_color_buffer_float"),xe}function x(A,E){let $;return A?E===null||E===Ii||E===gs?$=i.DEPTH24_STENCIL8:E===An?$=i.DEPTH32F_STENCIL8:E===oo&&($=i.DEPTH24_STENCIL8,at("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Ii||E===gs?$=i.DEPTH_COMPONENT24:E===An?$=i.DEPTH_COMPONENT32F:E===oo&&($=i.DEPTH_COMPONENT16),$}function M(A,E){return _(A)===!0||A.isFramebufferTexture&&A.minFilter!==Gt&&A.minFilter!==bt?Math.log2(Math.max(E.width,E.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?E.mipmaps.length:1}function P(A){let E=new WeakRef(A);n.get(A).__ref=E,g.add(E),m.register(A,E,E)}function R(A){let E=n.get(A).__ref;E!==void 0&&(g.delete(E),m.unregister(E))}function B(A){k(A.target)}function O(A){Z(A.target)}function k(A){A.removeEventListener("dispose",B),R(A),te(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&u.delete(A)}function Z(A){A.removeEventListener("dispose",O),R(A),oe(A)}function ne(){for(let A of g){let E=A.deref();E!==void 0&&(E.isRenderTarget===!0?Z(E):k(E))}g.clear(),u.clear()}function te(A){let E=n.get(A);if(E.__webglInit===void 0)return;let $=A.source,_e=f.get($);if(_e){let ge=_e[E.__cacheKey];ge.usedTimes--,ge.usedTimes===0&&Q(A),Object.keys(_e).length===0&&f.delete($)}n.remove(A)}function Q(A){let E=n.get(A);i.deleteTexture(E.__webglTexture);let $=A.source,_e=f.get($);delete _e[E.__cacheKey],o.memory.textures--}function oe(A){let E=n.get(A);E.__depthDisposeCallback&&E.__depthDisposeCallback();let $=A.depthTexture;if($&&$.renderTarget===A&&k($),A.isWebGLCubeRenderTarget)for(let ge=0;ge<6;ge++){if(Array.isArray(E.__webglFramebuffer[ge]))for(let ze=0;ze<E.__webglFramebuffer[ge].length;ze++)i.deleteFramebuffer(E.__webglFramebuffer[ge][ze]);else i.deleteFramebuffer(E.__webglFramebuffer[ge]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[ge])}else{if(Array.isArray(E.__webglFramebuffer))for(let ge=0;ge<E.__webglFramebuffer.length;ge++)i.deleteFramebuffer(E.__webglFramebuffer[ge]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let ge=0;ge<E.__webglColorRenderbuffer.length;ge++)E.__webglColorRenderbuffer[ge]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[ge]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let _e=A.textures;for(let ge=0,ze=_e.length;ge<ze;ge++){let Be=n.get(_e[ge]);Be.__webglTexture&&(i.deleteTexture(Be.__webglTexture),o.memory.textures--),n.remove(_e[ge])}n.remove(A)}let se=0;function de(){se=0}function Re(){return se}function De(A){se=A}function $e(){let A=se;return A>=s.maxTextures&&at("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),se+=1,A}function ce(A){let E=[];return E.push(A.wrapS),E.push(A.wrapT),E.push(A.wrapR||0),E.push(A.magFilter),E.push(A.minFilter),E.push(A.anisotropy),E.push(A.internalFormat),E.push(A.format),E.push(A.type),E.push(A.generateMipmaps),E.push(A.mipmapsAutoUpdate),E.push(A.premultiplyAlpha),E.push(A.flipY),E.push(A.unpackAlignment),E.push(A.colorSpace),E.join()}function re(A,E){let $=n.get(A);if(A.isVideoTexture&&Le(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&$.__version!==A.version){let _e=A.image;if(_e===null)at("WebGLRenderer: Texture marked for update but no image data found.");else if(_e.complete===!1)at("WebGLRenderer: Texture marked for update but image is incomplete");else{z($,A,E);return}}else A.isExternalTexture&&($.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+E)}function Ce(A,E){let $=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&$.__version!==A.version){z($,A,E);return}else A.isExternalTexture&&($.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+E)}function Oe(A,E){let $=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&$.__version!==A.version){z($,A,E);return}t.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+E)}function ve(A,E){let $=n.get(A);if(A.version>0&&$.__version!==A.version){G($,A,E);return}t.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+E)}let je={[Tn]:i.REPEAT,[ui]:i.CLAMP_TO_EDGE,[Ur]:i.MIRRORED_REPEAT},J={[Gt]:i.NEAREST,[ro]:i.NEAREST_MIPMAP_NEAREST,[xa]:i.NEAREST_MIPMAP_LINEAR,[bt]:i.LINEAR,[Yl]:i.LINEAR_MIPMAP_NEAREST,[ni]:i.LINEAR_MIPMAP_LINEAR},C={[Ap]:i.NEVER,[Iu]:i.ALWAYS,[Rp]:i.LESS,[Cu]:i.LEQUAL,[Cp]:i.EQUAL,[Pu]:i.GEQUAL,[Pp]:i.GREATER,[Ip]:i.NOTEQUAL};function Y(A,E){let $=E.magFilter,_e=E.minFilter;if(E.type===An&&E.format!==Gi&&E.format!==xi&&e.has("OES_texture_float_linear")===!1&&(($!==Gt||_e!==Gt&&_e!==ro)&&di("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),$=Gt,_e=_e!==Gt&&_e!==bt&&E.mipmaps.length>0?ro:Gt),i.texParameteri(A,i.TEXTURE_WRAP_S,je[E.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,je[E.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,je[E.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,J[$]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,J[_e]),E.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,C[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Gt||E.minFilter!==xa&&E.minFilter!==ni||E.type===An&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let ge=e.get("EXT_texture_filter_anisotropic");i.texParameterf(A,ge.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function H(A,E){let $=!1;A.__webglInit===void 0&&(A.__webglInit=!0,E.addEventListener("dispose",B),P(E));let _e=E.source,ge=f.get(_e);ge===void 0&&(ge={},f.set(_e,ge));let ze=ce(E);if(ze!==A.__cacheKey){ge[ze]===void 0&&(ge[ze]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,$=!0),ge[ze].usedTimes++;let Be=ge[A.__cacheKey];Be!==void 0&&(ge[A.__cacheKey].usedTimes--,Be.usedTimes===0&&Q(E)),A.__cacheKey=ze,A.__webglTexture=ge[ze].texture}return $}function I(A,E,$){return Math.floor(Math.floor(A/$)/E)}function W(A,E,$,_e){let ze=A.updateRanges;if(ze.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,$,_e,E.data);else{ze.sort((Te,N)=>Te.start-N.start);let Be=0;for(let Te=1;Te<ze.length;Te++){let N=ze[Be],q=ze[Te],ie=N.start+N.count,ye=I(q.start,E.width,4),Ne=I(N.start,E.width,4);q.start<=ie+1&&ye===Ne&&I(q.start+q.count-1,E.width,4)===ye?N.count=Math.max(N.count,q.start+q.count-N.start):(++Be,ze[Be]=q)}ze.length=Be+1;let xe=t.getParameter(i.UNPACK_ROW_LENGTH),K=t.getParameter(i.UNPACK_SKIP_PIXELS),Ee=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let Te=0,N=ze.length;Te<N;Te++){let q=ze[Te],ie=Math.floor(q.start/4),ye=Math.ceil(q.count/4),Ne=ie%E.width,Ue=Math.floor(ie/E.width),We=ye,Se=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ne),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ue),t.texSubImage2D(i.TEXTURE_2D,0,Ne,Ue,We,Se,$,_e,E.data)}A.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,xe),t.pixelStorei(i.UNPACK_SKIP_PIXELS,K),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ee)}}function z(A,E,$){let _e=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(_e=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(_e=i.TEXTURE_3D);let ge=H(A,E),ze=E.source;t.bindTexture(_e,A.__webglTexture,i.TEXTURE0+$);let Be=n.get(ze);if(ze.version!==Be.__version||ge===!0){if(t.activeTexture(i.TEXTURE0+$),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let Se=Et.getPrimaries(Et.workingColorSpace),ot=E.colorSpace===Li?null:Et.getPrimaries(E.colorSpace),Je=E.colorSpace===Li||Se===ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Je)}t.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let K=y(E.image,!1,s.maxTextureSize);K=pe(E,K);let Ee=r.convert(E.format,E.colorSpace),Te=r.convert(E.type),N=b(E.internalFormat,Ee,Te,E.normalized,E.colorSpace,E.isVideoTexture);Y(_e,E);let q,ie=E.mipmaps,ye=E.isVideoTexture!==!0,Ne=Be.__version===void 0||ge===!0,Ue=ze.dataReady,We=M(E,K);if(E.isDepthTexture)N=x(E.format===xi,E.type),Ne&&(ye?t.texStorage2D(i.TEXTURE_2D,1,N,K.width,K.height):t.texImage2D(i.TEXTURE_2D,0,N,K.width,K.height,0,Ee,Te,null));else if(E.isDataTexture)if(ie.length>0){ye&&Ne&&t.texStorage2D(i.TEXTURE_2D,We,N,ie[0].width,ie[0].height);for(let Se=0,ot=ie.length;Se<ot;Se++)q=ie[Se],ye?Ue&&t.texSubImage2D(i.TEXTURE_2D,Se,0,0,q.width,q.height,Ee,Te,q.data):t.texImage2D(i.TEXTURE_2D,Se,N,q.width,q.height,0,Ee,Te,q.data);E.generateMipmaps=!1}else ye?(Ne&&t.texStorage2D(i.TEXTURE_2D,We,N,K.width,K.height),Ue&&W(E,K,Ee,Te)):t.texImage2D(i.TEXTURE_2D,0,N,K.width,K.height,0,Ee,Te,K.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){ye&&Ne&&t.texStorage3D(i.TEXTURE_2D_ARRAY,We,N,ie[0].width,ie[0].height,K.depth);for(let Se=0,ot=ie.length;Se<ot;Se++)if(q=ie[Se],E.format!==si)if(Ee!==null)if(ye){if(Ue)if(E.layerUpdates.size>0){let Je=Hu(q.width,q.height,E.format,E.type);for(let Ve of E.layerUpdates){let xt=q.data.subarray(Ve*Je/q.data.BYTES_PER_ELEMENT,(Ve+1)*Je/q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Se,0,0,Ve,q.width,q.height,1,Ee,xt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Se,0,0,0,q.width,q.height,K.depth,Ee,q.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Se,N,q.width,q.height,K.depth,0,q.data,0,0);else at("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ye?Ue&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Se,0,0,0,q.width,q.height,K.depth,Ee,Te,q.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Se,N,q.width,q.height,K.depth,0,Ee,Te,q.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{ye&&Ne&&t.texStorage2D(i.TEXTURE_2D,We,N,ie[0].width,ie[0].height);for(let Se=0,ot=ie.length;Se<ot;Se++)q=ie[Se],E.format!==si?Ee!==null?ye?Ue&&t.compressedTexSubImage2D(i.TEXTURE_2D,Se,0,0,q.width,q.height,Ee,q.data):t.compressedTexImage2D(i.TEXTURE_2D,Se,N,q.width,q.height,0,q.data):at("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ye?Ue&&t.texSubImage2D(i.TEXTURE_2D,Se,0,0,q.width,q.height,Ee,Te,q.data):t.texImage2D(i.TEXTURE_2D,Se,N,q.width,q.height,0,Ee,Te,q.data)}else if(E.isDataArrayTexture)if(ye){if(Ne&&t.texStorage3D(i.TEXTURE_2D_ARRAY,We,N,K.width,K.height,K.depth),Ue)if(E.layerUpdates.size>0){let Se=Hu(K.width,K.height,E.format,E.type);for(let ot of E.layerUpdates){let Je=K.data.subarray(ot*Se/K.data.BYTES_PER_ELEMENT,(ot+1)*Se/K.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ot,K.width,K.height,1,Ee,Te,Je)}E.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,Ee,Te,K.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,N,K.width,K.height,K.depth,0,Ee,Te,K.data);else if(E.isData3DTexture)ye?(Ne&&t.texStorage3D(i.TEXTURE_3D,We,N,K.width,K.height,K.depth),Ue&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,Ee,Te,K.data)):t.texImage3D(i.TEXTURE_3D,0,N,K.width,K.height,K.depth,0,Ee,Te,K.data);else if(E.isFramebufferTexture){if(Ne)if(ye)t.texStorage2D(i.TEXTURE_2D,We,N,K.width,K.height);else{let Se=K.width,ot=K.height;for(let Je=0;Je<We;Je++)t.texImage2D(i.TEXTURE_2D,Je,N,Se,ot,0,Ee,Te,null),Se>>=1,ot>>=1}}else if(E.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let Se=i.canvas;if(Se.getAttribute("content")!=="drawable"&&Se.setAttribute("content","drawable"),K.hasAttribute("drawable")||K.setAttribute("drawable",""),K.parentNode!==Se){Se.appendChild(K),u.add(E),Se.onpaint=xt=>{let qt=xt.changedElements;for(let Cn of u)qt.includes(Cn.image)&&(Cn.needsUpdate=!0)},Se.requestPaint();return}let ot;try{ot=Se.getElementImageDefaultSize(K)}catch(xt){if(xt.name!=="InvalidStateError")throw xt;Se.requestPaint();return}let Je=Math.ceil(ot.width),Ve=Math.ceil(ot.height);if(Je===0||Ve===0)return;(Ne||A.__width!==Je||A.__height!==Ve)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Je,Ve,0,i.RGBA,i.UNSIGNED_BYTE,null),A.__width=Je,A.__height=Ve),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,K,{width:Je,height:Ve}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ie.length>0){if(ye&&Ne){let Se=ue(ie[0]);t.texStorage2D(i.TEXTURE_2D,We,N,Se.width,Se.height)}for(let Se=0,ot=ie.length;Se<ot;Se++)q=ie[Se],ye?Ue&&t.texSubImage2D(i.TEXTURE_2D,Se,0,0,Ee,Te,q):t.texImage2D(i.TEXTURE_2D,Se,N,Ee,Te,q);E.generateMipmaps=!1}else if(ye){if(Ne){let Se=ue(K);t.texStorage2D(i.TEXTURE_2D,We,N,Se.width,Se.height)}Ue&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ee,Te,K)}else t.texImage2D(i.TEXTURE_2D,0,N,Ee,Te,K);_(E)&&E.mipmapsAutoUpdate===!0&&S(_e),Be.__version=ze.version,E.onUpdate&&E.onUpdate(E)}A.__version=E.version}function G(A,E,$){if(E.image.length!==6)return;let _e=H(A,E),ge=E.source;t.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+$);let ze=n.get(ge);if(ge.version!==ze.__version||_e===!0){t.activeTexture(i.TEXTURE0+$);let Be=Et.getPrimaries(Et.workingColorSpace),xe=E.colorSpace===Li?null:Et.getPrimaries(E.colorSpace),K=E.colorSpace===Li||Be===xe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let Ee=E.isCompressedTexture||E.image[0].isCompressedTexture,Te=E.image[0]&&E.image[0].isDataTexture,N=[];for(let Ve=0;Ve<6;Ve++)!Ee&&!Te?N[Ve]=y(E.image[Ve],!0,s.maxCubemapSize):N[Ve]=Te?E.image[Ve].image:E.image[Ve],N[Ve]=pe(E,N[Ve]);let q=N[0],ie=r.convert(E.format,E.colorSpace),ye=r.convert(E.type),Ne=b(E.internalFormat,ie,ye,E.normalized,E.colorSpace),Ue=E.isVideoTexture!==!0,We=ze.__version===void 0||_e===!0,Se=ge.dataReady,ot=M(E,q);Y(i.TEXTURE_CUBE_MAP,E);let Je;if(E.isDepthTexture){if(Ne=x(E.format===xi,E.type),We)if(Ue)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ne,q.width,q.height);else for(let Ve=0;Ve<6;Ve++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,0,Ne,q.width,q.height,0,ie,ye,null)}else if(Ee){Ue&&We&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ot,Ne,q.width,q.height);for(let Ve=0;Ve<6;Ve++){Je=N[Ve].mipmaps;for(let xt=0;xt<Je.length;xt++){let qt=Je[xt];E.format!==si?ie!==null?Ue?Se&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,xt,0,0,qt.width,qt.height,ie,qt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,xt,Ne,qt.width,qt.height,0,qt.data):at("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ue?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,xt,0,0,qt.width,qt.height,ie,ye,qt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,xt,Ne,qt.width,qt.height,0,ie,ye,qt.data)}}}else{if(Je=E.mipmaps,Ue&&We){Je.length>0&&ot++;let Ve=ue(N[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ot,Ne,Ve.width,Ve.height)}for(let Ve=0;Ve<6;Ve++)if(Te){Ue?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,0,0,0,N[Ve].width,N[Ve].height,ie,ye,N[Ve].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,0,Ne,N[Ve].width,N[Ve].height,0,ie,ye,N[Ve].data);for(let xt=0;xt<Je.length;xt++){let Cn=Je[xt].image[Ve].image;Ue?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,xt+1,0,0,Cn.width,Cn.height,ie,ye,Cn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,xt+1,Ne,Cn.width,Cn.height,0,ie,ye,Cn.data)}}else{Ue?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,0,0,0,ie,ye,N[Ve]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,0,Ne,ie,ye,N[Ve]);for(let xt=0;xt<Je.length;xt++){let qt=Je[xt];Ue?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,xt+1,0,0,ie,ye,qt.image[Ve]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,xt+1,Ne,ie,ye,qt.image[Ve])}}}_(E)&&E.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),ze.__version=ge.version,E.onUpdate&&E.onUpdate(E)}A.__version=E.version}function D(A,E,$,_e,ge,ze){let Be=r.convert($.format,$.colorSpace),xe=r.convert($.type),K=b($.internalFormat,Be,xe,$.normalized,$.colorSpace),Ee=n.get(E),Te=n.get($);if(Te.__renderTarget=E,!Ee.__hasExternalTextures){let N=Math.max(1,E.width>>ze),q=Math.max(1,E.height>>ze);ge===i.TEXTURE_3D||ge===i.TEXTURE_2D_ARRAY?t.texImage3D(ge,ze,K,N,q,E.depth,0,Be,xe,null):t.texImage2D(ge,ze,K,N,q,0,Be,xe,null)}t.bindFramebuffer(i.FRAMEBUFFER,A),ee(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_e,ge,Te.__webglTexture,0,be(E)):(ge===i.TEXTURE_2D||ge>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ge<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,_e,ge,Te.__webglTexture,ze),t.bindFramebuffer(i.FRAMEBUFFER,null)}function F(A,E,$){if(i.bindRenderbuffer(i.RENDERBUFFER,A),E.depthBuffer){let _e=E.depthTexture,ge=_e&&_e.isDepthTexture?_e.type:null,ze=x(E.stencilBuffer,ge),Be=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ee(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,be(E),ze,E.width,E.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,be(E),ze,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,ze,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Be,i.RENDERBUFFER,A)}else{let _e=E.textures;for(let ge=0;ge<_e.length;ge++){let ze=_e[ge],Be=r.convert(ze.format,ze.colorSpace),xe=r.convert(ze.type),K=b(ze.internalFormat,Be,xe,ze.normalized,ze.colorSpace);ee(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,be(E),K,E.width,E.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,be(E),K,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,K,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function L(A,E,$){let _e=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,A),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ge=n.get(E.depthTexture);ge.__renderTarget=E;let ze=_e?E.depthTexture.image[0]:E.depthTexture.image;(!ge.__webglTexture||ze.width!==E.width||ze.height!==E.height)&&(ze.width=E.width,ze.height=E.height,E.depthTexture.needsUpdate=!0),_e?ve(E.depthTexture,0):re(E.depthTexture,0);let Be=ge.__webglTexture,xe=be(E),K=_e?i.TEXTURE_CUBE_MAP_POSITIVE_X+$:i.TEXTURE_2D,Ee=E.depthTexture.format===xi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===Gi)ee(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ee,K,Be,0,xe):i.framebufferTexture2D(i.FRAMEBUFFER,Ee,K,Be,0);else if(E.depthTexture.format===xi)ee(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ee,K,Be,0,xe):i.framebufferTexture2D(i.FRAMEBUFFER,Ee,K,Be,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function X(A){let E=n.get(A),$=A.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==A.depthTexture){let _e=A.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),_e){let ge=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,_e.removeEventListener("dispose",ge)};_e.addEventListener("dispose",ge),E.__depthDisposeCallback=ge}E.__boundDepthTexture=_e}if(A.depthTexture&&!E.__autoAllocateDepthBuffer)if($)for(let _e=0;_e<6;_e++)L(E.__webglFramebuffer[_e],A,_e);else A.texture.mipmaps.length>0?L(E.__webglFramebuffer[0],A,0):L(E.__webglFramebuffer,A,0);else if($){E.__webglDepthbuffer=[];for(let _e=0;_e<6;_e++)if(t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[_e]),E.__webglDepthbuffer[_e]===void 0)E.__webglDepthbuffer[_e]=i.createRenderbuffer(),F(E.__webglDepthbuffer[_e],A,!1);else{let ge=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ze=E.__webglDepthbuffer[_e];i.bindRenderbuffer(i.RENDERBUFFER,ze),i.framebufferRenderbuffer(i.FRAMEBUFFER,ge,i.RENDERBUFFER,ze)}}else if(A.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),F(E.__webglDepthbuffer,A,!1);else{let ge=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ze=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ze),i.framebufferRenderbuffer(i.FRAMEBUFFER,ge,i.RENDERBUFFER,ze)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ae(A,E,$){let _e=n.get(A);E!==void 0&&D(_e.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&X(A)}function Ae(A){let E=A.texture,$=n.get(A),_e=n.get(E);A.addEventListener("dispose",O),P(A);let ge=A.textures,ze=A.isWebGLCubeRenderTarget===!0,Be=ge.length>1;if(Be||(_e.__webglTexture===void 0&&(_e.__webglTexture=i.createTexture()),_e.__version=E.version,o.memory.textures++),ze){$.__webglFramebuffer=[];for(let xe=0;xe<6;xe++)if(E.mipmaps.length>0){$.__webglFramebuffer[xe]=[];for(let K=0;K<E.mipmaps.length;K++)$.__webglFramebuffer[xe][K]=i.createFramebuffer()}else $.__webglFramebuffer[xe]=i.createFramebuffer()}else{if(E.mipmaps.length>0){$.__webglFramebuffer=[];for(let xe=0;xe<E.mipmaps.length;xe++)$.__webglFramebuffer[xe]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(Be)for(let xe=0,K=ge.length;xe<K;xe++){let Ee=n.get(ge[xe]);Ee.__webglTexture===void 0&&(Ee.__webglTexture=i.createTexture(),o.memory.textures++)}if(A.samples>0&&ee(A)===!1){$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let xe=0;xe<ge.length;xe++){let K=ge[xe];$.__webglColorRenderbuffer[xe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[xe]);let Ee=r.convert(K.format,K.colorSpace),Te=r.convert(K.type),N=b(K.internalFormat,Ee,Te,K.normalized,K.colorSpace,A.isXRRenderTarget===!0),q=be(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,q,N,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,$.__webglColorRenderbuffer[xe])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),F($.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ze){t.bindTexture(i.TEXTURE_CUBE_MAP,_e.__webglTexture),Y(i.TEXTURE_CUBE_MAP,E);for(let xe=0;xe<6;xe++)if(E.mipmaps.length>0)for(let K=0;K<E.mipmaps.length;K++)D($.__webglFramebuffer[xe][K],A,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,K);else D($.__webglFramebuffer[xe],A,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0);_(E)?S(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(Be){for(let xe=0,K=ge.length;xe<K;xe++){let Ee=ge[xe],Te=n.get(Ee),N=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(N=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(N,Te.__webglTexture),Y(N,Ee),D($.__webglFramebuffer,A,Ee,i.COLOR_ATTACHMENT0+xe,N,0),_(Ee)&&S(N)}t.unbindTexture()}else{let xe=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(xe=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(xe,_e.__webglTexture),Y(xe,E),E.mipmaps.length>0)for(let K=0;K<E.mipmaps.length;K++)D($.__webglFramebuffer[K],A,E,i.COLOR_ATTACHMENT0,xe,K);else D($.__webglFramebuffer,A,E,i.COLOR_ATTACHMENT0,xe,0);_(E)?S(xe):E.mipmaps.length>0&&i.texParameteri(xe,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}A.depthBuffer&&X(A)}function U(A){let E=A.textures;for(let $=0,_e=E.length;$<_e;$++){let ge=E[$];if(_(ge)&&ge.mipmapsAutoUpdate===!0){let ze=w(A),Be=n.get(ge).__webglTexture;t.bindTexture(ze,Be),S(ze),t.unbindTexture()}}}let ke=[];function we(A){if(A.samples>0){if(ee(A)===!1){let E=A.textures,$=A.width,_e=A.height,ge=i.COLOR_BUFFER_BIT,ze=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Be=n.get(A),xe=E.length>1;if(xe)for(let Ee=0;Ee<E.length;Ee++)t.bindFramebuffer(i.FRAMEBUFFER,Be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Be.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Be.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Be.__webglFramebuffer);for(let Ee=0;Ee<E.length;Ee++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(ge|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(ge|=i.STENCIL_BUFFER_BIT)),xe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Be.__webglColorRenderbuffer[Ee]);let Te=n.get(E[Ee]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Te,0)}i.blitFramebuffer(0,0,$,_e,0,0,$,_e,ge,i.NEAREST),l===!0&&(ke.length=0,ke.push(i.COLOR_ATTACHMENT0+Ee),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&ke.push(ze),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ke))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),xe)for(let Ee=0;Ee<E.length;Ee++){t.bindFramebuffer(i.FRAMEBUFFER,Be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.RENDERBUFFER,Be.__webglColorRenderbuffer[Ee]);let Te=n.get(E[Ee]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.TEXTURE_2D,Te,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Be.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let E=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function be(A){return Math.min(s.maxSamples,A.samples)}function ee(A){let E=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Le(A){let E=o.render.frame;h.get(A)!==E&&(h.set(A,E),A.update())}function pe(A,E){let $=A.colorSpace,_e=A.format,ge=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||$!==qn&&$!==Li&&(Et.getTransfer($)===zt?(_e!==si||ge!==ii)&&at("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ht("WebGLTextures: Unsupported texture color space:",$)),E}function ue(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=$e,this.resetTextureUnits=de,this.getTextureUnits=Re,this.setTextureUnits=De,this.setTexture2D=re,this.setTexture2DArray=Ce,this.setTexture3D=Oe,this.setTextureCube=ve,this.rebindTextures=ae,this.setupRenderTarget=Ae,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=we,this.setupDepthRenderbuffer=X,this.setupFrameBufferTexture=D,this.useMultisampledRTT=ee,this.dispose=ne}function B_(i,e){function t(n,s=Li){let r,o=Et.getTransfer(s);if(n===ii)return i.UNSIGNED_BYTE;if(n===Zl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===$l)return i.UNSIGNED_SHORT_5_5_5_1;if(n===bu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Su)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===_u)return i.BYTE;if(n===Mu)return i.SHORT;if(n===oo)return i.UNSIGNED_SHORT;if(n===Kl)return i.INT;if(n===Ii)return i.UNSIGNED_INT;if(n===An)return i.FLOAT;if(n===Kt)return i.HALF_FLOAT;if(n===wu)return i.ALPHA;if(n===Eu)return i.RGB;if(n===si)return i.RGBA;if(n===Gi)return i.DEPTH_COMPONENT;if(n===xi)return i.DEPTH_STENCIL;if(n===Jl)return i.RED;if(n===jl)return i.RED_INTEGER;if(n===Us)return i.RG;if(n===Ql)return i.RG_INTEGER;if(n===ec)return i.RGBA_INTEGER;if(n===ya||n===_a||n===Ma||n===ba)if(o===zt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ya)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===_a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ya)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===_a)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ma)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ba)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===tc||n===nc||n===ic||n===sc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===tc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===nc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ic)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===sc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===rc||n===oc||n===ac||n===lc||n===cc||n===Sa||n===hc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===rc||n===oc)return o===zt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ac)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===lc)return r.COMPRESSED_R11_EAC;if(n===cc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Sa)return r.COMPRESSED_RG11_EAC;if(n===hc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===uc||n===fc||n===dc||n===pc||n===mc||n===gc||n===vc||n===xc||n===yc||n===_c||n===Mc||n===bc||n===Sc||n===wc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===uc)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===fc)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===dc)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===pc)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===mc)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===gc)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===vc)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===xc)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===yc)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===_c)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Mc)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===bc)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Sc)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===wc)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ec||n===Tc||n===Ac)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ec)return o===zt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Tc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ac)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Rc||n===Cc||n===wa||n===Pc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Rc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Cc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===wa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Pc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===gs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var k_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,H_=`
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

}`,Ju=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Jo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ct({vertexShader:k_,fragmentShader:H_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new et(new $t(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ju=class extends Vi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,m=typeof XRWebGLBinding<"u",p=new Ju,v={},y=t.getContextAttributes(),_=null,S=null,w=[],b=[],x=new Me,M=null,P=null,R=new cn;R.viewport=new vt;let B=new cn;B.viewport=new vt;let O=[R,B],k=new Xl,Z=null,ne=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ce){let re=w[ce];return re===void 0&&(re=new Hr,w[ce]=re),re.getTargetRaySpace()},this.getControllerGrip=function(ce){let re=w[ce];return re===void 0&&(re=new Hr,w[ce]=re),re.getGripSpace()},this.getHand=function(ce){let re=w[ce];return re===void 0&&(re=new Hr,w[ce]=re),re.getHandSpace()};function te(ce){let re=b.indexOf(ce.inputSource);if(re===-1)return;let Ce=w[re];Ce!==void 0&&(Ce.update(ce.inputSource,ce.frame,c||o),Ce.dispatchEvent({type:ce.type,data:ce.inputSource}))}function Q(){s.removeEventListener("select",te),s.removeEventListener("selectstart",te),s.removeEventListener("selectend",te),s.removeEventListener("squeeze",te),s.removeEventListener("squeezestart",te),s.removeEventListener("squeezeend",te),s.removeEventListener("end",Q),s.removeEventListener("inputsourceschange",oe);for(let ce=0;ce<w.length;ce++){let re=b[ce];re!==null&&(b[ce]=null,w[ce].disconnect(re))}Z=null,ne=null,p.reset();for(let ce in v)delete v[ce];if(e.setRenderTarget(_),f=null,d=null,u=null,s=null,S=null,$e.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(x.width,x.height,!1),P!==null){let ce=P.camera;ce.fov=P.fov,ce.zoom=P.zoom,ce.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ce){r=ce,n.isPresenting===!0&&at("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ce){a=ce,n.isPresenting===!0&&at("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(ce){c=ce},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(ce){if(s=ce,s!==null){if(_=e.getRenderTarget(),s.addEventListener("select",te),s.addEventListener("selectstart",te),s.addEventListener("selectend",te),s.addEventListener("squeeze",te),s.addEventListener("squeezestart",te),s.addEventListener("squeezeend",te),s.addEventListener("end",Q),s.addEventListener("inputsourceschange",oe),y.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(x),m&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ce=null,Oe=null,ve=null;y.depth&&(ve=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ce=y.stencil?xi:Gi,Oe=y.stencil?gs:Ii);let je={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(je),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),S=new Zt(d.textureWidth,d.textureHeight,{format:si,type:ii,depthTexture:new Ri(d.textureWidth,d.textureHeight,Oe,void 0,void 0,void 0,void 0,void 0,void 0,Ce),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Ce={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Ce),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new Zt(f.framebufferWidth,f.framebufferHeight,{format:si,type:ii,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),$e.setContext(s),$e.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function oe(ce){for(let re=0;re<ce.removed.length;re++){let Ce=ce.removed[re],Oe=b.indexOf(Ce);Oe>=0&&(b[Oe]=null,w[Oe].disconnect(Ce))}for(let re=0;re<ce.added.length;re++){let Ce=ce.added[re],Oe=b.indexOf(Ce);if(Oe===-1){for(let je=0;je<w.length;je++)if(je>=b.length){b.push(Ce),Oe=je;break}else if(b[je]===null){b[je]=Ce,Oe=je;break}if(Oe===-1)break}let ve=w[Oe];ve&&ve.connect(Ce)}}function se(ce,re){re===null?ce.matrixWorld.copy(ce.matrix):ce.matrixWorld.multiplyMatrices(re.matrixWorld,ce.matrix),ce.matrixWorldInverse.copy(ce.matrixWorld).invert()}this.updateCamera=function(ce){if(s===null)return;let re=ce.near,Ce=ce.far;p.texture!==null&&(p.depthNear>0&&(re=p.depthNear),p.depthFar>0&&(Ce=p.depthFar)),k.near=B.near=R.near=re,k.far=B.far=R.far=Ce,(Z!==k.near||ne!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),Z=k.near,ne=k.far),k.layers.mask=ce.layers.mask|6,R.layers.mask=k.layers.mask&-5,B.layers.mask=k.layers.mask&-3;let Oe=ce.parent,ve=k.cameras;se(k,Oe);for(let je=0;je<ve.length;je++)se(ve[je],Oe);k.projectionMatrix.copy(R.projectionMatrix),k.projectionMatrixInverse.copy(R.projectionMatrixInverse),P===null&&ce.isPerspectiveCamera&&(P={camera:ce,fov:ce.fov,zoom:ce.zoom}),de(ce,k,Oe)};function de(ce,re,Ce){Ce===null?ce.matrix.copy(re.matrixWorld):(ce.matrix.copy(Ce.matrixWorld),ce.matrix.invert(),ce.matrix.multiply(re.matrixWorld)),ce.matrix.decompose(ce.position,ce.quaternion,ce.scale),ce.updateMatrixWorld(!0),ce.projectionMatrix.copy(re.projectionMatrix),ce.projectionMatrixInverse.copy(re.projectionMatrixInverse),ce.isPerspectiveCamera&&(ce.fov=tr*2*Math.atan(1/ce.projectionMatrix.elements[5]),ce.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(ce){l=ce,d!==null&&(d.fixedFoveation=ce),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=ce)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(k)},this.getCameraTexture=function(ce){return v[ce]};let Re=null;function De(ce,re){if(h=re.getViewerPose(c||o),g=re,h!==null){let Ce=h.views;f!==null&&(e.setRenderTargetFramebuffer(S,f.framebuffer),e.setRenderTarget(S));let Oe=!1;Ce.length!==k.cameras.length&&(k.cameras.length=0,Oe=!0);for(let C=0;C<Ce.length;C++){let Y=Ce[C],H=null;if(f!==null)H=f.getViewport(Y);else{let W=u.getViewSubImage(d,Y);H=W.viewport,C===0&&(e.setRenderTargetTextures(S,W.colorTexture,W.depthStencilTexture),e.setRenderTarget(S))}let I=O[C];I===void 0&&(I=new cn,I.layers.enable(C),I.viewport=new vt,O[C]=I),I.matrix.fromArray(Y.transform.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale),I.projectionMatrix.fromArray(Y.projectionMatrix),I.projectionMatrixInverse.copy(I.projectionMatrix).invert(),I.viewport.set(H.x,H.y,H.width,H.height),C===0&&(k.matrix.copy(I.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),Oe===!0&&k.cameras.push(I)}let ve=s.enabledFeatures;if(ve&&ve.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&m){u=n.getBinding();let C=u.getDepthInformation(Ce[0]);C&&C.isValid&&C.texture&&p.init(C,s.renderState)}if(ve&&ve.includes("camera-access")&&m){e.state.unbindTexture(),u=n.getBinding();for(let C=0;C<Ce.length;C++){let Y=Ce[C].camera;if(Y){let H=v[Y];H||(H=new Jo,v[Y]=H);let I=u.getCameraImage(Y);H.sourceTexture=I}}}}for(let Ce=0;Ce<w.length;Ce++){let Oe=b[Ce],ve=w[Ce];Oe!==null&&ve!==void 0&&ve.update(Oe,re,c||o)}Re&&Re(ce,re),re.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:re}),g=null}let $e=new um;$e.setAnimationLoop(De),this.setAnimationLoop=function(ce){Re=ce},this.dispose=function(){}}},G_=new Ye,Mm=new dt;Mm.set(-1,0,0,0,1,0,0,0,1);function V_(i,e){function t(p,v){p.matrixAutoUpdate===!0&&p.updateMatrix(),v.value.copy(p.matrix)}function n(p,v){v.color.getRGB(p.fogColor.value,zu(i)),v.isFog?(p.fogNear.value=v.near,p.fogFar.value=v.far):v.isFogExp2&&(p.fogDensity.value=v.density)}function s(p,v,y,_,S){v.isNodeMaterial?v.uniformsNeedUpdate=!1:v.isMeshBasicMaterial?r(p,v):v.isMeshLambertMaterial?(r(p,v),v.envMap&&(p.envMapIntensity.value=v.envMapIntensity)):v.isMeshToonMaterial?(r(p,v),u(p,v)):v.isMeshPhongMaterial?(r(p,v),h(p,v),v.envMap&&(p.envMapIntensity.value=v.envMapIntensity)):v.isMeshStandardMaterial?(r(p,v),d(p,v),v.isMeshPhysicalMaterial&&f(p,v,S)):v.isMeshMatcapMaterial?(r(p,v),g(p,v)):v.isMeshDepthMaterial?r(p,v):v.isMeshDistanceMaterial?(r(p,v),m(p,v)):v.isMeshNormalMaterial?r(p,v):v.isLineBasicMaterial?(o(p,v),v.isLineDashedMaterial&&a(p,v)):v.isPointsMaterial?l(p,v,y,_):v.isSpriteMaterial?c(p,v):v.isShadowMaterial?(p.color.value.copy(v.color),p.opacity.value=v.opacity):v.isShaderMaterial&&(v.uniformsNeedUpdate=!1)}function r(p,v){p.opacity.value=v.opacity,v.color&&p.diffuse.value.copy(v.color),v.emissive&&p.emissive.value.copy(v.emissive).multiplyScalar(v.emissiveIntensity),v.map&&(p.map.value=v.map,t(v.map,p.mapTransform)),v.alphaMap&&(p.alphaMap.value=v.alphaMap,t(v.alphaMap,p.alphaMapTransform)),v.bumpMap&&(p.bumpMap.value=v.bumpMap,t(v.bumpMap,p.bumpMapTransform),p.bumpScale.value=v.bumpScale,v.side===Dn&&(p.bumpScale.value*=-1)),v.normalMap&&(p.normalMap.value=v.normalMap,t(v.normalMap,p.normalMapTransform),p.normalScale.value.copy(v.normalScale),v.side===Dn&&p.normalScale.value.negate()),v.displacementMap&&(p.displacementMap.value=v.displacementMap,t(v.displacementMap,p.displacementMapTransform),p.displacementScale.value=v.displacementScale,p.displacementBias.value=v.displacementBias),v.emissiveMap&&(p.emissiveMap.value=v.emissiveMap,t(v.emissiveMap,p.emissiveMapTransform)),v.specularMap&&(p.specularMap.value=v.specularMap,t(v.specularMap,p.specularMapTransform)),v.alphaTest>0&&(p.alphaTest.value=v.alphaTest);let y=e.get(v),_=y.envMap,S=y.envMapRotation;_&&(p.envMap.value=_,p.envMapRotation.value.setFromMatrix4(G_.makeRotationFromEuler(S)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Mm),p.reflectivity.value=v.reflectivity,p.ior.value=v.ior,p.refractionRatio.value=v.refractionRatio),v.lightMap&&(p.lightMap.value=v.lightMap,p.lightMapIntensity.value=v.lightMapIntensity,t(v.lightMap,p.lightMapTransform)),v.aoMap&&(p.aoMap.value=v.aoMap,p.aoMapIntensity.value=v.aoMapIntensity,t(v.aoMap,p.aoMapTransform))}function o(p,v){p.diffuse.value.copy(v.color),p.opacity.value=v.opacity,v.map&&(p.map.value=v.map,t(v.map,p.mapTransform))}function a(p,v){p.dashSize.value=v.dashSize,p.totalSize.value=v.dashSize+v.gapSize,p.scale.value=v.scale}function l(p,v,y,_){p.diffuse.value.copy(v.color),p.opacity.value=v.opacity,p.size.value=v.size*y,p.scale.value=_*.5,v.map&&(p.map.value=v.map,t(v.map,p.uvTransform)),v.alphaMap&&(p.alphaMap.value=v.alphaMap,t(v.alphaMap,p.alphaMapTransform)),v.alphaTest>0&&(p.alphaTest.value=v.alphaTest)}function c(p,v){p.diffuse.value.copy(v.color),p.opacity.value=v.opacity,p.rotation.value=v.rotation,v.map&&(p.map.value=v.map,t(v.map,p.mapTransform)),v.alphaMap&&(p.alphaMap.value=v.alphaMap,t(v.alphaMap,p.alphaMapTransform)),v.alphaTest>0&&(p.alphaTest.value=v.alphaTest)}function h(p,v){p.specular.value.copy(v.specular),p.shininess.value=Math.max(v.shininess,1e-4)}function u(p,v){v.gradientMap&&(p.gradientMap.value=v.gradientMap)}function d(p,v){p.metalness.value=v.metalness,v.metalnessMap&&(p.metalnessMap.value=v.metalnessMap,t(v.metalnessMap,p.metalnessMapTransform)),p.roughness.value=v.roughness,v.roughnessMap&&(p.roughnessMap.value=v.roughnessMap,t(v.roughnessMap,p.roughnessMapTransform)),v.envMap&&(p.envMapIntensity.value=v.envMapIntensity)}function f(p,v,y){p.ior.value=v.ior,v.diffuseRoughness>0&&(p.diffuseRoughness.value=v.diffuseRoughness,v.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=v.diffuseRoughnessMap,t(v.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),v.sheen>0&&(p.sheenColor.value.copy(v.sheenColor).multiplyScalar(v.sheen),p.sheenRoughness.value=v.sheenRoughness,v.sheenColorMap&&(p.sheenColorMap.value=v.sheenColorMap,t(v.sheenColorMap,p.sheenColorMapTransform)),v.sheenRoughnessMap&&(p.sheenRoughnessMap.value=v.sheenRoughnessMap,t(v.sheenRoughnessMap,p.sheenRoughnessMapTransform))),v.clearcoat>0&&(p.clearcoat.value=v.clearcoat,p.clearcoatRoughness.value=v.clearcoatRoughness,v.clearcoatMap&&(p.clearcoatMap.value=v.clearcoatMap,t(v.clearcoatMap,p.clearcoatMapTransform)),v.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=v.clearcoatRoughnessMap,t(v.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),v.clearcoatNormalMap&&(p.clearcoatNormalMap.value=v.clearcoatNormalMap,t(v.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(v.clearcoatNormalScale),v.side===Dn&&p.clearcoatNormalScale.value.negate())),v.dispersion>0&&(p.dispersion.value=v.dispersion),v.retroreflectivity>0&&(p.retroreflectivity.value=v.retroreflectivity),v.iridescence>0&&(p.iridescence.value=v.iridescence,p.iridescenceIOR.value=v.iridescenceIOR,p.iridescenceThicknessMinimum.value=v.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=v.iridescenceThicknessMaximum,v.iridescenceMap&&(p.iridescenceMap.value=v.iridescenceMap,t(v.iridescenceMap,p.iridescenceMapTransform)),v.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=v.iridescenceThicknessMap,t(v.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),v.transmission>0&&(p.transmission.value=v.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),v.transmissionMap&&(p.transmissionMap.value=v.transmissionMap,t(v.transmissionMap,p.transmissionMapTransform)),p.thickness.value=v.thickness,v.thicknessMap&&(p.thicknessMap.value=v.thicknessMap,t(v.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=v.attenuationDistance,p.attenuationColor.value.copy(v.attenuationColor)),v.anisotropy>0&&(p.anisotropyVector.value.set(v.anisotropy*Math.cos(v.anisotropyRotation),v.anisotropy*Math.sin(v.anisotropyRotation)),v.anisotropyMap&&(p.anisotropyMap.value=v.anisotropyMap,t(v.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=v.specularIntensity,p.specularColor.value.copy(v.specularColor),v.specularColorMap&&(p.specularColorMap.value=v.specularColorMap,t(v.specularColorMap,p.specularColorMapTransform)),v.specularIntensityMap&&(p.specularIntensityMap.value=v.specularIntensityMap,t(v.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,v){v.matcap&&(p.matcap.value=v.matcap)}function m(p,v){let y=e.get(v).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function W_(i,e,t,n){let s={},r={};function o(y,_){let S=_.program;n.uniformBlockBinding(y,S,s[y.id])}function a(y,_){let S=s[y.id];S===void 0&&(g(y),S=l(y),s[y.id]=S,y.addEventListener("dispose",p));let w=_.program;n.updateUBOMapping(y,w);let b=e.render.frame;r[y.id]!==b&&(c(y),r[y.id]=b)}function l(y){let _=i.createBuffer(),S=y.__size,w=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,S,w),i.bindBuffer(i.UNIFORM_BUFFER,null),_}function c(y){let _=s[y.id],S=y.uniforms,w=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let b=0,x=S.length;b<x;b++){let M=S[b];if(Array.isArray(M))for(let P=0,R=M.length;P<R;P++)h(M[P],b,P,w);else h(M,b,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,_,S,w){if(d(y,_,S,w)===!0){let b=y.__offset,x=y.value;if(Array.isArray(x)){let M=0;for(let P=0;P<x.length;P++){let R=x[P],B=m(R,!0);u(R,y.__data,M),M+=B.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,y.__data)}}function u(y,_,S){typeof y=="number"||typeof y=="boolean"?_[S]=y:y.isMatrix3?(_[S]=y.elements[0],_[S+1]=y.elements[1],_[S+2]=y.elements[2],_[S+3]=0,_[S+4]=y.elements[3],_[S+5]=y.elements[4],_[S+6]=y.elements[5],_[S+7]=0,_[S+8]=y.elements[6],_[S+9]=y.elements[7],_[S+10]=y.elements[8],_[S+11]=0):ArrayBuffer.isView(y)?_.set(y.subarray(0,_.length-S),S):y.toArray(_,S)}function d(y,_,S,w){let b=y.value,x=_+"_"+S;if(Array.isArray(b)){w[x]===void 0&&(w[x]=[]);let M=w[x],P=!1;for(let R=0;R<b.length;R++)f(b[R],M,R)===!0&&(P=!0);return P}return f(b,w,x)}function f(y,_,S){if(_[S]===void 0)return typeof y=="number"||typeof y=="boolean"?_[S]=y:ArrayBuffer.isView(y)?_[S]=y.slice():_[S]=y.clone(),!0;{let w=_[S];if(typeof y=="number"||typeof y=="boolean"){if(w!==y)return _[S]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(w.equals(y)===!1)return w.copy(y),!0}}return!1}function g(y){let _=y.uniforms,S=0,w=16;for(let x=0,M=_.length;x<M;x++){let P=Array.isArray(_[x])?_[x]:[_[x]];for(let R=0,B=P.length;R<B;R++){let O=P[R],k=Array.isArray(O.value)?O.value:[O.value],Z=Array.isArray(_[x])||Array.isArray(O.value),ne=S;for(let Q=0,oe=k.length;Q<oe;Q++){let se=k[Q],de=m(se,Z),Re=S%w,De=Re%de.boundary,$e=Re+De;S+=De,$e!==0&&w-$e<de.storage&&(S+=w-$e),Q===0&&(ne=S),S+=de.storage}let te=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new te((S-ne)/Float32Array.BYTES_PER_ELEMENT),O.__offset=ne}}let b=S%w;return b>0&&(S+=w-b),y.__size=S,y.__cache={},this}function m(y,_){let S={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(S.boundary=4,S.storage=4):y.isVector2?(S.boundary=8,S.storage=8):y.isVector3||y.isColor?(S.boundary=16,S.storage=12):y.isVector4?(S.boundary=16,S.storage=16):y.isMatrix3?(S.boundary=16,S.storage=48):y.isMatrix4?(S.boundary=16,S.storage=64):y.isTexture?at("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(S.boundary=16,S.storage=y.byteLength):at("WebGLRenderer: Unsupported uniform value type.",y),_===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function p(y){let _=y.target;_.removeEventListener("dispose",p),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function v(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:v}}var q_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Zi=null;function X_(){return Zi===null&&(Zi=new Wi(q_,16,16,Us,Kt),Zi.name="DFG_LUT",Zi.minFilter=bt,Zi.magFilter=bt,Zi.wrapS=ui,Zi.wrapT=ui,Zi.generateMipmaps=!1,Zi.needsUpdate=!0),Zi}var Bc=class{constructor(e={}){let{canvas:t=Lp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=ii}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let m=f,p=new Set([ec,Ql,jl]),v=new Set([ii,Ii,oo,gs,Zl,$l]),y=new Uint32Array(4),_=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,b=null,x=[],M=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=vi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,B=!1,O=null,k=null,Z=null,ne=null;this._outputColorSpace=rn;let te=0,Q=0,oe=null,se=-1,de=null,Re=new vt,De=new vt,$e=null,ce=new He(0),re=0,Ce=t.width,Oe=t.height,ve=1,je=null,J=null,C=new vt(0,0,Ce,Oe),Y=new vt(0,0,Ce,Oe),H=!1,I=new As,W=new Rl,z=!1,G=!1,D=new Ye,F=new V,L=new vt,X={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ae=!1;function Ae(){return oe===null?ve:1}let U=n;function ke(T,j){return t.getContext(T,j)}let we,be,ee,Le,pe,ue,A,E,$,_e,ge,ze,Be,xe,K,Ee,Te,N,q,ie,ye,Ne,Ue;try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",ot,!1),t.addEventListener("webglcontextrestored",Je,!1),t.addEventListener("webglcontextcreationerror",Ve,!1),U===null){let j="webgl2";if(U=ke(j,T),U===null)throw ke(j)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}We()}catch(T){throw t.removeEventListener("webglcontextlost",ot,!1),t.removeEventListener("webglcontextrestored",Je,!1),t.removeEventListener("webglcontextcreationerror",Ve,!1),ht("WebGLRenderer: "+T.message),T}function We(){we=new iy(U),we.init(),ye=new B_(U,we),be=new X1(U,we,e,ye),ee=new O_(U,we),be.reversedDepthBuffer&&d&&ee.buffers.depth.setReversed(!0),k=U.createFramebuffer(),Z=U.createFramebuffer(),ne=U.createFramebuffer(),Le=new oy(U),pe=new S_,ue=new z_(U,we,ee,pe,be,ye,Le),A=new ny(R),E=new rv(U),Ne=new W1(U,E),$=new sy(U,E,Le,Ne),_e=new ly(U,$,E,Ne,Le),N=new ay(U,be,ue),K=new Y1(pe),ge=new b_(R,A,we,be,Ne,K),ze=new V_(R,pe),Be=new E_,xe=new I_(we),Te=new V1(R,A,ee,_e,g,l),Ee=new F_(R,_e,be),Ue=new W_(U,Le,be,ee),q=new q1(U,we,Le),ie=new ry(U,we,Le),Le.programs=ge.programs,R.capabilities=be,R.extensions=we,R.properties=pe,R.renderLists=Be,R.shadowMap=Ee,R.state=ee,R.info=Le}m!==ii&&(P=new hy(m,t.width,t.height,a,s,r));let Se=new ju(R,U);this.xr=Se,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let T=we.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=we.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return ve},this.setPixelRatio=function(T){T===void 0||T===ve||(ve=T,this.setSize(Ce,Oe,!1))},this.getSize=function(T){return T.set(Ce,Oe)},this.setSize=function(T,j,me=!0){if(Se.isPresenting){at("WebGLRenderer: Can't change size while VR device is presenting.");return}Ce=T,Oe=j,t.width=Math.floor(T*ve),t.height=Math.floor(j*ve),me===!0&&(t.style.width=T+"px",t.style.height=j+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,T,j)},this.getDrawingBufferSize=function(T){return T.set(Ce*ve,Oe*ve).floor()},this.setDrawingBufferSize=function(T,j,me){Ce=T,Oe=j,ve=me,t.width=Math.floor(T*me),t.height=Math.floor(j*me),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,T,j)},this.setEffects=function(T){if(m===ii){ht("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let j=0;j<T.length;j++)if(T[j].isOutputPass===!0){at("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(Re)},this.getViewport=function(T){return T.copy(C)},this.setViewport=function(T,j,me,he){T.isVector4?C.set(T.x,T.y,T.z,T.w):C.set(T,j,me,he),ee.viewport(Re.copy(C).multiplyScalar(Ae()).round())},this.getScissor=function(T){return T.copy(Y)},this.setScissor=function(T,j,me,he){T.isVector4?Y.set(T.x,T.y,T.z,T.w):Y.set(T,j,me,he),ee.scissor(De.copy(Y).multiplyScalar(Ae()).round())},this.getScissorTest=function(){return H},this.setScissorTest=function(T){ee.setScissorTest(H=T)},this.setOpaqueSort=function(T){je=T},this.setTransparentSort=function(T){J=T},this.getClearColor=function(T){return T.copy(Te.getClearColor())},this.setClearColor=function(){Te.setClearColor(...arguments)},this.getClearAlpha=function(){return Te.getClearAlpha()},this.setClearAlpha=function(){Te.setClearAlpha(...arguments)},this.clear=function(T=!0,j=!0,me=!0){let he=0;if(T){let fe=!1;if(oe!==null){let qe=oe.texture.format;fe=p.has(qe)}if(fe){let qe=oe.texture.type,it=v.has(qe),Xe=Te.getClearColor(),Qe=Te.getClearAlpha(),lt=Xe.r,pt=Xe.g,Pt=Xe.b;it?(y[0]=lt,y[1]=pt,y[2]=Pt,y[3]=Qe,U.clearBufferuiv(U.COLOR,0,y)):(_[0]=lt,_[1]=pt,_[2]=Pt,_[3]=Qe,U.clearBufferiv(U.COLOR,0,_))}else he|=U.COLOR_BUFFER_BIT}j&&(he|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),me&&(he|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),he!==0&&U.clear(he)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),O=T},this.dispose=function(){t.removeEventListener("webglcontextlost",ot,!1),t.removeEventListener("webglcontextrestored",Je,!1),t.removeEventListener("webglcontextcreationerror",Ve,!1),P!==null&&P.dispose(),Te.dispose(),Be.dispose(),xe.dispose(),ue.dispose(),pe.dispose(),A.dispose(),_e.dispose(),$.dispose(),Ne.dispose(),Ue.dispose(),ge.dispose(),Se.dispose(),Se.removeEventListener("sessionstart",mt),Se.removeEventListener("sessionend",nt),gt.stop()};function ot(T){T.preventDefault(),ko("WebGLRenderer: Context Lost."),B=!0}function Je(){ko("WebGLRenderer: Context Restored."),B=!1;let T=Le.autoReset,j=Ee.enabled,me=Ee.autoUpdate,he=Ee.needsUpdate,fe=Ee.type;We(),Le.autoReset=T,Ee.enabled=j,Ee.autoUpdate=me,Ee.needsUpdate=he,Ee.type=fe}function Ve(T){ht("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function xt(T){let j=T.target;j.removeEventListener("dispose",xt),qt(j)}function qt(T){Cn(T),pe.remove(T)}function Cn(T){let j=pe.get(T).programs;j!==void 0&&(j.forEach(function(me){ge.releaseProgram(me)}),(T.isShaderMaterial||T.isNodeMaterial)&&ge.releaseShaderCache(T))}this.renderBufferDirect=function(T,j,me,he,fe,qe){j===null&&(j=X);let it=fe.isMesh&&fe.matrixWorld.determinantAffine()<0,Xe=E0(T,j,me,he,fe);ee.setMaterial(he,it);let Qe=me.index,lt=1;if(he.wireframe===!0){if(Qe=$.getWireframeAttribute(me),Qe===void 0)return;lt=2}let pt=me.drawRange,Pt=me.attributes.position,rt=pt.start*lt,Rt=(pt.start+pt.count)*lt;qe!==null&&(rt=Math.max(rt,qe.start*lt),Rt=Math.min(Rt,(qe.start+qe.count)*lt)),Qe!==null?(rt=Math.max(rt,0),Rt=Math.min(Rt,Qe.count)):Pt!=null&&(rt=Math.max(rt,0),Rt=Math.min(Rt,Pt.count));let sn=Rt-rt;if(sn<0||sn===1/0)return;Ne.setup(fe,he,Xe,me,Qe);let Ht,Bt=q;if(Qe!==null&&(Ht=E.get(Qe),Bt=ie,Bt.setIndex(Ht)),fe.isMesh)he.wireframe===!0?(ee.setLineWidth(he.wireframeLinewidth*Ae()),Bt.setMode(U.LINES)):Bt.setMode(U.TRIANGLES);else if(fe.isLine){let Fn=he.linewidth;Fn===void 0&&(Fn=1),ee.setLineWidth(Fn*Ae()),fe.isLineSegments?Bt.setMode(U.LINES):fe.isLineLoop?Bt.setMode(U.LINE_LOOP):Bt.setMode(U.LINE_STRIP)}else fe.isPoints?Bt.setMode(U.POINTS):fe.isSprite&&Bt.setMode(U.TRIANGLES);if(fe.isBatchedMesh)if(we.get("WEBGL_multi_draw"))Bt.renderMultiDraw(fe._multiDrawStarts,fe._multiDrawCounts,fe._multiDrawCount);else{let Fn=fe._multiDrawStarts,st=fe._multiDrawCounts,Vn=fe._multiDrawCount,Ft=Qe?E.get(Qe).bytesPerElement:1,Xs=pe.get(he).currentProgram.getUniforms();for(let On=0;On<Vn;On++)Xs.setValue(U,"_gl_DrawID",On),Bt.render(Fn[On]/Ft,st[On])}else if(fe.isInstancedMesh)Bt.renderInstances(rt,sn,fe.count);else if(me.isInstancedBufferGeometry){let Fn=me._maxInstanceCount!==void 0?me._maxInstanceCount:1/0,st=Math.min(me.instanceCount,Fn);Bt.renderInstances(rt,sn,st)}else Bt.render(rt,sn)};function ph(T,j,me,he){O!==null&&T.isNodeMaterial&&O.setObject(he,T),z===!0&&K.setState(T,me,!1),T.transparent===!0&&T.side===gi&&T.forceSinglePass===!1?(T.side=Dn,T.needsUpdate=!0,ns(T,j,he),T.side=Ki,T.needsUpdate=!0,ns(T,j,he),T.side=gi):ns(T,j,he)}this.compile=function(T,j,me=null){me===null&&(me=T),O!==null&&O.renderStart(T,j,me),b=xe.get(me),b.init(j),M.push(b),me.traverseVisible(function(fe){fe.isLight&&fe.layers.test(j.layers)&&(b.pushLight(fe),fe.castShadow&&b.pushShadow(fe))}),T!==me&&T.traverseVisible(function(fe){fe.isLight&&fe.layers.test(j.layers)&&(b.pushLight(fe),fe.castShadow&&b.pushShadow(fe))}),b.setupLights(),O!==null&&O.updateLights(b.state.lightsArray),G=this.localClippingEnabled,z=K.init(this.clippingPlanes,G),z===!0&&K.setGlobalState(this.clippingPlanes,j),O!==null&&Ee.render(b.state.shadowsArray,me,j);let he=new Set;return T.traverse(function(fe){if(!(fe.isMesh||fe.isPoints||fe.isLine||fe.isSprite))return;let qe=fe.material;if(qe)if(Array.isArray(qe))for(let it=0;it<qe.length;it++){let Xe=qe[it];ph(Xe,me,j,fe),he.add(Xe)}else ph(qe,me,j,fe),he.add(qe)}),b=M.pop(),O!==null&&O.renderEnd(),he},this.compileAsync=function(T,j,me=null){let he=this.compile(T,j,me);return new Promise(fe=>{function qe(){if(he.forEach(function(it){let Qe=pe.get(it).currentProgram;(Qe===void 0||Qe.isReady())&&he.delete(it)}),he.size===0){fe(T);return}setTimeout(qe,10)}we.get("KHR_parallel_shader_compile")!==null?qe():setTimeout(qe,10)})};let qs=null;function So(T){qs&&qs(T)}function mt(){gt.stop()}function nt(){gt.start()}let gt=new um;gt.setAnimationLoop(So),typeof self<"u"&&gt.setContext(self),this.setAnimationLoop=function(T){qs=T,Se.setAnimationLoop(T),T===null?gt.stop():gt.start()},Se.addEventListener("sessionstart",mt),Se.addEventListener("sessionend",nt),this.render=function(T,j){if(j!==void 0&&j.isCamera!==!0){ht("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;O!==null&&O.renderStart(T,j);let me=Se.enabled===!0&&Se.isPresenting===!0,he=P!==null&&(oe===null||me)&&P.begin(R,oe);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),Se.enabled===!0&&Se.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(Se.cameraAutoUpdate===!0&&Se.updateCamera(j),j=Se.getCamera()),T.isScene===!0&&T.onBeforeRender(R,T,j,oe),b=xe.get(T,M.length),b.init(j),b.state.textureUnits=ue.getTextureUnits(),M.push(b),D.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),j.isArrayCamera?W.setFromArrayCamera(j):I.setFromProjectionMatrix(D,fi,j.reversedDepth),G=this.localClippingEnabled,z=K.init(this.clippingPlanes,G),w=Be.get(T,x.length),w.init(),x.push(w),this.info.render.frame++,Se.enabled===!0&&Se.isPresenting===!0){let it=R.xr.getDepthSensingMesh();it!==null&&Xt(it,j,-1/0,R.sortObjects)}Xt(T,j,0,R.sortObjects),w.finish(),O!==null&&O.updateLights(b.state.lightsArray),R.sortObjects===!0&&w.sort(je,J),ae=Se.enabled===!1||Se.isPresenting===!1||Se.hasDepthSensing()===!1,ae&&Te.addToRenderList(w,T),this.info.autoReset===!0&&this.info.reset(),z===!0&&K.beginShadows();let fe=b.state.shadowsArray;if(Ee.render(fe,T,j),z===!0&&K.endShadows(),(he&&P.hasRenderPass())===!1){let it=w.opaque,Xe=w.transmissive;if(b.setupLights(),j.isArrayCamera){let Qe=j.cameras;if(Xe.length>0)for(let lt=0,pt=Qe.length;lt<pt;lt++){let Pt=Qe[lt];wn(it,Xe,T,Pt)}ae&&Te.render(T);for(let lt=0,pt=Qe.length;lt<pt;lt++){let Pt=Qe[lt];nn(w,T,Pt,Pt.viewport)}}else Xe.length>0&&wn(it,Xe,T,j),ae&&Te.render(T),nn(w,T,j)}oe!==null&&Q===0&&(ue.updateMultisampleRenderTarget(oe),ue.updateRenderTargetMipmap(oe)),he&&P.end(R),T.isScene===!0&&T.onAfterRender(R,T,j),Ne.resetDefaultState(),se=-1,de=null,M.pop(),M.length>0?(b=M[M.length-1],ue.setTextureUnits(b.state.textureUnits),z===!0&&K.setGlobalState(R.clippingPlanes,b.state.camera)):b=null,x.pop(),x.length>0?w=x[x.length-1]:w=null,O!==null&&O.renderEnd()};function Xt(T,j,me,he){if(T.visible===!1)return;if(T.layers.test(j.layers)){if(T.isGroup)me=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(j);else if(T.isLight)b.pushLight(T),T.castShadow&&b.pushShadow(T);else if(T.isSprite){let it=j.isArrayCamera?W:I;if(!T.frustumCulled||T.intersectsFrustum(it)){he&&L.setFromMatrixPosition(T.matrixWorld).applyMatrix4(D);let Xe=_e.update(T),Qe=T.material;Qe.visible&&w.push(T,Xe,Qe,me,L.z,null,j)}}else if(T.isMesh||T.isLine||T.isPoints){let it=j.isArrayCamera?W:I;if(!T.frustumCulled||T.intersectsFrustum(it)){let Xe=_e.update(T),Qe=T.material;if(he&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),L.copy(T.boundingSphere.center)):(Xe.boundingSphere===null&&Xe.computeBoundingSphere(),L.copy(Xe.boundingSphere.center)),L.applyMatrix4(T.matrixWorld).applyMatrix4(D)),Array.isArray(Qe)){let lt=Xe.groups;for(let pt=0,Pt=lt.length;pt<Pt;pt++){let rt=lt[pt],Rt=Qe[rt.materialIndex];Rt&&Rt.visible&&w.push(T,Xe,Rt,me,L.z,rt,j)}}else Qe.visible&&w.push(T,Xe,Qe,me,L.z,null,j)}}}let qe=T.children;for(let it=0,Xe=qe.length;it<Xe;it++)Xt(qe[it],j,me,he)}function nn(T,j,me,he){let{opaque:fe,transmissive:qe,transparent:it}=T;b.setupLightsView(me),z===!0&&K.setGlobalState(R.clippingPlanes,me),he&&ee.viewport(Re.copy(he)),fe.length>0&&ln(fe,j,me),qe.length>0&&ln(qe,j,me),it.length>0&&ln(it,j,me),ee.buffers.depth.setTest(!0),ee.buffers.depth.setMask(!0),ee.buffers.color.setMask(!0),ee.setPolygonOffset(!1)}function wn(T,j,me,he){if((me.isScene===!0?me.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[he.id]===void 0){let rt=we.has("EXT_color_buffer_half_float")||we.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[he.id]=new Zt(1,1,{generateMipmaps:!0,type:rt?Kt:ii,minFilter:ni,samples:Math.max(4,be.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Et.workingColorSpace})}let qe=b.state.transmissionRenderTarget[he.id],it=he.viewport||Re;qe.setSize(it.z*R.transmissionResolutionScale,it.w*R.transmissionResolutionScale);let Xe=R.getRenderTarget(),Qe=R.getActiveCubeFace(),lt=R.getActiveMipmapLevel();R.setRenderTarget(qe),R.getClearColor(ce),re=R.getClearAlpha(),re<1&&R.setClearColor(16777215,.5),R.clear(),ae&&Te.render(me);let pt=R.toneMapping;R.toneMapping=vi;let Pt=he.viewport;if(he.viewport!==void 0&&(he.viewport=void 0),b.setupLightsView(he),z===!0&&K.setGlobalState(R.clippingPlanes,he),ln(T,me,he),ue.updateMultisampleRenderTarget(qe),ue.updateRenderTargetMipmap(qe),we.has("WEBGL_multisampled_render_to_texture")===!1){let rt=!1;for(let Rt=0,sn=j.length;Rt<sn;Rt++){let Ht=j[Rt],{object:Bt,geometry:Fn,material:st,group:Vn}=Ht;if(st.side===gi&&Bt.layers.test(he.layers)){let Ft=st.side;st.side=Dn,st.needsUpdate=!0,$n(Bt,me,he,Fn,st,Vn),st.side=Ft,st.needsUpdate=!0,rt=!0}}rt===!0&&(ue.updateMultisampleRenderTarget(qe),ue.updateRenderTargetMipmap(qe))}R.setRenderTarget(Xe,Qe,lt),R.setClearColor(ce,re),Pt!==void 0&&(he.viewport=Pt),R.toneMapping=pt}function ln(T,j,me){let he=j.isScene===!0?j.overrideMaterial:null;for(let fe=0,qe=T.length;fe<qe;fe++){let it=T[fe],{object:Xe,geometry:Qe,group:lt}=it,pt=it.material;pt.allowOverride===!0&&he!==null&&(pt=he),Xe.layers.test(me.layers)&&$n(Xe,j,me,Qe,pt,lt)}}function $n(T,j,me,he,fe,qe){O!==null&&fe.isNodeMaterial&&O.setObject(T,fe),T.onBeforeRender(R,j,me,he,fe,qe),T.modelViewMatrix.multiplyMatrices(me.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),fe.onBeforeRender(R,j,me,he,T,qe),fe.transparent===!0&&fe.side===gi&&fe.forceSinglePass===!1?(fe.side=Dn,fe.needsUpdate=!0,R.renderBufferDirect(me,j,he,fe,T,qe),fe.side=Ki,fe.needsUpdate=!0,R.renderBufferDirect(me,j,he,fe,T,qe),fe.side=gi):R.renderBufferDirect(me,j,he,fe,T,qe),T.onAfterRender(R,j,me,he,fe,qe)}function Fi(T){let j=0;for(let me of T)me.texture!==null&&j++;return j}function ns(T,j,me){j.isScene!==!0&&(j=X);let he=pe.get(T),fe=b.state.lights,qe=b.state.shadowsArray,it=fe.state.version,Xe=ge.getParameters(T,fe.state,qe,j,me,b.state.lightProbeGridArray),Qe=ge.getProgramCacheKey(Xe),lt=he.programs;he.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?j.environment:null,he.fog=j.fog;let pt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;he.envMap=A.get(T.envMap||he.environment,pt),he.envMapRotation=he.environment!==null&&T.envMap===null?j.environmentRotation:T.envMapRotation,lt===void 0&&(T.addEventListener("dispose",xt),lt=new Map,he.programs=lt,he.programVariants=new Map);let Pt=lt.get(Qe);if(Pt!==void 0){if(he.currentProgram===Pt&&he.lightsStateVersion===it)return id(T,Xe),Pt}else Xe.uniforms=ge.getUniforms(T),O!==null&&T.isNodeMaterial&&O.build(T,me,Xe),T.onBeforeCompile(Xe,R),Pt=ge.acquireProgram(Xe,Qe),lt.set(Qe,Pt),he.uniforms=Xe.uniforms;let rt=he.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(rt.clippingPlanes=K.uniform),id(T,Xe),he.needsLights=A0(T),he.lightsStateVersion=it,he.needsLights&&(rt.ambientLightColor.value=fe.state.ambient,rt.sunLights.value=fe.state.sun,rt.sunLightShadows.value=fe.state.sunShadow,rt.directionalLights.value=fe.state.directional,rt.directionalLightShadows.value=fe.state.directionalShadow,rt.spotLights.value=fe.state.spot,rt.spotLightShadows.value=fe.state.spotShadow,rt.rectAreaLights.value=fe.state.rectArea,rt.ltc_1.value=fe.state.rectAreaLTC1,rt.ltc_2.value=fe.state.rectAreaLTC2,rt.pointLights.value=fe.state.point,rt.pointLightShadows.value=fe.state.pointShadow,rt.hemisphereLights.value=fe.state.hemi,rt.sunShadowMatrix.value=fe.state.sunShadowMatrix,rt.sunShadowCascade.value=fe.state.sunShadowCascade,rt.directionalShadowMatrix.value=fe.state.directionalShadowMatrix,rt.spotLightMatrix.value=fe.state.spotLightMatrix,rt.spotLightMap.value=fe.state.spotLightMap,rt.pointShadowMatrix.value=fe.state.pointShadowMatrix),he.numLightProbeGrids=Fi(b.state.lightProbeGridArray),he.currentProgram=Pt,he.uniformsList=null,Pt}function w0(T,j,me,he,fe){let qe=pe.get(T),it=qe.currentProgram.id+","+he+","+fe,Xe=qe.programVariants.get(it);return Xe===void 0?(Xe=ns(T,j,me),qe.programVariants.set(it,Xe)):(qe.currentProgram=Xe,qe.uniformsList=null,qe.outputColorSpace=he,qe.toneMapping=fe),Xe}function nd(T){if(T.uniformsList===null){let j=T.currentProgram.getUniforms();T.uniformsList=lo.seqWithValue(j.seq,T.uniforms)}return T.uniformsList}function id(T,j){let me=pe.get(T);me.outputColorSpace=j.outputColorSpace,me.batching=j.batching,me.batchingColor=j.batchingColor,me.instancing=j.instancing,me.instancingColor=j.instancingColor,me.instancingMorph=j.instancingMorph,me.skinning=j.skinning,me.morphTargets=j.morphTargets,me.morphNormals=j.morphNormals,me.morphColors=j.morphColors,me.morphTargetsCount=j.morphTargetsCount,me.numClippingPlanes=j.numClippingPlanes,me.numIntersection=j.numClipIntersection,me.vertexAlphas=j.vertexAlphas,me.vertexTangents=j.vertexTangents,me.toneMapping=j.toneMapping}function E0(T,j,me,he,fe){j.isScene!==!0&&(j=X),ue.resetTextureUnits();let qe=j.fog,it=he.isMeshStandardMaterial||he.isMeshLambertMaterial||he.isMeshPhongMaterial?j.environment:null,Xe=oe===null?R.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:Et.workingColorSpace,Qe=he.isMeshStandardMaterial||he.isMeshLambertMaterial&&!he.envMap||he.isMeshPhongMaterial&&!he.envMap,lt=A.get(he.envMap||it,Qe),pt=he.vertexColors===!0&&!!me.attributes.color&&me.attributes.color.itemSize===4,Pt=!!me.attributes.tangent&&(!!he.normalMap||he.anisotropy>0),rt=!!me.morphAttributes.position,Rt=!!me.morphAttributes.normal,sn=!!me.morphAttributes.color,Ht=vi;he.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(Ht=R.toneMapping);let Bt=me.morphAttributes.position||me.morphAttributes.normal||me.morphAttributes.color,Fn=Bt!==void 0?Bt.length:0,st=pe.get(he),Vn=b.state.lights;if(z===!0&&(G===!0||T!==de)){let Yt=T===de&&he.id===se;K.setState(he,T,Yt)}let Ft=!1,Xs=!1;he.version===st.__version?st.needsLights&&st.lightsStateVersion!==Vn.state.version||fe.isBatchedMesh&&st.batching===!1||!fe.isBatchedMesh&&st.batching===!0||fe.isBatchedMesh&&st.batchingColor===!0&&fe._colorsTexture===null||fe.isBatchedMesh&&st.batchingColor===!1&&fe._colorsTexture!==null||fe.isInstancedMesh&&st.instancing===!1||!fe.isInstancedMesh&&st.instancing===!0||fe.isSkinnedMesh&&st.skinning===!1||!fe.isSkinnedMesh&&st.skinning===!0||fe.isInstancedMesh&&st.instancingColor===!0&&fe.instanceColor===null||fe.isInstancedMesh&&st.instancingColor===!1&&fe.instanceColor!==null||fe.isInstancedMesh&&st.instancingMorph===!0&&fe.morphTexture===null||fe.isInstancedMesh&&st.instancingMorph===!1&&fe.morphTexture!==null||st.envMap!==lt||he.fog===!0&&st.fog!==qe||st.numClippingPlanes!==void 0&&(st.numClippingPlanes!==K.numPlanes||st.numIntersection!==K.numIntersection)||st.vertexAlphas!==pt||st.vertexTangents!==Pt||st.morphTargets!==rt||st.morphNormals!==Rt||st.morphColors!==sn||st.morphTargetsCount!==Fn||st.numLightProbeGrids!==Fi(b.state.lightProbeGridArray)?Ft=!0:(st.outputColorSpace!==Xe||st.toneMapping!==Ht)&&(Xs=!0):(Ft=!0,st.__version=he.version);let On=st.currentProgram;(Ft===!0||Xs===!0)&&(On=Xs===!0?w0(he,j,fe,Xe,Ht):ns(he,j,fe),O&&he.isNodeMaterial&&O.onUpdateProgram(he,On,st));let za=!1,ys=!1,Ys=!1,Dt=On.getUniforms(),En=st.uniforms;if(ee.useProgram(On.program)&&(za=!0,ys=!0,Ys=!0),he.id!==se&&(se=he.id,ys=!0),za||de!==T){ee.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Dt.setValue(U,"projectionMatrix",T.projectionMatrix),Dt.setValue(U,"viewMatrix",T.matrixWorldInverse);let gn=Dt.map.cameraPosition;gn!==void 0&&gn.setValue(U,F.setFromMatrixPosition(T.matrixWorld)),be.logarithmicDepthBuffer&&Dt.setValue(U,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(he.isMeshPhongMaterial||he.isMeshToonMaterial||he.isMeshLambertMaterial||he.isMeshBasicMaterial||he.isMeshStandardMaterial||he.isShaderMaterial)&&Dt.setValue(U,"isOrthographic",T.isOrthographicCamera===!0),de!==T&&(de=T,ys=!0,Ys=!0)}if(st.needsLights&&(Vn.state.sunShadowMap.length>0&&Dt.setValue(U,"sunShadowMap",Vn.state.sunShadowMap,ue),Vn.state.directionalShadowMap.length>0&&Dt.setValue(U,"directionalShadowMap",Vn.state.directionalShadowMap,ue),Vn.state.spotShadowMap.length>0&&Dt.setValue(U,"spotShadowMap",Vn.state.spotShadowMap,ue),Vn.state.pointShadowMap.length>0&&Dt.setValue(U,"pointShadowMap",Vn.state.pointShadowMap,ue)),fe.isSkinnedMesh){Dt.setOptional(U,fe,"bindMatrix"),Dt.setOptional(U,fe,"bindMatrixInverse");let Yt=fe.skeleton;Yt&&(Yt.boneTexture===null&&Yt.computeBoneTexture(),Dt.setValue(U,"boneTexture",Yt.boneTexture,ue))}fe.isBatchedMesh&&(Dt.setOptional(U,fe,"batchingTexture"),Dt.setValue(U,"batchingTexture",fe._matricesTexture,ue),Dt.setOptional(U,fe,"batchingIdTexture"),Dt.setValue(U,"batchingIdTexture",fe._indirectTexture,ue),Dt.setOptional(U,fe,"batchingColorTexture"),fe._colorsTexture!==null&&Dt.setValue(U,"batchingColorTexture",fe._colorsTexture,ue));let Mi=me.morphAttributes;if((Mi.position!==void 0||Mi.normal!==void 0||Mi.color!==void 0)&&N.update(fe,me,On),(ys||st.receiveShadow!==fe.receiveShadow)&&(st.receiveShadow=fe.receiveShadow,Dt.setValue(U,"receiveShadow",fe.receiveShadow)),(he.isMeshStandardMaterial||he.isMeshLambertMaterial||he.isMeshPhongMaterial)&&he.envMap===null&&j.environment!==null&&(En.envMapIntensity.value=j.environmentIntensity),En.dfgLUT!==void 0&&(En.dfgLUT.value=X_()),ys){if(Dt.setValue(U,"toneMappingExposure",R.toneMappingExposure),st.needsLights&&T0(En,Ys),qe&&he.fog===!0&&ze.refreshFogUniforms(En,qe),ze.refreshMaterialUniforms(En,he,ve,Oe,b.state.transmissionRenderTarget[T.id]),st.needsLights&&st.numLightProbeGrids>0){let Yt=S,gn=0;for(let Oi of b.state.lightProbeGridArray)Oi.texture!==null&&(Yt.textures[gn]=Oi.texture,Yt.min[gn]=Oi.boundingBox.min,Yt.max[gn]=Oi.boundingBox.max,Yt.resolution[gn]=Oi.resolution,Yt.intensity[gn]=Oi.intensity,gn++);for(let Oi in Yt)Yt[Oi].length=gn;En.probesSH.value=Yt.textures,En.probesMin.value=Yt.min,En.probesMax.value=Yt.max,En.probesResolution.value=Yt.resolution,En.probesIntensity.value=Yt.intensity}lo.upload(U,nd(st),En,ue)}if(he.isShaderMaterial&&he.uniformsNeedUpdate===!0&&(lo.upload(U,nd(st),En,ue),he.uniformsNeedUpdate=!1),he.isSpriteMaterial&&Dt.setValue(U,"center",fe.center),Dt.setValue(U,"modelViewMatrix",fe.modelViewMatrix),Dt.setValue(U,"normalMatrix",fe.normalMatrix),Dt.setValue(U,"modelMatrix",fe.matrixWorld),he.uniformsGroups!==void 0){let Yt=he.uniformsGroups;for(let gn=0,Oi=Yt.length;gn<Oi;gn++){let rd=Yt[gn];Ue.update(rd,On),Ue.bind(rd,On)}}return On}function T0(T,j){T.ambientLightColor.needsUpdate=j,T.sunLights.needsUpdate=j,T.sunLightShadows.needsUpdate=j,T.directionalLights.needsUpdate=j,T.directionalLightShadows.needsUpdate=j,T.pointLights.needsUpdate=j,T.pointLightShadows.needsUpdate=j,T.spotLights.needsUpdate=j,T.spotLightShadows.needsUpdate=j,T.rectAreaLights.needsUpdate=j,T.hemisphereLights.needsUpdate=j}function A0(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return te},this.getActiveMipmapLevel=function(){return Q},this.getRenderTarget=function(){return oe},this.setRenderTargetTextures=function(T,j,me){let he=pe.get(T);he.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,he.__autoAllocateDepthBuffer===!1&&(he.__useRenderToTexture=!1),pe.get(T.texture).__webglTexture=j,pe.get(T.depthTexture).__webglTexture=he.__autoAllocateDepthBuffer?void 0:me,he.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,j){let me=pe.get(T);me.__webglFramebuffer=j,me.__useDefaultFramebuffer=j===void 0},this.setRenderTarget=function(T,j=0,me=0){oe=T,te=j,Q=me;let he=null,fe=!1,qe=!1;if(T){let Xe=pe.get(T);if(Xe.__useDefaultFramebuffer!==void 0){ee.bindFramebuffer(U.FRAMEBUFFER,Xe.__webglFramebuffer),Re.copy(T.viewport),De.copy(T.scissor),$e=T.scissorTest,ee.viewport(Re),ee.scissor(De),ee.setScissorTest($e),se=-1;return}else if(Xe.__webglFramebuffer===void 0)ue.setupRenderTarget(T);else if(Xe.__hasExternalTextures)ue.rebindTextures(T,pe.get(T.texture).__webglTexture,pe.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let pt=T.depthTexture;if(Xe.__boundDepthTexture!==pt){if(pt!==null&&pe.has(pt)&&(T.width!==pt.image.width||T.height!==pt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ue.setupDepthRenderbuffer(T)}}let Qe=T.texture;(Qe.isData3DTexture||Qe.isDataArrayTexture||Qe.isCompressedArrayTexture)&&(qe=!0);let lt=pe.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(lt[j])?he=lt[j][me]:he=lt[j],fe=!0):T.samples>0&&ue.useMultisampledRTT(T)===!1?he=pe.get(T).__webglMultisampledFramebuffer:Array.isArray(lt)?he=lt[me]:he=lt,Re.copy(T.viewport),De.copy(T.scissor),$e=T.scissorTest}else Re.copy(C).multiplyScalar(ve).round(),De.copy(Y).multiplyScalar(ve).round(),$e=H;if(me!==0&&(he=k),ee.bindFramebuffer(U.FRAMEBUFFER,he)&&ee.drawBuffers(T,he),ee.viewport(Re),ee.scissor(De),ee.setScissorTest($e),fe){let Xe=pe.get(T.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+j,Xe.__webglTexture,me)}else if(qe){let Xe=j;for(let Qe=0;Qe<T.textures.length;Qe++){let lt=pe.get(T.textures[Qe]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Qe,lt.__webglTexture,me,Xe)}}else if(T!==null&&me!==0){let Xe=pe.get(T.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Xe.__webglTexture,me)}se=-1};function sd(T){let j=pe.get(T);return(j.__readFormat!==T.format||j.__readType!==T.type)&&(j.__readFormat=T.format,j.__readType=T.type,j.__formatReadable=be.textureFormatReadable(T.format),j.__typeReadable=be.textureTypeReadable(T.type)),j}this.readRenderTargetPixels=function(T,j,me,he,fe,qe,it,Xe=0){if(!(T&&T.isWebGLRenderTarget)){ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Qe=pe.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&it!==void 0&&(Qe=Qe[it]),Array.isArray(Qe)&&(Qe=Qe[0]),Qe){let lt=ee.getBoundFramebuffer(U.READ_FRAMEBUFFER);ee.bindFramebuffer(U.READ_FRAMEBUFFER,Qe);try{let pt=T.textures[Xe],Pt=pt.format,rt=pt.type;T.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Xe);let Rt=sd(pt);if(Rt.__formatReadable===!1){ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Rt.__typeReadable===!1){ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=T.width-he&&me>=0&&me<=T.height-fe&&U.readPixels(j,me,he,fe,ye.convert(Pt),ye.convert(rt),qe)}finally{ee.bindFramebuffer(U.READ_FRAMEBUFFER,lt)}}},this.readRenderTargetPixelsAsync=async function(T,j,me,he,fe,qe,it,Xe=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Qe=pe.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&it!==void 0&&(Qe=Qe[it]),Array.isArray(Qe)&&(Qe=Qe[0]),Qe)if(j>=0&&j<=T.width-he&&me>=0&&me<=T.height-fe){let lt=ee.getBoundFramebuffer(U.READ_FRAMEBUFFER);ee.bindFramebuffer(U.READ_FRAMEBUFFER,Qe);let pt=T.textures[Xe],Pt=pt.format,rt=pt.type;T.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Xe);let Rt=sd(pt);if(Rt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Rt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let sn=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,sn),U.bufferData(U.PIXEL_PACK_BUFFER,qe.byteLength,U.STREAM_READ),U.readPixels(j,me,he,fe,ye.convert(Pt),ye.convert(rt),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),ee.bindFramebuffer(U.READ_FRAMEBUFFER,lt);let Ht=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Dp(U,Ht,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,sn),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,qe),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(sn),U.deleteSync(Ht),qe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,j=null,me=0){let he=Math.pow(2,-me),fe=Math.floor(T.image.width*he),qe=Math.floor(T.image.height*he),it=j!==null?j.x:0,Xe=j!==null?j.y:0;ue.setTexture2D(T,0),ee.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,me,0,0,it,Xe,fe,qe),ee.unbindTexture()},this.copyTextureToTexture=function(T,j,me=null,he=null,fe=0,qe=0){let it,Xe,Qe,lt,pt,Pt,rt,Rt,sn,Ht=T.isCompressedTexture?T.mipmaps[qe]:T.image;if(me!==null)it=me.max.x-me.min.x,Xe=me.max.y-me.min.y,Qe=me.isBox3?me.max.z-me.min.z:1,lt=me.min.x,pt=me.min.y,Pt=me.isBox3?me.min.z:0;else{let Dt=Math.pow(2,-fe);it=Math.floor(T.width*Dt),Xe=Math.floor(T.height*Dt),T.isDataArrayTexture?Qe=Ht.depth:T.isData3DTexture?Qe=Math.floor(Ht.depth*Dt):Qe=1,lt=0,pt=0,Pt=0}he!==null?(rt=he.x,Rt=he.y,sn=he.z):(rt=0,Rt=0,sn=0);let Bt=ye.convert(j.format),Fn=ye.convert(j.type),st;j.isData3DTexture?(ue.setTexture3D(j,0),st=U.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(ue.setTexture2DArray(j,0),st=U.TEXTURE_2D_ARRAY):(ue.setTexture2D(j,0),st=U.TEXTURE_2D),ee.activeTexture(U.TEXTURE0),ee.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,j.flipY),ee.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),ee.pixelStorei(U.UNPACK_ALIGNMENT,j.unpackAlignment);let Vn=ee.getParameter(U.UNPACK_ROW_LENGTH),Ft=ee.getParameter(U.UNPACK_IMAGE_HEIGHT),Xs=ee.getParameter(U.UNPACK_SKIP_PIXELS),On=ee.getParameter(U.UNPACK_SKIP_ROWS),za=ee.getParameter(U.UNPACK_SKIP_IMAGES);ee.pixelStorei(U.UNPACK_ROW_LENGTH,Ht.width),ee.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ht.height),ee.pixelStorei(U.UNPACK_SKIP_PIXELS,lt),ee.pixelStorei(U.UNPACK_SKIP_ROWS,pt),ee.pixelStorei(U.UNPACK_SKIP_IMAGES,Pt);let ys=T.isDataArrayTexture||T.isData3DTexture,Ys=j.isDataArrayTexture||j.isData3DTexture;if(T.isDepthTexture){let Dt=pe.get(T),En=pe.get(j),Mi=pe.get(Dt.__renderTarget),Yt=pe.get(En.__renderTarget);ee.bindFramebuffer(U.READ_FRAMEBUFFER,Mi.__webglFramebuffer),ee.bindFramebuffer(U.DRAW_FRAMEBUFFER,Yt.__webglFramebuffer);for(let gn=0;gn<Qe;gn++)ys&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,pe.get(T).__webglTexture,fe,Pt+gn),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,pe.get(j).__webglTexture,qe,sn+gn)),U.blitFramebuffer(lt,pt,lt+it,pt+Xe,rt,Rt,rt+it,Rt+Xe,U.DEPTH_BUFFER_BIT,U.NEAREST);ee.bindFramebuffer(U.READ_FRAMEBUFFER,null),ee.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(fe!==0||T.isRenderTargetTexture||pe.has(T)){let Dt=pe.get(T),En=pe.get(j);ee.bindFramebuffer(U.READ_FRAMEBUFFER,Z),ee.bindFramebuffer(U.DRAW_FRAMEBUFFER,ne);for(let Mi=0;Mi<Qe;Mi++)ys?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Dt.__webglTexture,fe,Pt+Mi):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Dt.__webglTexture,fe),Ys?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,En.__webglTexture,qe,sn+Mi):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,En.__webglTexture,qe),fe!==0?U.blitFramebuffer(lt,pt,lt+it,pt+Xe,rt,Rt,rt+it,Rt+Xe,U.COLOR_BUFFER_BIT,U.NEAREST):Ys?U.copyTexSubImage3D(st,qe,rt,Rt,sn+Mi,lt,pt,it,Xe):U.copyTexSubImage2D(st,qe,rt,Rt,lt,pt,it,Xe);ee.bindFramebuffer(U.READ_FRAMEBUFFER,null),ee.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Ys?T.isDataTexture||T.isData3DTexture?U.texSubImage3D(st,qe,rt,Rt,sn,it,Xe,Qe,Bt,Fn,Ht.data):j.isCompressedArrayTexture?U.compressedTexSubImage3D(st,qe,rt,Rt,sn,Ht.width,Ht.height,Qe,Bt,Ht.data):U.texSubImage3D(st,qe,rt,Rt,sn,it,Xe,Qe,Bt,Fn,Ht):T.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,qe,rt,Rt,it,Xe,Bt,Fn,Ht.data):T.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,qe,rt,Rt,Ht.width,Ht.height,Bt,Ht.data):U.texSubImage2D(U.TEXTURE_2D,qe,rt,Rt,it,Xe,Bt,Fn,Ht);ee.pixelStorei(U.UNPACK_ROW_LENGTH,Vn),ee.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ft),ee.pixelStorei(U.UNPACK_SKIP_PIXELS,Xs),ee.pixelStorei(U.UNPACK_SKIP_ROWS,On),ee.pixelStorei(U.UNPACK_SKIP_IMAGES,za),qe===0&&j.generateMipmaps===!0&&j.mipmapsAutoUpdate===!0&&U.generateMipmap(st),ee.unbindTexture()},this.initRenderTarget=function(T){pe.get(T).__webglFramebuffer===void 0&&ue.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?ue.setTextureCube(T,0):T.isData3DTexture?ue.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?ue.setTexture2DArray(T,0):ue.setTexture2D(T,0),ee.unbindTexture()},this.resetState=function(){te=0,Q=0,oe=null,ee.reset(),Ne.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Et._getDrawingBufferColorSpace(e),t.unpackColorSpace=Et._getUnpackColorSpace()}};var Pe=(i,e,t)=>i<e?e:i>t?t:i,ct=(i,e,t)=>i+(e-i)*t,Lt=(i,e,t)=>(t=Pe((t-i)/(e-i),0,1),t*t*(3-2*t)),_n=(i,e,t,n)=>ct(i,e,1-Math.exp(-t*n));function ri(i){let e=i>>>0;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var ef={lvl:1},Ge={uTime:{value:0},uNoise:{value:null},uSunDir:{value:new V(0,1,0)},uSunCol:{value:new He},uCloud:{value:new vt(1,0,0,0)},uCov:{value:new vt(0,0,.4,.6)},uFogCol:{value:new He},uFogSun:{value:new He},uFogP:{value:new vt(.001,.02,0,0)},uWet:{value:0},uNight:{value:0},uAmb:{value:new He},uRefl:{value:null},uRes:{value:new Me(1,1)},uReflOn:{value:0},uLamp:{value:new He},uRain:{value:0},uProbe:{value:null},uGlow:{value:new Me(0,0)},uFire:{value:new He(0,0,0)}},tf=`
float coverAt(vec2 p){ vec2 q=p+uCov.xy; float n=texture2D(uNoise,q/2600.).r*.60+texture2D(uNoise,q.yx/8300.+.31).r*.40; return smoothstep(uCov.z,uCov.w,n); }`,Yn=`
uniform vec4 uCov; uniform float uTime; uniform sampler2D uNoise; uniform vec3 uSunDir; uniform vec4 uCloud; uniform vec3 uFogCol; uniform vec3 uFogSun; uniform vec4 uFogP; uniform float uWet; uniform float uNight; uniform float uRain;
float h11(float p){p=fract(p*.1031);p*=p+33.33;p*=p+p;return fract(p);}
float h21(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
${tf}
float cloudShadow(vec3 wp){
  if(uCloud.x<=0.) return 1.;
  vec2 dir=normalize(uSunDir.xz+vec2(1e-4)); vec2 p=wp.xz-uSunDir.xz/max(uSunDir.y,.12)*wp.y;
  vec2 q=vec2(dot(p,dir)*.42,dot(p,vec2(-dir.y,dir.x)));
  float big=1.-smoothstep(.18,.95,coverAt(p+uSunDir.xz/max(uSunDir.y,.12)*900.)); float cl=big;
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
}`,Y_="vec3 wPos=cameraPosition+(-vViewPosition)*mat3(viewMatrix);",bm=yt.lights_fragment_begin.replace("getDirectionalLightInfo( directionalLight, directLight );","getDirectionalLightInfo( directionalLight, directLight ); directLight.color*=gCloud;"),Sm=yt.lights_fragment_maps.replace("getIBLRadiance( geometryViewDir, geometryNormal, material.roughness )","irradiance*RECIPROCAL_PI");Sm.includes("RECIPROCAL_PI")||console.error("three: zmienil sie chunk odbic");bm.includes("gCloud")||console.error("three: zmienil sie chunk swiatel");function Rn(i,e={}){let t=e.mask??1;i.userData.mask={value:t},i.onBeforeCompile=s=>{Object.assign(s.uniforms,Ge,e.u||{},{uMask:i.userData.mask}),s.vertexShader=(e.pv||"")+`
`+s.vertexShader,e.v0&&(s.vertexShader=s.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
`+e.v0)),e.v&&(s.vertexShader=s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+e.v)),e.vn&&(s.vertexShader=s.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
`+e.vn)),e.vc&&(s.vertexShader=s.vertexShader.replace("void main() {",Yn+`
varying float vCl;
void main() {`).replace("#include <project_vertex>",`#include <project_vertex>
{ vec4 wv=vec4(transformed,1.);
#ifdef USE_INSTANCING
wv=instanceMatrix*wv;
#endif
vCl=cloudShadow((modelMatrix*wv).xyz); }`));let r=s.fragmentShader;r=r.replace("void main() {",Yn+`
uniform float uMask;
`+(e.vc?`varying float vCl;
`:"")+(e.pf||"")+`
void main() {
`+Y_+(e.vc?`
float gCloud=vCl;`:`
float gCloud=cloudShadow(wPos);`)),r=r.replace("#include <lights_fragment_begin>",bm),e.probe&&(r=r.replace("#include <envmap_physical_pars_fragment>",`uniform samplerCube uProbe;
`+yt.envmap_physical_pars_fragment.replace("vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );","vec4 envMapColor = textureLod( uProbe, reflectVec, clamp(roughness*7.,0.,6.) );"))),e.dull&&(r=r.replace("#include <lights_fragment_maps>",Sm)),e.map&&(r=r.replace("#include <map_fragment>",(e.keepMap?`#include <map_fragment>
`:"")+e.map)),e.rough&&(r=r.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
`+e.rough)),e.nrm&&(r=r.replace("#include <normal_fragment_maps>",(e.keepNrm?`#include <normal_fragment_maps>
`:"")+e.nrm)),e.emi&&(r=r.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
`+e.emi)),e.lp&&(r=r.replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
`+e.lp)),e.ao&&(r=r.replace("#include <aomap_fragment>",e.ao)),r=r.replace("#include <opaque_fragment>",(e.end||"")+`
outgoingLight=applyFog(outgoingLight,wPos,cameraPosition);
#include <opaque_fragment>
`+(i.transparent?"":"gl_FragColor.a=uMask;")),s.fragmentShader=r,i.userData.shader=s};let n=JSON.stringify([e.pv,e.v0,e.v,e.vn,e.pf,e.map,e.rough,e.nrm,e.emi,e.ao,e.lp,e.end,e.vc,e.dull,e.probe,i.transparent,ef.lvl]);return i.customProgramCacheKey=()=>n,i.transparent&&(i.blending=pa,i.blendSrc=io,i.blendDst=so,i.blendSrcAlpha=ma,i.blendDstAlpha=no),i}function Mn(i,e=!1){return i.transparent=!0,i.blending=pa,i.blendSrc=io,i.blendDst=e?no:so,i.blendSrcAlpha=ma,i.blendDstAlpha=no,i}function wm(){let e=new Uint8Array(1048576),t=ri(7),n=h=>{let u=new Float32Array(h*h);for(let d=0;d<h*h;d++)u[d]=t();return u},s=(h,u,d,f)=>{let g=d*u,m=f*u,p=Math.floor(g),v=Math.floor(m),y=g-p,_=m-v;y=y*y*(3-2*y),_=_*_*(3-2*_);let S=(w,b)=>h[(v+b)%u*u+(p+w)%u];return ct(ct(S(0,0),S(1,0),y),ct(S(0,1),S(1,1),y),_)},r=(h,u)=>{let d=[];for(let p=0;p<u;p++)d.push([n(h<<p),h<<p]);let f=new Float32Array(512*512),g=9,m=-9;for(let p=0;p<512;p++)for(let v=0;v<512;v++){let y=0,_=1;for(let[S,w]of d)y+=_*s(S,w,v/512,p/512),_*=.5;f[p*512+v]=y,y<g&&(g=y),y>m&&(m=y)}for(let p=0;p<f.length;p++)f[p]=(f[p]-g)/(m-g);return f},o=r(4,6),a=r(8,5),l=r(32,4);for(let h=0;h<512*512;h++)e[h*4]=o[h]*255,e[h*4+1]=a[h]*255,e[h*4+2]=l[h]*255,e[h*4+3]=t()*255;let c=new Wi(e,512,512);return c.wrapS=c.wrapT=Tn,c.minFilter=ni,c.magFilter=bt,c.generateMipmaps=!0,c.needsUpdate=!0,c}var fo={cv:[],file:new Set},K_=new lr,Qu={};function Gn(i,e=!0,t=!0,n=8){let s=i+e;if(Qu[s])return Qu[s];let r=new Promise((o,a)=>K_.load("assets/"+i,l=>{e&&(l.colorSpace=rn),t&&(l.wrapS=l.wrapT=Tn),l.anisotropy=n,fo.file.add(l),o(l)},void 0,()=>a(new Error("Nie wczytano: "+i))));return Qu[s]=r,r}function fn(i,e,t,n={}){let s=document.createElement("canvas");s.width=i,s.height=e,t(s.getContext("2d"),i,e);let r=new or(s);return n.srgb!==!1&&(r.colorSpace=rn),r.anisotropy=n.aniso??8,n.rep&&(r.wrapS=r.wrapT=Tn),fo.cv.push(r),r}function Kn(i,e,t=!0){let n=i.length,s=i[0].length,r=new Float32Array((n+(t?1:0))*s*3),o=new Float32Array(r.length/3*2),a=[],l=n+(t?1:0);for(let h=0;h<l;h++)for(let u=0;u<s;u++){let d=i[h%n][u],f=h*s+u;r.set(d,f*3);let g=e(h,u);o[f*2]=g[0],o[f*2+1]=g[1]}for(let h=0;h<l-1;h++)for(let u=0;u<s-1;u++){let d=h*s+u,f=d+1,g=d+s,m=g+1;i[h%n].skip||a.push(d,g,f,f,g,m)}let c=new Mt;if(c.setAttribute("position",new ft(r,3)),c.setAttribute("uv",new ft(o,2)),c.setIndex(a),c.computeVertexNormals(),t){let h=c.attributes.normal;for(let u=0;u<s;u++){let d=u,f=(l-1)*s+u,g=h.getX(d)+h.getX(f),m=h.getY(d)+h.getY(f),p=h.getZ(d)+h.getZ(f),v=Math.hypot(g,m,p)||1;h.setXYZ(d,g/v,m/v,p/v),h.setXYZ(f,g/v,m/v,p/v)}}return c}var Fs=(i,e)=>{let t=i*Math.PI/180,n=e*Math.PI/180;return new V(Math.sin(t)*Math.cos(n),Math.sin(n),Math.cos(t)*Math.cos(n))},Os={zloto:{n:"Z\u0142ota godzina",vol:{d:.0045,h:.045,max:300,sun:.055},o:"Tor wy\u015Bcigowy, dramatyczne chmury",track:"tor",cl:{L:[900,2800,.04,.6],cov:[.24,.62],off:[300,0],wind:[13,7],sun:[13,7.6,3.6],top:[.17,.21,.3],bot:[.1,.08,.07],sky:[0,0,0],at:[1,1.6,.35,.6]},cab:[[.25,.32,.42],[.1,.095,.09]],sun:Fs(-38,6.7),light:Fs(-38,13),lightC:[1,.6,.3],lightI:8.5,envI:1.15,gain:1,disk:26,cloud:[.88,.8],wind:[.0011,6e-4],fogC:[.4,.35,.33],fogS:[1.25,.62,.24],fog:[62e-5,.012,0,.35],amb:[.46,.48,.55],wet:0,rain:0,night:0,lights:.25,beams:0,exp:1.24,bloom:.055,rays:.34,flare:1,sat:1.06,con:1.1,vig:.38,lift:[.006,.01,.022],gainC:[1.035,1,.955],ground:[.055,.05,.042],flood:[1.2,1.1,.9],floodG:.05,phys:{grip:19,aero:.45,acc:10.5,pow:560,top:80,brake:17},prof:[20.5,77,14.5]},deszcz:{n:"Ulewa",vol:{d:.0062,h:.05,max:160,sun:0,head:[1.5,1.4,1.25],lamp:[4.4,4.2,3.8]},o:"Mokry tor, mg\u0142a i reflektory",track:"tor",cl:{L:[520,2300,.01,.55],cov:[.08,.55],off:[0,0],wind:[24,9],sun:[1.1,1.25,1.45],top:[.22,.255,.31],bot:[.17,.195,.23],sky:[.2,.235,.28],at:[0,1,0,0]},cab:[[1.1,1.35,1.7],[.34,.36,.4]],sun:Fs(-40,32),light:Fs(-40,55),lightC:[.72,.82,1],lightI:.55,envI:1.25,gain:.74,disk:0,cloud:[0,0],wind:[.003,.001],fogC:[.105,.12,.14],fogS:[.125,.14,.155],fog:[.0031,.03,0,1],amb:[.26,.3,.36],wet:1,rain:1,night:0,lights:1.25,beams:.04,exp:1.42,bloom:.085,rays:0,flare:0,sat:.9,con:1.07,vig:.42,lift:[.004,.01,.02],gainC:[.97,1,1.03],ground:[.045,.05,.055],flood:[14,13,11],floodG:.55,spot:15,phys:{grip:14.5,aero:.35,acc:9,pow:520,top:74,brake:12.5},prof:[15,71,11]},noc:{n:"Noc w mie\u015Bcie",vol:{d:.0065,h:.09,max:140,sun:0,head:[2.4,2.25,2],lamp:[1.7,1.25,.85]},o:"Neony i mokre ulice",track:"miasto",cl:{L:[600,2300,.012,.58],cov:[.24,.72],off:[900,0],wind:[16,6],sun:[.1,.12,.2],top:[.018,.02,.04],bot:[.17,.105,.125],sky:[.01,.013,.03],at:[0,1,0,0]},cab:[[1.5,1.7,2.1],[.42,.36,.4]],sun:Fs(-40,32),light:Fs(20,70),lightC:[.55,.62,1],lightI:.22,envI:.95,gain:1,disk:0,cloud:[0,0],wind:[.002,.001],fogC:[.05,.036,.058],fogS:[.06,.04,.06],fog:[.0021,.02,0,.5],amb:[.085,.075,.115],wet:1,rain:.22,night:1,lights:1.35,beams:.028,exp:1.18,bloom:.1,rays:0,flare:0,sat:1.02,con:1.08,vig:.4,lift:[.006,.004,.018],gainC:[1,.99,1.02],ground:[.03,.022,.022],spot:10.5,trails:1,phys:{grip:17,aero:.35,acc:10,pow:540,top:78,brake:15},prof:[17.5,75,12.5]},zachod:{n:"Zach\xF3d w g\xF3rach",vol:{d:.0036,h:.04,max:340,sun:.05},o:"Kr\u0119ta asfaltowa trasa, d\u0142ugie cienie",track:"gory",noDust:1,cl:{L:[1100,2800,.035,.6],cov:[.28,.68],off:[2100,500],wind:[10,5],sun:[15,8.4,4],top:[.2,.23,.32],bot:[.17,.115,.095],sky:[.02,.03,.05],at:[1,1.25,.35,.55]},cab:[[.25,.32,.42],[.1,.095,.09]],sun:Fs(-30,7.2),light:Fs(-30,13),lightC:[1,.64,.36],lightI:8,envI:1.15,gain:.9,disk:18,cloud:[.5,.62],wind:[8e-4,5e-4],fogC:[.37,.33,.35],fogS:[1.1,.62,.32],fog:[55e-5,.012,0,.6],amb:[.4,.43,.53],wet:0,rain:0,night:0,lights:.55,beams:0,exp:.96,bloom:.045,rays:.1,flare:.75,sat:1.02,con:1.1,vig:.38,lift:[.004,.007,.018],gainC:[1.03,1,.965],ground:[.07,.066,.055],phys:{grip:18,aero:.4,acc:10.3,pow:550,top:79,brake:16},prof:[19.2,76,13.6]}},Gc=[{n:"Niska",lvl:0,scale:.62,maxPx:640*1138,msaa:0,shadow:1024,shR:34,mb:4,rays:0,refl:.22,aniso:2,terrain:90,trees:750,parts:220,rainN:1200,rocks:260,signs:24,hi:0,mir:3,rough:1},{n:"\u015Arednia",lvl:1,scale:.8,maxPx:900*1600,msaa:0,shadow:1536,shR:48,mb:5,rays:1,refl:.24,aniso:4,terrain:130,trees:1400,parts:420,rainN:2600,rocks:420,signs:36,hi:0,mir:2},{n:"Wysoka",lvl:2,scale:1,maxPx:1200*2133,msaa:2,shadow:2048,shR:62,mb:11,rays:1,refl:.5,aniso:8,dof:1,terrain:180,trees:2300,parts:700,rainN:4500,rocks:650,signs:48,hi:1,mir:1},{n:"Ultra",lvl:3,scale:1,dpr:2,maxPx:2160*3840,msaa:4,shadow:4096,shR:85,mb:17,rays:1,refl:.75,aniso:16,dof:1,terrain:230,trees:3600,parts:1100,rainN:7e3,rocks:900,signs:60,hi:1,mir:1}];var Z_={tor:{w:6.6,pts:[[0,-360,60],[0,330,75],[150,420,70],[285,330,60],[235,150,55],[360,40,60],[520,95,70],[640,-20,60],[600,-230,75],[430,-205,45],[330,-330,50],[395,-470,55],[200,-560,70],[20,-520,75]],hill:i=>3.2*Math.sin(i*6.283*2+.6)+2.6*Math.sin(i*6.283*3+2.1)},miasto:{w:6.6,pts:[[0,-300,34],[0,300,34],[170,300,40],[170,150,34],[330,150,36],[330,330,40],[500,330,38],[500,-20,36],[380,-20,34],[380,-190,34],[540,-190,40],[540,-380,40],[190,-380,38],[130,-300,60]],hill:()=>0},gory:{w:5.4,pts:[[0,-300,60],[0,200,50],[-90,290,40],[-40,400,45],[90,430,50],[180,330,45],[130,210,40],[230,120,45],[350,190,45],[450,110,50],[400,-30,45],[500,-130,50],[430,-280,60],[280,-240,40],[230,-350,45],[110,-430,55]],hill:i=>4.5*Math.sin(i*6.283*2+1)+3.2*Math.sin(i*6.283*5)+.35*Math.sin(i*6.283*11+2)}},Vc=class{constructor(e){let t=Z_[e];this.kind=e,this.W=t.w;let n=t.pts,s=n.length,r=[];for(let m=0;m<s;m++){let p=n[(m+s-1)%s],v=n[m],y=n[(m+1)%s],_=p[0]-v[0],S=p[1]-v[1],w=y[0]-v[0],b=y[1]-v[1],x=Math.hypot(_,S),M=Math.hypot(w,b);_/=x,S/=x,w/=M,b/=M;let P=Pe(_*w+S*b,-1,1),R=Math.acos(P)/2,B=v[2]/Math.tan(R);B=Math.min(B,x*.48,M*.48);let O=[v[0]+_*B,v[1]+S*B],k=[v[0]+w*B,v[1]+b*B],Z=B*Math.tan(R),ne=_+w,te=S+b,Q=Math.hypot(ne,te)||1,oe=Z/Math.sin(R),se=v[0]+ne/Q*oe,de=v[1]+te/Q*oe,Re=Math.atan2(O[1]-de,O[0]-se),De=Math.atan2(k[1]-de,k[0]-se),$e=De-Re;for(;$e>Math.PI;)$e-=2*Math.PI;for(;$e<-Math.PI;)$e+=2*Math.PI;let ce=Math.max(4,Math.ceil(Math.abs($e)*Z/2));for(let re=0;re<=ce;re++){let Ce=Re+$e*re/ce;r.push([se+Math.cos(Ce)*Z,de+Math.sin(Ce)*Z])}}let o=(m,p)=>{let v=[0];for(let b=0;b<m.length;b++){let x=m[b],M=m[(b+1)%m.length];v.push(v[b]+Math.hypot(M[0]-x[0],M[1]-x[1]))}let y=v[m.length],_=Math.round(y/p),S=[],w=0;for(let b=0;b<_;b++){let x=b*y/_;for(;v[w+1]<x;)w++;let M=m[w],P=m[(w+1)%m.length],R=(x-v[w])/(v[w+1]-v[w]||1);S.push([ct(M[0],P[0],R),ct(M[1],P[1],R)])}return[S,y]},[a]=o(r,3);for(let m=0;m<(e==="miasto"?14:26);m++)a=a.map((p,v)=>{let y=a[(v+a.length-1)%a.length],_=a[(v+1)%a.length];return[(y[0]+_[0]+2*p[0])/4,(y[1]+_[1]+2*p[1])/4]});let l;[a,l]=o(a,3);let c=0,h=1e9,u=0,d=e==="gory"?-60:60;a.forEach((m,p)=>{let v=Math.hypot(m[0]-u,m[1]-d);v<h&&(h=v,c=p)}),a=[...a.slice(c),...a.slice(0,c)];let f=a.length;this.N=f,this.L=l,this.ds=l/f,this.x=new Float32Array(f),this.z=new Float32Array(f),this.y=new Float32Array(f),this.tx=new Float32Array(f),this.tz=new Float32Array(f),this.k=new Float32Array(f),this.ty=new Float32Array(f);let g=t.hill(0);for(let m=0;m<f;m++){this.x[m]=a[m][0],this.z[m]=a[m][1];let p=m/f,v=Math.min(p,1-p)*l;this.y[m]=(t.hill(p)-g)*Lt(90,260,v)}for(let m=0;m<f;m++){let p=(m+f-1)%f,v=(m+1)%f,y=this.x[v]-this.x[p],_=this.z[v]-this.z[p],S=Math.hypot(y,_);this.tx[m]=y/S,this.tz[m]=_/S,this.ty[m]=(this.y[v]-this.y[p])/S}for(let m=0;m<f;m++){let p=(m+f-2)%f,v=(m+2)%f;this.k[m]=(this.tz[p]*this.tx[v]-this.tx[p]*this.tz[v])/(4*this.ds)}this.smK=this.blur(this.k,8),this.wide=this.blur(this.k,22),this.bl=new Float32Array(f),this.br=new Float32Array(f);for(let m=0;m<f;m++){let p=this.wide[m],v,y;e==="miasto"?v=y=1.5:e==="gory"?(v=y=3,v+=Pe(-p*150,0,2.5),y+=Pe(p*150,0,2.5)):(v=5.5+Pe(-p*900,0,9),y=5.5+Pe(p*900,0,9)),this.bl[m]=v,this.br[m]=y}this.bl=this.blur(this.bl,10),this.br=this.blur(this.br,10),this.cell=24,this.hash=new Map;for(let m=0;m<f;m++){let p=Math.floor(this.x[m]/24)+","+Math.floor(this.z[m]/24);(this.hash.get(p)||this.hash.set(p,[]).get(p)).push(m)}this.line=this.raceLine(),this.vmax=null}blur(e,t){let n=e.length,s=new Float32Array(n);for(let r=0;r<n;r++){let o=0,a=0;for(let l=-t;l<=t;l++){let c=1-Math.abs(l)/(t+1);o+=e[(r+l+n*2)%n]*c,a+=c}s[r]=o/a}return s}raceLine(){let e=this.N,t=new Float32Array(e),n=this.W-1.55,s=o=>this.x[o]+this.tz[o]*t[o],r=o=>this.z[o]-this.tx[o]*t[o];for(let o=0;o<500;o++){let a=o<250?6:2;for(let l=0;l<e;l++){let c=(l+e-a)%e,h=(l+a)%e,u=(s(c)+s(h))/2,d=(r(c)+r(h))/2,f=(u-this.x[l])*this.tz[l]-(d-this.z[l])*this.tx[l];t[l]=Pe(ct(t[l],f,.55),-n,n)}}return this.blur(t,3)}speedProfile(e,t,n){let s=this.N,r=new Float32Array(s),o=this.ds,a=c=>this.x[(c+s)%s]+this.tz[(c+s)%s]*this.line[(c+s)%s],l=c=>this.z[(c+s)%s]-this.tx[(c+s)%s]*this.line[(c+s)%s];for(let c=0;c<s;c++){let u=a(c)-a(c-4),d=l(c)-l(c-4),f=a(c+4)-a(c),g=l(c+4)-l(c),m=Math.hypot(u,d),p=Math.hypot(f,g),v=Math.abs(u*g-d*f)/(m*p)/((m+p)/2)+1e-5;r[c]=Math.min(t,Math.sqrt(e/v))}for(let c=0;c<2;c++)for(let h=s-1;h>=0;h--){let u=r[(h+1)%s];r[h]=Math.min(r[h],Math.sqrt(u*u+2*n*o))}return r}locate(e,t,n=-1){let s=-1,r=1e9,o=this.N,a=u=>{let d=(this.x[u]-e)**2+(this.z[u]-t)**2;d<r&&(r=d,s=u)};if(n>=0){for(let u=-14;u<=14;u++)a((n+u+o)%o);r>900&&(s=-1)}if(s<0){r=1e9;for(let u=1;u<4&&s<0;u+=2){let d=Math.floor(e/24),f=Math.floor(t/24);for(let g=-u;g<=u;g++)for(let m=-u;m<=u;m++){let p=this.hash.get(d+g+","+(f+m));p&&p.forEach(a)}}if(s<0)for(let u=0;u<o;u++)a(u)}let l=e-this.x[s],c=t-this.z[s],h=l*this.tx[s]+c*this.tz[s];return{i:s,s:s*this.ds+h,d:l*this.tz[s]-c*this.tx[s]}}at(e,t=0,n={}){let s=this.N,r=e/this.ds;r=(r%s+s)%s;let o=Math.floor(r),a=(o+1)%s,l=r-o,c=f=>f[o]+(f[a]-f[o])*l,h=c(this.tx),u=c(this.tz),d=Math.hypot(h,u);return h/=d,u/=d,n.i=o,n.tx=h,n.tz=u,n.x=c(this.x)+u*t,n.z=c(this.z)-h*t,n.y=c(this.y),n.ty=c(this.ty),n.k=c(this.smK),n.line=c(this.line),n.bl=c(this.bl),n.br=c(this.br),n}dist(e,t){let n=this.locate(e,t);return Math.hypot(e-this.x[n.i],t-this.z[n.i])}};var nf="varying vec2 vU; void main(){ vU=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }",Ca=64,$_=`uniform float uZ; varying vec2 vU;
vec3 h33(vec3 p,float n){ p=mod(p,n); p=fract(p*vec3(.1031,.1030,.0973)); p+=dot(p,p.yxz+33.33); return fract((p.xxy+p.yxx)*p.zyx); }
float worley(vec3 p,float n){ p*=n; vec3 i=floor(p),f=fract(p); float d=1.; for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++)for(int z=-1;z<=1;z++){ vec3 o=vec3(float(x),float(y),float(z)); vec3 r=o+h33(i+o,n)-f; d=min(d,dot(r,r)); } return 1.-sqrt(d); }
float perlin(vec3 p,float n){ p*=n; vec3 i=floor(p),f=fract(p),u=f*f*f*(f*(f*6.-15.)+10.); 
#define GR(o) dot(h33(i+o,n)*2.-1.,f-o)
 return mix(mix(mix(GR(vec3(0.,0.,0.)),GR(vec3(1.,0.,0.)),u.x),mix(GR(vec3(0.,1.,0.)),GR(vec3(1.,1.,0.)),u.x),u.y),mix(mix(GR(vec3(0.,0.,1.)),GR(vec3(1.,0.,1.)),u.x),mix(GR(vec3(0.,1.,1.)),GR(vec3(1.,1.,1.)),u.x),u.y),u.z); }
void main(){ vec3 p=vec3(vU,uZ); float pf=0.,a=.5; for(int i=0;i<4;i++){ float n=4.*exp2(float(i)); pf+=a*perlin(p+float(i)*.13,n); a*=.5; } pf=clamp(pf*1.25+.5,0.,1.);
 float w1=worley(p,4.),w2=worley(p,8.),w3=worley(p,14.),w4=worley(p,22.); float wf=w1*.625+w2*.25+w3*.125; float pw=clamp((pf-(wf-1.)*-1.*.55+.0)/(1.-.55*(1.-wf)),0.,1.); pw=mix(pf,wf,.5)*.35+pw*.65; gl_FragColor=vec4(pw,w2*.625+w3*.25+w4*.125,w3*.6+w4*.4,pf); }`,Em=`
vec3 drift(vec3 d,vec2 o){ float y=max(d.y,.03); vec2 h=d.xz*1500./y+o; return normalize(vec3(h.x,1500.*d.y/y,h.y)); }
vec2 panoUV(vec3 d){ float e=asin(clamp(d.y,0.,1.))/1.5707963; return vec2(fract(atan(d.z,d.x)/6.2831853),pow(e,.625)); }`,J_=`precision highp sampler3D; varying vec2 vU; uniform sampler3D t3; uniform sampler2D uNoise; uniform vec3 uSunDir; uniform vec4 uCov; uniform float uT;
uniform vec4 uL; /* podstawa, szczyt, gestosc, postrzepienie */ uniform vec3 uSC,uAT,uAB,uSkyK,uHz; uniform vec4 uAt; /* sila atmosfery, zamglenie, chmury pierzaste, przeswit przy sloncu */
${tf}
const float RP=6360e3; float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
float shell(float mu,float h){ float b=RP*mu; return -b+sqrt(b*b+h*(2.*RP+h)); }
// pojedyncze rozproszenie Rayleigha i Mie z ozonem
vec3 atmo(vec3 d){ if(uAt.x<=0.) return vec3(0.); const vec3 bR=vec3(5.8e-6,13.5e-6,33.1e-6),bO=vec3(.65e-6,1.88e-6,.085e-6); float bM=4.0e-6*uAt.y; float mu=max(d.y,.004); float L=min(shell(mu,60e3),420e3); float od=0.,om=0.,oo=0.; vec3 sR=vec3(0.),sM=vec3(0.); float x0=0.; vec3 S=normalize(vec3(uSunDir.x,max(uSunDir.y,.035),uSunDir.z));
 for(int i=0;i<18;i++){ float x1=pow(float(i+1)/18.,2.)*L; float x=(x0+x1)*.5,dx=x1-x0; x0=x1; vec3 p=vec3(0.,RP,0.)+d*x; float h=length(p)-RP; float r=exp(-h/8e3)*dx,m=exp(-h/1.2e3)*dx,o=max(0.,1.-abs(h-25e3)/15e3)*dx; od+=r; om+=m; oo+=o;
  vec3 n=p/length(p); float ms=dot(n,S); float lr=0.,lm=0.,lo=0.; float Ls=min(-length(p)*ms+sqrt(max(0.,length(p)*length(p)*(ms*ms-1.)+(RP+60e3)*(RP+60e3))),900e3); for(int j=0;j<6;j++){ float a=pow((float(j)+.5)/6.,2.); float dd=(pow(float(j+1)/6.,2.)-pow(float(j)/6.,2.))*Ls; float hh=max(length(p+S*a*Ls)-RP,0.); lr+=exp(-hh/8e3)*dd; lm+=exp(-hh/1.2e3)*dd; lo+=max(0.,1.-abs(hh-25e3)/15e3)*dd; }
  vec3 T=exp(-(bR*(od+lr)+bM*1.1*(om+lm)+bO*(oo+lo))); sR+=T*r; sM+=T*m; }
 float c=dot(d,uSunDir); float pr=.0597*(1.+c*c); float g=.78; float pm=.0796*(1.-g*g)/pow(1.+g*g-2.*g*c,1.5); vec3 warm=mix(vec3(1.10,.93,1.02),vec3(1.),smoothstep(.0,.35,d.y)); vec3 L1=warm*(sR*bR*(pr+.045)+sM*bM*(pm+.010))*22.; return L1*uAt.x; }
float dens(vec3 p,float h,float cov,float det){ // plaska podstawa, kopulaste szczyty: im wyzej, tym wiekszy prog szumu
 float top=.35+.65*cov; float g=smoothstep(0.,.07,h)*(1.-smoothstep(top*.55,top,h)); vec3 w=vec3(uT*.0005,0.,uT*.0002); vec3 pv=p*vec3(1.,1.7,1.); float b=texture(t3,pv/3900.+w).r*.74+texture(t3,pv.zxy/1300.+w).r*.26; float th=mix(.78,.22,cov); float base=clamp((b-th)/(.86-th)*1.25,0.,1.)*g; base=clamp(base,0.,1.); if(base<=.001) return 0.;
 if(det>.5){ vec4 e=texture(t3,p/830.+vec3(0.,-uT*.0016,uT*.0008)); float er=mix(e.g,1.-e.g,smoothstep(.0,.22,h)*.0+0.); float ew=1.-er; base=clamp((base-ew*uL.w)/(1.-ew*uL.w),0.,1.); if(base>0.){ vec4 e2=texture(t3,p/230.+vec3(uT*.002)); base=clamp((base-(1.-e2.b)*uL.w*.42*(1.-base))/(1.-uL.w*.30),0.,1.); } }
 return smoothstep(0.,.62,base)*uL.z*1.5*mix(.55,1.2,h); }
float HG(float c,float g){ return .0796*(1.-g*g)/pow(1.+g*g-2.*g*c,1.5); }
void main(){ float e=pow(vU.y,1.6)*1.5707963,a=vU.x*6.2831853; vec3 d=vec3(cos(a)*cos(e),sin(e),sin(a)*cos(e)); vec3 sky=atmo(d)+uSkyK*(.55+.45*d.y);
 float c=dot(d,uSunDir); // cirrusy wysoko: cienka warstwa
 if(uAt.z>0.){ float t=shell(max(d.y,.01),8e3); vec2 q=d.xz*t; vec2 w=q/38e3+uCov.xy/60e3; float n=texture2D(uNoise,w*vec2(1.,2.6)+texture2D(uNoise,w*1.7).rg*.10).r*.6+texture2D(uNoise,w*vec2(3.1,9.)).g*.4; float k=smoothstep(.45,.85,n)*uAt.z*exp(-t/1.1e5); sky+=(uSC*(.05+.35*HG(c,.6))+uAT*.35)*k; }
 vec3 L=vec3(0.); float T=1.; float t0=shell(d.y,uL.x),t1=shell(d.y,uL.y); float far=62e3; float wd=0.,wt=0.;
 if(t0<far&&d.y>.0){ t1=min(t1,t0+mix(9e3,uL.y-uL.x,smoothstep(.0,.5,d.y))); t1=min(t1,far); float hole=1.; if(uAt.w>0.){ float cn=c+(texture2D(uNoise,vec2(vU.x*9.,vU.y*2.)).g-.5)*.055; hole=1.-smoothstep(.9985-uAt.w*.10,.9995-uAt.w*.020,cn); } 
  float dl=(t1-t0)/float(NS)*1.7,ds0=clamp(dl*.28,18.,120.); float rj=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453); float dt=dl; float t=t0+dl*rj; int zero=0; bool in1=false; vec3 S=normalize(vec3(uSunDir.x,max(uSunDir.y,.20),uSunDir.z));
  float ph=mix(HG(c,.72),HG(c,-.12),.42)+.55*HG(c,.93)*smoothstep(.0,1.,1.); 
  for(int i=0;i<NS;i++){ if(T<.012) break; if(t>t1) break; vec3 p=d*t; float r=length(p+vec3(0.,RP,0.))-RP; float h=(r-uL.x)/(uL.y-uL.x)+.13*(texture2D(uNoise,(p.xz+uCov.xy)/1900.).g-.55); if(h>0.&&h<1.){ float cov=coverAt(p.xz)*hole; if(cov>.02){ p.y=r; float ds=dens(p,h,cov,in1?1.:0.); if(ds>1e-6&&!in1){ in1=true; zero=0; t=max(t0,t-dl*(.8+.2*rj)); dt=ds0; continue; } if(ds>1e-6){ zero=0; float od=0.; float st=(uL.y-uL.x)*.020; vec3 q=p; float lh=h; for(int j=0;j<NL;j++){ q+=S*st; lh=(q.y-uL.x)/(uL.y-uL.x); if(lh<1.) od+=dens(q,lh,coverAt(q.xz)*hole,j<3?1.:0.)*st; st*=2.05; }
     float pw=1.-exp(-ds*220.); float b=0.; float aa=1.,bb=1.,cc=1.; for(int k=0;k<3;k++){ b+=aa*exp(-od*bb)*mix(.0796,ph,cc); aa*=.55; bb*=.30; cc*=.45; } 
     float th=mix(.50,1.45,exp(-ds/uL.z*1.6)); vec3 S1=uSC*b*mix(1.,pw*1.35,.55*(1.-max(c,0.)))+uAT*th*(.20+.80*h)*(.35+.65*exp(-od*.25))+uAB*th*(1.-h)*.55; float tr=exp(-ds*dt); float ae=exp(-t/30e3); vec3 Sc=mix(sky+uHz,S1,ae); L+=T*(1.-tr)*Sc; T*=tr; } else if(in1&&++zero>5){ in1=false; dt=dl; } } else if(in1&&++zero>5){ in1=false; dt=dl; } } t+=dt; } }
 gl_FragColor=vec4(min(sky*T+L,vec3(40.)),T); }`,Wc=class{constructor(e,t,n){this.r=e;let s=n.cl;this.cam=new Pi(-1,1,1,-1,0,1);let r=new Mt;r.setAttribute("position",new ft(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),this.quad=new et(r),this.quad.frustumCulled=!1,this.sc=new Ai,this.sc.add(this.quad),this.n3=new Go(Ca,Ca,Ca,{depthBuffer:!1,minFilter:bt,magFilter:bt,wrapS:Tn,wrapT:Tn}),this.n3.texture.wrapR=Tn;let o=new Ct({vertexShader:nf,fragmentShader:$_,uniforms:{uZ:{value:0}},depthTest:!1,depthWrite:!1});for(let d=0;d<Ca;d++)o.uniforms.uZ.value=(d+.5)/Ca,this.draw(o,this.n3,d);o.dispose();let[a,l,c,h]=[[896,288,40,3],[1280,400,48,4],[2560,768,96,6],[4096,1152,140,6]][t.lvl];this.w=a,this.h=l,this.rt=[0,1,2].map(()=>new Zt(a,l,{type:Kt,depthBuffer:!1,minFilter:bt,magFilter:bt,wrapS:Tn}));let u=d=>({value:new V(...d)});this.mat=new Ct({vertexShader:nf,fragmentShader:J_,defines:{NS:c,NL:h},depthTest:!1,depthWrite:!1,uniforms:{t3:{value:this.n3.texture},uNoise:Ge.uNoise,uSunDir:Ge.uSunDir,uCov:{value:Ge.uCov.value.clone()},uT:{value:0},uL:{value:new vt(...s.L)},uSC:u(s.sun),uAT:u(s.top),uAB:u(s.bot),uSkyK:u(s.sky),uHz:u(s.hz||[0,0,0]),uAt:{value:new vt(...s.at)}}}),this.skip=t.lvl<2?12:0,this.fr=0,this.bud=[.2,.25,.9,1.6][t.lvl],this.nx=16,this.ny=8,this.i=0,this.off=[0,1,2].map(()=>new Me),this.u={uPA:{value:null},uPB:{value:null},uPK:{value:0},uDA:{value:new Me},uDB:{value:new Me}},this.set()}draw(e,t,n=0){let s=this.r,r=s.getRenderTarget();this.quad.material=e,s.setRenderTarget(t,n),s.render(this.sc,this.cam),s.setRenderTarget(r)}snap(){this.mat.uniforms.uCov.value.copy(Ge.uCov.value),this.mat.uniforms.uT.value=Ge.uTime.value}tile(e,t){let n=t%this.nx,s=Math.floor(t/this.nx),r=Math.round(n*e.width/this.nx),o=Math.round(s*e.height/this.ny);e.scissorTest=!0,e.scissor.set(r,o,Math.round((n+1)*e.width/this.nx)-r,Math.round((s+1)*e.height/this.ny)-o);let a=this.r.autoClear;this.r.autoClear=!1,this.draw(this.mat,e),this.r.autoClear=a}async full(e){this.snap();let t=new Zt(this.w>>1,this.h>>1,{type:Kt,depthBuffer:!1,minFilter:bt,magFilter:bt,wrapS:Tn}),n=this.nx*this.ny;this.tile(t,0),await this.idle();let s=performance.now();for(let a=0;a<n;a++)this.tile(t,a),a%4===3&&(await this.idle(),e&&await e(a/n));this.ms=(performance.now()-s)*4;let r=new Ct({vertexShader:nf,fragmentShader:"uniform sampler2D t; varying vec2 vU; void main(){ gl_FragColor=texture2D(t,vU); }",uniforms:{t:{value:t.texture}},depthTest:!1,depthWrite:!1});for(let a of this.rt)this.draw(r,a);r.dispose(),t.dispose();let o=Math.min(3e3,Math.max(96,this.ms/this.bud));this.ny=Math.max(6,Math.round(Math.sqrt(o*this.h/this.w*1.6))),this.nx=Math.ceil(o/this.ny);for(let a of this.off)a.set(this.mat.uniforms.uCov.value.x,this.mat.uniforms.uCov.value.y);this.set()}async idle(){let e=this.r.getContext(),t=e.fenceSync(e.SYNC_GPU_COMMANDS_COMPLETE,0);e.flush();for(let n=0;t&&n<400&&e.clientWaitSync(t,0,0)===e.TIMEOUT_EXPIRED;n++)await new Promise(s=>setTimeout(s,3));t&&e.deleteSync(t)}set(){this.u.uPA.value=this.rt[0].texture,this.u.uPB.value=this.rt[1].texture}step(){let e=this.nx*this.ny,t=Ge.uCov.value;this.skip&&this.fr++%this.skip||(this.i===0&&(this.snap(),this.off[2].set(t.x,t.y)),this.tile(this.rt[2],this.i),this.i++,this.i>=e&&(this.i=0,this.rt.push(this.rt.shift()),this.off.push(this.off.shift()),this.set()),this.u.uPK.value=this.i/e,this.u.uDA.value.set(t.x-this.off[0].x,t.y-this.off[0].y),this.u.uDB.value.set(t.x-this.off[1].x,t.y-this.off[1].y))}dispose(){for(let e of this.rt)e.dispose();this.n3.dispose(),this.mat.dispose(),this.quad.geometry.dispose()}};var j_=`
uniform sampler2D uPA,uPB; uniform float uPK,uGain; uniform vec2 uDA,uDB; varying vec3 vD; ${Yn} ${Em}
vec4 cub(sampler2D t,vec2 uv){ vec2 s=vec2(textureSize(t,0)); vec2 p=uv*s-.5,f=fract(p),i=floor(p); vec2 w0=f*(-.5+f*(1.-.5*f)),w1=1.+f*f*(-2.5+1.5*f),w2=f*(.5+f*(2.-1.5*f)),w3=f*f*(-.5+.5*f); vec2 w12=w1+w2; vec2 p0=(i-.5)/s,p12=(i+.5+w2/w12)/s,p3=(i+2.5)/s;
  vec4 c=textureLod(t,vec2(p12.x,p0.y),0.)*w12.x*w0.y+textureLod(t,vec2(p0.x,p12.y),0.)*w0.x*w12.y+textureLod(t,p12,0.)*w12.x*w12.y+textureLod(t,vec2(p3.x,p12.y),0.)*w3.x*w12.y+textureLod(t,vec2(p12.x,p3.y),0.)*w12.x*w3.y; float w=w12.x*w0.y+w0.x*w12.y+w12.x*w12.y+w3.x*w12.y+w12.x*w3.y; return max(c/w,vec4(0.)); }
#ifdef SUN
uniform float uSunDisk;
#endif
void main(){ vec3 d=normalize(vD); vec3 up=vec3(d.x,max(d.y,.0),d.z); vec3 ud=normalize(up+vec3(0.,.0001,0.)); vec2 uv=panoUV(drift(ud,uDA)),ub=panoUV(drift(ud,uDB));
  #ifdef CUBIC
  vec4 sk=mix(cub(uPA,uv),cub(uPB,ub),uPK);
  #else
  vec4 sk=mix(textureLod(uPA,uv,0.),textureLod(uPB,ub,0.),uPK);
  #endif
  vec3 c=sk.rgb*uGain;
  float s=max(dot(d,uSunDir),0.);
  if(uSunDisk>0.){ c+=pow(sk.a,1.5)*vec3(1.,.66,.32)*(smoothstep(.99975,.99995,s)*uSunDisk+pow(s,900.)*uSunDisk*.10+pow(s,120.)*uSunDisk*.012); }
  c=mix(c,uFogCol*1.02+(uFogSun-uFogCol)*pow(s,6.)*.85,(1.-smoothstep(-.02,.11,d.y))*uFogP.w);
  #ifdef ENV
  if(d.y<0.) c=mix(c*.35,uGround,smoothstep(0.,-.06,d.y)); c=min(c,vec3(14.));
  #endif
  gl_FragColor=vec4(c,1.); }`,qc=class{constructor(e,t,n){this.cl=new Wc(e,t,n),this.u={...this.cl.u,uGain:{value:1},uSunDisk:{value:0},uGround:{value:new He}};let s=o=>new Ct({uniforms:{...Ge,...this.u},defines:o,vertexShader:"varying vec3 vD; void main(){ vD=position; vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position*800.,1.); gl_Position=p.xyww; gl_Position.z*=.99999; }",fragmentShader:(o.ENV?`uniform vec3 uGround;
`:"")+`uniform float uSunDisk;
`+j_,side:Dn,depthWrite:!1,depthFunc:Es}),r=new Cs(1,48,32);this.mesh=new et(r,s(t.lvl>1?{CUBIC:1}:{})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=1e3,this.mesh.layers.enable(1),this.mesh.layers.enable(2),this.envMesh=new et(r,s({ENV:1})),this.envMesh.frustumCulled=!1,this.envScene=new Ai,this.envScene.add(this.envMesh)}env(e){let t=new co(e),n=t.fromScene(this.envScene,0,.1,2e3);return t.dispose(),this.rt&&this.rt.dispose(),this.rt=n,n.texture}};var sf=`
uniform sampler2D uRefl; uniform vec2 uRes; uniform float uReflOn;
vec3 wetReflect(vec3 n,float blur){ vec2 uv=gl_FragCoord.xy/uRes; uv.x=1.-uv.x; vec2 o=vec2(-n.x,n.z)*.55; 
  float j=h21(gl_FragCoord.xy+fract(uTime)*71.)-.5; vec3 c=vec3(0.); float w=0.;
  for(int i=0;i<5;i++){ float t=(float(i)-1.6+j)*.5; float k=exp(-t*t*.8); vec2 q=clamp(uv+o*(.6+.3*float(i))+vec2(0.,t*blur),.002,.998); c+=min(textureLod(uRefl,q,0.).rgb,vec3(9.))*k; w+=k; }
  return c/w; }`,Tm="vec3 nAt(vec3 t,float k){ return normalize(vec3((t.xy*2.-1.)*k,1.)); }";async function Am(i,e,t,n){let s=i.W,r=i.N,o=new Ot,a=e==="gory",l=e==="miasto",c=(O,k,Z=0)=>[i.x[O]+i.tz[O]*k,i.y[O]+Z,i.z[O]-i.tx[O]*k],[h,u,d,f,g]=await Promise.all([Gn("asphalt_d.webp",!0,!0,n.aniso),Gn("asphalt_n.webp",!1,!0,n.aniso),Gn(a?"dry_d.webp":"grass_d.webp",!0,!0,n.aniso),Gn("grass_n.webp",!1,!0,n.aniso),Gn(a?"grass_d.webp":"gravel_d.webp",!0,!0,n.aniso)]),m=[-1,-.75,-.5,-.25,0,.25,.5,.75,1],p=[];for(let O=0;O<r;O++)p.push(m.map(k=>c(O,k*s,.05*(1-k*k)-.05)));let v=Kn(p,(O,k)=>[m[k]*s,O*i.ds]),y=i.speedProfile(19,78,15),_=m.length,S=new Float32Array((r+1)*_*2);for(let O=0;O<=r;O++)for(let k=0;k<_;k++){let Z=O%r;S[(O*_+k)*2]=i.line[Z],S[(O*_+k)*2+1]=Pe((y[Z]-y[(Z+6)%r])*.55,0,1)+Math.min(1,Math.abs(i.smK[Z])*30)*.5}v.setAttribute("aRd",new ft(S,2));let w=i.L.toFixed(3),b=`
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
    float sm=mod(s+${(i.L/2).toFixed(3)},${w})-${(i.L/2).toFixed(3)}; 
    if(sm>-.1&&sm<1.3&&abs(q.x)<${(s-.3).toFixed(2)}){ float ck=mod(floor(q.x/.6)+floor(sm/.6),2.); wl=max(wl,ck*step(0.,sm)*step(sm,1.2)); }
    if(sm<-3.&&sm>-108.){ float k=floor((-sm-3.)/8.); float o=(-sm-3.)-k*8.; float cx=mod(k,2.)<.5?${(2.6*s/6.6).toFixed(3)}:${(-2.6*s/6.6).toFixed(3)}; if(k<12.){ float bx=abs(q.x-cx); float bar=step(o,.16)*step(bx,1.25); float sd=step(abs(bx-1.2),.06)*step(o,1.7); wl=max(wl,max(bar,sd)); } }
    wl*=.62+.38*smoothstep(.25,.6,n2+fine*2.); col=mix(col,vec3(.55,.54,.51),wl*.88);
    float dirt=smoothstep(${(s-1.6).toFixed(2)},${s.toFixed(2)},abs(q.x)); col=mix(col,vec3(.16,.135,.10)*(.6+w0*.5),dirt*.45*n1);
    float puddle=smoothstep(.46,.66,n1*.75+n2*.32+.16*smoothstep(3.,6.5,abs(q.x)))*uWet; float wetA=uWet*(.75+.25*n2);
    col*=mix(1.,.42,wetA); diffuseColor.rgb=col; vec3 nT=nAt(texture2D(normalMap,q/2.7).rgb,mix(1.15,.35,wetA)*(1.-puddle)); 
    if(uWet>.5&&uRain>0.){ vec2 rp=q*2.2; vec2 ic=floor(rp); float h=h21(ic); vec2 fc=fract(rp)-.5-(vec2(h,fract(h*17.))-.5)*.5; float tt=fract(uTime*(1.1+h*.5)+h*9.); float rr=length(fc); float ring=sin((rr-tt*.45)*46.)*exp(-abs(rr-tt*.45)*22.)*(1.-tt); float fd=exp(-length(vViewPosition)*.045); nT.xy+=normalize(fc+1e-4)*ring*.45*uRain*fd; nT=normalize(nT);} 
    float rgh=mix(mix(.80,.52,ln*str*.8),mix(.30,.05,puddle),wetA); rgh=mix(rgh,.45,wl*.4*(1.-wetA)); float lineW=wl;`,x={uRain:Ge.uRain??={value:0}},M=Rn(new Wt({map:h,normalMap:u,roughness:1,metalness:0,envMapIntensity:.9}),{u:x,pv:"attribute vec2 aRd; varying vec2 vRd; varying vec2 vEx; varying vec3 vT;",v0:"vRd=uv; vEx=aRd;",pf:"varying vec2 vRd; varying vec2 vEx; "+Tm+sf,map:b,rough:"roughnessFactor=rgh;",nrm:"{ vec3 dp1=dFdx(wPos),dp2=dFdy(wPos); vec2 d1=dFdx(vRd),d2=dFdy(vRd); vec3 T=normalize(dp1*d2.y-dp2*d1.y),Bt=normalize(dp2*d1.x-dp1*d2.x); if(d1.x*d2.y-d2.x*d1.y<0.){T=-T;Bt=-Bt;} vec3 up=vec3(0.,1.,0.); vec3 wn=normalize(T*nT.x+Bt*nT.y+up*nT.z); normal=normalize((viewMatrix*vec4(wn,0.)).xyz); }",end:`
    if(uNight>.5){ // sodowe i neonowe swiatlo latarni liczone analitycznie
      float P=36.; float ds=mod(vRd.y+P*.5,P)-P*.5; float sd=mod(floor((vRd.y+P*.5)/P),2.)<.5?1.:-1.; float dx=vRd.x-sd*${(s-1.6).toFixed(2)}; float r2=ds*ds+dx*dx; float pool=1./(1.+r2*.030); pool*=pool; outgoingLight+=diffuseColor.rgb*vec3(1.0,.74,.46)*pool*3.8;
      float P2=54.; float k2=floor(vRd.y/P2); float d2=mod(vRd.y,P2)-P2*.5; float h=h11(k2+3.); vec3 nc=.55+.45*cos(6.283*(h+vec3(0.,.33,.67))); nc=mix(nc,vec3(1.,.12,.45),step(.6,h)); float sd2=h11(k2*1.7)<.5?1.:-1.; float ed=(${s.toFixed(1)}+2.5-vRd.x*sd2); outgoingLight+=diffuseColor.rgb*nc*7./(1.+ed*ed*.12+d2*d2*.02);
    }
    if(uReflOn>.5&&uWet>.05){ vec3 wn=normalize((vec4(normal,0.)*viewMatrix).xyz); vec3 V=normalize(cameraPosition-wPos); float ndv=max(V.y,.0); float F=.025+.975*pow(1.-ndv,5.); F=mix(F*.72,min(F*1.9+.05,1.),puddle)*(1.-lineW*.25); vec3 rc=wetReflect(vec3(wn.x*viewMatrix[0][0]+wn.z*viewMatrix[2][0],0.,wn.x*viewMatrix[0][2]+wn.z*viewMatrix[2][2]),mix(.11,.022,puddle)); vec3 spec=reflectedLight.indirectSpecular; outgoingLight=outgoingLight-spec*uWet+rc*F*uWet*mix(1.,.50,smoothstep(25.,130.,length(vViewPosition))); }`}),P=new et(v,M);P.receiveShadow=!0,P.layers.enable(2),P.frustumCulled=!1,P.renderOrder=1,o.add(P);let R=O=>{let k=[],Z=[],ne=[0,.12,.3,.55,.8,1,1.35];for(let oe=0;oe<r;oe++){let se=(O>0?i.bl:i.br)[oe],de=ne.map((Re,De)=>{let $e=s+Re*se+(De===6?6:0),ce=-.012-(De===0?0:.03);return l||(ce+=De===6?a?-.1:-.6:0),c(oe,O*$e,ce)});O<0&&de.reverse(),k.push(de)}let te=Kn(k,(oe,se)=>{let de=O<0?6-se:se,Re=(O>0?i.bl:i.br)[oe%r];return[O*(s+ne[de]*Re),oe*i.ds]}),Q=new Float32Array((r+1)*7*2);for(let oe=0;oe<=r;oe++)for(let se=0;se<7;se++){let de=O<0?6-se:se,Re=(oe*7+se)*2;Q[Re]=ne[de];let De=(O>0?i.bl:i.br)[oe%r];Q[Re+1]=Pe((De-6.5)/5,0,1)}return te.setAttribute("aRd",new ft(Q,2)),te},B=Rn(new Wt({map:d,normalMap:f,roughness:1}),{dull:!l,u:{tGr:{value:g},tAs:{value:h}},pv:"attribute vec2 aRd; varying vec2 vRd; varying vec2 vEx;",v0:"vRd=uv; vEx=aRd;",pf:"varying vec2 vRd; varying vec2 vEx; uniform sampler2D tGr; uniform sampler2D tAs;"+Tm+sf,map:`vec2 q=vRd; float n1=texture2D(uNoise,q/47.).r,n2=texture2D(uNoise,q/9.).g; float e=abs(q.x)-${s.toFixed(2)};
      ${l?"vec3 col=vec3(.10,.10,.105)*(.6+texture2D(tAs,q/1.8).g*5.)*(.7+.5*n1); float sl=step(fract(q.y/1.5),.02)+step(fract(q.x/1.5),.02); col*=1.-.35*min(sl,1.); col*=mix(1.,.5,uWet); float gr=0.; float puddle=smoothstep(.5,.7,n1)*uWet;":a?"vec3 a=texture2D(map,q/3.1).rgb,b=texture2D(tGr,q/2.6).rgb; vec3 col=mix(b*vec3(.70,.84,.44),a*vec3(.80,.76,.56),smoothstep(.30,.62,n1+n2*.4-.18))*(.50+.35*n1); float ap=1.-smoothstep(.55,.95,e+(n2-.5)*.6); vec3 as=vec3(.070,.070,.073)*(.5+texture2D(tAs,q/2.7).g*4.); col=mix(col,as,ap*.94); float gr=1.-ap; float puddle=0.;":`vec3 g1=texture2D(map,q/2.3).rgb,g2=texture2D(map,q.yx/8.7).rgb; vec3 col=mix(g1,g2,.45)*vec3(.66,.86,.40)*(.42+.62*n1); col=mix(col,col*vec3(1.55,1.2,.75),smoothstep(.5,.75,n2)*.55);
        float gr=1.; vec3 gv=texture2D(tGr,q/2.1).rgb*vec3(1.0,.98,.95)*.62; float gz=vEx.y*smoothstep(1.6,2.2,e+n2*.6)*(1.-smoothstep(.93,1.,vEx.x)); col=mix(col,gv,gz); 
        float ap=1.-smoothstep(1.25,1.6,e+(n2-.5)*.5); vec3 as=vec3(.075,.074,.075)*(.5+texture2D(tAs,q/2.7).g*4.); as=mix(as,vec3(.15,.12,.08),n2*.5); col=mix(col,as,ap*.92); gr=1.-ap;
        float mow=step(.5,fract(q.y/13.)); col*=1.-.07*mow*gr*(1.-gz); float puddle=0.; col*=mix(1.,.55,uWet);`} 
      diffuseColor.rgb=col;`,rough:`roughnessFactor=mix(.95,${l?".12":".55"},uWet);`,nrm:`{vec3 nT=nAt(texture2D(normalMap,q/2.3).rgb,${l?".0":"1.6*gr"}); vec3 wn=normalize((vec4(normal,0.)*viewMatrix).xyz); wn=normalize(wn+vec3(nT.x,0.,nT.y)*.8); normal=normalize((viewMatrix*vec4(wn,0.)).xyz);}`,end:l?"{ float P=36.; float ds=mod(vRd.y+P*.5,P)-P*.5; float r2=ds*ds+e*e; float pool=1./(1.+r2*.04); outgoingLight+=diffuseColor.rgb*vec3(1.,.74,.46)*pool*pool*4.; if(uReflOn>.5){ vec3 V=normalize(cameraPosition-wPos); float F=.03+.97*pow(1.-max(V.y,0.),5.); outgoingLight+=wetReflect(vec3(0.),.12)*F*.8*uWet; } }":""});for(let O of[1,-1]){let k=new et(R(O),B);k.receiveShadow=!0,k.layers.enable(2),k.frustumCulled=!1,k.renderOrder=3,o.add(k)}{let O=Rn(new Wt({roughness:.6}),{pv:"varying vec2 vRd;",v0:"vRd=uv;",pf:"varying vec2 vRd;"+sf,map:`vec2 q=vRd; float py=fwidth(q.y)+1e-4; float ph=fract(q.y/${l?"2.":"3.2"}); float w=py/3.2; float c=smoothstep(.5-w,.5+w,ph)-smoothstep(1.-w,1.,ph); c=mix(c,.5,clamp(w*1.4,0.,1.));
      float n=texture2D(uNoise,q/vec2(1.3,7.)).b,n2=texture2D(uNoise,q/vec2(3.,31.)).g; vec3 col=mix(vec3(.50,.035,.028),vec3(.62,.60,.56),c); col*=.55+.6*n; col=mix(col,vec3(.045),smoothstep(.45,.75,n2)*.62); 
      ${l||a?"":"float gb=smoothstep(1.02,1.06,q.x); col=mix(col,vec3(.05,.20,.09)*(.6+.6*n),gb);"} col*=mix(1.,.62,uWet); diffuseColor.rgb=col;`,rough:"roughnessFactor=mix(.72,.16,uWet);",end:"if(uReflOn>.5&&uWet>.05){ vec3 V=normalize(cameraPosition-wPos); float F=.03+.97*pow(1.-max(V.y,0.),5.); outgoingLight+=wetReflect(vec3(0.),.08)*F*.6*uWet; }"});for(let k of[1,-1]){let Z=[],ne=!1;for(let oe=0;oe<r;oe++){let se=i.wide[oe]*k,de=l?Math.abs(i.wide[oe])>.006:se>.0035||se<-.0042||i.wide[(oe+r-26)%r]*k<-.006,De=(l?[[-.02,0],[.25,.05],[.55,.055],[.6,-.02]]:a?[[-.02,-.004],[.25,.03],[.85,.07],[.95,-.05]]:[[-.02,-.004],[.25,.03],[.95,.075],[1.02,.03],[1.9,.02],[1.92,-.05]]).map($e=>c(oe,k*(s+$e[0]),$e[1]));k<0&&De.reverse(),De.skip=!de,ne||=de,Z.push(De)}let te=Z[0].length,Q=l?[0,.25,.55,.6]:a?[0,.25,.85,.95]:[0,.25,.95,1.02,1.9,1.92];if(ne){let oe=new et(Kn(Z,(se,de)=>[Q[k<0?te-1-de:de],se*i.ds]),O);oe.receiveShadow=!0,oe.layers.enable(2),oe.frustumCulled=!1,o.add(oe)}}}return t.add(o),{grp:o,road:P,mat:M}}var Rm="uniform sampler2D uSM; uniform mat4 uSMm; uniform float uSMon; float shd(vec3 w){ if(uSMon<.5)return 1.; vec4 s=uSMm*vec4(w,1.); vec3 u=s.xyz/s.w; if(any(lessThan(u,vec3(.01)))||any(greaterThan(u,vec3(.99))))return 1.; return step(u.z-.0012,textureLod(uSM,u.xy,0.).r); }",mr={uSM:{value:null},uSMm:{value:new Ye},uSMon:{value:0}};function Cm(i,e,t){let n=i.N,s=t==="gory",r=new Float32Array(n*8);for(let p=0;p<n;p++)r.set([i.x[p],i.y[p],i.z[p],i.bl[p]],p*4),r.set([i.tx[p],i.tz[p],i.br[p],0],(n+p)*4);let o=new Wi(r,n,2,si,An);o.needsUpdate=!0;let a=[0,0,3e4,85e3][e.lvl],l=[0,0,62,100][e.lvl],c=ri(77),h=new ti,u=[];for(let p=0;p<4;p++)u.push(p,-1,0,p,1,0,p,0,1);h.setAttribute("position",new ft(new Float32Array(u),3));let d=new Float32Array(a*4);for(let p=0;p<a*4;p++)d[p]=c();h.setAttribute("aR",new It(d,4)),h.instanceCount=a;let f={...Ge,...mr,uTr:{value:o},uCS:{value:0},uL:{value:i.L}},g=new Ct({uniforms:f,side:2,vertexShader:`attribute vec4 aR; uniform sampler2D uTr; uniform float uCS,uL; varying vec3 vC; varying vec3 vW; ${Yn} ${Rm}
    uniform vec3 uSunCol,uAmb;
    void main(){ const float LEN=${l.toFixed(1)}; float s=mod(aR.x*LEN-uCS,LEN)-7.+uCS; float ce=floor((uCS-7.+mod(aR.x*LEN-uCS,LEN))/LEN); float S=mod(s,uL)/uL*${n.toFixed(1)}; int i=int(S),j=(i+1)%${n}; i=i%${n}; float f=fract(S);
      vec4 a=mix(texelFetch(uTr,ivec2(i,0),0),texelFetch(uTr,ivec2(j,0),0),f),c=mix(texelFetch(uTr,ivec2(i,1),0),texelFetch(uTr,ivec2(j,1),0),f); float sd=aR.y<.5?-1.:1.; float r2=fract(aR.y*2.); float b=sd>0.?a.w:c.z; r2=fract(r2+ce*.618);
      float e=mix(${s?".75":"1.55"},b+${s?"3.2":"2.4"},r2); float d=sd*(${i.W.toFixed(2)}+e); vec3 w=vec3(a.x+c.y*d,a.y-.045,a.z-c.x*d); ${s?"w.y-=smoothstep(b,b+4.,e)*.3;":"w.y-=max(0.,e-b)*.1;"}
      float n1=texture2D(uNoise,w.xz/47.).r,n2=texture2D(uNoise,w.zx/9.).g; float k=${s?"smoothstep(.25,.6,n1+n2*.3)":"1.-step(.02,clamp((b-6.5)/5.,0.,1.)*smoothstep(1.3,1.9,e)*(1.-step(.95,e/b)))"}; k*=smoothstep(.0,.35,n2+.12); float edge=smoothstep(b-.9,b+.2,e); 
      float dist=length(w-cameraPosition); k*=smoothstep(LEN-6.,LEN*.55,dist); float H=(.055+.075*aR.z+edge*(.10+.20*aR.w))*k*${s?"1.35":"1."}; float bl=position.x; float an=aR.w*6.28+bl*1.9; vec2 o=vec2(cos(an),sin(an)); vec3 q=w; q.xz+=o*.05*(.4+aR.z)*k;
      vec3 vd=cameraPosition-w; vec2 sdv=normalize(vec2(vd.z,-vd.x)+1e-4); float wd=(.0045+dist*.00055)*position.y*k; q.xz+=sdv*wd; float wi=sin(uTime*2.1+w.x*.35+w.z*.27)*.18+sin(uTime*5.3+aR.w*30.)*.06; q.y+=H*position.z; q.xz+=(o*(.45+.5*aR.z)+vec2(wi))*H*position.z;
      vW=q; float sh=cloudShadow(q)*shd(w+vec3(0.,.08,0.)); vec3 v=normalize(-vd); float back=pow(max(dot(v,uSunDir),0.),3.); vec3 alb=${s?"mix(vec3(.20,.17,.085),vec3(.085,.115,.035),n1)":"mix(vec3(.050,.082,.018),vec3(.105,.120,.036),clamp(n2*.8+aR.z*.4,0.,1.))"}*(.62+.6*aR.w); alb*=mix(1.,.6,uWet);
      vC=alb*(uSunCol*sh*(.34+.9*back*vec3(1.1,1.,.4))+uAmb*.95)*mix(.30,1.15,position.z); gl_Position=k<.02?vec4(2.,2.,2.,1.):projectionMatrix*viewMatrix*vec4(q,1.); }`,fragmentShader:`varying vec3 vC,vW; ${Yn} void main(){ gl_FragColor=vec4(applyFog(vC,vW,cameraPosition),1.); }`}),m=new et(h,g);return m.frustumCulled=!1,m.renderOrder=3,m.step=(p,v)=>{f.uCS.value=(v?p:p-l+14)+i.L},m}function Q_(i){return fn(1024,512,e=>{let t=ri(9);e.clearRect(0,0,1024,512);let n=i.width/1024;e.save(),e.drawImage(i,140*n,384*n,110*n,92*n,0,4,508,248),e.translate(508,0),e.scale(-1,1),e.drawImage(i,4*n,394*n,127*n,84*n,0,260,508,248),e.restore();let s=document.createElement("canvas");s.width=s.height=512;let r=s.getContext("2d");r.beginPath();for(let a=0;a<150;a++){let l=t()*6.28,c=Math.pow(t(),.6)*225,h=256+Math.cos(l)*c,u=256+Math.sin(l)*c,d=13+t()*13,f=t()*3.14;r.moveTo(h+Math.cos(f)*d,u+Math.sin(f)*d),r.ellipse(h,u,d,d*.52,f,0,6.29)}r.fillStyle="#fff",r.fill(),r.globalCompositeOperation="source-in";let o=i.width/1024;r.drawImage(i,88*o,800*o,120*o,120*o,0,0,512,512),e.drawImage(s,512,0)},{srgb:!0})}function e2(i,e){let t=ri(e),n=[],s=[],r=[],o=[],a=[],l=(u,d,f,g,m,p,v,y)=>(n.push(u,d,f),s.push(g,m),r.push(p[0],p[1],p[2]),o.push(v,y),n.length/3-1),c=(u,d,f,g,m,p,v,y)=>{let S=n.length/3;for(let w=0;w<2;w++)for(let b=0;b<=7;b++){let x=b/7*6.2832,M=w?y:v,P=Math.cos(x),R=Math.sin(x);l((w?g:u)+P*M,w?m:d,(w?p:f)+R*M,b/7,w*3,[P,0,R],.8,1)}for(let w=0;w<7;w++)a.push(S+w,S+w+7+1,S+w+1,S+w+1,S+w+7+1,S+w+7+2)};if(i==="con"){c(0,0,0,0,1,0,.013,.002);let u=34;for(let d=0;d<u;d++){let f=.13+.85*Math.pow(d/(u-1),.92),g=.235*Math.pow(1-(f-.1)/.93,.8)*(.82+.36*t())+.012,m=f>.9?5:8,p=t()*6.28;for(let v=0;v<m;v++){if(t()<.07)continue;let y=p+v/m*6.283+(t()-.5)*.5,_=g*(.72+.5*t()),S=-.16-.24*(1-f)+(f>.8?.45:0)+t()*.14,w=Math.cos(y),b=Math.sin(y),x=_*.4,M=t()<.5?0:.5,P=(t()-.5)*.8;for(let R of[P,P+1.25]){let B=-b*Math.cos(R)*x,O=Math.sin(R)*x,k=w*Math.cos(R)*x,Z=w*_,ne=S*_,te=b*_,Q=(se,de,Re)=>{let De=[se*2.4,.55+(de-f),Re*2.4],$e=Math.hypot(...De)||1;return De.map(ce=>ce/$e)},oe=l(-B,f-O,-k,0,M+.5,Q(w*.05,f,b*.05),.3,0);l(B,f+O,k,0,M,Q(w*.05,f,b*.05),.3,0),l(Z-B,f+ne-O,te-k,.5,M+.5,Q(Z,f,te),1,0),l(Z+B,f+ne+O,te+k,.5,M,Q(Z,f,te),1,0),a.push(oe,oe+2,oe+1,oe+1,oe+2,oe+3)}}}}else{c(0,0,0,.015,.3,0,.028,.019);let d=[];for(let f=0;f<9;f++){let g=f*2.4+t(),m=f<2?.05:.13+.1*t(),p=.5+.36*t()*(f<2?1.2:1);d.push([Math.cos(g)*m,Math.min(.86,p),Math.sin(g)*m,.115+.055*t()]),c(.015,.3-.02,0,d[f][0]*.8,d[f][1]-.03,d[f][2]*.8,.012,.004)}for(let f of d)for(let g=0;g<30;g++){let m=t()*6.283,p=t()*2-1,v=Math.sqrt(1-p*p),y=f[3]*(.55+.5*t()),_=[Math.cos(m)*v,p*.8,Math.sin(m)*v],S=f[0]+_[0]*y,w=f[1]+_[1]*y,b=f[2]+_[2]*y,x=.045+.028*t(),M=[S*1.6+_[0]*.5,(w-.52)*1.6+_[1]*.4+.12,b*1.6+_[2]*.5],P=Math.hypot(...M)||1,R=M.map(de=>de/P),B=Math.max(.3,Math.min(1,.32+Math.hypot(S*2.6,(w-.55)*2.2,b*2.6)*.95)),O=[t()-.5,t()-.5,t()-.5],k=Math.hypot(...O),Z=O.map(de=>de/k),ne=[_[1]*Z[2]-_[2]*Z[1],_[2]*Z[0]-_[0]*Z[2],_[0]*Z[1]-_[1]*Z[0]],te=Math.hypot(...ne)||1,Q=ne.map(de=>de/te),oe=[Q[1]*_[2]-Q[2]*_[1],Q[2]*_[0]-Q[0]*_[2],Q[0]*_[1]-Q[1]*_[0]],se=n.length/3;for(let[de,Re,De,$e]of[[-1,-1,.5,0],[1,-1,1,0],[-1,1,.5,1],[1,1,1,1]])l(S+(Q[0]*de+oe[0]*Re)*x,w+(Q[1]*de+oe[1]*Re)*x,b+(Q[2]*de+oe[2]*Re)*x,De,$e,R,B,0);a.push(se,se+1,se+2,se+2,se+1,se+3)}}let h=new ti;for(let[u,d,f]of[["position",n,3],["uv",s,2],["normal",r,3],["aA",o,2]])h.setAttribute(u,new ft(new Float32Array(d),f));return h.setIndex(a),h}var Xc=class{constructor(e,t,n,s,r){this.A=e,this.B=t,this.R=[0,0,75,130][n.lvl];let o=Q_(s);o.anisotropy=n.lvl>2?8:4,this.max=[0,0,70,170][n.lvl],this.k=[];let a=new Ct({uniforms:{...Ge,...mr,t:{value:o},uR:{value:this.R}},side:2,vertexShader:`attribute vec4 aP; attribute vec3 aQ; attribute vec2 aA; varying vec2 vU; varying vec3 vW,vN; varying vec4 vA; uniform float uTime,uR;
      void main(){ float c=cos(aQ.x),s=sin(aQ.x); vec3 p=position; p.xz*=aQ.y; p.xz=mat2(c,s,-s,c)*p.xz; vec3 n=normal; n.xz=mat2(c,s,-s,c)*n.xz; vN=n; vec3 w=aP.xyz+p*aP.w; float sw=(.012+.02*length(p.xz))*p.y*aP.w; w.x+=sin(uTime*1.3+aP.x*.3+p.y*4.)*sw*.5; w.z+=sin(uTime*1.7+aP.z*.3+p.x*9.)*sw*.4; vW=w; vU=uv; vA=vec4(aA,aQ.z,distance(aP.xz,cameraPosition.xz)/uR); gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }`,fragmentShader:`uniform sampler2D t; uniform vec3 uSunCol,uAmb; varying vec2 vU; varying vec3 vW,vN; varying vec4 vA; ${Yn} ${Rm}
      void main(){ float dz=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))); if(vA.w>.84+.16*dz)discard; vec3 alb; float leaf=1.-vA.y; if(vA.y>.5){ float n=texture2D(uNoise,vU*vec2(.5,.9)).g; alb=vec3(.115,.085,.062)*(.35+1.1*n); } else { vec4 s=texture2D(t,vU); vec2 dd=fwidth(vU)*1024.; float lod=max(0.,log2(max(dd.x,dd.y))); if(s.a*(1.+lod*.16)<.46)discard; alb=s.rgb*1.45*mix(vec3(1.),vec3(1.25,1.02,.70),vA.z*.7); }
        vec3 n=normalize(vN),vd=normalize(cameraPosition-vW); float cs=cloudShadow(vW); float ndl=dot(n,uSunDir); float w=max(0.,(ndl+.35*leaf)/(1.+.35*leaf)); float back=pow(max(dot(-vd,uSunDir),0.),4.)*leaf*vA.x; vec3 c=alb*(uSunCol*cs*(w*.36*mix(.4,1.,vA.x)+back*.55*vec3(1.2,1.,.35))+uAmb*(.55+.45*n.y)*vA.x*1.05); c*=mix(1.,.6,uWet); gl_FragColor=vec4(applyFog(c,vW,cameraPosition),1.); }`});for(let[l,c]of[["con",3],["con",14],["lis",5],["lis",21]]){let h=e2(l,c),u=new It(new Float32Array(this.max*4),4),d=new It(new Float32Array(this.max*3),3);u.setUsage(un),d.setUsage(un),h.setAttribute("aP",u),h.setAttribute("aQ",d),h.instanceCount=0;let f=new et(h,a);f.frustumCulled=!1,f.renderOrder=2,f.layers.enable(1),n.lvl>2&&f.layers.enable(2),r.add(f),this.k.push({g:h,a:u,b:d,n:0})}this.lx=1e9,this.lz=1e9}step(e){if(Math.hypot(e.x-this.lx,e.z-this.lz)<3)return;this.lx=e.x,this.lz=e.z;let{A:t,B:n,k:s,max:r}=this,o=(this.R+4)**2;for(let a of s)a.n=0;for(let a=0;a<t.length/4;a++){let l=a*4,c=t[l]-e.x,h=t[l+2]-e.z;if(c*c+h*h>o)continue;let u=n[l],d=(u<4?0:2)+(a&1),f=s[d];if(f.n>=r)continue;let g=[.86,.67,.98,.61,.52,.43,.29,.77][u];f.a.array.set([t[l],t[l+1],t[l+2],t[l+3]*g],f.n*4),f.b.array.set([a*2.4,(u<4?1:u<7?1.45:1.05)*(.9+.2*(a*7%10)/10),n[l+2]],f.n*3),f.n++}for(let a of s)a.g.instanceCount=a.n,a.a.needsUpdate=a.b.needsUpdate=!0}};function Pm(i){let e=new pi(1,72);e.rotateX(-Math.PI/2),e.scale(i.rx,1,i.rz),e.rotateY(i.a),e.translate(i.x,i.y,i.z);let t={...Ge},n=new Ct({uniforms:t,vertexShader:"varying vec3 vW; void main(){ vW=position; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }",fragmentShader:`uniform vec3 uSunCol,uAmb; varying vec3 vW; ${Yn}
    void main(){ vec3 V=normalize(vW-cameraPosition); float d=length(vW-cameraPosition); vec2 p=vW.xz; vec2 g=vec2(0.); float a=1.; for(int i=0;i<3;i++){ vec2 q=p*a/23.+uTime*vec2(.012,.017)*a*(i==1?-1.:1.); vec4 s=texture2D(uNoise,q),s2=texture2D(uNoise,q+.01); g+=vec2(s.g-s2.b,s.b-s2.r)*.5; a*=2.7; } float cal=smoothstep(.35,.65,texture2D(uNoise,p/310.).r); vec3 n=normalize(vec3(g.x*mix(.05,.20,cal),1.,g.y*mix(.05,.20,cal)));
      vec3 R=reflect(V,n); R.y=abs(R.y); float F=.02+.98*pow(1.-max(dot(-V,n),0.),5.); float up=smoothstep(.0,.55,R.y); vec3 sk=mix(uFogCol*1.25,uAmb*1.1,up); float s=max(dot(R,uSunDir),0.); sk+=uFogSun*pow(s,7.)*.9; float cs=cloudShadow(vW); vec3 c=mix(vec3(.010,.020,.022)*(uAmb*1.2+uSunCol*.05),sk,F); c+=uSunCol*cs*(pow(s,700.)*22.+pow(s,90.)*.55)*F; c*=mix(1.,.75,uWet); gl_FragColor=vec4(applyFog(c,vW,cameraPosition),1.); }`}),s=new et(e,n);return s.frustumCulled=!1,s.renderOrder=4,s.layers.enable(2),s}function dn(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Mt;l.morphTargetsRelative=a;let c=0;for(let h=0;h<i.length;++h){let u=i[h],d=0,f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in u.attributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(u.attributes[g]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in u.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[g].length!==i[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;o[g]===void 0&&(o[g]=[]),o[g].push(u.morphAttributes[g]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(t)g=u.index.count;else if(u.attributes.position!==void 0)g=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,h),c+=g}}if(t){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Im(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let m=0;m<o[h].length;++m)f.push(o[h][m][d]);let g=Im(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}}return l}function Im(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?An:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new ft(o,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<t;g++){let m=h.getComponent(d,g);a.setComponent(d+u,g,m)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}var Dm=new Float64Array(1),Lm=new Int32Array(Dm.buffer);function Um(i,e=1e-4){e=Math.max(e,Number.EPSILON);let t=i.getIndex(),n=Object.values(i.attributes),s=0;for(let b of n)s+=b.itemSize;let r=n.length>0?n[0].count:0,o=t?t.count:r,a=e*.5,l=Math.pow(10,Math.log10(1/e)),c=a*l,h=new Float64Array(r*s),u=0;for(let b of n){let x=b.itemSize;for(let M=0;M<r;M++)for(let P=0;P<x;P++){let R=Math.trunc(b.getComponent(M,P)*l+c)+0;h[M*s+u+P]=R===R?R:.5}u+=x}let d=1;for(;d<r*2;)d<<=1;let f=d-1,g=new Uint32Array(d).fill(4294967295),m=new Uint32Array(r).fill(4294967295),p=new Uint32Array(r),v=new Uint32Array(o),y=0;for(let b=0;b<o;b++){let x=t?t.getX(b):b,M=m[x];if(M===4294967295){let P=x*s,R=-2128831035;for(let O=0;O<s;O++)Dm[0]=h[P+O],R^=Lm[0]^Lm[1],R=Math.imul(R,2654435761),R^=R>>>16;R=Math.imul(R,2246822507),R^=R>>>13,R=Math.imul(R,3266489909),R^=R>>>16;let B=R&f;for(;;){let O=g[B];if(O===4294967295){p[y]=x,M=y++,g[B]=x;break}let k=O*s,Z=!0;for(let ne=0;ne<s;ne++)if(h[k+ne]!==h[P+ne]){Z=!1;break}if(Z){M=m[O];break}B=B+1&f}m[x]=M}v[b]=M}let _=p.subarray(0,y),S=new Map,w=i.clone();for(let b in i.attributes)w.setAttribute(b,Nm(i.attributes[b],_,S));for(let b in i.morphAttributes)w.morphAttributes[b]=i.morphAttributes[b].map(x=>Nm(x,_,S));return w.setIndex(y>65535?new sr(v.buffer,1):new ir(v,1)),w}function rf(i,e){if(e===Tu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===ao||e===Ea){let t=i.getIndex();if(t===null){let r=[],o=i.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===ao)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function Nm(i,e,t=new Map){let n=i.isInterleavedBufferAttribute,s=n?i.data:i,r=n?s.stride:i.itemSize,o=n?t.get(s):void 0;if(o===void 0){let l=new s.array.constructor(e.length*r);for(let c=0;c<e.length;c++)for(let h=0;h<r;h++)l[c*r+h]=s.array[e[c]*r+h];o=n?new s.constructor(l,r,s.meshPerAttribute):new i.constructor(l,i.itemSize,i.normalized,i.meshPerAttribute),o.setUsage(s.usage),n&&t.set(s,o)}let a=n?new i.constructor(o,i.itemSize,i.offset,i.normalized):o;return a.name=i.name,n||(a.gpuType=i.gpuType),a}var bn=(i,e,t)=>new V(i,e,t),t2=()=>new Ye,tw=bn(0,1,0),Jt=(i,e,t,n,s,r,o=0)=>{let a=new mn(i,e,t);return a.rotateY(o),a.translate(n,s,r),a},Ut=(i,e={})=>Rn(new Wt(i),e);function po(i,e,t){let n=0,s=1,r=1;for(let o=0;o<4;o++)n+=s*(Math.sin(i*r*.0061+t+o*1.7+1.3*Math.sin(e*r*.0043+o))*Math.cos(e*r*.0057-t*2+o*2.3+1.1*Math.sin(i*r*.0049+o*3))),s*=.5,r*=2.07;return n}async function Fm(i,e,t,n){let s=new Ot;t.add(s);let r=i.N,o=i.W,a=ri(e==="miasto"?11:e==="gory"?23:5),l=e==="miasto",c=e==="gory",h={grp:s,upd:[],lamps:[]},u=C=>{for(let Y of[].concat(C))n.lvl>1&&Y.layers.enable(1),n.lvl>2&&Y.layers.enable(2);return C},d=(C,Y=!0)=>{if(Array.isArray(C)){for(let H of C)d(H,Y);return C}return C.layers.enable(1),Y&&C.layers.enable(2),C},f=(C,Y,H=0)=>(C=(C%r+r)%r,[i.x[C]+i.tz[C]*Y,i.y[C]+H,i.z[C]-i.tx[C]*Y]),g=C=>Math.round(C/i.ds),m=C=>(C=(C%r+r)%r,Math.atan2(i.tx[C],i.tz[C])),p=h.cull=[],v=(C,Y,H,I={})=>{if(H.length>40&&!I.whole){let D=new Map;for(let F of H){let L=Math.floor(F.x/(I.cell||220))+","+Math.floor(F.z/(I.cell||220));(D.get(L)||D.set(L,[]).get(L)).push(F)}return[...D.values()].map(F=>{let L=v(C,Y,F,{...I,whole:!0});if(L.frustumCulled=!0,L.computeBoundingSphere(),I.far){let X=L.boundingSphere;p.push({m:L,x:X.center.x,z:X.center.z,r:X.radius+I.far*(.7+.15*n.lvl)})}return L})}if(H[0]?.t){let D=new Mt;for(let L in C.attributes)D.setAttribute(L,C.attributes[L]);D.setIndex(C.index);let F=new Float32Array(H.length*4);H.forEach((L,X)=>F.set(L.t,X*4)),D.setAttribute("aT",new It(F,4)),C=D}let W=new Qn(C,Y,H.length),z=t2(),G=new hn;return H.forEach((D,F)=>{G.setFromEuler(new Pn(D.rx||0,D.ry||0,D.rz||0)),z.compose(bn(D.x,D.y,D.z),G,D.s?.isVector3?D.s:bn(D.s||1,D.s||1,D.s||1)),W.setMatrixAt(F,z),D.c&&W.setColorAt(F,D.c)}),W.castShadow=I.cast??!0,W.receiveShadow=I.recv??!0,W.frustumCulled=!1,s.add(W),W},y=1e9,_=-1e9,S=1e9,w=-1e9;for(let C=0;C<r;C++)y=Math.min(y,i.x[C]),_=Math.max(_,i.x[C]),S=Math.min(S,i.z[C]),w=Math.max(w,i.z[C]);let b=(y+_)/2,x=(S+w)/2,M=null;if(!l){let C=Ge.uSunDir.value,Y=Math.hypot(C.x,C.z)||1,H=C.x/Y,I=C.z/Y,W=Math.min((_-y)/2/Math.max(.01,Math.abs(H)),(w-S)/2/Math.max(.01,Math.abs(I)));M={dx:H,dz:I,t:W,rx:360,rz:200,y:c?-9:-8,a:Math.atan2(H,I)},M.x=b+H*(W+330),M.z=x+I*(W+330);let z=Pm({...M,rx:M.rx*1.2,rz:M.rz*1.2});s.add(z)}let P=(C,Y)=>{if(!M)return!1;let H=C-b,I=Y-x,W=H*M.dx+I*M.dz,z=H*M.dz-I*M.dx;return Math.hypot(z/M.rx,(W-M.t-330)/M.rz)<1.25?2:W>M.t*.5&&W<M.t+640&&Math.abs(z)<120+Math.max(0,W-M.t)*.62},R=(C,Y,H)=>{let I=i.locate(C,Y),W=I.d>0?i.bl[I.i]:i.br[I.i],z=Math.hypot(C-i.x[I.i],Y-i.z[I.i]),G=i.y[I.i],D=z-o-W;if(l)return{h:-.08,d:z,e:D,q:I};let F=C-b,L=Y-x,X=Math.hypot(F/((_-y)/2+60),L/((w-S)/2+60)),ae=c?po(C*1.5,Y*1.5,4)*16+10+Lt(.95,1.9,X)*95*(1+.35*po(C*.8,Y*.8,9)):po(C,Y,2)*7+3+Lt(.95,1.75,X)*62*(1+.4*po(C*.7,Y*.7,7)),Ae=Ge.uSunDir.value.x,U=Ge.uSunDir.value.z,ke=Math.hypot(Ae,U)*Math.hypot(F,L)||1,we=1-.8*Lt(.55,.95,(F*Ae+L*U)/ke),be=ct(G-.05,G*.3+Math.max(ae*we,-3),Lt(c?6:16,c?85:170,D));if(M){let ee=C-b,Le=Y-x,pe=ee*M.dx+Le*M.dz,ue=ee*M.dz-Le*M.dx,A=Lt(230,90,Math.abs(ue))*Lt(M.t*.35,M.t*.75,pe)*Lt(10,90,D);be=ct(be,Math.min(be,G-1.5-Lt(20,170,D)*(G-M.y+1)),A);let E=Math.hypot(ue/M.rx,(pe-M.t-330)/M.rz)+.1*po(C*2.2,Y*2.2,6);be=ct(be,M.y-3,Lt(1.12,.86,E)),be=ct(be,Math.min(be,M.y+1.2),Lt(1.45,1.1,E)*.8)}return H&&(be-=2.2*(1-Lt(1,c?11:14,D))),{h:be,d:z,e:D,q:I}};h.hAt=R;let[B,O,k]=await Promise.all([Gn(c?"dry_d.webp":"grass_d.webp",!0,!0,n.aniso),Gn(c?"rocky_n.webp":"grass_n.webp",!1,!0,n.aniso),Gn(c?"rocky_d.webp":"grass_d.webp",!0,!0,n.aniso)]);if(l){let C=new $t(2600,2600);C.rotateX(-Math.PI/2),C.translate(b,-.12,x);let Y=new et(C,Ut({color:789518,roughness:.6}));Y.frustumCulled=!1,Y.layers.enable(2),s.add(Y)}else{let C=n.terrain,Y=640,H=_-y+Y*2,I=w-S+Y*2,W=new $t(H,I,C,C);W.rotateX(-Math.PI/2),W.translate(b,0,x);let z=W.attributes.position;for(let F=0;F<z.count;F++)z.setY(F,R(z.getX(F),z.getZ(F),!0).h);W.computeVertexNormals();let G=Ut({map:B,roughness:1},{dull:!0,u:{tR:{value:k}},pf:"uniform sampler2D tR;",map:`vec2 q=wPos.xz; vec3 a=texture2D(map,q/4.7).rgb,b=texture2D(map,q.yx/23.).rgb; float n1=texture2D(uNoise,q/170.).r,n2=texture2D(uNoise,q/31.).g; float slope=1.-normalize((vec4(normalize(vNormal),0.)*viewMatrix).xyz).y;
      ${c?"vec3 r=texture2D(tR,q/9.).rgb*texture2D(tR,q.yx/41.).rgb*2.2; vec3 col=mix(a,b,.5)*mix(vec3(.50,.58,.34),vec3(.70,.64,.44),smoothstep(.35,.65,n2))*(.40+.55*n1); col=mix(col,r*vec3(.44,.42,.40),clamp(smoothstep(.04,.20,slope)+smoothstep(.70,.78,n2)*.5,0.,1.)); float n4=texture2D(uNoise,vec2(q.x+q.y,wPos.y*2.+q.x-q.y)/37.).b; col=mix(col,vec3(.020,.028,.014)*(.4+1.4*n4),smoothstep(16.,34.,wPos.y+n1*14.)*.8);":"vec3 col=mix(a,b,.55)*vec3(.62,.82,.40)*(.32+.62*n1); col=mix(col,col*vec3(1.45,1.15,.7),smoothstep(.5,.7,n2)*.5); float n4=texture2D(uNoise,vec2(q.x+q.y,wPos.y*2.+q.x-q.y)/37.).b; col=mix(col,vec3(.017,.024,.010)*(.35+1.5*n4*n2),smoothstep(5.,13.,wPos.y));"} ${n.lvl<1?"/*":""} { float cl=texture2D(uNoise,q/67.+.3).g*.6+texture2D(uNoise,q.yx/11.).b*.4; float sb=smoothstep(.50,.60,cl)*(1.-smoothstep(.25,.5,slope)); col=mix(col,${c?"vec3(.040,.050,.020)":"vec3(.022,.034,.012)"}*(.5+1.3*texture2D(uNoise,q/3.1).b),sb*${c?".75":".55"}); }${n.lvl<1?"*/":""} col*=mix(1.,.6,uWet); diffuseColor.rgb=col;`,nrm:n.lvl>1?"{ vec2 q3=wPos.xz; vec3 wn=normalize((vec4(normal,0.)*viewMatrix).xyz); vec2 gg=vec2(0.); float am=1.; for(int i=0;i<3;i++){ float sc=i==0?43.:(i==1?11.:2.9); vec4 s0=texture2D(uNoise,q3/sc); gg+=vec2(s0.g-texture2D(uNoise,(q3+vec2(sc*.02,0.))/sc).g,s0.g-texture2D(uNoise,(q3+vec2(0.,sc*.02))/sc).g)*am*3.; am*=.8; } wn=normalize(wn+vec3(gg.x,0.,gg.y)); normal=normalize((viewMatrix*vec4(wn,0.)).xyz); }":""}),D=new et(W,G);D.receiveShadow=!0,D.frustumCulled=!1,d(D),D.layers.disable(1),D.renderOrder=4,s.add(D);for(let[F,L,X,ae]of c?[[1250,210,3,[.07,.072,.062]],[1900,390,8,[.085,.085,.092]]]:[[1150,105,3,[.03,.042,.022]],[1750,190,8,[.034,.045,.033]]]){let Ae=[];for(let ee=0;ee<260;ee++){let Le=ee/260*6.28318,pe=.45+.3*Math.sin(Le*3+X)+.18*Math.sin(Le*7+X*2.1)+.1*Math.sin(Le*17+X)+.05*Math.sin(Le*41)+.022*Math.sin(Le*97+X),ue=Math.cos(Le),A=Math.sin(Le),E=Ge.uSunDir.value,$=(ue*E.x+A*E.z)/Math.hypot(E.x,E.z),_e=Math.max(.12,pe)*L*(1-.72*Lt(.72,.97,$));Ae.push([0,.35,.7,.92,1].map(ge=>[b+ue*(F+ge*220+40*Math.sin(Le*23+ge*5)),-12+_e*ge*(1-.1*Math.sin(Le*31+ge*9)),x+A*(F+ge*220)]).reverse())}let ke=Kn(Ae,(ee,Le)=>[ee,Le]),we=Ut({color:new He(...ae),roughness:1,side:2},{dull:!0,map:"float n=texture2D(uNoise,vec2(wPos.x+wPos.z,wPos.y*1.7)/190.).g,n3=texture2D(uNoise,vec2(wPos.x-wPos.z,wPos.y*2.)/47.).b; diffuseColor.rgb*=.35+1.1*n*n3*2.;"}),be=new et(ke,we);be.frustumCulled=!1,be.renderOrder=5,d(be),s.add(be)}}let Z=[],ne=(C,Y,H)=>Z.some(I=>I.side===Y&&(C-I.a+i.L)%i.L<(I.b-I.a+i.L)%i.L+H*2&&(C-I.a+H+i.L)%i.L<(I.b-I.a+i.L)%i.L+H*2),te=(C,Y)=>(Y>0?i.bl:i.br)[(C%r+r)%r],Q={color:9277589,metalness:.85,roughness:.42},oe=C=>{C(1),C(-1)},se=(C,Y,H,I,W={})=>{let z=[];for(let D=0;D<r;D++){let F=te(D,C),L=Y.map(X=>f(D,C*(o+F+X[0]),X[1]));C<0&&L.reverse(),L.skip=W.skip?W.skip(D):!1,z.push(L)}let G=new et(Kn(z,(D,F)=>H(D*i.ds,C<0?Y.length-1-F:F)),I);return G.castShadow=W.cast??!0,G.receiveShadow=!0,G.frustumCulled=!1,d(G),W.noRefl&&G.layers.disable(1),s.add(G),G};if(!l&&!c){let C=[],Y=[[0,0],[-.03,.03],[-.085,.05],[-.085,.1],[-.03,.12],[-.02,.155],[-.03,.19],[-.085,.21],[-.085,.26],[-.03,.28],[0,.31]];for(let F of[.18,.56]){let L=Ut({...Q,side:2},{pv:"varying vec2 vR;",v0:"vR=uv;",pf:"varying vec2 vR;",map:"float n=texture2D(uNoise,vR/vec2(9.,1.7)).g; float sm=step(fract(vR.x/4.),.012); diffuseColor.rgb*=(.55+.7*n)*(1.-.5*sm);",rough:"roughnessFactor=mix(.38,.62,n);"});oe(X=>se(X,Y.map(ae=>[ae[0],ae[1]+F]),(ae,Ae)=>[ae,Ae/10],L,{cast:F>.5}))}let H=fn(4096,128,(F,L,X)=>{let ae=[["#d8d5cd","#a32218"],["#16283f","#c9ccd0"],["#b98d1f","#1b1b1d"],["#d8d5cd","#1d4a35"],["#8e1b16","#d9d6cf"],["#1c1d20","#b4541a"],["#d6d3cb","#27456e"],["#24503c","#cfae45"]],Ae=L/8;ae.forEach((U,ke)=>{let we=ke*Ae;F.fillStyle=U[0],F.fillRect(we,0,Ae,X),F.fillStyle=U[1];let be=ke%4;if(be===0)for(let ee=0;ee<6;ee++)F.beginPath(),F.moveTo(we+120+ee*48,X),F.lineTo(we+170+ee*48,0),F.lineTo(we+192+ee*48,0),F.lineTo(we+142+ee*48,X),F.fill();else if(be===1)F.fillRect(we+60,54,Ae-120,20),F.beginPath(),F.arc(we+Ae/2,64,40,0,7),F.fill(),F.fillStyle=U[0],F.beginPath(),F.arc(we+Ae/2,64,24,0,7),F.fill();else if(be===2)for(let ee=0;ee<5;ee++)F.beginPath(),F.moveTo(we+110+ee*62,18),F.lineTo(we+150+ee*62,64),F.lineTo(we+110+ee*62,110),F.lineTo(we+136+ee*62,110),F.lineTo(we+176+ee*62,64),F.lineTo(we+136+ee*62,18),F.fill();else F.fillRect(we,X*.72,Ae,X*.28),F.fillRect(we+70,24,150,46),F.fillRect(we+240,24,46,46),F.fillRect(we+306,24,46,46);F.fillStyle="rgba(0,0,0,.35)",F.fillRect(we,0,3,X)})},{rep:!0}),I=Ut({map:H,roughness:.55,side:2},{dull:!0,keepMap:!0,map:"float dn=texture2D(uNoise,wPos.xz/7.+wPos.y*.3).g; diffuseColor.rgb*=.62+.4*dn; "});oe(F=>se(F,[[.42,.95],[.4,1.95]],(L,X)=>[F*L/36*1,X],I)),oe(F=>se(F,[[.42,1.95],[.62,1.95]],(L,X)=>[L/36,.98],I,{cast:!1,noRefl:!0}));let W=dn([Jt(.1,1,.14,0,.45,0),Jt(.07,4.6,.07,.55,2.3,0),Jt(.05,.9,.05,.33,5,0,0)].map((F,L)=>(L===2&&(F.translate(-.33,-5,0),F.rotateZ(.75),F.translate(.28,4.9,0)),F))),z=[];for(let F=0;F<r;F++)for(let L of[1,-1]){let X=f(F,L*(o+te(F,L)+.05));z.push({x:X[0],y:X[1],z:X[2],ry:m(F)+(L>0?0:Math.PI)})}d(v(W,Ut({color:7172726,metalness:.8,roughness:.5}),z,{cast:n.lvl>1,far:420}));let G=fn(256,256,(F,L,X)=>{F.clearRect(0,0,L,X),F.strokeStyle="rgba(150,154,158,1)",F.lineWidth=2.2;for(let ae=0;ae<=8;ae++)F.beginPath(),F.moveTo(ae*32,0),F.lineTo(ae*32,X),F.stroke();F.lineWidth=2.2;for(let ae=0;ae<=8;ae++)F.beginPath(),F.moveTo(0,ae*32),F.lineTo(L,ae*32),F.stroke();F.lineWidth=7,F.strokeStyle="rgba(120,124,130,1)";for(let ae of[2,128])F.beginPath(),F.moveTo(0,ae),F.lineTo(L,ae),F.stroke()},{rep:!0}),D=Mn(Ut({map:G,transparent:!0,side:2,metalness:.4,roughness:.6,depthWrite:!1}));oe(F=>{let L=se(F,[[.6,1.9],[.6,4.6],[.02,5.2]],(X,ae)=>[X/1.6,[0,1.7,2.2][ae]],D,{cast:!1,noRefl:!0,skip:X=>!de(X,F)});L.renderOrder=5})}function de(C,Y){return!0}if(l){let C=await Gn("concrete_d.webp"),Y=Ut({map:C,roughness:.7,color:12105917},{keepMap:!0,pv:"varying vec2 vR;",v0:"vR=uv;",pf:"varying vec2 vR;",map:"float n=texture2D(uNoise,wPos.xz/11.+wPos.y*.4).g; diffuseColor.rgb*=.28+.45*n; float st=smoothstep(.012,.0,abs(fract(vR.x/4.)-.5)-.488); diffuseColor.rgb*=1.-.6*st; float ch=step(.5,fract(vR.x/1.6)); float bd=step(.36,vR.y)*step(vR.y,.50); diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.42,.03,.025),vec3(.5),ch)*(.4+.7*n),bd*step(.55,fract(vR.x/96.)));",rough:"roughnessFactor=.42;",end:"{float P=36.; float ds=mod(vR.x+P*.5,P)-P*.5; float pool=1./(1.+ds*ds*.05); outgoingLight+=diffuseColor.rgb*vec3(1.,.72,.44)*pool*2.4; float k2=floor(vR.x/54.); float h=h11(k2+3.); vec3 nc=mix(.55+.45*cos(6.283*(h+vec3(0.,.33,.67))),vec3(1.,.12,.45),step(.6,h)); float d2=mod(vR.x,54.)-27.; outgoingLight+=diffuseColor.rgb*nc*3./(1.+d2*d2*.02);}"});oe(z=>se(z,[[-.02,0],[.08,.1],[.2,.35],[.24,1.05],[.42,1.05],[.42,0]],(G,D)=>[G,[0,.08,.33,.95,1,1.4][D]],Y));let H=fn(128,128,(z,G,D)=>{z.strokeStyle="rgba(120,125,135,1)",z.lineWidth=3;for(let F=-4;F<8;F++)z.beginPath(),z.moveTo(F*32,0),z.lineTo(F*32+128,128),z.stroke(),z.beginPath(),z.moveTo(F*32+128,0),z.lineTo(F*32,128),z.stroke();z.lineWidth=6,z.beginPath(),z.moveTo(0,2),z.lineTo(G,2),z.stroke()},{rep:!0}),I=Mn(Ut({map:H,transparent:!0,side:2,depthWrite:!1}));oe(z=>{let G=se(z,[[.33,1.05],[.33,3.1]],(D,F)=>[D/.9,F*2.2],I,{cast:!1,noRefl:!0});G.renderOrder=5});let W=[];for(let z=0;z<r;z++)for(let G of[1,-1]){let D=f(z,G*(o+te(z,G)+.33),2);W.push({x:D[0],y:D[1],z:D[2]})}v(new In(.035,.035,2.2,5,1,!0),Ut(Q),W,{cast:!1,far:260})}if(!l){let[C,Y]=await Promise.all([Gn("trees_a.webp",!0,!1,4),Gn("trees_n.webp",!1,!1,2)]);C.anisotropy=n.lvl>1?4:1;let H={...Ge,tA:{value:C},tN:{value:Y},uNR:{value:n.lvl>1?[0,0,75,130][n.lvl]:0},uFace:{value:bn(0,0,0)}},I=ke=>`attribute vec4 aP; attribute vec4 aQ; varying vec2 vU; varying vec3 vW; varying vec3 vR3; varying float vTn; varying float vH; varying float vDs; uniform float uNR; ${ke?"uniform vec3 uSunDir;":""}
      void main(){ vec3 b=aP.xyz; ${ke?"vec3 f=normalize(vec3(uSunDir.x,0.,uSunDir.z));":"vec3 f=cameraPosition-b; f.y=0.; f=normalize(f);"} vec3 r=vec3(f.z,0.,-f.x); float H=aP.w; vec3 w=b+r*position.x*H*.5*aQ.y+vec3(0.,(position.y-.004)*H,0.); vW=w; vR3=r*sign(aQ.y); vTn=aQ.z; vH=position.y; vDs=uNR>0.?distance(b.xz,cameraPosition.xz)/uNR:9.;
      float s=aQ.x; vec2 c=vec2(mod(s,4.),1.-floor(s/4.)); vU=(c+vec2(position.x+.5,position.y))*vec2(.25,.5); gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }`,W=new Ct({uniforms:H,vertexShader:I(!1),side:2,fragmentShader:`uniform sampler2D tA,tN; uniform vec3 uSunCol,uAmb; varying vec2 vU; varying vec3 vW; varying vec3 vR3; varying float vTn; varying float vH; varying float vDs; ${Yn}
      void main(){ vec4 t=texture2D(tA,vU); vec2 dd=fwidth(vU)*2048.; float lod=max(0.,log2(max(dd.x,dd.y))); if(t.a*(1.+lod*.28)<.42) discard; if(vDs<1.&&vDs<=.84+.16*fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))) discard; vec3 n=texture2D(tN,vU).xyz*2.-1.; vec3 F=normalize(vec3(-vR3.z,0.,vR3.x)); vec3 vd=normalize(cameraPosition-vW); if(dot(F,vd)<0.)F=-F; vec3 nn=normalize(vR3*n.x+vec3(0.,1.,0.)*(n.y+.15)+F*n.z);
        float cs=cloudShadow(vW); vec3 alb=t.rgb*1.55*mix(vec3(1.),vec3(1.35,1.02,.62),vTn); float ndl=dot(nn,uSunDir); float w=max(0.,(ndl+.35)/1.35); float back=pow(max(dot(-vd,uSunDir),0.),5.); 
        vec3 c=alb*(uSunCol*cs*(w*.30+back*.55*vec3(1.2,1.,.35))+uAmb*(.50+.5*nn.y)*(.35+.65*vH)); c*=mix(1.,.6,uWet); gl_FragColor=vec4(applyFog(c,vW,cameraPosition),1.); }`}),z=new Ct({uniforms:H,vertexShader:I(!0),side:2,fragmentShader:"uniform sampler2D tA; varying vec2 vU; void main(){ if(texture2D(tA,vU).a<.4) discard; gl_FragColor=vec4(1.); }"}),G=[],D=[],F=(ke,we,be,ee,Le)=>{let pe=P(ke,we);if(pe===2||pe&&a()<.93)return;let ue=Le??R(ke,we).h;G.push(ke,ue-.12,we,be),D.push(ee,a()<.5?1:-1,a()*a(),0)},L=[],X=n.trees;if(c){let ke=0;for(;ke<X*.55;){let be=a()*i.L,ee=a()<.5?1:-1,Le=Math.floor(be/i.ds),pe=2.2+a()*a()*60,ue=f(Le,ee*(o+te(Le,ee)+pe));if(i.dist(ue[0],ue[2])<o+6.5||Math.sin(be*.017+ee*2)<-.45){ke+=.3;continue}F(ue[0],ue[2],a()<.7?10+a()*9:9+a()*4,a()<.62?a()<.5?2:3:a()<.5?0:4+Math.floor(a()*3)),ke++}let we=0;for(;we<X*(n.lvl>1?.95:.3);){let be=a()*6.283,ee=.9+a()*.9,Le=b+Math.cos(be)*((_-y)/2+60)*ee,pe=x+Math.sin(be)*((w-S)/2+60)*ee,ue=R(Le,pe);if(ue.e<14||n.lvl>1&&po(Le*4,pe*4,12)<-.15){we+=.3;continue}F(Le,pe,10+a()*10,a()<.6?2:3,ue.h),we++}}else{let ke=0;for(;ke<X*.42;){let be=a()*i.L,ee=a()<.5?1:-1,Le=Math.floor(be/i.ds),pe=9+a()*a()*60,ue=f(Le,ee*(o+te(Le,ee)+pe));if(i.dist(ue[0],ue[2])<o+17){ke+=.2;continue}if((be<240||be>i.L-240)&&pe<42){ke+=.05;continue}let E=Math.sin(be*.011+ee)>-.25;L.push([ue[0],ue[2],E]),ke++}for(let be of L)be[2]?F(be[0],be[1],(15+a()*9)*(a()<.8?1.25:1),a()<.75?a()<.5?0:1:a()<.5?2:3):F(be[0],be[1],a()<.25?15+a()*6:19+a()*8,a()<.25?7:4+Math.floor(a()*3));let we=0;for(;we<X*.95;){let be=a()*6.283,ee=1+a()*.62,Le=b+Math.cos(be)*((_-y)/2+60)*ee,pe=x+Math.sin(be)*((w-S)/2+60)*ee,ue=R(Le,pe);if(ue.e<26){we+=.3;continue}F(Le,pe,19+a()*15,a()<.86?a()<.6?0:1:a()<.5?2:3,ue.h),we++}}let ae=new ti,Ae=new $t(1,1);Ae.translate(0,.5,0),ae.index=Ae.index,ae.setAttribute("position",Ae.attributes.position),ae.setAttribute("aP",new It(new Float32Array(G),4)),ae.setAttribute("aQ",new It(new Float32Array(D),4)),ae.instanceCount=G.length/4;let U=new et(ae,W);if(U.customDepthMaterial=z,U.castShadow=n.lvl>0,U.frustumCulled=!1,d(U),U.renderOrder=2,s.add(U),h.trees=G.length/4,n.lvl>1){let ke=new Xc(G,D,n,C.image,s),we=Cm(i,n,e);s.add(we),h.nature=(be,ee,Le)=>{ke.step(be),we.step(ee,Le)}}}let Re=fn(2048,128,(C,Y,H)=>{let I=ri(99),W=["#7a2622","#2b3950","#b9b4aa","#26272b","#8f6a34","#41553f","#c4c2bd","#5e2e3a","#3c5a78","#a1481f","#191a1d","#7d7b78"];for(let z=0;z<32;z++){let G=z*64+32,D=W[Math.floor(I()*12)],F=["#c79a7c","#a87558","#dcb296","#6b4632"][Math.floor(I()*4)],L=["#2a1d15","#574028","#171412","#8a6a42","#8b1d1a","#d0ccc4"][Math.floor(I()*6)],X=I()*12,ae=C.createLinearGradient(G-22,0,G+22,0);if(ae.addColorStop(0,D),ae.addColorStop(1,D),C.fillStyle=ae,C.beginPath(),C.moveTo(G-9,48+X),C.quadraticCurveTo(G-23,51+X,G-23,72+X),C.lineTo(G-19,128),C.lineTo(G+19,128),C.lineTo(G+23,72+X),C.quadraticCurveTo(G+23,51+X,G+9,48+X),C.fill(),I()<.35){C.strokeStyle=D,C.lineWidth=9,C.lineCap="round";let Ae=I()<.5?-1:1;C.beginPath(),C.moveTo(G+Ae*18,60+X),C.lineTo(G+Ae*26,34+X),C.lineTo(G+Ae*20,12+X),C.stroke(),C.fillStyle=F,C.beginPath(),C.arc(G+Ae*20,10+X,5,0,7),C.fill()}C.fillStyle=F,C.fillRect(G-4,40+X,8,12),C.beginPath(),C.ellipse(G,32+X,9.5,12,0,0,7),C.fill(),C.fillStyle=L,C.beginPath(),C.ellipse(G,26+X,10.5,9,0,Math.PI,2*Math.PI),C.fill(),I()<.4&&C.fillRect(G-10,24+X,I()<.5?20:24,3),ae=C.createLinearGradient(G-24,0,G+24,0),ae.addColorStop(0,"rgba(0,0,0,.45)"),ae.addColorStop(.45,"rgba(0,0,0,0)"),ae.addColorStop(1,"rgba(0,0,0,.30)"),C.globalCompositeOperation="source-atop",C.fillStyle=ae,C.fillRect(G-32,0,64,H),ae=C.createLinearGradient(0,40,0,H),ae.addColorStop(0,"rgba(0,0,0,0)"),ae.addColorStop(1,"rgba(0,0,0,.55)"),C.fillStyle=ae,C.fillRect(G-32,0,64,H),C.globalCompositeOperation="source-over"}},{rep:!0}),De=Rn(new Wt({map:Re,alphaTest:.4,side:2,roughness:.9}),{dull:!0,pv:"varying vec2 vR;",v0:"vR=uv;",pf:"varying vec2 vR;",map:"float cell=floor(vR.x); float hh=h21(vec2(cell,floor(vR.y))); float hop=.04*max(0.,sin(uTime*(5.+hh*4.)+hh*40.))*step(.55,hh); vec2 uu=vec2((floor(hh*32.)+fract(vR.x))/32.,clamp(fract(vR.y)-hop,0.,1.)); vec4 sm=textureGrad(map,uu,dFdx(vR)/vec2(32.,1.),dFdy(vR)/vec2(32.,1.)); if(hh>.93) sm.a=0.; diffuseColor=sm; diffuseColor.rgb*=.62+.5*fract(hh*13.);"}),$e=await Gn("concrete_d.webp"),ce=Ut({map:$e,color:10131343,roughness:.9,side:2},{dull:!0,map:"vec3 cc=texture2D(map,vec2(wPos.x+wPos.z,wPos.y)/5.).rgb; diffuseColor.rgb*=cc*(.6+.5*texture2D(uNoise,wPos.xz/13.).g);"}),re=Ut({color:2764081,roughness:.6,metalness:.5,side:2}),Ce=Ut({color:12171963,roughness:.5,side:2}),Oe=(C,Y,H,I,W)=>{let z=g(C),G=g(Y);Z.push({a:C,b:Y,side:H});let D=4.2,F=.95,L=.48,X=1.5,ae=[],Ae=[],U=[],ke=[],we=[];for(let ue=z;ue<=G;ue+=2){let A=o+te(ue,H)+D,E=[];for(let $=0;$<I;$++)E.push(f(ue,H*(A+$*F),X+$*L)),E.push(f(ue,H*(A+($+1)*F),X+$*L));ae.push(E),U.push([f(ue,H*(A+I*F),0),f(ue,H*(A+I*F),X+I*L+(W?3.4:.9))]),we.push([f(ue,H*A,0),f(ue,H*A,X+.9)]),W&&ke.push([f(ue,H*(A+I*F+.6),X+I*L+3.6),f(ue,H*(A+1),X+I*L+4.9),f(ue,H*(A+.95),X+I*L+4.4)])}let be=(ue,A,E,$=!0)=>{let _e=new et(Kn(ue,E||((ge,ze)=>[ge,ze]),!1),A);return _e.castShadow=$,_e.receiveShadow=!0,d(_e),s.add(_e),_e};be(ae,ce),be(U,re),be(we,Ce),W&&be(ke,Ce);for(let ue=0;ue<I;ue++){let A=[];for(let $=z;$<=G;$+=2){let _e=o+te($,H)+D+ue*F+.45;A.push([f($,H*_e,X+ue*L-.02),f($,H*_e,X+ue*L+1.18)])}let E=be(A,De,($,_e)=>[$*i.ds*2/.62+ue*7.3,ue+_e*.999+5e-4],!1);E.layers.disable(2),n.lvl<1&&E.layers.disable(1)}if(W){let ue=[];for(let A=z;A<=G;A+=5){let E=o+te(A,H)+D,$=f(A,H*(E+I*F),0),_e=f(A,H*(E+2.5),0),ge=X+I*L+3.8;ue.push({x:$[0],y:$[1]+ge/2,z:$[2],s:bn(1,ge,1)})}d(v(new mn(.28,1,.28),Ce,ue))}let ee=[];for(let ue=z;ue<=G;ue+=8){let A=o+te(ue,H)+D+I*F,E=f(ue,H*A,X+I*L+(W?5.2:3));ee.push({x:E[0],y:E[1],z:E[2],ry:m(ue),c:new He([9379096,12170926,1848144,11568160][ue/8&3])})}let Le=new $t(1.8,1.1,8,1);Le.translate(.9,0,0);let pe=Rn(new Wt({side:2,roughness:.9}),{v:"transformed.z+=sin(position.x*3.+uTimeV*6.+instanceMatrix[3].x)*.18*position.x; transformed.y+=sin(position.x*2.+uTimeV*5.)*.05*position.x;",pv:"uniform float uTimeV;",u:{uTimeV:Ge.uTime}});d(v(Le,pe,ee,{cast:!1}))},ve=i.L;if(e==="tor"&&(Oe(ve-175,ve-20,1,13,!0),Oe(10,150,1,13,!0),Oe(330,430,-1,9,!1),Oe(760,880,1,10,!0),Oe(1500,1600,-1,9,!1),Oe(1890,1990,1,9,!1)),l&&(Oe(ve-120,ve-15,1,8,!0),Oe(15,110,1,8,!0),Oe(1180,1260,-1,7,!1)),e==="tor"){let C=g(ve-190),H=g(130)+r;Z.push({a:ve-190,b:130,side:-1});let I=[],W=[],z=[];for(let L=C;L<=H;L+=2){let X=o+te(L,-1)+13;I.push([f(L,-X,8.6),f(L,-X,0)]),W.push([f(L,-(X-3.2),8.9),f(L,-(X-3.2),8.4),f(L,-(X+14),8.6)].reverse()),z.push([f(L,-(X+14),8.9),f(L,-(X-3.2),8.9)])}let G=Ut({color:13224390,roughness:.45,side:2},{pv:"varying vec2 vR;",v0:"vR=uv;",pf:"varying vec2 vR;",map:"float x=vR.x,y=vR.y; float gx=abs(fract(x/6.)-.5)*6.; vec3 col=vec3(.50,.50,.49)*(.8+.3*texture2D(uNoise,vR/20.).g); float garage=step(gx,2.5)*step(y,3.4); float inn=smoothstep(3.4,.0,y)*.5; col=mix(col,vec3(.055,.06,.065)+vec3(.75,.72,.62)*inn*.20*(.5+h11(floor(x/6.))),garage); float glass=step(4.5,y)*step(y,7.6)*step(fract(x/1.5),.94)*step(.03,abs(y-6.1)); col=mix(col,vec3(.03,.035,.04),glass); float strp=step(3.7,y)*step(y,4.2); col=mix(col,vec3(.36,.045,.03),strp); diffuseColor.rgb=col; float gl2=glass;",rough:"roughnessFactor=mix(.6,.06,gl2); ",emi:"totalEmissiveRadiance+=vec3(1.,.82,.55)*garage*.10+vec3(1.,.8,.5)*glass*step(.55,h21(vec2(floor(x/1.5),1.)))*.16;"}),D=(L,X,ae)=>{let Ae=new et(Kn(L,ae||((U,ke)=>[U,ke]),!1),X);Ae.castShadow=Ae.receiveShadow=!0,d(Ae),s.add(Ae)};D(I,G,(L,X)=>[L*i.ds*2,X?0:8.6]),D(W,Ce),D(z,Ce);let F=[];for(let L=C+4;L<=H-4;L+=2){let X=o+te(L,-1)+2.4;F.push([f(L,-X,1.25),f(L,-X,0)])}D(F,De,(L,X)=>[L*i.ds*2/1.4,X?0:.999])}{let Y=o+Math.max(i.bl[0],i.br[0])+1.2,H=[];for(let L of[-1,1])for(let X of[-.6,.6])H.push(Jt(.14,6.6,.14,L*Y,6.6/2,X));for(let L of[6.6,6.6-1.2])for(let X of[-.6,.6])H.push(Jt(Y*2,.12,.12,0,L,X));for(let L=-9;L<=9;L++){let X=Jt(.06,1.7,.06,0,0,0);X.rotateZ(L%2?.75:-.75),X.translate(L*Y/9.5,6.6-.6,.6),H.push(X);let ae=X.clone();ae.translate(0,0,-1.2),H.push(ae)}let I=new et(dn(H),Ut({...Q,color:7370106})),W=new Ot;W.add(I);let z=fn(1024,64,(L,X,ae)=>{for(let Ae=0;Ae<64;Ae++)for(let U=0;U<4;U++)L.fillStyle=(Ae+U)%2?"#d6d4cf":"#141416",L.fillRect(Ae*16,U*16,16,16)}),G=new et(new mn(Y*1.5,.95,.1),Ut({map:z,roughness:.5},{keepMap:!0}));G.position.set(0,6.6-.6,-.75),W.add(G);let D=new pi(.17,20);D.rotateY(Math.PI),h.startLights=[];let F=new et(new mn(3.4,.95,.25),Ut({color:1052947,roughness:.5}));F.position.set(0,6.6-1.75,-.7),W.add(F);for(let L=0;L<5;L++){let X=new Vt({color:1442563}),ae=new et(D,X);ae.position.set((2-L)*.62,6.6-1.75,-.84),W.add(ae),h.startLights.push(X),d(ae,!1)}W.position.set(i.x[2],i.y[2],i.z[2]),W.rotation.y=m(2),W.traverse(L=>{L.isMesh&&(L.castShadow=!0,d(L))}),s.add(W)}let je=fn(128,128,(C,Y)=>{let H=C.createImageData(Y,Y);for(let I=0;I<Y;I++)for(let W=0;W<Y;W++){let z=Math.min(1,Math.hypot(W-63.5,I-63.5)/63),G=Math.pow(1-z,3.2)*.2+Math.exp(-z*z*90)*.8,D=(I*Y+W)*4;H.data[D]=H.data[D+1]=H.data[D+2]=G*255+Math.random()*.9,H.data[D+3]=255}C.putImageData(H,0,0)},{srgb:!1});h.glowT=je;let J=(C,Y=!0)=>{let H=new ti,I=new $t(1,1);H.index=I.index,H.setAttribute("position",I.attributes.position);let W=[],z=[];for(let F of C)W.push(F.x,F.y,F.z,F.s),z.push(F.c[0],F.c[1],F.c[2]);H.setAttribute("aP",new It(new Float32Array(W),4)),H.setAttribute("aC",new It(new Float32Array(z),3)),H.instanceCount=C.length;let G=Mn(new Ct({uniforms:{...Ge,t:{value:je}},depthWrite:!1,vertexShader:"attribute vec4 aP; attribute vec3 aC; varying vec2 vU; varying vec3 vC; void main(){ vU=position.xy+.5; vec4 p=viewMatrix*vec4(aP.xyz,1.); float d=length(p.xyz); p.xy+=position.xy*aP.w*(1.+d*.004); p.xyz*=1.-min(.6/d,.2); vC=aC*exp(-d*.0035); gl_Position=projectionMatrix*p; }",fragmentShader:"uniform sampler2D t; varying vec2 vU; varying vec3 vC; void main(){ float a=texture2D(t,vU).r; gl_FragColor=vec4(vC*a,1.); }"}),!0),D=new et(H,G);return D.frustumCulled=!1,D.renderOrder=20,Y&&d(D),s.add(D),D};if(h.glows=J,!l&&!c){let C=[],Y=[],H=[];for(let D=40;D<i.L;D+=118){let F=g(D),L=(D/118|0)%2?1:-1,X=ne(D,L,8)?o+te(F,L)+2.6:o+te(F,L)+3.2,ae=f(F,L*X);C.push({x:ae[0],y:ae[1],z:ae[2],ry:m(F)+(L>0?0:Math.PI)}),H.push({x:ae[0]-0,y:ae[1]+23.2,z:ae[2],s:9,c:[3.2,3,2.6]})}let I=new In(.13,.3,23,8);I.translate(0,11.5,0);let W=[Jt(3.4,.1,.12,0,22.2,0),Jt(3.4,.1,.12,0,23.1,0),Jt(3.4,.1,.12,0,24,0)];for(let D=0;D<3;D++)for(let F=0;F<5;F++){let L=new In(.27,.2,.24,10);L.rotateZ(Math.PI/2*.8),L.translate(-1.4+F*.7,22.3+D*.9,0),L.rotateY(0),W.push(L)}d(v(dn([I,...W].map(D=>(D.index,D))),Ut({color:5988195,metalness:.7,roughness:.5}),C));let z=[];for(let D=0;D<3;D++)for(let F=0;F<5;F++){let L=new pi(.24,12);L.rotateY(-Math.PI/2),L.translate(-1.4+F*.7-.15,22.3+D*.9,0),z.push(L)}let G=new Vt({color:16777215});h.flood=G,d(v(dn(z),G,C,{cast:!1})),h.floodGlow=J(H),h.lampP=H.map(D=>[D.x,D.y,D.z])}if(!l){let C=[];for(let W=0;W<4;W++)C.push(new Me(.33,W*.22+.012),new Me(.415,W*.22+.06),new Me(.415,W*.22+.17));C.push(new Me(.33,.89),new Me(.16,.87),new Me(.15,.6));let Y=new qi(n.lvl>1?C:C.filter((W,z)=>z>11||z%3!==2),n.lvl>1?12:7),H=[],I=[new He(.02,.02,.022),new He(.42,.03,.025),new He(.5,.49,.47)];for(let W of[1,-1])for(let z=0;z<r;z++)if(-i.wide[z]*W>(c?.013:.0075))for(let D of[0,.33,.66]){let F=(z+1)%r,L=f(z,W*(o+te(z,W)-.42)),X=f(F,W*(o+te(F,W)-.42));H.push({x:ct(L[0],X[0],D),y:ct(L[1],X[1],D),z:ct(L[2],X[2],D),ry:a()*6,s:1.28,c:I[(Math.floor(z/3)+0)%3]})}H.length&&d(v(Y,Ut({roughness:.85,side:2}),H,{cast:n.lvl>1,far:380}))}if(l){let C=fn(1024,512,(K,Ee,Te)=>{K.lineCap="round",K.lineJoin="round",[q=>{for(let ie=0;ie<4;ie++)q.beginPath(),q.moveTo(50,60+ie*40),q.lineTo(128,95+ie*40),q.lineTo(206,60+ie*40),q.stroke()},q=>{for(let ie=0;ie<12;ie++){let ye=ie*.5236;q.beginPath(),q.moveTo(128+Math.cos(ye)*62,128+Math.sin(ye)*62),q.lineTo(128+Math.cos(ye)*98,128+Math.sin(ye)*98),q.stroke()}q.beginPath(),q.arc(128,128,36,0,7),q.stroke()},q=>{q.beginPath(),q.moveTo(148,24),q.lineTo(70,140),q.lineTo(124,140),q.lineTo(104,232),q.lineTo(190,108),q.lineTo(134,108),q.closePath(),q.stroke()},q=>{for(let ie=0;ie<7;ie++){let ye=30+Math.abs(Math.sin(ie*1.9))*85;q.beginPath(),q.moveTo(38+ie*30,128-ye),q.lineTo(38+ie*30,128+ye),q.stroke()}},q=>{for(let ie of[96,58])q.beginPath(),q.moveTo(128,128-ie),q.lineTo(128+ie,128),q.lineTo(128,128+ie),q.lineTo(128-ie,128),q.closePath(),q.stroke();q.beginPath(),q.arc(128,128,14,0,7),q.stroke()},q=>{for(let ie=0;ie<3;ie++){q.beginPath();for(let ye=24;ye<=232;ye+=4){let Ne=80+ie*48+Math.sin(ye*.06+ie)*20;ye===24?q.moveTo(ye,Ne):q.lineTo(ye,Ne)}q.stroke()}},q=>{q.beginPath();for(let ie=0;ie<=10;ie++){let ye=ie%2?42:96,Ne=-Math.PI/2+ie*Math.PI/5;ie?q.lineTo(128+Math.cos(Ne)*ye,132+Math.sin(Ne)*ye):q.moveTo(128+Math.cos(Ne)*ye,132+Math.sin(Ne)*ye)}q.closePath(),q.stroke()},q=>{for(let ie=0;ie<3;ie++)q.strokeRect(36+ie*22,36+ie*22,184-ie*44,184-ie*44)}].forEach((q,ie)=>{K.save(),K.translate(ie%4*256,(ie>>2)*256),K.strokeStyle="rgba(255,255,255,.16)",K.lineWidth=26,q(K),K.strokeStyle="rgba(255,255,255,.40)",K.lineWidth=15,q(K),K.strokeStyle="#fff",K.lineWidth=7,q(K),K.restore()})},{srgb:!1,aniso:4}),Y=3.3,H=[],I=[],W=[],z=[],G=[],D=[],F=[],L=[],X=[],ae=[],Ae=[],U=K=>new He().setHSL([.93,.52,.08,.6,.8,0,.45,.13][K%8],.92,.55),ke=(K,Ee,Te,N,q,ie)=>{let ye=Math.cos(q),Ne=Math.sin(q);for(let We=-2;We<=2;We++)for(let Se=-1;Se<=1;Se++){let ot=We*Te/4,Je=Se*N/2;if(i.dist(K+ot*Ne+Je*ye,Ee+ot*ye-Je*Ne)<o+ie)return!1}let Ue=Math.hypot(Te,N)*.5;for(let We of Ae)if(Math.hypot(We[0]-K,We[1]-Ee)<(We[2]+Ue)*.74)return!1;return Ae.push([K,Ee,Ue]),!0},we=(K,Ee,Te,N,q,ie,ye)=>{let Ne=Math.cos(Te),Ue=Math.sin(Te),We=a(),Se=ye?[0,0,1,2,3,4,4][Math.floor(a()*7)]:[1,2,2,3,0][Math.floor(a()*5)],ot=(mt,nt)=>{let gt=(nt-ie/2)*N;return[K+gt*Ne+mt*Ue,Ee-gt*Ue+mt*Ne]},Je=(mt,nt,gt,Xt,nn,wn,ln=Se,$n=0)=>{let Fi=ot(mt,nt);H.push({x:Fi[0],y:gt+nn/2,z:Fi[1],ry:Te,s:bn(wn,nn,Xt),t:[ln,gt,We,$n]})},Ve=(mt,nt,gt,Xt,nn,wn,ln=0)=>{let $n=ot(mt,nt);W.push({x:$n[0],y:gt+nn/2,z:$n[1],ry:Te,s:bn(wn,nn,Xt),c:new He().setScalar([.16,.09,.24][ln])})},xt=(mt,nt,gt,Xt,nn)=>{Ve(mt,nt,gt-.25,Xt+.7,.95,nn+.7,ye?2:0);let wn=1+Math.floor(a()*3);for(let ln=0;ln<wn;ln++)Ve(mt+(a()-.5)*Xt*.6,nt+(a()-.5)*nn*.6,gt+.6,2+a()*3.5,1.2+a()*2,2+a()*2.5,1);if(a()<(ye?.4:.15)){let ln=ot(mt+(a()-.5)*Xt*.5,nt+(a()-.5)*nn*.4);D.push({x:ln[0],y:gt+.6,z:ln[1],s:1+a()*.35})}if(gt>36&&a()<.6){let ln=ot(mt,nt),$n=6+a()*12;F.push({x:ln[0],y:gt+$n/2,z:ln[1],s:bn(1,$n,1)}),X.push({x:ln[0],y:gt+$n,z:ln[1],s:3.4,c:[1.5,.1,.05]})}},qt=a(),Cn=ye?1:1.5;if(ye&&qt<.36){let mt=4+Math.floor(a()*4),nt=4.6+mt*Y;Je(0,ie/2,0,q,nt,ie,Se===2?0:Se,1),xt(0,ie/2,nt,q,ie),a()<.5&&Je(q*.12,ie*.62,nt,q*.55,Y*2,ie*.55,1)}else if(qt<.62){let mt=4.6+(1+Math.floor(a()*3))*Y,nt=Math.round((22+a()*a()*52)*Cn/Y)*Y;Je(0,ie/2,0,q,mt,ie,Se,ye?1:0),Ve(0,ie/2,mt-.3,q+.8,.8,ie+.8,2);let gt=.58+a()*.2;Je((a()-.5)*q*.2,ie*.56,mt,q*gt,nt,ie*gt,Se===0?1:Se),xt(0,ie*.56,mt+nt,q*gt*.98,ie*gt*.98)}else if(qt<.84){let mt=0,nt=q,gt=ie,Xt=4.6+Math.round((12+a()*18)*Cn/Y)*Y,nn=2+Math.floor(a()*2);for(let wn=0;wn<nn;wn++)Je(0,ie/2,mt,nt,Xt,gt,Se,ye&&!wn?1:0),mt+=Xt,wn<nn-1&&(Ve(0,ie/2,mt-.2,nt+.5,.7,gt+.5,2),nt*=.76,gt*=.76,Xt=Math.round((8+a()*14)*Cn/Y)*Y);xt(0,ie/2,mt,nt,gt)}else if(qt<.93||ye){let mt=4.6+Math.round((14+a()*22)*Cn/Y)*Y,nt=4.6+Math.round((24+a()*34)*Cn/Y)*Y;Je(-q*.26,ie*.5,0,q*.48,mt,ie,Se,ye?1:0),Je(q*.24,ie*.56,0,q*.52,nt,ie*.88,(Se+1)%4,ye?1:0),xt(-q*.26,ie*.5,mt,q*.48,ie),xt(q*.24,ie*.56,nt,q*.52,ie*.88)}else{let mt=Math.round((40+a()*60)/Y)*Y,nt=ot(0,ie/2),gt=Math.min(q,ie);I.push({x:nt[0],y:mt/2,z:nt[1],ry:Te,s:bn(gt,mt,gt),t:[a()<.5?2:1,0,We,0]}),F.push({x:nt[0],y:mt+6,z:nt[1],s:bn(1.6,12,1.6)}),X.push({x:nt[0],y:mt+12,z:nt[1],s:3.4,c:[1.5,.1,.05]})}if(!ye)return;Ve(0,-.25,4.45,q+.3,.35,1.1,2);let ph=H[H.length-1],qs=Math.max(2,Math.round(q/6)),So=q/qs;for(let mt=0;mt<qs;mt++)if(a()<.5){let nt=ot(-q/2+(mt+.5)*So,-.75);G.push({x:nt[0],y:3.35,z:nt[1],ry:Te+(N>0?Math.PI:0),s:bn(1.5,.8,So*.82),c:new He([8133656,1919546,2111070,9071136,5593180][Math.floor(a()*5)])})}if(n.lvl>0){if(Se===4||Se===0){for(let nt=0;nt<4;nt++)for(let gt=0;gt<Math.round(q/4.6);gt++)if(a()<(Se===4?.72:.16)){let Xt=ot(-q/2+(gt+.5)*q/Math.round(q/4.6),-.5);z.push({x:Xt[0],y:4.6+nt*Y+.05,z:Xt[1],ry:Te})}}if(Se===3||Se===1)for(let nt=0;nt<=qs;nt++)Ve(-q/2+nt*So,-.1,4.8,.35,Y*4-.6,.5,2);if(Se===0)for(let nt=1;nt<4;nt++)Ve(0,-.06,4.6+nt*Y+.55,q+.1,.16,.42,2);for(let nt=0;nt<4;nt++)Ve((a()-.5)*q*.9,-.25,4.6+Math.floor(a()*4)*Y+.75,.95,.62,.5,0)}if(a()<.72){let mt=(a()-.5)*q*.7,nt=ot(mt,-1.15),gt=U(Math.floor(a()*8)),Xt=1.7+a()*.5,nn=1+Math.floor(a()*3),wn=6.4+a()*2,ln=Math.floor(a()*8);W.push({x:nt[0],y:wn+Xt*nn/2,z:nt[1],ry:Te,s:bn(1.9,Xt*nn+.35,.24),c:new He(.035,.035,.04)});let $n=ot(mt,-.3);W.push({x:$n[0],y:wn+Xt*nn+.1,z:$n[1],ry:Te,s:bn(1.2,.09,.09),c:new He(.1,.1,.1)});for(let Fi=0;Fi<nn;Fi++)for(let ns of[1,-1])L.push({x:nt[0]+Ue*ns*.14,y:wn+Xt*(Fi+.5),z:nt[1]+Ne*ns*.14,ry:Te+(ns<0?Math.PI:0),s:bn(1.6,1.6,1),c:gt,t:[(ln+Fi*3)%8,0,0,0]});X.push({x:nt[0],y:wn+Xt*nn/2,z:nt[1],s:Xt*nn*1.7+2.5,c:[gt.r*.34,gt.g*.34,gt.b*.34]})}if(a()<.16){let mt=ot(0,.4),nt=U(Math.floor(a()*8)),gt=9.5+a()*4;L.push({x:mt[0]-Ne*N*.9,y:gt,z:mt[1]+Ue*N*.9,ry:Te-N*Math.PI/2,s:bn(4.6,4.6,1),c:nt,t:[Math.floor(a()*8),0,0,0]}),X.push({x:mt[0]-Ne*N*1.2,y:gt,z:mt[1]+Ue*N*1.2,s:13,c:[nt.r*.4,nt.g*.4,nt.b*.4]})}};for(let K of[1,-1])for(let Ee=0;Ee<i.L;){let Te=15+a()*13,N=g(Ee+Te/2),q=!1;if(!ne(Ee,K,4)&&!ne(Ee+Te,K,4)){let ie=14+a()*8,ye=f(N,K*(o+te(N,K)+4.6+ie/2));ke(ye[0],ye[2],Te,ie,m(N),3.6)&&(we(ye[0],ye[2],m(N),K,Te-.25,ie,!0),q=!0)}Ee+=q?Te:5}for(let K=0;K<1e3;K++){let Ee=b+(a()-.5)*1500,Te=x+(a()-.5)*1700;if(i.dist(Ee,Te)<36)continue;let N=22+a()*20,q=20+a()*18,ie=Math.round(a()*4)*.785;ke(Ee,Te,N,q,ie,20)&&we(Ee,Te,ie,1,N,q,!1)}let be="attribute vec4 aT; varying vec3 vO; varying vec3 vNO; flat varying vec3 vSc; flat varying vec4 vT; varying vec3 vLv;",ee="varying vec3 vO; varying vec3 vNO; flat varying vec3 vSc; flat varying vec4 vT; varying vec3 vLv; uniform sampler2D tI;",Le=K=>Ut({color:16777215,roughness:.6,metalness:0},{pv:be,u:{tI:{value:C}},v:"vO=position; vNO=normal; vT=aT; { vec3 a0=instanceMatrix[0].xyz,a1=instanceMatrix[1].xyz,a2=instanceMatrix[2].xyz; vSc=vec3(length(a0),length(a1),length(a2)); vec3 wv=(instanceMatrix*vec4(position,1.)).xyz-cameraPosition; vLv=vec3(dot(wv,a0)/vSc.x,wv.y,dot(wv,a2)/vSc.z); }",pf:ee+`
      vec3 room(vec2 p,vec3 sz,vec3 rd,float h,float shop){ rd.z=max(rd.z,.02); vec3 inv=1./(rd+vec3(1e-4)); float tx=((rd.x>0.?sz.x:0.)-p.x)*inv.x,ty=((rd.y>0.?sz.y:0.)-p.y)*inv.y,tz=sz.z*inv.z; float t=min(tx,min(ty,tz)); vec3 q=vec3(p,0.)+rd*t;
        vec3 wc=mix(.46,.42,shop)+.11*cos(6.283*(h*3.+vec3(0.,.25,.5))); vec3 c; float dz=q.z/sz.z;
        if(shop>.5){ /* sklep: ciemniejsze wnetrze, polki z drobnym towarem albo wieszaki, manekiny przy szybie, swiatlo z gory */
          float kind=fract(h*7.7); vec3 base=mix(vec3(.10,.085,.07),vec3(.13,.13,.14),step(.5,fract(h*3.3)));
          if(t==tz){ float ny=kind<.6?2.3:1.05; vec2 u=vec2(q.x*(kind<.6?6.5:11.),q.y*ny),b=floor(u),f=fract(u); float r=h21(b+h*77.),r4=fract(r*13.); float on=step(f.y,.30+.55*r4)*step(.10,f.x)*step(.12,r)*step(q.y,2.6); vec3 it=mix(vec3(.30,.27,.24)*(.3+r4),.5+.5*cos(6.283*(r*2.+vec3(0.,.33,.67))),.38)*(.25+.75*fract(r*9.)); float fa=clamp(1.6-length(fwidth(u))*2.2,0.,1.); c=mix(base*.55,mix(base*1.2,it,fa),mix(.45,on,fa)); c*=mix(1.,.35,step(.95,f.y)); c*=.45+1.1*exp(-3.*(1.-f.y)); }
          else if(t==ty) c=rd.y>0.?base*.5+4.5*smoothstep(.16,.07,length(fract(vec2(q.x,q.z)*vec2(.6,.7))-.5)):base*.8; else { c=base*(.6+.5*step(.5,fract(q.z*2.))); }
          c*=1.-.45*dz; vec2 m=p+rd.xy*(.85/rd.z); if(m.x>.3&&m.x<sz.x-.3&&m.y<sz.y){ float cx=floor(m.x/1.7),r5=h11(cx+h*51.); vec2 w=vec2(m.x-(cx+.5+.4*(r5-.5))*1.7,m.y-.45); float bw=.23-.07*smoothstep(.0,.9,w.y)+.05*smoothstep(.75,1.1,w.y); float bd=step(abs(w.x),bw)*step(w.y,1.32)*step(0.,w.y)+step(length((w-vec2(0.,1.53))*vec2(1.25,1.)),.13); if(r5>.42) c=mix(c,(kind<.6?vec3(.05):.5+.5*cos(6.283*(r5*5.+vec3(0.,.3,.6))))*(.10+.30*smoothstep(-.25,.25,w.x)),min(bd,1.)); }
          return c*(.45+.75*smoothstep(0.,sz.y,q.y))*1.5; }
        if(t==tz){ c=wc*.9; float s1=step(.5,fract(q.y*mix(.7,1.6,shop))); vec2 b=floor(vec2(q.x*mix(.9,2.6,shop),q.y*mix(.7,1.6,shop))); float r=h21(b+h*77.); c=mix(c,(.40+.38*cos(6.283*(r+vec3(0.,.33,.67))))*(.35+.9*fract(r*9.)),step(.35,r)*mix(.45,.85,shop)*step(q.y,sz.y*.78)*mix(1.,.55+.45*s1,.6)); }
        else if(t==ty) c=rd.y>0.?vec3(.95)+1.6*smoothstep(.35,.15,abs(fract(q.z*.5+.1)-.5))*step(abs(q.x/sz.x-.5),.3):vec3(.22,.17,.13); else c=wc*.7;
        return c*(1.-.45*dz)*(.55+.45*smoothstep(0.,sz.y,q.y)+.25*shop); }`,map:`vec3 bEm=vec3(0.); float bR=.75; vec3 bW=vec3(.03);
      { vec3 an=abs(vNO); vec3 ps=vO*vSc; float Y=ps.y+.5*vSc.y,Ya=Y+vT.y,sd=vT.z,st=vT.x; 
        ${K?"float half1=1.5708*vSc.x*.5*2.; float ux=(atan(vO.x,vO.z)+3.14159)*vSc.x*.5; float wdt=3.14159*vSc.x; vec3 rn=normalize(vec3(vNO.x,0.,vNO.z)+1e-5); vec3 rd=normalize(vec3(dot(vLv,vec3(rn.z,0.,-rn.x)),vLv.y,-dot(vLv,rn)));":"bool sx=an.x>.5; float wdt=sx?vSc.z:vSc.x; float ux=(sx?ps.z:ps.x)+wdt*.5; vec3 rd=normalize(sx?vec3(vLv.z,vLv.y,-vLv.x*sign(vNO.x)):vec3(vLv.x,vLv.y,-vLv.z*sign(vNO.z)));"}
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
          if(inx>.5&&Y<3.45){ if(bh<.62){ float mull=step(abs(mod(bx-.3,(bw-.6)/3.)-.02),.05)+step(abs(Y-2.75),.045)+step(Y,.42); if(mull<.5){ ${n.lvl>0?"e=room(vec2(bx,Y),vec3(bw,3.45,4.6),rd,bs,1.)*sc*1.5;":"e=sc*(.35+.5*smoothstep(3.2,1.,Y))*(.5+.8*texture2D(uNoise,vec2(ux,Y)/3.).g)*(.6+.5*step(.4,fract(Y*1.5)));"} e*=.55+.6*smoothstep(3.45,2.,Y); col=vec3(.012); bR=.05; { /* odbicie ulicy w szybie */ float fz=.04+.5*pow(1.-clamp(rd.z,0.,1.),4.); e+=nc*fz*(.25+.75*texture2D(uNoise,vec2(ux*.21+rd.x*.8,Y*.09+rd.y)).g); } } else { col=vec3(.03); } }
            else if(bh<.82){ float rb=.5+.5*sin(Y*42.); float rf=clamp(1.3-px.y*18.,0.,1.); col=mix(vec3(.13,.135,.14),.5+.4*cos(6.283*(bs+vec3(0.,.33,.67))),.12)*mix(.75,.45+.6*rb,rf)*(.6+.6*dirt); bR=.45; }
            else { float dr=step(abs(bx-bw*.5),1.1)*step(Y,2.7); col=mix(stone*.8,vec3(.03,.022,.018),dr); float lp=exp(-8.*length(vec2(abs(bx-bw*.5)-1.55,(Y-2.1)*.7))); e+=vec3(1.,.72,.42)*lp*1.6; } }
          if(Y>3.5&&Y<4.4&&inx>.5&&bh<.70){ vec3 pc=.55+.45*cos(6.283*(fract(bh*131.)+vec3(0.,.35,.65))); col=pc*.10; vec2 iq=vec2((bx-bw*.5)/.80,(Y-3.95)/.80); float k=floor(iq.x+.5); float dk=abs(iq.x); if(dk>.75&&dk<1.9){ float lnz=abs(fract((abs(iq.x)+abs(iq.y)*.6)*3.2)-.5); e+=pc*smoothstep(.18,.32,lnz)*step(abs(iq.y),.30)*1.5; } if(abs(k)<.5){ vec2 iu=vec2(iq.x-k+.5,iq.y+.5); float slot=mod(floor(bh*97.)+abs(k)*3.,8.); vec2 cu=(vec2(mod(slot,4.),1.-floor(slot/4.))+clamp(iu,.02,.98))*vec2(.25,.5); float a=textureGrad(tI,cu,vec2(px.x*.3,0.),vec2(0.,px.y*.6)).r; e+=mix(pc,vec3(1.),.35)*a*2.6; } float ed=min(min(Y-3.5,4.4-Y),min(bx-.3,bw-.3-bx)); e+=pc*(.16+1.6*smoothstep(.09,.03,abs(ed-.07))); }
        }
        // neony na krawedziach
        float ex=min(ux,wdt-ux); ${K?"":"e+=nc*smoothstep(.20,.06,ex)*3.6*step(.80,r2)*step(4.6,Ya);"} float tp=vSc.y-Y; e+=nc.gbr*smoothstep(.32,.10,tp)*3.6*step(.74,r3)*step(12.,Ya); float led=smoothstep(.16,.04,abs(Y-4.72)); e+=nc*led*grd*4.*step(.45,r1);
        if(an.y>.5){ col=vec3(.05); e=vec3(0.); bR=.9; }
        // swiatlo ulicy na scianach: ciepla lampa przy ziemi, lekka poswiata neonow
        float pl=.55+.45*sin(ux*.35+sd*20.); e+=col*(vec3(1.,.70,.42)*1.25*exp(-Ya*.105)*pl+nc*.34*exp(-Ya*.16)+vec3(.115,.085,.150)*(.5+.5*an.x)); 
        diffuseColor.rgb=col; bEm=e; }`,rough:"roughnessFactor=bR;",emi:"totalEmissiveRadiance+=bEm;"});d(v(new mn(1,1,1),Le(!1),H,{cast:!1,recv:!1,cell:200})),I.length&&d(v(new In(.5,.5,1,28,1),Le(!0),I,{cast:!1,recv:!1,whole:!0})),h.buildings=H.length+I.length;let pe="{ outgoingLight+=diffuseColor.rgb*(vec3(1.,.70,.42)*1.1*exp(-wPos.y*.105)+vec3(.12,.09,.155)); }",ue=Ut({color:16777215,roughness:.75},{dull:!0,end:pe});u(v(new mn(1,1,1),ue,W,{cast:!1,recv:!1,cell:330})),z.length&&u(v(dn([Jt(1.25,.14,3.1,0,-.03,0),Jt(.05,.95,3.1,-.6,.5,0),Jt(.05,.95,3.1,.6,.5,0),Jt(1.2,.95,.05,0,.5,1.52),Jt(1.2,.95,.05,0,.5,-1.52)]),Ut({color:3816256,roughness:.6},{dull:!0,end:pe}),z,{cast:!1,recv:!1,far:380,cell:300}));{let K=new Mt,Ee=[0,1,-.5,0,1,.5,1,0,-.5,1,0,.5,1,-.22,-.5,1,-.22,.5];K.setAttribute("position",new ft(new Float32Array(Ee),3)),K.setAttribute("uv",new ft(new Float32Array([0,1,1,1,0,.2,1,.2,0,0,1,0]),2)),K.setIndex([0,1,2,2,1,3,2,3,4,4,3,5]),K.computeVertexNormals(),G.length&&u(v(K,Ut({color:16777215,roughness:.85,side:2},{dull:!0,pv:"varying vec2 vR;",v0:"vR=uv;",pf:"varying vec2 vR;",map:"diffuseColor.rgb*=mix(1.,2.6,step(.5,fract(vR.x*6.)));",end:pe}),G,{cast:!1,recv:!1,cell:500}))}{let K=[];for(let N of[-1,1])for(let q of[-1,1])K.push(Jt(.14,1.8,.14,N*.9,.9,q*.9));let Ee=new In(1.35,1.35,2.6,14);Ee.translate(0,3.1,0);let Te=new jo(1.5,1,14);Te.translate(0,4.9,0),D.length&&u(v(dn([...K,Ee,Te]),Ut({color:4863270,roughness:.9},{dull:!0,end:pe}),D,{cast:!1,recv:!1,cell:900})),F.length&&u(v(new In(.07,.16,1,6),ue,F,{cast:!1,recv:!1,cell:900}))}let A=[],E=[];for(let K=0;K*36<i.L-18;K++){let Ee=K*36,Te=g(Ee),N=K%2?-1:1,q=i.at(Ee,0),ie=N*(o+te(Te,N)+.9),ye=q.x+q.tz*ie,Ne=q.z-q.tx*ie;A.push({x:ye,y:0,z:Ne,ry:Math.atan2(q.tx,q.tz)+(N>0?0:Math.PI)});let Ue=q.x+q.tz*(N*(o-1.2)),We=q.z-q.tx*(N*(o-1.2));E.push({x:Ue,y:8.35,z:We,s:5.5,c:[2.6,1.75,.95]})}let $=dn([(()=>{let K=new In(.07,.13,8.4,8);return K.translate(0,4.2,0),K})(),Jt(3.4,.09,.09,-1.7,8.45,0),Jt(.95,.12,.3,-3.4,8.45,0)]);d(v($,Ut({color:3356219,metalness:.6,roughness:.5}),A,{cast:!1}));let _e=Jt(.8,.03,.24,-3.4,8.375,0),ge=new Vt({color:new He(9,6.4,3.6)});d(v(_e,ge,A,{cast:!1})),J(E),h.lampP=E.map(K=>[K.x,K.y,K.z]);{let K=[],Ee=[];for(let Te=70;Te<i.L-60;Te+=128){let N=g(Te);if(ne(Te,1,3)||ne(Te,-1,3))continue;let q=U(Math.floor(Te/128)*3),ie=null,ye=o+1.5+3.8;for(let Ne=0;Ne<=22;Ne++){let Ue=Ne/22*2-1,We=f(N,Ue*ye,8.6-1.5*(1-Ue*Ue));K.push({x:We[0],y:We[1]-.12,z:We[2],s:1,c:Ne%2?new He(1,.74,.42):q}),ie&&Ee.push(new Ci(new Kr(bn(...ie),bn(...We)),1,.018,3)),ie=We}}if(Ee.length){let Te=new et(dn(Ee),Ut({color:657931}));Te.frustumCulled=!1,s.add(Te),u(v(new $r(.085,n.lvl>1?1:0),new Vt({color:new He(5.5,5.5,5.5)}),K,{cast:!1,recv:!1,cell:500}))}}let ze=Mn(new Ct({uniforms:{...Ge,t:{value:C}},side:0,depthWrite:!1,vertexShader:"attribute vec4 aT; varying vec2 vU; varying vec3 vC; varying float vS; void main(){ vS=aT.x; vU=(vec2(mod(aT.x,4.),1.-floor(aT.x/4.))+uv)*vec2(.25,.5); vC=instanceColor; gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.); }",fragmentShader:"uniform sampler2D t; uniform float uTime; varying vec2 vU; varying vec3 vC; varying float vS; void main(){ vec4 a=texture2D(t,vU); float fl=.88+.12*sin(uTime*31.+vS*9.)*step(6.5,vS); gl_FragColor=vec4((vC*5.+smoothstep(.8,1.,a.r*a.a)*3.5)*a.r*a.a*fl,1.); }"}),!0);d(v(new $t(1,1),ze,L,{cast:!1,recv:!1,cell:500})),J(X);{let K=[],Te=[-150,215],N=[];for(let Ue of Te){K.push(Jt(1500,1.3,11,b,11.5,Ue)),K.push(Jt(1500,1,.25,b,11.5+1.1,Ue-5.4)),K.push(Jt(1500,1,.25,b,11.5+1.1,Ue+5.4));for(let We=-600;We<900;We+=44)i.dist(We,Ue)>o+5&&i.dist(We,Ue+4)>o+4&&i.dist(We,Ue-4)>o+4&&K.push(Jt(2.2,11.5,2.2,We,11.5/2,Ue))}let q=new et(dn(K),Ut({color:3882050,roughness:.8}));d(q),q.frustumCulled=!1,s.add(q);let ie=[];for(let Ue of Te)for(let We=0;We<4;We++){let Se=new $t(1500,.32);Se.translate(b,11.5+1.35+We%2*.35,Ue+(We<2?-2.6-We:2.6+We-2)),Se.deleteAttribute("normal");let ot=new Float32Array(12);for(let Je=0;Je<4;Je++)ot.set(We<2?[1,.1,.05]:[1,.85,.62],Je*3);Se.setAttribute("color",new ft(ot,3)),ie.push(Se)}let ye=Mn(new Ct({uniforms:{...Ge},vertexColors:!0,side:2,depthWrite:!1,vertexShader:"varying vec3 vC; varying vec3 vW; void main(){vC=color; vW=position; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:"uniform float uTime; uniform sampler2D uNoise; varying vec3 vC; varying vec3 vW; void main(){ float d=vC.g>.5?1.:-1.; float n=texture2D(uNoise,vec2((vW.x*d+uTime*34.)/420.,vW.z*.13+vW.y*.31)).b; float a=smoothstep(.47,.72,n); gl_FragColor=vec4(vC*(.25+a*5.),1.); }"}),!0),Ne=new et(dn(ie),ye);Ne.frustumCulled=!1,d(Ne),s.add(Ne)}let Be=[],xe=fn(128,128,K=>{K.fillStyle="#000",K.fillRect(0,0,128,128),K.fillStyle="#fff",K.beginPath(),K.moveTo(28,16),K.lineTo(76,64),K.lineTo(28,112),K.lineTo(56,112),K.lineTo(104,64),K.lineTo(56,16),K.fill()});for(let K=0;K<r;K+=2){let Ee=i.wide[K];if(Math.abs(Ee)>.013){let Te=Ee>0?-1:1,N=f(K,Te*(o+te(K,Te)+.05),1.75);Be.push({x:N[0],y:N[1],z:N[2],ry:m(K)-Te*Math.PI/2,s:bn(Te>0?1:-1,1,1)})}}if(Be.length){let K=new Vt({map:xe,color:new He(5,2.1,.25),side:2});d(v(new $t(1.25,1.1),K,Be,{cast:!1}))}}if(c){let C=[[0,0],[-.03,.03],[-.085,.05],[-.085,.1],[-.03,.12],[-.02,.155],[-.03,.19],[-.085,.21],[-.085,.26],[-.03,.28],[0,.31]],Y=Ut({...Q,side:2},{pv:"varying vec2 vR;",v0:"vR=uv;",pf:"varying vec2 vR;",map:"float n=texture2D(uNoise,vR/vec2(9.,1.7)).g; float sm=step(fract(vR.x/4.),.012); diffuseColor.rgb*=(.50+.7*n)*(1.-.5*sm); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.20,.10,.05),smoothstep(.62,.8,n)*.5);",rough:"roughnessFactor=mix(.40,.66,n);"});oe(X=>se(X,C.map(ae=>[ae[0],ae[1]+.4]),(ae,Ae)=>[ae,Ae/10],Y));let H=[],I=[];for(let X=0;X<r;X++)for(let ae of[1,-1]){let Ae=f(X,ae*(o+te(X,ae)+.05));if(H.push({x:Ae[0],y:Ae[1],z:Ae[2],ry:m(X)+(ae>0?0:Math.PI)}),X%8===0){let U=f(X,ae*(o+te(X,ae)+.42));I.push({x:U[0],y:U[1],z:U[2],ry:m(X)})}}d(v(Jt(.1,.8,.13,.03,.36,0),Ut({color:7172726,metalness:.7,roughness:.55}),H,{cast:!1,far:320})),d(v(dn([Jt(.11,1.05,.07,0,.52,0)]),Ut({color:13224130,roughness:.6},{pv:"varying float vY;",v0:"vY=position.y;",pf:"varying float vY;",map:"diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.02),vec3(.55,.05,.03),step(abs(vY-.86),.05)),step(.76,vY)*step(vY,.96));"}),I,{cast:!1,far:420}));let[W]=[k],z=new $r(1,n.lvl>1?9:3);z.deleteAttribute("uv"),z.deleteAttribute("normal"),z=Um(z,.001);{let X=z.attributes.position,ae=ri(31),Ae=[];for(let U=0;U<17;U++){let ke=ae()*2-1,we=ae()*6.283,be=Math.sqrt(1-ke*ke);Ae.push([Math.cos(we)*be,ke,Math.sin(we)*be,.66+.3*ae()])}for(let U=0;U<X.count;U++){let ke=X.getX(U),we=X.getY(U),be=X.getZ(U),ee=0;for(let pe of Ae){let ue=ke*pe[0]+we*pe[1]+be*pe[2];ue>.05&&(ee+=Math.pow(ue/pe[3],22))}let Le=Math.pow(ee+1e-6,-1/22);Le=Math.min(Le,1.35)+.03*Math.sin(ke*9+be*7+2*Math.sin(we*6))+.022*Math.abs(Math.sin(ke*17-we*21+be*5)),X.setXYZ(U,ke*Le*1.25,we*Le*.85,be*Le*1.1)}z.computeVertexNormals()}let G=Ut({map:W,roughness:1,color:16777215},{map:"vec3 w3=normalize((vec4(normalize(vNormal),0.)*viewMatrix).xyz); vec3 ww=abs(w3); ww/=ww.x+ww.y+ww.z; vec3 c=texture2D(map,wPos.yz/1.7).rgb*ww.x+texture2D(map,wPos.xz/1.7).rgb*ww.y+texture2D(map,wPos.xy/1.7).rgb*ww.z; diffuseColor.rgb=c*vec3(.60,.57,.53)*(.55+.6*texture2D(uNoise,wPos.xz/5.+wPos.y*.2).g); diffuseColor.rgb*=.6+.4*w3.y;",nrm:n.lvl>1?"{ vec3 wn=normalize((vec4(normal,0.)*viewMatrix).xyz); vec3 g3=vec3(0.); for(int i=0;i<2;i++){ float sc=i==0?2.9:.8; vec2 u1=(wPos.xy+wPos.z*.37)/sc,u2=(wPos.zy+wPos.x*.41)/sc; g3+=vec3(texture2D(uNoise,u1).b-texture2D(uNoise,u1+.03).b,texture2D(uNoise,u2).g-texture2D(uNoise,u2+.03).g,texture2D(uNoise,u2).b-texture2D(uNoise,u2+.03).b)*(i==0?1.9:1.2); } wn=normalize(wn+g3); normal=normalize((viewMatrix*vec4(wn,0.)).xyz); }":""}),D=[];for(let X=0;X<n.rocks;X++){let ae=a()*i.L,Ae=a()<.5?1:-1,U=g(ae),ke=1.1+a()*a()*34,we=f(U,Ae*(o+te(U,Ae)+ke));if(i.dist(we[0],we[2])<o+4)continue;let be=(a()<.8?.22+a()*.5:.8+a()*2.4)*(ke<1.5?.8:1);D.push({x:we[0],y:(ke<5?f(U,0)[1]-.05:R(we[0],we[2]).h)+be*.12,z:we[2],ry:a()*6,rx:a()*.5,s:bn(be*(1+a()*.6),be*(.6+a()*.5),be)})}d(v(z,G,D));let F=[[60,150,1],[430,510,-1],[900,980,1],[1400,1480,-1],[1950,2040,1],[ve-90,ve-10,-1]],L=[];for(let[X,ae,Ae]of F){Z.push({a:X,b:ae,side:Ae});for(let we=0;we<3;we++){let be=[];for(let Le=g(X);Le<=g(ae);Le+=2){let pe=Ae*(o+te(Le,Ae)+2.6+we*1.1),ue=f(Le,pe),A=R(ue[0],ue[2]).h;be.push([[ue[0],A+.1+we*.25,ue[2]],[ue[0],A+1.75+we*.25,ue[2]]])}let ee=new et(Kn(be,(Le,pe)=>[Le*i.ds*2/.9+we*9.1,we+pe*.999+5e-4],!1),De);ee.receiveShadow=!0,ee.castShadow=!0,d(ee),s.add(ee)}let U=[];for(let we=g(X);we<=g(ae);we+=1){let be=f(we,Ae*(o+te(we,Ae)+1.4)),ee=be[1]+1.75;U.push([[be[0],ee,be[2]],[be[0],ee+.09,be[2]]]),we%2&&L.push({x:be[0],y:be[1]+1.25,z:be[2]})}let ke=new et(Kn(U,(we,be)=>[we*i.ds,be],!1),Ut({side:2},{pv:"varying vec2 vR;",v0:"vR=uv;",pf:"varying vec2 vR;",map:"diffuseColor.rgb=mix(vec3(.5,.03,.02),vec3(.6),step(.5,fract(vR.x*1.6+vR.y*.3)));"}));d(ke),s.add(ke)}v(new In(.03,.03,1.3,5),Ut({color:4865068,roughness:1}),L)}return h}var of=(i,e)=>1.1912-.1943*e-.0186*e*e+i*i*(-.051-.0863*e+.0798*e*e),n2={X:.68,S0:.35,S1:1.41,K:.04,LF:.045,PV:.075,PS:.01,JS:.6,z0:1.69,SL:1.026},Yc=17,zs=9,Di=10,i2=[Yc,Yc,zs,zs,zs,zs,zs],s2=4,r2=i=>1.625-.37*i*i,o2=(i,e,t)=>{for(let n=0;n<t-1;n++)for(let s=0;s<4;s++){let r=e+n*4+s,o=e+n*4+(s+1)%4;i.push(r,r+4,o,o,r+4,o+4)}for(let n of[0,t-1]){let s=e+n*4;i.push(s,s+1,s+2,s,s+2,s+3)}},Kc=class{constructor(){this.t=0,this.T=1.2,this.C=1.9,this.gap=.7,this.n=1,this.on=!1,this.x=0,this.dx=0;let e=this.g=new Mt,t=[],n=0;for(let r of i2)o2(t,n,r),n+=r*4;for(let r=0;r<s2;r++){for(let o=0;o<Di;o++){let a=(o+1)%Di;t.push(n+o,n+a,n+Di+o,n+a,n+Di+a,n+Di+o,n+Di+o,n+Di+a,n+2*Di)}n+=2*Di+1}this.p=new Float32Array(n*3),e.setAttribute("position",new ft(this.p,3).setUsage(un)),e.setIndex(t);let s=(r,o)=>Rn(new Wt({color:r,roughness:o,metalness:.2,side:2}),{mask:0});this.m=new et(e,s(723725,.42)),this.m.matrixAutoUpdate=!1,this.m.frustumCulled=!1;{let r=[],o=[];for(let c=0;c<=34;c++){let h=ct(-1.02,1.02,c/34),u=r2(h),d=Pe((Math.abs(h)-.3)/.62,0,1),f=.125*d*d*(3-2*d);for(let[g,m]of[[u-.012,-.1],[u-.012,-.001],[u+.004,.003],[u+.03,-.006],[u+.17,-.012]])r.push(h,of(Pe(h,-.8,.8),g)+m-f,g)}for(let c=0;c<34;c++)for(let h=0;h<4;h++){let u=c*5+h;o.push(u,u+5,u+1,u+1,u+5,u+6)}let l=new Mt;l.setAttribute("position",new _t(r,3)),l.setIndex(o),l.computeVertexNormals(),this.cowl=new et(l,s(1513243,.8)),this.cowl.matrixAutoUpdate=!1,this.cowl.frustumCulled=!1}this.H=new dt,this.E=new V,this.P=new vt(-1,1,1,0),this.inv=new Ye,this.a=new V,this.shape()}step(e,t,n){let s=t>.05;if(s||this.t>0){if(this.on=!0,this.t+=e,this.t>=this.C){this.t=s?this.t-this.C:0,this.n=(this.n+1)%64,this.gap=this.C-this.T;let a=Pe(n/65,0,1);this.T=t>.6?ct(1.25,1.05,a):ct(1.5,1.3,a),this.C=this.T+(t>.6?ct(.95,.75,a):ct(2.6,1.9,a)),this.t>this.C&&(this.t=0)}}else this.on=!1;let r=this.t<this.T?this.t/this.T:0,o=.5-.5*Math.cos(r*6.28318);this.dx=e>0?Math.abs(o-this.x)/e:0,o!==this.x&&(this.x=o,this.shape())}shape(){let e=n2,t=this.p,n=ct(-e.X,e.X,this.x),s=e.LF*(n/e.X)**2,r=e.S0+s,o=e.S1+s,a=e.JS+s,l=m=>n*(1+e.K*(e.S1-m)),c=l(a),h=Math.atan(e.K*n),u=e.PV*Math.cos(h),d=e.PV*Math.sin(h),f=0,g=(m,p,v,y,_,S,w,b,x,M)=>{let P=y-p,R=_-v,B=Math.hypot(P,R),O=-R/B,k=P/B;for(let Z=0;Z<m;Z++){let ne=Z/(m-1),te=ct(S,w,ne),Q=ct(b,x,ne);for(let[oe,se]of[[-1,Q],[1,Q],[1,Q+M],[-1,Q+M]]){let de=p+P*ne+O*oe*te,Re=e.z0-(v+R*ne+k*oe*te)/e.SL;t[f++]=de,t[f++]=of(de,Re)+se,t[f++]=Re}}};g(Yc,l(r),r,l(o),o,.0055,.0055,.007,.007,.01),g(Yc,l(r+.1),r+.1,l(o-.1),o-.1,.0085,.0085,.016,.016,.009),g(zs,c-u*1.27,a-d*1.27,c+u*1.27,a+d*1.27,.012,.012,.024,.024,.01);for(let m of[-1,1]){let p=m*e.PV,v=c+m*u,y=a+m*d,_=.5/Math.hypot(v-p,y-e.PS);g(zs,p,e.PS,ct(p,v,_),ct(e.PS,y,_),.0135,.0115,.022,.036,.013),g(zs,ct(p,v,.25),ct(e.PS,y,.25),v,y,.0075,.0075,.033,.034,.008)}for(let[m,p,v,y,_]of[[-e.PV,e.PS,.026,-.03,.04],[e.PV,e.PS,.026,-.03,.04],[c-u,a-d,.015,.022,.047],[c+u,a+d,.015,.022,.047]]){let S=e.z0-p/e.SL,w=of(m,S);for(let[b,x]of[[v,y],[v*.82,_]])for(let M=0;M<Di;M++){let P=M/Di*6.2832;t[f++]=m+Math.cos(P)*b,t[f++]=w+x,t[f++]=S+Math.sin(P)*b}t[f++]=m,t[f++]=w+_+.006,t[f++]=S}this.g.attributes.position.needsUpdate=!0,this.g.computeVertexNormals()}project(e,t){let n=e.matrixWorld.elements,s=this.inv.copy(t).invert(),r=Math.tan(e.fov*Math.PI/360),o=r*e.aspect,a=(d,f)=>this.a.set(n[d]*f,n[d+1]*f,n[d+2]*f).transformDirection(s).toArray(),l=a(0,1),c=a(4,1),h=a(8,-1);this.E.set(n[12],n[13],n[14]).applyMatrix4(s);let u=[0,1,2].map(d=>[2*o*l[d],2*r*c[d],h[d]-o*l[d]-r*c[d]]);this.H.set(...u[0],...u[1],...u[2]),this.P.set(this.on?this.t:-1,this.T,this.gap,this.n)}};function Om(i){let e=new Map,t=new Map,n=i.clone();return zm(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function zm(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)zm(i.children[n],e.children[n],t)}var go=class extends Yi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new df(t)}),this.register(function(t){return new pf(t)}),this.register(function(t){return new mf(t)}),this.register(function(t){return new wf(t)}),this.register(function(t){return new Ef(t)}),this.register(function(t){return new Tf(t)}),this.register(function(t){return new vf(t)}),this.register(function(t){return new xf(t)}),this.register(function(t){return new yf(t)}),this.register(function(t){return new _f(t)}),this.register(function(t){return new ff(t)}),this.register(function(t){return new Mf(t)}),this.register(function(t){return new gf(t)}),this.register(function(t){return new Sf(t)}),this.register(function(t){return new bf(t)}),this.register(function(t){return new hf(t)}),this.register(function(t){return new Zc(t,Tt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Zc(t,Tt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Af(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=ps.extractUrlBase(e);o=ps.resolveURL(c,this.path)}else o=ps.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Jr(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Vm){try{o[Tt.KHR_BINARY_GLTF]=new Rf(e)}catch(u){s&&s(u);return}r=JSON.parse(o[Tt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Uf(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case Tt.KHR_MATERIALS_UNLIT:o[u]=new uf;break;case Tt.KHR_DRACO_MESH_COMPRESSION:o[u]=new Cf(r,this.dracoLoader);break;case Tt.KHR_TEXTURE_TRANSFORM:o[u]=new Pf;break;case Tt.KHR_MESH_QUANTIZATION:o[u]=new If;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function a2(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function en(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var Tt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},hf=class{constructor(e){this.parser=e,this.name=Tt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new He(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],qn);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new hr(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new ua(h),c.distance=u;break;case"spot":c=new cr(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Ji(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},uf=class{constructor(){this.name=Tt.KHR_MATERIALS_UNLIT}getMaterialType(){return Vt}extendParams(e,t,n){let s=[];e.color=new He(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],qn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,rn))}return Promise.all(s)}},ff=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=en(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},df=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return en(this.parser,e,this.name)!==null?Nn:null}extendMaterialParams(e,t){let n=en(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Me(r,r)}return Promise.all(s)}},pf=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return en(this.parser,e,this.name)!==null?Nn:null}extendMaterialParams(e,t){let n=en(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},mf=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return en(this.parser,e,this.name)!==null?Nn:null}extendMaterialParams(e,t){let n=en(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},gf=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return en(this.parser,e,this.name)!==null?Nn:null}extendMaterialParams(e,t){let n=en(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},vf=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_SHEEN}getMaterialType(e){return en(this.parser,e,this.name)!==null?Nn:null}extendMaterialParams(e,t){let n=en(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new He(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],qn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,rn)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},xf=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return en(this.parser,e,this.name)!==null?Nn:null}extendMaterialParams(e,t){let n=en(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},yf=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_VOLUME}getMaterialType(e){return en(this.parser,e,this.name)!==null?Nn:null}extendMaterialParams(e,t){let n=en(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new He().setRGB(r[0],r[1],r[2],qn),Promise.all(s)}},_f=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_IOR}getMaterialType(e){return en(this.parser,e,this.name)!==null?Nn:null}extendMaterialParams(e,t){let n=en(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Mf=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return en(this.parser,e,this.name)!==null?Nn:null}extendMaterialParams(e,t){let n=en(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new He().setRGB(r[0],r[1],r[2],qn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,rn)),Promise.all(s)}},bf=class{constructor(e){this.parser=e,this.name=Tt.EXT_MATERIALS_BUMP}getMaterialType(e){return en(this.parser,e,this.name)!==null?Nn:null}extendMaterialParams(e,t){let n=en(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},Sf=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return en(this.parser,e,this.name)!==null?Nn:null}extendMaterialParams(e,t){let n=en(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},wf=class{constructor(e){this.parser=e,this.name=Tt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Ef=class{constructor(e){this.parser=e,this.name=Tt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},Tf=class{constructor(e){this.parser=e,this.name=Tt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},Zc=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,d=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,d,s.mode,s.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(f),h,u,d,s.mode,s.filter),f})})}else return null}},Af=class{constructor(e){this.name=Tt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==yi.TRIANGLES&&c.mode!==yi.TRIANGLE_STRIP&&c.mode!==yi.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(let g of u){let m=new Ye,p=new V,v=new hn,y=new V(1,1,1),_=new Qn(g.geometry,g.material,d);for(let w=0;w<d;w++)l.TRANSLATION&&p.fromBufferAttribute(l.TRANSLATION,w),l.ROTATION&&v.fromBufferAttribute(l.ROTATION,w),l.SCALE&&y.fromBufferAttribute(l.SCALE,w),_.setMatrixAt(w,m.compose(p,v,y));let S=null;for(let w in l)if(w==="_COLOR_0"){let b=l[w];_.instanceColor=new It(b.array,b.itemSize,b.normalized)}else if(w!=="TRANSLATION"&&w!=="ROTATION"&&w!=="SCALE"){if(S===null){let x=_.geometry;S=new Mt,S.name=x.name;for(let M in x.attributes)S.setAttribute(M,x.attributes[M]);for(let M in x.morphAttributes)S.morphAttributes[M]=x.morphAttributes[M];x.index!==null&&S.setIndex(x.index),S.morphTargetsRelative=x.morphTargetsRelative;for(let M of x.groups)S.addGroup(M.start,M.count,M.materialIndex);x.boundingBox!==null&&(S.boundingBox=x.boundingBox.clone()),x.boundingSphere!==null&&(S.boundingSphere=x.boundingSphere.clone()),S.drawRange.start=x.drawRange.start,S.drawRange.count=x.drawRange.count,S.userData=Object.assign({},x.userData),_.geometry=S}let b=l[w];S.setAttribute(w,new It(b.array,b.itemSize,b.normalized))}Qt.prototype.copy.call(_,g),this.parser.assignFinalMaterial(_),f.push(_)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},Vm="glTF",Pa=12,Bm={JSON:1313821514,BIN:5130562},Rf=class{constructor(e){this.name=Tt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Pa),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Vm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Pa,r=new DataView(e,Pa),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===Bm.JSON){let c=new Uint8Array(e,Pa+o,a);this.content=n.decode(c)}else if(l===Bm.BIN){let c=Pa+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Cf=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Tt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let h in o){let u=Nf[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=Nf[h]||h.toLowerCase();if(o[h]!==void 0){let d=n.accessors[e.attributes[h]],f=mo[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){s.decodeDracoFile(h,function(f){for(let g in f.attributes){let m=f.attributes[g],p=l[g];p!==void 0&&(m.normalized=p)}u(f)},a,c,qn,d)})})}},Pf=class{constructor(){this.name=Tt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},If=class{constructor(){this.name=Tt.KHR_MESH_QUANTIZATION}},$c=class extends Xi{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=s-t,u=(n-t)/h,d=u*u,f=d*u,g=e*c,m=g-c,p=-2*f+3*d,v=f-d,y=1-p,_=v-d+u;for(let S=0;S!==a;S++){let w=o[m+S+a],b=o[m+S+l]*h,x=o[g+S+a],M=o[g+S]*h;r[S]=y*w+_*b+p*x+v*M}return r}},l2=new hn,Lf=class extends $c{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return l2.fromArray(r).normalize().toArray(r),r}},yi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},mo={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},km={9728:Gt,9729:bt,9984:ro,9985:Yl,9986:xa,9987:ni},Hm={33071:ui,33648:Ur,10497:Tn},af={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Nf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Bs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},c2={CUBICSPLINE:void 0,LINEAR:er,STEP:Qs},lf={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function h2(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Wt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ki})),i.DefaultMaterial}function gr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Ji(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function u2(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;o.push(d)}if(s){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;a.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;l.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],d=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function f2(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function d2(i){let e,t=i.extensions&&i.extensions[Tt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+cf(t.attributes):e=i.indices+":"+cf(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+cf(i.targets[n]);return e}function cf(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Df(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function p2(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var m2=new Ye,Uf=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new a2,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?(this.textureLoader=new lr(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new fa(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Jr(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return gr(r,a,s),Ji(a,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,h]of o.children.entries())r(h,a.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Tt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(ps.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=af[s.type],a=mo[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new ft(c,o,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=af[s.type],c=mo[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,m,p;if(f&&f!==u){let v=Math.floor(d/f),y="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+v+":"+s.count,_=t.cache.get(y);_||(m=new c(a,v*f,s.count*f/h),_=new Gr(m,f/h),t.cache.add(y,_)),p=new Vr(_,l,d%f/h,g)}else a===null?m=new c(s.count*l):m=new c(a,d,s.count*l),p=new ft(m,l,g);if(s.sparse!==void 0){let v=af.SCALAR,y=mo[s.sparse.indices.componentType],_=s.sparse.indices.byteOffset||0,S=s.sparse.values.byteOffset||0,w=new y(o[1],_,s.sparse.count*v),b=new c(o[2],S,s.sparse.count*l);a!==null&&(p=new ft(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let x=0,M=w.length;x<M;x++){let P=w[x];if(p.setX(P,b[x*l]),l>=2&&p.setY(P,b[x*l+1]),l>=3&&p.setZ(P,b[x*l+2]),l>=4&&p.setW(P,b[x*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=g}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return h.magFilter=km[d.magFilter]||bt,h.minFilter=km[d.minFilter]||ni,h.wrapS=Hm[d.wrapS]||Tn,h.wrapT=Hm[d.wrapT]||Tn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Gt&&h.minFilter!==bt,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let o=s.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1,h;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)h=n.getDependency("bufferView",o.bufferView).then(function(d){return new Promise(function(f,g){t.parse(d,f,g)})});else{if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(d){c=!0;let f=new Blob([d],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(l).then(function(d){return new Promise(function(f,g){let m=f;t.isImageBitmapLoader===!0&&(m=function(p){let v=new vn(p);v.needsUpdate=!0,f(v)}),t.load(ps.resolveURL(d,r.path),m,void 0,g)})})}let u=h.then(function(d){return c===!0&&a.revokeObjectURL(l),Ji(d,o),d.userData.mimeType=o.mimeType||p2(o.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[Tt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[Tt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[Tt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Xr,jn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new qr,jn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Wt}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[Tt.KHR_MATERIALS_UNLIT]){let u=s[Tt.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new He(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],qn),a.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",u.baseColorTexture,rn)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=gi);let h=r.alphaMode||lf.OPAQUE;if(h===lf.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===lf.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Vt&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Me(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==Vt&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Vt){let u=r.emissiveFactor;a.emissive=new He().setRGB(u[0],u[1],u[2],qn)}return r.emissiveTexture!==void 0&&o!==Vt&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,rn)),Promise.all(c).then(function(){let u=new o(a);return r.name&&(u.name=r.name),Ji(u,r),t.associations.set(u,{materials:e}),r.extensions&&gr(s,u,r),u})}createUniqueName(e){let t=kt.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[Tt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return Gm(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],h=d2(c),u=s[h];if(u)o.push(u.promise);else{let d;c.extensions&&c.extensions[Tt.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=Gm(new Mt,c,t),c.mode===yi.TRIANGLE_STRIP?d=d.then(f=>rf(f,Ea)):c.mode===yi.TRIANGLE_FAN&&(d=d.then(f=>rf(f,ao))),s[h]={primitive:c,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let h=o[l].material===void 0?h2(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(async function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,g=h.length;f<g;f++){let m=h[f],p=o[f],v,y=c[f];if(p.mode===yi.TRIANGLES||p.mode===yi.TRIANGLE_STRIP||p.mode===yi.TRIANGLE_FAN||p.mode===void 0){let _=r.isSkinnedMesh===!0,S=m.hasAttribute("skinIndex")&&m.hasAttribute("skinWeight");_&&S===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),v=_&&S?new Wo(m,y):new et(m,y),v.isSkinnedMesh===!0&&v.normalizeSkinWeights()}else if(p.mode===yi.LINES)v=new Xo(m,y);else if(p.mode===yi.LINE_STRIP)v=new rr(m,y);else if(p.mode===yi.LINE_LOOP)v=new Yo(m,y);else if(p.mode===yi.POINTS)v=new Ko(m,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(v.geometry.morphAttributes).length>0&&f2(v,r),v.name=t.createUniqueName(r.name||"mesh_"+e),Ji(v,r),p.extensions&&gr(s,v,p),t.assignFinalMaterial(v),u.push(v)}for(let f=0,g=u.length;f<g;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&gr(s,u[0],r),u[0];let d=new Ot;r.extensions&&gr(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,g=u.length;f<g;f++)d.add(u[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new cn(Dc.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Pi(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ji(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],l=[];for(let c=0,h=o.length;c<h;c++){let u=o[c];if(u){a.push(u);let d=new Ye;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new qo(a,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],h=[];for(let u=0,d=s.channels.length;u<d;u++){let f=s.channels[u],g=s.samplers[f.sampler],m=f.target,p=m.node,v=s.parameters!==void 0?s.parameters[g.input]:g.input,y=s.parameters!==void 0?s.parameters[g.output]:g.output;m.node!==void 0&&(o.push(this.getDependency("node",p)),a.push(this.getDependency("accessor",v)),l.push(this.getDependency("accessor",y)),c.push(g),h.push(m))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],g=u[2],m=u[3],p=u[4],v=[];for(let _=0,S=d.length;_<S;_++){let w=d[_],b=f[_],x=g[_],M=m[_],P=p[_];if(w===void 0)continue;w.updateMatrix&&w.updateMatrix();let R=n._createAnimationTracks(w,b,x,M,P);if(R)for(let B=0;B<R.length;B++)v.push(R[B])}let y=new ca(r,void 0,v);return Ji(y,s),y})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,m2)});for(let f=0,g=u.length;f<g;f++)h.add(u[f]);if(h.userData.pivot!==void 0&&u.length>0){let f=h.userData.pivot,g=u[0];h.pivot=new V().fromArray(f),h.position.x-=f[0],h.position.y-=f[1],h.position.z-=f[2],g.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new Wr:c.length>1?h=new Ot:c.length===1?h=c[0]:h=new Qt,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=o),Ji(h,r),r.extensions&&gr(n,h,r),r.matrix!==void 0){let u=new Ye;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new Ot;n.name&&(r.name=s.createUniqueName(n.name)),Ji(r,n),n.extensions&&gr(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++){let d=l[h];d.parent!==null?r.add(Om(d)):r.add(d)}let c=h=>{let u=new Map;for(let[d,f]of s.associations)(d instanceof jn||d instanceof vn)&&u.set(d,f);return h.traverse(d=>{let f=s.associations.get(d);f!=null&&u.set(d,f)}),u};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,l=[];function c(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}Bs[r.path]===Bs.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(a);let h;switch(Bs[r.path]){case Bs.weights:h=us;break;case Bs.rotation:h=fs;break;case Bs.translation:case Bs.scale:h=Is;break;default:n.itemSize===1?h=us:h=Is;break}let u=s.interpolation!==void 0?c2[s.interpolation]:er,d=this._getArrayFromAccessor(n);for(let f=0,g=l.length;f<g;f++){let m=new h(l[f]+"."+Bs[r.path],t.array,d,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),o.push(m)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Df(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof fs?Lf:$c;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function g2(i,e,t){let n=e.attributes,s=new li;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new V(l[0],l[1],l[2]),new V(c[0],c[1],c[2])),a.normalized){let h=Df(mo[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new V,l=new V;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){let m=Df(mo[d.componentType]);l.multiplyScalar(m)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new Jn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function Gm(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(let o in n){let a=Nf[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return Et.workingColorSpace!==qn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Et.workingColorSpace}" not supported.`),Ji(i,e),g2(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?u2(i,e.targets,t):i})}var Ia=[{n:"Czerwie\u0144 wy\u015Bcigowa",c:8913666},{n:"Biel per\u0142owa",c:12171960},{n:"B\u0142\u0119kit nocy",c:403038},{n:"Ziele\u0144 le\u015Bna",c:277020},{n:"\u017B\xF3\u0142\u0107 toru",c:12614146},{n:"Grafit",c:1513756},{n:"Pomara\u0144cz",c:12137474},{n:"Srebro",c:7633278}],v2=[[741219,3],[11842995,1],[1118997,2],[11561474,4],[336463,5],[6162952,1],[671520,4],[9146516,3],[11022850,2],[2756421,5],[12171440,4]],Bf=[[.955,.384,1.486],[-.955,.384,1.486],[.962,.384,-1.314],[-.962,.384,-1.314]],Jc=null;async function x2(){if(Jc)return Jc;let[i,e]=await Promise.all([new go().loadAsync("assets/car.glb"),Gn("car_ao.webp",!1,!1)]);e.flipY=!1,e.needsUpdate=!0;let t=[{},{},{}];return i.scene.traverse(n=>{if(n.isMesh){let s=n.name.match(/^L(\d)_(.+)$/);s&&(n.updateMatrixWorld(!0),t[s[1]][s[2]]=n.geometry)}}),Jc={L:t,ao:e},Jc}var Ff=null,Of=null,on=(i,e,t)=>(t=Pe((t-i)/(e-i),0,1),t*t*(3-2*t));function y2(i,e,t,n){if(n)return[i*.93,e-.1,t-.1];let s=Math.abs(i),r=on(.6,.86,e),o=on(1.75,.9,Math.abs(t+.05)),a=i,l=e,c=t;c-=.3*r*o,l+=.055*on(.84,1.1,e)*o;let h=on(1,2,t)*on(.42,.7,e);l+=.085*h*(1-.5*on(.5,1,s)),t>1.95&&(c-=(t-1.95)*.28*on(.2,.6,e));let u=Math.exp(-Math.pow((t+1.15)/.62,2))*on(.3,.55,e)*on(1,.72,e);a*=1+.04*u*on(.4,.9,s);let d=on(-1.45,-1.95,t);return l+=.075*d*on(.62,.9,e),c-=.05*d,[a,l,c]}function _2(i,e,t,n){if(n)return[i*1.06,e+.055,t-.13+(t+1.95)*.3];let s=Math.abs(i),r=i,o=e,a=t,l=u=>Math.exp(-Math.pow((t-u)/.56,2))*on(.16,.42,e)*on(1.02,.66,e)*on(.45,.88,s);r*=1+.058*l(-1.3)+.044*l(1.46),o+=.022*Math.exp(-Math.pow((t-1.46)/.5,2))*on(.55,.75,e)*on(.4,.75,s);let c=Math.exp(-Math.pow((s-.4)/.055,2))*on(.9,1.4,t)*on(2.35,2,t)*on(.5,.62,e);o+=.016*c;let h=on(-1.62,-1.95,t)*on(.7,.92,e);return o+=.05*h,a-=.045*h,[r,o,a]}var zf={span:1.58};function M2(i){let e=i.attributes.position,t=i.index.array,n=new Map,s=[],r=[],o=[],a=[],l=h=>{for(;r[h]!==h;)h=r[h]=r[r[h]];return h};for(let h=0;h<e.count;h++){let u=[e.getX(h),e.getY(h),e.getZ(h)].map(f=>Math.round(f*2e3)).join(),d=n.get(u);d===void 0&&(d=r.length,n.set(u,d),r.push(d),o.push(e.getY(h)),a.push(e.getZ(h))),s.push(d)}for(let h=0;h<t.length;h+=3)for(let u of[1,2]){let d=l(s[t[h]]),f=l(s[t[h+u]]);d!==f&&(r[f]=d,o[d]=Math.max(o[d],o[f]),a[d]=Math.max(a[d],a[f]))}let c=[];for(let h=0;h<t.length;h+=3){let u=l(s[t[h]]);o[u]>1.2&&a[u]<-1.3||c.push(t[h],t[h+1],t[h+2])}i.setIndex(c)}var Wm=new mi([[.46,-1.898],[.58,-1.884],[.68,-1.87],[.8,-1.845],[.91,-1.813],[1.007,-1.78],[1.078,-1.75],[1.11,-1.72],[1.124,-1.69],[1.137,-1.655]].map(i=>new V(i[0],0,i[1])));function jc(i,e,t,n,s,r){let a=[],l=u=>.045*(u-.46);for(let u of[-1,1]){let d=[];for(let g=0;g<=26;g++){let m=t+(n-t)*g/26,p=Wm.getPointAt(m),v=Wm.getTangentAt(m),y=-v.z*-1,_=-v.x,S=l(p.x),w=.003;d.push([[i,-.03],[i,s-w],[i+w,s],[e-w,s],[e,s-w],[e,-.03]].map(([b,x])=>[u*(p.x+y*x),b+S,p.z+_*x]))}let f=(g,m,p,v)=>{u<0?a.push(...g,...m,...p,...g,...p,...v):a.push(...g,...p,...m,...g,...v,...p)};for(let g=0;g<26;g++)for(let m=0;m<5;m++)f(d[g][m],d[g+1][m],d[g+1][m+1],d[g][m+1]);for(let[g,m]of[[d[0],0],[d[26],1]])for(let[p,v,y,_]of[[0,1,4,5],[1,2,3,4]])m?f(g[p],g[_],g[y],g[v]):f(g[p],g[v],g[y],g[_])}let c=new Mt,h=a.length/3;return c.setAttribute("position",new _t(a,3)),c.setAttribute("uv",new ft(new Float32Array(h*2).fill(r),2)),c.computeVertexNormals(),c.setIndex([...Array(h).keys()]),c}function qm(i,e=0){if(e?Of:Ff)return e?Of:Ff;let t=(h,u,d,f,g,m,p=0,v=0,y=0)=>{let _=new mn(h,u,d);return _.rotateX(p),_.rotateY(v),_.rotateZ(y),_.translate(f,g,m),_},n=(h,u,d=0)=>{let f=new Ln(h.map(m=>new Me(-m[0],m[1]))),g=new kn(f,{depth:u,bevelEnabled:!0,bevelSize:.006,bevelThickness:.004,bevelSegments:1});return g.rotateY(Math.PI/2),g.translate(d-u/2,0,0),g},s=(h,u,d,f,g,m,p)=>{let v=[],y=[];for(let S=0;S<=12;S++){let w=S/12,b=5*u*(.2969*Math.sqrt(w)-.126*w-.3516*w*w+.2843*w**3-.1036*w**4),x=-d*4*w*(1-w);v.push(new Me(w*h,(x+b)*h)),y.push(new Me(w*h,(x-b)*h))}let _=new kn(new Ln([...v,...y.reverse()]),{depth:f,bevelEnabled:!1,steps:1});return _.translate(0,0,-f/2),_.rotateZ(p),_.rotateY(Math.PI/2),_.translate(0,g,m),_},r=h=>{let u=(d,f,g,m)=>[...Array(8).keys()].map(p=>{let v=(p+1)/8,y=1-v;return[0,1].map(_=>y*y*y*d[_]+3*y*y*v*f[_]+3*y*v*v*g[_]+v*v*v*m[_])});return n([[-1.5,.9],[-1.7,.88],...u([-1.7,.88],[-1.74,.98],[-1.69,1.115],[-1.86,1.128]),[-2.04,1.116],[-2.04,1.136],...u([-2.04,1.136],[-1.8,1.176],[-1.6,1.17],[-1.5,.9]).slice(0,-1)],.014,h)},o=(h,u,d,f,g,m,p=.018)=>[-1,1].map(v=>n([[f,m],[f+.3,m+h],[g,m+h+.03],[g,m]],p,v*u)),a=e?{carbon:[...[-1,1].flatMap(h=>[t(.22,.009,.24,h*1.05,.33,2.08,-.24,0,h*.12),t(.17,.009,.18,h*1.065,.47,1.97,-.26,0,h*.12),t(.01,.1,.24,h*1.158,.345,2.08,-.24,h*.05),t(.1,.03,2.05,h*1.1,.115,.08),t(.012,.17,.62,h*1.15,.21,-.62,0,0,-h*.1),t(.012,.12,.34,h*1.15,.19,.86,0,0,-h*.1),t(.1,.055,.62,h*.4,1.185,-.6,0)]),s(.32,.1,.07,zf.span,1.082,-1.84,.1),s(.12,.09,.05,zf.span,1.15,-2.13,.42),r(.36),r(-.36),t(1.62,.022,.22,0,.08,2.31),t(.46,.12,.44,0,1.2,-.05,.12),n([[-.28,1.13],[-.62,1.27],[-1.1,1.26],[-1.7,1.02],[-1.2,.98],[-.6,1.08]],.014),...[-3,-2,-1,1,2,3].map(h=>t(.013,.21,.56,h*.21,.2,-1.98,.18)),...[-1,1].map(h=>t(.5,.016,.1,h*.62,.955,-1.9,-.7))],paint2:[-1,1].map(h=>n([[-1.8,1.02],[-1.815,1.15],[-1.86,1.185],[-2.24,1.235],[-2.265,1.225],[-2.265,1.1],[-2.2,1.045],[-1.9,1.01]],.01,h*(zf.span/2+.006))),black:[jc(.668,.768,0,1,.008,-1),t(.36,.08,.02,0,1.212,.178,.12),...[-1,1].flatMap(h=>[0,1,2,3,4].map(u=>t(.2,.01,.045,h*.8,.842-.004*u,1.28+u*.075,.55,0,-h*.16))),...[-1,1].flatMap(h=>[0,1,2].map(u=>t(.24,.01,.05,h*.24,.825-.016*u,1.22+u*.09,.5)))],neon:[...[-1,1].map(h=>t(.022,.016,2.1,h*1.045,.092,.06)),t(1.5,.016,.022,0,.06,2.3),t(1.3,.016,.022,0,.13,-1.92)]}:{paint:[n([[.02,1.15],[-.45,1.235],[-1.15,1.25],[-1.72,1.22],[-1.8,1],[-1.2,1],[-.5,1.1]],.018)],carbon:[...[-1,1].flatMap(h=>[t(.26,.012,.2,h*1.03,.4,2.02,-.22,0,h*.1),t(.22,.012,.16,h*1.05,.52,1.9,-.22,0,h*.1)]),t(.5,.1,.34,0,1.215,.02,.1),t(1.72,.03,.07,0,1.03,-1.93,-.5)],black:[t(.4,.066,.03,0,1.222,.195,.1),...[0,1,2,3].flatMap(h=>[-1,1].map(u=>t(.3,.012,.05,u*.34,.8-.012*h,1.16+h*.085,.45)))]},l=h=>{let u=new Mt;for(let d of["position","normal","uv"]){let f=h.attributes[d],g=d==="uv"?2:3,m=h.attributes.position.count,p=new Float32Array(m*g);if(f)for(let v=0;v<m;v++)for(let y=0;y<g;y++)p[v*g+y]=f.getComponent(v,y);else p.fill(-1);u.setAttribute(d,new ft(p,g))}return u.setIndex(h.index?[...h.index.array]:[...Array(h.attributes.position.count).keys()]),u},c=i.map((h,u)=>{let d={};e&&(h={...h,neon:null});for(let f in h){if(f.startsWith("w_")){d[f]=h[f];continue}if(f==="neon"){d[f]=dn(a[f].map(_=>{let S=l(_);return S.attributes.uv.array.fill(-1),S}));continue}let g=l(h[f]);if(e&&(f==="carbon"||f==="paint2")&&M2(g),e&&f==="tail"){d[f]=u===2?jc(.684,.752,.035,.985,.013,-4):dn([jc(.726,.752,.035,.985,.013,-3),jc(.684,.716,.035,.985,.013,-2)]);continue}e&&f==="black"&&h.tail&&(g=dn([g,l(h.tail)]));let m=g.attributes.position,p=["driver","visor","suit","cage"].includes(f);for(let _=0;_<m.count;_++){let S=m.getX(_),w=m.getY(_),b=m.getZ(_),x=f==="paint2"?w>1.1&&b<-1.2:(f==="carbon"||f==="black")&&w>1.17&&b<-1.3,M=e?p?[S,w,b]:_2(S,w,b,x):p?[S,w+.02,b-.27]:y2(S,w,b,x);m.setXYZ(_,M[0],M[1],M[2])}let v=g.attributes.normal.clone();g.computeVertexNormals();let y=g.attributes.normal;for(let _=0;_<y.count;_++)y.getX(_)*v.getX(_)+y.getY(_)*v.getY(_)+y.getZ(_)*v.getZ(_)>.8||y.setXYZ(_,v.getX(_),v.getY(_),v.getZ(_));a[f]&&(g=dn([g,...a[f].map(_=>{let S=l(_);return S.attributes.uv.array.fill(-1),S})])),d[f]=g}return d});return e?Of=c:Ff=c,c}var ji=[.42,.44,-2.15];function b2(){let i=(t,n)=>{let s=new qi(t.map(r=>new Me(r[0],-r[1])),n);return s.rotateX(-Math.PI/2),s},e=[];for(let t of[-1,1])for(let n of[i([[.079,.3],[.079,.055],[.083,.028],[.088,.012],[.0885,.004],[.085,-.001],[.078,.001],[.0735,.01],[.071,.03],[.069,.17],[5e-4,.17]],30),i([[.109,.25],[.109,.216],[.105,.207],[.079,.207]],30)])n.translate(t*ji[0],ji[1],ji[2]),n.attributes.uv.array.fill(-1),e.push(n);return dn(e)}function S2(){return fn(1024,1024,i=>{i.fillStyle="#000",i.fillRect(0,0,1024,1024),i.textAlign="center",i.textBaseline="middle",i.fillStyle="#fff",[27,8,14,33,46,5,62,19,88,21,75,9,3,54,77,12].forEach((t,n)=>{let s=n%4*256+128,r=(n>>2)*256+136;i.font='italic 900 168px "Arial Black",Arial,sans-serif',i.save(),i.translate(s,r),i.scale(t>9?.8:1,1.05),i.fillText(t,-6,0),i.restore()})},{srgb:!1})}var Qc=`
varying vec3 vO; varying vec3 vON; flat varying vec4 vCar; varying vec2 vAo; varying float vSpd; uniform sampler2D tNum; uniform sampler2D tAo; uniform float uCock; uniform vec2 uGlow; uniform vec3 uFire; float vGr=0.;
float num(vec2 p){ if(abs(p.x)>.5||abs(p.y)>.5) return 0.; float n=floor(vCar.x); vec2 c=vec2(mod(n,4.),3.-floor(n/4.)); return texture2D(tNum,(c+p+.5)/4.).r; }
float disc(vec2 p,float r){ float d=length(p)-r; return 1.-smoothstep(-fwidth(d),fwidth(d),d); }
float ln(float d,float w){ float a=abs(d)-w; return 1.-smoothstep(-fwidth(a),fwidth(a),a); }
varying float vHead;
float gCarb=0.;
// karbon: splot skosny 2x2; jasnosc wlokien zalezy od kierunku patrzenia (jak w prawdziwej tkaninie)
vec3 weave(vec3 p,vec3 n,vec3 vd,out vec3 dn){ vec3 a=abs(n); vec2 q=(a.y>.6?p.xz:(a.x>.6?p.zy:p.xy))*150.; vec2 i=floor(q),f=fract(q)-.5; float k=step(2.,mod(i.x-i.y,4.)); float fd=clamp(1.25-length(fwidth(q))*.75,0.,1.); float t=k>.5?f.x:f.y; float al=k>.5?f.y:f.x; float r=1.-4.*t*t*.55; vec3 ax1=a.y>.6?vec3(1.,0.,0.):(a.x>.6?vec3(0.,0.,1.):vec3(1.,0.,0.)),ax2=a.y>.6?vec3(0.,0.,1.):vec3(0.,1.,0.); vec3 fb=k>.5?ax2:ax1,ac=k>.5?ax1:ax2; dn=(ac*t*.55+fb*al*.10)*fd; float an=1.-pow(abs(dot(vd,fb)),2.); vec3 c=vec3(.010,.0105,.0115)+vec3(.050,.052,.056)*r*mix(.30,1.,an)*mix(.75,1.15,k); return mix(vec3(.017,.0175,.019),c*.80*(.85+.3*fract(sin(dot(i,vec2(3.1,7.7)))*43.)),fd); }
float accent(vec3 p,float ax){ // panele w kolorze wybranym w menu
  float w=.004; float s1=p.y-.60-.19*(p.z+.25)*step(-.25,p.z)-.05*(p.z+.25)*step(p.z,-.25); float sd=smoothstep(-w,w,s1)*mix(smoothstep(.70,.708,ax),smoothstep(.30,.34,abs(vON.x)),smoothstep(-1.62,-1.60,p.z))*step(p.y,.96); 
  float hd=smoothstep(.205,.213,ax)*(1.-smoothstep(.40+.06*(p.z-1.),.408+.06*(p.z-1.),ax))*step(.55,p.z)*step(.25,vON.y); float fn=smoothstep(.62,.63,ax)*step(.5,vON.y)*step(.95,p.z)*step(p.z,2.05);
  float dk=smoothstep(.50,.508,ax)*step(.3,vON.y)*step(p.z,-.55); float ns=step(1.9,p.z)*smoothstep(.40,.41,p.y)*(1.-smoothstep(.50,.51,p.y)); return clamp(max(max(sd,hd),max(max(fn,dk),ns)),0.,1.); }
vec3 cDn=vec3(0.);
vec3 livery(vec3 b){ vec3 p=vO; float L=vCar.y; vec3 lt=vec3(.60,.595,.58),dk=vec3(.012,.013,.015); vec3 c=b; float ax=abs(p.x);
  if(L<.5){ // gracz: widoczny karbon z panelami w kolorze z menu
    float ac=accent(p,ax); if(ac<.5){ gCarb=1.; vec3 dn; vec3 vd=normalize((vec4(normalize(vViewPosition),0.)*viewMatrix).xyz); vd=vec3(vd.x*cos(vHead)-vd.z*sin(vHead),vd.y,vd.x*sin(vHead)+vd.z*cos(vHead)); c=weave(p,vON,vd,dn); cDn=dn; } }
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
  // brud zbierany w czasie wyscigu: dol nadwozia, za kolami, tyl; do tego kurz i owady z przodu
  float di=fract(vCar.x)*1.1; if(di>.02){ float n=texture2D(uNoise,vec2(p.z*.55+p.x*.3,p.y*.9)+floor(vCar.x)*.13).g,n2=texture2D(uNoise,vec2(p.z*3.1,p.y*2.3+p.x*2.)).b; float low=smoothstep(.62,.10,p.y+.10*n); float ar=0.; for(int i=0;i<2;i++){ vec2 w=vec2(p.z-(i==0?1.486:-1.314),p.y-.384); ar=max(ar,smoothstep(.80,.36,length(w-vec2(-.16,.02)))*step(.55,ax)); } float bk=smoothstep(-1.45,-1.95,p.z)*smoothstep(1.,.35,p.y); float str=smoothstep(.45,.8,texture2D(uNoise,vec2(p.z*.12,p.y*5.+p.x)).b); float a=clamp((low*.85+ar*.75+bk*.7+.16*str)*(.45+1.1*n)*(.55+.9*n2),0.,1.)*di; vec3 dc=mix(vec3(.115,.098,.080),vec3(.030,.029,.028),clamp(ar+bk*.5,0.,1.)); c=mix(c,dc,a*.88); vGr=max(vGr,a*.9); 
    float sp=step(.985-.02*di,h21(floor(vec2(p.x,p.z+p.y)*64.)))*smoothstep(1.2,2.2,p.z); c=mix(c,vec3(.03,.025,.02),sp*.7*di); }
  return c; }
float drops(vec3 p,vec3 n,out vec3 dn){ dn=vec3(0.); vec3 a=abs(n); vec2 q=a.y>.6?p.xz:(a.x>.5?p.zy:p.xy); q*=46.; vec2 i=floor(q),f=fract(q)-.5; float h=h21(i); vec2 o=(vec2(h,fract(h*37.))-.5)*.55; float r=.12+.24*fract(h*91.); vec2 e=f-o; float d=length(e); float m=smoothstep(r,r*.75,d)*step(.42,h); dn=vec3(e.x,0.,e.y)*m*2.6; return m; }`,w2="attribute vec4 aCar; varying vec3 vO; varying vec3 vON; flat varying vec4 vCar; varying vec2 vAo;",E2="vO=position; vON=normal; vCar=aCar; vAo=uv;",T2=`{ vec3 Vw=normalize(wPos-cameraPosition); vec3 nw=normalize((vec4(normal,0.)*viewMatrix).xyz); vec3 rw=reflect(Vw,nw); float s=vCar.w; float low=smoothstep(-.10,.02,rw.y)*(1.-smoothstep(.10,.34,rw.y)); float az=atan(rw.x,rw.z)*3.; float fr=.04+.96*pow(1.-max(dot(-Vw,nw),0.),5.);

  #ifndef PROBE
  float b=texture2D(uNoise,vec2(az*.11+s*.013,.3)).b; outgoingLight*=mix(1.,.62+.76*b,low*.8);
  #endif
 
  if(uNight>.5){ float t=7.2/max(rw.y,.03); float zz=wPos.z*0.+dot(rw.xz,vec2(sin(vHead),cos(vHead)))*t+s; float P=36.; float d=abs(mod(zz+P*.5,P)-P*.5); float xx=dot(rw.xz,vec2(cos(vHead),-sin(vHead)))*t; float hit=step(.04,rw.y)*exp(-d*d*.10)*exp(-pow(abs(abs(xx)-4.5),2.)*.10); hit*=clamp(1.3-fwidth(zz)*.12,0.,1.); outgoingLight+=vec3(1.,.70,.40)*hit*(fr*7.+.16)*GLOSS; 

    #ifndef PROBE
    float k=floor(zz/54.); float hh=h11(k+3.); vec3 nc=mix(.55+.45*cos(6.283*(hh+vec3(0.,.33,.67))),vec3(1.,.12,.45),step(.6,hh)); float side=smoothstep(.0,.12,rw.y)*(1.-smoothstep(.25,.6,rw.y)); outgoingLight+=nc*side*(fr*1.2+.02)*GLOSS*(.4+.6*sin(zz*.35)*sin(zz*.11));
    #endif
 } }`,A2="if(vCar.y<.5&&vCar.x<1.&&uGlow.x+uGlow.y>.001){ float dn=smoothstep(.50,.02,vO.y); vec3 nc=mix(vec3(.62,.07,1.),vec3(.06,.26,1.),smoothstep(-1.5,1.3,vO.z)); outgoingLight+=uGlow.x*nc*dn*dn*(.22+.78*max(-vON.y,0.))*(diffuseColor.rgb*2.5+.035)*1.5; vec3 fq=vec3(abs(vO.x)-.42,vO.y-.44,vO.z+2.42); outgoingLight+=uFire*max(.25-vON.z*.75,0.)*smoothstep(-1.0,-1.7,vO.z)/(1.+7.*dot(fq,fq))*(diffuseColor.rgb*2.2+.03)*1.5; }",Xm=i=>`float aoT=vAo.x>=0.?texture2D(tAo,vAo).r:1.; aoT=mix(1.,aoT,${i}); aoT*=smoothstep(-.12,.42,vO.y+.10*max(vON.y,0.)+.05)*.55+.45; reflectedLight.indirectDiffuse*=aoT; reflectedLight.indirectSpecular*=mix(1.,aoT,.75);
#ifdef USE_CLEARCOAT
clearcoatSpecularIndirect*=mix(1.,aoT,.6);
#endif
`;async function Ym(i,e,t,n){let{L:s,ao:r}=await x2(),o=s,a=e.lvl>1?qm(s):null,l=qm(s,1).map(ce=>({...ce,rim:null,exh:b2()})),c=[s[0],s[1],{...s[2],neon:l[2].neon}],h={value:0},u={tNum:{value:S2()},tAo:{value:r}},d=()=>Ge.uWet.value>.5,f=(ce,re)=>{let Ce=re?`
#define PROBE
`:`
`,Oe={...u,uCock:ce===0?h:{value:0}},ve=(C,Y={},H=!1)=>Rn(new(H?Nn:Wt)(C),{mask:ce,vc:!0,probe:re,u:Oe,pv:w2+"varying float vHead;",v0:E2+"vHead=atan(instanceMatrix[2].x,instanceMatrix[2].z);",ao:Xm(".9"),...Y,pf:Ce+(Y.pf||Qc+`
#define GLOSS `+(Y.gloss??"1.")+`
`),end:(Y.end||"")+(Y.flow===!1?"":T2)+A2}),J={paint:ve({color:16777215,roughness:.45,metalness:0,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:1.15,ior:1.5,specularIntensity:.45},{flow:!0,lp:"material.clearcoat*=(1.-vGr); ",map:"if(uCock>.5&&vO.z<1.5) discard; diffuseColor.rgb=livery(vColor.rgb);",rough:"roughnessFactor=mix(mix(roughnessFactor,.30,gCarb),.95,vGr*.7);",nrm:ce===0?"if(gCarb>.5) normal=normalize(normal+mat3(viewMatrix)*(mat3(cos(vHead),0.,-sin(vHead),0.,1.,0.,sin(vHead),0.,cos(vHead))*cDn)); vec3 dn; float dm=0.; if(uWet>.5){ dm=drops(vO,vON,dn); normal=normalize(normal+mat3(viewMatrix)*dn*.55*uRain); }":"if(gCarb>.5) normal=normalize(normal+mat3(viewMatrix)*cDn);",pf:Qc+`
#define GLOSS 1.
`,ao:Xm(".9")},!0),carbon:ve({roughness:.34,metalness:0,envMapIntensity:.95},{map:"if(uCock>.5&&vO.z<1.5) discard; "+"vec3 q3=vO*62.; vec2 cq=abs(vON.y)>.6?q3.xz:(abs(vON.x)>.6?q3.zy:q3.xy); vec2 ci=floor(cq); float ck=mod(ci.x+ci.y,2.); vec2 cf=fract(cq); float wv=ck>.5?abs(cf.x-.5):abs(cf.y-.5); float cfd=clamp(1.-length(fwidth(cq))*.7,0.,1.); diffuseColor.rgb=vec3(.016)+vec3(.022)*mix(.5,(1.-wv*2.)*(.6+.4*ck),cfd);",gloss:".5"}),black:ve({color:657931,roughness:.62},{flow:!1}),neon:ve({color:526346,roughness:.3,emissive:16777215},{flow:!1,emi:"totalEmissiveRadiance=vCar.y<.5&&vCar.x<1.?uGlow.x*mix(vec3(3.4,.35,6.),vec3(.35,1.5,6.),smoothstep(-1.4,1.2,vO.z)):vec3(0.);"}),paint2:ve({color:855568,roughness:.25},{gloss:".6"}),glass:ve({color:329223,roughness:.03,transparent:!0,opacity:.62,metalness:0,envMapIntensity:1.25},{gloss:".8",map:"float ban=step(.985,vO.y+step(vO.z,.0)*-1.)*step(.1,vO.z)*step(vON.y*0.+abs(vO.x),.70); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.01),ban); float gA=mix(.52,.96,ban);",end:"{ float f=pow(1.-max(dot(normalize(vViewPosition),normal),0.),4.); diffuseColor.a=clamp(gA+f*.5+dot(reflectedLight.indirectSpecular+reflectedLight.directSpecular,vec3(.33))*.8,0.,1.); outgoingLight/=max(diffuseColor.a,.3)*.9+.1; }"}),exh:ve({color:10131604,roughness:.24,metalness:.92,envMapIntensity:1.25},{flow:!1,map:"vec2 pc=vec2(abs(vO.x)-.42,vO.y-.44); float pr=length(pc),pd=vO.z+2.15,pin=max(step(dot(pc,vec2(vON.x*sign(vO.x),vON.y)),-.3*pr),step(pr,.0665)),pk=step(.094,pr); vec3 st=vec3(.46,.44,.42),hc=mix(st,vec3(.66,.43,.15),smoothstep(.004,.03,pd)); hc=mix(hc,vec3(.36,.13,.40),smoothstep(.045,.075,pd)); hc=mix(hc,vec3(.09,.18,.48),smoothstep(.08,.115,pd)); hc=mix(hc,st*.8,smoothstep(.135,.19,pd)); hc=mix(hc,mix(vec3(.13,.115,.10),vec3(.003),smoothstep(0.,.055,pd)),pin); diffuseColor.rgb=mix(hc,vec3(.018),pk);",rough:"roughnessFactor=mix(mix(roughnessFactor,.85,pin),.55,pk);",emi:"totalEmissiveRadiance+=uFire*pin*smoothstep(.17,.02,pd)*1.1;"}),mirror:ve({color:10133668,roughness:.06,metalness:1}),rim:ve({color:1447706,roughness:.3,metalness:.75},{}),tow:ve({color:10094598,roughness:.5},{flow:!1}),driver:ve({color:12171702,roughness:.18},{gloss:".4",map:"diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.35,.02,.02),step(.045,abs(vO.x-.36))*step(abs(vO.x-.36),.075));"}),visor:ve({color:789778,roughness:.05,metalness:.6}),suit:ve({color:1776930,roughness:.9},{flow:!1}),cage:ve({color:1842463,roughness:.5},{flow:!1}),head:ve({color:2763822,roughness:.12,metalness:.3,emissive:16777215},{flow:!1,emi:"totalEmissiveRadiance=vec3(1.,.97,.90)*uHead*(.55+.45*step(.35,fract(abs(vO.x)*24.)));",pf:Qc+` uniform float uHead;
#define GLOSS 1.
`}),tail:ve({color:2097666,roughness:.2,emissive:16777215},{flow:!1,emi:"totalEmissiveRadiance=vec3(1.,.025,.012)*(vAo.x>-1.5?uTail+vCar.z*9.:vAo.x<-3.5?.08*uTail+vCar.z*.3:vAo.x<-2.5?.45+uTail*.55+vCar.z*8.:.02+vCar.z*15.);/* auto gracza: gorna listwa swieci zawsze, dolna tylko przy hamowaniu */",pf:Qc+` uniform float uTail;
#define GLOSS 1.
`}),rain:ve({color:2097666,emissive:16777215},{flow:!1,emi:"totalEmissiveRadiance=vec3(1.,.02,.01)*uWet*step(.5,fract(uTime*3.7+vCar.x*.37))*14.;"})};{let C=J.paint.onBeforeCompile;J.paint.onBeforeCompile=Y=>{C(Y),Y.fragmentShader=Y.fragmentShader.replace("#include <color_fragment>","")}}J.wiper=J.black;for(let C of["head","tail"]){let Y=J[C].onBeforeCompile;J[C].onBeforeCompile=H=>{Y(H),H.uniforms.uHead=g,H.uniforms.uTail=m}}return J},g={value:3},m={value:.5},p=ce=>({tyre:Rn(new Wt({color:723724,roughness:.82}),{mask:ce,vc:!0,pv:"varying vec3 vO;",v0:"vO=position;",pf:"varying vec3 vO;",map:"float r=length(vO.yz); float side=smoothstep(.118,.128,abs(vO.x)); float band=smoothstep(.330,.332,r)*(1.-smoothstep(.340,.342,r))*side; float an=atan(vO.y,vO.z); band*=step(.16,abs(fract(an/6.2832*2.)-.5)); float ax=abs(vO.x),am=an*.384; float gn=texture2D(uNoise,vec2(vO.x*3.,am*.35)).b; float gv=0.; if(uWet>.5){ float ch=abs(fract((am-ax*.9)/.085)-.5)*.085; gv=max(smoothstep(.0075,.005,ch)*step(.018,ax),max(smoothstep(.006,.004,abs(ax-.052)),smoothstep(.006,.004,ax)))*(1.-side); } else { gv=smoothstep(.62,.78,gn)*.35*(1.-side); } vec3 rub=mix(vec3(.016,.016,.017),vec3(.030,.029,.028),(1.-side)*gn*(1.-uWet)); diffuseColor.rgb=mix(rub*(1.+.5*sin(r*900.)*side*.3)*(1.-.75*gv),vec3(.42,.28,.02),band);",rough:"roughnessFactor=mix(.86,.5,uWet*.6+side*.2)+.1*gv;"}),rim:Rn(new Wt({color:1710878,metalness:.85,roughness:.32}),{mask:ce,vc:!0,pv:"varying vec3 vO;",v0:"vO=position;",pf:"varying vec3 vO;",map:"float r=length(vO.yz); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.40,.41,.43),smoothstep(.283,.287,r)); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.45,.24,.03),smoothstep(.040,.036,r));"}),disc:Rn(new Wt({color:4867908,metalness:.8,roughness:.4}),{mask:ce,vc:!0,pv:"attribute float aHt; varying float vHt; varying vec3 vO;",v0:"vO=position; vHt=aHt;",pf:"varying vec3 vO; varying float vHt;",map:"{ float r=length(vO.yz),an=atan(vO.y,vO.z); vec2 hq=vec2((fract(an*3.82+floor(r*42.)*.5)-.5)*r*.262,(fract(r*42.)-.5)*.0238); diffuseColor.rgb*=1.-.85*smoothstep(.0052,.0036,length(hq)); }",emi:"{ float r=length(vO.yz); float t=vHt*smoothstep(.085,.16,r)*(.75+.25*sin(r*180.)); totalEmissiveRadiance+=vec3(1.,.20,.025)*t*t*5.+vec3(.55,.03,.0)*t*1.2; }"}),cal:Rn(new Wt({color:9045765,roughness:.4}),{mask:ce,vc:!0})});for(let ce in p);let v={value:0},y=(()=>{let ce=[[.285,-.128],[.3,-.142],[.34,-.146],[.368,-.14],[.381,-.12],[.384,-.09],[.384,.09],[.381,.12],[.368,.14],[.34,.146],[.3,.142],[.285,.128]].map(Ce=>new Me(Ce[0],Ce[1])),re=new qi(ce,40);return re.rotateZ(-Math.PI/2),re})(),_=new pi(.286,28);_.rotateY(Math.PI/2),_.translate(.128,0,0);let S=fn(256,256,ce=>{let re=ce.createImageData(256,256);for(let Ce=0;Ce<256;Ce++)for(let Oe=0;Oe<256;Oe++){let ve=Math.hypot(Oe-127.5,Ce-127.5)/128,je=.09+.05*Math.sin(ve*22)+.09*Pe((ve-.84)*9,0,1)*2;je+=ve<.14?.1:0;let J=(Ce*256+Oe)*4;re.data[J]=re.data[J+1]=re.data[J+2]=je*255,re.data[J+3]=ve<1?ve<.13?60:215:0}ce.putImageData(re,0,0)}),w=new Qt,b=new Ye,x=new Ye,M=new hn,P=new Pn,R=new V(1,1,1),B=new V;class O{constructor(re,Ce,Oe,ve,je,J=!1,C=s){this.max=Ce,this.car=new It(new Float32Array(Ce*4),4),this.car.setUsage(un),this.im=new It(new Float32Array(Ce*16),16),this.im.setUsage(un),this.col=new It(new Float32Array(Ce*3),3),this.parts={},this.M=f(Oe,J),this.grp=new Ot;for(let H in C[re]){if(H.startsWith("w_")||!C[re][H])continue;let I=C[re][H].clone();I.setAttribute("aCar",this.car);let W=new Qn(I,this.M[H]||this.M.black,Ce);W.instanceMatrix=this.im,H==="paint"&&(W.instanceColor=this.col),W.frustumCulled=!1,W.castShadow=je&&["paint","carbon","black"].includes(H),W.receiveShadow=re<2,H==="glass"&&(W.renderOrder=8),this.parts[H]=W,this.grp.add(W)}this.W=p(Oe),this.wi=new It(new Float32Array(Ce*64),16),this.wi.setUsage(un),this.wh=[];let Y=(H,I,W)=>{let z=new Qn(H,I,Ce*4);return z.instanceMatrix=this.wi,z.frustumCulled=!1,z.castShadow=je&&W==="tyre",z.receiveShadow=re<2,this.wh.push(z),this.grp.add(z),z};if(Y(y,this.W.tyre,"tyre"),C[ve].w_rim&&Y(C[ve].w_rim,this.W.rim,"rim"),re<2){this.ht=new It(new Float32Array(Ce*4),1),this.ht.setUsage(un);let H=C[re].w_disc.clone();H.setAttribute("aHt",this.ht),Y(H,this.W.disc),this.ci=new It(new Float32Array(Ce*64),16);let I=Y(C[re].w_caliper,this.W.cal);I.instanceMatrix=this.ci}this.bm=Mn(new Wt({map:S,transparent:!0,metalness:.6,roughness:.35,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2})),this.bl=Y(_,this.bm),this.bl.renderOrder=3,this.bl.castShadow=!1,this.n=0,i.add(this.grp)}begin(){this.n=0}push(re){if(this.n>=this.max)return;let Ce=this.n++;if(re.mat.toArray(this.im.array,Ce*16),this.car.array.set([re.num+Math.min(.94,re.dirt*.94),re.liv,re.brake,re.s%1e5],Ce*4),this.col.array.set([re.color.r,re.color.g,re.color.b],Ce*3),this.ht)for(let Oe=0;Oe<4;Oe++)this.ht.array[Ce*4+Oe]=re.heat*(Oe<2?1:.62);for(let Oe=0;Oe<4;Oe++){let ve=Bf[Oe],je=Oe%2?-1:1;P.set(0,(Oe<2?re.steer:0)+(je<0?Math.PI:0),0,"YXZ"),P.x=0,M.setFromEuler(P),B.set(ve[0],ve[1]+re.susp[Oe],ve[2]),b.compose(B,M,R),x.multiplyMatrices(re.mat,b),this.ci&&x.toArray(this.ci.array,(Ce*4+Oe)*16),b.makeRotationX(je*re.spin),x.multiply(b),x.toArray(this.wi.array,(Ce*4+Oe)*16)}}end(){if(this.grp.visible=this.n>0,!!this.n){for(let re in this.parts)this.parts[re].count=this.n;for(let re of this.wh)re.count=this.n*4;this.im.needsUpdate=this.car.needsUpdate=this.wi.needsUpdate=this.col.needsUpdate=!0,this.ci&&(this.ci.needsUpdate=!0),this.ht&&(this.ht.needsUpdate=!0)}}layers(re,Ce){this.grp.traverse(Oe=>Ce?Oe.layers.enable(re):Oe.layers.disable(re))}}let k=e.lvl>0?0:1,Z=new O(k,1,0,k,!1,e.lvl>1,l),ne=new O(1,n+1,.1,1,!1,e.lvl>1),te=new O(2,n+1,.1,2,!0),Q=new O(2,n,0,2,!0,!1,c),oe=new O(2,1,0,2,!0,!1,l),se=a&&e.lvl>0?new O(1,n+1,.1,1,!1,e.lvl>1,a):null,de=a&&e.lvl>1?new O(2,n+1,.1,2,!1,!1,a):null;for(let ce of[Q,oe])ce.grp.traverse(re=>{re.isMesh&&(re.layers.set(1),re.layers.enable(3),re.castShadow=["paint","carbon","black","paint2"].some(Ce=>(Ce!=="paint2"||ce===oe)&&ce.parts[Ce]===re)||re===ce.wh[0])});for(let ce of[te,de])ce?.grp.traverse(re=>{re.isMesh&&(re.castShadow=!1)});let Re=fn(128,256,(ce,re,Ce)=>{let Oe=ce.createImageData(re,Ce);for(let ve=0;ve<Ce;ve++)for(let je=0;je<re;je++){let J=Math.max(Math.abs(je/re-.5)-.24,0)/.26,C=Math.max(Math.abs(ve/Ce-.5)-.34,0)/.16,Y=Math.pow(Pe(1-Math.hypot(J,C),0,1),1.6);Oe.data[(ve*re+je)*4+3]=Y*255}ce.putImageData(Oe,0,0)},{srgb:!1}),De=new $t(3.3,6);De.rotateX(-Math.PI/2);let $e=new Qn(De,Mn(new Vt({map:Re,color:0,opacity:.88,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3})),n+1);return $e.frustumCulled=!1,$e.renderOrder=1,$e.layers.enable(2),i.add($e),{uCock:h,player:Z,near:ne,far:te,near2:se,far2:de,cast:Q,castP:oe,blob:$e,uHead:g,uTail:m,uBrk:v,RIV:v2,L:o}}function kf(i){return Object.assign({mat:new Ye,num:0,liv:0,brake:0,heat:0,dirt:0,body:0,s:0,color:new He,steer:0,spin:0,susp:[0,0,0,0]},i)}var Nt=(i,e,t)=>new V(i,e,t);async function Zm(i){let e=new Ot,t="varying vec3 vO; varying vec3 vON;",n="vO=position; vON=normal;",s={uDisp:{value:Nt(0,0,0)},uCab:{value:new He(0,0,0)},uCab2:{value:new He(0,0,0)}},r="{ vec3 nw=normalize((vec4(normal,0.)*viewMatrix).xyz); vec3 dd=uDisp-wPos; float d2=dot(dd,dd); outgoingLight+=diffuseColor.rgb*(uCab*max(dot(nw,dd)/sqrt(d2)*.8+.2,0.)*.045/(.03+d2)+uCab2*(.45+.55*nw.y)); }",o=(J,C="",Y={})=>Rn(new Wt(J),{mask:0,vc:!0,pv:t,v0:n,map:C,...Y,u:{...s,...Y.u||{}},end:r,pf:t+"uniform vec3 uDisp,uCab,uCab2;"+(Y.pf||"")}),a=J=>`vec3 an=abs(vON); vec3 q3=vO*${J}.; vec2 cq=an.y>.62?q3.xz:(an.x>.62?q3.zy:q3.xy); vec2 ci=floor(cq); float ck=step(1.5,mod(ci.x+ci.y,4.)); vec2 cf=fract(cq); float wv=ck>.5?cos((cf.x-.5)*3.1):cos((cf.y-.5)*3.1); float cfd=clamp(1.25-max(fwidth(cq).x,fwidth(cq).y)*1.6,0.,1.); vec3 rv=reflect(normalize(wPos-cameraPosition),normalize((vec4(normalize(vNormal),0.)*viewMatrix).xyz)); float sh=ck>.5?rv.x:rv.z; float thr=mix(.5,wv*(.55+.45*sh*(ck>.5?1.:-1.)),cfd); float ov=ck>.5?fract((ci.y+cf.y+ci.x)*.5):fract((ci.x+cf.x+ci.y)*.5); thr*=mix(1.,.72+.42*sin(ov*3.1416),cfd); diffuseColor.rgb*=.22+1.6*thr*thr;`,l=o({color:1842464,roughness:.25,metalness:0,envMapIntensity:1.15,side:2},a(400),{rough:"roughnessFactor=mix(.62,.40,thr);",end:"{ float lm=dot(outgoingLight,vec3(.333)); outgoingLight*=.22/(.22+max(lm-.03,0.)); }"}),c=o({color:1513498,roughness:.5,metalness:0,envMapIntensity:.75,side:2},a(340),{rough:"roughnessFactor=mix(.72,.50,thr);",end:"{ float lm=dot(outgoingLight,vec3(.333)); outgoingLight*=.22/(.22+max(lm-.03,0.)); }"}),h=o({color:1447448,roughness:.7,envMapIntensity:1.3},"float gr=texture2D(uNoise,vO.xy*9.+vO.z*7.).b; diffuseColor.rgb*=.7+.6*gr;"),u=o({color:1316119,roughness:.38,envMapIntensity:1.3,side:2}),d=o({color:9146260,roughness:.32,metalness:1}),f=o({color:328966,roughness:.9,envMapIntensity:.3,side:2}),g=o({color:1776414,roughness:.92,envMapIntensity:1.1,side:2},"float gr=texture2D(uNoise,vO.xz*5.).b*.6+texture2D(uNoise,vO.xz*23.).a*.4; diffuseColor.rgb*=.6+.7*gr;"),m=(J,C,Y=e)=>{let H=new et(J,C);return H.frustumCulled=!1,H.receiveShadow=!0,Y.add(H),H},p=(J,C,Y,H,I,W,z=0,G=0,D=0,F=0)=>{let L;if(F){let X=new Ln,ae=J/2-F,Ae=C/2-F;X.absarc(ae,Ae,F,0,Math.PI/2),X.absarc(-ae,Ae,F,Math.PI/2,Math.PI),X.absarc(-ae,-Ae,F,Math.PI,1.5*Math.PI),X.absarc(ae,-Ae,F,1.5*Math.PI,2*Math.PI),L=new kn(X,{depth:Y,bevelEnabled:!0,bevelSize:F*.25,bevelThickness:F*.25,bevelSegments:2,curveSegments:5}),L.translate(0,0,-Y/2)}else L=new mn(J,C,Y);return L.applyMatrix4(new Ye().compose(Nt(H,I,W),new hn().setFromEuler(new Pn(z,G,D)),Nt(1,1,1))),L},v=(J,C,Y,H,I,W=Math.PI/2,z=J,G=24)=>{let D=new In(z,J,C,G);return D.rotateX(W),D.translate(Y,H,I),D},y=J=>dn(J.map(C=>{C.index||C.setIndex([...Array(C.attributes.position.count).keys()]);for(let Y in C.attributes)["position","normal","uv"].includes(Y)||C.deleteAttribute(Y);return C})),_=.36,S=fn(2048,128,J=>{J.fillStyle="#000",J.fillRect(0,0,2048,128),J.strokeStyle=J.fillStyle="#fff",J.lineWidth=9,J.lineCap="round",J.lineJoin="round";let C=(...I)=>{J.beginPath();for(let W=0;W<I.length;W+=2)W?J.lineTo(I[W],I[W+1]):J.moveTo(I[0],I[1]);J.stroke()},Y=(I,W,z,G=0,D=7)=>{J.beginPath(),J.arc(I,W,z,G,D),J.stroke()};[()=>Y(64,64,30),()=>{C(64,28,64,100),C(28,64,100,64)},()=>C(28,64,100,64),()=>C(74,20,42,68,84,62,54,108),()=>{for(let I=0;I<3;I++)C(56,40+I*24,104,40+I*24);J.beginPath(),J.arc(50,64,30,1.57,4.71),J.fill()},()=>C(36,88,64,36,92,88,36,88),()=>{Y(64,64,30,-2.4,2),C(64,64,64,28)},()=>{for(let I=0;I<3;I++)J.beginPath(),J.ellipse(64+Math.cos(I*2.09)*22,64+Math.sin(I*2.09)*22,22,12,I*2.09,0,7),J.fill()},()=>{C(64,24,38,74),C(64,24,90,74),Y(64,78,27,0,3.14)},()=>{C(36,104,36,26,96,26,82,46,96,66,36,66)},()=>{Y(64,64,17);for(let I=0;I<8;I++)C(64+Math.cos(I*.785)*29,64+Math.sin(I*.785)*29,64+Math.cos(I*.785)*42,64+Math.sin(I*.785)*42)},()=>{C(26,42,102,42,102,94,26,94,26,42),C(44,30,44,42),C(84,30,84,42)},()=>C(34,76,64,44,94,76),()=>C(34,48,64,80,94,48),()=>{Y(64,100,62,-2.4,-.75),C(64,100,92,48)},()=>{C(64,24,64,74),Y(64,88,15)}].forEach((I,W)=>{J.save(),J.translate(W*128,0),I(),J.restore()})},{srgb:!1}),w=o({color:16777215,roughness:.36,vertexColors:!0},"",{u:{tI:{value:S}},pf:"uniform sampler2D tI; varying vec4 vB;",rough:"if(vB.z>=0.&&max(abs(vB.x),abs(vB.y))<1.){ vec2 du=vec2((vB.z+vB.x*.42+.5)/16.,vB.y*.42+.5); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.66),texture2D(tI,du).r); }",emi:"totalEmissiveRadiance+=vColor.rgb*max(vB.w,0.);"});{let J=w.onBeforeCompile;w.onBeforeCompile=C=>{J(C),C.vertexShader=C.vertexShader.replace("varying vec3 vO;","attribute vec4 aB; varying vec4 vB; varying vec3 vO;").replace("vO=position;","vO=position; vB=aB;")}}let b=(J,C,Y=0,H=-1,I=null)=>{let W=J.attributes.position,z=W.count,G=new Float32Array(z*3),D=new Float32Array(z*4),F=new He(C),L=J.attributes.normal;for(let X=0;X<z;X++){G.set([F.r,F.g,F.b],X*3);let ae=H>=0&&L.getZ(X)<-.35;D.set([I?-(W.getX(X)-I[0])/I[2]:0,I?(W.getY(X)-I[1])/I[2]:0,ae?H:-1,Y],X*4)}return J.setAttribute("color",new ft(G,3)),J.setAttribute("aB",new ft(D,4)),J},x=J=>(J.userData.keep=!0,J),M=(J,C,Y,H=.0055,I=Math.PI/2)=>[v(H,.005,J,C,Y,I,H*.86,10)];{let J=z=>Math.pow(Math.max(0,Math.cos(Pe((z-_)/.27,-1,1)*Math.PI/2)),.55),C=[],Y=[];for(let z=0;z<=72;z++){let G=.94-1.88*z/72,D=J(G),F=Math.abs(G)/.94,L=.765+.075*D-.035*F*F,X=.66-.045*D+.1*F*F,ae=1.58-.42*F*F;C.push([[G,.795-.02*F,ae],[G,.805+.012*D,ae-.25],[G,.8+.032*D-.015*F,X+.32],[G,L+.012,X+.1],[G,L+.004,X+.02],[G,L-.008,X],[G,L-.022,X+.006]]);let Ae=D>.02?1:0;Y.push([[G,L-.018,X+.006],[G,L-.03,X+.06*Ae+.012],[G,.655,X+.09*Ae+.015],[G,.6,X+.03],[G,.36,X+.12]])}m(Kn(C,(z,G)=>[z,G],!1),c),m(Kn(Y,(z,G)=>[z,G],!1),l);let I=[];for(let z=0;z<=72;z++){let G=.94-1.88*z/72,D=J(G),F=Math.abs(G)/.94;I.push(Nt(G,.765+.075*D-.035*F*F-.01,.66-.045*D+.1*F*F-.001))}m(new Ci(new mi(I),120,.0052,8),h);let W=[];for(let z=0;z<14;z++){let G=.88-z*.135;if(Math.abs(G-_)<.24)continue;let D=Math.abs(G)/.94;W.push(v(.0055,.006,G,.7,.688+.1*D*D-.005,Math.PI/2,.0045,12))}m(y(W),d)}let P=i.lvl>1?.75:.625,R=document.createElement("canvas");R.width=1024*P,R.height=400*P;let B=new or(R);B.colorSpace=Li,B.generateMipmaps=!1,B.minFilter=bt,B.anisotropy=1;let O=new Ot;O.position.set(_,.779,.6),O.rotation.set(-.2,Math.PI,0,"YXZ"),e.add(O),m(p(.372,.152,.016,0,0,-.012,0,0,0,.012),u,O);let k=new Vt({map:B,color:new He(1.25,1.25,1.25)}),Z=x(new et(new $t(.358,.14),k));Z.position.z=.0025,Z.frustumCulled=!1,O.add(Z),k.onBeforeCompile=J=>{J.fragmentShader=J.fragmentShader.replace("#include <map_fragment>","vec2 qx=dFdx(vMapUv)*.25,qy=dFdy(vMapUv)*.25; vec3 sc4=texture2D(map,vMapUv+qx+qy*.5).rgb+texture2D(map,vMapUv-qx-qy*.5).rgb+texture2D(map,vMapUv+qy-qx*.5).rgb+texture2D(map,vMapUv-qy+qx*.5).rgb; diffuseColor.rgb*=pow(sc4*.25,vec3(2.2));").replace("#include <opaque_fragment>",`#include <opaque_fragment>
gl_FragColor.a=0.;`)},k.customProgramCacheKey=()=>"ekran";{let J=(z,G,D,F=0)=>{let L=new Ln,X=z/2-D,ae=G/2-D;return L.absarc(X,ae+F,D,0,Math.PI/2),L.absarc(-X,ae+F,D,Math.PI/2,Math.PI),L.absarc(-X,-ae+F,D,Math.PI,1.5*Math.PI),L.absarc(X,-ae+F,D,1.5*Math.PI,2*Math.PI),L.closePath(),L},C=J(.468,.206,.078,.006);C.holes.push(J(.384,.166,.02));let Y=new kn(C,{depth:.03,bevelEnabled:!0,bevelSize:.005,bevelThickness:.007,bevelSegments:4,curveSegments:18});Y.translate(0,0,-.022),m(Y,l,O);let H=J(.478,.214,.082,.008);H.holes.push(J(.46,.196,.074,.008));let I=new kn(H,{depth:.052,bevelEnabled:!0,bevelSize:.002,bevelThickness:.003,bevelSegments:2,curveSegments:18});I.translate(0,0,-.04),m(I,h,O);let W=[];for(let z of[-.212,.212])for(let G of[-.045,.055])W.push(...M(z,G,.018,.0048));m(y(W),d,O);for(let z of[1,-1])m(b(v(.0042,.004,z*.214,.005,.017),z>0?1622090:13666832,2.2),w,O)}let ne=[];for(let J=0;J<10;J++){let C=new Vt({color:328965});Km(C);let Y=new et(new mn(.017,.0055,.004),C);Y.position.set((J-4.5)*.024,.0745,.0035),Y.frustumCulled=!1,x(Y),O.add(Y),ne.push(C)}let te=new Ot,Q=new Ot;Q.position.set(_,.64,.43),Q.rotation.x=.36,Q.add(te),e.add(Q);{let J=new Ln,C=[[0,.032],[.05,.036],[.082,.066],[.108,.084],[.132,.078],[.142,.052],[.136,.015],[.128,-.03],[.122,-.066],[.096,-.092],[.055,-.1],[0,-.102]],Y=[...C,...C.slice(1,-1).reverse().map(L=>[-L[0],L[1]])];J.moveTo(...Y[0]),J.splineThru(Y.slice(1).concat([Y[0]]).map(L=>new Me(...L)));for(let L of[1,-1]){let X=new Rs;X.moveTo(L*.104,-.012),X.bezierCurveTo(L*.09,-.012,L*.084,-.03,L*.086,-.046),X.bezierCurveTo(L*.088,-.066,L*.104,-.07,L*.109,-.056),X.bezierCurveTo(L*.114,-.04,L*.116,-.012,L*.104,-.012),J.holes.push(X)}let H=new kn(J,{depth:.014,bevelEnabled:!0,bevelSize:.0035,bevelThickness:.0035,bevelSegments:3,curveSegments:40});H.translate(0,0,-.007),m(H,l,te);for(let L of[1,-1]){let X=new mi([Nt(L*.088,.08,0),Nt(L*.122,.092,-.002),Nt(L*.146,.07,-.004),Nt(L*.149,.03,-.004),Nt(L*.143,-.012,-.003),Nt(L*.137,-.055,-.002),Nt(L*.116,-.094,0),Nt(L*.085,-.1,0)]),ae=new Ci(X,64,.0165,14),Ae=ae.attributes.position;for(let we=0;we<=64;we++){let be=we/64,ee=.72+.4*Lt(0,.22,be)*(1-Lt(.8,1,be))+.05*Math.cos(be*38)*Lt(.3,.4,be)*(1-Lt(.65,.75,be)),Le=X.getPointAt(be);for(let pe=0;pe<=14;pe++){let ue=we*15+pe;Ae.setXYZ(ue,Le.x+(Ae.getX(ue)-Le.x)*ee,Le.y+(Ae.getY(ue)-Le.y)*ee,Le.z+(Ae.getZ(ue)-Le.z)*ee*1.12)}}ae.computeVertexNormals(),m(ae,h,te);let U=new Ln;U.moveTo(L*.052,.03),U.bezierCurveTo(L*.07,.05,L*.088,.076,L*.112,.074),U.bezierCurveTo(L*.13,.066,L*.128,.01,L*.121,-.004),U.bezierCurveTo(L*.108,-.012,L*.088,-.01,L*.078,-.028),U.bezierCurveTo(L*.07,-.05,L*.05,-.05,L*.048,-.03),U.closePath();let ke=new kn(U,{depth:.006,bevelEnabled:!0,bevelSize:.002,bevelThickness:.002,bevelSegments:2,curveSegments:14});ke.translate(0,0,-.018),m(ke,u,te),m(p(.052,.075,.004,L*.1,.022,.03,0,L*.25,L*.12,.008),l,te)}let I=[[.062,.022,11538952,1],[.084,.046,12618248,2],[.108,.058,1382170,3],[.106,.034,10817288,4],[.086,.018,805536,5],[.108,.01,682536,6],[.062,-.004,12618248,7]],W=[],z=[];for(let L of[1,-1])for(let[X,ae,Ae,U]of I){let ke=L*X;W.push((()=>{let ee=new Ps(.0088,.0016,8,24);return ee.translate(ke,ae,-.0205),ee})()),z.push(v(.0085,.004,ke,ae,-.0195));let we=L<0?[805536,682536,10817288,1382170,12618248,9079950,11538952][U-1]:Ae,be=new Cs(.0069,18,8,0,6.283,0,1.25);be.rotateX(-Math.PI/2),be.scale(1,1,.55),be.translate(ke,ae,-.0205),m(b(be,we,.14,U-1,[ke,ae,.0068]),w,te)}m(y(W),d,te),m(y(z),f,te);let G=fn(256,256,L=>{L.fillStyle="#0b0b0c",L.beginPath(),L.arc(128,128,128,0,7),L.fill(),L.strokeStyle="#d8d8d4";for(let X=0;X<24;X++){let ae=X/24*6.283;L.lineWidth=X%2?3:7,L.beginPath(),L.moveTo(128+Math.cos(ae)*(X%2?104:96),128+Math.sin(ae)*(X%2?104:96)),L.lineTo(128+Math.cos(ae)*120,128+Math.sin(ae)*120),L.stroke()}L.strokeStyle="#b01208",L.lineWidth=9,L.beginPath(),L.arc(128,128,122,-.5,.6),L.stroke()}),D=o({map:G,roughness:.5},"",{keepMap:!0});for(let[L,X,ae,Ae]of[[.043,-.066,.0195,1711135],[-.043,-.066,.0195,1711135],[0,-.082,.0125,8129799]]){let U=new pi(ae,40);U.rotateY(Math.PI),U.translate(L,X,-.0112),m(U,D,te),m(b(y([v(ae*.6,.013,L,X,-.017,-Math.PI/2,ae*.52,20),p(ae*.16,ae*1.05,.004,L,X,-.0245)]),Ae),w,te);let ke=p(ae*.1,ae*.45,.002,L,X+ae*.28,-.0268);m(b(ke,14211284),w,te)}let F=[];for(let L=0;L<6;L++){let X=L/6*6.283+.52;F.push(v(.0032,.004,Math.cos(X)*.026,-.022+Math.sin(X)*.026,-.0125,Math.PI/2,.0028,6))}m(y(F),d,te),m(v(.036,.004,0,-.022,-.0108,Math.PI/2,.036,40),c,te),m(v(.013,.006,0,-.022,-.0125,Math.PI/2,.012,30),d,te);for(let L of[1,-1])m(v(.0062,.008,L*.113,.0735,-.019,-Math.PI/2,.005,16),d,te);m(v(.032,.05,0,-.022,.034),d,te),m(v(.026,.4,0,-.022,.24),u,te)}{let J=await new go().loadAsync("assets/handR.glb"),C;J.scene.updateMatrixWorld(!0),J.scene.traverse(pe=>{pe.isSkinnedMesh&&(C=pe)});let Y=C.geometry.clone(),H=C.skeleton.bones,I=H.map(pe=>pe.name),W=H.map(pe=>pe.getWorldPosition(Nt(0,0,0))),z=H.map(()=>new Ye),G=(pe,ue,A)=>new Ye().makeTranslation(pe.x,pe.y,pe.z).multiply(new Ye().makeRotationAxis(ue.clone().normalize(),A)).multiply(new Ye().makeTranslation(-pe.x,-pe.y,-pe.z)),D={"index-finger":[0,.72,1.05,.55],"middle-finger":[0,.95,1.15,.65],"ring-finger":[0,1.02,1.15,.7],"pinky-finger":[0,1.05,1.1,.65]};for(let pe in D){let ue=new Ye;["metacarpal","phalanx-proximal","phalanx-intermediate","phalanx-distal","tip"].forEach((A,E)=>{let $=I.indexOf(pe+"-"+A);$<0||(D[pe][E]&&(ue=ue.clone().multiply(G(W[$],Nt(0,0,-1),D[pe][E]))),z[$]=ue)})}{let pe=new Ye;["metacarpal","phalanx-proximal","phalanx-distal","tip"].forEach((ue,A)=>{let E=I.indexOf("thumb-"+ue);if(E<0)return;let $=[.1,.3,.45][A];$&&(pe=pe.clone().multiply(G(W[E],A?Nt(0,.7,-.6):Nt(1,0,0),$))),z[E]=pe})}let F=Y.attributes.position,L=Y.attributes.normal,X=Y.attributes.skinIndex,ae=Y.attributes.skinWeight,Ae=Nt(0,0,0),U=Nt(0,0,0),ke=Nt(0,0,0),we=new Float32Array(F.count*3);for(let pe=0;pe<F.count;pe++){Ae.fromBufferAttribute(F,pe),U.fromBufferAttribute(L,pe).normalize(),we.set([Ae.x,Ae.y,Ae.z],pe*3),Ae.addScaledVector(U,.0021),ke.set(0,0,0);let ue=Nt(0,0,0);for(let A=0;A<4;A++){let E=ae.getComponent(pe,A);if(!E)continue;let $=z[X.getComponent(pe,A)];ke.addScaledVector(Ae.clone().applyMatrix4($),E),ue.addScaledVector(U.clone().transformDirection($),E)}F.setXYZ(pe,ke.x,ke.y,ke.z),ue.normalize(),L.setXYZ(pe,ue.x,ue.y,ue.z)}let be=new Mt;be.setAttribute("position",F.clone()),be.setAttribute("normal",L.clone()),be.setAttribute("aRest",new ft(we,3)),be.setIndex(Y.index.clone());let ee=o({color:4014152,roughness:.82,envMapIntensity:1.5},`vec3 r=vRest; float kn=texture2D(uNoise,r.yz*26.).b; vec2 mesh=fract(r.yz*520.+vec2(0.,.5*step(.5,fract(r.y*260.)))); float ms=smoothstep(.22,.45,length(mesh-.5)); float mfd=clamp(1.3-length(fwidth(r.yz))*520.,0.,1.); float bk=smoothstep(.030,.040,r.x); diffuseColor.rgb*=.62+.45*kn+.35*(ms-.5)*bk*mfd;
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
       float cu=smoothstep(.0500,.0508,r.y)*(1.-smoothstep(.0675,.0683,r.y)); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.115,.118,.125)*(.75+.5*kn),cu); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.36,.026,.018),smoothstep(.0013,.0006,abs(r.y-.0490))+smoothstep(.0013,.0006,abs(r.y-.0693)));`,{pf:"varying vec3 vRest;",rough:"roughnessFactor=mix(roughnessFactor,.45,max(pad,pan)*bk);"});{let pe=ee.onBeforeCompile;ee.onBeforeCompile=ue=>{pe(ue),ue.vertexShader=ue.vertexShader.replace("varying vec3 vO;","attribute vec3 aRest; varying vec3 vRest; varying vec3 vO;").replace("vO=position;","vO=position; vRest=aRest;")}}let Le=o({color:2764343,roughness:.9,envMapIntensity:1.3},"float an2=atan(vO.x,vO.z); float f=texture2D(uNoise,vec2(an2*.35,vO.y*2.6)).g; float f2=texture2D(uNoise,vec2(an2*.12+vO.y*1.3,vO.y*4.)).r; diffuseColor.rgb*=.40+.9*f*f2*2.; float st=smoothstep(.004,.003,abs(abs(an2-.4)-.34)*.045); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.40,.03,.022)*(.5+f),st*.9); float cf=smoothstep(.006,.0,vO.y); ");for(let pe of[-1,1]){let ue=new Ot,A=be;if(pe>0){A=be.clone();let K=A.attributes.position,Ee=A.attributes.normal;for(let N=0;N<K.count;N++)K.setX(N,-K.getX(N)),Ee.setX(N,-Ee.getX(N));let Te=A.index.array.slice();for(let N=0;N<Te.length;N+=3){let q=Te[N];Te[N]=Te[N+1],Te[N+1]=q}A.setIndex(new ft(Te,1))}let E=new Ye().makeBasis(Nt((pe<0,-1),0,0),Nt(0,0,-1),Nt(0,-1,0)),$=x(new et(A,ee));$.frustumCulled=!1,$.receiveShadow=!0,$.matrixAutoUpdate=!1;let _e=Nt(pe<0?-.004:.004,-.04,.014);$.matrix.copy(E).multiply(new Ye().makeTranslation(-_e.x,-_e.y,-_e.z)),ue.add($),ue.position.set(pe*.148,.02,-.002),ue.rotation.set(-.3,pe*.42,pe*-.1,"YXZ"),ue.scale.setScalar(1.06),te.add(ue);let ge=Nt(pe*.038,.002,-.092),ze=[];for(let K=0;K<=14;K++){let Ee=K/14;ze.push(new Me((.0325+.021*Lt(0,.55,Ee)+.0016*Math.sin(Ee*46)+.0012*Math.sin(Ee*23+pe))*(K===0?.86:1),Ee*.34))}let Be=new qi(ze,28),xe=x(new et(Be,Le));xe.frustumCulled=!1,xe.receiveShadow=!0,xe.position.copy(ge),xe.quaternion.setFromUnitVectors(Nt(0,1,0),Nt(pe*.3,-.42,-.86).normalize()),xe.scale.set(1,1,.86),ue.add(xe)}}let oe=(J,C,Y=24)=>new Ci(new mi(J.map(H=>Nt(...H)),!1,"catmullrom",.4),Y,C,12),se=o({color:1776671,roughness:.42,envMapIntensity:.9},"float gr=texture2D(uNoise,vO.zy*14.).b; diffuseColor.rgb*=.75+.5*gr;");for(let J of[1,-1]){m(oe([[J*.7,1.13,-.1],[J*.74,1.1,.18],[J*.855,.94,.72],[J*.93,.8,1.18],[J*.95,.55,1.3]],.024),se),m(oe([[J*.76,1.12,.02],[J*.815,1.07,.28],[J*.92,.93,.78],[J*.985,.79,1.25]],.04),c),m(oe([[J*.93,.8,1.18],[J*.93,.63,.5],[J*.92,.6,-.2]],.022),se);let C=[];for(let Y=0;Y<=16;Y++){let H=1.35-Y*.12;C.push([[J*.985,.8,H],[J*.95,.808,H],[J*.925,.785,H],[J*.935,.62,H],[J*.93,.3,H]])}m(Kn(J>0?C:C.map(Y=>Y),(Y,H)=>[Y,H],!1),l)}m(oe([[-.78,1.085,.1],[-.4,1.135,.1],[0,1.15,.1],[.4,1.135,.1],[.78,1.085,.1]],.03),c);{let J=[],C=[];for(let H of[1,-1]){let I=new Ln;I.moveTo(0,0),I.lineTo(.17,0),I.lineTo(.03,.105),I.closePath();let W=new kn(I,{depth:.004,bevelEnabled:!0,bevelSize:.003,bevelThickness:.002,bevelSegments:2});W.rotateY((H>0,-Math.PI/2)),W.translate(H>0?.926:-.922,.655,.4),m(W,u);for(let[G,D]of[[.415,.665],[.555,.665],[.436,.742]])J.push(v(.0052,.006,0,0,0,Math.PI/2,.0044,10).rotateY(Math.PI/2).translate(H*.922,D,G));for(let G=0;G<7;G++)J.push(v(.0046,.006,0,0,0,Math.PI/2,.004,10).rotateY(Math.PI/2).translate(H*.931,.772,1.02-G*.15));m(p(.006,.012,1.15,H*.931,.735,.55,0,0,0,.004),u);let z=[];for(let G=0;G<4;G++)z.push(new Ps(.0415,.0022,6,22).rotateX(1.571-.9).rotateY(H*.25).translate(H*(.8+G*.032),1.082-G*.04,.22+G*.137));m(y(z),h);for(let G=0;G<8;G++){let D=G/7;C.push(v(.0034,.004,0,0,0,Math.PI/2,.003,8).rotateY(H*-.9).translate(H*ct(.775,.905,D),ct(1.075,.925,D),ct(.27,.755,D)))}}m(y(J),d),m(y(C),d);let Y=new Ci(new mi([Nt(.92,.7,.98),Nt(.895,.655,.9),Nt(.89,.64,.8),Nt(.9,.665,.7),Nt(.921,.705,.64)]),30,.0075,8);Y.translate(0,-.69,0),Y.scale(1,1.9,1),Y.translate(0,.69,0),m(b(Y,5902090,.02),w)}{let J=new mn(2.1,.02,2.2);J.translate(0,.32,.3);let C=new mn(2.1,.5,.02);C.translate(0,.5,.92),m(y([J,C]),f)}{let J=new Ot;J.position.set(-.06,.575,.575),J.rotation.set(.62,0,0),e.add(J),m(p(.186,.216,.03,0,0,.002,0,0,0,.014),l,J),m(p(.16,.188,.01,0,0,-.016,0,0,0,.01),u,J);let C=[11,7,8,10,12,13,14,15,1,2,9,3,5,0,6,4,12,13,10,7];for(let H=0;H<4;H++)for(let I=0;I<5;I++){let W=[[0,1,11539466,1.5],[3,0,690736,1.2],[1,3,807088,.9],[2,1,12614152,.8]].find(D=>D[0]===H&&D[1]===I),z=(1.5-H)*.0365,G=(2-I)*.035;m(b(p(.029,.028,.008,z,G,-.024,0,0,0,.0045),W?W[2]:1842722,W?W[3]:0,C[H*5+I],[z,G,.0125]),w,J)}let Y=[];for(let H of[-.083,.083])for(let I of[-.098,.098])Y.push(...M(H,I,-.016,.0042));m(y(Y),d,J)}{let J=new Ot;J.position.set(.045,.735,.64),J.rotation.set(-.12,0,0),e.add(J);let C=new Ln;C.moveTo(.085,.05),C.bezierCurveTo(.055,.066,-.05,.06,-.092,.03),C.bezierCurveTo(-.112,.012,-.112,-.03,-.092,-.044),C.lineTo(.06,-.06),C.bezierCurveTo(.085,-.058,.092,-.02,.085,.05);let Y=new kn(C,{depth:.022,bevelEnabled:!0,bevelSize:.004,bevelThickness:.005,bevelSegments:3,curveSegments:14});Y.translate(0,0,-.005),m(Y,l,J);let H=[],I=[];[[.058,.026,0],[.018,.032,1],[-.024,.026,2],[-.064,.01,3],[.058,-.016,4],[.016,-.014,5],[-.028,-.02,6]].forEach(([z,G,D])=>{let F=new Ps(.0128,.0026,8,26);F.translate(z,G,-.0115),H.push(F),I.push(v(.0118,.006,z,G,-.0105,Math.PI/2,.0118,20));let L=[2369066,11538952,2369066,13619146,12618248,2369066,805536][D],X=v(.0086,.01,z,G,-.0165,-Math.PI/2,.0078,20);m(b(X,L,D===1?.5:.06,[0,3,7,-1,10,14,8][D],[z,G,.0085]),w,J)}),m(y(H),d,J),m(y(I),f,J);let W=[];for(let[z,G]of[[.076,.04],[-.092,-.03],[.066,-.05],[-.09,.018]])W.push(...M(z,G,-.0105,.004));m(y(W),d,J)}{let J=ee=>.688+.1*Math.pow(Math.abs(ee)/.94,2),C=[],Y=[],H=[],I=[],W=new Ln,z=.25,G=.062;W.absarc(z-.02,G-.02,.02,0,1.571),W.absarc(-z+.02,G-.02,.02,1.571,3.142),W.absarc(-z+.02,-G+.02,.02,3.142,4.712),W.absarc(z-.02,-G+.02,.02,4.712,6.283),W.closePath();let D=new Rs,F=z-.014,L=G-.014;D.absarc(F-.012,L-.012,.012,0,1.571),D.absarc(-F+.012,L-.012,.012,1.571,3.142),D.absarc(-F+.012,-L+.012,.012,3.142,4.712),D.absarc(F-.012,-L+.012,.012,4.712,6.283),D.closePath(),W.holes.push(D);let X=new kn(W,{depth:.012,bevelEnabled:!0,bevelSize:.003,bevelThickness:.004,bevelSegments:2,curveSegments:8}),ae=new Ot;ae.position.set(-.46,.672,.688),ae.rotation.set(-.05,.115,0),e.add(ae),m(X,u,ae),m(p(.47,.096,.004,0,0,.012),f,ae);for(let ee=0;ee<9;ee++){let Le=.205-ee*.0515;for(let pe of[.0555,-.0555])C.push(...M(Le,pe,-.006,.0036))}for(let ee=0;ee<5;ee++){let Le=.19-ee*.05;if(I.push(p(.036,.066,.006,Le,.004,.006,0,0,0,.004)),C.push(v(.0085,.005,Le,-.004,.001,Math.PI/2,.0085,6)),C.push(v(.003,.026,Le,ee%2?.006:-.012,-.01,Math.PI/2+(ee%2?.5:-.5),.0046,10)),ee===1||ee===3){let pe=ee===3;H.push(b(p(.026,.032,.014,Le,pe?.034:.01,pe?-.01:-.014,pe?.9:.25,0,0,.004),ee===1?11538952:13076998,.1))}H.push(b(v(.0026,.003,Le,-.024,.0015,Math.PI/2,.0026,10),[1622090,13638156,1622090,13666832,1622090][ee],ee===2?0:2.4))}I.push(p(.13,.074,.01,-.14,0,.006,0,0,0,.005));for(let ee=0;ee<6;ee++)for(let Le=0;Le<3;Le++)H.push(b(p(.0135,.015,.007,-.088-ee*.0205,.021-Le*.021,-.002),[10099216,1724314,12159506,2783797,9408916,11688464][(ee*5+Le*7)%6],.05));m(y(I),u,ae),m(y(C),d,ae);for(let ee of H)m(ee,w,ae);for(let[ee,Le,pe,ue]of[[-.8,.69,.726,.17],[.78,.69,.722,-.17]]){let A=new Ot;A.position.set(ee,Le,pe),A.rotation.set(-.1,ue,0),e.add(A);let E=new Ps(.036,.0052,10,36);m(E,d,A),m(v(.036,.004,0,0,.012,Math.PI/2,.036,30),f,A);let $=[];for(let _e=-2;_e<=2;_e++){let ge=Math.sqrt(.0011560000000000001-(_e*.0125)**2);$.push(p(ge*2,.0022,.014,0,_e*.0125,.002,.45))}$.push(p(.0024,.066,.012,0,0,.004)),m(y($),u,A),m(b(v(.0055,.01,0,0,-.006,-Math.PI/2,.0048,14),1842722),w,A)}{let ee=new Ot;ee.position.set(-.188,.722,.676),e.add(ee),m(v(.016,.006,0,0,0,Math.PI/2,.016,24),d,ee),m(v(.0045,.03,0,0,-.016),d,ee),m(b(p(.052,.014,.012,0,0,-.034,0,0,0,.005),11538952,.16),w,ee)}let Ae=(ee,Le)=>{let pe=new mi(ee.map(E=>Nt(...E))),ue=new Ci(pe,90,Le,9),A=ue.attributes.position;for(let E=0;E<=90;E++){let $=E/90,_e=pe.getPointAt($),ge=1+.1*Math.sin(E*2.6);for(let ze=0;ze<=9;ze++){let Be=E*10+ze;A.setXYZ(Be,_e.x+(A.getX(Be)-_e.x)*ge,_e.y+(A.getY(Be)-_e.y)*ge,_e.z+(A.getZ(Be)-_e.z)*ge)}}return ue.computeVertexNormals(),ue};m(Ae([[-.2,.585,.7],[-.32,.56,.705],[-.5,.575,.72],[-.68,.56,.745],[-.88,.59,.79]],.0085),h),m(Ae([[-.19,.565,.705],[-.34,.535,.71],[-.55,.545,.735],[-.74,.52,.77],[-.9,.545,.8]],.0062),h);let U=[];for(let ee of[-.26,-.42,-.6,-.78])U.push(p(.01,.044,.022,ee,.556,J(ee)+.018,0,0,0,.003));m(y(U),d);let ke=[];for(let ee=0;ee<150;ee++){let Le=.925-ee*.01235,pe=Math.pow(Math.max(0,Math.cos(Pe((Le-_)/.27,-1,1)*Math.PI/2)),.55),ue=Math.abs(Le)/.94,A=.765+.075*pe-.035*ue*ue,E=.66-.045*pe+.1*ue*ue;ke.push(p(.0066,.0016,.0018,Le,A+.0125,E+.06))}m(b(y(ke),9181714,.05),w);let we=[],be=[];for(let[ee,Le]of[[-.4,26],[.62,16]]){for(let pe=0;pe<Le;pe++)we.push(p(.0045,.007,.04,ee+(pe-Le/2)*.0125,.8155,1.205,-.04,.32));be.push(p(Le*.0125+.018,.004,.056,ee,.8125,1.205,-.04,0,0))}m(y(we),u),m(y(be),f)}{let J=[p(.215,.2,.62,-.06,.4,.34,-.1,0,0,.03)];m(y(J),c),m(v(.011,.2,-.175,.545,.4,.28,.009,14),d),m(b(new Cs(.019,18,12).translate(-.175,.643,.428),1316119),w),m(p(.03,.085,.03,-.175,.6,.416,.28,0,0,.008),h)}let de=new Vt({color:16777215});Km(de);let Re=[];de.userData.out=!0;let De=J=>{let C=J.clone();return C.onBeforeCompile=J.onBeforeCompile,C.customProgramCacheKey=J.customProgramCacheKey,C.userData.out=!0,C},$e=De(l),ce=De(u);for(let J of[1]){let C=new Ot;C.position.set(1.18,.905,.88),C.rotation.y=Math.PI+.52,C.scale.setScalar(1.45),e.add(C);let Y=new Ln,H=.105,I=.056;Y.moveTo(-H,-I*.7),Y.bezierCurveTo(-H,-I,-H*.8,-I,-H*.6,-I),Y.lineTo(H*.6,-I*.85),Y.bezierCurveTo(H,-I*.8,H,I*.2,H*.9,I*.6),Y.bezierCurveTo(H*.7,I*1.05,-H*.6,I*1.05,-H*.85,I*.8),Y.bezierCurveTo(-H,I*.6,-H,0,-H,-I*.7);let W=new kn(Y,{depth:.02,bevelEnabled:!0,bevelSize:.01,bevelThickness:.045,bevelSegments:6,curveSegments:14});W.translate(0,0,-.07),m(W,$e,C);let z=new aa(Y,20),G=z.attributes.position,D=z.attributes.uv;for(let L=0;L<G.count;L++){let X=(G.getX(L)/H+1)/2,ae=(G.getY(L)/I+1)/2;D.setXY(L,(.02+(1-X)*.46)*2,.12+ae*.72)}z.scale(.96,.94,1),z.translate(0,0,5e-4);let F=x(new et(z,de));F.frustumCulled=!1,C.add(F),Re.push(F),m(oe([[0,-.05,-.04],[J*-.02,-.1,-.02],[J*-.06,-.16,0]],.014),ce,C)}let re=R.getContext("2d",{willReadFrequently:!0});re.scale(P,P);let Ce=0,Oe='"Bahnschrift","DIN Alternate","Roboto Condensed","Arial Narrow",Arial,sans-serif',ve=(J,C,Y,H,I="#fff",W="left",z=600)=>{re.font=z+" "+H+"px "+Oe,re.fillStyle=I,re.textAlign=W,re.fillText(J,C,Y)};function je(J,C){if(C-Ce<80)return;Ce=C,re.fillStyle="#030507",re.fillRect(0,0,1024,400),re.textBaseline="alphabetic";let Y=re.createLinearGradient(0,60,0,400);Y.addColorStop(0,"#0b1a30"),Y.addColorStop(1,"#05080c");let H=40,I=Math.round(Pe((J.rpm-2e3)/6600,0,1)*H);for(let G=0;G<H;G++)re.fillStyle=G<I?G>35?"#ff2b1c":G>28?"#ffb300":"#25d95a":"#1b2126",re.fillRect(14+G*25,10,20,26);ve(J.gear,96,206,190,J.rpm>8200?"#ff4330":"#fff","center",700),ve("BIEG",96,252,40,"#9fb0bd","center"),ve(String(Math.round(J.rpm/10)*10),96,306,44,"#fff","center"),re.fillStyle=Y,re.fillRect(196,50,238,266),ve("OSTATNIE",315,88,38,"#9fb0bd","center"),ve(J.last,315,132,46,"#fff","center"),ve("NAJLEPSZE",315,178,38,"#9fb0bd","center"),ve(J.best,315,222,46,"#cda0ff","center"),ve("OKR. "+J.lap,315,292,54,"#fff","center",700),re.strokeStyle="#4a5b68",re.lineWidth=3,re.strokeRect(448,50,320,266),ve("POZ. "+J.pos,464,92,40,"#fff","left",700),ve(J.delta,756,92,34,"#ffb13d","right"),ve(String(J.kmh),608,240,164,"#fff","center",700),ve("km/h",608,296,40,"#9fb0bd","center");let W=(G,D,F,L,X)=>{ve(F,G,350,34,"#9fb0bd"),re.fillStyle="#171d22",re.fillRect(G,360,D,30),re.fillStyle=X,re.fillRect(G,360,D*L,30)};if(W(16,220,"HAMULEC",J.brk,"#ff3b2b"),W(254,220,"GAZ",J.thr,"#2bd45c"),W(492,276,"NITRO",J.nitro,"#2fa8ff"),ve("OLEJ "+J.oil+"\xB0",900,346,36,"#dfe6ea","center"),ve("OPONY "+J.tr+"\xB0",900,386,36,J.tc==="W\u0141."?"#dfe6ea":"#ffb13d","center"),J.map){re.save(),re.translate(898,184);let G=J.map.scale*1.75;re.strokeStyle="#d5dde3",re.lineWidth=7,re.beginPath(),J.map.pts.forEach((D,F)=>{let L=-(D[0]-J.map.cx)*G,X=-(D[1]-J.map.cz)*G;F?re.lineTo(L,X):re.moveTo(L,X)}),re.closePath(),re.stroke();for(let D of J.map.cars)re.fillStyle=D[2]?"#ff3b2b":"#9fb0bd",re.beginPath(),re.arc(-(D[0]-J.map.cx)*G,-(D[1]-J.map.cz)*G,D[2]?11:7,0,7),re.fill();re.restore()}B.needsUpdate=!0;let z=Math.round(Pe((J.rpm-5600)/2700,0,1)*10);ne.forEach((G,D)=>{let F=D<z&&!(z>=10&&C%140<60);G.color.set(F?D<4?1638208:D<7?16761856:16716808:658188),F&&G.color.multiplyScalar(3.2)})}{e.updateMatrixWorld(!0);let J=new Map,C=new Map([[e,new Ye],[te,te.matrixWorld.clone().invert()]]),Y=[];e.traverse(H=>{if(!H.isMesh||H.userData.keep)return;let I=H;for(;I!==te&&I!==e;)I=I.parent;let W=H.geometry;W.index||W.setIndex([...Array(W.attributes.position.count).keys()]);let z=H.material===w;for(let D in W.attributes)["position","normal",...z?["color","aB"]:H.material.map?["uv"]:[]].includes(D)||W.deleteAttribute(D);W.applyMatrix4(new Ye().multiplyMatrices(C.get(I),H.matrixWorld));let G=J.get(I);G||J.set(I,G=new Map),(G.get(H.material)||G.set(H.material,[]).get(H.material)).push(W),Y.push(H)});for(let H of Y)H.parent.remove(H);for(let[H,I]of J)for(let[W,z]of I){let G=new et(dn(z),W);G.frustumCulled=!1,G.receiveShadow=!0,H.add(G);for(let D of z)D.dispose()}e.traverse(H=>{H.isMesh&&(H.renderOrder=-10)})}return{root:e,wheel:te,draw:je,mirrorMat:de,cab:s,dispPos:O.position.clone()}}function Km(i){return i.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace("#include <opaque_fragment>",`#include <opaque_fragment>
gl_FragColor.a=0.;`)},i.customProgramCacheKey=()=>"mb0",i}var R2="uniform mat4 iP; vec3 vp(vec2 uv){ vec4 p=iP*vec4(vec3(uv,TL(d,uv).r)*2.-1.,1.); return p.xyz/p.w; } float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}",$m=null;function Jm(i){let e=yt,t="shadowmap_pars_fragment";if($m??=e[t],e[t]=$m,i.lvl<2)return;let n=e[t].lastIndexOf("float getShadow( sampler2D shadowMap"),s=e[t].lastIndexOf("#else",n),r=e[t].indexOf("#if NUM_SUN_LIGHT_SHADOWS > 0",s);if(n<0||s<0||r<0){console.error("three: zmienil sie chunk cieni");return}e[t]=e[t].slice(0,s)+`#else
    #define PCSS_B ${i.lvl>2?14:8}
    #define PCSS_N ${i.lvl>2?28:14}
    vec2 pcssV(int i,float n,float phi){ float r=sqrt((float(i)+.5)/n),t=float(i)*2.399963+phi; return vec2(cos(t),sin(t))*r; }
    float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ){ vec3 c=shadowCoord.xyz/shadowCoord.w; c.z+=shadowBias; if(c.x<0.||c.x>1.||c.y<0.||c.y>1.||c.z>1.) return 1.;
      float pcssR=shadowRadius; float phi=6.2831853*fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))); float s=0.,n=0.; vec2 rs=vec2(1.1*pcssR);
      for(int i=0;i<PCSS_B;i++){ float z=textureLod(shadowMap,c.xy+pcssV(i,float(PCSS_B),phi)*rs,0.).r; if(z<c.z-.00012){ s+=z; n+=1.; } }
      if(n<.5) return 1.; float w=clamp((c.z-s/n)*450.*.040,.028,1.1)*pcssR; float l=0.; float bz=.00003+w*.0035;
      for(int i=0;i<PCSS_N;i++) l+=step(c.z-bz,textureLod(shadowMap,c.xy+pcssV(i,float(PCSS_N),phi+1.7)*max(w,.6/shadowMapSize.x),0.).r);
      l/=float(PCSS_N); vec2 e=smoothstep(vec2(.5),vec2(.44),abs(c.xy-.5)); return mix(1.,l,shadowIntensity*e.x*e.y); }
  #endif
  `+e[t].slice(r)}var eh=class{constructor(e,t){this.M=e,this.pass=t,this.hal=[];for(let n=1;n<=16;n++){let s=(r,o)=>{let a=1,l=0;for(;r>0;)a/=o,l+=a*(r%o),r=Math.floor(r/o);return l};this.hal.push([s(n,2)-.5,s(n,3)-.5])}this.n=0}setup(e,t,n,s){this.dispose(),this.Q=s,this.w=t,this.h=n;let r=s.lvl>2,o=Kt,a=bt,l={depthBuffer:!1,minFilter:a,magFilter:a};this.rt={ao:e(t/2,n/2,{...l}),vol:e(t/(r?2:3),n/(r?2:3)),hdr:e(t,n),h0:e(t,n),h1:e(t,n)},(r||s.dof)&&(this.rt.dof=e(t,n));let c=()=>({value:new Me}),h=()=>({value:new Ye}),u=()=>({value:null}),d=this.M;this.ao=d(`uniform sampler2D d; varying vec2 vU; uniform vec2 px; uniform mat4 mP; uniform vec3 sunV; uniform float sunK,fr; ${R2}
      void main(){ float z0=TL(d,vU).r; if(z0>=.99999){ gl_FragColor=vec4(1.); return; } vec3 P=vp(vU); float dist=-P.z; if(dist>140.){ gl_FragColor=vec4(1.); return; }
        vec3 r=vp(vU+vec2(px.x,0.))-P,l=P-vp(vU-vec2(px.x,0.)),t=vp(vU+vec2(0.,px.y))-P,b=P-vp(vU-vec2(0.,px.y)); vec3 dx=abs(r.z)<abs(l.z)?r:l,dy=abs(t.z)<abs(b.z)?t:b; vec3 N=normalize(cross(dx,dy)); 
        float R=min(1.5,dist*.30); vec2 ru=vec2(mP[0][0],mP[1][1])*.5*R/dist; ru*=min(1.,.16/max(ru.x,ru.y)); float ph=ign(gl_FragCoord.xy+fr*5.588)*6.2831853; float oc=0.;
        for(int i=0;i<NA;i++){ float k=(float(i)+.5)/float(NA); float a=float(i)*2.399963+ph; vec2 q=vU+vec2(cos(a),sin(a))*ru*mix(.06,1.,k); vec3 v=vp(q)-P; float dd=dot(v,v); float fa=clamp(1.-dd/(R*R),0.,1.); oc+=max(dot(v,N)/sqrt(dd+1e-6)-.10-.0012*dist,0.)*fa; }
        float ao=pow(clamp(1.-oc*2.1/float(NA),0.,1.),1.35); ao=mix(ao,1.,smoothstep(70.,140.,dist));
        // cien kontaktowy: krotki marsz po glebi w strone slonca
        float cs=1.; if(sunK>0.&&dist<45.&&dot(N,sunV)>.02){ float len=min(.85,.12+dist*.05); vec3 o=P+N*(.012+dist*.0022); float j=ign(gl_FragCoord.xy+fr*3.17); for(int i=0;i<NC;i++){ float s=(float(i)+j)/float(NC); vec3 S=o+sunV*len*s; vec4 c=mP*vec4(S,1.); vec2 q=c.xy/c.w*.5+.5; if(q.x<0.||q.x>1.||q.y<0.||q.y>1.) break; float zz=vp(q).z; float df=zz-S.z; if(df>.012+dist*.0015&&df<.34){ cs=mix(0.,1.,s*s); break; } } cs=mix(cs,1.,smoothstep(25.,45.,dist)); }
        gl_FragColor=vec4(ao,mix(1.,cs,sunK),1.-dist/140.,1.); }`,{d:u(),px:c(),mP:h(),iP:h(),sunV:{value:new V},sunK:{value:0},fr:{value:0}},{NA:r?18:10,NC:r?14:8}),this.vol=d(`uniform sampler2D d,sm; varying vec2 vU; uniform mat4 iVP,smM; uniform vec3 cam,uSunCol,hp,hd,hc; uniform vec4 vk; uniform float fr,smO; uniform vec4 lp[NLP]; uniform vec3 lc; ${Yn} float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
      void main(){ vec4 p=iVP*vec4(vec3(vU,TL(d,vU).r)*2.-1.,1.); vec3 W=p.xyz/p.w; vec3 v=W-cam; float L=length(v); v/=L; L=min(L,vk.z); float j=ign(gl_FragCoord.xy+fr*5.588); vec3 S=vec3(0.); float c=dot(v,uSunDir); float g=.80; float ph=.0796*(1.-g*g)/pow(1.+g*g-2.*g*c,1.5)+.018; float x0=0.; float T=1.;
        for(int i=0;i<NV;i++){ float k=(float(i)+1.)/float(NV); float x1=k*k*L; float x=mix(x0,x1,j),dx=x1-x0; x0=x1; vec3 q=cam+v*x; float hh=max(q.y-uFogP.z,0.); float n=texture2D(uNoise,q.xz/83.+vec2(uTime*.011,q.y*.013)).g; float de=vk.x*exp(-hh*vk.y)*smoothstep(.15,.75,n+.12); float lit=0.;
          if(vk.w>0.){ lit=cloudShadow(q); if(smO>0.){ vec4 s=smM*vec4(q,1.); vec3 u=s.xyz/s.w; if(all(greaterThan(u,vec3(0.)))&&all(lessThan(u,vec3(1.)))) lit*=step(u.z-.0006,textureLod(sm,u.xy,0.).r); } }
          vec3 I=uSunCol*ph*lit*vk.w;
          if(hc.r>0.){ vec3 w=q-hp; float hd1=length(w); float ca=dot(w/hd1,hd); float hcn=smoothstep(.86,.985,ca)*(.5+.5*smoothstep(-.10,.02,-(w.y)/hd1+.0)); I+=hc*hcn/(1.+hd1*hd1*.018)*(.5+1.2*n); }
          for(int l=0;l<NLP;l++){ if(lp[l].w<=0.) break; vec3 w=q-lp[l].xyz; float dd=dot(w,w); float cn=smoothstep(.15,.9,-w.y/sqrt(dd+.01)); I+=lc*lp[l].w*(cn+.10)/(1.+dd*.030); }
          float a=1.-exp(-de*dx); S+=T*I*a; T*=1.-a; }
        gl_FragColor=vec4(S,T); }`,{...Ge,d:u(),sm:u(),iVP:h(),smM:h(),cam:{value:new V},hp:{value:new V},hd:{value:new V},hc:{value:new V},vk:{value:new vt},fr:{value:0},smO:{value:0},lp:{value:Array.from({length:6},()=>new vt)},lc:{value:new V}},{NV:r?30:16,NLP:6}),this.cmp=d(`uniform sampler2D t,d,ao,vol; varying vec2 vU; uniform vec2 pa,pv; uniform float aoK; float lz(vec2 u){ float z=TL(d,u).r; return 1./max(1.-z,1e-6); }
      void main(){ vec4 c=TL(t,vU); vec3 a=vec3(0.); float w=0.; float z0=clamp((1.-TL(ao,vU).b),0.,1.); for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){ vec3 s=TL(ao,vU+vec2(float(i),float(j))*pa*1.15).rgb; float k=exp(-abs(1.-s.b-z0)*140.*.9); a+=s*k; w+=k; } a/=max(w,1e-4);
        vec3 V=vec3(0.); float VT=0.; for(int i=0;i<4;i++){ vec4 s=TL(vol,vU+(vec2(float(i&1),float(i>>1))-.5)*pv*1.3); V+=s.rgb; VT+=s.a; } V*=.25; VT*=.25;
        float l=dot(c.rgb,vec3(.3,.59,.11)); float dir=smoothstep(.25,1.6,l); float k=mix(1.,a.r,aoK*mix(1.,.45,dir)); vec3 tint=mix(vec3(1.),c.rgb/max(l,.02)*.35+.65,.5*(1.-k)); c.rgb*=mix(vec3(k),vec3(k)*tint,.8)*mix(1.,mix(.42,1.,a.g),smoothstep(.02,.30,l)); 
        gl_FragColor=vec4(c.rgb*mix(1.,VT,.65)+V,c.a); }`,{t:u(),d:u(),ao:u(),vol:u(),pa:c(),pv:c(),aoK:{value:.9}}),this.taa=d(`uniform sampler2D t,h,d; varying vec2 vU; uniform mat4 iVP,pVP; uniform vec2 px,jit; uniform float rst; 
      vec3 Y(vec3 c){ return vec3(dot(c,vec3(.25,.5,.25)),dot(c,vec3(.5,0.,-.5)),dot(c,vec3(-.25,.5,-.25))); } vec3 iY(vec3 c){ float q=c.x-c.z; return vec3(q+c.y,c.x+c.z,q-c.y); } vec3 tm(vec3 c){ return c/(1.+max(c.r,max(c.g,c.b))); } vec3 itm(vec3 c){ return c/max(1.-max(c.r,max(c.g,c.b)),.004); }
      vec3 cr(vec2 uv){ vec2 s=1./px,p=uv*s-.5,f=fract(p),i=floor(p); vec2 w0=f*(-.5+f*(1.-.5*f)),w1=1.+f*f*(-2.5+1.5*f),w2=f*(.5+f*(2.-1.5*f)),w3=f*f*(-.5+.5*f),w12=w1+w2; vec2 p0=(i-.5)*px,q=(i+.5+w2/w12)*px,p3=(i+2.5)*px; vec4 c=vec4(TL(h,vec2(q.x,p0.y)).rgb,1.)*w12.x*w0.y+vec4(TL(h,vec2(p0.x,q.y)).rgb,1.)*w0.x*w12.y+vec4(TL(h,q).rgb,1.)*w12.x*w12.y+vec4(TL(h,vec2(p3.x,q.y)).rgb,1.)*w3.x*w12.y+vec4(TL(h,vec2(q.x,p3.y)).rgb,1.)*w12.x*w3.y; return max(c.rgb/c.a,0.); }
      void main(){ vec4 c0=TL(t,vU); float zc=1.; vec2 zo=vec2(0.); vec3 m1=vec3(0.),m2=vec3(0.); for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){ vec2 o=vec2(float(i),float(j))*px; vec3 s=Y(tm(TL(t,vU+o).rgb)); m1+=s; m2+=s*s; float z=TL(d,vU+o).r; if(z<zc){ zc=z; zo=o; } } m1/=9.; vec3 sg=sqrt(max(m2/9.-m1*m1,0.));
        vec4 p=iVP*vec4(vec3(vU,zc)*2.-1.,1.); p/=p.w; vec4 q=pVP*p; vec2 pu=q.xy/q.w*.5+.5; float a=c0.a; if(a<.05) pu=vU; vec3 c=Y(tm(c0.rgb)); if(rst>.5||pu.x<0.||pu.x>1.||pu.y<0.||pu.y>1.){ gl_FragColor=c0; return; }
        vec3 hh=Y(tm(cr(pu))); float gm=a<.5?.75:1.15; vec3 e=sg*gm+1e-4; vec3 dv=hh-m1; vec3 u=abs(dv/e); float mx=max(u.x,max(u.y,u.z)); if(mx>1.) hh=m1+dv/mx; float mv=length((pu-vU)/px); float k=a<.5?.22:mix(.085,.16,clamp(mv*.03,0.,1.)); gl_FragColor=vec4(itm(iY(mix(hh,c,k))),c0.a); }`,{t:u(),h:u(),d:u(),iVP:h(),pVP:h(),px:c(),jit:c(),rst:{value:1}}),this.dofM=d(`uniform sampler2D t,d; varying vec2 vU; uniform mat4 iP; uniform vec2 px; uniform float fz,ap,asp,mxr,nearK; float vz(vec2 u){ vec4 p=iP*vec4(vec3(u,TL(d,u).r)*2.-1.,1.); return -p.z/p.w; } float coc(float z){ float c=(1./fz-1./z)*ap; if(c<0.) c*=nearK; return clamp(c,-mxr,mxr); }
      void main(){ vec4 c0=TL(t,vU); float z0=vz(vU),r0=coc(z0); vec3 a=min(c0.rgb,vec3(40.)); float w=1.; float ph=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.2831; for(int i=0;i<ND;i++){ float k=sqrt((float(i)+.5)/float(ND)); float an=float(i)*2.399963+ph; float R=mxr*k; vec2 u=vU+vec2(cos(an)/asp,sin(an))*R; float z=vz(u); float r=abs(coc(z)); if(z>z0) r=min(r,abs(r0)*1.6); float m=smoothstep(R-.0014,R+.0004,r); vec3 s=min(TL(t,u).rgb,vec3(40.)); m*=1.+min(dot(s,vec3(.33)),12.)*.35*smoothstep(.002,.008,r); a+=s*m; w+=m; } gl_FragColor=vec4(a/w,c0.a); }`,{t:u(),d:u(),iP:h(),px:c(),fz:{value:5},ap:{value:0},asp:{value:1},mxr:{value:.012},nearK:{value:1}},{ND:r?56:30}),this.rst=!0}jitter(e){this.n=(this.n+1)%16;let t=this.hal[this.n];this.jx=t[0]/this.w,this.jy=t[1]/this.h;let n=e.projectionMatrix.elements;n[8]+=this.jx*2,n[9]+=this.jy*2,e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}unjitter(e){let t=e.projectionMatrix.elements;t[8]-=this.jx*2,t[9]-=this.jy*2}run(e,t,n){let s=this.rt,r=this.w,o=this.h,a=t.projectionMatrixInverse,l=e.depthTexture;this.fr=((this.fr||0)+1)%64;let c=this.ao.uniforms;c.d.value=l,c.px.value.set(1/r,1/o),c.mP.value.copy(t.projectionMatrix),c.iP.value.copy(a),c.sunV.value.copy(n.sunDir).transformDirection(t.matrixWorldInverse),c.sunK.value=n.sunK,c.fr.value=this.fr,this.pass(this.ao,s.ao),c=this.vol.uniforms,c.d.value=l,c.iVP.value.copy(n.iVP),c.cam.value.setFromMatrixPosition(t.matrixWorld),c.vk.value.set(...n.vk),c.sm.value=n.sm||Ge.uNoise.value,c.smO.value=n.sm?1:0,n.smM&&c.smM.value.copy(n.smM),c.hc.value.set(0,0,0),n.hc&&(c.hc.value.set(...n.hc),c.hp.value.copy(n.hp),c.hd.value.copy(n.hd)),c.lc.value.set(...n.lc||[0,0,0]),c.lp.value.forEach((d,f)=>{let g=n.lamps?.[f];g?d.set(g[0],g[1],g[2],g[3]):d.set(0,0,0,0)}),c.fr.value=this.fr,this.pass(this.vol,s.vol),c=this.cmp.uniforms,c.t.value=e.texture,c.d.value=l,c.ao.value=s.ao.texture,c.vol.value=s.vol.texture,c.pa.value.set(1/s.ao.width,1/s.ao.height),c.pv.value.set(1/s.vol.width,1/s.vol.height),this.pass(this.cmp,s.hdr),c=this.taa.uniforms,c.t.value=s.hdr.texture,c.h.value=s.h0.texture,c.d.value=l,c.iVP.value.copy(n.iVP),c.pVP.value.copy(n.pVP),c.px.value.set(1/r,1/o),c.rst.value=this.rst||n.cut?1:0,this.rst=!1,this.pass(this.taa,s.h1);let h=s.h0;s.h0=s.h1,s.h1=h;let u=s.h0;return n.dof&&s.dof&&(c=this.dofM.uniforms,c.t.value=u.texture,c.d.value=l,c.iP.value.copy(a),c.px.value.set(1/r,1/o),c.asp.value=r/o,c.fz.value=n.dof.f,c.ap.value=n.dof.a,c.mxr.value=n.dof.m,c.nearK.value=n.dof.n??1,this.pass(this.dofM,s.dof),u=s.dof),u.texture}dispose(){for(let e in this.rt||{})this.rt[e].dispose();for(let e of[this.ao,this.vol,this.cmp,this.taa,this.dofM])e?.dispose();this.rt=null}};var C2="varying vec2 vU; varying float vFl; uniform sampler2D dz; uniform float flS,asp; uniform vec2 sun; void main(){ vU=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); float fv=0.; if(flS>.001){ for(int i=0;i<8;i++){ float a=float(i)*2.4,r=.002+.0022*float(i); vec2 q=sun+vec2(cos(a)/asp,sin(a))*r; fv+=(q.x<0.||q.x>1.||q.y<0.||q.y>1.)?.5:step(.99999,textureLod(dz,q,0.).r); } fv/=8.; } vFl=fv; }",P2="varying vec2 vU; void main(){ vU=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }",ks=33;function I2(i,e,t,n,s){let r=i.image.data,o=(f,g,m,p)=>[p[0]*f+p[3]*g+p[6]*m,p[1]*f+p[4]*g+p[7]*m,p[2]*f+p[5]*g+p[8]*m],a=[.842479,.0423282,.0423757,.0784336,.8784686,.0784336,.0792237,.0791661,.879143],l=[1.196879,-.0528969,-.0529716,-.0980209,1.151903,-.0980435,-.0990297,-.0989612,1.1510737],c=f=>Math.min(1,Math.max(0,f)),h=f=>{let g=Math.min(f/(ks-1),.9995)**2;return .5*g/(1-g)},u=f=>{let g=c((Math.log2(Math.max(f,1e-10))+12.47393)/16.5),m=g*g,p=m*m;return Math.max(0,15.5*p*m-40.14*p*g+31.96*p-6.868*m*g+.4298*m+.1191*g-.00232)**1.3},d=0;for(let f=0;f<ks;f++)for(let g=0;g<ks;g++)for(let m=0;m<ks;m++){let p=o(h(m),h(g),h(f),a).map(u),v=.2126*p[0]+.7152*p[1]+.0722*p[2];p=p.map(y=>v+(y-v)*1.28),p=o(...p,l).map(c),v=.3*p[0]+.59*p[1]+.11*p[2];for(let y=0;y<3;y++){let _=(v+(p[y]-v)*e-.5)*t+.5;_=_*n[y]+s[y]*(1-_)*(1-v),r[d++]=Math.round(c(_)*255)}r[d++]=255}i.needsUpdate=!0}var th=class{constructor(e){this.r=e,this.cam=new Pi(-1,1,1,-1,0,1);let t=new Mt;t.setAttribute("position",new ft(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),this.quad=new et(t),this.quad.frustumCulled=!1,this.sc=new Ai,this.sc.add(this.quad);let n=(s,r,o={},a=P2)=>new Ct({vertexShader:a,fragmentShader:`#define TL(s,u) textureLod(s,u,0.)
`+s,uniforms:r,defines:o,depthTest:!1,depthWrite:!1});this.M=n,this.mb=null,this.u={t:{value:null},d:{value:null},iVP:{value:new Ye},pVP:{value:new Ye},str:{value:1},px:{value:new Me},edge:{value:0},ctr:{value:new Me(.5,.5)}},this.pre=n("uniform sampler2D t; uniform vec2 px; uniform float th; varying vec2 vU; vec3 s(vec2 o){vec3 c=min(TL(t,vU+o*px).rgb,vec3(24.)); float l=max(c.r,max(c.g,c.b)); return c*smoothstep(th*.6,th*1.8,l)/(1.+l*.08);} void main(){ gl_FragColor=vec4((s(vec2(-1.))+s(vec2(1.,-1.))+s(vec2(-1.,1.))+s(vec2(1.)))*.25,1.); }",{t:{value:null},px:{value:new Me},th:{value:1}}),this.dn=n("uniform sampler2D t; uniform vec2 px; varying vec2 vU; void main(){ vec3 c=TL(t,vU).rgb*4.; c+=TL(t,vU+px).rgb+TL(t,vU-px).rgb+TL(t,vU+vec2(px.x,-px.y)).rgb+TL(t,vU-vec2(px.x,-px.y)).rgb; gl_FragColor=vec4(c/8.,1.); }",{t:{value:null},px:{value:new Me}}),this.up=n("uniform sampler2D t,b; uniform vec2 px; uniform float w; varying vec2 vU; void main(){ vec3 c=vec3(0.); c+=TL(t,vU+vec2(-px.x*2.,0.)).rgb+TL(t,vU+vec2(px.x*2.,0.)).rgb+TL(t,vU+vec2(0.,px.y*2.)).rgb+TL(t,vU-vec2(0.,px.y*2.)).rgb; c+=2.*(TL(t,vU+px).rgb+TL(t,vU-px).rgb+TL(t,vU+vec2(px.x,-px.y)).rgb+TL(t,vU-vec2(px.x,-px.y)).rgb); gl_FragColor=vec4(TL(b,vU).rgb+c/12.*w,1.); }",{t:{value:null},b:{value:null},px:{value:new Me},w:{value:1}}),this.ray=n("uniform sampler2D t,d; uniform vec2 sun; uniform float asp; varying vec2 vU; float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);} void main(){ vec2 dl=(sun-vU)/RS*.91; vec2 ip=mod(floor(gl_FragCoord.xy),4.); float bn=mod(ip.x*5.+ip.y*7.+floor(ip.x*.5)*2.,16.)/16.; vec2 p=vU+dl*bn; vec3 a=vec3(0.); float w=1.; for(int i=0;i<int(RS);i++){ vec2 q=clamp(p,0.,1.); float z=TL(d,q).r; vec3 c=min(TL(t,q).rgb,vec3(3.)); vec2 e=(q-sun)*vec2(asp,1.); a+=c*step(.99999,z)*smoothstep(.75,.0,length(e))*w; w*=pow(.955,20./RS); p+=dl; } gl_FragColor=vec4(a/RS,1.); }",{t:{value:null},d:{value:null},sun:{value:new Me},asp:{value:1}},{RS:"20."}),this.rb=n("uniform sampler2D t; uniform vec2 px; varying vec2 vU; void main(){ vec3 c=vec3(0.); for(int i=-2;i<=1;i++)for(int j=-2;j<=1;j++) c+=TL(t,vU+(vec2(float(i),float(j))+.5)*px).rgb; gl_FragColor=vec4(c/16.,1.); }",{t:{value:null},px:{value:new Me}}),this.fin=n(`
      #ifdef LUT
      uniform highp sampler3D lut;
      #endif
      uniform mat3 uWH; uniform vec3 uWE; uniform vec4 uWP; uniform sampler2D t,bl,ry,uNoise,dz; uniform float exp0,blS,ryS,uTime,sat,con,vig,asp,flS,drp,hit,fade,spd,dcut; uniform vec2 sun; uniform vec3 lift,gain,sunC; varying vec2 vU; varying float vFl;
      // krzywa filmowa AgX: jasne miejsca blakna jak na kliszy, zamiast wpadac w jaskrawe barwy
      vec3 agx(vec3 c){ c=mat3(.842479,.0423282,.0423757,.0784336,.8784686,.0784336,.0792237,.0791661,.879143)*c; c=clamp((log2(max(c,1e-10))+12.47393)/16.5,0.,1.); vec3 x=c*c,y=x*x; c=15.5*y*x-40.14*y*c+31.96*y-6.868*x*c+.4298*x+.1191*c-.00232; float l=dot(c,vec3(.2126,.7152,.0722)); c=pow(max(c,0.),vec3(1.30)); c=mix(vec3(dot(c,vec3(.2126,.7152,.0722))),c,1.28); return clamp(mat3(1.196879,-.0528969,-.0529716,-.0980209,1.151903,-.0980435,-.0990297,-.0989612,1.1510737)*c,0.,1.); }
      float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}
      #ifdef DR
      #ifdef LUT
      #define KD 2
      #define KG 2
      #define NG 2
      #else
      #define KD 3
      #define KG 3
      #define NG 3
      #endif
      float dl(vec2 p,float R,float sd){ float a=atan(p.y,p.x); return length(p*vec2(1.,.82+.14*sin(sd*40.)))-R*(1.+.16*sin(a*2.+sd*9.)+.09*sin(a*3.+sd*23.)); }
      /* szyba kokpitu: g = miejsce od osi wycieraczki (m), q = to samo miejsce widziane z fotela; krople siedza na prawdziwym ksztalcie szyby */
      void glass(vec2 uv,out vec2 g,out vec2 q){ vec3 d=uWH*vec3(uv,1.),p=uWE; float t=clamp((1.2212-p.y-.2208*p.z-.02*d.x*d.x)/max(d.y+.2208*d.z,.05),.15,4.); for(int i=0;i<NG;i++){ p=uWE+d*t; float x=clamp(p.x,-.95,.95),x2=x*x,k=-.051-.0863*p.z+.0798*p.z*p.z; float F=p.y-(1.1982-.1943*p.z-.0186*p.z*p.z+x2*k); float D=d.y+d.z*(.1943+.0372*p.z-x2*(-.0863+.1596*p.z))-2.*x*k*d.x; t=clamp(t-F/max(D,.05),.15,4.); } p=uWE+d*t; g=vec2(p.x,(1.69-p.z)*1.026); vec3 e=p-vec3(.36,.965,-.10); q=vec2(-e.x,e.y)/max(e.z,.08); }
      /* x: czas od ostatniego przejscia piora (poza lukiem 99 s), y: numer przejscia, z: odleglosc przed piorem (m) */
      /* pioro jezdzi z boku na bok: polowa drogi, dol, gora, pochylenie i podniesienie przy bokach jak W0 w wiper.js */
      const float WX=.68,WS0=.35,WS1=1.41,WK=.04,WL=.045;
      vec3 wiped(vec2 g){ if(uWP.x<0.)return vec3(99.,0.,0.); float c=g.x/(1.+WK*(WS1-g.y))/WX,x=.5+.5*c,s=g.y-WL*c*c; /* poza polem piora: y=odleglosc od jego brzegu */ if(s<WS0||s>WS1||x<0.||x>1.){ vec2 e=vec2((abs(c)-1.)*WX,max(WS0-s,s-WS1)); return vec3(99.,length(max(e,0.)),1.); } float ta=acos(1.-2.*x)/6.28318*uWP.y,T=uWP.y; float f=min(uWP.x/T,1.),X=.5-.5*cos(f*6.28318),ah=f<1.?(x-X)*(f<.5?1.:-1.)*2.*WX:9.; vec2 r=uWP.x>=T-ta?vec2(uWP.x-T+ta,1.):(uWP.x>=ta?vec2(uWP.x-ta,0.):vec2(uWP.x+uWP.z+ta,-1.)); return vec3(r.x,uWP.w*2.+r.y,ah); }
      /* krople na szybie: kazde przejscie piora kasuje je co do piksela, potem spadaja nowe w innych miejscach */
      vec2 rain(vec2 q,vec3 w,float amt,out float hi,out float sh){ hi=0.; sh=0.; vec2 o=vec2(0.); bool in_=w.x<90.;
        for(int k=0;k<KG;k++){ float fk=float(k),sc=k==0?19.:(k==1?37.:70.); vec2 P=q*sc+fk*3.7,i=floor(P); float id,age;
          if(in_){ id=w.y; age=w.x; } else { float r=h(i+fk*7.),t=uTime*(.07+.10*r)+r*13.; id=floor(t); age=min(fract(t)*9.,(1.-fract(t))*22.); }
          vec2 s=i+vec2(id*3.17,id*1.31+fk); float r2=h(s); if(r2>(in_?.66:.84)*amt)continue; float r3=h(s+9.4),born=in_?.22+r3*2.1:r3*.6; float gr=smoothstep(0.,.16,age-born); if(gr<=0.)continue;
          float r4=h(s+4.3); float R=(.13+.25*r4*r4)*(.55+.45*gr)*(in_?.62+.38*smoothstep(.2,2.2,age-born):1.); vec2 f=fract(P)-.5-(vec2(h(s+1.7),r3)-.5)*(1.-2.*R)*.9; vec2 n=f/R; n.x+=.16*sin(n.y*2.3+r4*20.); n.y*=.86+.2*r2; float d=dot(n,n); if(d>1.)continue;
          float a=smoothstep(1.,.72,d)*gr; o=mix(o,n*(.25+.75*d)*(.020+.55*R/sc),a); hi=max(hi*(1.-a),a*smoothstep(.42,.05,length(n-vec2(-.34,.40)))); sh=mix(sh,smoothstep(.25,1.,d)*(.45+.55*n.y)-.28*smoothstep(.1,-.9,n.y),a); }
        /* struzki pchane w gore szyby przez ped powietrza, tylko tam, gdzie pioro nie siega */
        if(!in_){ vec2 G=vec2(8.,1.9),u=q*G; float c=floor(u.x),r=h(vec2(c,4.)); u.y-=uTime*(.22+.40*r)-r*7.; float r2=h(vec2(c,floor(u.y))); if(r2>.5){ vec2 f=fract(u)-vec2(.5+(r2-.75)*.8,.80); f.x+=.05*sin(q.y*37.+r2*20.); float tr=smoothstep(.060,.0,abs(f.x))*smoothstep(-.7,-.05,f.y)*step(f.y,0.); o.x+=f.x*tr*.12; sh+=tr*.22*sign(f.x)*smoothstep(0.,.02,abs(f.x)); vec2 n=f*vec2(9.,9.*G.x/G.y*.5); float d=dot(n,n); if(d<1.){ float a=smoothstep(1.,.7,d); o=mix(o,n*.025,a); hi=max(hi,a*smoothstep(.45,.05,length(n-vec2(-.3,.4)))); sh=mix(sh,n.y*.5,a); } } }
        /* wal wody pchany przed piorem i cienki film tuz za nim */
        else { float L=.012+.016*h(vec2(floor(q.x*60.),floor(q.y*60.))); float e=smoothstep(L,.004,w.z)*step(0.,w.z); if(e>0.){ o+=vec2(.004,.012)*e*sin(w.z*330.); hi=max(hi,e*.38); sh=mix(sh,.25,e*.5); } float fm=exp(-w.x*11.); o.y+=fm*.0016*sin(q.x*190.+q.y*70.); }
        /* brzeg pola: tu pioro odklada zebrana wode */ if(uWP.x>=0.){ float e=smoothstep(.026,.0,abs(w.y-.012))*step(99.,w.x)*w.z; if(e>0.){ o+=vec2(.003,.010)*e; sh=mix(sh,.35*sin(q.x*150.),e*.5); hi=max(hi,e*.22); } }
        return o; }
      vec2 dropl(vec2 P,float dens,float up,float bld,out float m){ m=0.; vec2 o=vec2(0.);
        for(int k=0;k<KD;k++){ float sc=k==0?13.:(k==1?24.:47.); vec2 q=P*sc+float(k)*3.7; vec2 i=floor(q); float r=h(i+float(k)*7.); float t=uTime*(.10+r*.16)+r*13.,ft=fract(t),id=floor(t); float r2=h(i+id*3.1+float(k)),r3=h(i+9.+id); vec2 f=fract(q)-.5-(vec2(h(i+id),h(i+3.+id))-.5)*.62; float R=(.05+.16*r2*r2)*smoothstep(1.,.8,ft)*smoothstep(0.,.03,ft)*smoothstep(r3*.75,r3*.75+.25,bld); if(R<.012)continue; float d=dl(f,R,r2); float a=smoothstep(.012,-.02,d)*step(dens,r2); vec2 n=f/max(R,.02); o+=n*a*(.35+dot(n,n)*.65)*.62/sc; m=max(m,a*smoothstep(.55,.0,length(n-vec2(-.30,.42)))*.8); }
        /* struzki: w dol obiektywu albo w gore szyby, gdy pcha je ped powietrza */ { vec2 G=vec2(9.,2.2); vec2 q=P*G; q.y*=up; float c=floor(q.x),r=h(vec2(c,4.)); q.y+=uTime*(.16+.22*r)*(up<0.?2.2:1.)+r*7.; float i=floor(q.y); float r2=h(vec2(c,i)); if(r2>.55){ vec2 f=fract(q)-vec2(.5+(r2-.77)*.9,.30); f.x+=.05*sin(P.y*37.+r2*20.)*step(0.,f.y); vec2 p=f/G*9.; float R=(.10+.07*r2)*smoothstep(.45,.9,bld); if(R>.03){ float d=dl(p,R,r2); float a=smoothstep(.014,-.02,d); vec2 n=p/R; n.y*=up; o+=n*a*.058; m=max(m,a*smoothstep(.5,.0,length(n-vec2(-.3,.4)))*.7); float tr=smoothstep(.055,.0,abs(f.x))*smoothstep(.62,.05,f.y)*step(0.,f.y); o.x+=f.x*tr*.05; } } }
        return o; }
      #endif
      void main(){ vec2 uv=vU; float dm=0.,hi=0.,sh=0.,mist=0.;
        #ifdef DR
        if(drp>.01&&TL(dz,uv).r>dcut){ vec2 o; if(drp>1.){ vec2 g,q; glass(uv,g,q); vec3 w=wiped(g); o=rain(q,w,drp-1.,hi,sh)*vec2(1./asp,1.)*.9; mist=w.x>90.?1.:smoothstep(.4,3.,w.x)*.5; if(dot(o,o)>1e-9){ vec2 v=uv-o; if(TL(dz,v).r>dcut)uv=v; } } else { o=dropl(uv*vec2(asp,1.),.62,1.,1.,dm); uv-=o*drp; dm*=drp*.5; } }
        #endif
        vec2 c0=(uv-.5); float r2=dot(c0,c0); vec2 ca=c0*r2*.0035*(1.+spd*1.6); if(dcut>0.&&TL(dz,uv).r<dcut)ca=vec2(0.); vec4 b0=TL(t,uv); vec3 c=b0.rgb; /* aberracja tylko przy brzegach */ if(r2>.05)c.rb=vec2(TL(t,uv+ca).r,TL(t,uv-ca).b); if(dm>0.)c+=dm*(.55*dot(c,vec3(.33))+.03); if(mist+hi+abs(sh)>0.){ /* mokra szyba: ciemny brzeg i jasny odblask kropli, lekkie zmleczenie */ float lm=dot(c,vec3(.33)); c=mix(c,vec3(lm*1.02+.012),mist*.26); c*=clamp(1.-.62*sh,.3,1.5); c+=hi*(.75*lm+.07); }
        c+=TL(bl,uv).rgb*blS; if(ryS>0.)c+=TL(ry,uv).rgb*ryS*vec3(1.,.80,.55);
        float fv=vFl; if(flS*fv>.001){ vec2 a=vec2(asp,1.); vec2 p=(uv-.5)*a,s=(sun-.5)*a; vec3 f=vec3(0.); float ds=length(p-s); f+=sunC*.22*exp(-ds*3.2); f+=sunC*.35*exp(-abs(p.y-s.y)*110.)*exp(-abs(p.x-s.x)*3.2)*.45;
          float an=atan(p.y-s.y,p.x-s.x); f+=sunC*.11*exp(-ds*8.)*pow(abs(sin(an*5.+.3)),40.)*3.; f+=sunC*.05*exp(-ds*6.)*pow(abs(sin(an*13.+1.)),30.)*2.; vec2 g1=p+s*.45,g2=p+s*.9,g3=p-s*.35,g4=p+s*1.5; f+=vec3(.9,.35,.15)*.05*smoothstep(.10,.085,length(g1))*(.4+length(g1)*6.); f+=vec3(.2,.55,.35)*.035*smoothstep(.17,.15,length(g2)); f+=vec3(.35,.4,.9)*.045*smoothstep(.045,.03,length(g3)); f+=vec3(.9,.6,.3)*.03*smoothstep(.26,.22,length(g4))*smoothstep(.12,.24,length(g4)); c+=f*flS*fv; }
        c*=exp0; c*=1.-vig*smoothstep(.10,.62,r2*1.35); 
        #ifdef LUT
        c=max(c,0.)*2.05; c=texture(lut,sqrt(c/(c+.5))*(32./33.)+.5/33.).rgb;
        #else
        c=agx(c*2.05); float l=dot(c,vec3(.3,.59,.11)); c=mix(vec3(l),c,sat); c=(c-.5)*con+.5; c=c*gain+lift*(1.-c)*(1.-l);
        #endif
        c+=(h(gl_FragCoord.xy+fract(uTime)*91.)-.5)*.016; c=mix(c,vec3(.6,.05,.02),hit*r2*1.2); c*=fade; gl_FragColor=vec4(clamp(c,0.,1.),dot(clamp(c,0.,1.),vec3(.3,.59,.11))); }`,{lut:{value:null},t:{value:null},bl:{value:null},ry:{value:null},dz:{value:null},uNoise:Ge.uNoise,exp0:{value:1},blS:{value:.05},ryS:{value:0},uTime:Ge.uTime,sat:{value:1},con:{value:1.05},vig:{value:.35},asp:{value:1},flS:{value:0},uWH:{value:new dt},uWE:{value:new V},uWP:{value:new vt(-1,1,1,0)},drp:{value:0},dcut:{value:0},hit:{value:0},fade:{value:1},spd:{value:0},sun:{value:new Me},lift:{value:new V},gain:{value:new V(1,1,1)},sunC:{value:new V(1,.7,.4)}},{},C2),this.out=n(`uniform sampler2D t; uniform vec2 px; uniform float shp; varying vec2 vU; void main(){ vec4 m=TL(t,vU); 
      #ifdef FXAA
      float nw=TL(t,vU+vec2(-1.,1.)*px).a,ne=TL(t,vU+px).a,sw=TL(t,vU-px).a,se=TL(t,vU+vec2(1.,-1.)*px).a; float mn=min(m.a,min(min(nw,ne),min(sw,se))),mx=max(m.a,max(max(nw,ne),max(sw,se)));
      if(mx-mn>max(.05,mx*.12)){ vec2 d=vec2(-((nw+ne)-(sw+se)),((nw+sw)-(ne+se))); d=vec2(d.x,d.y); float rd=max((nw+ne+sw+se)*.03125,.0078); float k=1./(min(abs(d.x),abs(d.y))+rd); d=clamp(d*k,-6.,6.)*px; vec3 A=.5*(TL(t,vU-d*.1667).rgb+TL(t,vU+d*.1667).rgb); vec3 B=A*.5+.25*(TL(t,vU-d*.5).rgb+TL(t,vU+d*.5).rgb); float lb=dot(B,vec3(.3,.59,.11)); m.rgb=(lb<mn||lb>mx)?A:B; }
      #endif
      vec3 n=TL(t,vU+vec2(0.,px.y)).rgb,s=TL(t,vU-vec2(0.,px.y)).rgb,e=TL(t,vU+vec2(px.x,0.)).rgb,w=TL(t,vU-vec2(px.x,0.)).rgb; vec3 lo=min(m.rgb,min(min(n,s),min(e,w))),hi=max(m.rgb,max(max(n,s),max(e,w))); vec3 am=sqrt(clamp(min(lo,1.-hi)/max(hi,.001),0.,1.)); vec3 W=-am*shp; gl_FragColor=vec4(clamp((m.rgb+(n+s+e+w)*W)/(1.+4.*W),0.,1.),1.); }`,{t:{value:null},px:{value:new Me},shp:{value:.12}},{FXAA:1}),this.rt={},this.pVP=new Ye,this.first=!0}setup(e,t,n){this.dispose();let s=Kt,r={type:s,depthBuffer:!1,minFilter:bt,magFilter:bt},o=(u,d,f=r)=>new Zt(Math.max(2,Math.round(u)),Math.max(2,Math.round(d)),f),a=o(e,t,{type:s,samples:n.msaa,stencilBuffer:!0,minFilter:bt,magFilter:bt});a.depthTexture=new Ri(a.width,a.height,gs),a.depthTexture.format=xi,this.rt.main=a,this.rt.mb=o(e,t),this.rt.ldr=o(e,t,{depthBuffer:!1,minFilter:bt,magFilter:bt}),this.b=[],this.c=[];let l=e/2,c=t/2,h=n.lvl===0?4:5;for(let u=0;u<h;u++)this.b.push(o(l,c)),u<h-1&&this.c.push(o(l,c)),l/=2,c/=2;if(n.rays){let u=n.lvl<2?"10.":"20.";this.ray.defines.RS!==u&&(this.ray.defines.RS=u,this.ray.needsUpdate=!0),this.rt.ray=o(e/4,t/4),this.rt.ray2=o(e/4,t/4)}this.w=a.width,this.h=a.height,this.Q=n,n.lvl>1?(this.hq??=new eh(this.M,(u,d)=>this.pass(u,d)),this.hq.setup(o,this.w,this.h,n)):(this.hq?.dispose(),this.hq=null),this.mb?.dispose(),this.mb=this.M(`uniform sampler2D t,d; uniform mat4 iVP,pVP; uniform float str,edge; uniform vec2 px,ctr; varying vec2 vU; float h(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
      void main(){ vec4 c=TL(t,vU); float z=TL(d,vU).r; vec4 p=iVP*vec4(vec3(vU,z)*2.-1.,1.); p/=p.w; vec4 q=pVP*p; vec2 o=q.xy/q.w*.5+.5; vec2 v=(vU-o)*str; float r=length((vU-ctr)*vec2(1.,.8)); v+=(vU-ctr)*edge*smoothstep(.30,.85,r); 
        float l=length(v); float mx=.075; if(l>mx)v*=mx/l; v*=c.a; if(l*c.a<px.x*.7){gl_FragColor=vec4(min(c.rgb,vec3(30.)),c.a);return;} float j=h(gl_FragCoord.xy)-.5; vec3 a=min(c.rgb,vec3(30.)); float w=1.; for(int i=0;i<N;i++){ float f=(float(i)+.5+j)/float(N)-.5; vec4 s=TL(t,clamp(vU+v*f,0.,1.)); float k=mix(.02,1.,smoothstep(.0,.6,s.a)); a+=min(s.rgb,vec3(12.))*k; w+=k; } gl_FragColor=vec4(a/w,c.a); }`,this.u,{N:n.mb}),this.first=!0}dispose(){for(let e in this.rt)this.rt[e]?.dispose();for(let e of[...this.b||[],...this.c||[]])e.dispose();this.rt={}}pass(e,t){this.quad.material=e,this.r.setRenderTarget(t),this.r.render(this.sc,this.cam)}render(e,t){let n=this.r,s=this.rt,r=this.w,o=this.h,a=new Ye().multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),l=a,c=s.main.texture,h=a.clone().invert();this.hq&&(this.hq.unjitter(e),l.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse));let u=this.first||t.cut;if(u&&(this.pVP.copy(l),this.first=!1),this.hq){let p=t.hq;c=this.hq.run(s.main,e,{...p,iVP:h,pVP:this.pVP,cut:u})}let d=this.u;d.t.value=c,d.d.value=s.main.depthTexture,d.iVP.value.copy(h),d.pVP.value.copy(this.pVP),d.str.value=t.shutter,d.edge.value=t.edge,d.px.value.set(1/r,1/o),d.ctr.value.set(.5,t.cy??.5),this.pass(this.mb,s.mb),this.pVP.copy(l);let f=this.pre.uniforms;f.t.value=s.mb.texture,f.px.value.set(1/r,1/o),f.th.value=t.th,this.pass(this.pre,this.b[0]);for(let p=1;p<this.b.length;p++){let v=this.b[p-1];this.dn.uniforms.t.value=v.texture,this.dn.uniforms.px.value.set(1/v.width,1/v.height),this.pass(this.dn,this.b[p])}let g=this.b[this.b.length-1];for(let p=this.b.length-2;p>=0;p--){let v=this.up.uniforms;v.t.value=g.texture,v.b.value=this.b[p].texture,v.px.value.set(.5/g.width,.5/g.height),v.w.value=1.1,this.pass(this.up,this.c[p]),g=this.c[p]}if(this.Q.lvl<2!=!!this.fin.defines.LUT){if(this.Q.lvl<2){if(this.fin.defines.LUT=1,!this.fin.uniforms.lut.value){let p=new nr(new Uint8Array(ks**3*4),ks,ks,ks);p.minFilter=p.magFilter=bt,this.fin.uniforms.lut.value=p}}else delete this.fin.defines.LUT;this.fin.needsUpdate=!0}!!t.rm!=!!this.fin.defines.DR&&(t.rm?this.fin.defines.DR=1:delete this.fin.defines.DR,this.fin.needsUpdate=!0);let m=this.fin.uniforms;if(m.ryS.value=0,s.ray&&t.sun&&t.rays>0){let p=this.ray.uniforms;p.t.value=s.main.texture,p.d.value=s.main.depthTexture,p.sun.value.copy(t.sun),p.asp.value=r/o,this.pass(this.ray,s.ray),this.rb.uniforms.t.value=s.ray.texture,this.rb.uniforms.px.value.set(1/s.ray.width,1/s.ray.height),this.pass(this.rb,s.ray2),m.ry.value=s.ray2.texture,m.ryS.value=t.rays}else m.ry.value=this.b[0].texture;m.t.value=s.mb.texture,m.dz.value=s.main.depthTexture,m.bl.value=g.texture,m.asp.value=r/o,m.flS.value=t.flare,t.sun&&m.sun.value.copy(t.sun);for(let p of["exp0","blS","sat","con","vig","drp","hit","fade","spd","dcut"])t[p]!==void 0&&(m[p].value=t[p]);if(t.wip&&(m.uWH.value.copy(t.wip.H),m.uWP.value.copy(t.wip.P),m.uWE.value.copy(t.wip.E)),t.lift&&m.lift.value.set(...t.lift),t.gain&&m.gain.value.set(...t.gain),this.fin.defines.LUT){let p=m.gain.value.toArray(),v=m.lift.value.toArray(),y=[m.sat.value,m.con.value,...p,...v].join();y!==this.lk&&(this.lk=y,I2(m.lut.value,m.sat.value,m.con.value,p,v))}this.pass(this.fin,s.ldr),this.out.uniforms.t.value=s.ldr.texture,this.out.uniforms.px.value.set(1/r,1/o),this.out.uniforms.shp.value=t.shp??.14,this.pass(this.out,null)}};var nh=class{constructor(e,t){this.r=e;let n=t.lvl>2?256:128;this.rt=new pr(n,{type:Kt,generateMipmaps:!0,minFilter:ni,magFilter:bt}),this.cc=new Ls(.25,1600,this.rt),this.cc.coordinateSystem=e.coordinateSystem,this.cc.updateCoordinateSystem(),this.cams=[...this.cc.children];for(let s of this.cams)s.layers.set(2);this.i=0,this.n=0}step(e,t){let n=this.r;this.cc.position.copy(t),this.cc.updateMatrixWorld(!0);let s=this.n++<1?6:1;for(let r=0;r<s;r++)n.setRenderTarget(this.rt,this.i),n.render(e,this.cams[this.i]),this.i=(this.i+1)%6;n.setRenderTarget(null)}dispose(){this.rt.dispose()}};var ih=class{constructor(e,t,n,s){this.max=t.parts,this.n=0,this.i=0;let r=this.max;this.p=new Float32Array(r*4),this.c=new Float32Array(r*4),this.e=new Float32Array(r*4),this.v=new Float32Array(r*3),this.l=new Float32Array(r*2),this.g=new Float32Array(r*4);let o=fn(256,256,(c,h)=>{let u=c.createImageData(h,h),d=ri(3),f=[];for(let g=0;g<46;g++){let m=d()*6.28,p=Math.sqrt(d())*.6;f.push([Math.cos(m)*p,Math.sin(m)*p,.1+d()*.24,d()*.6+.4])}for(let g=0;g<h;g++)for(let m=0;m<h;m++){let p=m/h*2-1,v=g/h*2-1,y=0,_=0;for(let M of f){let P=Math.hypot(p-M[0],v-M[1])/M[2];if(P<1.6){let R=Math.exp(-P*P*2.2)*M[3];y+=R,_+=R*(M[1]*-.8+.5)}}let S=Math.hypot(p,v),w=(1-Math.exp(-y*1.25))*Pe((1-S)*3,0,1),b=(g*h+m)*4,x=Pe(.62+.38*(y>0?_/y:0),0,1)*255;u.data[b]=u.data[b+1]=u.data[b+2]=x,u.data[b+3]=w*255}c.putImageData(u,0,0)},{srgb:!1}),a=new ti,l=new $t(1,1);a.index=l.index,a.setAttribute("position",l.attributes.position),this.aP=new It(this.p,4),this.aC=new It(this.c,4),this.aE=new It(this.e,4);for(let[c,h]of[["aP",this.aP],["aC",this.aC],["aE",this.aE]])h.setUsage(un),a.setAttribute(c,h);if(a.instanceCount=r,this.mat=Mn(new Ct({uniforms:{...Ge,t:{value:o}},depthWrite:!1,vertexShader:`attribute vec4 aP,aC,aE; varying vec2 vU; varying vec4 vC; varying vec3 vW; varying float vK; void main(){ vK=aE.w; vC=aC; if(aC.a<=.001){ gl_Position=vec4(2.,2.,2.,1.); return; } vU=position.xy+.5; vec4 p=viewMatrix*vec4(aP.xyz,1.); float a=aE.x; vec2 o=mat2(cos(a),-sin(a),sin(a),cos(a))*position.xy*aP.w; 
        if(aE.w>1.5){ vec3 vv=mat3(viewMatrix)*vec3(aE.y,0.,aE.z); vec2 d=normalize(vv.xy+1e-4); o=position.x*aP.w*vec2(-d.y,d.x)*.5+position.y*aP.w*d*(1.+length(vv.xy)*.12); }
        p.xy+=o; vW=aP.xyz+vec3(0.,position.y*aP.w,0.); vC.a*=smoothstep(1.6,6.5,-p.z); gl_Position=projectionMatrix*p; }`,fragmentShader:`uniform sampler2D t; uniform vec3 uSunCol,uAmb; varying vec2 vU; varying vec4 vC; varying vec3 vW; varying float vK; ${Yn}
        void main(){ if(vK>.5){ float d=length(vU-.5)*2.; if(vK<1.5&&d*(1.+.35*sin(atan(vU.y-.5,vU.x-.5)*3.+vC.a*9.+vW.x))>.85) discard; vec3 c=vC.rgb; if(vK<1.5) c*=(uAmb*.8+uSunCol*.05)*(.6+.6*vU.y); gl_FragColor=vec4(applyFog(c,vW,cameraPosition),vC.a*(vK>1.5?smoothstep(1.,.2,d):1.)); return; }
          vec4 s=texture2D(t,vU); vec3 V=normalize(vW-cameraPosition); float cs=cloudShadow(vW); float f=pow(max(dot(V,uSunDir),0.),4.); vec3 L=uAmb*1.0+uSunCol*cs*(.16+.65*f); gl_FragColor=vec4(applyFog(vC.rgb*L*(.55+.6*s.r),vW,cameraPosition),s.a*vC.a); }`})),this.m=new et(a,this.mat),this.m.frustumCulled=!1,this.m.renderOrder=12,e.add(this.m),t.rainN&&n.rain>0){let c=Math.round(t.rainN*n.rain),h=ri(1),u=new ti;u.index=l.index,u.setAttribute("position",l.attributes.position);let d=new Float32Array(c*4);for(let m=0;m<c*4;m++)d[m]=h();u.setAttribute("aR",new It(d,4)),u.instanceCount=c,this.uV={value:new V};let f=Mn(new Ct({uniforms:{...Ge,uV:this.uV},depthWrite:!1,side:2,vertexShader:"attribute vec4 aR; uniform vec3 uV; uniform float uTime; varying float vA; varying vec2 vU; void main(){ vec3 B=vec3(26.,14.,26.); vec3 p=aR.xyz*B; p.y-=uTime*(17.+aR.w*6.); p.x+=uTime*2.2; vec3 c=cameraPosition; p=mod(p-c+B*.5,B)-B*.5+c; vec3 vel=vec3(2.2,-(17.+aR.w*6.),0.)-uV*.55; vec3 dir=normalize(vel); float len=length(vel)*.017; vec3 e=normalize(cross(dir,p-c)); float d=length(p-c); vec3 w=p+dir*position.y*len+e*position.x*(.0035+d*.0006); vA=smoothstep(.9,3.,d)*smoothstep(13.,7.,d); vU=position.xy; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }",fragmentShader:"uniform vec3 uAmb,uSunCol; uniform float uNight; varying float vA; varying vec2 vU; void main(){ gl_FragColor=vec4(uAmb*1.5+vec3(.05)+vec3(.30,.24,.18)*uNight,vA*.30*(1.-abs(vU.x*2.))*(1.-abs(vU.y*2.))); }"})),g=new et(u,f);g.frustumCulled=!1,g.renderOrder=14,e.add(g),this.rain=g}this.sk={n:t.lvl>1?900:420,i:0};{let c=this.sk.n,h=new Mt;this.sk.p=new Float32Array(c*12),this.sk.a=new Float32Array(c*4),h.setAttribute("position",new ft(this.sk.p,3).setUsage(un)),h.setAttribute("aA",new ft(this.sk.a,1).setUsage(un));let u=[];for(let f=0;f<c;f++){let g=f*4;u.push(g,g+1,g+2,g+2,g+1,g+3)}h.setIndex(u),this.sk.g=h;let d=new et(h,Mn(new Ct({depthWrite:!1,side:2,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,uniforms:{c:{value:new He(.008,.008,.009)}},vertexShader:"attribute float aA; varying float vA; void main(){vA=aA;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:"uniform vec3 c; varying float vA; void main(){gl_FragColor=vec4(c,vA);}"})));d.frustumCulled=!1,d.renderOrder=1,e.add(d),this.sk.last={}}if(this.trails=null,n.trails){let u=new Mt,d=new Float32Array(336*6),f=new Float32Array(336*2);u.setAttribute("position",new ft(d,3).setUsage(un)),u.setAttribute("aA",new ft(f,1).setUsage(un));let g=[];for(let p=0;p<24;p++)for(let v=0;v<13;v++){let y=(p*14+v)*2;g.push(y,y+1,y+2,y+2,y+1,y+3)}u.setIndex(g);let m=new et(u,Mn(new Ct({depthWrite:!1,side:2,vertexShader:"attribute float aA; varying float vA; void main(){vA=aA*smoothstep(5.,20.,length(cameraPosition-position));gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:"varying float vA; void main(){gl_FragColor=vec4(vec3(1.,.05,.03)*vA*vA*2.6,1.);}"}),!0));m.frustumCulled=!1,m.renderOrder=9,m.layers.enable(1),e.add(m),this.trails={p:d,a:f,g:u,S:14,h:Array.from({length:12},()=>[])}}if(this.beams=null,n.beams){let h=new In(.1,2.5,17,14,1,!0);h.translate(0,-8.5,0),h.rotateX(-Math.PI/2),this.bm=new Qn(h,Mn(new Ct({uniforms:{...Ge,uB:{value:n.beams}},depthWrite:!1,side:2,vertexShader:"varying float vZ; varying vec3 vN; varying vec3 vP; void main(){ vZ=position.z/17.; mat4 m=modelMatrix*instanceMatrix; vec4 w=m*vec4(position,1.); vN=normalize(mat3(m)*normal); vP=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:"uniform float uB,uTime; uniform sampler2D uNoise; varying float vZ; varying vec3 vN; varying vec3 vP; void main(){ vec3 V=normalize(cameraPosition-vP); float e=abs(dot(V,normalize(vN))); float n=texture2D(uNoise,vP.xz*.05+vec2(uTime*.06,vP.y*.1)).g; float d=length(cameraPosition-vP); gl_FragColor=vec4(vec3(1.,.95,.85)*uB*pow(max(e,1e-3),1.6)*pow(clamp(1.-vZ,0.,1.),1.7)*(.35+n)*smoothstep(1.5,7.,d),1.); }"}),!0),24),this.bm.frustumCulled=!1,this.bm.renderOrder=11,e.add(this.bm),this.beams=!0;let u=new $t(1,1);u.rotateX(-Math.PI/2);let d=fn(128,256,(f,g,m)=>{let p=f.createImageData(g,m);for(let v=0;v<m;v++)for(let y=0;y<g;y++){let _=1-v/m,S=(y/g-.5)*2,w=.18+.75*_,b=Math.exp(-Math.pow((Math.abs(S)-w*.35)/(w*.42),2))*Math.pow(1-_,.9)*Pe(_*9,0,1);b*=Pe((1-Math.abs(S))*5,0,1);let x=(v*g+y)*4;p.data[x]=p.data[x+1]=p.data[x+2]=b*255,p.data[x+3]=255}f.putImageData(p,0,0)},{srgb:!1});this.pool=new Qn(u,Mn(new Vt({map:d,color:new He(.3,.28,.24),depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}),!0),12),this.pool.frustumCulled=!1,this.pool.renderOrder=2,e.add(this.pool)}{let c=t.lvl<2,h=new $t(c?4.7:6.4,c?7.2:9.4);h.rotateX(-Math.PI/2),this.neon=new et(h,Mn(new Ct({uniforms:{...Ge},depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-5,polygonOffsetUnits:-5,vertexShader:"varying vec2 q; varying vec3 w; void main(){ q=position.xz; vec4 p=modelMatrix*vec4(position,1.); w=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }",fragmentShader:"uniform vec2 uGlow; uniform vec3 uFire; uniform float uWet,uTime; uniform sampler2D uNoise; varying vec2 q; varying vec3 w; void main(){ vec2 d2=abs(q-vec2(0.,.12))-vec2(.92,1.95); float d=length(max(d2,0.))+min(max(d2.x,d2.y),0.); float e=exp(-max(d,0.)*2.5)*(d<0.?mix(.55,1.,exp(d*2.2)):1.); vec2 ed=smoothstep("+(c?"vec2(2.35,3.6),vec2(1.5,2.6)":"vec2(3.2,4.7),vec2(1.9,3.2)")+",abs(q)); vec3 c=mix(vec3(.60,.06,1.),vec3(.05,.24,1.),smoothstep(-1.7,1.5,q.y)); float n=.55+.9*texture2D(uNoise,w.xz*.9).b*texture2D(uNoise,w.zx*.23).g*2.; vec3 o=uGlow.x*c*e*n*mix(.62,.80,uWet); { vec2 k=vec2(abs(q.x)-.88,min(abs(q.y-1.40),abs(q.y+1.38))); k.x*=k.x>0.?.75:2.; o*=1.-.93*exp(-(k.x*k.x*16.+k.y*k.y*14.)); } vec2 f=vec2(abs(q.x)-.42,q.y+2.75); o+=uFire*exp(-dot(f,f)*1.25)*.34*n; gl_FragColor=vec4(o*ed.x*ed.y,1.); }"}),!0)),this.neon.matrixAutoUpdate=!1,this.neon.frustumCulled=!1,this.neon.renderOrder=2,e.add(this.neon)}{this.nf=64,this.bu=[];let h=new ti;h.index=l.index,h.setAttribute("position",l.attributes.position),this.fp=new It(new Float32Array(256),4),this.fd=new It(new Float32Array(256),4),this.fp.setUsage(un),this.fd.setUsage(un),h.setAttribute("aP",this.fp),h.setAttribute("aD",this.fd),h.instanceCount=0,this.fl=new et(h,Mn(new Ct({uniforms:{...Ge},depthWrite:!1,side:2,vertexShader:"attribute vec4 aP,aD; varying vec2 vU; varying float vS,vK,vB; void main(){ vS=aD.w; vK=step(aP.w,0.); vB=length(aD.xyz); vec3 D=aD.xyz/vB; vec3 b=aP.xyz; vec3 c; if(vK<.5){ vec3 v=normalize(cameraPosition-b); vec3 s=normalize(cross(D,v)+1e-4); vU=vec2(position.x*2.,position.y+.5); c=b+D*vU.y*aP.w+s*position.x*(.20+.30*vU.y)*min(aP.w,1.); } else { vU=position.xy*2.; vec4 p=viewMatrix*vec4(b+D*.10,1.); p.xy+=position.xy*-aP.w; gl_Position=projectionMatrix*p; return; } gl_Position=projectionMatrix*viewMatrix*vec4(c,1.); }",fragmentShader:"uniform sampler2D uNoise; uniform float uTime; varying vec2 vU; varying float vS,vK,vB; void main(){ float a; if(vK<.5){ float y=vU.y; float n=texture2D(uNoise,vec2(vU.x*.10+vS,y*.22-uTime*2.6)).g,n2=texture2D(uNoise,vec2(vU.x*.23+vS*3.,y*.5-uTime*4.3)).b; float w=mix(.55,.95,y)*(.55+.9*n); float r=abs(vU.x+(n2-.5)*.7*y)/w; a=smoothstep(1.,.1,r)*smoothstep(0.,.05,y)*pow(clamp(1.-y*(.70+.75*n2),0.,1.),1.15); } else { float r=length(vU); float n=texture2D(uNoise,vec2(atan(vU.y,vU.x)*.16+vS,r*.2-uTime*1.7)).g; a=smoothstep(1.,.0,r*(1.25+.9*(n-.5)))*.75; } vec3 c=mix(vec3(1.6,.16,.015),vec3(4.6,1.5,.16),smoothstep(.12,.5,a)); c=mix(c,vec3(6.5,4.4,1.7),smoothstep(.55,.95,a)); if(vS>8.){ /* popcorn: fioletowy brzeg, zolty srodek */ c=mix(vec3(2.6,.22,6.2),vec3(5.6,2.9,.12),smoothstep(.20,.40,a)); c=mix(c,vec3(7.,4.3,.55),smoothstep(.50,.85,a)); } gl_FragColor=vec4(c*a*vB,1.); }"}),!0)),this.fl.frustumCulled=!1,this.fl.renderOrder=12,this.fl.layers.enable(1),this.fl.layers.enable(2),e.add(this.fl),this.fk=new Float32Array(12)}{let h=new ti;h.index=l.index,h.setAttribute("position",l.attributes.position),this.gp=new It(new Float32Array(96),4),this.gc=new It(new Float32Array(72),3),this.gp.setUsage(un),this.gc.setUsage(un),h.setAttribute("aP",this.gp),h.setAttribute("aC",this.gc);let u=new et(h,Mn(new Ct({uniforms:{t:{value:s}},depthWrite:!1,vertexShader:"attribute vec4 aP; attribute vec3 aC; varying vec2 vU; varying vec3 vC; void main(){vU=position.xy+.5;vC=aC;vec4 p=viewMatrix*vec4(aP.xyz,1.);p.xy+=position.xy*aP.w;p.z+=.25;gl_Position=projectionMatrix*p;}",fragmentShader:"uniform sampler2D t; varying vec2 vU; varying vec3 vC; void main(){gl_FragColor=vec4(vC*texture2D(t,vU).r,1.);}"}),!0));u.frustumCulled=!1,u.renderOrder=13,u.layers.enable(1),u.layers.enable(2),e.add(u)}this.mt=new Ye,this.m2=new Ye,this.v1=new V,this.v2=new V}spawn(e,t,n,s,r,o,a,l,c,h,u,d,f,g=0,m=0,p=1.5){let v=this.i;this.i=(v+1)%this.max,this.p.set([e,t,n,a],v*4),this.c.set([h,u,d,f],v*4),this.e.set([Math.random()*6.28,s,o,g],v*4),this.v.set([s,r,o],v*3),this.l.set([c,c],v*2),this.g.set([l,f,m,p],v*4)}step(e,t){let{p:n,c:s,e:r,v:o,l:a,g:l}=this;for(let c=0;c<this.max;c++){if(a[c*2]<=0){s[c*4+3]!==0&&(s[c*4+3]=0);continue}a[c*2]-=e;let h=Math.max(0,a[c*2]/a[c*2+1]),u=c*3,d=c*4,f=Math.exp(-l[d+3]*e);o[u]*=f,o[u+2]*=f,o[u+1]=o[u+1]*f-l[d+2]*e,n[d]+=o[u]*e,n[d+1]+=o[u+1]*e,n[d+2]+=o[u+2]*e,r[d+3]>0&&n[d+1]<t+.03&&(n[d+1]=t+.03,o[u+1]*=-.38,o[u]*=.6,o[u+2]*=.6),n[d+3]+=l[d]*e,s[d+3]=a[c*2]<=0?0:l[d+1]*(r[d+3]>0?Math.min(1,h*4):h*Math.min(1,(1-h)*9+.25)),r[d]+=e*.35*(c%2?1:-1)}this.aP.needsUpdate=this.aC.needsUpdate=this.aE.needsUpdate=!0}skid(e,t,n,s,r,o,a,l){let c=this.sk,h=c.last[e],u=[t-r*a,n+.015,s-o*a,t+r*a,n+.015,s+o*a];if(h&&l>0){let d=Math.hypot(h[0]-u[0],h[2]-u[2]);if(d<.55)return;if(d<4){let f=c.i*12;c.p.set(h.slice(0,6),f),c.p.set(u,f+6),c.a.set([h[6],h[6],l,l],c.i*4),c.i=(c.i+1)%c.n,c.g.attributes.position.needsUpdate=c.g.attributes.aA.needsUpdate=!0}}c.last[e]=l>0?[...u,l]:null}pop(e,t){this.bu.length>3&&this.bu.shift();let n=Math.random;this.bu.push({a:0,T:t?.17:.105,v:t?1.25:.62+.4*e,s:n()*3,w:n()<.5?[1,.72+.28*n()]:[.72+.28*n(),1]})}flames(e,t,n){let s=this.fp.array,r=this.fd.array,o=this.v1,a=this.v2,l=0;e.forEach((f,g)=>{let m=this.fk[g]+=((t[g]?1:0)-this.fk[g])*Math.min(1,n*(t[g]?14:9));if(m<.03)return;let p=f.mat.elements;a.set(-p[8],-p[9]+.05,-p[10]).normalize();for(let v of[-1,1]){f.isP?o.set(v*ji[0],ji[1],ji[2]):o.set(v*.13,.47,-2.04),o.applyMatrix4(f.mat);let y=.8+.28*Math.sin(Ge.uTime.value*47+g*3+v)+.16*Math.random();for(let _ of[0,1])s.set([o.x,o.y,o.z,_?-((f.isP?.36:.34)*m*y):.98*m*y],l*4),r.set([a.x,a.y,a.z,g*.37+v*.21],l*4),l++}});let c=0,h=e[0],u=h.mat.elements;a.set(-u[8],-u[9]+.05,-u[10]).normalize();for(let f of this.bu){let g=f.a/f.T,m=Math.pow(1-g,.8);c=Math.max(c,m*Math.min(1.2,f.v));for(let p of[-1,1]){let v=f.v*f.w[p<0?0:1];o.set(p*ji[0],ji[1],ji[2]).applyMatrix4(h.mat);for(let y of[0,1])s.set([o.x,o.y,o.z,y?-(.5*v*(.8+.5*g)):1.05*v*(.75+.5*g)],l*4),r.set([a.x*m,a.y*m,a.z*m,10+f.s+p*.21],l*4),l++}f.a+=n}this.bu=this.bu.filter(f=>f.a<f.T);let d=this.fk[0]<.03?0:this.fk[0]*(.8+.35*Math.random());return Ge.uFire.value.setRGB(d+c*.95,d*.42+c*.46,d*.1+c*.8),this.fl.geometry.instanceCount=l,this.fp.needsUpdate=this.fd.needsUpdate=!0,d+c}cars(e,t,n,s){let r=this.v1,o=this.gp.array,a=this.gc.array,l=0,c=this.trails;e.forEach((h,u)=>{let d=[[.62,.66,2.22,1],[-.62,.66,2.22,1]];for(let f of d){r.set(f[0],f[1],f[2]).applyMatrix4(h.mat);let g=r.clone().sub(n),m=g.length();g.multiplyScalar(1/m);let p=h.mat.elements,v=(p[8]*g.x+p[9]*g.y+p[10]*g.z)*(f[3]?-1:1),y=Pe(v*1.4,0,1);s&&h.isP&&(y=0);let _=Pe(m*.1+.35,0,1.6),S=t.lights*y*y;if(o.set([r.x,r.y,r.z,f[3]?(1.3+.75*_)*(t.lights>.6?1:.7):.62+.34*_],l*4),f[3])a.set([1.8*S,1.65*S,1.35*S],l*3);else{let w=(.3*t.lights+h.brake*.62)*y*y;a.set([1.3*w,.05*w,.02*w],l*3)}l++}if(this.beams){for(let f of[0,1])this.mt.makeTranslation(f?.62:-.62,.66,2.2),this.m2.multiplyMatrices(h.mat,this.mt),this.bm.setMatrixAt(u*2+f,this.m2);this.mt.makeScale(9,1,26).setPosition(0,.03,15.5),this.m2.multiplyMatrices(h.mat,this.mt),this.pool.setMatrixAt(u,this.m2)}if(c){let f=c.h[u],g=r.set(.56,.88,-1.95).applyMatrix4(h.mat).toArray(),m=r.set(-.56,.88,-1.95).applyMatrix4(h.mat).toArray();(!f.length||Math.hypot(f[0][0][0]-g[0],f[0][0][2]-g[2])>1.3)&&(f.unshift([g,m]),f.length>c.S-1&&f.pop()),f.length>1&&Math.hypot(f[0][0][0]-f[1][0][0],f[0][0][2]-f[1][0][2])>30&&(f.length=1);for(let p=0;p<2;p++)for(let v=0;v<c.S;v++){let y=v===0?p?m:g:(f[Math.min(v-1,f.length-1)]||[g,m])[p],_=((u*2+p)*c.S+v)*2;c.p.set([y[0],y[1]-.022,y[2],y[0],y[1]+.022,y[2]],_*3),c.a[_]=c.a[_+1]=h.isP?0:Math.pow(1-v/(c.S-1),1.3)*(h.v>12?1:h.v/12)}}}),this.gp.needsUpdate=this.gc.needsUpdate=!0,this.beams&&(this.bm.instanceMatrix.needsUpdate=this.pool.instanceMatrix.needsUpdate=!0),c&&(c.g.attributes.position.needsUpdate=c.g.attributes.aA.needsUpdate=!0)}};var Hf={on800:[12480,151200,800],on1200:[169920,153600,1200],on1800:[329760,70400,1800],on2500:[406400,71424,2500],on3300:[484064,71564,3299.983],on4200:[561868,71314,4200.017],on5200:[639422,72e3,5200],on6200:[717662,72465,6199.959],on7200:[796367,72e3,7200],off800:[874607,151200,800],off1200:[1032047,153600,1200],off1800:[1191887,70400,1800],off2500:[1268527,71424,2500],off3300:[1346191,71564,3299.983],off4200:[1423995,71314,4200.017],off5200:[1501549,72e3,5200],off6200:[1579789,72465,6199.959],off7200:[1658494,72e3,7200],in2500:[1736734,71424,2500],in3300:[1814398,71564,3299.983],in4200:[1892202,71314,4200.017],in5200:[1969756,72e3,5200],in6200:[2047996,72465,6199.959],in7200:[2126701,72e3,7200],sc:[2204941,72e3,6e3],nroar:[2283181,96e3,0],pop0:[2382541,10580,0],pop1:[2394561,10580,0],pop2:[2406581,10580,0],pop3:[2418601,10580,0],pop4:[2430621,10580,0],pop5:[2442641,10580,0],pop6:[2454661,10580,0],pop7:[2466681,10580,0],bang0:[2478701,38400,0],bang1:[2518541,38400,0],bang2:[2558381,38400,0],bang3:[2598221,38400,0],nburst:[2638061,38400,0],flut:[2677901,43200,0],swoosh:[2722541,35996,0],starter:[2759977,52800,0]};var sh=[800,1200,1800,2500,3300,4200,5200,6200,7200],Gf=[2500,3300,4200,5200,6200,7200],N2=.06,jm=.86,D2=1.12,Qm=i=>Pe(800+(i-1150)*.866,780,7400),e0=()=>"pop"+(Math.random()*8|0),Vf=()=>"bang"+(Math.random()*4|0);function t0(i,e,t){for(let n=0;n<i.length;n++)t[n]=0;if(e<=i[0]){t[0]=1;return}if(e>=i[i.length-1]){t[i.length-1]=1;return}for(let n=0;n<i.length-1;n++)if(e<i[n+1]){let s=(e-i[n])/(i[n+1]-i[n]);t[n]=1-s,t[n+1]=s;return}}var rh=class{constructor(){this.on=!0,this.c=null,this.vE=.8,this.vR=.7,this.maxRiv=4,this.log=null,this.fire=[],this.idle()}idle(){this.e={rpm:800,st:0,pd:1,tail:0,was:!1,load:0,gear:1,cut:0,pop:0,thr:0,nx:0,nit:!1,sp:0,wa:new Float32Array(sh.length),wc:new Float32Array(Gf.length),dt:0,last:this.tn??performance.now()/1e3}}now(){return this.tn??this.c.currentTime}start(){if(this.c){this.c.state!=="running"&&!document.hidden&&this.c.resume?.();return}let e=window.AudioContext||window.webkitAudioContext;if(!e)return;let t;try{t=new e({latencyHint:"interactive"})}catch{return}this.build(t),t.resume?.(),document.addEventListener("visibilitychange",()=>{document.hidden?t.suspend?.():t.resume?.()}),(this.raw||this.fetch()).then(n=>n&&this.load(n)).catch(()=>{})}fetch(){if(this.raw)return this.raw;let e=window.OfflineAudioContext||window.webkitOfflineAudioContext;return this.raw=fetch("assets/silnik.mp3").then(t=>t.ok?t.arrayBuffer():null).then(t=>t&&new Promise((n,s)=>{new e(1,48e3,48e3).decodeAudioData(t,n,s)?.catch?.(s)})).catch(()=>null)}build(e){this.c=e;let t=(a,l)=>{let c=e.createGain();return c.gain.value=a,l&&c.connect(l),c};this.G=t,this.vol=t(this.on?.9:0,e.destination);let n=this.out=e.createDynamicsCompressor();n.threshold.value=-3.5,n.knee.value=5,n.ratio.value=14,n.attack.value=.002,n.release.value=.16,n.connect(this.vol),this.busE=t(this.vE,this.out),this.busR=t(this.vR,this.out);let s=e.createBuffer(1,e.sampleRate*2,e.sampleRate),r=s.getChannelData(0);for(let a=0;a<r.length;a++)r[a]=Math.random()*2-1;this.nb=s;let o=(a,l,c)=>{let h=e.createBufferSource();h.buffer=s,h.loop=!0;let u=e.createBiquadFilter();u.type=a,u.frequency.value=l,u.Q.value=c;let d=t(0,this.busR);return h.connect(u).connect(d),h.start(0,Math.random()),{f:u,g:d}};this.tyre=o("bandpass",900,3),this.wind=o("bandpass",500,.5),this.rain=o("highpass",2500,.4),this.road=o("lowpass",180,.7),this.wip=o("bandpass",1150,1.4)}async load(e){let t=this.c;e instanceof ArrayBuffer&&(e=await t.decodeAudioData(e));let n=e.getChannelData(0),s=e.sampleRate,r=s/48e3,o=0,a=0;for(let l=0,c=Math.floor(.2*s);l<c;l++)Math.abs(n[l])>o&&(o=Math.abs(n[l]),a=l);this.B={};for(let l in Hf){let[c,h,u]=Hf[l],d=u||l==="nroar"?N2:0,f=Math.round(a+(c-d*48e3)*r),g=Math.min(n.length-f,Math.ceil((h+2*d*48e3)*r)),m=t.createBuffer(1,g,s);m.copyToChannel(n.subarray(f,f+g),0),this.B[l]={b:m,l:h/48e3,r:u,p:d}}this.engine()}loop(e,t,n){let s=this.B[e],r=this.c.createBufferSource();r.buffer=s.b,r.loop=!0,r.loopStart=s.p,r.loopEnd=s.p+s.l;let o=this.G(0,t);return r.connect(o),r.start(n,s.p),{s:r,g:o.gain,r:s.r,k:r.playbackRate}}engine(){let e=this.c,t=this.G,n=this.now()+.05,s=(o,a,l,c,h)=>{let u=e.createBiquadFilter();return u.type=o,u.frequency.value=a,u.Q.value=l,u.gain.value=c,u.connect(h),u};this.lp=s("lowpass",18e3,.5,0,this.busE),this.body=s("peaking",850,.6,0,this.lp),this.eg=t(0,this.body);let r=o=>{let a=e.createWaveShaper(),l=new Float32Array(2049);for(let d=0;d<2049;d++){let f=(d-1024)/1024*3;l[d]=jm*Math.tanh(f/jm)}a.curve=l,a.oversample="2x",a.connect(o);let c=t(1/3,a),h=s("peaking",220,.8,this.phone?2:0,c);return s("lowshelf",125,.7,this.phone?2:4,h)};this.bass=r(this.lp),this.body.disconnect(),this.body.connect(this.bass),this.rbus=r(this.busE),this.eg2=t(.62,this.lp),this.lon=sh.map(o=>this.loop("on"+o,this.eg,n)),this.lof=sh.map(o=>this.loop("off"+o,this.eg,n)),this.lin=Gf.map(o=>this.loop("in"+o,this.eg,n)),this.sc=this.loop("sc",this.eg,n),this.nl=s("lowpass",18e3,.5,0,this.busE),this.nr=this.loop("nroar",this.nl,n),this.pl=s("lowpass",18e3,.5,0,this.busE),this.rv=[];for(let o=0;o<this.maxRiv;o++){let a=e.createPanner();a.panningModel="equalpower",a.distanceModel="inverse",a.refDistance=8,a.rolloffFactor=1.35,a.maxDistance=220,a.connect(this.rbus);let l=s("lowpass",4e3,.6,0,a),c=t(0,l);this.rv.push({p:a,l,g:c.gain,a:this.loop("on4200",c,n),b:this.loop("on6200",c,n),id:-1,pop:0,nx:0,thr:0,w:0,d:0,vr:0})}this.idle()}set(e,t,n=.03){if(!Number.isFinite(t))return;let s=e._v;s!==void 0&&Math.abs(s-t)<=Math.abs(s)*4e-4+1e-6||(e._v=t,e.setTargetAtTime(t,this.now(),n))}shot(e,t,n=1,s=this.pl,r=0){let o=this.B?.[e];if(!o)return;let a=this.now()+r,l=this.c.createBufferSource();l.buffer=o.b,l.playbackRate.value=n;let c=this.G(t,s);l.connect(c),l.start(a),l.onended=()=>c.disconnect(),this.log?.push([+a.toFixed(3),e,+t.toFixed(2)])}mind(e){let t=this.e,n=this.tn??performance.now()/1e3,s=t.dt=Pe(n-t.last,0,.1);if(t.last=n,!e.active){t.pop=t.tail=0,t.was=!1,this.fire.length=0,e.pause||(t.st=0);return}t.was||(t.was=!0,e.grid&&(t.st=1.5,t.rpm=800,t.load=0,this.shot("starter",.85,1,this.eg2)));let r=t.crank=t.st>.55;t.st>0&&(t.st=Math.max(0,t.st-s));let o=t.st>0&&!r;if(e.gear!==t.gear){let c=e.gear>t.gear;c&&t.gear>0?(t.cut=.1,t.load>.6&&t.rpm>4600&&this.boom(Vf(),.75+.25*Math.random(),.95+.15*Math.random(),.045)):!c&&t.rpm>2600&&e.v>8&&(t.blip=.18,e.thr<.3&&(t.pd=Math.max(t.pop,.8+.5*Math.random()),t.pop=t.pd,t.tail=1.9,t.nx=.03)),t.gear=e.gear}t.cut=Math.max(0,t.cut-s),t.blip=Math.max(0,(t.blip||0)-s);let a=o?2650:Qm(e.rpm*(t.blip>0?1.06:1));t.rpm+=(a-t.rpm)*(1-Math.exp(-s/(a<t.rpm?e.grid?.3:.05:.035)));let l=t.cut>0||r?0:o?.55:Math.max(e.thr,t.blip>0?.6:0);if(t.load+=(l-t.load)*(1-Math.exp(-s/(l<t.load?.025:.03))),t.sp+=(t.load*Pe(t.rpm/7e3,0,1)-t.sp)*(1-Math.exp(-s/.4)),t.thr>.45&&e.thr<.15&&t.rpm>3e3&&(t.pd=t.pop=Pe(.5+1.9*(t.rpm-3e3)/4e3+.4*(Math.random()-.5),.5,2.4),t.tail=t.rpm>4500?2.6:1.1,t.nx=.02+.04*Math.random(),t.sp>.35&&this.shot(Math.random()<.4?"flut":"swoosh",.3+.45*t.sp,.94+.12*Math.random(),this.eg2)),t.thr=e.thr<.15&&t.thr>.45?0:Math.max(e.thr,t.thr-s*2.5),e.thr>.2&&(t.pop=t.tail=0),(t.pop>0||t.tail>0)&&t.rpm>1900&&(t.pop>0?t.pop-=s:t.tail-=s,t.nx-=s,t.nx<=0)){let c=t.pop>0?Pe(t.pop/t.pd,.25,1):.18,h=Math.random()<.11;this.boom(h?Vf():e0(),h?1.1:.68+.47*Math.random(),.9+.2*Math.random()),t.nx=Pe(-Math.log(1-Math.random()*.97)*.05+.022,0,.2)/c**.8}}boom(e,t,n,s=0){let r=this.c,o=r&&(r.state==="running"||this.tn!==void 0);o&&this.shot(e,t,n,this.pl,s),this.fire.push({t:performance.now()/1e3+s+.0017/n+(o&&(r.outputLatency||r.baseLatency)||0),v:t,big:e[0]==="b"})}due(e){let t=this.fire,n=performance.now()/1e3+e,s=[];for(let r=0;r<t.length;)if(t[r].t<=n){let o=t.splice(r,1)[0];n-o.t<.25&&s.push(o)}else r++;return s}upd(e){if(this.mind(e),!this.c||this.c.state==="closed")return;let t=(m,p,v)=>this.set(m,p,v);if(t(this.tyre.g.gain,e.active?Pe(e.slip,0,1)*.17:0),t(this.tyre.f.frequency,760+e.slip*420),t(this.wind.g.gain,e.active?e.v/80*(e.inside?.07:.11):0),t(this.wind.f.frequency,350+e.v*9),t(this.rain.g.gain,e.active||e.menu?e.rain*.05:0),t(this.road.g.gain,e.active?e.rough*.6+e.v/80*.1:0),t(this.wip.g.gain,e.active&&e.wip?Math.min(.03,e.wip*.01):0,.03),!this.lon)return;let n=this.e,s=n.dt,r=n.crank;if(!e.active){t(this.eg.gain,0,.05),t(this.nr.g,0,.05);for(let m of this.rv)t(m.g,0,.05);n.nit=!1;return}let o=n.rpm,a=n.load,l=e.inside;t0(sh,o,n.wa),t0(Gf,o,n.wc);let c=.012,h=Pe((o-1900)/600,0,1);this.lon.forEach((m,p)=>{t(m.k,o/m.r,c),t(m.g,n.wa[p]*a,c)}),this.lof.forEach((m,p)=>{t(m.k,o/m.r,c),t(m.g,n.wa[p]*(1-a),c)}),this.lin.forEach((m,p)=>{t(m.k,o/m.r,c),t(m.g,n.wc[p]*a*.7*h*(l?1.5:1),c)}),t(this.sc.k,o/6e3,c),t(this.sc.g,Math.pow(Pe((o-1e3)/6e3,0,1.1),1.3)*(.1+.9*a)*(l?.75:.42),c),t(this.eg.gain,r?0:D2*ct(.66,1,Pe((o-850)/1400,0,1))*(l?.7:1),c),t(this.lp.frequency,l?900+1500*a+o*.12:6500),t(this.bass.gain,(this.phone?2:4)*ct(.6,1,Pe((o-850)/1400,0,1))+1.3*Pe((o-5200)/1600,0,1)*a),t(this.body.frequency,l?150:850),t(this.body.gain,l?4:2.2);let u=e.nitro>0;u&&!n.nit&&this.shot("nburst",.9,1,this.nl),n.nit=u,t(this.nr.g,e.nitro*.68,u?.08:.09),t(this.nl.frequency,l?1500:18e3),t(this.pl.frequency,l?1700:18e3);let f=(e.riv||[]).slice().sort((m,p)=>m.d-p.d).slice(0,this.rv.length),g=f.map(m=>m.id);for(let m of this.rv){let p=f.find(v=>v.id===m.id);if(p)m.w=Math.min(1,m.w+s*5);else if(m.w=Math.max(0,m.w-s*7),m.w<=0){let v=f.find(y=>!this.rv.some(_=>_.id===y.id));v?(m.id=v.id,m.d=v.d,m.vr=0,m.x=v,p=v):m.id=-1}if(p){if(s>0){let b=Pe((m.d-p.d)/s,-95,95);m.vr+=(b-m.vr)*(1-Math.exp(-s/.06))}m.d=p.d;let v=m.p,y=[.93,1,1.06,.88,1.12][p.kind%5],_=m.dop=Pe(343/(343-m.vr),.78,1.36),S=Qm(p.rpm*y);v.positionX?(t(v.positionX,p.x,.02),t(v.positionY,p.y,.02),t(v.positionZ,p.z,.02)):v.setPosition(p.x,p.y,p.z);let w=Pe((S-4200)/2e3,0,1);t(m.a.k,S/4200*_,.03),t(m.b.k,S/6200*_,.03),m.thr>.5&&p.thr<.5&&p.d<70&&S>3e3&&(m.pop=2.4),m.thr=p.thr,p.thr>.5&&(m.pop=0),p.nit&&!m.nit&&p.d<70&&this.shot("nburst",.8*m.w,1,m.l),m.nit=p.nit,m.pop>0&&(m.pop-=s,m.nx-=s,m.nx<=0&&(this.shot(Math.random()<.1?Vf():e0(),.8*m.w,_*(.9+.2*Math.random()),m.l),m.nx=.035+.16*Math.random()/Pe(m.pop/1.6,.25,1))),t(m.a.g,1-w),t(m.b.g,w),t(m.l.frequency,(5200+3200*p.thr+[0,900,-900,1500,300][p.kind%5])*(l?.3:1)*ct(1,.16,Math.sqrt(Pe(p.d/110,0,1))))}t(m.g,m.w*(p?.55+.45*p.thr:.5)*(l?.6:1.75),.03)}}test(e){if(!this.c)return;if(e==="R"){this.beep(660,.18);return}if(!this.B||this.tst)return;this.tst=1;let t=performance.now(),n=()=>{let s=(performance.now()-t)/1e3;if(s>1.5){this.tst=0;return}this.upd({active:!0,rpm:1200+5600*Lt(0,.7,s)-3800*Lt(.8,1.5,s),gear:1,thr:s<.75?1:0,brk:0,inside:!1,slip:0,v:0,rain:0,nitro:0,rough:0}),requestAnimationFrame(n)};this.e.gear=1,n()}beep(e,t=.16,n=.22){if(!this.c)return;let s=this.c,r=s.createOscillator(),o=s.currentTime;r.frequency.value=e,r.type="triangle";let a=this.G(n,this.busR);a.gain.setValueAtTime(n,o),a.gain.exponentialRampToValueAtTime(.001,o+t),r.connect(a),r.start(),r.stop(o+t)}hit(e){if(!this.c)return;let t=this.c,n=t.currentTime,s=t.createBufferSource();s.buffer=this.nb;let r=t.createBiquadFilter();r.type="lowpass",r.frequency.value=260+e*1100;let o=this.G(0,this.busR);o.gain.setValueAtTime(Pe(e,.1,1)*1.1,n),o.gain.exponentialRampToValueAtTime(.001,n+.38),s.connect(r).connect(o),s.start(0,Math.random(),.4)}volume(e,t){this.vE=e,this.vR=t,this.c&&(this.set(this.busE.gain,e,.02),this.set(this.busR.gain,t,.02))}toggle(){return this.on=!this.on,this.c&&this.set(this.vol.gain,this.on?.9:0,.02),this.on}};var lh=[0,17,27,38,50,63,77,92];function vo(i,e){return Pe(1400+7300*i/lh[e],1500,8900)}var oh=class{constructor(e,t){this.t=e,this.m=t,this.q={}}place(e,t){let n=this.t.at(e,t,this.q);return this.x=n.x,this.z=n.z,this.h=Math.atan2(n.tx,n.tz),this.vx=this.vz=0,this.v=0,this.vl=0,this.r=0,this.st=0,this.loc=this.t.locate(this.x,this.z),this.prog=e,this.lastS=this.loc.s,this.gear=1,this.nitro=.35,this.drift=0,this.dscore=0,this.off=!1,this.rough=0,this.hitT=9,this.shake=0,this.spin=0,this.thr=this.brk=0,this.nOn=!1,this.wrong=0,this.slip=0,this.pitch=this.roll=0,this.ax=0,this.alat=0,this.ghost=0,this}step(e,t,n){let s=this.m,r=this.t,o=Math.sin(this.h),a=Math.cos(this.h),l=this.vx*o+this.vz*a,c=this.vx*a-this.vz*o;this.thr=n?t.gas:0,this.brk=t.brake;let h=Pe(t.steer,-1,1),u=Math.abs(h)>Math.abs(this.st)&&h*this.st>=0?t.analog?11:4.6-2*Pe(l/75,0,1):9;this.st=_n(this.st,h,u,e),this.nOn=!!(t.nitro&&this.nitro>0&&n&&l>4&&this.thr>.1),this.nOn&&(this.nitro=Math.max(0,this.nitro-e*.215));let d=Math.abs(this.loc.d)-r.W,f=d>0&&d<1.2;this.off=d>1.4;let g=(this.off?s.grip*.58:s.grip)*(1+Pe(l/80,0,1)*s.aero),m=0,p=this.nOn?1.62:1;this.thr>0&&(m+=this.thr*Math.min(s.acc*p,s.pow*p/Math.max(l,6)));let v=s.top*(this.nOn?1.13:1);m*=Pe((v-l)/7,0,1),m-=9e-4*l*l*(this.nOn?.6:1)+.25+(this.thr<.05?1.6:0),this.off&&(m-=Pe(l*.16,0,7.5)),this.brk>0&&(l>.8?m-=this.brk*s.brake*(this.off?.55:1):n&&(m-=this.brk*4.5*Pe((9+l)/6,0,1))),l<.3&&m<0&&this.brk<.05&&(m=(l>0,-l*3));let y=Math.abs(l),_=1/ct(6.2,13,Pe(y/60,0,1)),S=this.st*Math.min(_,g*1.1/Math.max(y*y,18));this.brk>.25&&y>15&&Math.abs(this.st)>.45?this.drift=Math.min(1,this.drift+e*2.6):this.drift=Math.max(0,this.drift-e*(Math.abs(this.st)>.3&&this.thr>.3?.55:2.2));let b=S*l*(1+this.drift*.62);this.r=_n(this.r,b,ct(11,5.5,this.drift),e);let x=g*ct(1.28,.7,this.drift),M=-c*ct(13,4.2,this.drift),P=Pe(M,-x,x);c+=P*e;let R=Math.atan2(c,Math.max(y,1));Math.abs(R)>.62&&(this.r*=1-e*4.5),this.slip=y>5?Math.abs(R):0,this.drift>.3&&y>12&&(m-=Math.abs(Math.sin(R))*3.2),l+=m*e,l=Math.max(l,-9),this.ax=_n(this.ax,m,8,e),this.alat=_n(this.alat,this.r*l,8,e),this.vx=o*l+a*c,this.vz=a*l-o*c,this.h+=this.r*e,this.x+=this.vx*e,this.z+=this.vz*e,this.v=l,this.vl=c,this.spin+=l*e/.384,this.loc=r.locate(this.x,this.z,this.loc.i);let B=this.loc,O=r.W,k=(B.d>0?r.bl:r.br)[B.i]+O-1.02;this.hitT+=e;let Z=null;if(Math.abs(B.d)>k){let Q=Math.sign(B.d),oe=r.tz[B.i]*Q,se=-r.tx[B.i]*Q,de=Math.abs(B.d)-k;this.x-=oe*de,this.z-=se*de;let Re=this.vx*oe+this.vz*se;if(Re>0){let De=Pe(Re/13,0,1);this.vx-=oe*Re*1.28,this.vz-=se*Re*1.28;let $e=1-.52*De-.004;this.vx*=$e,this.vz*=$e;let re=Math.atan2(r.tx[B.i],r.tz[B.i])-this.h;for(;re>Math.PI;)re-=6.28318;for(;re<-Math.PI;)re+=6.28318;Math.abs(re)<1.6&&(this.h+=re*Pe(.1+De*.5,0,.6)),this.r*=.4,this.drift*=.4,Re>1.6&&(Z={type:"wall",v:De,x:this.x+oe,z:this.z+se},this.hitT=0,this.shake=Math.max(this.shake,De*1.1+.15))}B.d=Q*k}let ne=B.s-this.lastS;ne>r.L/2&&(ne-=r.L),ne<-r.L/2&&(ne+=r.L),this.prog+=ne,this.lastS=B.s;let te=this.vx*r.tx[B.i]+this.vz*r.tz[B.i];if(this.wrong=te<-3?this.wrong+e:0,this.rough=(this.off?1:f?.65:.04)*Pe(y/22,0,1),this.shake=_n(this.shake,0,4.5,e),this.gain=0,this.slip>.13&&y>14&&!this.off&&this.hitT>.6){let Q=Pe(this.slip/.45,0,1);this.gain=e*(.05+.13*Q),this.nitro=Math.min(1,this.nitro+this.gain),this.dscore+=e*Q*60}return l<1&&this.brk>0&&l<-.3?this.gear=0:(this.gear===0&&(this.gear=1),vo(y,this.gear)>8450&&this.gear<7?this.gear++:this.gear>1&&y<lh[this.gear-1]*.7&&this.gear--),Z}reset(){let e=this.loc.s,t=this.prog,n=this.t.at(e,Pe(this.loc.d,-3,3),{});this.x=n.x,this.z=n.z,this.h=Math.atan2(n.tx,n.tz),this.vx=n.tx*8,this.vz=n.tz*8,this.r=0,this.drift=0,this.loc=this.t.locate(n.x,n.z),this.lastS=this.loc.s,this.prog=t,this.ghost=2}},xo=[{k:"latwy",n:"\u0141atwy",o:"Spokojne tempo, hamuj\u0105 wcze\u015Bnie i zostawiaj\u0105 miejsce",cor:[.875,.77],look:6,band:[-.09,0],see:20,side:2.8,nit:0,err:5,gas:.8,shy:1},{k:"sredni",n:"\u015Aredni",o:"R\xF3wna walka, czasem pope\u0142niaj\u0105 b\u0142\u0105d",cor:[.96,.835],look:3,band:[-.045,.02],see:27,side:3.6,nit:.006,err:2,gas:.95,shy:0},{k:"trudny",n:"Trudny",o:"Jad\u0105 na granicy przyczepno\u015Bci, atakuj\u0105 i u\u017Cywaj\u0105 nitro",cor:[.98,.895],look:1,band:[0,0],see:36,side:4.6,nit:.011,err:.4,gas:1,shy:0}],ah=class{constructor(e,t,n,s){this.t=e,this.i=n,this.u=n/(s-1),this.q={},this.m=t,this.level(1)}level(e){this.L=xo[e],this.sk=ct(this.L.cor[0],this.L.cor[1],this.u)+this.i%3*.005}place(e,t){return this.prog=e,this.d=t,this.dv=0,this.v=0,this.off=t,this.brk=0,this.spin=0,this.hd=0,this.bump=0,this.yaw=0,this.pd=1e9,this.cd=0,this.fin=0,this.nit=this.L.nit?.35:0,this.nOn=!1,this.er=0,this.erT=5+Math.random()*40,this.upd(0),this}step(e,t,n,s,r){let o=this.t,a=o.N,l=this.L,c=this.m,h=(this.prog%o.L+o.L)%o.L,u=Math.floor(h/o.ds)%a;t&&(this.erT-=e,this.erT<0&&(this.erT=(.5+Math.random())*60/l.err,this.er=.9)),this.er=Math.max(0,this.er-e);let d=r[(u+l.look)%a]*this.sk,f=s.prog-this.prog;d*=1+Pe(f/420,l.band[0],l.band[1]),this.bump=Math.max(0,this.bump-e),this.bump>0&&(d*=.82),this.er>0&&(d*=.88),t&&(this.nit=Math.min(1,this.nit+l.nit*e));let g=r[u]>c.top*.93&&r[(u+30)%a]>c.top*.8;this.nOn=t&&this.v>16&&g&&(this.nOn?this.nit>.01:this.nit>.3),this.nOn&&(this.nit=Math.max(0,this.nit-e*.215),d=c.top*1.13);let m=o.line[(u+5)%a]*.86+Math.sin(this.i*2.4)*.6+(this.er>0?-Math.sign(o.line[u]||1)*1.6:0),p=99;for(let M of n){if(M===this)continue;let P=M.prog-this.prog,R=l.shy&&M.c===s;if(P>0&&P<l.see&&Math.abs(M.d-this.d)<2.3){if(M.v<this.v+3||P<9){let B=Math.abs(this.d-M.d)>.8?Math.sign(this.d-M.d):M.d>0?-1:1,O=M.d+B*2.9;Math.abs(O)>o.W-1.25&&(O=M.d-B*2.9),(!R||P<7)&&(m=ct(m,O,Lt(l.see,7,P)));let k=R?14:8.5;P<k&&Math.abs(M.d-this.d)<1.9&&(p=Math.min(p,M.v-(k-P)*.7))}}else Math.abs(P)<=6&&Math.abs(M.d-this.d)<(l.shy?3.4:2.9)&&(m=M.d+Math.sign(this.d-M.d||1)*(l.shy?3.5:3))}m=Pe(m,-o.W+1.25,o.W-1.25),d=Math.min(d,Math.max(p,4));let v=this.nOn?1.62:1,y=c.top*(this.nOn?1.13:1),_=this.v,S=l.gas*Math.min(c.acc*v,c.pow*v/Math.max(_,6))*Pe((y-_)/7,0,1)-9e-4*_*_*(this.nOn?.6:1)-.25,w=t?d>_?S*(_<d-1?1:.4):-Math.min(c.brake,(_-d)*4):-_*3;this.brk=_n(this.brk,w<-3.5?1:0,14,e),this.v=Math.max(0,this.v+w*e),this.dv=_n(this.dv,Pe((m-this.d)*1.4,-l.side,l.side)*Pe(this.v/16,0,1),4.5,e),this.d+=this.dv*e;let b=o.W+1;Math.abs(this.d)>b&&(this.d=Math.sign(this.d)*b,this.dv*=-.3);let x=o.smK[u];this.prog+=this.v*e/(1-Pe(x*this.d,-.3,.3)),this.spin+=this.v*e/.384,this.hd=_n(this.hd,Math.atan2(this.dv,Math.max(this.v,7)),9,e),this.yaw=_n(this.yaw,0,3,e),this.ax=w,this.upd(e)}upd(){let e=this.t.at(this.prog,this.d,this.q);this.x=e.x,this.z=e.z,this.h=Math.atan2(e.tx,e.tz)+this.hd+this.yaw,this.y=e.y,this.ty=e.ty,this.k=e.k,this.vx=e.tx*this.v+e.tz*this.dv,this.vz=e.tz*this.v-e.tx*this.dv}};function n0(i,e){if(i.ghost>0)return null;let t=e.x-i.x,n=e.z-i.z;if(t*t+n*n>30)return null;let s=null;for(let d of[1.12,0,-1.12])for(let f of[1.12,0,-1.12]){let g=i.x+Math.sin(i.h)*d*1.12,m=i.z+Math.cos(i.h)*d*1.12,p=e.x+Math.sin(e.h)*f*1.12,v=e.z+Math.cos(e.h)*f*1.12,y=p-g,_=v-m,S=Math.hypot(y,_);S<2.06&&(!s||S<s.d)&&(s={d:S,nx:y/(S||1),nz:_/(S||1),x:(g+p)/2,z:(m+v)/2})}if(!s)return null;let{nx:r,nz:o,d:a}=s,l=2.06-a;i.x-=r*l*.6,i.z-=o*l*.6;let c=r*e.q.tz-o*e.q.tx,h=r*e.q.tx+o*e.q.tz;e.d+=c*l*.5;let u=(i.vx-e.vx)*r+(i.vz-e.vz)*o;if(u>0){let d=u*.62;i.vx-=r*d,i.vz-=o*d;let f=1-Pe(u/26,0,.35);return i.vx*=f,i.vz*=f,e.v=Math.max(0,e.v+h*d*.8),e.dv+=c*d*.9,e.yaw+=Pe(c*h*-u*.03,-.25,.25),e.bump=.9,u>1.2&&(i.shake=Math.max(i.shake,Pe(u/12,.12,1)),i.hitT=0),{type:"car",v:Pe(u/13,0,1),x:s.x,z:s.z,rv:u}}return{type:"touch",v:0,rv:0,x:s.x,z:s.z}}var Ke=i=>document.getElementById(i),Un=(i=0,e=0,t=0)=>new V(i,e,t),U2=new URL(import.meta.url).search,Ui=3,Vs=12,ts=i=>i==null||!isFinite(i)?"\u2013":Math.floor(i/60)+":"+(i%60).toFixed(3).padStart(6,"0"),Sn={get(i,e){try{return JSON.parse(localStorage.getItem("petla_"+i))??e}catch{return e}},set(i,e){try{localStorage.setItem("petla_"+i,JSON.stringify(e))}catch{}}},Ua=matchMedia("(pointer:coarse)").matches||navigator.maxTouchPoints>1&&/iPhone|iPad|Android/i.test(navigator.userAgent),wt,Gs,tn=new rh;try{wt=new Bc({canvas:Ke("c"),antialias:!1,alpha:!1,powerPreference:"high-performance",stencil:!1})}catch(i){throw Ke("err").hidden=!1,Ke("errT").textContent="Ta przegl\u0105darka nie obs\u0142uguje WebGL 2. Zaktualizuj j\u0105 albo w\u0142\u0105cz przyspieszenie sprz\u0119towe.",i}wt.shadowMap.enabled=!0;wt.shadowMap.type=Ns;wt.toneMapping=vi;wt.autoClear=!0;wt.info.autoReset=!1;Ge.uNoise.value=wm();Gs=new th(wt);var Hs=(()=>{let i=wt.getContext(),e=i.getExtension("WEBGL_debug_renderer_info");return e?String(i.getParameter(e.UNMASKED_RENDERER_WEBGL)):""})();function F2(){let i=navigator.deviceMemory||4,e=navigator.hardwareConcurrency||4;return Ua?/Apple/.test(Hs)||/Adreno \(TM\) [78]\d\d|Mali-G7[1-9]|Immortalis|Xclipse/.test(Hs)?1:0:/RTX|RX (6|7|9)\d{3}|Apple M[2-9]|Arc/i.test(Hs)?3:/GTX 1[0-6]|GTX 9[78]|RX 5|Apple/i.test(Hs)?2:/SwiftShader|llvmpipe|Basic Render/i.test(Hs)?0:/Intel|MX\d|GT \d|Radeon\(TM\) Graphics|Vega/i.test(Hs)?e>=8&&/Iris|Xe|Vega|Radeon/i.test(Hs)?1:0:i>=8&&e>=8?2:1}var Fe={mode:Sn.get("mode","zloto"),color:Sn.get("color",0),q:Sn.get("q",null)??F2(),auto:Sn.get("auto",!0),snd:Sn.get("snd",!0),vE:Sn.get("vE",80),vR:Sn.get("vR",70),neon:Sn.get("neon",!0),fps:Sn.get("fps",!1),lv:Pe(Sn.get("lv",1)|0,0,2),tilt:!1,cam:0,state:"menu"};Fe.mode==="rajd"&&(Fe.mode="zachod");Os[Fe.mode]||(Fe.mode="zloto");var le=null,i0=0,_i=1,Ws={w:0,h:0};async function O2(i,e=()=>{}){let t=++i0;fo.cv=[];let n=Os[i],s=Gc[Fe.q],r=new Ai,o=async w=>{if(e(w),await new Promise(b=>setTimeout(b,0)),t!==i0){let b=new Error("przerwano");throw b.abort=!0,b}};await o(.05);let a=new Vc(n.track);await o(.12),Ge.uWet.value=n.wet,Ge.uRain.value=n.rain,Ge.uNight.value=n.night,Ge.uSunDir.value.copy(n.sun).normalize(),Ge.uSunCol.value.setRGB(...n.lightC).multiplyScalar(n.lightI),Ge.uFogCol.value.setRGB(...n.fogC),Ge.uFogSun.value.setRGB(...n.fogS),Ge.uFogP.value.set(...n.fog),Ge.uCloud.value.set(n.cloud[0],n.cloud[1],.13,.41),Ge.uAmb.value.setRGB(...n.amb),ef.lvl=s.lvl,Jm(s),wt.shadowMap.type=s.lvl>1?au:Ns,Ge.uCov.value.set(...n.cl.off,...n.cl.cov);let l=new qc(wt,s,n);if(await l.cl.full(async w=>o(.12+.13*w)),await o(.25),l.u.uGain.value=n.gain,l.u.uSunDisk.value=n.disk,l.u.uGround.value.setRGB(...n.ground),r.add(l.mesh),n.night){let w=ri(4),b=(x,M,P,R,B,O)=>{let k=new et(new $t(M,P),new Vt({color:new He(...x),side:2}));k.position.set(R,B,O),k.lookAt(0,0,0),l.envScene.add(k)};for(let x=0;x<9;x++)for(let M of[-1,1]){b([9,6.2,3.4],1.6,.5,M*7,8,-40+x*10);let P=w();b(P<.4?[2.6,.25,1.1]:P<.7?[.25,1.6,2.6]:[2.4,1.3,.5],4+w()*5,1.2+w()*2,M*(15+w()*4),3+w()*8,-44+x*11)}}r.environment=l.env(wt),r.environmentIntensity=n.envI,await Am(a,n.track,r,s),await o(.45);let c=await Fm(a,n.track,r,s);await o(.7);let h=new hr(new He(...n.lightC),n.lightI);h.castShadow=s.lvl>1||!(n.night||n.rain);let u=s.shR;Object.assign(h.shadow.camera,{left:-u,right:u,top:u,bottom:-u,near:10,far:460}),h.shadow.mapSize.set(s.shadow,s.shadow),h.shadow.bias=s.lvl>1?-2e-4:-7e-4,h.shadow.normalBias=.035,h.shadow.radius=s.lvl>1?1/(2*u):1.6,h.layers.enable(1),h.layers.enable(2),r.add(h,h.target);let d=null;n.spot&&(d=new cr(16773596,n.spot,110,.46,.85,.8),d.layers.enable(1),d.layers.enable(2),r.add(d,d.target));let f=await Ym(r,s,null,Vs-1);await o(.85);let g=await Zm(s);g.cab.uCab.value.setRGB(...n.cab[0]),g.cab.uCab2.value.setRGB(...n.cab[1]),g.root.matrixAutoUpdate=!1,g.root.visible=!1,r.add(g.root),f.uHead.value=n.lights*4.2+.8,f.uTail.value=.25+n.lights*1.5;let m=new ih(r,s,{rain:n.rain,trails:n.trails,beams:n.beams,lights:n.lights},c.glowT);if(c.flood){c.flood.color.setRGB(...n.flood),c.floodGlow.material.uniforms.k={value:1},c.floodGlow.scale.setScalar(1),c.floodGlow.visible=n.floodG>.02;let w=c.floodGlow.geometry.attributes.aC;for(let b=0;b<w.array.length;b++)w.array[b]*=n.floodG}let p=new cn(55,1,.3,4200),v=new cn,y=new cn(34,3,.5,900);v.layers.set(1),y.layers.set(2);let _={cvT:fo.cv,modeKey:i,mode:n,Q:s,qi:Fe.q,scene:r,track:a,sky:l,light:h,spot:d,cars:f,cock:g,fx:m,sc:c,cam:p,rcam:v,mcam:y};_.mrt=new Zt(s.lvl>1?384:192,s.lvl>1?256:128,{type:Kt}),g.mirrorMat.map=_.mrt.texture,n.wet?(_.rrt=new Zt(16,16,{type:Kt,samples:s.lvl>2?4:0}),Ge.uRefl.value=_.rrt.texture,Ge.uReflOn.value=1,_.wetOn=1):(Ge.uReflOn.value=0,Ge.uRefl.value=Ge.uNoise.value),s.lvl>1&&(_.probe=new nh(wt,s)),Ge.uProbe.value=_.probe?.rt.texture||r.environment;let S=a.speedProfile(...n.prof);_.prof=S,_.player=new oh(a,n.phys),_.riv=[];for(let w=0;w<Vs-1;w++)_.riv.push(new ah(a,n.phys,w,Vs-1));_.pc=kf({num:0,liv:0,isP:!0}),_.pc.color.setHex(Ia[Fe.color].c),_.rc=_.riv.map((w,b)=>{let x=kf({num:b+1,liv:f.RIV[b][1],body:b%2?0:1});return x.color.setHex(f.RIV[b][0]),x}),_.minimap=(()=>{let w=1e9,b=-1e9,x=1e9,M=-1e9,P=[];for(let B=0;B<a.N;B+=5){let O=a.x[B],k=a.z[B];P.push([O,k]),w=Math.min(w,O),b=Math.max(b,O),x=Math.min(x,k),M=Math.max(M,k)}let R=Math.max(b-w,M-x);return{pts:P,cx:(w+b)/2,cz:(x+M)/2,sp:R}})(),await o(.88);{let w=new Zt(4,4,{type:Kt,samples:s.msaa}),b=x=>{wt.setRenderTarget(w);let M=wt.compileAsync(r,x);return wt.setRenderTarget(null),M};g.root.visible=!0;try{await b(p)}catch{}g.root.visible=!1,w.dispose()}return _.wip=new Kc,r.add(_.wip.m,_.wip.cowl),z2(_),await o(.96),le&&B2(le),le=_,_.pc.color.setHex(Ia[Fe.color].c),_o(!0),Qf(),dh(0),p.position.set(0,3,-10),e(1),_}function z2(i){let e=new Set,t=new Set;i.cock.root.traverse(r=>{r.material&&!r.material.transparent&&!r.material.userData.out&&t.add(r.material)});for(let r of t)e.add(r),r.stencilRef=1,r.stencilFunc=Lc,r.stencilZPass=Au;let n=new Set;i.cock.root.traverse(r=>{r.material&&!r.material.userData.out&&n.add(r)}),i.scene.traverse(r=>{if(!(!r.material||n.has(r)))for(let o of[].concat(r.material))e.add(o),o.stencilWriteMask=0,o.stencilRef=1,o.stencilFunc=Ru});let s=!1;i.mask=r=>{if(r!==s){s=r;for(let o of e)o.stencilWrite=r}}}function B2(i){for(let e of i.cvT)e.dispose();for(let e of fo.file)e.dispose();i.scene.traverse(e=>{if(e.geometry?.dispose(),e.material)for(let t of[].concat(e.material)){for(let n in t)t[n]?.isTexture&&t[n].dispose();t.dispose()}e.shadow?.map&&e.shadow.dispose?.(),e.isInstancedMesh&&e.dispose()}),i.mrt.dispose(),i.rrt?.dispose(),i.probe?.dispose(),i.sky.rt?.dispose(),i.sky.cl.dispose()}var Ie={};function Qf(){if(le.pc)for(let e of[le.pc,...le.rc])e.dirt=.06,e.heat=0;let i=le.track.L;for(let e of le.riv)e.level(Fe.lv);Ie.lv=Fe.lv,le.riv.forEach((e,t)=>e.place(i-4.6-t*8,(t%2?-2.6:2.6)*(le.track.W/6.6))),le.player.place(i-4.6-(Vs-1)*8,-2.6*(le.track.W/6.6));for(let e of le.riv)e.prog-=i;le.player.prog-=i,Object.assign(Ie,{t:0,lapT:0,lap:1,best:null,last:null,pts:0,cd:null,go:!1,done:!1,res:null,passed:le.riv.map(()=>-99),ahead:le.riv.map(()=>!0),clean:9,ovt:0,cleanOvt:0,walls:0,hits:0,nitroOvt:0,nitroDrift:0,maxLap:0,drAcc:0,laps:[],delta:null,fin:[]}),Ie.pl=null}function _o(i){let e=innerWidth,t=innerHeight,n=Gc[le?le.qi:Fe.q],s=Math.min(devicePixelRatio||1,n.dpr||2),r=n.scale*_i*(n.lvl===1&&le?.mode.wet?.98:1),o=e*s*r,a=t*s*r,l=Math.min(1,Math.sqrt(n.maxPx/(o*a)));o=Math.round(o*l),a=Math.round(a*l),!(!i&&o===Ws.w&&a===Ws.h)&&(Ws={w:o,h:a,cw:e,ch:t},wt.setPixelRatio(1),n.lvl===0?wt.setSize(o,a,!1):wt.setSize(Math.round(e*s),Math.round(t*s),!1),Gs.setup(o,a,n),Ge.uRes.value.set(o,a),le&&(le.cam.aspect=e/t,le.cam.updateProjectionMatrix(),le.rrt&&le.rrt.setSize(Math.round(o*n.refl),Math.round(a*n.refl))))}addEventListener("resize",()=>_o(!1));var Zn={},Qi={steer:0,gas:0,brake:0,nitro:!1,analog:!1},xs={L:0,R:0,G:0,B:0,N:0},Oa={v:0,on:!1};addEventListener("keydown",i=>{i.target.tagName==="INPUT"&&i.code!=="Escape"||(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(i.code)&&Fe.state!=="menu"&&i.preventDefault(),!i.repeat&&(Zn[i.code]=1,Fe.state==="race"?(i.code==="KeyC"&&td(),i.code==="KeyR"&&Ie.go&&!Ie.done&&le.player.reset(),(i.code==="Escape"||i.code==="KeyP")&&bo(!0)):Fe.state==="pause"&&i.code==="Escape"&&bo(!1)))});addEventListener("keyup",i=>{Zn[i.code]=0});addEventListener("blur",()=>{for(let i in Zn)Zn[i]=0;Fe.state==="race"&&!At.on&&bo(!0)});document.addEventListener("visibilitychange",()=>{document.hidden&&Fe.state==="race"&&!At.on&&bo(!0)});for(let i of["L","R","G","B","N"]){let e=Ke("t"+i),t=n=>s=>{if(s.preventDefault(),n)try{e.setPointerCapture(s.pointerId)}catch{}xs[i]=n,e.classList.toggle("on",!!n)};e.addEventListener("pointerdown",t(1));for(let n of["pointerup","pointercancel","lostpointercapture"])e.addEventListener(n,t(0));e.addEventListener("contextmenu",n=>n.preventDefault())}function m0(i,e,t){let n;Math.abs(i)>90&&t%180!==0&&(i=Math.sign(i)*180-i);let s=(t%360+360)%360;s===90?n=i:s===270?n=-i:s===180?n=-e:n=e;let r=2.5,o=Math.abs(n)<r?0:(n-Math.sign(n)*r)/24;return Pe(-o,-1,1)}function s0(i){i.beta!=null&&(Oa.on=!0,Oa.v=m0(i.beta,i.gamma,screen.orientation?.angle??window.orientation??90))}async function k2(i){if(removeEventListener("deviceorientation",s0),Oa.on=!1,Fe.tilt=!1,document.body.classList.remove("tilt"),!i)return!0;try{if(!window.isSecureContext)throw new Error("https");let e=window.DeviceOrientationEvent;if(!e)throw new Error("brak");if(typeof e.requestPermission=="function"&&await e.requestPermission()!=="granted")throw new Error("odmowa");return addEventListener("deviceorientation",s0),Fe.tilt=!0,document.body.classList.add("tilt"),!0}catch(e){return Ke("oTilt").checked=!1,yr(e.message==="https"?"Przechylanie dzia\u0142a tylko przez bezpieczne po\u0142\u0105czenie (https)":e.message==="odmowa"?"Brak zgody na czujnik ruchu":"Ten telefon nie udost\u0119pnia czujnika ruchu",!0),!1}}function H2(){let i=Zn.ArrowLeft||Zn.KeyA||xs.L,e=Zn.ArrowRight||Zn.KeyD||xs.R;Qi.analog=!1,Qi.steer=(i?1:0)-(e?1:0),Fe.tilt&&Oa.on&&!Qi.steer&&(Qi.steer=Oa.v,Qi.analog=!0),Qi.gas=Zn.ArrowUp||Zn.KeyW||xs.G?1:0,Qi.brake=Zn.ArrowDown||Zn.KeyS||xs.B?1:0,Qi.nitro=!!(Zn.Space||xs.N)}function G2(i,e=.93){let t=le.track,n=9+i.v*.42,s=t.at(i.loc.s+n,0,{}),r=s.line*.9,o=1e9,a=99,l=le.riv.filter(m=>{let p=m.prog-i.prog;return p>-6&&p<32});if(l.length){let m=r;for(let p=-t.W+1.3;p<=t.W-1.3;p+=.6){let v=Math.abs(p-m)*.12+Math.abs(p-i.loc.d)*.22;for(let y of l){let _=y.prog-i.prog,S=3-Math.abs(y.d-p);S>0&&(v+=S*(_<7?3:1.6*(1-_/40))),_<6&&(y.d-i.loc.d)*(y.d-p)<0&&(v+=8)}v<o&&(o=v,r=p)}for(let p of l){let v=p.prog-i.prog;v>3&&v<12&&Math.abs(p.d-i.loc.d)<2.2&&(a=Math.min(a,p.v+(v-6)*.8))}}r=Pe(r,-t.W+1.3,t.W-1.3);let c=s.x+s.tz*r,h=s.z-s.tx*r,u=Math.atan2(c-i.x,h-i.z)-i.h;for(;u>Math.PI;)u-=6.28318;for(;u<-Math.PI;)u+=6.28318;let d=Math.min(a,le.prof[(i.loc.i+3)%t.N]*e),f=2*Math.sin(u)/n,g=Math.min(1/ct(6.2,13,Pe(i.v/60,0,1)),le.mode.phys.grip*1.1/Math.max(i.v*i.v,18));return{steer:Pe(f/g,-1,1),gas:i.v<d?1:0,brake:i.v>d+1.2?Pe((i.v-d)/5,.2,1):0,nitro:i.nitro>.6&&Math.abs(s.k)<.002||i.nOn&&i.nitro>.05&&Math.abs(s.k)<.004,analog:!0}}var At={on:!1,auto:!1,speed:1,log:[]},Fa=0;function yr(i,e){let t=Ke("msg");if(e){let n=Ke("colN");n.textContent=i;return}t.textContent=i,t.classList.add("s"),Fa=1.6}function g0(){let i=1,e=le.player.prog;for(let t of le.riv)(t.prog>e||t.fin&&!Ie.done)&&(i+=t.prog>e||t.fin?1:0);return i}function $f(i){let e=le.player,t=le.mode,n=Fe.state==="race";if(n&&Ie.cd!=null){let h=Math.ceil(Ie.cd);Ie.cd-=i;let u=Math.ceil(Ie.cd);u!==h&&(u>0&&u<=3?(r0(String(u)),tn.beep(440)):u===0&&(r0("START!"),tn.beep(880,.5),Ie.go=!0,Ie.cd=null)),le.sc.startLights.forEach((f,g)=>f.color.setRGB(Ie.go?.04:(Ie.cd??0)<4-g*.62?11:.1,Ie.go?7:.01,Ie.go?.6:.01))}let s=n?Ie.go:!0,r=!n||Ie.done||At.auto;(!n||Fe.state==="race")&&H2();let o=r?G2(e,n?At.auto&&!Ie.done?At.skill||1:.72:.8):Qi;At.nit&&(o.nitro=!0),At.brk&&(o.brake=1,o.gas=0),e.ghost>0&&(e.ghost-=i);let a=e.nitro,l=e.step(i,o,s);Ie.nitroDrift+=e.gain,e.hitR=(e.hitR??9)+i;let c=[e,...le.riv].map(h=>({prog:h.prog,d:h.loc?h.loc.d:h.d,v:h.v,c:h}));for(let h=0;h<le.riv.length;h++){let u=c[h+1];le.riv[h].step(i,s,c.filter(d=>d!==u),e,le.prof)}l&&(Ie.walls++,e.hitR=0,tn.hit(l.v),o0(l));for(let h=0;h<le.riv.length;h++){let u=n0(e,le.riv[h]);u&&u.rv>1&&(e.hitR>.5&&Ie.hits++,e.hitR=0,tn.hit(u.v*.8+.1),o0(u))}if(!(!n||!Ie.go)){if(!Ie.done){Ie.t+=i,Ie.lapT+=i;let h=le.track.L,u=Math.floor(e.prog/h)+1;if(u>Ie.maxLap){if(Ie.maxLap>0){Ie.last=Ie.lapT,Ie.laps.push(Ie.lapT);let f=Ie.best==null||Ie.lapT<Ie.best;f&&(Ie.best=Ie.lapT),yr(f&&Ie.laps.length>1?"Najlepsze okr\u0105\u017Cenie "+ts(Ie.last):"Okr\u0105\u017Cenie "+ts(Ie.last)),Ie.lapT=0}if(Ie.maxLap=u,Ie.lap=Math.min(u,Ui),u===Ui&&yr("Ostatnie okr\u0105\u017Cenie"),u>Ui)return V2()}if(le.riv.forEach((f,g)=>{let m=e.prog-f.prog;if(Ie.ahead[g]&&m>4.5){if(Ie.ahead[g]=!1,Ie.t-Ie.passed[g]>9&&Ie.t>1.5)if(Ie.passed[g]=Ie.t,Ie.ovt++,e.hitR>2.2){Ie.cleanOvt++,Ie.pts+=150;let p=e.nitro;e.nitro=Math.min(1,e.nitro+.24),Ie.nitroOvt+=e.nitro-p,yr("Czyste wyprzedzenie +150"),tn.beep(990,.12,.12)}else Ie.pts+=60,yr("Wyprzedzenie +60")}else!Ie.ahead[g]&&m<-4.5&&(Ie.ahead[g]=!0)}),e.gain>0)Ie.drAcc+=i;else if(Ie.drAcc>0){if(Ie.drAcc>.7){let f=Math.round(Ie.drAcc*40);Ie.pts+=f,Fa<.3&&yr("Po\u015Blizg +"+f)}Ie.drAcc=0}let d=null;for(let f of le.riv){let g=f.prog-e.prog;g>0&&(!d||g<d.g)&&(d={g,r:f})}Ie.gap=d?d.g/Math.max(e.v,12):null}le.riv.forEach((h,u)=>{!h.fin&&h.prog>=Ui*le.track.L&&(h.fin=Ie.t)})}}function V2(){Ie.done=!0;let i=1+le.riv.filter(s=>s.fin).length;Ie.pos=i,Ie.pts+=Math.max(0,Vs-i)*50,Ie.lap=Ui;let e=le.track.L,t=le.riv.map((s,r)=>({n:"Rywal nr "+[27,8,14,33,46,5,62,19,88,21,75,9][r+1],t:s.fin||Ie.t+Math.max(.05,(Ui*e-s.prog)/Math.max(30,e/(Ie.t/Ui)))}));t.push({n:"Ty",t:Ie.t,me:1}),t.sort((s,r)=>s.t-r.t),Ie.res=t,At.log.push({mode:le.modeKey,lv:xo[Ie.lv].k,gap1:t[0].me?+(t[1].t-Ie.t).toFixed(2):+(t[0].t-Ie.t).toFixed(2),pos:i,t:Ie.t,best:Ie.best,laps:Ie.laps,pts:Ie.pts,ovt:Ie.ovt,clean:Ie.cleanOvt,walls:Ie.walls,hits:Ie.hits,nitroOvt:Ie.nitroOvt,nitroDrift:Ie.nitroDrift}),tn.beep(660,.2),setTimeout(()=>tn.beep(990,.4),180),setTimeout(()=>{if(!(Fe.state!=="race"||!Ie.done)){Ke("fH").textContent=i===1?"Zwyci\u0119stwo":i<=3?"Podium":"Meta",Ke("fP").textContent=i+"/"+Vs,Ke("fV").textContent=Os[le.modeKey].n+", rywale: "+xo[Ie.lv].n.toLowerCase(),Ke("fT").textContent=ts(Ie.t),Ke("fB").textContent=ts(Ie.best),Ke("fS").textContent=Ie.pts,Ke("fL").innerHTML="";for(let s of t){let r=document.createElement("li");r.textContent=s.n+"  "+ts(s.t),s.me&&(r.className="me"),Ke("fL").append(r)}Ke("fin").hidden=!1,Ke("hud").hidden=!0,Ke("touch").hidden=!0,Ke("fRe").focus({preventScroll:!0})}},At.on?300:1700)}function r0(i){let e=Ke("count");e.textContent=i,e.style.fontSize=i.length>2?"clamp(60px,20vh,170px)":"",e.classList.remove("a"),e.offsetWidth,e.classList.add("a")}function o0(i){let e=le.track.y[le.player.loc.i]+.45,t=Math.round(6+i.v*26);for(let n=0;n<t;n++)le.fx.spawn(i.x,e+Math.random()*.4,i.z,le.player.vx*.6+(Math.random()-.5)*9,1+Math.random()*4,le.player.vz*.6+(Math.random()-.5)*9,.03+Math.random()*.03,0,.35+Math.random()*.5,7,3.6,1.1,1,2,9,.6);if(i.v>.25)for(let n=0;n<5;n++)le.fx.spawn(i.x,e,i.z,le.player.vx*.4,1,le.player.vz*.4,.8,1.6,.9,.32,.3,.28,.32)}var Jf=new hn,a0=new Pn,ut=Un(),W2=Un(1,1,1);function l0(i,e,t,n,s,r){let o=r?Pe(e.ax*.0024,-.034,.026):Pe((e.ax||0)*.0018,-.02,.018),a=r?Pe(e.alat*.0021,-.042,.042):Pe(e.v*e.v*(e.k||0)*.0021,-.04,.04);a0.set(-Math.atan(n)-o,e.h,-a*-1*-1,"YXZ"),Jf.setFromEuler(a0);let l=r?e.rough*(Math.random()-.5)*.035:0;ut.set(e.x,t+l,e.z),i.mat.compose(ut,Jf,W2),i.spin=e.spin%6.28318,i.v=e.v,i.s=e.prog,i.brake=r?e.brk>.1?1:0:e.brk>.4?1:0;let c=(r?e.brk>.45:e.brk>.25)&&e.v>16;i.heat=_n(i.heat,c?1:0,c?1.3:.42,s),i.dirt=Pe(i.dirt+s*(r&&e.off?.055:.0038)*Pe(e.v/40,0,1),0,1),i.steer=r?e.st*ct(.42,.14,Pe(e.v/60,0,1)):Pe((e.k||0)*3.2,-.3,.3);for(let h=0;h<4;h++){let u=Bf[h],d=Pe(e.v/45,0,1)*(.0035+(r?e.rough*.016:.002)),f=Math.sin(e.spin*(1.3+.21*h)+h*2.1)*d+Math.sin(e.spin*3.7+h)*d*.5;i.susp[h]=Pe(u[0]*a-u[2]*o+f,-.055,.055)}}function dh(i){let e=le.player,n=le.track.at(e.loc.s,0,{});e.y=n.y;let s=Math.cos(e.h-Math.atan2(n.tx,n.tz));e.slo=n.ty*s,l0(le.pc,e,e.y,n.ty*s,i,!0),le.riv.forEach((r,o)=>l0(le.rc[o],r,r.y,r.ty,i,!1))}var vr={free:1150,riv:[]},Wf={d:6.94,h:2.45},tt={pos:Un(),look:Un(),h:0,fov:60,init:!1,t:0,sx:0};function v0(i){let e=le.player,t=le.cam,n=Fe.state==="menu",s=Pe(e.v/80,0,1.1),r=!n&&!Ie.done&&Fe.cam===2,o=!n&&!Ie.done&&Fe.cam===1,a=.3,l,c=le.pc.mat,h=e.shake,u=Math.random()-.5,d=Math.random()-.5,f=s*s*.006+e.rough*.018+(e.nOn?.006:0)+h*.08;if(At.shot){let m=At.shot;ut.set(...m.p).applyMatrix4(c),t.position.copy(ut),t.up.set(0,1,0),ut.set(...m.l).applyMatrix4(c),t.lookAt(ut),l=m.f,tt.init=!1}else if(r)a=.045,ut.set(.36+Pe(e.alat*-.0011,-.03,.03),.965+d*f*.35,-.1+Pe(-e.ax*.0016,-.02,.028)).applyMatrix4(c),t.position.copy(ut),tt.sx=_n(tt.sx,e.st*.1,4,i),ut.set(.36+tt.sx*10+u*f*2,.965-.165*10*1+d*f*2+0,-.1+10).applyMatrix4(c),t.up.set(0,1,0).applyQuaternion(Jf.setFromRotationMatrix(c)),t.lookAt(ut),l=t.aspect>1.9?52:58,l+=s*3+(e.nOn?3:0);else if(o)a=.12,ut.set(0,1.02+d*f*.5,1.5).applyMatrix4(c),t.position.copy(ut),ut.set(tt.sx*10+u*f*2,1.02-.85+d*f*2,11.5).applyMatrix4(c),tt.sx=_n(tt.sx,e.st*.06,4,i),t.up.set(0,1,0),t.lookAt(ut),l=56+s*9+(e.nOn?6:0);else if(n){tt.t+=i;let m=Math.floor(tt.t/10),p=tt.t%10/10,v=innerWidth>820;(tt.sh!==m||tt.sw!==le)&&(tt.sh=m,tt.sw=le,le.cutN=3,Z2(m));let y=tt.sd,_=y*ct(.62,.98,p)+Math.sin(tt.t*.31)*.02,S=ct(8.3,7.2,p);ut.set(Math.sin(_)*S+u*.012,.4+.1*p+d*.01+.02*Math.sin(tt.t*2.3),Math.cos(_)*S).applyMatrix4(c);let w=le.track.locate(ut.x,ut.z,e.loc.i),b=(w.d>0?le.track.bl:le.track.br)[w.i]+le.track.W-.45;if(Math.abs(w.d)>b){let M=Math.abs(w.d)-b,P=Math.sign(w.d);ut.x-=le.track.tz[w.i]*P*M,ut.z+=le.track.tx[w.i]*P*M}ut.y=Math.max(ut.y,le.track.y[w.i]+.3),t.position.copy(ut),t.up.set(0,1,0),ut.set(0,.58,.15).applyMatrix4(c);let x=Un(t.position.z-ut.z,0,-(t.position.x-ut.x)).normalize();ut.addScaledVector(x,v?-1.62:-1.3),t.lookAt(ut),t.rotateZ(y*.03),l=v?37:40,tt.init=!1}else if(Ie.done){tt.t+=i;let m=2.5+tt.t*.16;ut.set(Math.sin(m)*6.4,1.35,Math.cos(m)*6.4).applyMatrix4(c),t.position.copy(ut),t.up.set(0,1,0),ut.set(0,.6,0).applyMatrix4(c),t.lookAt(ut),l=48,tt.init=!1}else if(Fe.cam===3){let m=e.v>6?Math.atan2(e.vx,e.vz):e.h,p=e.h+Pe(ch(m,e.h),-.5,.5)*.45,v=Wf.d+s*.45+(e.nOn?.35:0);(!tt.init||tt.far!==le)&&(tt.h=p,tt.d=v,tt.fy=e.y,tt.init=!0),tt.h+=ch(p,tt.h)*(1-Math.exp(-6*i)),tt.d=_n(tt.d,v,2.5,i),tt.fy=Math.abs(tt.fy-e.y)>3?e.y:_n(tt.fy,e.y,9,i);let y=Math.sin(tt.h),_=Math.cos(tt.h),S=le.track.at(e.loc.s-tt.d,0,{}).y,w=f*.5;t.position.set(e.x-y*tt.d+u*w,Math.max(tt.fy+Wf.h,S+Wf.h-.45)+d*w,e.z-_*tt.d);let b=le.track.locate(t.position.x,t.position.z,e.loc.i),x=(b.d>0?le.track.bl:le.track.br)[b.i]+le.track.W-.45;if(Math.abs(b.d)>x){let P=Math.abs(b.d)-x,R=Math.sign(b.d);t.position.x-=le.track.tz[b.i]*R*P,t.position.z+=le.track.tx[b.i]*R*P}let M=le.track.at(e.loc.s+14,0,{}).y;t.up.set(0,1,0),ut.set(e.x+y*8+u*w*2,ct(tt.fy,M,.5)+.55+d*w*2,e.z+_*8),t.lookAt(ut),t.rotateZ(Pe(e.alat*6e-4,-.016,.016)),l=50+s*8+(e.nOn?4:0)}else{let m=e.v>6?Math.atan2(e.vx,e.vz):e.h,p=e.h+Pe(ch(m,e.h),-.5,.5)*.55;tt.init||(tt.h=p,tt.init=!0,tt.d=5.4),tt.h+=ch(p,tt.h)*(1-Math.exp(-7.5*i)),tt.d=_n(tt.d,5.15+s*.75+(e.nOn?.75:0)-Pe(-e.ax*.02,0,.35),4,i);let v=Math.sin(tt.h),y=Math.cos(tt.h),_=le.track.at(e.loc.s-tt.d,0,{}).y;t.position.set(e.x-v*tt.d+u*f,Math.max(e.y+1.72,_+1.45)+d*f,e.z-y*tt.d);let S=le.track.at(e.loc.s+14,0,{}).y;t.up.set(0,1,0),ut.set(e.x+v*7+u*f*2,ct(e.y,S,.6)+.78+d*f*2,e.z+y*7),t.lookAt(ut),t.rotateZ(Pe(-e.alat*.0011,-.03,.03)*-1),l=52+s*13+(e.nOn?9:0);let w=le.track.locate(t.position.x,t.position.z,e.loc.i),b=(w.d>0?le.track.bl:le.track.br)[w.i]+le.track.W-.25;if(Math.abs(w.d)>b){let x=Math.abs(w.d)-b,M=Math.sign(w.d);t.position.x-=le.track.tz[w.i]*M*x,t.position.z+=le.track.tx[w.i]*M*x}}innerWidth/innerHeight<1&&!n&&(l*=1.2),tt.fov=_n(tt.fov,l,tt.key===Fe.cam+Fe.state+Ie.done?5:99,i),tt.far=Fe.cam===3?le:null;let g=tt.key!==Fe.cam+Fe.state+Ie.done;return tt.key=Fe.cam+Fe.state+Ie.done,t.near=a,t.fov=tt.fov,t.updateProjectionMatrix(),t.updateMatrixWorld(!0),{inside:r,hood:o,cut:g}}var ch=(i,e)=>{let t=i-e;for(;t>Math.PI;)t-=6.28318531;for(;t<-Math.PI;)t+=6.28318531;return t},q2=0;function x0(i){let e=le.fx,t=le.player,n=le.mode,s=Math.random;q2+=i;let r=[.45,.7,1,1.35][le.qi],o=[[le.pc,t,1]];for(let a=0;a<le.riv.length;a++){let l=le.riv[a];Math.abs(l.prog-t.prog)<95&&o.push([le.rc[a],l,.45])}for(let[a,l,c]of o){let h=l.v;if(h<4)continue;let u=a.mat.elements,d=l.vx,f=l.vz;for(let g of[1,-1]){let m=u[0]*g*.95+u[8]*-1.55+u[12],p=u[2]*g*.95+u[10]*-1.55+u[14],v=u[13];if(n.wet){let y=h*.55*r*c*i*n.rain**.5;for(let _=y+s();_>=1;_--)e.spawn(m+(s()-.5)*.3,v+.18,p+(s()-.5)*.3,d*.62+(s()-.5)*2.2+u[0]*g*.9,1.1+s()*2.1*h/60,f*.62+(s()-.5)*2.2+u[2]*g*.9,.42,3+h*.03,.55+s()*.55,.74,.78,.82,(n.night?.1:.17)*Pe(h/40,.2,1),0,.8,1.3);if(le.qi>1){let _=Lt(18,62,h)*h*.42*r*c*i*n.rain**.5;for(let S=_+s();S>=1;S--)e.spawn(m+(s()-.5)*.25-u[8]*.3,v+.35,p+(s()-.5)*.25-u[10]*.3,d*.74+(s()-.5)*1.4,2.4+s()*2.6*h/60,f*.74+(s()-.5)*1.4,.3,3.6+h*.045,.75+s()*.6,.8,.84,.88,n.night?.07:.12,0,2.6,1.05)}c===1&&s()<h*r*i*(le.qi>1?1.5:.6)&&e.spawn(m,v+.2,p,d*.55+(s()-.5)*5,1.5+s()*3,f*.55+(s()-.5)*5,.018+s()*.02,0,.6,1.1,1.15,1.2,.5,1,9.8,.3)}else if(l===t){let y=Lt(.13,.38,t.slip)+(t.brk>.6&&h>12&&t.thr<.1?.22:0)+(t.off&&!n.noDust?.5:0),_=y*30*r*i;for(let S=_+s();S>=1;S--)e.spawn(m+(s()-.5)*.3,v+.15,p+(s()-.5)*.3,d*.28+(s()-.5)*1.5,.5+s(),f*.28+(s()-.5)*1.5,.55,2.6,1.1+s()*.8,...t.off&&!n.noDust?[.4,.33,.22]:[.62,.61,.6],.26*y,0,-.25,1.4)}if(l===t){let y=t.off||n.wet?0:Lt(.12,.32,t.slip)*.75+(t.brk>.8&&h>10&&t.ax<-11?.3:0);e.skid(g,m,v,p,u[0],u[2],.13,y>.04?y:0)}}}}var qf=0,Da=0,yo=0,hh=[],Xf=0,X2=new Me;function Y2(){let i=le.cam,e=le.rcam,t=le.player,n=le.track.at(t.loc.s+8,0,{}),s=Un(-n.tx*n.ty,1,-n.tz*n.ty).normalize(),r=Un(n.x,n.y+.01,n.z),o=(f,g)=>{let m=s.dot(g?ut.copy(f).sub(r):f);return f.clone().addScaledVector(s,-2*m)},a=i.matrixWorld.elements,l=o(Un(a[12],a[13],a[14]),!0),c=o(Un(a[0],a[1],a[2])).negate(),h=o(Un(a[4],a[5],a[6])),u=o(Un(a[8],a[9],a[10]));e.matrixAutoUpdate=!1,e.matrixWorldAutoUpdate=!1,e.matrixWorld.makeBasis(c,h,u).setPosition(l),e.matrixWorldInverse.copy(e.matrixWorld).invert(),e.projectionMatrix.copy(i.projectionMatrix);let d=e.projectionMatrix.elements;d[8]=-d[8],e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}function K2(i,e){let t=i.mode.wet||e?1:0;Ge.uWet.value=i.mode.wet||(e?.92:0),t&&!i.rrt&&(i.rrt=new Zt(Math.max(16,Math.round(Ws.w*i.Q.refl)),Math.max(16,Math.round(Ws.h*i.Q.refl)),{type:Kt,samples:i.Q.lvl>2?4:0})),Ge.uRefl.value=t?i.rrt.texture:Ge.uNoise.value,Ge.uReflOn.value=t,i.wetOn=t}var jf=[[.312,1],[.155,-1],[.55,1],[.235,1]];function Z2(i){let e=le.track,[t,n]=jf[i%jf.length],s=t*e.L,r=e.W/6.6;le.riv.forEach((l,c)=>l.place((s-13-c*11+e.L)%e.L,(c%2?-2.4:2.4)*r));let o=le.player;o.place(s,0);let a=o.h;o.vx=Math.sin(a)*46,o.vz=Math.cos(a)*46,o.v=46,le.riv.forEach(l=>{l.v=44}),tt.sd=n,dh(.001)}function y0(i,e){let t=le,n=t.cars,s=t.player,r=t.mode,o=t.Q;yo++,n.player.begin(),n.player.push(t.pc),n.player.end(),n.near.begin(),n.far.begin(),n.near2?.begin(),n.far2?.begin(),n.cast.begin();let a=t.cam.position;t.rc.forEach(M=>{let P=M.mat.elements;(Math.hypot(P[12]-a.x,P[14]-a.z)<[24,36,75,75][o.lvl]?M.body&&n.near2||n.near:M.body&&n.far2||n.far).push(M),n.cast.push(M)});let l=n.cast.n;n.cast.end(),n.castP.begin(),n.castP.push(t.pc),n.castP.end(),n.near.end(),n.far.end(),n.near2?.end(),n.far2?.end();let c=[t.pc,...t.rc];c.forEach((M,P)=>n.blob.setMatrixAt(P,M.mat)),n.blob.instanceMatrix.needsUpdate=!0;let h=n.player.parts;for(let M of["driver","suit","visor","cage","black","glass","paint","carbon","paint2","mirror","tow","exh"])h[M]&&(h[M].visible=!e.inside&&!(e.hood&&M==="glass"));h.wiper&&(h.wiper.visible=!1),t.wip.step(i,Fe.state==="race"?r.rain:0,s.v),t.wip.m.matrix.copy(t.pc.mat),t.wip.m.matrixWorldNeedsUpdate=!0,(t.wip.cowl.visible=e.inside)&&(t.wip.cowl.matrix.copy(t.pc.mat),t.wip.cowl.matrixWorldNeedsUpdate=!0),e.inside&&r.rain&&t.wip.project(t.cam,t.pc.mat);for(let M of n.player.wh)M.visible=!e.inside;n.player.bm.opacity=Lt(9,30,s.v)*.86,n.near.bm.opacity=.86,n.near2&&(n.near2.bm.opacity=.86),n.player.bl.visible=!e.inside&&s.v>8,t.cock.root.visible=e.inside,n.uCock.value=e.inside?1:0;let u=Fe.state==="menu"&&!t.mode.wet;(t.menuWet||!1)!==u&&(t.menuWet=u,K2(t,u));for(let M of tn.due(Math.min(i,.04)))t.fx.pop(M.v,M.big);let d=t.fx.flames(c,c.map((M,P)=>P?!!t.riv[P-1].nOn:s.nOn||u&&tt.t%10>3&&tt.t%10<7),i);Ge.uGlow.value.set(Fe.neon?t.mode.night?.85:t.mode.wet?.7:u?1.05:.58:0,d);{let M=Math.sin(s.h),P=Math.cos(s.h),R=s.slo||0,B=t.pc.mat.elements;t.fx.neon.matrix.set(P,-M*R,M,B[12],0,1,R,s.y+.03,-M,-P*R,P,B[14],0,0,0,1)}if(t.fx.neon.matrixWorldNeedsUpdate=!0,t.fx.neon.visible=Ge.uGlow.value.x+d>.01,yo%8===1)for(let M of t.sc.cull)M.m.visible=(M.x-a.x)**2+(M.z-a.z)**2<M.r*M.r;let f=t.light,g=Un(Math.sin(s.h),0,Math.cos(s.h)),m=Un(s.x,s.y,s.z).addScaledVector(g,o.shR*(e.inside||e.hood?.75:.55)),p=r.light,v=o.shR*2/o.shadow;f.target.position.copy(m),f.position.copy(m).addScaledVector(p,230),f.updateMatrixWorld();{let M=new Ye().lookAt(f.position,f.target.position,Un(0,1,0)),P=M.clone().invert(),R=m.clone().applyMatrix4(P);R.x=Math.round(R.x/v)*v,R.y=Math.round(R.y/v)*v,R.applyMatrix4(M),f.position.add(R).sub(m),f.target.position.copy(R)}if(f.target.updateMatrixWorld(),t.sc.nature){let M=t.cam.matrixWorld.elements,P=t.track.locate(a.x,a.z,s.loc.i),R=-(M[8]*t.track.tx[P.i]+M[10]*t.track.tz[P.i])>0;mr.uSM.value=f.castShadow&&f.shadow.map?.depthTexture||null,mr.uSMon.value=mr.uSM.value?1:0,mr.uSMm.value=f.shadow.matrix,t.sc.nature(a,P.s,R)}if(t.spot){let M=t.pc.mat;t.spot.position.set(0,.75,2.1).applyMatrix4(M),t.spot.target.position.set(0,-.35,17).applyMatrix4(M),t.spot.target.updateMatrixWorld()}if(t.mask(!!e.inside),e.inside&&(t.cock.root.matrix.copy(t.pc.mat),t.cock.root.matrixWorldNeedsUpdate=!0,t.cock.cab.uDisp.value.copy(t.cock.dispPos).applyMatrix4(t.pc.mat),t.cock.wheel.rotation.z=-s.st*ct(.95,.42,Pe(s.v/60,0,1)),t.cock.draw(Q2(),performance.now())),Ge.uCloud.value.z+=i*r.wind[0],Ge.uCloud.value.w+=i*r.wind[1],Ge.uCov.value.x+=i*r.cl.wind[0],Ge.uCov.value.y+=i*r.cl.wind[1],i>0&&t.sky.cl.step(),t.fx.uV&&t.fx.uV.value.set(s.vx,0,s.vz),wt.info.reset(),e.inside&&yo%o.mir===0){for(let O of n.cast.grp.children)O.count!==void 0&&O.layers.enable(2);let M=[];for(let O in n.cast.parts)M.push(n.cast.parts[O]),n.cast.parts[O].count=l;for(let O of n.cast.wh)O.count=l*4;let P=t.mcam;if(ut.set(0,1.02,-1.3).applyMatrix4(t.pc.mat),P.position.copy(ut),ut.set(0,.75,-14).applyMatrix4(t.pc.mat),P.up.set(0,1,0),P.lookAt(ut),!P.view){let O=t.mrt;P.setViewOffset(O.width*2,O.height,O.width,0,O.width,O.height)}P.updateMatrixWorld();let R=wt.shadowMap.autoUpdate;wt.shadowMap.autoUpdate=!1;let B=Ge.uReflOn.value;Ge.uReflOn.value=0,wt.setRenderTarget(t.mrt),wt.render(t.scene,P),Ge.uReflOn.value=B,wt.shadowMap.autoUpdate=R;for(let O of M)O.count=l;for(let O of n.cast.wh)O.count=l*4;for(let O of n.cast.grp.children)O.layers.disable(2)}if(t.rrt&&t.wetOn){Y2();let M=wt.shadowMap.autoUpdate;wt.shadowMap.autoUpdate=!1,Ge.uReflOn.value=0,wt.setRenderTarget(t.rrt),wt.render(t.scene,t.rcam),wt.shadowMap.autoUpdate=M,Ge.uReflOn.value=1}if(t.probe){let M=ut.set(0,.75,.2).applyMatrix4(t.pc.mat).clone();$2(()=>t.probe.step(t.scene,M))}Gs.hq&&Gs.hq.jitter(t.cam),o.lvl===1&&t.wetOn?(wt.shadowMap.autoUpdate=!1,wt.shadowMap.needsUpdate=yo%2===0||e.cut):wt.shadowMap.autoUpdate=!0,wt.setRenderTarget(Gs.rt.main),wt.render(t.scene,t.cam);let y=null;ut.copy(Ge.uSunDir.value).multiplyScalar(1e3).add(a).project(t.cam);let _=g.set(0,0,-1).applyQuaternion(t.cam.quaternion).dot(Ge.uSunDir.value),S=0,w=0;if(_>.05){y=X2.set(ut.x*.5+.5,ut.y*.5+.5);let M=Math.max(Math.abs(ut.x),Math.abs(ut.y));S=r.flare*Lt(1.55,.8,M),w=r.rays*Lt(2.4,1,M);let P=.72+.28*Math.sin(Ge.uTime.value*.21);S*=P*j2(y),w*=P}let b=Pe(s.v/75,0,1.2),x=Pe(i*60,.4,2.5);Gs.render(t.cam,{hq:Gs.hq&&J2(e),shutter:.72/x*(Fe.state==="menu"?1.5:1),edge:(e.inside?.01:.018)*b*b+(s.nOn?.032:0),cy:.5,th:1.15,sun:y,flare:S*(e.inside?.45:1),rays:w*(e.inside?.35:1),exp0:r.exp,blS:r.bloom,sat:r.sat,con:r.con,vig:r.vig,lift:r.lift,gain:r.gainC,wip:t.wip,rm:r.rain>0&&(o.lvl>1||e.inside||e.hood||!t.warm),drp:e.inside&&r.rain?1+Pe(.45+r.rain*.55,0,1):e.hood?Pe(r.rain,0,1):Fe.state==="race"&&t.qi>1?Pe(r.rain,0,1)*.8:0,hit:Pe(s.shake*.7,0,.6),dcut:e.inside?(1-t.cam.near/2.15)/(1-t.cam.near/t.cam.far):0,fade:1,spd:b+(s.nOn?.8:0),cut:e.cut||t.cutN-- >0,shp:o.lvl<2?.17:.12}),t.warm=1}function $2(i){let e=le.cars,t=e.cast.n;for(let o of e.cast.grp.children)o.layers.enable(2);let n=[];for(let o in e.cast.parts)n.push(e.cast.parts[o]),e.cast.parts[o].count=t;for(let o of e.cast.wh)o.count=t*4;let s=wt.shadowMap.autoUpdate,r=Ge.uReflOn.value;wt.shadowMap.autoUpdate=!1,Ge.uReflOn.value=0,i(),Ge.uReflOn.value=r,wt.shadowMap.autoUpdate=s;for(let o of n)o.count=t;for(let o of e.cast.wh)o.count=t*4;for(let o of e.cast.grp.children)o.layers.disable(2)}var c0=Un(),h0=Un();function J2(i){let e=le,t=e.mode,n=t.vol,s=e.cam.position,r=null;if(e.sc.lampP&&n.lamp){let l=Un(0,0,-1).applyQuaternion(e.cam.quaternion);r=e.sc.lampP.map(c=>{let h=c[0]-s.x,u=c[2]-s.z;return[Math.hypot(h,u)+(h*l.x+u*l.z<-12?1e4:0),c]}).filter(c=>c[0]<170).sort((c,h)=>c[0]-h[0]).slice(0,6).map(c=>[...c[1],Lt(170,110,c[0])])}n.head&&(c0.set(0,.68,2.1).applyMatrix4(e.pc.mat),h0.set(0,-.03,1).transformDirection(e.pc.mat));let o=null,a=Fe.state==="menu";return a||Ie.done?o={f:Math.max(2,Math.hypot(s.x-e.player.x,s.z-e.player.z)-1.6),a:a?.03:.034,m:a?.008:.011,n:.35}:i.inside&&e.Q.lvl>2&&(o={f:9,a:.0013,m:.0022}),{sunDir:t.light,sunK:n.sun>0?1:0,vk:[n.d,n.h,n.max,n.sun],sm:e.light.castShadow?e.light.shadow.map?.depthTexture:null,smM:e.light.shadow.matrix,hp:c0,hd:h0,hc:n.head,lamps:r,lc:n.lamp,dof:o}}var u0=1,Jw=new da;function j2(i){return u0=_n(u0,i.x>-.1&&i.x<1.1&&i.y>-.1&&i.y<1.1?1:.6,6,.016)}function Q2(){let i=le.player,e=Ie,t=Math.abs(i.v);return{gear:i.gear===0?"W":String(i.gear),rpm:Pe(vo(t,Math.max(1,i.gear))+Math.random()*40,1500,8900),kmh:Math.round(t*3.6),last:ts(e.last),best:ts(e.best),lap:Math.min(e.lap,Ui)+"/"+Ui,pos:g0()+"/"+Vs,delta:e.gap!=null?"+"+Math.min(e.gap,99).toFixed(2)+" s":"prowadzisz",oil:112+Math.round(4*Math.sin(e.t*.05)),water:96+Math.round(3*Math.sin(e.t*.04+1)),fuel:(42.6-e.t*.045).toFixed(1),tf:Math.round((le.mode.wet?64:88)+i.slip*30+Math.min(e.t*.05,6)),tr:Math.round((le.mode.wet?66:91)+i.slip*40+Math.min(e.t*.05,6)),brk:i.brk,thr:i.thr,nitro:i.nitro,tc:i.slip>.12?"PRACUJE":"W\u0141.",map:{pts:le.minimap.pts,cx:le.minimap.cx,cz:le.minimap.cz,scale:210/le.minimap.sp*.62,cars:[...le.riv.filter((n,s)=>s%2===0).map(n=>[n.x,n.z,0]),[i.x,i.z,1]]}}}var an=Ke("map").getContext("2d"),eM=0,Yf=null,La=null,es={},vs=(i,e)=>{e=String(e),es[i]!==e&&(es[i]=e,Ke(i).textContent=e)},f0=(i,e)=>{e=e.toFixed(2),es[i]!==e&&(es[i]=e,Ke(i).style.transform=`scaleX(${e})`)},d0=(i,e)=>{es[i+"c"]!==e&&(es[i+"c"]=e,Ke(i).className=e)};function _0(){let i=le.player,e=Ie,t=Math.abs(i.v),n=e.done?e.pos:g0();vs("hPos",n),vs("hOf","/"+Vs),vs("hLap",Math.min(e.lap,Ui)+"/"+Ui),vs("hPts",e.pts),vs("hT",ts(e.lapT)),vs("hL",ts(e.last)),vs("hB",ts(e.best));let s=Fe.cam===2&&!e.done;if(es.ck!==s&&(es.ck=s,document.body.classList.toggle("kokpit",s)),!s){vs("hS",Math.round(t*3.6)),vs("hG",i.gear===0?"W":i.gear);let h=Pe((vo(t,Math.max(1,i.gear))-1400)/7300,0,1);f0("hR",h),d0("hR",h>.93?"r":""),f0("hN",i.nitro),d0("hN",i.nOn?"on":"")}let r=i.wrong>1;if(es.wr!==r&&(es.wr=r,Ke("wrong").hidden=!r),(eM^=1)&&Yf===le)return;let o=le.minimap,a=262/o.sp,l=h=>-(h-o.cx)*a+150,c=h=>-(h-o.cz)*a+150;if(Yf!==le){Yf=le,La=document.createElement("canvas"),La.width=La.height=300;let h=La.getContext("2d");h.lineJoin="round";for(let[u,d]of[[15,"rgba(8,9,11,.35)"],[12,"rgba(8,9,11,.8)"],[6,"#f1efe9"]])h.lineWidth=u,h.strokeStyle=d,h.beginPath(),o.pts.forEach((f,g)=>g?h.lineTo(l(f[0]),c(f[1])):h.moveTo(l(f[0]),c(f[1]))),h.closePath(),h.stroke();h.fillStyle="#c4261b",h.fillRect(l(le.track.x[0])-9,c(le.track.z[0])-2,18,4),le.rc.forEach(u=>u.css="#"+u.color.clone().lerp(new He(1,1,1),.18).getHexString())}an.setTransform(1,0,0,1,0,0),an.clearRect(0,0,300,300),an.drawImage(La,0,0),an.strokeStyle="#0b0c0e",an.lineWidth=2,le.riv.forEach((h,u)=>{an.fillStyle=le.rc[u].css,an.beginPath(),an.arc(l(h.x),c(h.z),8.5,0,7),an.fill(),an.stroke()}),an.translate(l(i.x),c(i.z)),an.rotate(-i.h),an.fillStyle="#ffb84a",an.lineWidth=2.5,an.beginPath(),an.moveTo(0,-16),an.lineTo(11,11),an.lineTo(0,6),an.lineTo(-11,11),an.closePath(),an.fill(),an.stroke()}var xr=[],Kf=0,uh=0,Zf=0;function tM(i){let e=wt.getContext();for(;xr.length&&e.clientWaitSync(xr[0],0,0)!==e.TIMEOUT_EXPIRED;)e.deleteSync(xr.shift());if(xr.length<3)return Kf=i,!1;if(i-Kf>600){for(;xr.length;)e.deleteSync(xr.shift());return Kf=i,!1}return!0}function nM(){let i=wt.getContext(),e=i.fenceSync(i.SYNC_GPU_COMMANDS_COMPLETE,0);e&&xr.push(e),i.flush()}function M0(i){if(requestAnimationFrame(M0),le&&Fe.state!=="load"&&!At.hold&&tM(i))return;if(!le||Fe.state==="load"){qf=i;return}let e=(i-qf)/1e3;if(qf=i,!(e>0)||At.hold)return;let t=e;e=Math.min(e,.1),Fe.state==="pause"&&(e=0);let n=1/120,s=At.on?At.speed:1;if(e>0){Da+=e*s;let u=0;for(;Da>=n&&u<At.max;)$f(n),Da-=n,u++;u>=At.max&&(Da=0),Ge.uTime.value+=e}dh(e);let r=v0(Math.max(e,1e-4));e>0&&(x0(e),le.fx.step(e,le.player.y)),le.fx.cars([le.pc,...le.rc],le.mode,le.cam.position,r.inside||r.hood),Fe.state!=="pause"||yo%10===0?(y0(Math.max(e,1/240),r),nM(),At.fr=(At.fr||0)+1,At.ft&&At.ft.push(performance.now())):yo++,Fa>0&&(Fa-=e,Fa<=0&&Ke("msg").classList.remove("s")),Xf+=t,Xf>.05&&Fe.state==="race"&&(Xf=0,_0());let o=le.player,a=Math.abs(o.v),l=Ie.go?o.thr:Zn.ArrowUp||Zn.KeyW||xs.G?.75:0,c=Math.max(1,o.gear);Ie.go?vr.free=1150:vr.free+=((l?6100+500*Math.sin(Ge.uTime.value*9):1150)-vr.free)*(1-Math.exp(-e/(l?.22:.38)));let h=le.cam.matrixWorldInverse;if(vr.riv.length=0,le.riv.forEach((u,d)=>{if(Math.hypot(u.x-o.x,u.z-o.z)>130)return;ut.set(u.x,(u.y||0)+.5,u.z).applyMatrix4(h);let f=1;for(;f<7&&u.v>lh[f]*.93;)f++;vr.riv.push({id:d,kind:d,x:ut.x,y:ut.y,z:ut.z,d:ut.length(),rpm:vo(u.v,f),thr:u.brk>.1?0:1,nit:u.nOn})}),tn.upd({active:Fe.state==="race",pause:Fe.state==="pause",grid:!Ie.go,menu:Fe.state==="menu",rpm:Ie.go?Math.max(a<4&&!o.thr?1150+a*90:vo(a,c),c===1?o.thr*4200:0):vr.free,gear:c,thr:l,brk:o.brk,inside:r.inside,slip:Pe((o.slip-.08)*3+(o.brk>.7&&o.v>15?.18:0),0,1),v:a,rain:le.mode.rain,wip:r.inside?le.wip.dx:0,nitro:o.nOn?1:0,rough:o.rough*.2,riv:vr.riv}),Fe.fps&&(uh+=t,Zf++,uh>=.5&&(Ke("fps").textContent=Math.round(Zf/uh)+" kl./s, "+Ws.w+" x "+Ws.h,uh=Zf=0)),hh.push(t),hh.length>=45){let u=[...hh].sort((d,f)=>d-f)[22];if(At.fps=1/u,hh.length=0,Fe.auto&&!At.fix&&Fe.state!=="pause"){let d=_i;At.pm&&u>At.pm*.96&&(At.no=(At.no||0)+1),At.pm=0,u>1/52?(At.no||0)<3&&(At.pm=u,_i=Math.max(.6,_i*(u>1/40?.86:.93))):u<1/58&&_i<1&&(At.up=(At.up||0)+1)>6&&(_i=Math.min(1,_i*1.05),At.up=0),d!==_i&&_o(!1)}}}At.max=60;function iM(){let i=Ke("modes");for(let e in Os){let t=document.createElement("button");t.setAttribute("role","radio"),t.dataset.k=e,t.style.backgroundImage=`url(assets/m_${e}.webp${U2})`,t.innerHTML=`<span>${Os[e].n}<small>${Os[e].o}</small></span>`,t.onclick=()=>{Fe.mode=e,Sn.set("mode",e),Na()},i.append(t)}Ia.forEach((e,t)=>{let n=document.createElement("button");n.setAttribute("role","radio"),n.setAttribute("aria-label",e.n),n.style.background="#"+new He(e.c).multiplyScalar(1.25).getHexString(),n.onclick=()=>{Fe.color=t,Sn.set("color",t),le&&le.pc.color.setHex(e.c),Na()},Ke("cols").append(n)}),Gc.forEach((e,t)=>{let n=document.createElement("button");n.setAttribute("role","radio"),n.textContent=e.n,n.onclick=()=>{Fe.q=t,_i=1,At.no=0,Sn.set("q",t),Na(),Mo(fh)},Ke("qual").append(n)}),xo.forEach((e,t)=>{let n=document.createElement("button");n.setAttribute("role","radio"),n.textContent=e.n,n.onclick=()=>{if(Fe.lv=t,Sn.set("lv",t),le&&Fe.state==="menu")for(let s of le.riv)s.level(t);Na()},Ke("lev").append(n)}),Ke("yr").textContent=new Date().getFullYear(),Ke("oAuto").checked=Fe.auto,Ke("oAuto").onchange=e=>{Fe.auto=e.target.checked,Sn.set("auto",Fe.auto),_i=1,_o(!1)},Ke("oSnd").checked=Fe.snd,tn.on=Fe.snd,Ke("oSnd").onchange=e=>{Fe.snd=e.target.checked,Sn.set("snd",Fe.snd),tn.on!==Fe.snd&&tn.toggle()},tn.maxRiv=Ua?2:4,tn.phone=Ua,tn.vE=Fe.vE/100,tn.vR=Fe.vR/100;for(let[e,t]of[["vE","E"],["vR","R"]]){let n=Ke(e);n.value=Fe[e],n.oninput=()=>{Fe[e]=+n.value,Sn.set(e,Fe[e]),tn.volume(Fe.vE/100,Fe.vR/100)},n.onchange=()=>{tn.start(),tn.test(t)}}for(let e of["pointerup","touchend","keydown"])addEventListener(e,()=>tn.start(),{passive:!0});setTimeout(()=>tn.fetch(),1500),Ke("oNeon").checked=Fe.neon,Ke("oNeon").onchange=e=>{Fe.neon=e.target.checked,Sn.set("neon",Fe.neon)},Ke("oFps").checked=Fe.fps,Ke("fps").hidden=!Fe.fps,Ke("oFps").onchange=e=>{Fe.fps=e.target.checked,Sn.set("fps",Fe.fps),Ke("fps").hidden=!Fe.fps},Ke("oTilt").onchange=e=>k2(e.target.checked),Ke("go").onclick=b0,Ke("pGo").onclick=()=>bo(!1),Ke("pRe").onclick=Ke("fRe").onclick=ed,Ke("pMe").onclick=Ke("fMe").onclick=S0,Ke("bCam").onclick=td,Ke("bPause").onclick=()=>bo(!0),Ua&&document.body.classList.add("touch"),Na()}function Na(){for(let i of Ke("modes").children)i.setAttribute("aria-checked",i.dataset.k===Fe.mode);[...Ke("cols").children].forEach((i,e)=>i.setAttribute("aria-checked",e===Fe.color)),[...Ke("qual").children].forEach((i,e)=>i.setAttribute("aria-checked",e===Fe.q)),Ke("colN").textContent=Ia[Fe.color].n,[...Ke("lev").children].forEach((i,e)=>i.setAttribute("aria-checked",e===Fe.lv)),Ke("levN").textContent=xo[Fe.lv].o}var fh="zloto",p0=null;function Mo(i=Fe.mode){return p0=O2(i,e=>{Ke("loadB").style.transform=`scaleX(${e})`}).catch(e=>(e.abort||sM(e),null)),p0}function sM(i){console.error(i),Ke("err").hidden=!1,Ke("errT").textContent="Szczeg\xF3\u0142y: "+(i.message||i)+". Od\u015Bwie\u017C stron\u0119; je\u015Bli to nie pomo\u017Ce, wybierz ni\u017Csz\u0105 jako\u015B\u0107 grafiki."}async function b0(){if(tn.start(),Ua&&!At.on)try{await document.documentElement.requestFullscreen?.({navigationUI:"hide"}),await screen.orientation?.lock?.("landscape")}catch{}if(Ke("menu").hidden=!0,!le||le.modeKey!==Fe.mode||le.qi!==Fe.q){Ke("load").hidden=!1,Ke("loadT").textContent="Wczytywanie: "+Os[Fe.mode].n,Fe.state="load";let i=await Mo();if(i||(i=await Mo()),Ke("load").hidden=!0,!i){Fe.state="menu";return}}ed()}function ed(){Ke("fin").hidden=Ke("pause").hidden=!0,Qf(),tt.init=!1,Ie.cd=4.2,Fe.state="race",le.cutN=4;for(let i in le.fx.sk.last)le.fx.sk.last[i]=null;le.fx.sk.a.fill(0),le.fx.sk.g.attributes.aA.needsUpdate=!0,Ke("hud").hidden=!1,Ke("touch").hidden=!document.body.classList.contains("touch"),Ke("msg").classList.remove("s"),document.activeElement?.blur?.(),Da=0}function bo(i){if(!(i&&Fe.state!=="race"||i&&Ie.done||!i&&Fe.state!=="pause"))if(Fe.state=i?"pause":"race",Ke("pause").hidden=!i,i){for(let e in xs)xs[e]=0;Ke("pGo").focus()}else document.activeElement?.blur?.()}function S0(){Ke("fin").hidden=Ke("pause").hidden=!0,Ke("hud").hidden=Ke("touch").hidden=!0,Ke("menu").hidden=!1,Fe.state="menu",Qf(),Ie.go=!0,tt.t=0,le.cutN=4,le.modeKey!==fh&&Mo(fh)}function td(){Fe.cam=[3,2,0,1][Fe.cam],yr(["Kamera za autem","Kamera na masce","Kokpit","Kamera z dala"][Fe.cam]),le.cutN=2}new URLSearchParams(location.search).has("test")&&(At.on=!0,window.__gra={audio:tn,get SHOTS(){return jf},T:At,S:Fe,race:Ie,G:Ge,get W(){return le},get size(){return Ws},get dyn(){return _i},set dyn(i){_i=i,_o(!1)},bg:Mo,startRace:b0,restart:ed,toMenu:S0,nextCam:td,resize:_o,tiltSteer:m0,renderer:wt,post:Gs,gpu:Hs,inp:Qi,cs:tt,stepOnce(i){$f(i)},frame(i=1/60){Ge.uTime.value+=i;let e=Math.round(i*120);for(let n=0;n<e;n++)$f(1/120);dh(i);let t=v0(i);x0(i),le.fx.step(i,le.player.y),le.fx.cars([le.pc,...le.rc],le.mode,le.cam.position,t.inside||t.hood),y0(i,t),_0()}});iM();Mo(At.on?Fe.mode:fh);requestAnimationFrame(M0);export{m0 as tiltSteer};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
