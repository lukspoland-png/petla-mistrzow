var Zd=0,iu=1,$d=2;var su=0,Ls=1,Jd=2,eo=3,Xi=0,Ln=1,vi=2,cr=0,to=1,ru=2,ou=3,au=4,pa=5;var hr=100,jd=101,Qd=102,ep=103,tp=104,ma=200,no=201,np=202,ip=203,io=204,so=205,sp=206,rp=207,op=208,ap=209,lp=210,cp=211,hp=212,up=213,fp=214,yl=0,_l=1,Ml=2,ws=3,bl=4,Sl=5,wl=6,El=7,lu=0,dp=1,pp=2,xi=0,cu=1,hu=2,uu=3,fu=4,du=5,pu=6,mu=7,Hh="attached",mp="detached",gu=300,ps=301,Ns=302,ga=303,va=304,wn=1e3,fi=1001,Ur=1002,Gt=1003,ro=1004;var xa=1005;var bt=1006,Yl=1007;var ni=1008;var ii=1009,vu=1010,xu=1011,oo=1012,Kl=1013,hi=1014,En=1015,Kt=1016,Zl=1017,$l=1018,ur=1020,yu=35902,_u=35899,Mu=1021,bu=1022,si=1023,mi=1026,Yi=1027,Jl=1028,jl=1029,Ds=1030,Ql=1031;var ec=1033,ya=33776,_a=33777,Ma=33778,ba=33779,tc=35840,nc=35841,ic=35842,sc=35843,rc=36196,oc=37492,ac=37496,lc=37488,cc=37489,Sa=37490,hc=37491,uc=37808,fc=37809,dc=37810,pc=37811,mc=37812,gc=37813,vc=37814,xc=37815,yc=37816,_c=37817,Mc=37818,bc=37819,Sc=37820,wc=37821,Ec=36492,Tc=36494,Ac=36495,Rc=36283,Cc=36284,wa=36285,Pc=36286;var Js=2300,js=2301,vl=2302,Gh=2303,Vh=2400,Wh=2401,qh=2402,gp=2500;var Su=0,Ea=1,ao=2,vp=3200;var Ic=0,xp=1,Li="",sn="srgb",Wn="srgb-linear",Bo="linear",zt="srgb";var xl=7680;var yp=519,_p=512,Mp=513,bp=514,wu=515,Sp=516,wp=517,Eu=518,Tu=519,Au=35044,hn=35048;var Ru="300 es",di=2e3,Fr=2001;function b0(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var S0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(S0.Float16Array=Float16Array);function w0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Or(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ep(){let i=Or("canvas");return i.style.display="block",i}var jf={},zr=null;function ko(...i){let e="THREE."+i.shift();zr?zr("log",e,...i):console.log(e,...i)}function Tp(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ot(...i){i=Tp(i);let e="THREE."+i.shift();if(zr)zr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function lt(...i){i=Tp(i);let e="THREE."+i.shift();if(zr)zr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function pi(...i){let e=i.join(" ");e in jf||(jf[e]=!0,ot(...i))}function Ap(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Rp={[yl]:yl,[Ml]:wl,[bl]:bl,[ws]:Sl,[_l]:_l,[wl]:Ml,[El]:El,[Sl]:ws},Hi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},On=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Qf=1234567,Uo=Math.PI/180,Qs=180/Math.PI;function Ni(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(On[i&255]+On[i>>8&255]+On[i>>16&255]+On[i>>24&255]+"-"+On[e&255]+On[e>>8&255]+"-"+On[e>>16&15|64]+On[e>>24&255]+"-"+On[t&63|128]+On[t>>8&255]+"-"+On[t>>16&255]+On[t>>24&255]+On[n&255]+On[n>>8&255]+On[n>>16&255]+On[n>>24&255]).toLowerCase()}function St(i,e,t){return Math.max(e,Math.min(t,i))}function Cu(i,e){return(i%e+e)%e}function E0(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function T0(i,e,t){return i!==e?(t-i)/(e-i):0}function Fo(i,e,t){return(1-t)*i+t*e}function A0(i,e,t,n){return Fo(i,e,1-Math.exp(-t*n))}function R0(i,e=1){return e-Math.abs(Cu(i,e*2)-e)}function C0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function P0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function I0(i,e){return i+Math.floor(Math.random()*(e-i+1))}function L0(i,e){return i+Math.random()*(e-i)}function N0(i){return i*(.5-Math.random())}function D0(i){i!==void 0&&(Qf=i);let e=Qf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function U0(i){return i*Uo}function F0(i){return i*Qs}function O0(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function z0(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Ta(i){return Math.pow(2,Math.floor(Math.log2(i)))}function B0(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),m=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*u,l*f,a*c);break;case"YZY":i.set(l*f,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*f,a*h,a*c);break;case"XZX":i.set(a*h,l*m,l*d,a*c);break;case"YXY":i.set(l*d,a*h,l*m,a*c);break;case"ZYZ":i.set(l*m,l*d,a*h,a*c);break;default:ot("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Lc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Pu(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Lc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Iu(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Lc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Nc={DEG2RAD:Uo,RAD2DEG:Qs,generateUUID:Ni,clamp:St,euclideanModulo:Cu,mapLinear:E0,inverseLerp:T0,lerp:Fo,damp:A0,pingpong:R0,smoothstep:C0,smootherstep:P0,randInt:I0,randFloat:L0,randFloatSpread:N0,seededRandom:D0,degToRad:U0,radToDeg:F0,isPowerOfTwo:O0,ceilPowerOfTwo:z0,floorPowerOfTwo:Ta,setQuaternionFromProperEuler:B0,normalize:Iu,denormalize:Pu},we=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=St(this.x,e.x,t.x),this.y=St(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=St(this.x,e,t),this.y=St(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(St(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(St(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},cn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],m=r[o+2],v=r[o+3];if(u!==v||l!==f||c!==d||h!==m){let p=l*f+c*d+h*m+u*v;p<0&&(f=-f,d=-d,m=-m,v=-v,p=-p);let g=1-a;if(p<.9995){let y=Math.acos(p),_=Math.sin(y);g=Math.sin(g*y)/_,a=Math.sin(a*y)/_,l=l*g+f*a,c=c*g+d*a,h=h*g+m*a,u=u*g+v*a}else{l=l*g+f*a,c=c*g+d*a,h=h*g+m*a,u=u*g+v*a;let y=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=y,c*=y,h*=y,u*=y}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],m=r[o+3];return e[t]=a*m+h*u+l*d-c*f,e[t+1]=l*m+h*f+c*u-a*d,e[t+2]=c*m+h*d+a*f-l*u,e[t+3]=h*m-a*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),f=l(n/2),d=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"YZX":this._x=f*h*u+c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u-f*d*m;break;case"XZY":this._x=f*h*u-c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u+f*d*m;break;default:ot("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(St(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ed.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ed.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=St(this.x,e.x,t.x),this.y=St(this.y,e.y,t.y),this.z=St(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=St(this.x,e,t),this.y=St(this.y,e,t),this.z=St(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(St(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return fh.copy(this).projectOnVector(e),this.sub(fh)}reflect(e){return this.sub(fh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(St(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},fh=new G,ed=new cn,ct=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],m=n[8],v=s[0],p=s[3],g=s[6],y=s[1],_=s[4],b=s[7],w=s[2],S=s[5],x=s[8];return r[0]=o*v+a*y+l*w,r[3]=o*p+a*_+l*S,r[6]=o*g+a*b+l*x,r[1]=c*v+h*y+u*w,r[4]=c*p+h*_+u*S,r[7]=c*g+h*b+u*x,r[2]=f*v+d*y+m*w,r[5]=f*p+d*_+m*S,r[8]=f*g+d*b+m*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,m=t*u+n*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return e[0]=u*v,e[1]=(s*c-h*n)*v,e[2]=(a*n-s*o)*v,e[3]=f*v,e[4]=(h*t-s*l)*v,e[5]=(s*r-a*t)*v,e[6]=d*v,e[7]=(n*l-c*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return pi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(dh.makeScale(e,t)),this}rotate(e){return pi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(dh.makeRotation(-e)),this}translate(e,t){return pi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(dh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},dh=new ct,td=new ct().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),nd=new ct().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function k0(){let i={enabled:!0,workingColorSpace:Wn,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===zt&&(s.r=as(s.r),s.g=as(s.g),s.b=as(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===zt&&(s.r=Dr(s.r),s.g=Dr(s.g),s.b=Dr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Li?Bo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Wn]:{primaries:e,whitePoint:n,transfer:Bo,toXYZ:td,fromXYZ:nd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:sn},outputColorSpaceConfig:{drawingBufferColorSpace:sn}},[sn]:{primaries:e,whitePoint:n,transfer:zt,toXYZ:td,fromXYZ:nd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:sn}}}),i}var Et=k0();function as(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Dr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var _r,Tl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{_r===void 0&&(_r=Or("canvas")),_r.width=e.width,_r.height=e.height;let s=_r.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=_r}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Or("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=as(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(as(t[n]/255)*255):t[n]=as(t[n]);return{data:t,width:e.width,height:e.height}}else return ot("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},H0=0,Br=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:H0++}),this.uuid=Ni(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ph(s[o].image)):r.push(ph(s[o]))}else r=ph(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function ph(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Tl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ot("Texture: Unable to serialize Texture."),{})}var G0=0,mh=new G,gn=class i extends Hi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=fi,s=fi,r=bt,o=ni,a=si,l=ii,c=i.DEFAULT_ANISOTROPY,h=Li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:G0++}),this.uuid=Ni(),this.name="",this.source=new Br(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new we(0,0),this.repeat=new we(1,1),this.center=new we(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ct,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(mh).x}get height(){return this.source.getSize(mh).y}get depth(){return this.source.getSize(mh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ot(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ot(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==gu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case wn:e.x=e.x-Math.floor(e.x);break;case fi:e.x=e.x<0?0:1;break;case Ur:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case wn:e.y=e.y-Math.floor(e.y);break;case fi:e.y=e.y<0?0:1;break;case Ur:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};gn.DEFAULT_IMAGE=null;gn.DEFAULT_MAPPING=gu;gn.DEFAULT_ANISOTROPY=1;var gt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=St(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],m=l[9],v=l[2],p=l[6],g=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(m+p)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,b=(d+1)/2,w=(g+1)/2,S=(h+f)/4,x=(u+v)/4,M=(m+p)/4;return _>b&&_>w?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=S/n,r=x/n):b>w?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=S/s,r=M/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=x/r,s=M/r),this.set(n,s,r,t),this}let y=Math.sqrt((p-m)*(p-m)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(p-m)/y,this.y=(u-v)/y,this.z=(f-h)/y,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=St(this.x,e.x,t.x),this.y=St(this.y,e.y,t.y),this.z=St(this.z,e.z,t.z),this.w=St(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=St(this.x,e,t),this.y=St(this.y,e,t),this.z=St(this.z,e,t),this.w=St(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(St(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Al=class extends Hi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new gt(0,0,e,t),this.scissorTest=!1,this.viewport=new gt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new gn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:bt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Br(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zt=class extends Al{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ho=class extends gn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Gt,this.minFilter=Gt,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var er=class extends gn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Gt,this.minFilter=Gt,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Go=class extends Zt{constructor(e=1,t=1,n=1,s={}){super(e,t,s),this.isWebGL3DRenderTarget=!0,this.depth=n,this.texture=new er(null,e,t,n),this._setTextureOptions(s),this.texture.isRenderTargetTexture=!0}},Ze=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,l,c,h,u,f,d,m,v,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,u,f,d,m,v,p)}set(e,t,n,s,r,o,a,l,c,h,u,f,d,m,v,p){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=f,g[3]=d,g[7]=m,g[11]=v,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Mr.setFromMatrixColumn(e,0).length(),r=1/Mr.setFromMatrixColumn(e,1).length(),o=1/Mr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,m=a*h,v=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+m*c,t[5]=f-v*c,t[9]=-a*l,t[2]=v-f*c,t[6]=m+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,m=c*h,v=c*u;t[0]=f+v*a,t[4]=m*a-d,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-m,t[6]=v+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,m=c*h,v=c*u;t[0]=f-v*a,t[4]=-o*u,t[8]=m+d*a,t[1]=d+m*a,t[5]=o*h,t[9]=v-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,d=o*u,m=a*h,v=a*u;t[0]=l*h,t[4]=m*c-d,t[8]=f*c+v,t[1]=l*u,t[5]=v*c+f,t[9]=d*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,m=a*l,v=a*c;t[0]=l*h,t[4]=v-f*u,t[8]=m*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*u+m,t[10]=f-v*u}else if(e.order==="XZY"){let f=o*l,d=o*c,m=a*l,v=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+v,t[5]=o*h,t[9]=d*u-m,t[2]=m*u-d,t[6]=a*h,t[10]=v*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(V0,e,W0)}lookAt(e,t,n){let s=this.elements;return oi.subVectors(e,t),oi.lengthSq()===0&&(oi.z=1),oi.normalize(),ys.crossVectors(n,oi),ys.lengthSq()===0&&(Math.abs(n.z)===1?oi.x+=1e-4:oi.z+=1e-4,oi.normalize(),ys.crossVectors(n,oi)),ys.normalize(),Ba.crossVectors(oi,ys),s[0]=ys.x,s[4]=Ba.x,s[8]=oi.x,s[1]=ys.y,s[5]=Ba.y,s[9]=oi.y,s[2]=ys.z,s[6]=Ba.z,s[10]=oi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],m=n[2],v=n[6],p=n[10],g=n[14],y=n[3],_=n[7],b=n[11],w=n[15],S=s[0],x=s[4],M=s[8],I=s[12],A=s[1],z=s[5],U=s[9],B=s[13],Z=s[2],se=s[6],te=s[10],j=s[14],ae=s[3],re=s[7],de=s[11],Ie=s[15];return r[0]=o*S+a*A+l*Z+c*ae,r[4]=o*x+a*z+l*se+c*re,r[8]=o*M+a*U+l*te+c*de,r[12]=o*I+a*B+l*j+c*Ie,r[1]=h*S+u*A+f*Z+d*ae,r[5]=h*x+u*z+f*se+d*re,r[9]=h*M+u*U+f*te+d*de,r[13]=h*I+u*B+f*j+d*Ie,r[2]=m*S+v*A+p*Z+g*ae,r[6]=m*x+v*z+p*se+g*re,r[10]=m*M+v*U+p*te+g*de,r[14]=m*I+v*B+p*j+g*Ie,r[3]=y*S+_*A+b*Z+w*ae,r[7]=y*x+_*z+b*se+w*re,r[11]=y*M+_*U+b*te+w*de,r[15]=y*I+_*B+b*j+w*Ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],m=e[3],v=e[7],p=e[11],g=e[15],y=l*d-c*f,_=a*d-c*u,b=a*f-l*u,w=o*d-c*h,S=o*f-l*h,x=o*u-a*h;return t*(v*y-p*_+g*b)-n*(m*y-p*w+g*S)+s*(m*_-v*w+g*x)-r*(m*b-v*S+p*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],m=e[12],v=e[13],p=e[14],g=e[15],y=t*a-n*o,_=t*l-s*o,b=t*c-r*o,w=n*l-s*a,S=n*c-r*a,x=s*c-r*l,M=h*v-u*m,I=h*p-f*m,A=h*g-d*m,z=u*p-f*v,U=u*g-d*v,B=f*g-d*p,Z=y*B-_*U+b*z+w*A-S*I+x*M;if(Z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let se=1/Z;return e[0]=(a*B-l*U+c*z)*se,e[1]=(s*U-n*B-r*z)*se,e[2]=(v*x-p*S+g*w)*se,e[3]=(f*S-u*x-d*w)*se,e[4]=(l*A-o*B-c*I)*se,e[5]=(t*B-s*A+r*I)*se,e[6]=(p*b-m*x-g*_)*se,e[7]=(h*x-f*b+d*_)*se,e[8]=(o*U-a*A+c*M)*se,e[9]=(n*A-t*U-r*M)*se,e[10]=(m*S-v*b+g*y)*se,e[11]=(u*b-h*S-d*y)*se,e[12]=(a*I-o*z-l*M)*se,e[13]=(t*z-n*I+s*M)*se,e[14]=(v*_-m*w-p*y)*se,e[15]=(h*w-u*_+f*y)*se,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,m=r*u,v=o*h,p=o*u,g=a*u,y=l*c,_=l*h,b=l*u,w=n.x,S=n.y,x=n.z;return s[0]=(1-(v+g))*w,s[1]=(d+b)*w,s[2]=(m-_)*w,s[3]=0,s[4]=(d-b)*S,s[5]=(1-(f+g))*S,s[6]=(p+y)*S,s[7]=0,s[8]=(m+_)*x,s[9]=(p-y)*x,s[10]=(1-(f+v))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Mr.set(s[0],s[1],s[2]).length(),a=Mr.set(s[4],s[5],s[6]).length(),l=Mr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Si.copy(this);let c=1/o,h=1/a,u=1/l;return Si.elements[0]*=c,Si.elements[1]*=c,Si.elements[2]*=c,Si.elements[4]*=h,Si.elements[5]*=h,Si.elements[6]*=h,Si.elements[8]*=u,Si.elements[9]*=u,Si.elements[10]*=u,t.setFromRotationMatrix(Si),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=di,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),m,v;if(l)m=r/(o-r),v=o*r/(o-r);else if(a===di)m=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===Fr)m=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=di,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),m,v;if(l)m=1/(o-r),v=o/(o-r);else if(a===di)m=-2/(o-r),v=-(o+r)/(o-r);else if(a===Fr)m=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Mr=new G,Si=new Ze,V0=new G(0,0,0),W0=new G(1,1,1),ys=new G,Ba=new G,oi=new G,id=new Ze,sd=new cn,Cn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(St(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-St(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(St(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-St(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(St(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-St(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:ot("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return id.makeRotationFromQuaternion(e),this.setFromRotationMatrix(id,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return sd.setFromEuler(this),this.setFromQuaternion(sd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Cn.DEFAULT_ORDER="XYZ";var kr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},q0=0,rd=new G,br=new cn,ts=new Ze,ka=new G,wo=new G,X0=new G,Y0=new cn,od=new G(1,0,0),ad=new G(0,1,0),ld=new G(0,0,1),cd={type:"added"},K0={type:"removed"},Sr={type:"childadded",child:null},gh={type:"childremoved",child:null},vh=!0,xh=!0,Qt=class i extends Hi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:q0++}),this.uuid=Ni(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new G,t=new Cn,n=new cn,s=new G(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ze},normalMatrix:{value:new ct}}),this.matrix=new Ze,this.matrixWorld=new Ze,this.matrixAutoUpdate=vh,this.matrixWorldAutoUpdate=xh,this.matrixWorldNeedsUpdate=!1,this.layers=new kr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return br.setFromAxisAngle(e,t),this.quaternion.multiply(br),this}rotateOnWorldAxis(e,t){return br.setFromAxisAngle(e,t),this.quaternion.premultiply(br),this}rotateX(e){return this.rotateOnAxis(od,e)}rotateY(e){return this.rotateOnAxis(ad,e)}rotateZ(e){return this.rotateOnAxis(ld,e)}translateOnAxis(e,t){return rd.copy(e).applyQuaternion(this.quaternion),this.position.add(rd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(od,e)}translateY(e){return this.translateOnAxis(ad,e)}translateZ(e){return this.translateOnAxis(ld,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ts.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ka.copy(e):ka.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),wo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ts.lookAt(wo,ka,this.up):ts.lookAt(ka,wo,this.up),this.quaternion.setFromRotationMatrix(ts),s&&(ts.extractRotation(s.matrixWorld),br.setFromRotationMatrix(ts),this.quaternion.premultiply(br.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(lt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(cd),Sr.child=e,this.dispatchEvent(Sr),Sr.child=null):lt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(K0),gh.child=e,this.dispatchEvent(gh),gh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ts.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ts.multiply(e.parent.matrixWorld)),e.applyMatrix4(ts),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(cd),Sr.child=e,this.dispatchEvent(Sr),Sr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wo,e,X0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wo,Y0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return pi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),vh}static set DEFAULT_MATRIX_AUTO_UPDATE(e){pi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),vh=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return pi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),xh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){pi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),xh=e}};Qt.DEFAULT_UP=new G(0,1,0);var Ot=class extends Qt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Z0={type:"move"},Hr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ot,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ot,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ot,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let v of e.hand.values()){let p=t.getJointPose(v,n),g=this._getHandJoint(c,v);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Z0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ot;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Cp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},wi={h:0,s:0,l:0},Xs={h:0,s:0,l:0};function yh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ve=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=sn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Et.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Et.workingColorSpace){return this.r=e,this.g=t,this.b=n,Et.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Et.workingColorSpace){if(e=Cu(e,1),t=St(t,0,1),n=St(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=yh(o,r,e+1/3),this.g=yh(o,r,e),this.b=yh(o,r,e-1/3)}return Et.colorSpaceToWorking(this,s),this}setStyle(e,t=sn){function n(r){r!==void 0&&parseFloat(r)<1&&ot("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ot("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);ot("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=sn){let n=Cp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ot("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=as(e.r),this.g=as(e.g),this.b=as(e.b),this}copyLinearToSRGB(e){return this.r=Dr(e.r),this.g=Dr(e.g),this.b=Dr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=sn){return Et.workingToColorSpace(zn.copy(this),e),Math.round(St(zn.r*255,0,255))*65536+Math.round(St(zn.g*255,0,255))*256+Math.round(St(zn.b*255,0,255))}getHexString(e=sn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Et.workingColorSpace){Et.workingToColorSpace(zn.copy(this),t);let n=zn.r,s=zn.g,r=zn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Et.workingColorSpace){return Et.workingToColorSpace(zn.copy(this),t),e.r=zn.r,e.g=zn.g,e.b=zn.b,e}getStyle(e=sn){Et.workingToColorSpace(zn.copy(this),e);let t=zn.r,n=zn.g,s=zn.b;return e!==sn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(wi),this.setHSL(wi.h+e,wi.s+t,wi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(wi),e.getHSL(Xs),wi.s===0&&(wi.h=Xs.h),Xs.s===0&&(Xs.h=wi.h);let n=Fo(wi.h,Xs.h,t),s=Fo(wi.s,Xs.s,t),r=Fo(wi.l,Xs.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},zn=new Ve;Ve.NAMES=Cp;var Ri=class extends Qt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Cn,this.environmentIntensity=1,this.environmentRotation=new Cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ei=new G,ns=new G,_h=new G,is=new G,wr=new G,Er=new G,hd=new G,Mh=new G,bh=new G,Sh=new G,wh=new gt,Eh=new gt,Th=new gt,Vo=class i{constructor(e=new G,t=new G,n=new G){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Ei.subVectors(e,t),s.cross(Ei);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Ei.subVectors(s,t),ns.subVectors(n,t),_h.subVectors(e,t);let o=Ei.dot(Ei),a=Ei.dot(ns),l=Ei.dot(_h),c=ns.dot(ns),h=ns.dot(_h),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,m=(o*h-a*l)*f;return r.set(1-d-m,m,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,is)===null?!1:is.x>=0&&is.y>=0&&is.x+is.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,is)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,is.x),l.addScaledVector(o,is.y),l.addScaledVector(a,is.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return wh.setScalar(0),Eh.setScalar(0),Th.setScalar(0),wh.fromBufferAttribute(e,t),Eh.fromBufferAttribute(e,n),Th.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(wh,r.x),o.addScaledVector(Eh,r.y),o.addScaledVector(Th,r.z),o}static isFrontFacing(e,t,n,s){return Ei.subVectors(n,t),ns.subVectors(e,t),Ei.cross(ns).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ei.subVectors(this.c,this.b),ns.subVectors(this.a,this.b),Ei.cross(ns).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;wr.subVectors(s,n),Er.subVectors(r,n),Mh.subVectors(e,n);let l=wr.dot(Mh),c=Er.dot(Mh);if(l<=0&&c<=0)return t.copy(n);bh.subVectors(e,s);let h=wr.dot(bh),u=Er.dot(bh);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(n).addScaledVector(wr,o);Sh.subVectors(e,r);let d=wr.dot(Sh),m=Er.dot(Sh);if(m>=0&&d<=m)return t.copy(r);let v=d*c-l*m;if(v<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(n).addScaledVector(Er,a);let p=h*m-d*u;if(p<=0&&u-h>=0&&d-m>=0)return hd.subVectors(r,s),a=(u-h)/(u-h+(d-m)),t.copy(s).addScaledVector(hd,a);let g=1/(p+v+f);return o=v*g,a=f*g,t.copy(n).addScaledVector(wr,o).addScaledVector(Er,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},li=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ti.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ti.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ti.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ti):Ti.fromBufferAttribute(r,o),Ti.applyMatrix4(e.matrixWorld),this.expandByPoint(Ti);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ha.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ha.copy(n.boundingBox)),Ha.applyMatrix4(e.matrixWorld),this.union(Ha)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Ti),Ti.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Eo),Ga.subVectors(this.max,Eo),Tr.subVectors(e.a,Eo),Ar.subVectors(e.b,Eo),Rr.subVectors(e.c,Eo),!Ah($0,Tr,Ar,Rr,Ga)))return!1;_s.subVectors(Ar,Tr),Ms.subVectors(Rr,Ar),Ys.subVectors(Tr,Rr);let t=[0,-_s.z,_s.y,0,-Ms.z,Ms.y,0,-Ys.z,Ys.y,_s.z,0,-_s.x,Ms.z,0,-Ms.x,Ys.z,0,-Ys.x,-_s.y,_s.x,0,-Ms.y,Ms.x,0,-Ys.y,Ys.x,0];return Ah(t,Tr,Ar,Rr,Ga)?(Va.crossVectors(_s,Ms),t=[Va.x,Va.y,Va.z],Ah(t,Tr,Ar,Rr,Ga)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ti).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ti).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ss[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ss[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ss[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ss[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ss[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ss[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ss[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ss[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ss),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ss=[new G,new G,new G,new G,new G,new G,new G,new G],Ti=new G,Ha=new li,Tr=new G,Ar=new G,Rr=new G,_s=new G,Ms=new G,Ys=new G,Eo=new G,Ga=new G,Va=new G,Ks=new G,$0=[1,0,0,0,1,0,0,0,1];function Ah(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ks.fromArray(i,r);let a=s.x*Math.abs(Ks.x)+s.y*Math.abs(Ks.y)+s.z*Math.abs(Ks.z),l=e.dot(Ks),c=t.dot(Ks),h=n.dot(Ks);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var dn=new G,Wa=new we,J0=0,ht=class extends Hi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:J0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Au,this.updateRanges=[],this.gpuType=En,this.version=0,this._normalizationScale=e!==void 0?Lc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Wa.fromBufferAttribute(this,t),Wa.applyMatrix3(e),this.setXY(t,Wa.x,Wa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.applyMatrix3(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.applyMatrix4(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.applyNormalMatrix(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.transformDirection(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Pu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Iu(e,this.array)}};var tr=class extends ht{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var nr=class extends ht{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Mt=class extends ht{constructor(e,t,n){super(new Float32Array(e),t,n)}},j0=new li,To=new G,Rh=new G,Jn=class{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):j0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;To.subVectors(e,this.center);let t=To.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(To,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Rh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(To.copy(e.center).add(Rh)),this.expandByPoint(To.copy(e.center).sub(Rh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Q0=0,ui=new Ze,Ch=new Qt,Cr=new G,ai=new li,Ao=new li,Oi=new G,qa=new G,Xa=new G,_t=class i extends Hi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Q0++}),this.uuid=Ni(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(b0(e)?nr:tr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ct().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ui.makeRotationFromQuaternion(e),this.applyMatrix4(ui),this}rotateX(e){return ui.makeRotationX(e),this.applyMatrix4(ui),this}rotateY(e){return ui.makeRotationY(e),this.applyMatrix4(ui),this}rotateZ(e){return ui.makeRotationZ(e),this.applyMatrix4(ui),this}translate(e,t,n){return ui.makeTranslation(e,t,n),this.applyMatrix4(ui),this}scale(e,t,n){return ui.makeScale(e,t,n),this.applyMatrix4(ui),this}lookAt(e){return Ch.lookAt(e),Ch.updateMatrix(),this.applyMatrix4(Ch.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Cr).negate(),this.translate(Cr.x,Cr.y,Cr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Mt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&ot("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new li);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){lt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];ai.setFromBufferAttribute(r),this.morphTargetsRelative?(qa.addVectors(this.boundingBox.min,ai.min),Xa.addVectors(this.boundingBox.max,ai.max),this.boundingBox.expandByPoint(qa),this.boundingBox.expandByPoint(Xa)):(this.boundingBox.expandByPoint(ai.min),this.boundingBox.expandByPoint(ai.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&lt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Jn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){lt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(e){let n=this.boundingSphere.center;if(ai.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Ao.setFromBufferAttribute(a),this.morphTargetsRelative?(qa.addVectors(ai.min,Ao.min),Xa.addVectors(ai.max,Ao.max),ai.expandByPoint(qa),ai.expandByPoint(Xa)):(ai.expandByPoint(Ao.min),ai.expandByPoint(Ao.max))}ai.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Oi.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Oi));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Oi.fromBufferAttribute(a,c),l&&(Cr.fromBufferAttribute(e,c),Oi.add(Cr)),s=Math.max(s,n.distanceToSquared(Oi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&lt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){lt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new ht(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)a[I]=new G,l[I]=new G;let h=new G,u=new G,f=new G,d=new we,m=new we,v=new we,p=new G,g=new G;function y(I,A,z){c[I]=c[A]=c[z]=1,h.fromBufferAttribute(n,I),u.fromBufferAttribute(n,A),f.fromBufferAttribute(n,z),d.fromBufferAttribute(r,I),m.fromBufferAttribute(r,A),v.fromBufferAttribute(r,z),u.sub(h),f.sub(h),m.sub(d),v.sub(d);let U=1/(m.x*v.y-v.x*m.y);isFinite(U)&&(p.copy(u).multiplyScalar(v.y).addScaledVector(f,-m.y).multiplyScalar(U),g.copy(f).multiplyScalar(m.x).addScaledVector(u,-v.x).multiplyScalar(U),a[I].add(p),a[A].add(p),a[z].add(p),l[I].add(g),l[A].add(g),l[z].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let I=0,A=_.length;I<A;++I){let z=_[I],U=z.start,B=z.count;for(let Z=U,se=Math.min(e.count,U+B);Z<se;Z+=3)y(e.getX(Z+0),e.getX(Z+1),e.getX(Z+2))}let b=new G,w=new G,S=new G,x=new G;function M(I){S.fromBufferAttribute(s,I),x.copy(S);let A=a[I];b.copy(A),b.sub(S.multiplyScalar(S.dot(A))).normalize(),b.lengthSq()===0&&(Math.abs(x.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(x,b).normalize()),w.crossVectors(x,A);let U=w.dot(l[I])<0?-1:1;o.setXYZW(I,b.x,b.y,b.z,U)}for(let I=0,A=n.count;I<A;++I)c[I]&&M(I);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new ht(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new G,r=new G,o=new G,a=new G,l=new G,c=new G,h=new G,u=new G;if(e)for(let f=0,d=e.count;f<d;f+=3){let m=e.getX(f+0),v=e.getX(f+1),p=e.getX(f+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,p),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,p),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Oi.fromBufferAttribute(e,t),Oi.normalize(),e.setXYZ(t,Oi.x,Oi.y,Oi.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,m=0;for(let v=0,p=l.length;v<p;v++){a.isInterleavedBufferAttribute?d=l[v]*a.data.stride+a.offset:d=l[v]*h;for(let g=0;g<h;g++)f[m++]=c[d++]}return new ht(f,h,u)}if(this.index===null)return ot("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Au,this.updateRanges=[],this.version=0,this.uuid=Ni()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ud(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ud(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function ud(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ni()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Vn=new G,Vr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Lc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Vn.fromBufferAttribute(this,t),Vn.applyMatrix4(e),this.setXYZ(t,Vn.x,Vn.y,Vn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Vn.fromBufferAttribute(this,t),Vn.applyNormalMatrix(e),this.setXYZ(t,Vn.x,Vn.y,Vn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Vn.fromBufferAttribute(this,t),Vn.transformDirection(e),this.setXYZ(t,Vn.x,Vn.y,Vn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){ko("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new ht(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){ko("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Pu(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Iu(e,this.data.array)}},Ph=new G,eg=new G,tg=new ct,Ai=class{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Ph.subVectors(n,t).cross(eg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Ph),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||tg.getNormalMatrix(e),s=this.coplanarPoint(Ph).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},ng=0,jn=class extends Hi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ng++}),this.uuid=Ni(),this.name="",this.type="Material",this.blending=to,this.side=Xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=io,this.blendDst=so,this.blendEquation=hr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ve(0,0,0),this.blendAlpha=0,this.depthFunc=ws,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=yp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xl,this.stencilZFail=xl,this.stencilZPass=xl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){ot(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ot(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ve().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Ai().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new we().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new we().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var rs=new G,Ih=new G,Ya=new G,Ka=new G,Es=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,rs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=rs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(rs.copy(this.origin).addScaledVector(this.direction,t),rs.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ih.copy(e).add(t).multiplyScalar(.5),Ya.copy(t).sub(e).normalize(),Ka.copy(this.origin).sub(Ih);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Ya),a=Ka.dot(this.direction),l=-Ka.dot(Ya),c=Ka.lengthSq(),h=Math.abs(1-o*o),u,f,d,m;if(h>0)if(u=o*l-a,f=o*a-l,m=r*h,u>=0)if(f>=-m)if(f<=m){let v=1/h;u*=v,f*=v,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-m?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=m?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ih).addScaledVector(Ya,f),d}intersectSphere(e,t){if(e.radius<0)return null;rs.subVectors(e.center,this.origin);let n=rs.dot(this.direction),s=rs.dot(rs)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,rs)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=e.x-o.x,f=e.y-o.y,d=e.z-o.z,m=t.x-o.x,v=t.y-o.y,p=t.z-o.z,g=n.x-o.x,y=n.y-o.y,_=n.z-o.z,b=Math.abs(l),w=Math.abs(c),S=Math.abs(h),x,M,I,A,z,U,B,Z,se,te,j,ae;if(b>=w&&b>=S?(I=l,U=u,se=m,ae=g,l>=0?(x=c,M=h,A=f,z=d,B=v,Z=p,te=y,j=_):(x=h,M=c,A=d,z=f,B=p,Z=v,te=_,j=y)):w>=S?(I=c,U=f,se=v,ae=y,c>=0?(x=h,M=l,A=d,z=u,B=p,Z=m,te=_,j=g):(x=l,M=h,A=u,z=d,B=m,Z=p,te=g,j=_)):(I=h,U=d,se=p,ae=_,h>=0?(x=l,M=c,A=u,z=f,B=m,Z=v,te=g,j=y):(x=c,M=l,A=f,z=u,B=v,Z=m,te=y,j=g)),I===0)return null;let re=x/I,de=M/I,Ie=1/I,Me=A-re*U,ke=z-de*U,ie=B-re*se,xe=Z-de*se,Fe=te-re*ae,H=j-de*ae,J=Fe*xe-H*ie,he=Me*H-ke*Fe,pe=ie*ke-xe*Me;if(s){if(J<0||he<0||pe<0)return null}else if((J<0||he<0||pe<0)&&(J>0||he>0||pe>0))return null;let P=J+he+pe;if(P===0)return null;let X=Ie*(J*U+he*se+pe*ae);return(P>0?X<0:X>0)?null:this.at(X/P,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Vt=class extends jn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.combine=lu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},fd=new Ze,Zs=new Es,Za=new Jn,dd=new G,$a=new G,Ja=new G,ja=new G,pd=new G,md=new G,gd=new G,Qa=new we,el=new we,tl=new we,Lh=new gt,nl=new gt,vd=new G,il=new G,et=class extends Qt{constructor(e=new _t,t=new Vt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){nl.setScalar(0);for(let c=0,h=o.length;c<h;c++){let u=l[c];u!==0&&(Lh.fromBufferAttribute(o[c],t),a?nl.addScaledVector(Lh,u):nl.addScaledVector(Lh.sub(n),u))}n.add(nl)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Za.copy(n.boundingSphere),Za.applyMatrix4(r),Zs.copy(e.ray).recast(e.near),!(Za.containsPoint(Zs.origin)===!1&&(Zs.intersectSphere(Za,dd)===null||Zs.origin.distanceToSquared(dd)>(e.far-e.near)**2))&&(fd.copy(r).invert(),Zs.copy(e.ray).applyMatrix4(fd),!(n.boundingBox!==null&&Zs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Zs)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,v=f.length;m<v;m++){let p=f[m],g=o[p.materialIndex],y=Math.max(p.start,d.start),_=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let b=y,w=_;b<w;b+=3){let S=a.getX(b),x=a.getX(b+1),M=a.getX(b+2);s=sl(this,g,e,n,c,h,u,S,x,M),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let p=m,g=v;p<g;p+=3){let y=a.getX(p),_=a.getX(p+1),b=a.getX(p+2);s=sl(this,o,e,n,c,h,u,y,_,b),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,v=f.length;m<v;m++){let p=f[m],g=o[p.materialIndex],y=Math.max(p.start,d.start),_=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let b=y,w=_;b<w;b+=3){let S=b,x=b+1,M=b+2;s=sl(this,g,e,n,c,h,u,S,x,M),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let p=m,g=v;p<g;p+=3){let y=p,_=p+1,b=p+2;s=sl(this,o,e,n,c,h,u,y,_,b),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function ig(i,e,t,n,s,r,o,a){let l;if(e.side===Ln?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Xi,a),l===null)return null;il.copy(a),il.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(il);return c<t.near||c>t.far?null:{distance:c,point:il.clone(),object:i}}function sl(i,e,t,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,$a),i.getVertexAttribute("position",l,Ja),i.getVertexAttribute("position",c,ja);let h=ig(i,e,t,n,$a,Ja,ja,vd);if(h){let u=new G;Vo.getBarycoord(vd,$a,Ja,ja,u),s&&(i.getVertexAttribute("uv",a,Qa),i.getVertexAttribute("uv",l,el),i.getVertexAttribute("uv",c,tl),h.uv=new we().addScaledVector(Qa,u.x).addScaledVector(el,u.y).addScaledVector(tl,u.z)),r&&(i.getVertexAttribute("uv1",a,Qa),i.getVertexAttribute("uv1",l,el),i.getVertexAttribute("uv1",c,tl),h.uv1=new we().addScaledVector(Qa,u.x).addScaledVector(el,u.y).addScaledVector(tl,u.z)),o&&(i.getVertexAttribute("normal",a,pd),i.getVertexAttribute("normal",l,md),i.getVertexAttribute("normal",c,gd),h.normal=new G().addScaledVector(pd,u.x).addScaledVector(md,u.y).addScaledVector(gd,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new G,materialIndex:0};Vo.getNormal($a,Ja,ja,f.normal),h.face=f,h.barycoord=u}return h}var Ro=new gt,xd=new gt,yd=new gt,_d=new gt,Co=new gt,rl=new G,Nh=new Jn,Md=new Ze,Dh=new Es,Wo=class extends et{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Hh,this.bindMatrix=new Ze,this.bindMatrixInverse=new Ze,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new li),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,rl),this.boundingBox.expandByPoint(rl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Jn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,rl),this.boundingSphere.expandByPoint(rl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Nh.copy(this.boundingSphere),Nh.applyMatrix4(s),e.ray.intersectsSphere(Nh)!==!1&&(Md.copy(s).invert(),Dh.copy(e.ray).applyMatrix4(Md),!(this.boundingBox!==null&&Dh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Dh)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(Co.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,Co),n.x=Co.x,n.y=Co.y,n.z=Co.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new gt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Hh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===mp?this.bindMatrixInverse.copy(this.bindMatrix).invert():ot("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;xd.fromBufferAttribute(s.attributes.skinIndex,e),yd.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Ro.copy(t),t.set(0,0,0,0)):(Ro.set(t.x,t.y,t.z,1),t.set(0,0,0)),Ro.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=yd.getComponent(r);if(o!==0){let a=xd.getComponent(r);_d.copy(Ro).applyMatrix4(n.boneInverses[a]).applyMatrix4(n.bones[a].matrixWorld),t.addScaledVector(_d,o)}}return t.isVector4&&(t.w=Ro.w),t.applyMatrix4(this.bindMatrixInverse)}},Wr=class extends Qt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Gi=class extends gn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=Gt,h=Gt,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},bd=new Ze,sg=new Ze,qo=class i{constructor(e=[],t=[]){this.uuid=Ni(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){ot("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Ze)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ze;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:sg;bd.multiplyMatrices(a,t[r]),bd.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Gi(t,e,e,si,En);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(ot("Skeleton: No bone found with UUID:",r),o=new Wr),this.bones.push(o),this.boneInverses.push(new Ze().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},It=class extends ht{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Pr=new Ze,Sd=new Ze,ol=[],wd=new li,rg=new Ze,Po=new et,Io=new Jn,Qn=class extends et{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new It(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,rg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new li),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Pr),wd.copy(e.boundingBox).applyMatrix4(Pr),this.boundingBox.union(wd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Jn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Pr),Io.copy(e.boundingSphere).applyMatrix4(Pr),this.boundingSphere.union(Io)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Po.geometry=this.geometry,Po.material=this.material,Po.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Io.copy(this.boundingSphere),Io.applyMatrix4(n),e.ray.intersectsSphere(Io)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Pr),Sd.multiplyMatrices(n,Pr),Po.matrixWorld=Sd,Po.raycast(e,ol);for(let o=0,a=ol.length;o<a;o++){let l=ol[o];l.instanceId=r,l.object=this,t.push(l)}ol.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new It(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Gi(new Float32Array(s*this.count),s,this.count,Jl,En));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},$s=new Jn,og=new we(.5,.5),al=new G,Ts=class{constructor(e=new Ai,t=new Ai,n=new Ai,s=new Ai,r=new Ai,o=new Ai){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=di,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],m=r[8],v=r[9],p=r[10],g=r[11],y=r[12],_=r[13],b=r[14],w=r[15];if(s[0].setComponents(c-o,d-h,g-m,w-y).normalize(),s[1].setComponents(c+o,d+h,g+m,w+y).normalize(),s[2].setComponents(c+a,d+u,g+v,w+_).normalize(),s[3].setComponents(c-a,d-u,g-v,w-_).normalize(),n)s[4].setComponents(l,f,p,b).normalize(),s[5].setComponents(c-l,d-f,g-p,w-b).normalize();else if(s[4].setComponents(c-l,d-f,g-p,w-b).normalize(),t===di)s[5].setComponents(c+l,d+f,g+p,w+b).normalize();else if(t===Fr)s[5].setComponents(l,f,p,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),$s.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),$s.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere($s)}intersectsSprite(e){$s.center.set(0,0,0);let t=og.distanceTo(e.center);return $s.radius=.7071067811865476+t,$s.applyMatrix4(e.matrixWorld),this.intersectsSphere($s)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(al.x=s.normal.x>0?e.max.x:e.min.x,al.y=s.normal.y>0?e.max.y:e.min.y,al.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(al)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ed=new Ze,Rl=class i{constructor(){this.coordinateSystem=di,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Ed.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ts),n[s].setFromProjectionMatrix(Ed,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ts),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var qr=class extends jn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ve(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Cl=new G,Pl=new G,Td=new Ze,Lo=new Es,ll=new Jn,Uh=new G,Ad=new G,ir=class extends Qt{constructor(e=new _t,t=new qr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Cl.fromBufferAttribute(t,s-1),Pl.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Cl.distanceTo(Pl);e.setAttribute("lineDistance",new Mt(n,1))}else ot("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ll.copy(n.boundingSphere),ll.applyMatrix4(s),ll.radius+=r,e.ray.intersectsSphere(ll)===!1)return;Td.copy(s).invert(),Lo.copy(e.ray).applyMatrix4(Td);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let v=d,p=m-1;v<p;v+=c){let g=h.getX(v),y=h.getX(v+1),_=cl(this,e,Lo,l,g,y,v);_&&t.push(_)}if(this.isLineLoop){let v=h.getX(m-1),p=h.getX(d),g=cl(this,e,Lo,l,v,p,m-1);g&&t.push(g)}}else{let d=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let v=d,p=m-1;v<p;v+=c){let g=cl(this,e,Lo,l,v,v+1,v);g&&t.push(g)}if(this.isLineLoop){let v=cl(this,e,Lo,l,m-1,d,m-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function cl(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(Cl.fromBufferAttribute(a,s),Pl.fromBufferAttribute(a,r),t.distanceSqToSegment(Cl,Pl,Uh,Ad)>n)return;Uh.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Uh);if(!(c<e.near||c>e.far))return{distance:c,point:Ad.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Rd=new G,Cd=new G,Xo=class extends ir{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Rd.fromBufferAttribute(t,s),Cd.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Rd.distanceTo(Cd);e.setAttribute("lineDistance",new Mt(n,1))}else ot("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Yo=class extends ir{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Xr=class extends jn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ve(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Pd=new Ze,Xh=new Es,hl=new Jn,ul=new G,Ko=class extends Qt{constructor(e=new _t,t=new Xr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),hl.copy(n.boundingSphere),hl.applyMatrix4(s),hl.radius+=r,e.ray.intersectsSphere(hl)===!1)return;Pd.copy(s).invert(),Xh.copy(e.ray).applyMatrix4(Pd);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let m=f,v=d;m<v;m++){let p=c.getX(m);ul.fromBufferAttribute(u,p),Id(ul,p,l,s,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let m=f,v=d;m<v;m++)ul.fromBufferAttribute(u,m),Id(ul,m,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Id(i,e,t,n,s,r,o){let a=Xh.distanceSqToPoint(i);if(a<t){let l=new G;Xh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Zo=class extends gn{constructor(e=[],t=ps,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},sr=class extends gn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ci=class extends gn{constructor(e,t,n=hi,s,r,o,a=Gt,l=Gt,c,h=mi,u=1){if(h!==mi&&h!==Yi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Br(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},$o=class extends Ci{constructor(e,t=hi,n=ps,s,r,o=Gt,a=Gt,l,c=mi){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Jo=class extends gn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},pn=class i extends _t{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,s,o,2),m("x","z","y",1,-1,e,n,-t,s,o,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Mt(c,3)),this.setAttribute("normal",new Mt(h,3)),this.setAttribute("uv",new Mt(u,2));function m(v,p,g,y,_,b,w,S,x,M,I){let A=b/x,z=w/M,U=b/2,B=w/2,Z=S/2,se=x+1,te=M+1,j=0,ae=0,re=new G;for(let de=0;de<te;de++){let Ie=de*z-B;for(let Me=0;Me<se;Me++){let ke=Me*A-U;re[v]=ke*y,re[p]=Ie*_,re[g]=Z,c.push(re.x,re.y,re.z),re[v]=0,re[p]=0,re[g]=S>0?1:-1,h.push(re.x,re.y,re.z),u.push(Me/x),u.push(1-de/M),j+=1}}for(let de=0;de<M;de++)for(let Ie=0;Ie<x;Ie++){let Me=f+Ie+se*de,ke=f+Ie+se*(de+1),ie=f+(Ie+1)+se*(de+1),xe=f+(Ie+1)+se*de;l.push(Me,ke,xe),l.push(ke,ie,xe),ae+=6}a.addGroup(d,ae,I),d+=ae,f+=j}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var gi=class i extends _t{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new G,h=new we;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=n+u/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Mt(o,3)),this.setAttribute("normal",new Mt(a,3)),this.setAttribute("uv",new Mt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Pn=class i extends _t{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],m=0,v=[],p=n/2,g=0;y(),o===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Mt(u,3)),this.setAttribute("normal",new Mt(f,3)),this.setAttribute("uv",new Mt(d,2));function y(){let b=new G,w=new G,S=0,x=(t-e)/n;for(let M=0;M<=r;M++){let I=[],A=M/r,z=A*(t-e)+e;for(let U=0;U<=s;U++){let B=U/s,Z=B*l+a,se=Math.sin(Z),te=Math.cos(Z);w.x=z*se,w.y=-A*n+p,w.z=z*te,u.push(w.x,w.y,w.z),b.set(se,x,te).normalize(),f.push(b.x,b.y,b.z),d.push(B,1-A),I.push(m++)}v.push(I)}for(let M=0;M<s;M++)for(let I=0;I<r;I++){let A=v[I][M],z=v[I+1][M],U=v[I+1][M+1],B=v[I][M+1];(e>0||I!==0)&&(h.push(A,z,B),S+=3),(t>0||I!==r-1)&&(h.push(z,U,B),S+=3)}c.addGroup(g,S,0),g+=S}function _(b){let w=m,S=new we,x=new G,M=0,I=b===!0?e:t,A=b===!0?1:-1;for(let U=1;U<=s;U++)u.push(0,p*A,0),f.push(0,A,0),d.push(.5,.5),m++;let z=m;for(let U=0;U<=s;U++){let Z=U/s*l+a,se=Math.cos(Z),te=Math.sin(Z);x.x=I*te,x.y=p*A,x.z=I*se,u.push(x.x,x.y,x.z),f.push(0,A,0),S.x=se*.5+.5,S.y=te*.5*A+.5,d.push(S.x,S.y),m++}for(let U=0;U<s;U++){let B=w+U,Z=z+U;b===!0?h.push(Z,Z+1,B):h.push(Z+1,Z,B),M+=3}c.addGroup(g,M,b===!0?1:2),g+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},jo=class i extends Pn{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Il=class i extends _t{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new Mt(r,3)),this.setAttribute("normal",new Mt(r.slice(),3)),this.setAttribute("uv",new Mt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let _=new G,b=new G,w=new G;for(let S=0;S<t.length;S+=3)d(t[S+0],_),d(t[S+1],b),d(t[S+2],w),l(_,b,w,y)}function l(y,_,b,w){let S=w+1,x=[];for(let M=0;M<=S;M++){x[M]=[];let I=y.clone().lerp(b,M/S),A=_.clone().lerp(b,M/S),z=S-M;for(let U=0;U<=z;U++)U===0&&M===S?x[M][U]=I:x[M][U]=I.clone().lerp(A,U/z)}for(let M=0;M<S;M++)for(let I=0;I<2*(S-M)-1;I++){let A=Math.floor(I/2);I%2===0?(f(x[M][A+1]),f(x[M+1][A]),f(x[M][A])):(f(x[M][A+1]),f(x[M+1][A+1]),f(x[M+1][A]))}}function c(y){let _=new G;for(let b=0;b<r.length;b+=3)_.x=r[b+0],_.y=r[b+1],_.z=r[b+2],_.normalize().multiplyScalar(y),r[b+0]=_.x,r[b+1]=_.y,r[b+2]=_.z}function h(){let y=new G;for(let _=0;_<r.length;_+=3){y.x=r[_+0],y.y=r[_+1],y.z=r[_+2];let b=p(y)/2/Math.PI+.5,w=g(y)/Math.PI+.5;o.push(b,1-w)}m(),u()}function u(){for(let y=0;y<o.length;y+=6){let _=o[y+0],b=o[y+2],w=o[y+4],S=Math.max(_,b,w),x=Math.min(_,b,w);S>.9&&x<.1&&(_<.2&&(o[y+0]+=1),b<.2&&(o[y+2]+=1),w<.2&&(o[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function d(y,_){let b=y*3;_.x=e[b+0],_.y=e[b+1],_.z=e[b+2]}function m(){let y=new G,_=new G,b=new G,w=new G,S=new we,x=new we,M=new we;for(let I=0,A=0;I<r.length;I+=9,A+=6){y.set(r[I+0],r[I+1],r[I+2]),_.set(r[I+3],r[I+4],r[I+5]),b.set(r[I+6],r[I+7],r[I+8]),S.set(o[A+0],o[A+1]),x.set(o[A+2],o[A+3]),M.set(o[A+4],o[A+5]),w.copy(y).add(_).add(b).divideScalar(3);let z=p(w);v(S,A+0,y,z),v(x,A+2,_,z),v(M,A+4,b,z)}}function v(y,_,b,w){w<0&&y.x===1&&(o[_]=y.x-1),b.x===0&&b.z===0&&(o[_]=w/2/Math.PI+.5)}function p(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var ci=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ot("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new we:new G);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new G,s=[],r=[],o=[],a=new G,l=new Ze;for(let d=0;d<=e;d++){let m=d/e;s[d]=this.getTangentAt(m,new G)}r[0]=new G,o[0]=new G;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(St(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,m))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(St(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],d*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Yr=class extends ci{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new we){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ll=class extends Yr{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Lu(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Ld=new G,Nd=new G,Fh=new Lu,Oh=new Lu,zh=new Lu,Vi=class extends ci{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new G){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Nd.subVectors(s[0],s[1]).add(s[0]),c=Nd);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Ld.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ld),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(h),d);v<1e-4&&(v=1),m<1e-4&&(m=v),p<1e-4&&(p=v),Fh.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,m,v,p),Oh.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,m,v,p),zh.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,m,v,p)}else this.curveType==="catmullrom"&&(Fh.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Oh.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),zh.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Fh.calc(l),Oh.calc(l),zh.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new G().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Dd(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function ag(i,e){let t=1-i;return t*t*e}function lg(i,e){return 2*(1-i)*i*e}function cg(i,e){return i*i*e}function Oo(i,e,t,n){return ag(i,e)+lg(i,t)+cg(i,n)}function hg(i,e){let t=1-i;return t*t*t*e}function ug(i,e){let t=1-i;return 3*t*t*i*e}function fg(i,e){return 3*(1-i)*i*i*e}function dg(i,e){return i*i*i*e}function zo(i,e,t,n,s){return hg(i,e)+ug(i,t)+fg(i,n)+dg(i,s)}var Qo=class extends ci{constructor(e=new we,t=new we,n=new we,s=new we){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new we){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(zo(e,s.x,r.x,o.x,a.x),zo(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Nl=class extends ci{constructor(e=new G,t=new G,n=new G,s=new G){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new G){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(zo(e,s.x,r.x,o.x,a.x),zo(e,s.y,r.y,o.y,a.y),zo(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ea=class extends ci{constructor(e=new we,t=new we){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new we){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new we){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Kr=class extends ci{constructor(e=new G,t=new G){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new G){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new G){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ta=class extends ci{constructor(e=new we,t=new we,n=new we){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new we){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Oo(e,s.x,r.x,o.x),Oo(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},na=class extends ci{constructor(e=new G,t=new G,n=new G){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new G){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Oo(e,s.x,r.x,o.x),Oo(e,s.y,r.y,o.y),Oo(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ia=class extends ci{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new we){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Dd(a,l.x,c.x,h.x,u.x),Dd(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new we().fromArray(s))}return this}},Dl=Object.freeze({__proto__:null,ArcCurve:Ll,CatmullRomCurve3:Vi,CubicBezierCurve:Qo,CubicBezierCurve3:Nl,EllipseCurve:Yr,LineCurve:ea,LineCurve3:Kr,QuadraticBezierCurve:ta,QuadraticBezierCurve3:na,SplineCurve:ia}),Ul=class extends ci{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Dl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Dl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},As=class extends Ul{constructor(e){super(),this.type="Path",this.currentPoint=new we,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ea(this.currentPoint.clone(),new we(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new ta(this.currentPoint.clone(),new we(e,t),new we(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Qo(this.currentPoint.clone(),new we(e,t),new we(n,s),new we(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ia(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new Yr(e,t,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Bn=class extends As{constructor(e){super(e),this.uuid=Ni(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new As().fromJSON(s))}return this}};function pg(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Pp(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=yg(i,e,r,t)),i.length>80*t){a=i[0],l=i[1];let h=a,u=l;for(let f=t;f<s;f+=t){let d=i[f],m=i[f+1];d<a&&(a=d),m<l&&(l=m),d>h&&(h=d),m>u&&(u=m)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return sa(r,o,t,a,l,c,0),o}function Pp(i,e,t,n,s){let r;if(s===Pg(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=Ud(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Ud(o/n|0,i[o],i[o+1],r);return r&&Zr(r,r.next)&&(oa(r),r=r.next),r}function rr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Zr(t,t.next)||jt(t.prev,t,t.next)===0)){if(oa(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function sa(i,e,t,n,s,r,o){if(!i)return;!o&&r&&wg(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?gg(i,n,s,r):mg(i)){e.push(l.i,i.i,c.i),oa(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=vg(rr(i),e),sa(i,e,t,n,s,r,2)):o===2&&xg(i,e,t,n,s,r):sa(rr(i),e,t,n,s,r,1);break}}}function mg(i){let e=i.prev,t=i,n=i.next;if(jt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),f=Math.max(s,r,o),d=Math.max(a,l,c),m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=f&&m.y>=u&&m.y<=d&&No(s,a,r,l,o,c,m.x,m.y)&&jt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function gg(i,e,t,n){let s=i.prev,r=i,o=i.next;if(jt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,l,c),m=Math.min(h,u,f),v=Math.max(a,l,c),p=Math.max(h,u,f),g=Yh(d,m,e,t,n),y=Yh(v,p,e,t,n),_=i.prevZ,b=i.nextZ;for(;_&&_.z>=g&&b&&b.z<=y;){if(_.x>=d&&_.x<=v&&_.y>=m&&_.y<=p&&_!==s&&_!==o&&No(a,h,l,u,c,f,_.x,_.y)&&jt(_.prev,_,_.next)>=0||(_=_.prevZ,b.x>=d&&b.x<=v&&b.y>=m&&b.y<=p&&b!==s&&b!==o&&No(a,h,l,u,c,f,b.x,b.y)&&jt(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;_&&_.z>=g;){if(_.x>=d&&_.x<=v&&_.y>=m&&_.y<=p&&_!==s&&_!==o&&No(a,h,l,u,c,f,_.x,_.y)&&jt(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;b&&b.z<=y;){if(b.x>=d&&b.x<=v&&b.y>=m&&b.y<=p&&b!==s&&b!==o&&No(a,h,l,u,c,f,b.x,b.y)&&jt(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function vg(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Zr(n,s)&&Lp(n,t,t.next,s)&&ra(n,s)&&ra(s,n)&&(e.push(n.i,t.i,s.i),oa(t),oa(t.next),t=i=s),t=t.next}while(t!==i);return rr(t)}function xg(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Ag(o,a)){let l=Np(o,a);o=rr(o,o.next),l=rr(l,l.next),sa(o,e,t,n,s,r,0),sa(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function yg(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=Pp(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Tg(c))}s.sort(_g);for(let r=0;r<s.length;r++)t=Mg(s[r],t);return t}function _g(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Mg(i,e){let t=bg(i,e);if(!t)return e;let n=Np(t,i);return rr(n,n.next),rr(t,t.next)}function bg(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(Zr(i,t))return t;do{if(Zr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Ip(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);ra(t,i)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&Sg(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function Sg(i,e){return jt(i.prev,i,e.prev)<0&&jt(e.next,i,i.next)<0}function wg(i,e,t,n){let s=i;do s.z===0&&(s.z=Yh(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Eg(s)}function Eg(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Yh(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Tg(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Ip(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function No(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Ip(i,e,t,n,s,r,o,a)}function Ag(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Rg(i,e)&&(ra(i,e)&&ra(e,i)&&Cg(i,e)&&(jt(i.prev,i,e.prev)||jt(i,e.prev,e))||Zr(i,e)&&jt(i.prev,i,i.next)>0&&jt(e.prev,e,e.next)>0)}function jt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Zr(i,e){return i.x===e.x&&i.y===e.y}function Lp(i,e,t,n){let s=dl(jt(i,e,t)),r=dl(jt(i,e,n)),o=dl(jt(t,n,i)),a=dl(jt(t,n,e));return!!(s!==r&&o!==a||s===0&&fl(i,t,e)||r===0&&fl(i,n,e)||o===0&&fl(t,i,n)||a===0&&fl(t,e,n))}function fl(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function dl(i){return i>0?1:i<0?-1:0}function Rg(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Lp(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function ra(i,e){return jt(i.prev,i,i.next)<0?jt(i,e,i.next)>=0&&jt(i,i.prev,e)>=0:jt(i,e,i.prev)<0||jt(i,i.next,e)<0}function Cg(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Np(i,e){let t=Kh(i.i,i.x,i.y),n=Kh(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Ud(i,e,t,n){let s=Kh(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function oa(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Kh(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Pg(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Zh=class{static triangulate(e,t,n=2){return pg(e,t,n)}},Bi=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Fd(e),Od(n,e);let o=e.length;t.forEach(Fd);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,Od(n,t[l]);let a=Zh.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Fd(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Od(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var qn=class i extends _t{constructor(e=new Bn([new we(.5,.5),new we(-.5,.5),new we(-.5,-.5),new we(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new Mt(s,3)),this.setAttribute("uv",new Mt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:d-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:Ig,_,b=!1,w,S,x,M;if(g){_=g.getSpacedPoints(h),b=!0,f=!1;let C=g.isCatmullRomCurve3?g.closed:!1;w=g.computeFrenetFrames(h,C),S=new G,x=new G,M=new G}f||(p=0,d=0,m=0,v=0);let I=a.extractPoints(c),A=I.shape,z=I.holes;!Bi.isClockWise(A)&&(A=A.reverse());for(let C=0,k=z.length;C<k;C++){let W=z[C];Bi.isClockWise(W)&&(z[C]=W.reverse())}function B(C){let W=10000000000000001e-36,F=C[0];for(let N=1;N<=C.length;N++){let O=N%C.length,K=C[O],Q=K.x-F.x,ve=K.y-F.y,Oe=Q*Q+ve*ve,L=Math.max(Math.abs(K.x),Math.abs(K.y),Math.abs(F.x),Math.abs(F.y)),Te=W*L*L;if(Oe<=Te){C.splice(O,1),N--;continue}F=K}}B(A),z.forEach(B);let Z=z.length,se=A;for(let C=0;C<Z;C++){let k=z[C];A=A.concat(k)}function te(C,k,W){return k||lt("ExtrudeGeometry: vec does not exist"),C.clone().addScaledVector(k,W)}let j=A.length;function ae(C,k,W){let F,N,O,K=C.x-k.x,Q=C.y-k.y,ve=W.x-C.x,Oe=W.y-C.y,L=K*K+Q*Q,Te=K*Oe-Q*ve;if(Math.abs(Te)>Number.EPSILON){let me=Math.sqrt(L),le=Math.sqrt(ve*ve+Oe*Oe),oe=k.x-Q/me,De=k.y+K/me,Pe=W.x-Oe/le,ye=W.y+ve/le,R=((Pe-oe)*Oe-(ye-De)*ve)/(K*Oe-Q*ve);F=oe+K*R-C.x,N=De+Q*R-C.y;let E=F*F+N*N;if(E<=2)return new we(F,N);O=Math.sqrt(E/2)}else{let me=!1;K>Number.EPSILON?ve>Number.EPSILON&&(me=!0):K<-Number.EPSILON?ve<-Number.EPSILON&&(me=!0):Math.sign(Q)===Math.sign(Oe)&&(me=!0),me?(F=-Q,N=K,O=Math.sqrt(L)):(F=K,N=Q,O=Math.sqrt(L/2))}return new we(F/O,N/O)}let re=[];for(let C=0,k=se.length,W=k-1,F=C+1;C<k;C++,W++,F++)W===k&&(W=0),F===k&&(F=0),re[C]=ae(se[C],se[W],se[F]);let de=[],Ie,Me=re.concat();for(let C=0,k=Z;C<k;C++){let W=z[C];Ie=[];for(let F=0,N=W.length,O=N-1,K=F+1;F<N;F++,O++,K++)O===N&&(O=0),K===N&&(K=0),Ie[F]=ae(W[F],W[O],W[K]);de.push(Ie),Me=Me.concat(Ie)}let ke;if(p===0)ke=Bi.triangulateShape(se,z);else{let C=[],k=[];for(let W=0;W<p;W++){let F=W/p,N=d*Math.cos(F*Math.PI/2),O=m*Math.sin(F*Math.PI/2)+v;for(let K=0,Q=se.length;K<Q;K++){let ve=te(se[K],re[K],O);he(ve.x,ve.y,-N),F===0&&C.push(ve)}for(let K=0,Q=Z;K<Q;K++){let ve=z[K];Ie=de[K];let Oe=[];for(let L=0,Te=ve.length;L<Te;L++){let me=te(ve[L],Ie[L],O);he(me.x,me.y,-N),F===0&&Oe.push(me)}F===0&&k.push(Oe)}}ke=Bi.triangulateShape(C,k)}let ie=ke.length,xe=m+v;for(let C=0;C<j;C++){let k=f?te(A[C],Me[C],xe):A[C];b?(x.copy(w.normals[0]).multiplyScalar(k.x),S.copy(w.binormals[0]).multiplyScalar(k.y),M.copy(_[0]).add(x).add(S),he(M.x,M.y,M.z)):he(k.x,k.y,0)}for(let C=1;C<=h;C++)for(let k=0;k<j;k++){let W=f?te(A[k],Me[k],xe):A[k];b?(x.copy(w.normals[C]).multiplyScalar(W.x),S.copy(w.binormals[C]).multiplyScalar(W.y),M.copy(_[C]).add(x).add(S),he(M.x,M.y,M.z)):he(W.x,W.y,u/h*C)}for(let C=p-1;C>=0;C--){let k=C/p,W=d*Math.cos(k*Math.PI/2),F=m*Math.sin(k*Math.PI/2)+v;for(let N=0,O=se.length;N<O;N++){let K=te(se[N],re[N],F);he(K.x,K.y,u+W)}for(let N=0,O=z.length;N<O;N++){let K=z[N];Ie=de[N];for(let Q=0,ve=K.length;Q<ve;Q++){let Oe=te(K[Q],Ie[Q],F);b?he(Oe.x,Oe.y+_[h-1].y,_[h-1].x+W):he(Oe.x,Oe.y,u+W)}}}Fe(),H();function Fe(){let C=s.length/3;if(f){let k=0,W=j*k;for(let F=0;F<ie;F++){let N=ke[F];pe(N[2]+W,N[1]+W,N[0]+W)}k=h+p*2,W=j*k;for(let F=0;F<ie;F++){let N=ke[F];pe(N[0]+W,N[1]+W,N[2]+W)}}else{for(let k=0;k<ie;k++){let W=ke[k];pe(W[2],W[1],W[0])}for(let k=0;k<ie;k++){let W=ke[k];pe(W[0]+j*h,W[1]+j*h,W[2]+j*h)}}n.addGroup(C,s.length/3-C,0)}function H(){let C=s.length/3,k=0;J(se,k),k+=se.length;for(let W=0,F=z.length;W<F;W++){let N=z[W];J(N,k),k+=N.length}n.addGroup(C,s.length/3-C,1)}function J(C,k){let W=C.length;for(;--W>=0;){let F=W,N=W-1;N<0&&(N=C.length-1);for(let O=0,K=h+p*2;O<K;O++){let Q=j*O,ve=j*(O+1),Oe=k+F+Q,L=k+N+Q,Te=k+N+ve,me=k+F+ve;P(Oe,L,Te,me)}}}function he(C,k,W){l.push(C),l.push(k),l.push(W)}function pe(C,k,W){X(C),X(k),X(W);let F=s.length/3,N=y.generateTopUV(n,s,F-3,F-2,F-1);Y(N[0]),Y(N[1]),Y(N[2])}function P(C,k,W,F){X(C),X(k),X(F),X(k),X(W),X(F);let N=s.length/3,O=y.generateSideWallUV(n,s,N-6,N-3,N-2,N-1);Y(O[0]),Y(O[1]),Y(O[3]),Y(O[1]),Y(O[2]),Y(O[3])}function X(C){s.push(l[C*3+0]),s.push(l[C*3+1]),s.push(l[C*3+2])}function Y(C){r.push(C.x),r.push(C.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Lg(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Dl[s.type]().fromJSON(s)),new i(n,e.options)}},Ig={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new we(r,o),new we(a,l),new we(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[s*3],d=e[s*3+1],m=e[s*3+2],v=e[r*3],p=e[r*3+1],g=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new we(o,1-l),new we(c,1-u),new we(f,1-m),new we(v,1-g)]:[new we(a,1-l),new we(h,1-u),new we(d,1-m),new we(p,1-g)]}};function Lg(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var $r=class i extends Il{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},ls=class i extends _t{constructor(e=[new we(0,-.5),new we(.5,0),new we(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=St(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,u=new G,f=new we,d=new G,m=new G,v=new G,p=0,g=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:p=e[y+1].x-e[y].x,g=e[y+1].y-e[y].y,d.x=g*1,d.y=-p,d.z=g*0,v.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:p=e[y+1].x-e[y].x,g=e[y+1].y-e[y].y,d.x=g*1,d.y=-p,d.z=g*0,m.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),l.push(d.x,d.y,d.z),v.copy(m)}for(let y=0;y<=t;y++){let _=n+y*h*s,b=Math.sin(_),w=Math.cos(_);for(let S=0;S<=e.length-1;S++){u.x=e[S].x*b,u.y=e[S].y,u.z=e[S].x*w,o.push(u.x,u.y,u.z),f.x=y/t,f.y=S/(e.length-1),a.push(f.x,f.y);let x=l[3*S+0]*b,M=l[3*S+1],I=l[3*S+0]*w;c.push(x,M,I)}}for(let y=0;y<t;y++)for(let _=0;_<e.length-1;_++){let b=_+y*e.length,w=b,S=b+e.length,x=b+e.length+1,M=b+1;r.push(w,S,M),r.push(x,M,S)}this.setIndex(r),this.setAttribute("position",new Mt(o,3)),this.setAttribute("uv",new Mt(a,2)),this.setAttribute("normal",new Mt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var $t=class i extends _t{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=e/a,f=t/l,d=[],m=[],v=[],p=[];for(let g=0;g<h;g++){let y=g*f-o;for(let _=0;_<c;_++){let b=_*u-r;m.push(b,-y,0),v.push(0,0,1),p.push(_/a),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<a;y++){let _=y+c*g,b=y+c*(g+1),w=y+1+c*(g+1),S=y+1+c*g;d.push(_,b,S),d.push(b,w,S)}this.setIndex(d),this.setAttribute("position",new Mt(m,3)),this.setAttribute("normal",new Mt(v,3)),this.setAttribute("uv",new Mt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var aa=class i extends _t{constructor(e=new Bn([new we(0,.5),new we(-.5,-.5),new we(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Mt(s,3)),this.setAttribute("normal",new Mt(r,3)),this.setAttribute("uv",new Mt(o,2));function c(h){let u=s.length/3,f=h.extractPoints(t),d=f.shape,m=f.holes;Bi.isClockWise(d)===!1&&(d=d.reverse());for(let p=0,g=m.length;p<g;p++){let y=m[p];Bi.isClockWise(y)===!0&&(m[p]=y.reverse())}let v=Bi.triangulateShape(d,m);for(let p=0,g=m.length;p<g;p++){let y=m[p];d=d.concat(y)}for(let p=0,g=d.length;p<g;p++){let y=d[p];s.push(y.x,y.y,0),r.push(0,0,1),o.push(y.x,y.y)}for(let p=0,g=v.length;p<g;p++){let y=v[p],_=y[0]+u,b=y[1]+u,w=y[2]+u;n.push(_,b,w),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Ng(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};function Ng(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var Rs=class i extends _t{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new G,f=new G,d=[],m=[],v=[],p=[];for(let g=0;g<=n;g++){let y=[],_=g/n,b=o+_*a,w=e*Math.cos(b),S=Math.sqrt(e*e-w*w),x=0;g===0&&o===0?x=.5/t:g===n&&l===Math.PI&&(x=-.5/t);for(let M=0;M<=t;M++){let I=M/t,A=s+I*r;u.x=-S*Math.cos(A),u.y=w,u.z=S*Math.sin(A),m.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),p.push(I+x,1-_),y.push(c++)}h.push(y)}for(let g=0;g<n;g++)for(let y=0;y<t;y++){let _=h[g][y+1],b=h[g][y],w=h[g+1][y],S=h[g+1][y+1];(g!==0||o>0)&&d.push(_,b,S),(g!==n-1||l<Math.PI)&&d.push(b,w,S)}this.setIndex(d),this.setAttribute("position",new Mt(m,3)),this.setAttribute("normal",new Mt(v,3)),this.setAttribute("uv",new Mt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Cs=class i extends _t{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],f=new G,d=new G,m=new G;for(let v=0;v<=n;v++){let p=o+v/n*a;for(let g=0;g<=s;g++){let y=g/s*r;d.x=(e+t*Math.cos(p))*Math.cos(y),d.y=(e+t*Math.cos(p))*Math.sin(y),d.z=t*Math.sin(p),c.push(d.x,d.y,d.z),f.x=e*Math.cos(y),f.y=e*Math.sin(y),m.subVectors(d,f).normalize(),h.push(m.x,m.y,m.z),u.push(g/s),u.push(v/n)}}for(let v=1;v<=n;v++)for(let p=1;p<=s;p++){let g=(s+1)*v+p-1,y=(s+1)*(v-1)+p-1,_=(s+1)*(v-1)+p,b=(s+1)*v+p;l.push(g,y,b),l.push(y,_,b)}this.setIndex(l),this.setAttribute("position",new Mt(c,3)),this.setAttribute("normal",new Mt(h,3)),this.setAttribute("uv",new Mt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Pi=class i extends _t{constructor(e=new na(new G(-1,-1,0),new G(-1,1,0),new G(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new G,l=new G,c=new we,h=new G,u=[],f=[],d=[],m=[];v(),this.setIndex(m),this.setAttribute("position",new Mt(u,3)),this.setAttribute("normal",new Mt(f,3)),this.setAttribute("uv",new Mt(d,2));function v(){for(let _=0;_<t;_++)p(_);p(r===!1?t:0),y(),g()}function p(_){h=e.getPointAt(_/t,h);let b=o.normals[_],w=o.binormals[_];for(let S=0;S<=s;S++){let x=S/s*Math.PI*2,M=Math.sin(x),I=-Math.cos(x);l.x=I*b.x+M*w.x,l.y=I*b.y+M*w.y,l.z=I*b.z+M*w.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function g(){for(let _=1;_<=t;_++)for(let b=1;b<=s;b++){let w=(s+1)*(_-1)+(b-1),S=(s+1)*_+(b-1),x=(s+1)*_+b,M=(s+1)*(_-1)+b;m.push(w,S,M),m.push(S,x,M)}}function y(){for(let _=0;_<=t;_++)for(let b=0;b<=s;b++)c.x=_/t,c.y=b/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Dl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function fr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(zd(s))s.isRenderTargetTexture?(ot("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(zd(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function kn(i){let e={};for(let t=0;t<i.length;t++){let n=fr(i[t]);for(let s in n)e[s]=n[s]}return e}function zd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Dg(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Nu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Et.workingColorSpace}var Dp={clone:fr,merge:kn},Ug=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Fg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ct=class extends jn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ug,this.fragmentShader=Fg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=fr(e.uniforms),this.uniformsGroups=Dg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ve().setHex(s.value);break;case"v2":this.uniforms[n].value=new we().fromArray(s.value);break;case"v3":this.uniforms[n].value=new G().fromArray(s.value);break;case"v4":this.uniforms[n].value=new gt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ct().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ze().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Fl=class extends Ct{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Wt=class extends jn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ve(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ic,this.normalScale=new we(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},In=class extends Wt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new we(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ve(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ve(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ve(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return St(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return pi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){pi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Ol=class extends jn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=vp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},zl=class extends jn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ss(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Do(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Og(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Bd(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=i[a+l]}return s}function zg(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var Wi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Bl=class extends Wi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Vh,endingEnd:Vh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Wh:r=e,a=2*t-n;break;case qh:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Wh:o=e,l=2*n-t;break;case qh:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-t)/(s-t),v=m*m,p=v*m,g=-f*p+2*f*v-f*m,y=(1+f)*p+(-1.5-2*f)*v+(-.5+f)*m+1,_=(-1-d)*p+(1.5+d)*v+.5*m,b=d*p-d*v;for(let w=0;w!==a;++w)r[w]=g*o[h+w]+y*o[c+w]+_*o[l+w]+b*o[u+w];return r}},kl=class extends Wi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},Hl=class extends Wi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Gl=class extends Wi{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let m=(n-t)/(s-t),v=1-m;for(let p=0;p!==a;++p)r[p]=o[c+p]*v+o[l+p]*m;return r}let f=a*2,d=e-1;for(let m=0;m!==a;++m){let v=o[c+m],p=o[l+m],g=d*f+m*2,y=u[g],_=u[g+1],b=e*f+m*2,w=h[b],S=h[b+1],x=kg(n,t,y,w,s);r[m]=Up(x,v,_,S,p)}return r}};function Up(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Bg(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function kg(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=Up(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Bg(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var ei=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ss(t,this.TimeBufferType),this.values=Ss(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ss(e.times,Array),values:Ss(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Do(e.settings)&&(n.settings={inTangents:Ss(e.settings.inTangents,Array),outTangents:Ss(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Hl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new kl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Bl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Gl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Js:t=this.InterpolantFactoryMethodDiscrete;break;case js:t=this.InterpolantFactoryMethodLinear;break;case vl:t=this.InterpolantFactoryMethodSmooth;break;case Gh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ot("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Js;case this.InterpolantFactoryMethodLinear:return js;case this.InterpolantFactoryMethodSmooth:return vl;case this.InterpolantFactoryMethodBezier:return Gh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Do(this.settings)&&(kd(this.settings.inTangents,e),kd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Do(this.settings)&&(Hd(this.settings.inTangents,e),Hd(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(lt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(lt("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){lt("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){lt("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&w0(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){lt("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===vl,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*n,f=u-n,d=u+n;for(let m=0;m!==n;++m){let v=t[u+m];if(v!==t[f+m]||v!==t[d+m]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Do(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function kd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Hd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}ei.prototype.ValueTypeName="";ei.prototype.TimeBufferType=Float32Array;ei.prototype.ValueBufferType=Float32Array;ei.prototype.DefaultInterpolation=js;var cs=class extends ei{constructor(e,t,n){super(e,t,n)}};cs.prototype.ValueTypeName="bool";cs.prototype.ValueBufferType=Array;cs.prototype.DefaultInterpolation=Js;cs.prototype.InterpolantFactoryMethodLinear=void 0;cs.prototype.InterpolantFactoryMethodSmooth=void 0;var la=class extends ei{constructor(e,t,n,s){super(e,t,n,s)}};la.prototype.ValueTypeName="color";var hs=class extends ei{constructor(e,t,n,s){super(e,t,n,s)}};hs.prototype.ValueTypeName="number";var Vl=class extends Wi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)cn.slerpFlat(r,0,o,c-a,o,c,l);return r}},us=class extends ei{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Vl(this.times,this.values,this.getValueSize(),e)}};us.prototype.ValueTypeName="quaternion";us.prototype.InterpolantFactoryMethodSmooth=void 0;var fs=class extends ei{constructor(e,t,n){super(e,t,n)}};fs.prototype.ValueTypeName="string";fs.prototype.ValueBufferType=Array;fs.prototype.DefaultInterpolation=Js;fs.prototype.InterpolantFactoryMethodLinear=void 0;fs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ps=class extends ei{constructor(e,t,n,s){super(e,t,n,s)}};Ps.prototype.ValueTypeName="vector";var ca=class{constructor(e="",t=-1,n=[],s=gp){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Ni(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Gg(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(ei.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let h=Og(l);l=Bd(l,1,h),c=Bd(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new hs(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],h=c.name.match(r);if(h&&h.length>1){let u=h[1],f=s[u];f||(s[u]=f=[]),f.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Hg(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return hs;case"vector":case"vector2":case"vector3":case"vector4":return Ps;case"color":return la;case"quaternion":return us;case"bool":case"boolean":return cs;case"string":return fs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Gg(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Hg(i.type);if(i.times===void 0){let n=[],s=[];zg(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),Do(i.settings)&&(t.settings={inTangents:Ss(i.settings.inTangents,Float32Array),outTangents:Ss(i.settings.outTangents,Float32Array)}),t}var ki={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Gd(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Gd(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Gd(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Wl=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],m=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Fp=new Wl,qi=class{constructor(e){this.manager=e!==void 0?e:Fp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};qi.DEFAULT_MATERIAL_NAME="__DEFAULT";var os={},$h=class extends Error{constructor(e,t){super(e),this.response=t}},Jr=class extends qi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=ki.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(os[e]!==void 0){os[e].push({onLoad:t,onProgress:n,onError:s});return}os[e]=[],os[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&ot("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=os[e],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,m=d!==0,v=0,p=new ReadableStream({start(g){y();function y(){u.read().then(({done:_,value:b})=>{if(_)g.close();else{v+=b.byteLength;let w=new ProgressEvent("progress",{lengthComputable:m,loaded:v,total:d});for(let S=0,x=h.length;S<x;S++){let M=h[S];M.onProgress&&M.onProgress(w)}g.enqueue(b),y()}},_=>{g.error(_)})}}});return new Response(p)}else throw new $h(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(m=>d.decode(m))}}}).then(c=>{ki.add(`file:${e}`,c);let h=os[e];delete os[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=os[e];if(h===void 0)throw this.manager.itemError(e),c;delete os[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ir=new WeakMap,ql=class extends qi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ki.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=Ir.get(o);u===void 0&&(u=[],Ir.set(o,u)),u.push({onLoad:t,onError:s})}return o}let a=Or("img");function l(){h(),t&&t(this);let u=Ir.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}Ir.delete(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),ki.remove(`image:${e}`);let f=Ir.get(this)||[];for(let d=0;d<f.length;d++){let m=f[d];m.onError&&m.onError(u)}Ir.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),ki.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var or=class extends qi{constructor(e){super(e)}load(e,t,n,s){let r=new gn,o=new ql(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},jr=class extends Qt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ve(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var Bh=new Ze,Vd=new G,Wd=new G,Qr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new we(512,512),this.mapType=ii,this.map=null,this.mapPass=null,this.matrix=new Ze,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ts,this._frameExtents=new we(1,1),this._viewportCount=1,this._viewports=[new gt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Vd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Vd),Wd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Wd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Bh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Bh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Fr||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Bh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},pl=new G,ml=new cn,zi=new G,ha=class extends Qt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ze,this.projectionMatrix=new Ze,this.projectionMatrixInverse=new Ze,this.coordinateSystem=di,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(pl,ml,zi),zi.x===1&&zi.y===1&&zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(pl,ml,zi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(pl,ml,zi),zi.x===1&&zi.y===1&&zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(pl,ml,zi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},bs=new G,qd=new we,Xd=new we,ln=class extends ha{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Qs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Uo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Qs*2*Math.atan(Math.tan(Uo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){bs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(bs.x,bs.y).multiplyScalar(-e/bs.z),bs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(bs.x,bs.y).multiplyScalar(-e/bs.z)}getViewSize(e,t){return this.getViewBounds(e,qd,Xd),t.subVectors(Xd,qd)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Uo*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Jh=class extends Qr{constructor(){super(new ln(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Qs*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},ar=class extends jr{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Qt.DEFAULT_UP),this.updateMatrix(),this.target=new Qt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Jh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},jh=class extends Qr{constructor(){super(new ln(90,1,.5,500)),this.isPointLightShadow=!0}},ua=class extends jr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new jh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Ii=class extends ha{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Qh=class extends Qr{constructor(){super(new Ii(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},lr=class extends jr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Qt.DEFAULT_UP),this.updateMatrix(),this.target=new Qt,this.shadow=new Qh}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var ds=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},ti=class extends _t{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var kh=new WeakMap,fa=class extends qi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&ot("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&ot("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ki.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{kh.has(o)===!0?(s&&s(kh.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}let a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return ki.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),kh.set(l,c),ki.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});ki.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Lr=-90,Nr=1,Is=class extends Qt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ln(Lr,Nr,e,t);s.layers=this.layers,this.add(s);let r=new ln(Lr,Nr,e,t);r.layers=this.layers,this.add(r);let o=new ln(Lr,Nr,e,t);o.layers=this.layers,this.add(o);let a=new ln(Lr,Nr,e,t);a.layers=this.layers,this.add(a);let l=new ln(Lr,Nr,e,t);l.layers=this.layers,this.add(l);let c=new ln(Lr,Nr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===di)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Fr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Xl=class extends ln{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Du="\\[\\]\\.:\\/",Vg=new RegExp("["+Du+"]","g"),Uu="[^"+Du+"]",Wg="[^"+Du.replace("\\.","")+"]",qg=/((?:WC+[\/:])*)/.source.replace("WC",Uu),Xg=/(WCOD+)?/.source.replace("WCOD",Wg),Yg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Uu),Kg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Uu),Zg=new RegExp("^"+qg+Xg+Yg+Kg+"$"),$g=["material","materials","bones","map"],gl=["__proto__","constructor","prototype"],eu=class{constructor(e,t,n){let s=n||kt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},kt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Vg,"")}static parseTrackName(e){let t=Zg.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);$g.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ot("PropertyBinding: No target node found for track: "+this.path+".");return}if(gl.includes(n)||gl.includes(t.objectIndex)||gl.includes(s)||gl.includes(r)){lt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){lt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){lt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){lt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){lt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){lt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){lt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){lt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;lt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){lt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){lt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){lt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};kt.Composite=eu;kt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};kt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};kt.prototype.GetterByBindingType=[kt.prototype._getValue_direct,kt.prototype._getValue_array,kt.prototype._getValue_arrayElement,kt.prototype._getValue_toArray];kt.prototype.SetterByBindingTypeAndVersioning=[[kt.prototype._setValue_direct,kt.prototype._setValue_direct_setNeedsUpdate,kt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_array,kt.prototype._setValue_array_setNeedsUpdate,kt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_arrayElement,kt.prototype._setValue_arrayElement_setNeedsUpdate,kt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_fromArray,kt.prototype._setValue_fromArray_setNeedsUpdate,kt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var X2=new Float32Array(1);var Yd=new Ze,da=class{constructor(e,t,n=0,s=1/0){this.ray=new Es(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new kr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):lt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Yd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Yd),this}intersectObject(e,t=!0,n=[]){return tu(e,this,n,t),n.sort(Kd),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)tu(e[s],this,n,t);return n.sort(Kd),n}};function Kd(i,e){return i.distance-e.distance}function tu(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)tu(r[o],e,t,!0)}}var nu=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function Fu(i,e,t,n){let s=Jg(n);switch(t){case Mu:return i*e;case Jl:return i*e/s.components*s.byteLength;case jl:return i*e/s.components*s.byteLength;case Ds:return i*e*2/s.components*s.byteLength;case Ql:return i*e*2/s.components*s.byteLength;case bu:return i*e*3/s.components*s.byteLength;case si:return i*e*4/s.components*s.byteLength;case ec:return i*e*4/s.components*s.byteLength;case ya:case _a:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ma:case ba:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case nc:case sc:return Math.max(i,16)*Math.max(e,8)/4;case tc:case ic:return Math.max(i,8)*Math.max(e,8)/2;case rc:case oc:case lc:case cc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ac:case Sa:case hc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case uc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case fc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case dc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case pc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case mc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case gc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case vc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case xc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case yc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case _c:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Mc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case bc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Sc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case wc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ec:case Tc:case Ac:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Rc:case Cc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case wa:case Pc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Jg(i){switch(i){case ii:case vu:return{byteLength:1,components:1};case oo:case xu:case Kt:return{byteLength:2,components:1};case Zl:case $l:return{byteLength:2,components:4};case hi:case Kl:case En:return{byteLength:4,components:1};case yu:case _u:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ot("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function sm(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Qg(i){let e=new WeakMap;function t(l,c){let h=l.array,u=l.usage,f=h.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,h,u),l.onUploadCallback();let m;if(h instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=i.HALF_FLOAT;else if(h instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=i.SHORT;else if(h instanceof Uint32Array)m=i.UNSIGNED_INT;else if(h instanceof Int32Array)m=i.INT;else if(h instanceof Int8Array)m=i.BYTE;else if(h instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,c,h){let u=c.array,f=c.updateRanges;if(i.bindBuffer(h,l),f.length===0)i.bufferSubData(h,0,u);else{f.sort(s);let d=0;for(let m=1;m<f.length;m++){let v=f[d],p=f[m];p.start<=v.start+v.count+1?v.count=Math.max(v.count,p.start+p.count-v.start):(++d,f[d]=p)}f.length=d+1;for(let m=0,v=f.length;m<v;m++){let p=f[m];i.bufferSubData(h,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var ev=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,tv=`#ifdef USE_ALPHAHASH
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
#endif`,nv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,iv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,sv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,rv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ov=`#ifdef USE_AOMAP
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
#endif`,av=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,lv=`#ifdef USE_BATCHING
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
#endif`,cv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,hv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,uv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,fv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,dv=`#ifdef USE_IRIDESCENCE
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
#endif`,pv=`#ifdef USE_BUMPMAP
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
#endif`,mv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,gv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,vv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,xv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,yv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,_v=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Mv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,bv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Sv=`#define PI 3.141592653589793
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
} // validated`,wv=`vec3 transformedNormal = objectNormal;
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
#endif`,Ev=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Tv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Av=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Rv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Cv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Pv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Iv=`#ifdef USE_ENVMAP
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
#endif`,Lv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Nv=`#ifdef USE_ENVMAP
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
#endif`,Dv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Uv=`#ifdef USE_ENVMAP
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
#endif`,Fv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ov=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,zv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Bv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,kv=`#ifdef USE_GRADIENTMAP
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
}`,Hv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Gv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Vv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Wv=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,qv=`#ifdef USE_ANISOTROPY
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
#endif`,Xv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Yv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Kv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Zv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$v=`PhysicalMaterial material;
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
#endif`,Jv=`uniform sampler2D dfgLUT;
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
}`,jv=`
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
#endif`,Qv=`#if defined( RE_IndirectDiffuse )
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
#endif`,ex=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,tx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,nx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ix=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ox=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ax=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,lx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,cx=`#if defined( USE_POINTS_UV )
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
#endif`,hx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ux=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,fx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,dx=`#if defined( USE_MORPHCOLORS )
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
#endif`,px=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mx=`#ifdef USE_MORPHTARGETS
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
#endif`,gx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,xx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,yx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_x=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,bx=`#ifdef USE_NORMALMAP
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
#endif`,Sx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,wx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ex=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Tx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ax=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Rx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Cx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Px=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ix=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Lx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Nx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Dx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ux=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Fx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ox=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,zx=`float getShadowMask() {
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
}`,Bx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,kx=`#ifdef USE_SKINNING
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
#endif`,Hx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Gx=`#ifdef USE_SKINNING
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
#endif`,Vx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Wx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,qx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Xx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Yx=`#ifdef USE_TRANSMISSION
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
#endif`,Kx=`#ifdef USE_TRANSMISSION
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
#endif`,Zx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$x=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Qx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,e1=`uniform sampler2D t2D;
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
}`,t1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,n1=`uniform float backgroundBlurriness;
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
}`,i1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,s1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,r1=`#include <common>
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
}`,o1=`#if DEPTH_PACKING == 3200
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
}`,a1=`#define DISTANCE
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
}`,l1=`#define DISTANCE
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
}`,c1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,h1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,u1=`uniform float scale;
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
}`,f1=`uniform vec3 diffuse;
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
}`,d1=`#include <common>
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
}`,p1=`uniform vec3 diffuse;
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
}`,m1=`#define LAMBERT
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
}`,g1=`#define LAMBERT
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
}`,v1=`#define MATCAP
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
}`,x1=`#define MATCAP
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
}`,y1=`#define NORMAL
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
}`,_1=`#define NORMAL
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
}`,M1=`#define PHONG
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
}`,b1=`#define PHONG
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
}`,S1=`#define STANDARD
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
}`,w1=`#define STANDARD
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
}`,E1=`#define TOON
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
}`,T1=`#define TOON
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
}`,A1=`uniform float size;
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
}`,R1=`uniform vec3 diffuse;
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
}`,C1=`#include <common>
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
}`,P1=`uniform vec3 color;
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
}`,I1=`uniform float rotation;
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
}`,L1=`uniform vec3 diffuse;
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
}`,xt={alphahash_fragment:ev,alphahash_pars_fragment:tv,alphamap_fragment:nv,alphamap_pars_fragment:iv,alphatest_fragment:sv,alphatest_pars_fragment:rv,aomap_fragment:ov,aomap_pars_fragment:av,batching_pars_vertex:lv,batching_vertex:cv,begin_vertex:hv,beginnormal_vertex:uv,bsdfs:fv,iridescence_fragment:dv,bumpmap_pars_fragment:pv,clipping_planes_fragment:mv,clipping_planes_pars_fragment:gv,clipping_planes_pars_vertex:vv,clipping_planes_vertex:xv,color_fragment:yv,color_pars_fragment:_v,color_pars_vertex:Mv,color_vertex:bv,common:Sv,defaultnormal_vertex:wv,displacementmap_pars_vertex:Ev,displacementmap_vertex:Tv,emissivemap_fragment:Av,emissivemap_pars_fragment:Rv,colorspace_fragment:Cv,colorspace_pars_fragment:Pv,envmap_fragment:Iv,envmap_common_pars_fragment:Lv,envmap_pars_fragment:Nv,envmap_pars_vertex:Dv,envmap_physical_pars_fragment:qv,envmap_vertex:Uv,fog_vertex:Fv,fog_pars_vertex:Ov,fog_fragment:zv,fog_pars_fragment:Bv,gradientmap_pars_fragment:kv,lightmap_pars_fragment:Hv,lights_lambert_fragment:Gv,lights_lambert_pars_fragment:Vv,lights_pars_begin:Wv,lights_toon_fragment:Xv,lights_toon_pars_fragment:Yv,lights_phong_fragment:Kv,lights_phong_pars_fragment:Zv,lights_physical_fragment:$v,lights_physical_pars_fragment:Jv,lights_fragment_begin:jv,lights_fragment_maps:Qv,lights_fragment_end:ex,lightprobes_pars_fragment:tx,logdepthbuf_fragment:nx,logdepthbuf_pars_fragment:ix,logdepthbuf_pars_vertex:sx,logdepthbuf_vertex:rx,map_fragment:ox,map_pars_fragment:ax,map_particle_fragment:lx,map_particle_pars_fragment:cx,metalnessmap_fragment:hx,metalnessmap_pars_fragment:ux,morphinstance_vertex:fx,morphcolor_vertex:dx,morphnormal_vertex:px,morphtarget_pars_vertex:mx,morphtarget_vertex:gx,normal_fragment_begin:vx,normal_fragment_maps:xx,normal_pars_fragment:yx,normal_pars_vertex:_x,normal_vertex:Mx,normalmap_pars_fragment:bx,clearcoat_normal_fragment_begin:Sx,clearcoat_normal_fragment_maps:wx,clearcoat_pars_fragment:Ex,iridescence_pars_fragment:Tx,opaque_fragment:Ax,packing:Rx,premultiplied_alpha_fragment:Cx,project_vertex:Px,dithering_fragment:Ix,dithering_pars_fragment:Lx,roughnessmap_fragment:Nx,roughnessmap_pars_fragment:Dx,shadowmap_pars_fragment:Ux,shadowmap_pars_vertex:Fx,shadowmap_vertex:Ox,shadowmask_pars_fragment:zx,skinbase_vertex:Bx,skinning_pars_vertex:kx,skinning_vertex:Hx,skinnormal_vertex:Gx,specularmap_fragment:Vx,specularmap_pars_fragment:Wx,tonemapping_fragment:qx,tonemapping_pars_fragment:Xx,transmission_fragment:Yx,transmission_pars_fragment:Kx,uv_pars_fragment:Zx,uv_pars_vertex:$x,uv_vertex:Jx,worldpos_vertex:jx,background_vert:Qx,background_frag:e1,backgroundCube_vert:t1,backgroundCube_frag:n1,cube_vert:i1,cube_frag:s1,depth_vert:r1,depth_frag:o1,distance_vert:a1,distance_frag:l1,equirect_vert:c1,equirect_frag:h1,linedashed_vert:u1,linedashed_frag:f1,meshbasic_vert:d1,meshbasic_frag:p1,meshlambert_vert:m1,meshlambert_frag:g1,meshmatcap_vert:v1,meshmatcap_frag:x1,meshnormal_vert:y1,meshnormal_frag:_1,meshphong_vert:M1,meshphong_frag:b1,meshphysical_vert:S1,meshphysical_frag:w1,meshtoon_vert:E1,meshtoon_frag:T1,points_vert:A1,points_frag:R1,shadow_vert:C1,shadow_frag:P1,sprite_vert:I1,sprite_frag:L1},dr=class extends Zt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Zo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new pn(5,5,5),r=new Ct({name:"CubemapFromEquirect",uniforms:fr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ln,blending:cr});r.uniforms.tEquirect.value=t;let o=new et(s,r),a=t.minFilter;return t.minFilter===ni&&(t.minFilter=bt),new Is(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Fc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Is(1,10,null),this._boxMesh=new et(new pn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===ps||e.mapping===Ns?(this._cubemapMaterial===null&&(this._cubemapMaterial=zp(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Op(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Op(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Oc(i,e,t){return new dr(i,{minFilter:ni,generateMipmaps:e,type:Kt,colorSpace:Wn,depthBuffer:t})}function ho(i,e,t){return new Ct({name:i,uniforms:e,vertexShader:xt.cube_vert,fragmentShader:t,side:Ln,blending:cr,depthTest:!1,depthWrite:!1})}function Op(i){return ho(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function zp(i){return ho(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var N1=256,Bp=256,D1=512,Bu=class{constructor(e){this._cubeMapGenerator=new Fc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Ta(6/r),16),N1),a=Math.min(2*o,Bp),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Oc(o,!1,!1),n.texture.minFilter=bt);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=U1());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/a),f.sourceSize.value=a,f.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===ps||e.mapping===Ns?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Ta(s),Bp),D1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Oc(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function U1(){return ho("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Je={common:{diffuse:{value:new Ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ct}},envmap:{envMap:{value:null},envMapRotation:{value:new ct},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ct}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ct}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ct},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ct},normalScale:{value:new we(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ct},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ct}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ct}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ct}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ve(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0},uvTransform:{value:new ct}},sprite:{diffuse:{value:new Ve(16777215)},opacity:{value:1},center:{value:new we(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}}},Zi={basic:{uniforms:kn([Je.common,Je.specularmap,Je.envmap,Je.aomap,Je.lightmap,Je.fog]),vertexShader:xt.meshbasic_vert,fragmentShader:xt.meshbasic_frag},lambert:{uniforms:kn([Je.common,Je.specularmap,Je.envmap,Je.aomap,Je.lightmap,Je.emissivemap,Je.bumpmap,Je.normalmap,Je.displacementmap,Je.fog,Je.lights,{emissive:{value:new Ve(0)},envMapIntensity:{value:1}}]),vertexShader:xt.meshlambert_vert,fragmentShader:xt.meshlambert_frag},phong:{uniforms:kn([Je.common,Je.specularmap,Je.envmap,Je.aomap,Je.lightmap,Je.emissivemap,Je.bumpmap,Je.normalmap,Je.displacementmap,Je.fog,Je.lights,{emissive:{value:new Ve(0)},specular:{value:new Ve(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:xt.meshphong_vert,fragmentShader:xt.meshphong_frag},standard:{uniforms:kn([Je.common,Je.envmap,Je.aomap,Je.lightmap,Je.emissivemap,Je.bumpmap,Je.normalmap,Je.displacementmap,Je.roughnessmap,Je.metalnessmap,Je.fog,Je.lights,{emissive:{value:new Ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag},toon:{uniforms:kn([Je.common,Je.aomap,Je.lightmap,Je.emissivemap,Je.bumpmap,Je.normalmap,Je.displacementmap,Je.gradientmap,Je.fog,Je.lights,{emissive:{value:new Ve(0)}}]),vertexShader:xt.meshtoon_vert,fragmentShader:xt.meshtoon_frag},matcap:{uniforms:kn([Je.common,Je.bumpmap,Je.normalmap,Je.displacementmap,Je.fog,{matcap:{value:null}}]),vertexShader:xt.meshmatcap_vert,fragmentShader:xt.meshmatcap_frag},points:{uniforms:kn([Je.points,Je.fog]),vertexShader:xt.points_vert,fragmentShader:xt.points_frag},dashed:{uniforms:kn([Je.common,Je.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xt.linedashed_vert,fragmentShader:xt.linedashed_frag},depth:{uniforms:kn([Je.common,Je.displacementmap]),vertexShader:xt.depth_vert,fragmentShader:xt.depth_frag},normal:{uniforms:kn([Je.common,Je.bumpmap,Je.normalmap,Je.displacementmap,{opacity:{value:1}}]),vertexShader:xt.meshnormal_vert,fragmentShader:xt.meshnormal_frag},sprite:{uniforms:kn([Je.sprite,Je.fog]),vertexShader:xt.sprite_vert,fragmentShader:xt.sprite_frag},background:{uniforms:{uvTransform:{value:new ct},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xt.background_vert,fragmentShader:xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ct}},vertexShader:xt.backgroundCube_vert,fragmentShader:xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xt.cube_vert,fragmentShader:xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xt.equirect_vert,fragmentShader:xt.equirect_frag},distance:{uniforms:kn([Je.common,Je.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xt.distance_vert,fragmentShader:xt.distance_frag},shadow:{uniforms:kn([Je.lights,Je.fog,{color:{value:new Ve(0)},opacity:{value:1}}]),vertexShader:xt.shadow_vert,fragmentShader:xt.shadow_frag}};Zi.physical={uniforms:kn([Zi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ct},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ct},clearcoatNormalScale:{value:new we(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ct},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ct},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ct},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ct},sheen:{value:0},sheenColor:{value:new Ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ct},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ct},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ct},transmissionSamplerSize:{value:new we},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ct},attenuationDistance:{value:0},attenuationColor:{value:new Ve(0)},specularColor:{value:new Ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ct},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ct},anisotropyVector:{value:new we},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ct}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag};var Dc={r:0,b:0,g:0},F1=new Ze,rm=new ct;rm.set(-1,0,0,0,1,0,0,0,1);function O1(i,e,t,n,s,r){let o=new Ve(0),a=s===!0?0:1,l,c,h=null,u=0,f=null,d=new WeakMap,m=null;function v(w){let S=w.isScene===!0?w.background:null;if(S&&S.isTexture){let x=S.mapping;(x===ps||x===Ns||x===ga||x===va)&&w.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=p(w):S=e.get(S)}return S}function p(w){let S=w.background,x=d.get(w);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},d.set(w,x));let M=w.backgroundBlurriness;if(x.texture!==S||x.version!==S.pmremVersion||x.blurriness!==M){let I=S.image;if(!(I&&(S.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;m===null&&(m=new Bu(i)),x.renderTarget=m.fromTexture(S,M,x.renderTarget),x.texture!==S&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),S.addEventListener("dispose",x.onTextureDispose),x.texture=S),x.version=S.pmremVersion,x.blurriness=M}return x.renderTarget.texture}function g(w){let S=!1,x=v(w);x===null?_(o,a):x&&x.isColor&&(_(x,1),S=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(w,S){let x=v(S);x&&x.isCubeTexture?(c===void 0&&(c=new et(new pn(1,1,1),new Ct({name:"BackgroundCubeMaterial",uniforms:fr(Zi.backgroundCube.uniforms),vertexShader:Zi.backgroundCube.vertexShader,fragmentShader:Zi.backgroundCube.fragmentShader,side:Ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,I,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(F1.makeRotationFromEuler(S.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(rm),c.material.toneMapped=Et.getTransfer(x.colorSpace)!==zt,(h!==x||u!==x.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,f=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new et(new $t(2,2),new Ct({name:"BackgroundMaterial",uniforms:fr(Zi.background.uniforms),vertexShader:Zi.background.vertexShader,fragmentShader:Zi.background.fragmentShader,side:Xi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=Et.getTransfer(x.colorSpace)!==zt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,u=x.version,f=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function _(w,S){w.getRGB(Dc,Nu(i)),t.buffers.color.setClear(Dc.r,Dc.g,Dc.b,S,r)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return o},setClearColor:function(w,S=1){o.set(w),a=S,_(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(w){a=w,_(o,a)},render:g,addToRenderList:y,dispose:b}}function z1(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(z,U,B,Z,se){let te=!1,j=u(z,Z,B,U);r!==j&&(r=j,c(r.object)),te=d(z,Z,B,se),te&&m(z,Z,B,se),se!==null&&e.update(se,i.ELEMENT_ARRAY_BUFFER),(te||o)&&(o=!1,b(z,U,B,Z),se!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(se).buffer))}function l(){return i.createVertexArray()}function c(z){return i.bindVertexArray(z)}function h(z){return i.deleteVertexArray(z)}function u(z,U,B,Z){let se=Z.wireframe===!0,te=n[U.id];te===void 0&&(te={},n[U.id]=te);let j=z.isInstancedMesh===!0?z.id:0,ae=te[j];ae===void 0&&(ae={},te[j]=ae);let re=ae[B.id];re===void 0&&(re={},ae[B.id]=re);let de=re[se];return de===void 0&&(de=f(l()),re[se]=de),de}function f(z){let U=[],B=[],Z=[];for(let se=0;se<t;se++)U[se]=0,B[se]=0,Z[se]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:B,attributeDivisors:Z,object:z,attributes:{},index:null}}function d(z,U,B,Z){let se=r.attributes,te=U.attributes,j=0,ae=B.getAttributes();for(let re in ae)if(ae[re].location>=0){let Ie=se[re],Me=te[re];if(Me===void 0&&(re==="instanceMatrix"&&z.instanceMatrix&&(Me=z.instanceMatrix),re==="instanceColor"&&z.instanceColor&&(Me=z.instanceColor)),Ie===void 0||Ie.attribute!==Me||Me&&Ie.data!==Me.data)return!0;j++}return r.attributesNum!==j||r.index!==Z}function m(z,U,B,Z){let se={},te=U.attributes,j=0,ae=B.getAttributes();for(let re in ae)if(ae[re].location>=0){let Ie=te[re];Ie===void 0&&(re==="instanceMatrix"&&z.instanceMatrix&&(Ie=z.instanceMatrix),re==="instanceColor"&&z.instanceColor&&(Ie=z.instanceColor));let Me={};Me.attribute=Ie,Ie&&Ie.data&&(Me.data=Ie.data),se[re]=Me,j++}r.attributes=se,r.attributesNum=j,r.index=Z}function v(){let z=r.newAttributes;for(let U=0,B=z.length;U<B;U++)z[U]=0}function p(z){g(z,0)}function g(z,U){let B=r.newAttributes,Z=r.enabledAttributes,se=r.attributeDivisors;B[z]=1,Z[z]===0&&(i.enableVertexAttribArray(z),Z[z]=1),se[z]!==U&&(i.vertexAttribDivisor(z,U),se[z]=U)}function y(){let z=r.newAttributes,U=r.enabledAttributes;for(let B=0,Z=U.length;B<Z;B++)U[B]!==z[B]&&(i.disableVertexAttribArray(B),U[B]=0)}function _(z,U,B,Z,se,te,j){j===!0?i.vertexAttribIPointer(z,U,B,se,te):i.vertexAttribPointer(z,U,B,Z,se,te)}function b(z,U,B,Z){v();let se=Z.attributes,te=B.getAttributes(),j=U.defaultAttributeValues;for(let ae in te){let re=te[ae];if(re.location>=0){let de=se[ae];if(de===void 0&&(ae==="instanceMatrix"&&z.instanceMatrix&&(de=z.instanceMatrix),ae==="instanceColor"&&z.instanceColor&&(de=z.instanceColor)),de!==void 0){let Ie=de.normalized,Me=de.itemSize,ke=e.get(de);if(ke===void 0)continue;let ie=ke.buffer,xe=ke.type,Fe=ke.bytesPerElement,H=xe===i.INT||xe===i.UNSIGNED_INT||de.gpuType===Kl;if(de.isInterleavedBufferAttribute){let J=de.data,he=J.isInterleavedBuffer===!0?J.stride:J.itemSize,pe=de.offset;if(J.isInstancedInterleavedBuffer||J.isInstancedBufferAttribute){for(let P=0;P<re.locationSize;P++)g(re.location+P,J.meshPerAttribute);z.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let P=0;P<re.locationSize;P++)p(re.location+P);i.bindBuffer(i.ARRAY_BUFFER,ie);for(let P=0;P<re.locationSize;P++)_(re.location+P,Me/re.locationSize,xe,Ie,he*Fe,(pe+Me/re.locationSize*P)*Fe,H)}else{if(de.isInstancedBufferAttribute){for(let J=0;J<re.locationSize;J++)g(re.location+J,de.meshPerAttribute);z.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let J=0;J<re.locationSize;J++)p(re.location+J);i.bindBuffer(i.ARRAY_BUFFER,ie);for(let J=0;J<re.locationSize;J++)_(re.location+J,Me/re.locationSize,xe,Ie,Me*Fe,Me/re.locationSize*J*Fe,H)}}else if(j!==void 0){let Ie=j[ae];if(Ie!==void 0)switch(Ie.length){case 2:i.vertexAttrib2fv(re.location,Ie);break;case 3:i.vertexAttrib3fv(re.location,Ie);break;case 4:i.vertexAttrib4fv(re.location,Ie);break;default:i.vertexAttrib1fv(re.location,Ie)}}}}y()}function w(){I();for(let z in n){let U=n[z];for(let B in U){let Z=U[B];for(let se in Z){let te=Z[se];for(let j in te)h(te[j].object),delete te[j];delete Z[se]}}delete n[z]}}function S(z){if(n[z.id]===void 0)return;let U=n[z.id];for(let B in U){let Z=U[B];for(let se in Z){let te=Z[se];for(let j in te)h(te[j].object),delete te[j];delete Z[se]}}delete n[z.id]}function x(z){for(let U in n){let B=n[U];for(let Z in B){let se=B[Z];if(se[z.id]===void 0)continue;let te=se[z.id];for(let j in te)h(te[j].object),delete te[j];delete se[z.id]}}}function M(z){for(let U in n){let B=n[U],Z=z.isInstancedMesh===!0?z.id:0,se=B[Z];if(se!==void 0){for(let te in se){let j=se[te];for(let ae in j)h(j[ae].object),delete j[ae];delete se[te]}delete B[Z],Object.keys(B).length===0&&delete n[U]}}}function I(){A(),o=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:A,dispose:w,releaseStatesOfGeometry:S,releaseStatesOfObject:M,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:p,disableUnusedAttributes:y}}function B1(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function k1(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==si&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let M=x===Kt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==ii&&x!==En&&!M&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(ot("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&ot("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&ot("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:b,maxSamples:w,samples:S}}function H1(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Ai,a=new ct,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let m=u.clippingPlanes,v=u.clipIntersection,p=u.clipShadows,g=i.get(u);if(!s||m===null||m.length===0||r&&!p)r?h(null):c();else{let y=r?0:n,_=y*4,b=g.clippingState||null;l.value=b,b=h(m,f,_,d);for(let w=0;w!==_;++w)b[w]=t[w];g.clippingState=b,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,m){let v=u!==null?u.length:0,p=null;if(v!==0){if(p=l.value,m!==!0||p===null){let g=d+v*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(p===null||p.length<g)&&(p=new Float32Array(g));for(let _=0,b=d;_!==v;++_,b+=4)o.copy(u[_]).applyMatrix4(y,a),o.normal.toArray(p,b),p[b+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,p}}var kp=256,G1=3,V1=20,om=256,am=16,W1=3,q1=new G,X1=new Ve,co=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Fc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=q1}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,m=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(X1));let p=new Is(n,s,h);return p.position.copy(a),p.update(l,e),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=m,e.background=v,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(kp,Ta(e))}_fromTexture(e,t){e.mapping===ps||e.mapping===Ns?this._setSize(e.image.length===0?kp:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Oc(e,!1,!1),n=Math.log2(e)-G1;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Oc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Y1(),this._integrationMaterial=K1());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/am);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-W1)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(om*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Z1());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function Y1(){return ho("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${om}u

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
	`)}function K1(){return ho("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:am}},`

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
	`)}function Z1(){return ho("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${V1}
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
	`)}function $1(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===ga||d===va)if(e.has(f)){let m=e.get(f).texture;return a(m,f.mapping)}else{let m=f.image;if(m&&m.height>0){let v=new dr(m.height);return v.fromEquirectangularTexture(i,f),e.set(f,v),f.addEventListener("dispose",c),a(v.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,m=d===ga||d===va,v=d===ps||d===Ns;if(m||v){let p=t.get(f),g=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new co(i)),p=m?n.fromEquirectangular(f,p):n.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,t.set(f,p),p.texture;if(p!==void 0)return p.texture;{let y=f.image;return m&&y&&y.height>0||v&&y&&l(y)?(n===null&&(n=new co(i)),p=m?n.fromEquirectangular(f):n.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,t.set(f,p),f.addEventListener("dispose",h),p.texture):null}}}return f}function a(f,d){return d===ga?f.mapping=ps:d===va&&(f.mapping=Ns),f}function l(f){let d=0,m=6;for(let v=0;v<m;v++)f[v]!==void 0&&d++;return d===m}function c(f){let d=f.target;d.removeEventListener("dispose",c);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function J1(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&pi("WebGLRenderer: "+n+" extension not supported."),s}}}function j1(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function a(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(let p in m.attributes)e.remove(m.attributes[p]);m.removeEventListener("dispose",a),delete s[m.id],o.unregister(m);let v=r.get(m);v&&(e.remove(v),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,v){return s[v.id]!==void 0||(v.addEventListener("dispose",a),s[v.id]=new WeakRef(v),o.register(v,v.id,v),t.memory.geometries++),v}function h(m){let v=m.attributes;for(let p in v)e.update(v[p],i.ARRAY_BUFFER)}function u(m){let v=m.index,p=m.attributes.position,g=0;if(p===void 0)return;let y=v!==null?v.count:p.count-1,_=p.count>=65535?nr:tr,b=new _(Math.ceil(y/3)*6,1),w=b.array;if(v!==null){let x=v.array;g=v.version;for(let M=0,I=0;M<y;M+=3){let A=x[M+0],z=x[M+1],U=x[M+2];w[I++]=A,w[I++]=z,w[I++]=z,w[I++]=U,w[I++]=U,w[I++]=A}}else{g=p.version;for(let x=0,M=0;x<y;x+=3){let I=x+0,A=x+1,z=x+2;w[M++]=I,w[M++]=A,w[M++]=A,w[M++]=z,w[M++]=z,w[M++]=I}}b.version=g;let S=r.get(m);S&&e.remove(S),r.set(m,b)}function f(m){let v=r.get(m);if(v){let p=m.index;p!==null&&v.version<p.version&&u(m)}else u(m);return r.get(m)}function d(){for(let m in s){let v=s[m].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function Q1(i,e,t){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*o),t.update(f,n,1)}function c(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*o,d),t.update(f,n,d))}function h(u,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let v=0;for(let p=0;p<d;p++)v+=f[p];t.update(v,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function ey(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:lt("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function ty(i,e,t){let n=new WeakMap,s=new gt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let I=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",I)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],_=0;d===!0&&(_=1),m===!0&&(_=2),v===!0&&(_=3);let b=a.attributes.position.count*_,w=1;b>e.maxTextureSize&&(w=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let S=new Float32Array(b*w*4*u),x=new Ho(S,b,w,u);x.type=En,x.needsUpdate=!0;let M=_*4;for(let A=0;A<u;A++){let z=p[A],U=g[A],B=y[A],Z=b*w*4*A;for(let se=0;se<z.count;se++){let te=se*M;d===!0&&(s.fromBufferAttribute(z,se),S[Z+te+0]=s.x,S[Z+te+1]=s.y,S[Z+te+2]=s.z,S[Z+te+3]=0),m===!0&&(s.fromBufferAttribute(U,se),S[Z+te+4]=s.x,S[Z+te+5]=s.y,S[Z+te+6]=s.z,S[Z+te+7]=0),v===!0&&(s.fromBufferAttribute(B,se),S[Z+te+8]=s.x,S[Z+te+9]=s.y,S[Z+te+10]=s.z,S[Z+te+11]=B.itemSize===4?s.w:1)}}f={count:u,texture:x,size:new we(b,w)},n.set(a,f),a.addEventListener("dispose",I)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let m=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function ny(i,e,t,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,f=e.get(c,u);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var iy={[cu]:"LINEAR_TONE_MAPPING",[hu]:"REINHARD_TONE_MAPPING",[uu]:"CINEON_TONE_MAPPING",[fu]:"ACES_FILMIC_TONE_MAPPING",[pu]:"AGX_TONE_MAPPING",[mu]:"NEUTRAL_TONE_MAPPING",[du]:"CUSTOM_TONE_MAPPING"};function sy(i,e,t,n,s,r){let o=new Zt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new _t;h.setAttribute("position",new Mt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Mt([0,2,0,0,2,0],2));let u=new Fl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new et(h,u),d=new Ii(-1,1,1,-1,0,1),m=null,v=null,p=!1,g,y=null,_=[],b=!1,w=performance.now();this.setSize=function(S,x){o.setSize(S,x),a!==null&&a.setSize(S,x),l!==null&&l.setSize(S,x);for(let M=0;M<_.length;M++){let I=_[M];I.setSize&&I.setSize(S,x)}},this.setEffects=function(S){_=S,b=_.length>0&&_[0].isRenderPass===!0;let x=o.width,M=o.height;_.length>0&&a===null&&(a=new Zt(x,M,{type:Kt,depthBuffer:!1,stencilBuffer:!1}),l=new Zt(x,M,{type:Kt,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&_.some(A=>A.needsDepthTexture===!0);I!==(o.depthTexture!==null)&&(I===!0&&c===null&&(c=new Ci(x,M),r===!0&&(c.format=Yi,c.type=ur)),o.dispose(),o.depthTexture=I?c:null,o.resolveDepthBuffer=I,o.storeMultisampledDepthBuffer=I);for(let A=0;A<_.length;A++){let z=_[A];z.setSize&&z.setSize(x,M),I&&z.needsDepthTexture===!0&&z.setDepthTexture&&z.setDepthTexture(c)}},this.begin=function(S,x){if(p||S.toneMapping===xi&&_.length===0)return!1;if(y=x,x!==null){let M=x.width,I=x.height;(o.width!==M||o.height!==I)&&this.setSize(M,I)}return b===!1&&S.setRenderTarget(o),g=S.toneMapping,S.toneMapping=xi,!0},this.hasRenderPass=function(){return b},this.end=function(S){S.toneMapping=g,p=!0;let x=performance.now(),M=(x-w)/1e3;w=x;let I=o,A=a;for(let z=0;z<_.length;z++){let U=_[z];U.enabled!==!1&&(U.render(S,A,I,M),U.needsSwap!==!1&&(I=A,A=A===a?l:a))}if(m!==S.outputColorSpace||v!==S.toneMapping){m=S.outputColorSpace,v=S.toneMapping,u.defines={},Et.getTransfer(m)===zt&&(u.defines.SRGB_TRANSFER="");let z=iy[v];z&&(u.defines[z]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=I.texture,S.setRenderTarget(y),S.render(f,d),y=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var lm=new gn,cm=new Ci(1,1),hm=new $o(1),um=new Ho,fm=new er,dm=new Zo,Hp=[],Gp=[],Vp=new Float32Array(16),Wp=new Float32Array(9),qp=new Float32Array(4);function uo(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Hp[s];if(r===void 0&&(r=new Float32Array(s),Hp[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function vn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function xn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Bc(i,e){let t=Gp[e];t===void 0&&(t=new Int32Array(e),Gp[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function ry(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function oy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vn(t,e))return;i.uniform2fv(this.addr,e),xn(t,e)}}function ay(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(vn(t,e))return;i.uniform3fv(this.addr,e),xn(t,e)}}function ly(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vn(t,e))return;i.uniform4fv(this.addr,e),xn(t,e)}}function cy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(vn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),xn(t,e)}else{if(vn(t,n))return;qp.set(n),i.uniformMatrix2fv(this.addr,!1,qp),xn(t,n)}}function hy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(vn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),xn(t,e)}else{if(vn(t,n))return;Wp.set(n),i.uniformMatrix3fv(this.addr,!1,Wp),xn(t,n)}}function uy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(vn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),xn(t,e)}else{if(vn(t,n))return;Vp.set(n),i.uniformMatrix4fv(this.addr,!1,Vp),xn(t,n)}}function fy(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function dy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vn(t,e))return;i.uniform2iv(this.addr,e),xn(t,e)}}function py(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vn(t,e))return;i.uniform3iv(this.addr,e),xn(t,e)}}function my(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vn(t,e))return;i.uniform4iv(this.addr,e),xn(t,e)}}function gy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function vy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vn(t,e))return;i.uniform2uiv(this.addr,e),xn(t,e)}}function xy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vn(t,e))return;i.uniform3uiv(this.addr,e),xn(t,e)}}function yy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vn(t,e))return;i.uniform4uiv(this.addr,e),xn(t,e)}}function kc(i){return i.version===0&&(i.compareFunction=Tu,i.needsUpdate=!0),i}function _y(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=kc(cm):r=lm,t.setTexture2D(e||r,s)}function My(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||fm,s)}function by(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=kc(hm):r=dm,t.setTextureCube(e||r,s)}function Sy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||um,s)}function wy(i){switch(i){case 5126:return ry;case 35664:return oy;case 35665:return ay;case 35666:return ly;case 35674:return cy;case 35675:return hy;case 35676:return uy;case 5124:case 35670:return fy;case 35667:case 35671:return dy;case 35668:case 35672:return py;case 35669:case 35673:return my;case 5125:return gy;case 36294:return vy;case 36295:return xy;case 36296:return yy;case 35678:case 36198:case 36298:case 36306:case 35682:return _y;case 35679:case 36299:case 36307:return My;case 35680:case 36300:case 36308:case 36293:return by;case 36289:case 36303:case 36311:case 36292:return Sy}}function Ey(i,e){i.uniform1fv(this.addr,e)}function Ty(i,e){let t=uo(e,this.size,2);i.uniform2fv(this.addr,t)}function Ay(i,e){let t=uo(e,this.size,3);i.uniform3fv(this.addr,t)}function Ry(i,e){let t=uo(e,this.size,4);i.uniform4fv(this.addr,t)}function Cy(i,e){let t=uo(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Py(i,e){let t=uo(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Iy(i,e){let t=uo(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Ly(i,e){i.uniform1iv(this.addr,e)}function Ny(i,e){i.uniform2iv(this.addr,e)}function Dy(i,e){i.uniform3iv(this.addr,e)}function Uy(i,e){i.uniform4iv(this.addr,e)}function Fy(i,e){i.uniform1uiv(this.addr,e)}function Oy(i,e){i.uniform2uiv(this.addr,e)}function zy(i,e){i.uniform3uiv(this.addr,e)}function By(i,e){i.uniform4uiv(this.addr,e)}function ky(i,e,t){let n=this.cache,s=e.length,r=Bc(t,s);vn(n,r)||(i.uniform1iv(this.addr,r),xn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=kc(cm):o=lm;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function Hy(i,e,t){let n=this.cache,s=e.length,r=Bc(t,s);vn(n,r)||(i.uniform1iv(this.addr,r),xn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||fm,r[o])}function Gy(i,e,t){let n=this.cache,s=e.length,r=Bc(t,s);vn(n,r)||(i.uniform1iv(this.addr,r),xn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=kc(hm):o=dm;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function Vy(i,e,t){let n=this.cache,s=e.length,r=Bc(t,s);vn(n,r)||(i.uniform1iv(this.addr,r),xn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||um,r[o])}function Wy(i){switch(i){case 5126:return Ey;case 35664:return Ty;case 35665:return Ay;case 35666:return Ry;case 35674:return Cy;case 35675:return Py;case 35676:return Iy;case 5124:case 35670:return Ly;case 35667:case 35671:return Ny;case 35668:case 35672:return Dy;case 35669:case 35673:return Uy;case 5125:return Fy;case 36294:return Oy;case 36295:return zy;case 36296:return By;case 35678:case 36198:case 36298:case 36306:case 35682:return ky;case 35679:case 36299:case 36307:return Hy;case 35680:case 36300:case 36308:case 36293:return Gy;case 36289:case 36303:case 36311:case 36292:return Vy}}var ku=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=wy(t.type)}},Hu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Wy(t.type)}},Gu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Ou=/(\w+)(\])?(\[|\.)?/g;function Xp(i,e){i.seq.push(e),i.map[e.id]=e}function qy(i,e,t){let n=i.name,s=n.length;for(Ou.lastIndex=0;;){let r=Ou.exec(n),o=Ou.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Xp(t,c===void 0?new ku(a,i,e):new Hu(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new Gu(a),Xp(t,u)),t=u}}}var lo=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);qy(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Yp(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Xy=37297,Yy=0;function Ky(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Kp=new ct;function Zy(i){Et._getMatrix(Kp,Et.workingColorSpace,i);let e=`mat3( ${Kp.elements.map(t=>t.toFixed(4))} )`;switch(Et.getTransfer(i)){case Bo:return[e,"LinearTransferOETF"];case zt:return[e,"sRGBTransferOETF"];default:return ot("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Zp(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Ky(i.getShaderSource(e),a)}else return r}function $y(i,e){let t=Zy(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Jy={[cu]:"Linear",[hu]:"Reinhard",[uu]:"Cineon",[fu]:"ACESFilmic",[pu]:"AgX",[mu]:"Neutral",[du]:"Custom"};function jy(i,e){let t=Jy[e];return t===void 0?(ot("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Uc=new G;function Qy(){Et.getLuminanceCoefficients(Uc);let i=Uc.x.toFixed(4),e=Uc.y.toFixed(4),t=Uc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function e_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ra).join(`
`)}function t_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function n_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Ra(i){return i!==""}function $p(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Jp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var i_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Vu(i){return i.replace(i_,s_)}function s_(i,e){let t=xt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Vu(t)}var r_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function jp(i){return i.replace(r_,o_)}function o_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Qp(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var a_={[Ls]:"SHADOWMAP_TYPE_PCF",[eo]:"SHADOWMAP_TYPE_VSM"};function l_(i){return a_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var c_={[Ns]:"ENVMAP_MODE_REFRACTION"};function h_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":c_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var u_={[lu]:"ENVMAP_BLENDING_MULTIPLY",[dp]:"ENVMAP_BLENDING_MIX",[pp]:"ENVMAP_BLENDING_ADD"};function f_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":u_[i.combine]||"ENVMAP_BLENDING_NONE"}function d_(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=l_(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=h_(t),u=f_(t),f=e_(t),d=t_(r),m=s.createProgram(),v,p,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Ra).join(`
`),v.length>0&&(v+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Ra).join(`
`),p.length>0&&(p+=`
`)):(v=[Qp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ra).join(`
`),p=[Qp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==xi?"#define TONE_MAPPING":"",t.toneMapping!==xi?xt.tonemapping_pars_fragment:"",t.toneMapping!==xi?jy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",xt.colorspace_pars_fragment,$y("linearToOutputTexel",t.outputColorSpace),Qy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ra).join(`
`)),o=Vu(o),o=$p(o,t),o=Jp(o,t),a=Vu(a),a=$p(a,t),a=Jp(a,t),o=jp(o),a=jp(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,p=["#define varying in",t.glslVersion===Ru?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ru?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=g+v+o,_=g+p+a,b=Yp(s,s.VERTEX_SHADER,y),w=Yp(s,s.FRAGMENT_SHADER,_);s.attachShader(m,b),s.attachShader(m,w),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function S(A){if(i.debug.checkShaderErrors){let z=s.getProgramInfoLog(m)||"",U=s.getShaderInfoLog(b)||"",B=s.getShaderInfoLog(w)||"",Z=z.trim(),se=U.trim(),te=B.trim(),j=!0,ae=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(j=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,b,w);else{let re=Zp(s,b,"vertex"),de=Zp(s,w,"fragment");lt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+Z+`
`+re+`
`+de)}else Z!==""?ot("WebGLProgram: Program Info Log:",Z):(se===""||te==="")&&(ae=!1);ae&&(A.diagnostics={runnable:j,programLog:Z,vertexShader:{log:se,prefix:v},fragmentShader:{log:te,prefix:p}})}s.deleteShader(b),s.deleteShader(w),x=new lo(s,m),M=n_(s,m)}let x;this.getUniforms=function(){return x===void 0&&S(this),x};let M;this.getAttributes=function(){return M===void 0&&S(this),M};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(m,Xy)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Yy++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=w,this}var p_=0,Wu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new qu(e),t.set(e,n)),n}},qu=class{constructor(e){this.id=p_++,this.code=e,this.usedTimes=0}};function m_(i){return i===Ds||i===Sa||i===wa}function g_(i,e,t,n,s,r){let o=new kr,a=new Wu,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function m(x,M,I,A,z,U){let B=A.fog,Z=z.geometry,se=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?A.environment:null,te=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,j=e.get(x.envMap||se,te),ae=f[x.type],re=n.precision;x.precision!==null&&(re=n.getMaxPrecision(x.precision),re!==x.precision&&ot("WebGLProgram.getParameters:",x.precision,"not supported, using",re,"instead."));let de=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Ie=de!==void 0?de.length:0,Me=0;Z.morphAttributes.position!==void 0&&(Me=1),Z.morphAttributes.normal!==void 0&&(Me=2),Z.morphAttributes.color!==void 0&&(Me=3);let ke,ie,xe,Fe;if(ae){let qe=Zi[ae];ke=qe.vertexShader,ie=qe.fragmentShader}else{ke=x.vertexShader,ie=x.fragmentShader;let qe=a.getVertexShaderStage(x),vt=a.getFragmentShaderStage(x);a.update(x,qe,vt),xe=qe.id,Fe=vt.id}let H=i.getRenderTarget(),J=i.state.buffers.depth.getReversed(),he=z.isInstancedMesh===!0,pe=z.isBatchedMesh===!0,P=!!x.map,X=!!x.matcap,Y=!!j,C=Y&&j.isPMREMTexture===!0,k=!!x.aoMap,W=!!x.lightMap,F=!!x.bumpMap&&x.wireframe===!1,N=!!x.normalMap,O=!!x.displacementMap,K=!!x.emissiveMap,Q=!!x.metalnessMap,ve=!!x.roughnessMap,Oe=x.anisotropy>0,L=x.clearcoat>0,Te=x.diffuseRoughness>0,me=x.dispersion>0,le=x.retroreflectivity>0,oe=x.iridescence>0,De=x.sheen>0,Pe=x.transmission>0,ye=Oe&&!!x.anisotropyMap,R=L&&!!x.clearcoatMap,E=L&&!!x.clearcoatNormalMap,ee=L&&!!x.clearcoatRoughnessMap,Ae=Te&&!!x.diffuseRoughnessMap,_e=oe&&!!x.iridescenceMap,He=oe&&!!x.iridescenceThicknessMap,Ge=De&&!!x.sheenColorMap,be=De&&!!x.sheenRoughnessMap,q=!!x.specularMap,Re=!!x.specularColorMap,Ce=!!x.specularIntensityMap,D=Pe&&!!x.transmissionMap,V=Pe&&!!x.thicknessMap,ne=!!x.gradientMap,Se=!!x.alphaMap,Ue=x.alphaTest>0,ze=!!x.alphaHash,Xe=!!x.extensions,Ee=xi;x.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(Ee=i.toneMapping);let rt=C?j.isCompressedCubeTexture?j.image[0].mipmaps:j.mipmaps:null,je={shaderID:ae,shaderType:x.type,shaderName:x.name,vertexShader:ke,fragmentShader:ie,defines:x.defines,customVertexShaderID:xe,customFragmentShaderID:Fe,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:re,batching:pe,batchingColor:pe&&z._colorsTexture!==null,instancing:he,instancingColor:he&&z.instanceColor!==null,instancingMorph:he&&z.morphTexture!==null,outputColorSpace:H===null?i.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:Et.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:P,matcap:X,envMap:Y,envMapMode:Y&&j.mapping,envMapPMREM:C,envMapMaxLod:C?rt.length-1:null,envMapSize:C?rt[0].width:null,aoMap:k,lightMap:W,bumpMap:F,normalMap:N,displacementMap:O,emissiveMap:K,normalMapObjectSpace:N&&x.normalMapType===xp,normalMapTangentSpace:N&&x.normalMapType===Ic,packedNormalMap:N&&x.normalMapType===Ic&&m_(x.normalMap.format),metalnessMap:Q,roughnessMap:ve,anisotropy:Oe,anisotropyMap:ye,clearcoat:L,clearcoatMap:R,clearcoatNormalMap:E,clearcoatRoughnessMap:ee,diffuseRoughness:Te,diffuseRoughnessMap:Ae,dispersion:me,retroreflection:le,iridescence:oe,iridescenceMap:_e,iridescenceThicknessMap:He,sheen:De,sheenColorMap:Ge,sheenRoughnessMap:be,specularMap:q,specularColorMap:Re,specularIntensityMap:Ce,transmission:Pe,transmissionMap:D,thicknessMap:V,gradientMap:ne,opaque:x.transparent===!1&&x.blending===to&&x.alphaToCoverage===!1,alphaMap:Se,alphaTest:Ue,alphaHash:ze,combine:x.combine,mapUv:P&&d(x.map.channel),aoMapUv:k&&d(x.aoMap.channel),lightMapUv:W&&d(x.lightMap.channel),bumpMapUv:F&&d(x.bumpMap.channel),normalMapUv:N&&d(x.normalMap.channel),displacementMapUv:O&&d(x.displacementMap.channel),emissiveMapUv:K&&d(x.emissiveMap.channel),metalnessMapUv:Q&&d(x.metalnessMap.channel),roughnessMapUv:ve&&d(x.roughnessMap.channel),anisotropyMapUv:ye&&d(x.anisotropyMap.channel),clearcoatMapUv:R&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:E&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ee&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ae&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:_e&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:He&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:Ge&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:be&&d(x.sheenRoughnessMap.channel),specularMapUv:q&&d(x.specularMap.channel),specularColorMapUv:Re&&d(x.specularColorMap.channel),specularIntensityMapUv:Ce&&d(x.specularIntensityMap.channel),transmissionMapUv:D&&d(x.transmissionMap.channel),thicknessMapUv:V&&d(x.thicknessMap.channel),alphaMapUv:Se&&d(x.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(N||Oe),vertexNormals:!!Z.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!Z.attributes.uv&&(P||Se),fog:!!B,useFog:x.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||Z.attributes.normal===void 0&&N===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:J,skinning:z.isSkinnedMesh===!0,hasPositionAttribute:Z.attributes.position!==void 0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:Ie,morphTextureStride:Me,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:U.filter(qe=>qe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ee,decodeVideoTexture:P&&x.map.isVideoTexture===!0&&Et.getTransfer(x.map.colorSpace)===zt,decodeVideoTextureEmissive:K&&x.emissiveMap.isVideoTexture===!0&&Et.getTransfer(x.emissiveMap.colorSpace)===zt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===vi,flipSided:x.side===Ln,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Xe&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xe&&x.extensions.multiDraw===!0||pe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return je.vertexUv1s=l.has(1),je.vertexUv2s=l.has(2),je.vertexUv3s=l.has(3),l.clear(),je}function v(x){let M=[];if(x.shaderID?M.push(x.shaderID):(M.push(x.customVertexShaderID),M.push(x.customFragmentShaderID)),x.defines!==void 0)for(let I in x.defines)M.push(I),M.push(x.defines[I]);return x.isRawShaderMaterial===!1&&(p(M,x),g(M,x)),M.push(x.customProgramCacheKey),M.join()}function p(x,M){x.push(M.precision),x.push(M.outputColorSpace),x.push(M.envMapMode),x.push(M.envMapPMREM),x.push(M.envMapMaxLod),x.push(M.envMapSize),x.push(M.mapUv),x.push(M.alphaMapUv),x.push(M.lightMapUv),x.push(M.aoMapUv),x.push(M.bumpMapUv),x.push(M.normalMapUv),x.push(M.displacementMapUv),x.push(M.emissiveMapUv),x.push(M.metalnessMapUv),x.push(M.roughnessMapUv),x.push(M.anisotropyMapUv),x.push(M.clearcoatMapUv),x.push(M.clearcoatNormalMapUv),x.push(M.clearcoatRoughnessMapUv),x.push(M.diffuseRoughnessMapUv),x.push(M.iridescenceMapUv),x.push(M.iridescenceThicknessMapUv),x.push(M.sheenColorMapUv),x.push(M.sheenRoughnessMapUv),x.push(M.specularMapUv),x.push(M.specularColorMapUv),x.push(M.specularIntensityMapUv),x.push(M.transmissionMapUv),x.push(M.thicknessMapUv),x.push(M.combine),x.push(M.fogExp2),x.push(M.sizeAttenuation),x.push(M.morphTargetsCount),x.push(M.numSunLights),x.push(M.numDirLights),x.push(M.numPointLights),x.push(M.numSpotLights),x.push(M.numSpotLightMaps),x.push(M.numHemiLights),x.push(M.numRectAreaLights),x.push(M.numSunLightShadows),x.push(M.numDirLightShadows),x.push(M.numPointLightShadows),x.push(M.numSpotLightShadows),x.push(M.numSpotLightShadowsWithMaps),x.push(M.numLightProbeGrids),x.push(M.shadowMapType),x.push(M.toneMapping),x.push(M.numClippingPlanes),x.push(M.numClipIntersection),x.push(M.depthPacking)}function g(x,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function y(x){let M=f[x.type],I;if(M){let A=Zi[M];I=Dp.clone(A.uniforms)}else I=x.uniforms;return I}function _(x,M){let I=h.get(M);return I!==void 0?++I.usedTimes:(I=new d_(i,M,x,s),c.push(I),h.set(M,I)),I}function b(x){if(--x.usedTimes===0){let M=c.indexOf(x);c[M]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function w(x){a.remove(x)}function S(){a.dispose()}return{getParameters:m,getProgramCacheKey:v,getUniforms:y,acquireProgram:_,releaseProgram:b,releaseShaderCache:w,programs:c,dispose:S}}function v_(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function x_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function em(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function tm(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,m,v,p,g){let y=i[e];return y===void 0?(y={id:f.id,object:f,geometry:d,material:m,materialVariant:o(f),groupOrder:v,renderOrder:f.renderOrder,z:p,group:g},i[e]=y):(y.id=f.id,y.object=f,y.geometry=d,y.material=m,y.materialVariant=o(f),y.groupOrder=v,y.renderOrder=f.renderOrder,y.z=p,y.group=g),e++,y}function l(f,d,m,v,p,g,y){y.reversedDepth===!0&&(p=-p);let _=a(f,d,m,v,p,g);m.transmission>0?n.push(_):m.transparent===!0?s.push(_):t.push(_)}function c(f,d,m,v,p,g){let y=a(f,d,m,v,p,g);m.transmission>0?n.unshift(y):m.transparent===!0?s.unshift(y):t.unshift(y)}function h(f,d){t.length>1&&t.sort(f||x_),n.length>1&&n.sort(d||em),s.length>1&&s.sort(d||em)}function u(){for(let f=e,d=i.length;f<d;f++){let m=i[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function y_(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new tm,i.set(n,[o])):s>=r.length?(o=new tm,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function __(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new G,color:new Ve};break;case"SpotLight":t={position:new G,direction:new G,color:new Ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new G,color:new Ve,distance:0,decay:0};break;case"HemisphereLight":t={direction:new G,skyColor:new Ve,groundColor:new Ve};break;case"RectAreaLight":t={color:new Ve,position:new G,halfWidth:new G,halfHeight:new G};break}return i[e.id]=t,t}}}function M_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var b_=0;function S_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function w_(i){let e=new __,t=M_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new G,r=new Ze,o=new Ze;function a(c){let h=0,u=0,f=0,d=0,m=0,v=0,p=0,g=0,y=0,_=0,b=0,w=0,S=0,x=0,M=0,I=0;c.sort(S_);for(let z=0,U=c.length;z<U;z++){let B=c[z],Z=B.color,se=B.intensity,te=B.distance,j=null;if(B.shadow&&B.shadow.map&&(B.shadow.map.texture.format===Ds?j=B.shadow.map.texture:j=B.shadow.map.depthTexture||B.shadow.map.texture),B.isAmbientLight)h+=Z.r*se,u+=Z.g*se,f+=Z.b*se;else if(B.isSunLight){let ae=e.get(B);if(ae.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let re=B.shadow,de=t.get(B);de.shadowIntensity=re.intensity,de.shadowBias=re.bias,de.shadowNormalBias=re.normalBias,de.shadowRadius=re.radius,de.shadowMapSize.copy(re.mapSize).multiply(re.getFrameExtents()),n.sunShadow[m]=de,n.sunShadowMap[m]=j;let Ie=re.getViewportCount();for(let Me=0;Me<Ie;Me++)n.sunShadowMatrix[v+Me]=re.getMatrix(Me),n.sunShadowCascade[v+Me]=re._cascadeData[Me];v+=Ie,m++}n.sun[d]=ae,d++}else if(B.isDirectionalLight){let ae=e.get(B);if(ae.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let re=B.shadow,de=t.get(B);de.shadowIntensity=re.intensity,de.shadowBias=re.bias,de.shadowNormalBias=re.normalBias,de.shadowRadius=re.radius,de.shadowMapSize=re.mapSize,n.directionalShadow[p]=de,n.directionalShadowMap[p]=j,n.directionalShadowMatrix[p]=B.shadow.matrix,w++}n.directional[p]=ae,p++}else if(B.isSpotLight){let ae=e.get(B);ae.position.setFromMatrixPosition(B.matrixWorld),ae.color.copy(Z).multiplyScalar(se),ae.distance=te,ae.coneCos=Math.cos(B.angle),ae.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),ae.decay=B.decay,n.spot[y]=ae;let re=B.shadow;if(B.map&&(n.spotLightMap[M]=B.map,M++,re.updateMatrices(B),B.castShadow&&I++),n.spotLightMatrix[y]=re.matrix,B.castShadow){let de=t.get(B);de.shadowIntensity=re.intensity,de.shadowBias=re.bias,de.shadowNormalBias=re.normalBias,de.shadowRadius=re.radius,de.shadowMapSize=re.mapSize,n.spotShadow[y]=de,n.spotShadowMap[y]=j,x++}y++}else if(B.isRectAreaLight){let ae=e.get(B);ae.color.copy(Z).multiplyScalar(se),ae.halfWidth.set(B.width*.5,0,0),ae.halfHeight.set(0,B.height*.5,0),n.rectArea[_]=ae,_++}else if(B.isPointLight){let ae=e.get(B);if(ae.color.copy(B.color).multiplyScalar(B.intensity),ae.distance=B.distance,ae.decay=B.decay,B.castShadow){let re=B.shadow,de=t.get(B);de.shadowIntensity=re.intensity,de.shadowBias=re.bias,de.shadowNormalBias=re.normalBias,de.shadowRadius=re.radius,de.shadowMapSize=re.mapSize,de.shadowCameraNear=re.camera.near,de.shadowCameraFar=re.camera.far,n.pointShadow[g]=de,n.pointShadowMap[g]=j,n.pointShadowMatrix[g]=B.shadow.matrix,S++}n.point[g]=ae,g++}else if(B.isHemisphereLight){let ae=e.get(B);ae.skyColor.copy(B.color).multiplyScalar(se),ae.groundColor.copy(B.groundColor).multiplyScalar(se),n.hemi[b]=ae,b++}}_>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Je.LTC_FLOAT_1,n.rectAreaLTC2=Je.LTC_FLOAT_2):(n.rectAreaLTC1=Je.LTC_HALF_1,n.rectAreaLTC2=Je.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let A=n.hash;(A.sunLength!==d||A.directionalLength!==p||A.pointLength!==g||A.spotLength!==y||A.rectAreaLength!==_||A.hemiLength!==b||A.numSunShadows!==m||A.numDirectionalShadows!==w||A.numPointShadows!==S||A.numSpotShadows!==x||A.numSpotMaps!==M)&&(n.sun.length=d,n.directional.length=p,n.spot.length=y,n.rectArea.length=_,n.point.length=g,n.hemi.length=b,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+M-I,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=I,A.sunLength=d,A.directionalLength=p,A.pointLength=g,A.spotLength=y,A.rectAreaLength=_,A.hemiLength=b,A.numSunShadows=m,A.numDirectionalShadows=w,A.numPointShadows=S,A.numSpotShadows=x,A.numSpotMaps=M,n.version=b_++)}function l(c,h){let u=0,f=0,d=0,m=0,v=0,p=0,g=h.matrixWorldInverse;for(let y=0,_=c.length;y<_;y++){let b=c[y];if(b.isSunLight){let w=n.sun[u];w.direction.setFromMatrixPosition(b.matrixWorld),w.direction.transformDirection(g),u++}else if(b.isDirectionalLight){let w=n.directional[f];w.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),f++}else if(b.isSpotLight){let w=n.spot[m];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),m++}else if(b.isRectAreaLight){let w=n.rectArea[v];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(g),o.identity(),r.copy(b.matrixWorld),r.premultiply(g),o.extractRotation(r),w.halfWidth.set(b.width*.5,0,0),w.halfHeight.set(0,b.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),v++}else if(b.isPointLight){let w=n.point[d];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(g),d++}else if(b.isHemisphereLight){let w=n.hemi[p];w.direction.setFromMatrixPosition(b.matrixWorld),w.direction.transformDirection(g),p++}}}return{setup:a,setupView:l,state:n}}function nm(i){let e=new w_(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):t.push(u)}function a(u){n.push(u)}function l(){e.setup(t),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function E_(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new nm(i),e.set(s,[a])):r>=o.length?(a=new nm(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var T_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,A_=`uniform sampler2D shadow_pass;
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
}`,R_=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],C_=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],im=new Ze,Aa=new G,zu=new G;function P_(i,e,t){let n=new Ts,s=new we,r=new we,o=new gt,a=new Ol,l=new zl,c={},h=t.maxTextureSize,u={[Xi]:Ln,[Ln]:Xi,[vi]:vi},f=new Ct({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new we},radius:{value:4}},vertexShader:T_,fragmentShader:A_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new _t;m.setAttribute("position",new ht(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new et(m,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ls;let g=this.type;this.render=function(S,x,M){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;this.type===Jd&&(ot("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ls);let I=i.getRenderTarget(),A=i.getActiveCubeFace(),z=i.getActiveMipmapLevel(),U=i.state;U.setBlending(cr),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let B=g!==this.type;B&&x.traverse(function(Z){Z.material&&(Array.isArray(Z.material)?Z.material.forEach(se=>se.needsUpdate=!0):Z.material.needsUpdate=!0)});for(let Z=0,se=S.length;Z<se;Z++){let te=S[Z],j=te.shadow;if(j===void 0){ot("WebGLShadowMap:",te,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;s.copy(j.mapSize);let ae=j.getFrameExtents();s.multiply(ae),r.copy(j.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ae.x),s.x=r.x*ae.x,j.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ae.y),s.y=r.y*ae.y,j.mapSize.y=r.y));let re=i.state.buffers.depth.getReversed();if(j.camera._reversedDepth=re,j.map===null||B===!0){if(j.map!==null&&(j.map.depthTexture!==null&&(j.map.depthTexture.dispose(),j.map.depthTexture=null),j.map.dispose()),this.type===eo){if(te.isPointLight){ot("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}j.map=new Zt(s.x,s.y,{format:Ds,type:Kt,minFilter:bt,magFilter:bt,generateMipmaps:!1}),j.map.texture.name=te.name+".shadowMap",j.map.depthTexture=new Ci(s.x,s.y,En),j.map.depthTexture.name=te.name+".shadowMapDepth",j.map.depthTexture.format=mi,j.map.depthTexture.compareFunction=null,j.map.depthTexture.minFilter=Gt,j.map.depthTexture.magFilter=Gt}else te.isPointLight?(j.map=new dr(s.x),j.map.depthTexture=new $o(s.x,hi)):(j.map=new Zt(s.x,s.y),j.map.depthTexture=new Ci(s.x,s.y,hi)),j.map.depthTexture.name=te.name+".shadowMap",j.map.depthTexture.format=mi,this.type===Ls?(j.map.depthTexture.compareFunction=re?Eu:wu,j.map.depthTexture.minFilter=bt,j.map.depthTexture.magFilter=bt):(j.map.depthTexture.compareFunction=null,j.map.depthTexture.minFilter=Gt,j.map.depthTexture.magFilter=Gt);j.camera.updateProjectionMatrix()}j.map.isWebGLCubeRenderTarget!==!0&&(j.map.width!==s.x||j.map.height!==s.y)&&j.map.setSize(s.x,s.y);let de=j.map.isWebGLCubeRenderTarget?6:j.getViewportCount();te.isPointLight!==!0&&j.updateMatrices(te,M);let Ie=(j.camera.layers.mask&4294967294)!==0?j.camera.layers:M.layers;for(let Me=0;Me<de;Me++){let ke=j.getCamera(Me);if(te.isPointLight){let ie=j.camera,xe=j.matrix,Fe=te.distance||ie.far;Fe!==ie.far&&(ie.far=Fe,ie.updateProjectionMatrix()),Aa.setFromMatrixPosition(te.matrixWorld),ie.position.copy(Aa),zu.copy(ie.position),zu.add(R_[Me]),ie.up.copy(C_[Me]),ie.lookAt(zu),ie.updateMatrixWorld(),xe.makeTranslation(-Aa.x,-Aa.y,-Aa.z),im.multiplyMatrices(ie.projectionMatrix,ie.matrixWorldInverse),j._frustum.setFromProjectionMatrix(im,ie.coordinateSystem,ie.reversedDepth)}if(j.map.isWebGLCubeRenderTarget)i.setRenderTarget(j.map,Me),i.clear();else{Me===0&&(i.setRenderTarget(j.map),i.clear());let ie=j.getViewport(Me);o.set(r.x*ie.x,r.y*ie.y,r.x*ie.z,r.y*ie.w),U.viewport(o)}n=j.getFrustum(Me),b(x,M,ke,te,Ie,this.type)}j.isPointLightShadow!==!0&&this.type===eo&&y(j,M),j.needsUpdate=!1}g=this.type,p.needsUpdate=!1,i.setRenderTarget(I,A,z)};function y(S,x){let M=e.update(v);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null?S.mapPass=new Zt(s.x,s.y,{format:Ds,type:Kt}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),f.uniforms.shadow_pass.value=S.map.depthTexture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(x,null,M,f,v,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(x,null,M,d,v,null)}function _(S,x,M,I){let A=null,z=M.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(z!==void 0)A=z;else if(A=M.isPointLight===!0?l:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let U=A.uuid,B=x.uuid,Z=c[U];Z===void 0&&(Z={},c[U]=Z);let se=Z[B];se===void 0&&(se=A.clone(),Z[B]=se,x.addEventListener("dispose",w)),A=se}if(A.visible=x.visible,A.wireframe=x.wireframe,I===eo?A.side=x.shadowSide!==null?x.shadowSide:x.side:A.side=x.shadowSide!==null?x.shadowSide:u[x.side],A.alphaMap=x.alphaMap,A.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,A.map=x.map,A.clipShadows=x.clipShadows,A.clippingPlanes=x.clippingPlanes,A.clipIntersection=x.clipIntersection,A.displacementMap=x.displacementMap,A.displacementScale=x.displacementScale,A.displacementBias=x.displacementBias,A.wireframeLinewidth=x.wireframeLinewidth,A.linewidth=x.linewidth,M.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let U=i.properties.get(A);U.light=M}return A}function b(S,x,M,I,A,z){if(S.visible===!1)return;if(S.layers.test(A)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&z===eo)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,S.matrixWorld);let Z=e.update(S),se=S.material;if(Array.isArray(se)){let te=Z.groups;for(let j=0,ae=te.length;j<ae;j++){let re=te[j],de=se[re.materialIndex];if(de&&de.visible){let Ie=_(S,de,I,z);S.onBeforeShadow(i,S,x,M,Z,Ie,re),i.renderBufferDirect(M,null,Z,Ie,S,re),S.onAfterShadow(i,S,x,M,Z,Ie,re)}}}else if(se.visible){let te=_(S,se,I,z);S.onBeforeShadow(i,S,x,M,Z,te,null),i.renderBufferDirect(M,null,Z,te,S,null),S.onAfterShadow(i,S,x,M,Z,te,null)}}let B=S.children;for(let Z=0,se=B.length;Z<se;Z++)b(B[Z],x,M,I,A,z)}function w(S){S.target.removeEventListener("dispose",w);for(let M in c){let I=c[M],A=S.target.uuid;A in I&&(I[A].dispose(),delete I[A])}}}function I_(i,e){function t(){let D=!1,V=new gt,ne=null,Se=new gt(0,0,0,0);return{setMask:function(Ue){ne!==Ue&&!D&&(i.colorMask(Ue,Ue,Ue,Ue),ne=Ue)},setLocked:function(Ue){D=Ue},setClear:function(Ue,ze,Xe,Ee,rt){rt===!0&&(Ue*=Ee,ze*=Ee,Xe*=Ee),V.set(Ue,ze,Xe,Ee),Se.equals(V)===!1&&(i.clearColor(Ue,ze,Xe,Ee),Se.copy(V))},reset:function(){D=!1,ne=null,Se.set(-1,0,0,0)}}}function n(){let D=!1,V=!1,ne=null,Se=null,Ue=null;return{setReversed:function(ze){if(V!==ze){let Xe=e.get("EXT_clip_control");ze?Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.ZERO_TO_ONE_EXT):Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.NEGATIVE_ONE_TO_ONE_EXT),V=ze;let Ee=Ue;Ue=null,this.setClear(Ee)}},getReversed:function(){return V},setTest:function(ze){ze?J(i.DEPTH_TEST):he(i.DEPTH_TEST)},setMask:function(ze){ne!==ze&&!D&&(i.depthMask(ze),ne=ze)},setFunc:function(ze){if(V&&(ze=Rp[ze]),Se!==ze){switch(ze){case yl:i.depthFunc(i.NEVER);break;case _l:i.depthFunc(i.ALWAYS);break;case Ml:i.depthFunc(i.LESS);break;case ws:i.depthFunc(i.LEQUAL);break;case bl:i.depthFunc(i.EQUAL);break;case Sl:i.depthFunc(i.GEQUAL);break;case wl:i.depthFunc(i.GREATER);break;case El:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Se=ze}},setLocked:function(ze){D=ze},setClear:function(ze){Ue!==ze&&(Ue=ze,V&&(ze=1-ze),i.clearDepth(ze))},reset:function(){D=!1,ne=null,Se=null,Ue=null,V=!1}}}function s(){let D=!1,V=null,ne=null,Se=null,Ue=null,ze=null,Xe=null,Ee=null,rt=null;return{setTest:function(je){D||(je?J(i.STENCIL_TEST):he(i.STENCIL_TEST))},setMask:function(je){V!==je&&!D&&(i.stencilMask(je),V=je)},setFunc:function(je,qe,vt){(ne!==je||Se!==qe||Ue!==vt)&&(i.stencilFunc(je,qe,vt),ne=je,Se=qe,Ue=vt)},setOp:function(je,qe,vt){(ze!==je||Xe!==qe||Ee!==vt)&&(i.stencilOp(je,qe,vt),ze=je,Xe=qe,Ee=vt)},setLocked:function(je){D=je},setClear:function(je){rt!==je&&(i.clearStencil(je),rt=je)},reset:function(){D=!1,V=null,ne=null,Se=null,Ue=null,ze=null,Xe=null,Ee=null,rt=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,m=[],v=null,p=!1,g=null,y=null,_=null,b=null,w=null,S=null,x=null,M=new Ve(0,0,0),I=0,A=!1,z=null,U=null,B=null,Z=null,se=null,te=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,ae=0,re=i.getParameter(i.VERSION);re.indexOf("WebGL")!==-1?(ae=parseFloat(/^WebGL (\d)/.exec(re)[1]),j=ae>=1):re.indexOf("OpenGL ES")!==-1&&(ae=parseFloat(/^OpenGL ES (\d)/.exec(re)[1]),j=ae>=2);let de=null,Ie={},Me=i.getParameter(i.SCISSOR_BOX),ke=i.getParameter(i.VIEWPORT),ie=new gt().fromArray(Me),xe=new gt().fromArray(ke);function Fe(D,V,ne,Se){let Ue=new Uint8Array(4),ze=i.createTexture();i.bindTexture(D,ze),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Xe=0;Xe<ne;Xe++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(V,0,i.RGBA,1,1,Se,0,i.RGBA,i.UNSIGNED_BYTE,Ue):i.texImage2D(V+Xe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ue);return ze}let H={};H[i.TEXTURE_2D]=Fe(i.TEXTURE_2D,i.TEXTURE_2D,1),H[i.TEXTURE_CUBE_MAP]=Fe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),H[i.TEXTURE_2D_ARRAY]=Fe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),H[i.TEXTURE_3D]=Fe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),J(i.DEPTH_TEST),o.setFunc(ws),N(!1),O(iu),J(i.CULL_FACE),W(cr);function J(D){h[D]!==!0&&(i.enable(D),h[D]=!0)}function he(D){h[D]!==!1&&(i.disable(D),h[D]=!1)}function pe(D,V){return D===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===V&&f[i.READ_FRAMEBUFFER]===V?!1:(i.bindFramebuffer(i.FRAMEBUFFER,V),f[i.DRAW_FRAMEBUFFER]=V,f[i.READ_FRAMEBUFFER]=V,!0):f[D]===V?!1:(i.bindFramebuffer(D,V),f[D]=V,!0)}function P(D){return D===i.FRAMEBUFFER&&(D=i.DRAW_FRAMEBUFFER),f[D]||null}function X(D,V){let ne=m,Se=!1;if(D){ne=d.get(V),ne===void 0&&(ne=[],d.set(V,ne));let Ue=D.textures;if(ne.length!==Ue.length||ne[0]!==i.COLOR_ATTACHMENT0){for(let ze=0,Xe=Ue.length;ze<Xe;ze++)ne[ze]=i.COLOR_ATTACHMENT0+ze;ne.length=Ue.length,Se=!0}}else ne[0]!==i.BACK&&(ne[0]=i.BACK,Se=!0);Se&&i.drawBuffers(ne)}function Y(D){return v!==D?(i.useProgram(D),v=D,!0):!1}let C={[hr]:i.FUNC_ADD,[jd]:i.FUNC_SUBTRACT,[Qd]:i.FUNC_REVERSE_SUBTRACT};C[ep]=i.MIN,C[tp]=i.MAX;let k={[ma]:i.ZERO,[no]:i.ONE,[np]:i.SRC_COLOR,[io]:i.SRC_ALPHA,[lp]:i.SRC_ALPHA_SATURATE,[op]:i.DST_COLOR,[sp]:i.DST_ALPHA,[ip]:i.ONE_MINUS_SRC_COLOR,[so]:i.ONE_MINUS_SRC_ALPHA,[ap]:i.ONE_MINUS_DST_COLOR,[rp]:i.ONE_MINUS_DST_ALPHA,[cp]:i.CONSTANT_COLOR,[hp]:i.ONE_MINUS_CONSTANT_COLOR,[up]:i.CONSTANT_ALPHA,[fp]:i.ONE_MINUS_CONSTANT_ALPHA};function W(D,V,ne,Se,Ue,ze,Xe,Ee,rt,je){if(D===cr){p===!0&&(he(i.BLEND),p=!1);return}if(p===!1&&(J(i.BLEND),p=!0),D!==pa){if(D!==g||je!==A){if((y!==hr||w!==hr)&&(i.blendEquation(i.FUNC_ADD),y=hr,w=hr),je)switch(D){case to:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ru:i.blendFunc(i.ONE,i.ONE);break;case ou:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case au:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:lt("WebGLState: Invalid blending: ",D);break}else switch(D){case to:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ru:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ou:lt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case au:lt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:lt("WebGLState: Invalid blending: ",D);break}_=null,b=null,S=null,x=null,M.set(0,0,0),I=0,g=D,A=je}return}Ue=Ue||V,ze=ze||ne,Xe=Xe||Se,(V!==y||Ue!==w)&&(i.blendEquationSeparate(C[V],C[Ue]),y=V,w=Ue),(ne!==_||Se!==b||ze!==S||Xe!==x)&&(i.blendFuncSeparate(k[ne],k[Se],k[ze],k[Xe]),_=ne,b=Se,S=ze,x=Xe),(Ee.equals(M)===!1||rt!==I)&&(i.blendColor(Ee.r,Ee.g,Ee.b,rt),M.copy(Ee),I=rt),g=D,A=!1}function F(D,V){D.side===vi?he(i.CULL_FACE):J(i.CULL_FACE);let ne=D.side===Ln;V&&(ne=!ne),N(ne),D.blending===to&&D.transparent===!1?W(cr):W(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);let Se=D.stencilWrite;a.setTest(Se),Se&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Q(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?J(i.SAMPLE_ALPHA_TO_COVERAGE):he(i.SAMPLE_ALPHA_TO_COVERAGE)}function N(D){z!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),z=D)}function O(D){D!==Zd?(J(i.CULL_FACE),D!==U&&(D===iu?i.cullFace(i.BACK):D===$d?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):he(i.CULL_FACE),U=D}function K(D){D!==B&&(j&&i.lineWidth(D),B=D)}function Q(D,V,ne){D?(J(i.POLYGON_OFFSET_FILL),(Z!==V||se!==ne)&&(Z=V,se=ne,o.getReversed()&&(V=-V,ne=-ne),i.polygonOffset(V,ne))):he(i.POLYGON_OFFSET_FILL)}function ve(D){D?J(i.SCISSOR_TEST):he(i.SCISSOR_TEST)}function Oe(D){D===void 0&&(D=i.TEXTURE0+te-1),de!==D&&(i.activeTexture(D),de=D)}function L(D,V,ne){ne===void 0&&(de===null?ne=i.TEXTURE0+te-1:ne=de);let Se=Ie[ne];Se===void 0&&(Se={type:void 0,texture:void 0},Ie[ne]=Se),(Se.type!==D||Se.texture!==V)&&(de!==ne&&(i.activeTexture(ne),de=ne),i.bindTexture(D,V||H[D]),Se.type=D,Se.texture=V)}function Te(){let D=Ie[de];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function me(){try{i.compressedTexImage2D(...arguments)}catch(D){lt("WebGLState:",D)}}function le(){try{i.compressedTexImage3D(...arguments)}catch(D){lt("WebGLState:",D)}}function oe(){try{i.texSubImage2D(...arguments)}catch(D){lt("WebGLState:",D)}}function De(){try{i.texSubImage3D(...arguments)}catch(D){lt("WebGLState:",D)}}function Pe(){try{i.compressedTexSubImage2D(...arguments)}catch(D){lt("WebGLState:",D)}}function ye(){try{i.compressedTexSubImage3D(...arguments)}catch(D){lt("WebGLState:",D)}}function R(){try{i.texStorage2D(...arguments)}catch(D){lt("WebGLState:",D)}}function E(){try{i.texStorage3D(...arguments)}catch(D){lt("WebGLState:",D)}}function ee(){try{i.texImage2D(...arguments)}catch(D){lt("WebGLState:",D)}}function Ae(){try{i.texImage3D(...arguments)}catch(D){lt("WebGLState:",D)}}function _e(D){return u[D]!==void 0?u[D]:i.getParameter(D)}function He(D,V){u[D]!==V&&(i.pixelStorei(D,V),u[D]=V)}function Ge(D){ie.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),ie.copy(D))}function be(D){xe.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),xe.copy(D))}function q(D,V){let ne=c.get(V);ne===void 0&&(ne=new WeakMap,c.set(V,ne));let Se=ne.get(D);Se===void 0&&(Se=i.getUniformBlockIndex(V,D.name),i.uniformBlockBinding(V,Se,Se),ne.set(D,Se))}function Re(D,V,ne){let Ue=c.get(V).get(D);l[Ue]!==ne&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ue,ne),l[Ue]=ne)}function Ce(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},de=null,Ie={},f={},l={},d=new WeakMap,m=[],v=null,p=!1,g=null,y=null,_=null,b=null,w=null,S=null,x=null,M=new Ve(0,0,0),I=0,A=!1,z=null,U=null,B=null,Z=null,se=null,ie.set(0,0,i.canvas.width,i.canvas.height),xe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:J,disable:he,bindFramebuffer:pe,getBoundFramebuffer:P,drawBuffers:X,useProgram:Y,setBlending:W,setMaterial:F,setFlipSided:N,setCullFace:O,setLineWidth:K,setPolygonOffset:Q,setScissorTest:ve,activeTexture:Oe,bindTexture:L,unbindTexture:Te,compressedTexImage2D:me,compressedTexImage3D:le,texImage2D:ee,texImage3D:Ae,pixelStorei:He,getParameter:_e,updateUBOMapping:q,uniformBlockBinding:Re,texStorage2D:R,texStorage3D:E,texSubImage2D:oe,texSubImage3D:De,compressedTexSubImage2D:Pe,compressedTexSubImage3D:ye,scissor:Ge,viewport:be,reset:Ce}}function L_(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new we,h=new WeakMap,u=new Set,f,d=new WeakMap,m=new Set,v=new FinalizationRegistry(R=>m.delete(R)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,E){return p?new OffscreenCanvas(R,E):Or("canvas")}function y(R,E,ee){let Ae=1,_e=ye(R);if((_e.width>ee||_e.height>ee)&&(Ae=ee/Math.max(_e.width,_e.height)),Ae<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let He=Math.floor(Ae*_e.width),Ge=Math.floor(Ae*_e.height);f===void 0&&(f=g(He,Ge));let be=E?g(He,Ge):f;return be.width=He,be.height=Ge,be.getContext("2d").drawImage(R,0,0,He,Ge),ot("WebGLRenderer: Texture has been resized from ("+_e.width+"x"+_e.height+") to ("+He+"x"+Ge+")."),be}else return"data"in R&&ot("WebGLRenderer: Image in DataTexture is too big ("+_e.width+"x"+_e.height+")."),R;return R}function _(R){return R.type===En&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function b(R){i.generateMipmap(R)}function w(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(R,E,ee,Ae,_e,He=!1){if(R!==null){if(i[R]!==void 0)return i[R];ot("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Ge;Ae&&(Ge=e.get("EXT_texture_norm16"),Ge||ot("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let be=E;if(E===i.RED&&(ee===i.FLOAT&&(be=i.R32F),ee===i.HALF_FLOAT&&(be=i.R16F),ee===i.UNSIGNED_BYTE&&(be=i.R8),ee===i.UNSIGNED_SHORT&&Ge&&(be=Ge.R16_EXT),ee===i.SHORT&&Ge&&(be=Ge.R16_SNORM_EXT)),E===i.RED_INTEGER&&(ee===i.UNSIGNED_BYTE&&(be=i.R8UI),ee===i.UNSIGNED_SHORT&&(be=i.R16UI),ee===i.UNSIGNED_INT&&(be=i.R32UI),ee===i.BYTE&&(be=i.R8I),ee===i.SHORT&&(be=i.R16I),ee===i.INT&&(be=i.R32I)),E===i.RG&&(ee===i.FLOAT&&(be=i.RG32F),ee===i.HALF_FLOAT&&(be=i.RG16F),ee===i.UNSIGNED_BYTE&&(be=i.RG8),ee===i.UNSIGNED_SHORT&&Ge&&(be=Ge.RG16_EXT),ee===i.SHORT&&Ge&&(be=Ge.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(ee===i.UNSIGNED_BYTE&&(be=i.RG8UI),ee===i.UNSIGNED_SHORT&&(be=i.RG16UI),ee===i.UNSIGNED_INT&&(be=i.RG32UI),ee===i.BYTE&&(be=i.RG8I),ee===i.SHORT&&(be=i.RG16I),ee===i.INT&&(be=i.RG32I)),E===i.RGB_INTEGER&&(ee===i.UNSIGNED_BYTE&&(be=i.RGB8UI),ee===i.UNSIGNED_SHORT&&(be=i.RGB16UI),ee===i.UNSIGNED_INT&&(be=i.RGB32UI),ee===i.BYTE&&(be=i.RGB8I),ee===i.SHORT&&(be=i.RGB16I),ee===i.INT&&(be=i.RGB32I)),E===i.RGBA_INTEGER&&(ee===i.UNSIGNED_BYTE&&(be=i.RGBA8UI),ee===i.UNSIGNED_SHORT&&(be=i.RGBA16UI),ee===i.UNSIGNED_INT&&(be=i.RGBA32UI),ee===i.BYTE&&(be=i.RGBA8I),ee===i.SHORT&&(be=i.RGBA16I),ee===i.INT&&(be=i.RGBA32I)),E===i.RGB&&(ee===i.UNSIGNED_SHORT&&Ge&&(be=Ge.RGB16_EXT),ee===i.SHORT&&Ge&&(be=Ge.RGB16_SNORM_EXT),ee===i.UNSIGNED_INT_5_9_9_9_REV&&(be=i.RGB9_E5),ee===i.UNSIGNED_INT_10F_11F_11F_REV&&(be=i.R11F_G11F_B10F)),E===i.RGBA){let q=He?Bo:Et.getTransfer(_e);ee===i.FLOAT&&(be=i.RGBA32F),ee===i.HALF_FLOAT&&(be=i.RGBA16F),ee===i.UNSIGNED_BYTE&&(be=q===zt?i.SRGB8_ALPHA8:i.RGBA8),ee===i.UNSIGNED_SHORT&&Ge&&(be=Ge.RGBA16_EXT),ee===i.SHORT&&Ge&&(be=Ge.RGBA16_SNORM_EXT),ee===i.UNSIGNED_SHORT_4_4_4_4&&(be=i.RGBA4),ee===i.UNSIGNED_SHORT_5_5_5_1&&(be=i.RGB5_A1)}return(be===i.R16F||be===i.R32F||be===i.RG16F||be===i.RG32F||be===i.RGBA16F||be===i.RGBA32F)&&e.get("EXT_color_buffer_float"),be}function x(R,E){let ee;return R?E===null||E===hi||E===ur?ee=i.DEPTH24_STENCIL8:E===En?ee=i.DEPTH32F_STENCIL8:E===oo&&(ee=i.DEPTH24_STENCIL8,ot("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===hi||E===ur?ee=i.DEPTH_COMPONENT24:E===En?ee=i.DEPTH_COMPONENT32F:E===oo&&(ee=i.DEPTH_COMPONENT16),ee}function M(R,E){return _(R)===!0||R.isFramebufferTexture&&R.minFilter!==Gt&&R.minFilter!==bt?Math.log2(Math.max(E.width,E.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?E.mipmaps.length:1}function I(R){let E=new WeakRef(R);n.get(R).__ref=E,m.add(E),v.register(R,E,E)}function A(R){let E=n.get(R).__ref;E!==void 0&&(m.delete(E),v.unregister(E))}function z(R){B(R.target)}function U(R){Z(R.target)}function B(R){R.removeEventListener("dispose",z),A(R),te(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&u.delete(R)}function Z(R){R.removeEventListener("dispose",U),A(R),ae(R)}function se(){for(let R of m){let E=R.deref();E!==void 0&&(E.isRenderTarget===!0?Z(E):B(E))}m.clear(),u.clear()}function te(R){let E=n.get(R);if(E.__webglInit===void 0)return;let ee=R.source,Ae=d.get(ee);if(Ae){let _e=Ae[E.__cacheKey];_e.usedTimes--,_e.usedTimes===0&&j(R),Object.keys(Ae).length===0&&d.delete(ee)}n.remove(R)}function j(R){let E=n.get(R);i.deleteTexture(E.__webglTexture);let ee=R.source,Ae=d.get(ee);delete Ae[E.__cacheKey],o.memory.textures--}function ae(R){let E=n.get(R);E.__depthDisposeCallback&&E.__depthDisposeCallback();let ee=R.depthTexture;if(ee&&ee.renderTarget===R&&B(ee),R.isWebGLCubeRenderTarget)for(let _e=0;_e<6;_e++){if(Array.isArray(E.__webglFramebuffer[_e]))for(let He=0;He<E.__webglFramebuffer[_e].length;He++)i.deleteFramebuffer(E.__webglFramebuffer[_e][He]);else i.deleteFramebuffer(E.__webglFramebuffer[_e]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[_e])}else{if(Array.isArray(E.__webglFramebuffer))for(let _e=0;_e<E.__webglFramebuffer.length;_e++)i.deleteFramebuffer(E.__webglFramebuffer[_e]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let _e=0;_e<E.__webglColorRenderbuffer.length;_e++)E.__webglColorRenderbuffer[_e]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[_e]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let Ae=R.textures;for(let _e=0,He=Ae.length;_e<He;_e++){let Ge=n.get(Ae[_e]);Ge.__webglTexture&&(i.deleteTexture(Ge.__webglTexture),o.memory.textures--),n.remove(Ae[_e])}n.remove(R)}let re=0;function de(){re=0}function Ie(){return re}function Me(R){re=R}function ke(){let R=re;return R>=s.maxTextures&&ot("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),re+=1,R}function ie(R){let E=[];return E.push(R.wrapS),E.push(R.wrapT),E.push(R.wrapR||0),E.push(R.magFilter),E.push(R.minFilter),E.push(R.anisotropy),E.push(R.internalFormat),E.push(R.format),E.push(R.type),E.push(R.generateMipmaps),E.push(R.mipmapsAutoUpdate),E.push(R.premultiplyAlpha),E.push(R.flipY),E.push(R.unpackAlignment),E.push(R.colorSpace),E.join()}function xe(R,E){let ee=n.get(R);if(R.isVideoTexture&&De(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&ee.__version!==R.version){let Ae=R.image;if(Ae===null)ot("WebGLRenderer: Texture marked for update but no image data found.");else if(Ae.complete===!1)ot("WebGLRenderer: Texture marked for update but image is incomplete");else{W(ee,R,E);return}}else R.isExternalTexture&&(ee.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,ee.__webglTexture,i.TEXTURE0+E)}function Fe(R,E){let ee=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&ee.__version!==R.version){W(ee,R,E);return}else R.isExternalTexture&&(ee.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,ee.__webglTexture,i.TEXTURE0+E)}function H(R,E){let ee=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&ee.__version!==R.version){W(ee,R,E);return}t.bindTexture(i.TEXTURE_3D,ee.__webglTexture,i.TEXTURE0+E)}function J(R,E){let ee=n.get(R);if(R.version>0&&ee.__version!==R.version){F(ee,R,E);return}t.bindTexture(i.TEXTURE_CUBE_MAP,ee.__webglTexture,i.TEXTURE0+E)}let he={[wn]:i.REPEAT,[fi]:i.CLAMP_TO_EDGE,[Ur]:i.MIRRORED_REPEAT},pe={[Gt]:i.NEAREST,[ro]:i.NEAREST_MIPMAP_NEAREST,[xa]:i.NEAREST_MIPMAP_LINEAR,[bt]:i.LINEAR,[Yl]:i.LINEAR_MIPMAP_NEAREST,[ni]:i.LINEAR_MIPMAP_LINEAR},P={[_p]:i.NEVER,[Tu]:i.ALWAYS,[Mp]:i.LESS,[wu]:i.LEQUAL,[bp]:i.EQUAL,[Eu]:i.GEQUAL,[Sp]:i.GREATER,[wp]:i.NOTEQUAL};function X(R,E){let ee=E.magFilter,Ae=E.minFilter;if(E.type===En&&E.format!==mi&&E.format!==Yi&&e.has("OES_texture_float_linear")===!1&&((ee!==Gt||Ae!==Gt&&Ae!==ro)&&pi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),ee=Gt,Ae=Ae!==Gt&&Ae!==bt&&E.mipmaps.length>0?ro:Gt),i.texParameteri(R,i.TEXTURE_WRAP_S,he[E.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,he[E.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,he[E.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,pe[ee]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,pe[Ae]),E.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,P[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Gt||E.minFilter!==xa&&E.minFilter!==ni||E.type===En&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let _e=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,_e.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function Y(R,E){let ee=!1;R.__webglInit===void 0&&(R.__webglInit=!0,E.addEventListener("dispose",z),I(E));let Ae=E.source,_e=d.get(Ae);_e===void 0&&(_e={},d.set(Ae,_e));let He=ie(E);if(He!==R.__cacheKey){_e[He]===void 0&&(_e[He]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,ee=!0),_e[He].usedTimes++;let Ge=_e[R.__cacheKey];Ge!==void 0&&(_e[R.__cacheKey].usedTimes--,Ge.usedTimes===0&&j(E)),R.__cacheKey=He,R.__webglTexture=_e[He].texture}return ee}function C(R,E,ee){return Math.floor(Math.floor(R/ee)/E)}function k(R,E,ee,Ae){let He=R.updateRanges;if(He.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,ee,Ae,E.data);else{He.sort((Ce,D)=>Ce.start-D.start);let Ge=0;for(let Ce=1;Ce<He.length;Ce++){let D=He[Ge],V=He[Ce],ne=D.start+D.count,Se=C(V.start,E.width,4),Ue=C(D.start,E.width,4);V.start<=ne+1&&Se===Ue&&C(V.start+V.count-1,E.width,4)===Se?D.count=Math.max(D.count,V.start+V.count-D.start):(++Ge,He[Ge]=V)}He.length=Ge+1;let be=t.getParameter(i.UNPACK_ROW_LENGTH),q=t.getParameter(i.UNPACK_SKIP_PIXELS),Re=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let Ce=0,D=He.length;Ce<D;Ce++){let V=He[Ce],ne=Math.floor(V.start/4),Se=Math.ceil(V.count/4),Ue=ne%E.width,ze=Math.floor(ne/E.width),Xe=Se,Ee=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ue),t.pixelStorei(i.UNPACK_SKIP_ROWS,ze),t.texSubImage2D(i.TEXTURE_2D,0,Ue,ze,Xe,Ee,ee,Ae,E.data)}R.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,be),t.pixelStorei(i.UNPACK_SKIP_PIXELS,q),t.pixelStorei(i.UNPACK_SKIP_ROWS,Re)}}function W(R,E,ee){let Ae=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(Ae=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(Ae=i.TEXTURE_3D);let _e=Y(R,E),He=E.source;t.bindTexture(Ae,R.__webglTexture,i.TEXTURE0+ee);let Ge=n.get(He);if(He.version!==Ge.__version||_e===!0){if(t.activeTexture(i.TEXTURE0+ee),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let Ee=Et.getPrimaries(Et.workingColorSpace),rt=E.colorSpace===Li?null:Et.getPrimaries(E.colorSpace),je=E.colorSpace===Li||Ee===rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,je)}t.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let q=y(E.image,!1,s.maxTextureSize);q=Pe(E,q);let Re=r.convert(E.format,E.colorSpace),Ce=r.convert(E.type),D=S(E.internalFormat,Re,Ce,E.normalized,E.colorSpace,E.isVideoTexture);X(Ae,E);let V,ne=E.mipmaps,Se=E.isVideoTexture!==!0,Ue=Ge.__version===void 0||_e===!0,ze=He.dataReady,Xe=M(E,q);if(E.isDepthTexture)D=x(E.format===Yi,E.type),Ue&&(Se?t.texStorage2D(i.TEXTURE_2D,1,D,q.width,q.height):t.texImage2D(i.TEXTURE_2D,0,D,q.width,q.height,0,Re,Ce,null));else if(E.isDataTexture)if(ne.length>0){Se&&Ue&&t.texStorage2D(i.TEXTURE_2D,Xe,D,ne[0].width,ne[0].height);for(let Ee=0,rt=ne.length;Ee<rt;Ee++)V=ne[Ee],Se?ze&&t.texSubImage2D(i.TEXTURE_2D,Ee,0,0,V.width,V.height,Re,Ce,V.data):t.texImage2D(i.TEXTURE_2D,Ee,D,V.width,V.height,0,Re,Ce,V.data);E.generateMipmaps=!1}else Se?(Ue&&t.texStorage2D(i.TEXTURE_2D,Xe,D,q.width,q.height),ze&&k(E,q,Re,Ce)):t.texImage2D(i.TEXTURE_2D,0,D,q.width,q.height,0,Re,Ce,q.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Se&&Ue&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Xe,D,ne[0].width,ne[0].height,q.depth);for(let Ee=0,rt=ne.length;Ee<rt;Ee++)if(V=ne[Ee],E.format!==si)if(Re!==null)if(Se){if(ze)if(E.layerUpdates.size>0){let je=Fu(V.width,V.height,E.format,E.type);for(let qe of E.layerUpdates){let vt=V.data.subarray(qe*je/V.data.BYTES_PER_ELEMENT,(qe+1)*je/V.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ee,0,0,qe,V.width,V.height,1,Re,vt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ee,0,0,0,V.width,V.height,q.depth,Re,V.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Ee,D,V.width,V.height,q.depth,0,V.data,0,0);else ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Se?ze&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Ee,0,0,0,V.width,V.height,q.depth,Re,Ce,V.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Ee,D,V.width,V.height,q.depth,0,Re,Ce,V.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{Se&&Ue&&t.texStorage2D(i.TEXTURE_2D,Xe,D,ne[0].width,ne[0].height);for(let Ee=0,rt=ne.length;Ee<rt;Ee++)V=ne[Ee],E.format!==si?Re!==null?Se?ze&&t.compressedTexSubImage2D(i.TEXTURE_2D,Ee,0,0,V.width,V.height,Re,V.data):t.compressedTexImage2D(i.TEXTURE_2D,Ee,D,V.width,V.height,0,V.data):ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Se?ze&&t.texSubImage2D(i.TEXTURE_2D,Ee,0,0,V.width,V.height,Re,Ce,V.data):t.texImage2D(i.TEXTURE_2D,Ee,D,V.width,V.height,0,Re,Ce,V.data)}else if(E.isDataArrayTexture)if(Se){if(Ue&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Xe,D,q.width,q.height,q.depth),ze)if(E.layerUpdates.size>0){let Ee=Fu(q.width,q.height,E.format,E.type);for(let rt of E.layerUpdates){let je=q.data.subarray(rt*Ee/q.data.BYTES_PER_ELEMENT,(rt+1)*Ee/q.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,rt,q.width,q.height,1,Re,Ce,je)}E.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,q.width,q.height,q.depth,Re,Ce,q.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,D,q.width,q.height,q.depth,0,Re,Ce,q.data);else if(E.isData3DTexture)Se?(Ue&&t.texStorage3D(i.TEXTURE_3D,Xe,D,q.width,q.height,q.depth),ze&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,q.width,q.height,q.depth,Re,Ce,q.data)):t.texImage3D(i.TEXTURE_3D,0,D,q.width,q.height,q.depth,0,Re,Ce,q.data);else if(E.isFramebufferTexture){if(Ue)if(Se)t.texStorage2D(i.TEXTURE_2D,Xe,D,q.width,q.height);else{let Ee=q.width,rt=q.height;for(let je=0;je<Xe;je++)t.texImage2D(i.TEXTURE_2D,je,D,Ee,rt,0,Re,Ce,null),Ee>>=1,rt>>=1}}else if(E.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let Ee=i.canvas;if(Ee.getAttribute("content")!=="drawable"&&Ee.setAttribute("content","drawable"),q.hasAttribute("drawable")||q.setAttribute("drawable",""),q.parentNode!==Ee){Ee.appendChild(q),u.add(E),Ee.onpaint=vt=>{let qt=vt.changedElements;for(let Rn of u)qt.includes(Rn.image)&&(Rn.needsUpdate=!0)},Ee.requestPaint();return}let rt;try{rt=Ee.getElementImageDefaultSize(q)}catch(vt){if(vt.name!=="InvalidStateError")throw vt;Ee.requestPaint();return}let je=Math.ceil(rt.width),qe=Math.ceil(rt.height);if(je===0||qe===0)return;(Ue||R.__width!==je||R.__height!==qe)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,je,qe,0,i.RGBA,i.UNSIGNED_BYTE,null),R.__width=je,R.__height=qe),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,q,{width:je,height:qe}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ne.length>0){if(Se&&Ue){let Ee=ye(ne[0]);t.texStorage2D(i.TEXTURE_2D,Xe,D,Ee.width,Ee.height)}for(let Ee=0,rt=ne.length;Ee<rt;Ee++)V=ne[Ee],Se?ze&&t.texSubImage2D(i.TEXTURE_2D,Ee,0,0,Re,Ce,V):t.texImage2D(i.TEXTURE_2D,Ee,D,Re,Ce,V);E.generateMipmaps=!1}else if(Se){if(Ue){let Ee=ye(q);t.texStorage2D(i.TEXTURE_2D,Xe,D,Ee.width,Ee.height)}ze&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Re,Ce,q)}else t.texImage2D(i.TEXTURE_2D,0,D,Re,Ce,q);_(E)&&E.mipmapsAutoUpdate===!0&&b(Ae),Ge.__version=He.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function F(R,E,ee){if(E.image.length!==6)return;let Ae=Y(R,E),_e=E.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+ee);let He=n.get(_e);if(_e.version!==He.__version||Ae===!0){t.activeTexture(i.TEXTURE0+ee);let Ge=Et.getPrimaries(Et.workingColorSpace),be=E.colorSpace===Li?null:Et.getPrimaries(E.colorSpace),q=E.colorSpace===Li||Ge===be?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,q);let Re=E.isCompressedTexture||E.image[0].isCompressedTexture,Ce=E.image[0]&&E.image[0].isDataTexture,D=[];for(let qe=0;qe<6;qe++)!Re&&!Ce?D[qe]=y(E.image[qe],!0,s.maxCubemapSize):D[qe]=Ce?E.image[qe].image:E.image[qe],D[qe]=Pe(E,D[qe]);let V=D[0],ne=r.convert(E.format,E.colorSpace),Se=r.convert(E.type),Ue=S(E.internalFormat,ne,Se,E.normalized,E.colorSpace),ze=E.isVideoTexture!==!0,Xe=He.__version===void 0||Ae===!0,Ee=_e.dataReady,rt=M(E,V);X(i.TEXTURE_CUBE_MAP,E);let je;if(E.isDepthTexture){if(Ue=x(E.format===Yi,E.type),Xe)if(ze)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ue,V.width,V.height);else for(let qe=0;qe<6;qe++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+qe,0,Ue,V.width,V.height,0,ne,Se,null)}else if(Re){ze&&Xe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,rt,Ue,V.width,V.height);for(let qe=0;qe<6;qe++){je=D[qe].mipmaps;for(let vt=0;vt<je.length;vt++){let qt=je[vt];E.format!==si?ne!==null?ze?Ee&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+qe,vt,0,0,qt.width,qt.height,ne,qt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+qe,vt,Ue,qt.width,qt.height,0,qt.data):ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ze?Ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+qe,vt,0,0,qt.width,qt.height,ne,Se,qt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+qe,vt,Ue,qt.width,qt.height,0,ne,Se,qt.data)}}}else{if(je=E.mipmaps,ze&&Xe){je.length>0&&rt++;let qe=ye(D[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,rt,Ue,qe.width,qe.height)}for(let qe=0;qe<6;qe++)if(Ce){ze?Ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+qe,0,0,0,D[qe].width,D[qe].height,ne,Se,D[qe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+qe,0,Ue,D[qe].width,D[qe].height,0,ne,Se,D[qe].data);for(let vt=0;vt<je.length;vt++){let Rn=je[vt].image[qe].image;ze?Ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+qe,vt+1,0,0,Rn.width,Rn.height,ne,Se,Rn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+qe,vt+1,Ue,Rn.width,Rn.height,0,ne,Se,Rn.data)}}else{ze?Ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+qe,0,0,0,ne,Se,D[qe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+qe,0,Ue,ne,Se,D[qe]);for(let vt=0;vt<je.length;vt++){let qt=je[vt];ze?Ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+qe,vt+1,0,0,ne,Se,qt.image[qe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+qe,vt+1,Ue,ne,Se,qt.image[qe])}}}_(E)&&E.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),He.__version=_e.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function N(R,E,ee,Ae,_e,He){let Ge=r.convert(ee.format,ee.colorSpace),be=r.convert(ee.type),q=S(ee.internalFormat,Ge,be,ee.normalized,ee.colorSpace),Re=n.get(E),Ce=n.get(ee);if(Ce.__renderTarget=E,!Re.__hasExternalTextures){let D=Math.max(1,E.width>>He),V=Math.max(1,E.height>>He);_e===i.TEXTURE_3D||_e===i.TEXTURE_2D_ARRAY?t.texImage3D(_e,He,q,D,V,E.depth,0,Ge,be,null):t.texImage2D(_e,He,q,D,V,0,Ge,be,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),oe(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ae,_e,Ce.__webglTexture,0,le(E)):(_e===i.TEXTURE_2D||_e>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&_e<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Ae,_e,Ce.__webglTexture,He),t.bindFramebuffer(i.FRAMEBUFFER,null)}function O(R,E,ee){if(i.bindRenderbuffer(i.RENDERBUFFER,R),E.depthBuffer){let Ae=E.depthTexture,_e=Ae&&Ae.isDepthTexture?Ae.type:null,He=x(E.stencilBuffer,_e),Ge=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;oe(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,le(E),He,E.width,E.height):ee?i.renderbufferStorageMultisample(i.RENDERBUFFER,le(E),He,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,He,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ge,i.RENDERBUFFER,R)}else{let Ae=E.textures;for(let _e=0;_e<Ae.length;_e++){let He=Ae[_e],Ge=r.convert(He.format,He.colorSpace),be=r.convert(He.type),q=S(He.internalFormat,Ge,be,He.normalized,He.colorSpace);oe(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,le(E),q,E.width,E.height):ee?i.renderbufferStorageMultisample(i.RENDERBUFFER,le(E),q,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,q,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function K(R,E,ee){let Ae=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let _e=n.get(E.depthTexture);_e.__renderTarget=E;let He=Ae?E.depthTexture.image[0]:E.depthTexture.image;(!_e.__webglTexture||He.width!==E.width||He.height!==E.height)&&(He.width=E.width,He.height=E.height,E.depthTexture.needsUpdate=!0),Ae?J(E.depthTexture,0):xe(E.depthTexture,0);let Ge=_e.__webglTexture,be=le(E),q=Ae?i.TEXTURE_CUBE_MAP_POSITIVE_X+ee:i.TEXTURE_2D,Re=E.depthTexture.format===Yi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===mi)oe(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Re,q,Ge,0,be):i.framebufferTexture2D(i.FRAMEBUFFER,Re,q,Ge,0);else if(E.depthTexture.format===Yi)oe(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Re,q,Ge,0,be):i.framebufferTexture2D(i.FRAMEBUFFER,Re,q,Ge,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Q(R){let E=n.get(R),ee=R.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==R.depthTexture){let Ae=R.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),Ae){let _e=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,Ae.removeEventListener("dispose",_e)};Ae.addEventListener("dispose",_e),E.__depthDisposeCallback=_e}E.__boundDepthTexture=Ae}if(R.depthTexture&&!E.__autoAllocateDepthBuffer)if(ee)for(let Ae=0;Ae<6;Ae++)K(E.__webglFramebuffer[Ae],R,Ae);else R.texture.mipmaps.length>0?K(E.__webglFramebuffer[0],R,0):K(E.__webglFramebuffer,R,0);else if(ee){E.__webglDepthbuffer=[];for(let Ae=0;Ae<6;Ae++)if(t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[Ae]),E.__webglDepthbuffer[Ae]===void 0)E.__webglDepthbuffer[Ae]=i.createRenderbuffer(),O(E.__webglDepthbuffer[Ae],R,!1);else{let _e=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,He=E.__webglDepthbuffer[Ae];i.bindRenderbuffer(i.RENDERBUFFER,He),i.framebufferRenderbuffer(i.FRAMEBUFFER,_e,i.RENDERBUFFER,He)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),O(E.__webglDepthbuffer,R,!1);else{let _e=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,He=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,He),i.framebufferRenderbuffer(i.FRAMEBUFFER,_e,i.RENDERBUFFER,He)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ve(R,E,ee){let Ae=n.get(R);E!==void 0&&N(Ae.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ee!==void 0&&Q(R)}function Oe(R){let E=R.texture,ee=n.get(R),Ae=n.get(E);R.addEventListener("dispose",U),I(R);let _e=R.textures,He=R.isWebGLCubeRenderTarget===!0,Ge=_e.length>1;if(Ge||(Ae.__webglTexture===void 0&&(Ae.__webglTexture=i.createTexture()),Ae.__version=E.version,o.memory.textures++),He){ee.__webglFramebuffer=[];for(let be=0;be<6;be++)if(E.mipmaps.length>0){ee.__webglFramebuffer[be]=[];for(let q=0;q<E.mipmaps.length;q++)ee.__webglFramebuffer[be][q]=i.createFramebuffer()}else ee.__webglFramebuffer[be]=i.createFramebuffer()}else{if(E.mipmaps.length>0){ee.__webglFramebuffer=[];for(let be=0;be<E.mipmaps.length;be++)ee.__webglFramebuffer[be]=i.createFramebuffer()}else ee.__webglFramebuffer=i.createFramebuffer();if(Ge)for(let be=0,q=_e.length;be<q;be++){let Re=n.get(_e[be]);Re.__webglTexture===void 0&&(Re.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&oe(R)===!1){ee.__webglMultisampledFramebuffer=i.createFramebuffer(),ee.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,ee.__webglMultisampledFramebuffer);for(let be=0;be<_e.length;be++){let q=_e[be];ee.__webglColorRenderbuffer[be]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ee.__webglColorRenderbuffer[be]);let Re=r.convert(q.format,q.colorSpace),Ce=r.convert(q.type),D=S(q.internalFormat,Re,Ce,q.normalized,q.colorSpace,R.isXRRenderTarget===!0),V=le(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,V,D,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,ee.__webglColorRenderbuffer[be])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(ee.__webglDepthRenderbuffer=i.createRenderbuffer(),O(ee.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(He){t.bindTexture(i.TEXTURE_CUBE_MAP,Ae.__webglTexture),X(i.TEXTURE_CUBE_MAP,E);for(let be=0;be<6;be++)if(E.mipmaps.length>0)for(let q=0;q<E.mipmaps.length;q++)N(ee.__webglFramebuffer[be][q],R,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+be,q);else N(ee.__webglFramebuffer[be],R,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0);_(E)?b(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(Ge){for(let be=0,q=_e.length;be<q;be++){let Re=_e[be],Ce=n.get(Re),D=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(D=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(D,Ce.__webglTexture),X(D,Re),N(ee.__webglFramebuffer,R,Re,i.COLOR_ATTACHMENT0+be,D,0),_(Re)&&b(D)}t.unbindTexture()}else{let be=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(be=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(be,Ae.__webglTexture),X(be,E),E.mipmaps.length>0)for(let q=0;q<E.mipmaps.length;q++)N(ee.__webglFramebuffer[q],R,E,i.COLOR_ATTACHMENT0,be,q);else N(ee.__webglFramebuffer,R,E,i.COLOR_ATTACHMENT0,be,0);_(E)?b(be):E.mipmaps.length>0&&i.texParameteri(be,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&Q(R)}function L(R){let E=R.textures;for(let ee=0,Ae=E.length;ee<Ae;ee++){let _e=E[ee];if(_(_e)&&_e.mipmapsAutoUpdate===!0){let He=w(R),Ge=n.get(_e).__webglTexture;t.bindTexture(He,Ge),b(He),t.unbindTexture()}}}let Te=[];function me(R){if(R.samples>0){if(oe(R)===!1){let E=R.textures,ee=R.width,Ae=R.height,_e=i.COLOR_BUFFER_BIT,He=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ge=n.get(R),be=E.length>1;if(be)for(let Re=0;Re<E.length;Re++)t.bindFramebuffer(i.FRAMEBUFFER,Ge.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ge.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ge.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ge.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ge.__webglFramebuffer);for(let Re=0;Re<E.length;Re++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(_e|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(_e|=i.STENCIL_BUFFER_BIT)),be){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ge.__webglColorRenderbuffer[Re]);let Ce=n.get(E[Re]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ce,0)}i.blitFramebuffer(0,0,ee,Ae,0,0,ee,Ae,_e,i.NEAREST),l===!0&&(Te.length=0,Te.push(i.COLOR_ATTACHMENT0+Re),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Te.push(He),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Te))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),be)for(let Re=0;Re<E.length;Re++){t.bindFramebuffer(i.FRAMEBUFFER,Ge.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.RENDERBUFFER,Ge.__webglColorRenderbuffer[Re]);let Ce=n.get(E[Re]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ge.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.TEXTURE_2D,Ce,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ge.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let E=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function le(R){return Math.min(s.maxSamples,R.samples)}function oe(R){let E=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function De(R){let E=o.render.frame;h.get(R)!==E&&(h.set(R,E),R.update())}function Pe(R,E){let ee=R.colorSpace,Ae=R.format,_e=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||ee!==Wn&&ee!==Li&&(Et.getTransfer(ee)===zt?(Ae!==si||_e!==ii)&&ot("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):lt("WebGLTextures: Unsupported texture color space:",ee)),E}function ye(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=ke,this.resetTextureUnits=de,this.getTextureUnits=Ie,this.setTextureUnits=Me,this.setTexture2D=xe,this.setTexture2DArray=Fe,this.setTexture3D=H,this.setTextureCube=J,this.rebindTextures=ve,this.setupRenderTarget=Oe,this.updateRenderTargetMipmap=L,this.updateMultisampleRenderTarget=me,this.setupDepthRenderbuffer=Q,this.setupFrameBufferTexture=N,this.useMultisampledRTT=oe,this.dispose=se}function N_(i,e){function t(n,s=Li){let r,o=Et.getTransfer(s);if(n===ii)return i.UNSIGNED_BYTE;if(n===Zl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===$l)return i.UNSIGNED_SHORT_5_5_5_1;if(n===yu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===_u)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===vu)return i.BYTE;if(n===xu)return i.SHORT;if(n===oo)return i.UNSIGNED_SHORT;if(n===Kl)return i.INT;if(n===hi)return i.UNSIGNED_INT;if(n===En)return i.FLOAT;if(n===Kt)return i.HALF_FLOAT;if(n===Mu)return i.ALPHA;if(n===bu)return i.RGB;if(n===si)return i.RGBA;if(n===mi)return i.DEPTH_COMPONENT;if(n===Yi)return i.DEPTH_STENCIL;if(n===Jl)return i.RED;if(n===jl)return i.RED_INTEGER;if(n===Ds)return i.RG;if(n===Ql)return i.RG_INTEGER;if(n===ec)return i.RGBA_INTEGER;if(n===ya||n===_a||n===Ma||n===ba)if(o===zt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ya)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===_a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ya)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===_a)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ma)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ba)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===tc||n===nc||n===ic||n===sc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===tc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===nc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ic)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===sc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===rc||n===oc||n===ac||n===lc||n===cc||n===Sa||n===hc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===rc||n===oc)return o===zt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ac)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===lc)return r.COMPRESSED_R11_EAC;if(n===cc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Sa)return r.COMPRESSED_RG11_EAC;if(n===hc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===uc||n===fc||n===dc||n===pc||n===mc||n===gc||n===vc||n===xc||n===yc||n===_c||n===Mc||n===bc||n===Sc||n===wc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===uc)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===fc)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===dc)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===pc)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===mc)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===gc)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===vc)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===xc)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===yc)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===_c)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Mc)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===bc)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Sc)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===wc)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ec||n===Tc||n===Ac)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ec)return o===zt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Tc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ac)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Rc||n===Cc||n===wa||n===Pc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Rc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Cc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===wa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Pc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ur?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var D_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,U_=`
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

}`,Xu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Jo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ct({vertexShader:D_,fragmentShader:U_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new et(new $t(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Yu=class extends Hi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,m=null,v=typeof XRWebGLBinding<"u",p=new Xu,g={},y=t.getContextAttributes(),_=null,b=null,w=[],S=[],x=new we,M=null,I=null,A=new ln;A.viewport=new gt;let z=new ln;z.viewport=new gt;let U=[A,z],B=new Xl,Z=null,se=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ie){let xe=w[ie];return xe===void 0&&(xe=new Hr,w[ie]=xe),xe.getTargetRaySpace()},this.getControllerGrip=function(ie){let xe=w[ie];return xe===void 0&&(xe=new Hr,w[ie]=xe),xe.getGripSpace()},this.getHand=function(ie){let xe=w[ie];return xe===void 0&&(xe=new Hr,w[ie]=xe),xe.getHandSpace()};function te(ie){let xe=S.indexOf(ie.inputSource);if(xe===-1)return;let Fe=w[xe];Fe!==void 0&&(Fe.update(ie.inputSource,ie.frame,c||o),Fe.dispatchEvent({type:ie.type,data:ie.inputSource}))}function j(){s.removeEventListener("select",te),s.removeEventListener("selectstart",te),s.removeEventListener("selectend",te),s.removeEventListener("squeeze",te),s.removeEventListener("squeezestart",te),s.removeEventListener("squeezeend",te),s.removeEventListener("end",j),s.removeEventListener("inputsourceschange",ae);for(let ie=0;ie<w.length;ie++){let xe=S[ie];xe!==null&&(S[ie]=null,w[ie].disconnect(xe))}Z=null,se=null,p.reset();for(let ie in g)delete g[ie];if(e.setRenderTarget(_),d=null,f=null,u=null,s=null,b=null,ke.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(x.width,x.height,!1),I!==null){let ie=I.camera;ie.fov=I.fov,ie.zoom=I.zoom,ie.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ie){r=ie,n.isPresenting===!0&&ot("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ie){a=ie,n.isPresenting===!0&&ot("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(ie){c=ie},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(ie){if(s=ie,s!==null){if(_=e.getRenderTarget(),s.addEventListener("select",te),s.addEventListener("selectstart",te),s.addEventListener("selectend",te),s.addEventListener("squeeze",te),s.addEventListener("squeezestart",te),s.addEventListener("squeezeend",te),s.addEventListener("end",j),s.addEventListener("inputsourceschange",ae),y.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Fe=null,H=null,J=null;y.depth&&(J=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Fe=y.stencil?Yi:mi,H=y.stencil?ur:hi);let he={colorFormat:t.RGBA8,depthFormat:J,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(he),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),b=new Zt(f.textureWidth,f.textureHeight,{format:si,type:ii,depthTexture:new Ci(f.textureWidth,f.textureHeight,H,void 0,void 0,void 0,void 0,void 0,void 0,Fe),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Fe={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,Fe),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new Zt(d.framebufferWidth,d.framebufferHeight,{format:si,type:ii,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),ke.setContext(s),ke.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function ae(ie){for(let xe=0;xe<ie.removed.length;xe++){let Fe=ie.removed[xe],H=S.indexOf(Fe);H>=0&&(S[H]=null,w[H].disconnect(Fe))}for(let xe=0;xe<ie.added.length;xe++){let Fe=ie.added[xe],H=S.indexOf(Fe);if(H===-1){for(let he=0;he<w.length;he++)if(he>=S.length){S.push(Fe),H=he;break}else if(S[he]===null){S[he]=Fe,H=he;break}if(H===-1)break}let J=w[H];J&&J.connect(Fe)}}function re(ie,xe){xe===null?ie.matrixWorld.copy(ie.matrix):ie.matrixWorld.multiplyMatrices(xe.matrixWorld,ie.matrix),ie.matrixWorldInverse.copy(ie.matrixWorld).invert()}this.updateCamera=function(ie){if(s===null)return;let xe=ie.near,Fe=ie.far;p.texture!==null&&(p.depthNear>0&&(xe=p.depthNear),p.depthFar>0&&(Fe=p.depthFar)),B.near=z.near=A.near=xe,B.far=z.far=A.far=Fe,(Z!==B.near||se!==B.far)&&(s.updateRenderState({depthNear:B.near,depthFar:B.far}),Z=B.near,se=B.far),B.layers.mask=ie.layers.mask|6,A.layers.mask=B.layers.mask&-5,z.layers.mask=B.layers.mask&-3;let H=ie.parent,J=B.cameras;re(B,H);for(let he=0;he<J.length;he++)re(J[he],H);B.projectionMatrix.copy(A.projectionMatrix),B.projectionMatrixInverse.copy(A.projectionMatrixInverse),I===null&&ie.isPerspectiveCamera&&(I={camera:ie,fov:ie.fov,zoom:ie.zoom}),de(ie,B,H)};function de(ie,xe,Fe){Fe===null?ie.matrix.copy(xe.matrixWorld):(ie.matrix.copy(Fe.matrixWorld),ie.matrix.invert(),ie.matrix.multiply(xe.matrixWorld)),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.updateMatrixWorld(!0),ie.projectionMatrix.copy(xe.projectionMatrix),ie.projectionMatrixInverse.copy(xe.projectionMatrixInverse),ie.isPerspectiveCamera&&(ie.fov=Qs*2*Math.atan(1/ie.projectionMatrix.elements[5]),ie.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(ie){l=ie,f!==null&&(f.fixedFoveation=ie),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=ie)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(B)},this.getCameraTexture=function(ie){return g[ie]};let Ie=null;function Me(ie,xe){if(h=xe.getViewerPose(c||o),m=xe,h!==null){let Fe=h.views;d!==null&&(e.setRenderTargetFramebuffer(b,d.framebuffer),e.setRenderTarget(b));let H=!1;Fe.length!==B.cameras.length&&(B.cameras.length=0,H=!0);for(let P=0;P<Fe.length;P++){let X=Fe[P],Y=null;if(d!==null)Y=d.getViewport(X);else{let k=u.getViewSubImage(f,X);Y=k.viewport,P===0&&(e.setRenderTargetTextures(b,k.colorTexture,k.depthStencilTexture),e.setRenderTarget(b))}let C=U[P];C===void 0&&(C=new ln,C.layers.enable(P),C.viewport=new gt,U[P]=C),C.matrix.fromArray(X.transform.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale),C.projectionMatrix.fromArray(X.projectionMatrix),C.projectionMatrixInverse.copy(C.projectionMatrix).invert(),C.viewport.set(Y.x,Y.y,Y.width,Y.height),P===0&&(B.matrix.copy(C.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),H===!0&&B.cameras.push(C)}let J=s.enabledFeatures;if(J&&J.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let P=u.getDepthInformation(Fe[0]);P&&P.isValid&&P.texture&&p.init(P,s.renderState)}if(J&&J.includes("camera-access")&&v){e.state.unbindTexture(),u=n.getBinding();for(let P=0;P<Fe.length;P++){let X=Fe[P].camera;if(X){let Y=g[X];Y||(Y=new Jo,g[X]=Y);let C=u.getCameraImage(X);Y.sourceTexture=C}}}}for(let Fe=0;Fe<w.length;Fe++){let H=S[Fe],J=w[Fe];H!==null&&J!==void 0&&J.update(H,xe,c||o)}Ie&&Ie(ie,xe),xe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:xe}),m=null}let ke=new sm;ke.setAnimationLoop(Me),this.setAnimationLoop=function(ie){Ie=ie},this.dispose=function(){}}},F_=new Ze,pm=new ct;pm.set(-1,0,0,0,1,0,0,0,1);function O_(i,e){function t(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,Nu(i)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,y,_,b){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),u(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),f(p,g),g.isMeshPhysicalMaterial&&d(p,g,b)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),v(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(o(p,g),g.isLineDashedMaterial&&a(p,g)):g.isPointsMaterial?l(p,g,y,_):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,t(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===Ln&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,t(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===Ln&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,t(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,t(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let y=e.get(g),_=y.envMap,b=y.envMapRotation;_&&(p.envMap.value=_,p.envMapRotation.value.setFromMatrix4(F_.makeRotationFromEuler(b)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(pm),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,p.aoMapTransform))}function o(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform))}function a(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,y,_){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*y,p.scale.value=_*.5,g.map&&(p.map.value=g.map,t(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function u(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function f(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function d(p,g,y){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Ln&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function v(p,g){let y=e.get(g).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function z_(i,e,t,n){let s={},r={};function o(y,_){let b=_.program;n.uniformBlockBinding(y,b,s[y.id])}function a(y,_){let b=s[y.id];b===void 0&&(m(y),b=l(y),s[y.id]=b,y.addEventListener("dispose",p));let w=_.program;n.updateUBOMapping(y,w);let S=e.render.frame;r[y.id]!==S&&(c(y),r[y.id]=S)}function l(y){let _=i.createBuffer(),b=y.__size,w=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,b,w),i.bindBuffer(i.UNIFORM_BUFFER,null),_}function c(y){let _=s[y.id],b=y.uniforms,w=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let S=0,x=b.length;S<x;S++){let M=b[S];if(Array.isArray(M))for(let I=0,A=M.length;I<A;I++)h(M[I],S,I,w);else h(M,S,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,_,b,w){if(f(y,_,b,w)===!0){let S=y.__offset,x=y.value;if(Array.isArray(x)){let M=0;for(let I=0;I<x.length;I++){let A=x[I],z=v(A,!0);u(A,y.__data,M),M+=z.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,y.__data)}}function u(y,_,b){typeof y=="number"||typeof y=="boolean"?_[b]=y:y.isMatrix3?(_[b]=y.elements[0],_[b+1]=y.elements[1],_[b+2]=y.elements[2],_[b+3]=0,_[b+4]=y.elements[3],_[b+5]=y.elements[4],_[b+6]=y.elements[5],_[b+7]=0,_[b+8]=y.elements[6],_[b+9]=y.elements[7],_[b+10]=y.elements[8],_[b+11]=0):ArrayBuffer.isView(y)?_.set(y.subarray(0,_.length-b),b):y.toArray(_,b)}function f(y,_,b,w){let S=y.value,x=_+"_"+b;if(Array.isArray(S)){w[x]===void 0&&(w[x]=[]);let M=w[x],I=!1;for(let A=0;A<S.length;A++)d(S[A],M,A)===!0&&(I=!0);return I}return d(S,w,x)}function d(y,_,b){if(_[b]===void 0)return typeof y=="number"||typeof y=="boolean"?_[b]=y:ArrayBuffer.isView(y)?_[b]=y.slice():_[b]=y.clone(),!0;{let w=_[b];if(typeof y=="number"||typeof y=="boolean"){if(w!==y)return _[b]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(w.equals(y)===!1)return w.copy(y),!0}}return!1}function m(y){let _=y.uniforms,b=0,w=16;for(let x=0,M=_.length;x<M;x++){let I=Array.isArray(_[x])?_[x]:[_[x]];for(let A=0,z=I.length;A<z;A++){let U=I[A],B=Array.isArray(U.value)?U.value:[U.value],Z=Array.isArray(_[x])||Array.isArray(U.value),se=b;for(let j=0,ae=B.length;j<ae;j++){let re=B[j],de=v(re,Z),Ie=b%w,Me=Ie%de.boundary,ke=Ie+Me;b+=Me,ke!==0&&w-ke<de.storage&&(b+=w-ke),j===0&&(se=b),b+=de.storage}let te=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new te((b-se)/Float32Array.BYTES_PER_ELEMENT),U.__offset=se}}let S=b%w;return S>0&&(b+=w-S),y.__size=b,y.__cache={},this}function v(y,_){let b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=16,b.storage=48):y.isMatrix4?(b.boundary=16,b.storage=64):y.isTexture?ot("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(b.boundary=16,b.storage=y.byteLength):ot("WebGLRenderer: Unsupported uniform value type.",y),_===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function p(y){let _=y.target;_.removeEventListener("dispose",p),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function g(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:g}}var B_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ki=null;function k_(){return Ki===null&&(Ki=new Gi(B_,16,16,Ds,Kt),Ki.name="DFG_LUT",Ki.minFilter=bt,Ki.magFilter=bt,Ki.wrapS=fi,Ki.wrapT=fi,Ki.generateMipmaps=!1,Ki.needsUpdate=!0),Ki}var zc=class{constructor(e={}){let{canvas:t=Ep(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=ii}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let v=d,p=new Set([ec,Ql,jl]),g=new Set([ii,hi,oo,ur,Zl,$l]),y=new Uint32Array(4),_=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,S=null,x=[],M=[],I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=xi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,z=!1,U=null,B=null,Z=null,se=null;this._outputColorSpace=sn;let te=0,j=0,ae=null,re=-1,de=null,Ie=new gt,Me=new gt,ke=null,ie=new Ve(0),xe=0,Fe=t.width,H=t.height,J=1,he=null,pe=null,P=new gt(0,0,Fe,H),X=new gt(0,0,Fe,H),Y=!1,C=new Ts,k=new Rl,W=!1,F=!1,N=new Ze,O=new G,K=new gt,Q={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ve=!1;function Oe(){return ae===null?J:1}let L=n;function Te(T,$){return t.getContext(T,$)}let me,le,oe,De,Pe,ye,R,E,ee,Ae,_e,He,Ge,be,q,Re,Ce,D,V,ne,Se,Ue,ze;try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",rt,!1),t.addEventListener("webglcontextrestored",je,!1),t.addEventListener("webglcontextcreationerror",qe,!1),L===null){let $="webgl2";if(L=Te($,T),L===null)throw Te($)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Xe()}catch(T){throw t.removeEventListener("webglcontextlost",rt,!1),t.removeEventListener("webglcontextrestored",je,!1),t.removeEventListener("webglcontextcreationerror",qe,!1),lt("WebGLRenderer: "+T.message),T}function Xe(){me=new J1(L),me.init(),Se=new N_(L,me),le=new k1(L,me,e,Se),oe=new I_(L,me),le.reversedDepthBuffer&&f&&oe.buffers.depth.setReversed(!0),B=L.createFramebuffer(),Z=L.createFramebuffer(),se=L.createFramebuffer(),De=new ey(L),Pe=new v_,ye=new L_(L,me,oe,Pe,le,Se,De),R=new $1(A),E=new Qg(L),Ue=new z1(L,E),ee=new j1(L,E,De,Ue),Ae=new ny(L,ee,E,Ue,De),D=new ty(L,le,ye),q=new H1(Pe),_e=new g_(A,R,me,le,Ue,q),He=new O_(A,Pe),Ge=new y_,be=new E_(me),Ce=new O1(A,R,oe,Ae,m,l),Re=new P_(A,Ae,le),ze=new z_(L,De,le,oe),V=new B1(L,me,De),ne=new Q1(L,me,De),De.programs=_e.programs,A.capabilities=le,A.extensions=me,A.properties=Pe,A.renderLists=Ge,A.shadowMap=Re,A.state=oe,A.info=De}v!==ii&&(I=new sy(v,t.width,t.height,a,s,r));let Ee=new Yu(A,L);this.xr=Ee,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let T=me.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=me.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(T){T===void 0||T===J||(J=T,this.setSize(Fe,H,!1))},this.getSize=function(T){return T.set(Fe,H)},this.setSize=function(T,$,ge=!0){if(Ee.isPresenting){ot("WebGLRenderer: Can't change size while VR device is presenting.");return}Fe=T,H=$,t.width=Math.floor(T*J),t.height=Math.floor($*J),ge===!0&&(t.style.width=T+"px",t.style.height=$+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,T,$)},this.getDrawingBufferSize=function(T){return T.set(Fe*J,H*J).floor()},this.setDrawingBufferSize=function(T,$,ge){Fe=T,H=$,J=ge,t.width=Math.floor(T*ge),t.height=Math.floor($*ge),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,T,$)},this.setEffects=function(T){if(v===ii){lt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let $=0;$<T.length;$++)if(T[$].isOutputPass===!0){ot("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(Ie)},this.getViewport=function(T){return T.copy(P)},this.setViewport=function(T,$,ge,ce){T.isVector4?P.set(T.x,T.y,T.z,T.w):P.set(T,$,ge,ce),oe.viewport(Ie.copy(P).multiplyScalar(Oe()).round())},this.getScissor=function(T){return T.copy(X)},this.setScissor=function(T,$,ge,ce){T.isVector4?X.set(T.x,T.y,T.z,T.w):X.set(T,$,ge,ce),oe.scissor(Me.copy(X).multiplyScalar(Oe()).round())},this.getScissorTest=function(){return Y},this.setScissorTest=function(T){oe.setScissorTest(Y=T)},this.setOpaqueSort=function(T){he=T},this.setTransparentSort=function(T){pe=T},this.getClearColor=function(T){return T.copy(Ce.getClearColor())},this.setClearColor=function(){Ce.setClearColor(...arguments)},this.getClearAlpha=function(){return Ce.getClearAlpha()},this.setClearAlpha=function(){Ce.setClearAlpha(...arguments)},this.clear=function(T=!0,$=!0,ge=!0){let ce=0;if(T){let fe=!1;if(ae!==null){let Ye=ae.texture.format;fe=p.has(Ye)}if(fe){let Ye=ae.texture.type,nt=g.has(Ye),Ke=Ce.getClearColor(),Qe=Ce.getClearAlpha(),at=Ke.r,dt=Ke.g,Pt=Ke.b;nt?(y[0]=at,y[1]=dt,y[2]=Pt,y[3]=Qe,L.clearBufferuiv(L.COLOR,0,y)):(_[0]=at,_[1]=dt,_[2]=Pt,_[3]=Qe,L.clearBufferiv(L.COLOR,0,_))}else ce|=L.COLOR_BUFFER_BIT}$&&(ce|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ge&&(ce|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ce!==0&&L.clear(ce)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),U=T},this.dispose=function(){t.removeEventListener("webglcontextlost",rt,!1),t.removeEventListener("webglcontextrestored",je,!1),t.removeEventListener("webglcontextcreationerror",qe,!1),I!==null&&I.dispose(),Ce.dispose(),Ge.dispose(),be.dispose(),ye.dispose(),Pe.dispose(),R.dispose(),Ae.dispose(),ee.dispose(),Ue.dispose(),ze.dispose(),_e.dispose(),Ee.dispose(),Ee.removeEventListener("sessionstart",pt),Ee.removeEventListener("sessionend",tt),mt.stop()};function rt(T){T.preventDefault(),ko("WebGLRenderer: Context Lost."),z=!0}function je(){ko("WebGLRenderer: Context Restored."),z=!1;let T=De.autoReset,$=Re.enabled,ge=Re.autoUpdate,ce=Re.needsUpdate,fe=Re.type;Xe(),De.autoReset=T,Re.enabled=$,Re.autoUpdate=ge,Re.needsUpdate=ce,Re.type=fe}function qe(T){lt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function vt(T){let $=T.target;$.removeEventListener("dispose",vt),qt($)}function qt(T){Rn(T),Pe.remove(T)}function Rn(T){let $=Pe.get(T).programs;$!==void 0&&($.forEach(function(ge){_e.releaseProgram(ge)}),(T.isShaderMaterial||T.isNodeMaterial)&&_e.releaseShaderCache(T))}this.renderBufferDirect=function(T,$,ge,ce,fe,Ye){$===null&&($=Q);let nt=fe.isMesh&&fe.matrixWorld.determinantAffine()<0,Ke=y0(T,$,ge,ce,fe);oe.setMaterial(ce,nt);let Qe=ge.index,at=1;if(ce.wireframe===!0){if(Qe=ee.getWireframeAttribute(ge),Qe===void 0)return;at=2}let dt=ge.drawRange,Pt=ge.attributes.position,st=dt.start*at,Rt=(dt.start+dt.count)*at;Ye!==null&&(st=Math.max(st,Ye.start*at),Rt=Math.min(Rt,(Ye.start+Ye.count)*at)),Qe!==null?(st=Math.max(st,0),Rt=Math.min(Rt,Qe.count)):Pt!=null&&(st=Math.max(st,0),Rt=Math.min(Rt,Pt.count));let nn=Rt-st;if(nn<0||nn===1/0)return;Ue.setup(fe,ce,Ke,ge,Qe);let Ht,Bt=V;if(Qe!==null&&(Ht=E.get(Qe),Bt=ne,Bt.setIndex(Ht)),fe.isMesh)ce.wireframe===!0?(oe.setLineWidth(ce.wireframeLinewidth*Oe()),Bt.setMode(L.LINES)):Bt.setMode(L.TRIANGLES);else if(fe.isLine){let Un=ce.linewidth;Un===void 0&&(Un=1),oe.setLineWidth(Un*Oe()),fe.isLineSegments?Bt.setMode(L.LINES):fe.isLineLoop?Bt.setMode(L.LINE_LOOP):Bt.setMode(L.LINE_STRIP)}else fe.isPoints?Bt.setMode(L.POINTS):fe.isSprite&&Bt.setMode(L.TRIANGLES);if(fe.isBatchedMesh)if(me.get("WEBGL_multi_draw"))Bt.renderMultiDraw(fe._multiDrawStarts,fe._multiDrawCounts,fe._multiDrawCount);else{let Un=fe._multiDrawStarts,it=fe._multiDrawCounts,Gn=fe._multiDrawCount,Ft=Qe?E.get(Qe).bytesPerElement:1,Ws=Pe.get(ce).currentProgram.getUniforms();for(let Fn=0;Fn<Gn;Fn++)Ws.setValue(L,"_gl_DrawID",Fn),Bt.render(Un[Fn]/Ft,it[Fn])}else if(fe.isInstancedMesh)Bt.renderInstances(st,nn,fe.count);else if(ge.isInstancedBufferGeometry){let Un=ge._maxInstanceCount!==void 0?ge._maxInstanceCount:1/0,it=Math.min(ge.instanceCount,Un);Bt.renderInstances(st,nn,it)}else Bt.render(st,nn)};function uh(T,$,ge,ce){U!==null&&T.isNodeMaterial&&U.setObject(ce,T),W===!0&&q.setState(T,ge,!1),T.transparent===!0&&T.side===vi&&T.forceSinglePass===!1?(T.side=Ln,T.needsUpdate=!0,es(T,$,ce),T.side=Xi,T.needsUpdate=!0,es(T,$,ce),T.side=vi):es(T,$,ce)}this.compile=function(T,$,ge=null){ge===null&&(ge=T),U!==null&&U.renderStart(T,$,ge),S=be.get(ge),S.init($),M.push(S),ge.traverseVisible(function(fe){fe.isLight&&fe.layers.test($.layers)&&(S.pushLight(fe),fe.castShadow&&S.pushShadow(fe))}),T!==ge&&T.traverseVisible(function(fe){fe.isLight&&fe.layers.test($.layers)&&(S.pushLight(fe),fe.castShadow&&S.pushShadow(fe))}),S.setupLights(),U!==null&&U.updateLights(S.state.lightsArray),F=this.localClippingEnabled,W=q.init(this.clippingPlanes,F),W===!0&&q.setGlobalState(this.clippingPlanes,$),U!==null&&Re.render(S.state.shadowsArray,ge,$);let ce=new Set;return T.traverse(function(fe){if(!(fe.isMesh||fe.isPoints||fe.isLine||fe.isSprite))return;let Ye=fe.material;if(Ye)if(Array.isArray(Ye))for(let nt=0;nt<Ye.length;nt++){let Ke=Ye[nt];uh(Ke,ge,$,fe),ce.add(Ke)}else uh(Ye,ge,$,fe),ce.add(Ye)}),S=M.pop(),U!==null&&U.renderEnd(),ce},this.compileAsync=function(T,$,ge=null){let ce=this.compile(T,$,ge);return new Promise(fe=>{function Ye(){if(ce.forEach(function(nt){let Qe=Pe.get(nt).currentProgram;(Qe===void 0||Qe.isReady())&&ce.delete(nt)}),ce.size===0){fe(T);return}setTimeout(Ye,10)}me.get("KHR_parallel_shader_compile")!==null?Ye():setTimeout(Ye,10)})};let Vs=null;function So(T){Vs&&Vs(T)}function pt(){mt.stop()}function tt(){mt.start()}let mt=new sm;mt.setAnimationLoop(So),typeof self<"u"&&mt.setContext(self),this.setAnimationLoop=function(T){Vs=T,Ee.setAnimationLoop(T),T===null?mt.stop():mt.start()},Ee.addEventListener("sessionstart",pt),Ee.addEventListener("sessionend",tt),this.render=function(T,$){if($!==void 0&&$.isCamera!==!0){lt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;U!==null&&U.renderStart(T,$);let ge=Ee.enabled===!0&&Ee.isPresenting===!0,ce=I!==null&&(ae===null||ge)&&I.begin(A,ae);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),Ee.enabled===!0&&Ee.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(Ee.cameraAutoUpdate===!0&&Ee.updateCamera($),$=Ee.getCamera()),T.isScene===!0&&T.onBeforeRender(A,T,$,ae),S=be.get(T,M.length),S.init($),S.state.textureUnits=ye.getTextureUnits(),M.push(S),N.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),$.isArrayCamera?k.setFromArrayCamera($):C.setFromProjectionMatrix(N,di,$.reversedDepth),F=this.localClippingEnabled,W=q.init(this.clippingPlanes,F),w=Ge.get(T,x.length),w.init(),x.push(w),this.info.render.frame++,Ee.enabled===!0&&Ee.isPresenting===!0){let nt=A.xr.getDepthSensingMesh();nt!==null&&Xt(nt,$,-1/0,A.sortObjects)}Xt(T,$,0,A.sortObjects),w.finish(),U!==null&&U.updateLights(S.state.lightsArray),A.sortObjects===!0&&w.sort(he,pe),ve=Ee.enabled===!1||Ee.isPresenting===!1||Ee.hasDepthSensing()===!1,ve&&Ce.addToRenderList(w,T),this.info.autoReset===!0&&this.info.reset(),W===!0&&q.beginShadows();let fe=S.state.shadowsArray;if(Re.render(fe,T,$),W===!0&&q.endShadows(),(ce&&I.hasRenderPass())===!1){let nt=w.opaque,Ke=w.transmissive;if(S.setupLights(),$.isArrayCamera){let Qe=$.cameras;if(Ke.length>0)for(let at=0,dt=Qe.length;at<dt;at++){let Pt=Qe[at];bn(nt,Ke,T,Pt)}ve&&Ce.render(T);for(let at=0,dt=Qe.length;at<dt;at++){let Pt=Qe[at];tn(w,T,Pt,Pt.viewport)}}else Ke.length>0&&bn(nt,Ke,T,$),ve&&Ce.render(T),tn(w,T,$)}ae!==null&&j===0&&(ye.updateMultisampleRenderTarget(ae),ye.updateRenderTargetMipmap(ae)),ce&&I.end(A),T.isScene===!0&&T.onAfterRender(A,T,$),Ue.resetDefaultState(),re=-1,de=null,M.pop(),M.length>0?(S=M[M.length-1],ye.setTextureUnits(S.state.textureUnits),W===!0&&q.setGlobalState(A.clippingPlanes,S.state.camera)):S=null,x.pop(),x.length>0?w=x[x.length-1]:w=null,U!==null&&U.renderEnd()};function Xt(T,$,ge,ce){if(T.visible===!1)return;if(T.layers.test($.layers)){if(T.isGroup)ge=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update($);else if(T.isLight)S.pushLight(T),T.castShadow&&S.pushShadow(T);else if(T.isSprite){let nt=$.isArrayCamera?k:C;if(!T.frustumCulled||T.intersectsFrustum(nt)){ce&&K.setFromMatrixPosition(T.matrixWorld).applyMatrix4(N);let Ke=Ae.update(T),Qe=T.material;Qe.visible&&w.push(T,Ke,Qe,ge,K.z,null,$)}}else if(T.isMesh||T.isLine||T.isPoints){let nt=$.isArrayCamera?k:C;if(!T.frustumCulled||T.intersectsFrustum(nt)){let Ke=Ae.update(T),Qe=T.material;if(ce&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),K.copy(T.boundingSphere.center)):(Ke.boundingSphere===null&&Ke.computeBoundingSphere(),K.copy(Ke.boundingSphere.center)),K.applyMatrix4(T.matrixWorld).applyMatrix4(N)),Array.isArray(Qe)){let at=Ke.groups;for(let dt=0,Pt=at.length;dt<Pt;dt++){let st=at[dt],Rt=Qe[st.materialIndex];Rt&&Rt.visible&&w.push(T,Ke,Rt,ge,K.z,st,$)}}else Qe.visible&&w.push(T,Ke,Qe,ge,K.z,null,$)}}}let Ye=T.children;for(let nt=0,Ke=Ye.length;nt<Ke;nt++)Xt(Ye[nt],$,ge,ce)}function tn(T,$,ge,ce){let{opaque:fe,transmissive:Ye,transparent:nt}=T;S.setupLightsView(ge),W===!0&&q.setGlobalState(A.clippingPlanes,ge),ce&&oe.viewport(Ie.copy(ce)),fe.length>0&&an(fe,$,ge),Ye.length>0&&an(Ye,$,ge),nt.length>0&&an(nt,$,ge),oe.buffers.depth.setTest(!0),oe.buffers.depth.setMask(!0),oe.buffers.color.setMask(!0),oe.setPolygonOffset(!1)}function bn(T,$,ge,ce){if((ge.isScene===!0?ge.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[ce.id]===void 0){let st=me.has("EXT_color_buffer_half_float")||me.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[ce.id]=new Zt(1,1,{generateMipmaps:!0,type:st?Kt:ii,minFilter:ni,samples:Math.max(4,le.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Et.workingColorSpace})}let Ye=S.state.transmissionRenderTarget[ce.id],nt=ce.viewport||Ie;Ye.setSize(nt.z*A.transmissionResolutionScale,nt.w*A.transmissionResolutionScale);let Ke=A.getRenderTarget(),Qe=A.getActiveCubeFace(),at=A.getActiveMipmapLevel();A.setRenderTarget(Ye),A.getClearColor(ie),xe=A.getClearAlpha(),xe<1&&A.setClearColor(16777215,.5),A.clear(),ve&&Ce.render(ge);let dt=A.toneMapping;A.toneMapping=xi;let Pt=ce.viewport;if(ce.viewport!==void 0&&(ce.viewport=void 0),S.setupLightsView(ce),W===!0&&q.setGlobalState(A.clippingPlanes,ce),an(T,ge,ce),ye.updateMultisampleRenderTarget(Ye),ye.updateRenderTargetMipmap(Ye),me.has("WEBGL_multisampled_render_to_texture")===!1){let st=!1;for(let Rt=0,nn=$.length;Rt<nn;Rt++){let Ht=$[Rt],{object:Bt,geometry:Un,material:it,group:Gn}=Ht;if(it.side===vi&&Bt.layers.test(ce.layers)){let Ft=it.side;it.side=Ln,it.needsUpdate=!0,$n(Bt,ge,ce,Un,it,Gn),it.side=Ft,it.needsUpdate=!0,st=!0}}st===!0&&(ye.updateMultisampleRenderTarget(Ye),ye.updateRenderTargetMipmap(Ye))}A.setRenderTarget(Ke,Qe,at),A.setClearColor(ie,xe),Pt!==void 0&&(ce.viewport=Pt),A.toneMapping=dt}function an(T,$,ge){let ce=$.isScene===!0?$.overrideMaterial:null;for(let fe=0,Ye=T.length;fe<Ye;fe++){let nt=T[fe],{object:Ke,geometry:Qe,group:at}=nt,dt=nt.material;dt.allowOverride===!0&&ce!==null&&(dt=ce),Ke.layers.test(ge.layers)&&$n(Ke,$,ge,Qe,dt,at)}}function $n(T,$,ge,ce,fe,Ye){U!==null&&fe.isNodeMaterial&&U.setObject(T,fe),T.onBeforeRender(A,$,ge,ce,fe,Ye),T.modelViewMatrix.multiplyMatrices(ge.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),fe.onBeforeRender(A,$,ge,ce,T,Ye),fe.transparent===!0&&fe.side===vi&&fe.forceSinglePass===!1?(fe.side=Ln,fe.needsUpdate=!0,A.renderBufferDirect(ge,$,ce,fe,T,Ye),fe.side=Xi,fe.needsUpdate=!0,A.renderBufferDirect(ge,$,ce,fe,T,Ye),fe.side=vi):A.renderBufferDirect(ge,$,ce,fe,T,Ye),T.onAfterRender(A,$,ge,ce,fe,Ye)}function Ui(T){let $=0;for(let ge of T)ge.texture!==null&&$++;return $}function es(T,$,ge){$.isScene!==!0&&($=Q);let ce=Pe.get(T),fe=S.state.lights,Ye=S.state.shadowsArray,nt=fe.state.version,Ke=_e.getParameters(T,fe.state,Ye,$,ge,S.state.lightProbeGridArray),Qe=_e.getProgramCacheKey(Ke),at=ce.programs;ce.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?$.environment:null,ce.fog=$.fog;let dt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;ce.envMap=R.get(T.envMap||ce.environment,dt),ce.envMapRotation=ce.environment!==null&&T.envMap===null?$.environmentRotation:T.envMapRotation,at===void 0&&(T.addEventListener("dispose",vt),at=new Map,ce.programs=at,ce.programVariants=new Map);let Pt=at.get(Qe);if(Pt!==void 0){if(ce.currentProgram===Pt&&ce.lightsStateVersion===nt)return Zf(T,Ke),Pt}else Ke.uniforms=_e.getUniforms(T),U!==null&&T.isNodeMaterial&&U.build(T,ge,Ke),T.onBeforeCompile(Ke,A),Pt=_e.acquireProgram(Ke,Qe),at.set(Qe,Pt),ce.uniforms=Ke.uniforms;let st=ce.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(st.clippingPlanes=q.uniform),Zf(T,Ke),ce.needsLights=M0(T),ce.lightsStateVersion=nt,ce.needsLights&&(st.ambientLightColor.value=fe.state.ambient,st.sunLights.value=fe.state.sun,st.sunLightShadows.value=fe.state.sunShadow,st.directionalLights.value=fe.state.directional,st.directionalLightShadows.value=fe.state.directionalShadow,st.spotLights.value=fe.state.spot,st.spotLightShadows.value=fe.state.spotShadow,st.rectAreaLights.value=fe.state.rectArea,st.ltc_1.value=fe.state.rectAreaLTC1,st.ltc_2.value=fe.state.rectAreaLTC2,st.pointLights.value=fe.state.point,st.pointLightShadows.value=fe.state.pointShadow,st.hemisphereLights.value=fe.state.hemi,st.sunShadowMatrix.value=fe.state.sunShadowMatrix,st.sunShadowCascade.value=fe.state.sunShadowCascade,st.directionalShadowMatrix.value=fe.state.directionalShadowMatrix,st.spotLightMatrix.value=fe.state.spotLightMatrix,st.spotLightMap.value=fe.state.spotLightMap,st.pointShadowMatrix.value=fe.state.pointShadowMatrix),ce.numLightProbeGrids=Ui(S.state.lightProbeGridArray),ce.currentProgram=Pt,ce.uniformsList=null,Pt}function x0(T,$,ge,ce,fe){let Ye=Pe.get(T),nt=Ye.currentProgram.id+","+ce+","+fe,Ke=Ye.programVariants.get(nt);return Ke===void 0?(Ke=es(T,$,ge),Ye.programVariants.set(nt,Ke)):(Ye.currentProgram=Ke,Ye.uniformsList=null,Ye.outputColorSpace=ce,Ye.toneMapping=fe),Ke}function Kf(T){if(T.uniformsList===null){let $=T.currentProgram.getUniforms();T.uniformsList=lo.seqWithValue($.seq,T.uniforms)}return T.uniformsList}function Zf(T,$){let ge=Pe.get(T);ge.outputColorSpace=$.outputColorSpace,ge.batching=$.batching,ge.batchingColor=$.batchingColor,ge.instancing=$.instancing,ge.instancingColor=$.instancingColor,ge.instancingMorph=$.instancingMorph,ge.skinning=$.skinning,ge.morphTargets=$.morphTargets,ge.morphNormals=$.morphNormals,ge.morphColors=$.morphColors,ge.morphTargetsCount=$.morphTargetsCount,ge.numClippingPlanes=$.numClippingPlanes,ge.numIntersection=$.numClipIntersection,ge.vertexAlphas=$.vertexAlphas,ge.vertexTangents=$.vertexTangents,ge.toneMapping=$.toneMapping}function y0(T,$,ge,ce,fe){$.isScene!==!0&&($=Q),ye.resetTextureUnits();let Ye=$.fog,nt=ce.isMeshStandardMaterial||ce.isMeshLambertMaterial||ce.isMeshPhongMaterial?$.environment:null,Ke=ae===null?A.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:Et.workingColorSpace,Qe=ce.isMeshStandardMaterial||ce.isMeshLambertMaterial&&!ce.envMap||ce.isMeshPhongMaterial&&!ce.envMap,at=R.get(ce.envMap||nt,Qe),dt=ce.vertexColors===!0&&!!ge.attributes.color&&ge.attributes.color.itemSize===4,Pt=!!ge.attributes.tangent&&(!!ce.normalMap||ce.anisotropy>0),st=!!ge.morphAttributes.position,Rt=!!ge.morphAttributes.normal,nn=!!ge.morphAttributes.color,Ht=xi;ce.toneMapped&&(ae===null||ae.isXRRenderTarget===!0)&&(Ht=A.toneMapping);let Bt=ge.morphAttributes.position||ge.morphAttributes.normal||ge.morphAttributes.color,Un=Bt!==void 0?Bt.length:0,it=Pe.get(ce),Gn=S.state.lights;if(W===!0&&(F===!0||T!==de)){let Yt=T===de&&ce.id===re;q.setState(ce,T,Yt)}let Ft=!1,Ws=!1;ce.version===it.__version?it.needsLights&&it.lightsStateVersion!==Gn.state.version||fe.isBatchedMesh&&it.batching===!1||!fe.isBatchedMesh&&it.batching===!0||fe.isBatchedMesh&&it.batchingColor===!0&&fe._colorsTexture===null||fe.isBatchedMesh&&it.batchingColor===!1&&fe._colorsTexture!==null||fe.isInstancedMesh&&it.instancing===!1||!fe.isInstancedMesh&&it.instancing===!0||fe.isSkinnedMesh&&it.skinning===!1||!fe.isSkinnedMesh&&it.skinning===!0||fe.isInstancedMesh&&it.instancingColor===!0&&fe.instanceColor===null||fe.isInstancedMesh&&it.instancingColor===!1&&fe.instanceColor!==null||fe.isInstancedMesh&&it.instancingMorph===!0&&fe.morphTexture===null||fe.isInstancedMesh&&it.instancingMorph===!1&&fe.morphTexture!==null||it.envMap!==at||ce.fog===!0&&it.fog!==Ye||it.numClippingPlanes!==void 0&&(it.numClippingPlanes!==q.numPlanes||it.numIntersection!==q.numIntersection)||it.vertexAlphas!==dt||it.vertexTangents!==Pt||it.morphTargets!==st||it.morphNormals!==Rt||it.morphColors!==nn||it.morphTargetsCount!==Un||it.numLightProbeGrids!==Ui(S.state.lightProbeGridArray)?Ft=!0:(it.outputColorSpace!==Ke||it.toneMapping!==Ht)&&(Ws=!0):(Ft=!0,it.__version=ce.version);let Fn=it.currentProgram;(Ft===!0||Ws===!0)&&(Fn=Ws===!0?x0(ce,$,fe,Ke,Ht):es(ce,$,fe),U&&ce.isNodeMaterial&&U.onUpdateProgram(ce,Fn,it));let za=!1,xs=!1,qs=!1,Dt=Fn.getUniforms(),Sn=it.uniforms;if(oe.useProgram(Fn.program)&&(za=!0,xs=!0,qs=!0),ce.id!==re&&(re=ce.id,xs=!0),za||de!==T){oe.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Dt.setValue(L,"projectionMatrix",T.projectionMatrix),Dt.setValue(L,"viewMatrix",T.matrixWorldInverse);let mn=Dt.map.cameraPosition;mn!==void 0&&mn.setValue(L,O.setFromMatrixPosition(T.matrixWorld)),le.logarithmicDepthBuffer&&Dt.setValue(L,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(ce.isMeshPhongMaterial||ce.isMeshToonMaterial||ce.isMeshLambertMaterial||ce.isMeshBasicMaterial||ce.isMeshStandardMaterial||ce.isShaderMaterial)&&Dt.setValue(L,"isOrthographic",T.isOrthographicCamera===!0),de!==T&&(de=T,xs=!0,qs=!0)}if(it.needsLights&&(Gn.state.sunShadowMap.length>0&&Dt.setValue(L,"sunShadowMap",Gn.state.sunShadowMap,ye),Gn.state.directionalShadowMap.length>0&&Dt.setValue(L,"directionalShadowMap",Gn.state.directionalShadowMap,ye),Gn.state.spotShadowMap.length>0&&Dt.setValue(L,"spotShadowMap",Gn.state.spotShadowMap,ye),Gn.state.pointShadowMap.length>0&&Dt.setValue(L,"pointShadowMap",Gn.state.pointShadowMap,ye)),fe.isSkinnedMesh){Dt.setOptional(L,fe,"bindMatrix"),Dt.setOptional(L,fe,"bindMatrixInverse");let Yt=fe.skeleton;Yt&&(Yt.boneTexture===null&&Yt.computeBoneTexture(),Dt.setValue(L,"boneTexture",Yt.boneTexture,ye))}fe.isBatchedMesh&&(Dt.setOptional(L,fe,"batchingTexture"),Dt.setValue(L,"batchingTexture",fe._matricesTexture,ye),Dt.setOptional(L,fe,"batchingIdTexture"),Dt.setValue(L,"batchingIdTexture",fe._indirectTexture,ye),Dt.setOptional(L,fe,"batchingColorTexture"),fe._colorsTexture!==null&&Dt.setValue(L,"batchingColorTexture",fe._colorsTexture,ye));let bi=ge.morphAttributes;if((bi.position!==void 0||bi.normal!==void 0||bi.color!==void 0)&&D.update(fe,ge,Fn),(xs||it.receiveShadow!==fe.receiveShadow)&&(it.receiveShadow=fe.receiveShadow,Dt.setValue(L,"receiveShadow",fe.receiveShadow)),(ce.isMeshStandardMaterial||ce.isMeshLambertMaterial||ce.isMeshPhongMaterial)&&ce.envMap===null&&$.environment!==null&&(Sn.envMapIntensity.value=$.environmentIntensity),Sn.dfgLUT!==void 0&&(Sn.dfgLUT.value=k_()),xs){if(Dt.setValue(L,"toneMappingExposure",A.toneMappingExposure),it.needsLights&&_0(Sn,qs),Ye&&ce.fog===!0&&He.refreshFogUniforms(Sn,Ye),He.refreshMaterialUniforms(Sn,ce,J,H,S.state.transmissionRenderTarget[T.id]),it.needsLights&&it.numLightProbeGrids>0){let Yt=b,mn=0;for(let Fi of S.state.lightProbeGridArray)Fi.texture!==null&&(Yt.textures[mn]=Fi.texture,Yt.min[mn]=Fi.boundingBox.min,Yt.max[mn]=Fi.boundingBox.max,Yt.resolution[mn]=Fi.resolution,Yt.intensity[mn]=Fi.intensity,mn++);for(let Fi in Yt)Yt[Fi].length=mn;Sn.probesSH.value=Yt.textures,Sn.probesMin.value=Yt.min,Sn.probesMax.value=Yt.max,Sn.probesResolution.value=Yt.resolution,Sn.probesIntensity.value=Yt.intensity}lo.upload(L,Kf(it),Sn,ye)}if(ce.isShaderMaterial&&ce.uniformsNeedUpdate===!0&&(lo.upload(L,Kf(it),Sn,ye),ce.uniformsNeedUpdate=!1),ce.isSpriteMaterial&&Dt.setValue(L,"center",fe.center),Dt.setValue(L,"modelViewMatrix",fe.modelViewMatrix),Dt.setValue(L,"normalMatrix",fe.normalMatrix),Dt.setValue(L,"modelMatrix",fe.matrixWorld),ce.uniformsGroups!==void 0){let Yt=ce.uniformsGroups;for(let mn=0,Fi=Yt.length;mn<Fi;mn++){let Jf=Yt[mn];ze.update(Jf,Fn),ze.bind(Jf,Fn)}}return Fn}function _0(T,$){T.ambientLightColor.needsUpdate=$,T.sunLights.needsUpdate=$,T.sunLightShadows.needsUpdate=$,T.directionalLights.needsUpdate=$,T.directionalLightShadows.needsUpdate=$,T.pointLights.needsUpdate=$,T.pointLightShadows.needsUpdate=$,T.spotLights.needsUpdate=$,T.spotLightShadows.needsUpdate=$,T.rectAreaLights.needsUpdate=$,T.hemisphereLights.needsUpdate=$}function M0(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return te},this.getActiveMipmapLevel=function(){return j},this.getRenderTarget=function(){return ae},this.setRenderTargetTextures=function(T,$,ge){let ce=Pe.get(T);ce.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,ce.__autoAllocateDepthBuffer===!1&&(ce.__useRenderToTexture=!1),Pe.get(T.texture).__webglTexture=$,Pe.get(T.depthTexture).__webglTexture=ce.__autoAllocateDepthBuffer?void 0:ge,ce.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,$){let ge=Pe.get(T);ge.__webglFramebuffer=$,ge.__useDefaultFramebuffer=$===void 0},this.setRenderTarget=function(T,$=0,ge=0){ae=T,te=$,j=ge;let ce=null,fe=!1,Ye=!1;if(T){let Ke=Pe.get(T);if(Ke.__useDefaultFramebuffer!==void 0){oe.bindFramebuffer(L.FRAMEBUFFER,Ke.__webglFramebuffer),Ie.copy(T.viewport),Me.copy(T.scissor),ke=T.scissorTest,oe.viewport(Ie),oe.scissor(Me),oe.setScissorTest(ke),re=-1;return}else if(Ke.__webglFramebuffer===void 0)ye.setupRenderTarget(T);else if(Ke.__hasExternalTextures)ye.rebindTextures(T,Pe.get(T.texture).__webglTexture,Pe.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let dt=T.depthTexture;if(Ke.__boundDepthTexture!==dt){if(dt!==null&&Pe.has(dt)&&(T.width!==dt.image.width||T.height!==dt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ye.setupDepthRenderbuffer(T)}}let Qe=T.texture;(Qe.isData3DTexture||Qe.isDataArrayTexture||Qe.isCompressedArrayTexture)&&(Ye=!0);let at=Pe.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(at[$])?ce=at[$][ge]:ce=at[$],fe=!0):T.samples>0&&ye.useMultisampledRTT(T)===!1?ce=Pe.get(T).__webglMultisampledFramebuffer:Array.isArray(at)?ce=at[ge]:ce=at,Ie.copy(T.viewport),Me.copy(T.scissor),ke=T.scissorTest}else Ie.copy(P).multiplyScalar(J).round(),Me.copy(X).multiplyScalar(J).round(),ke=Y;if(ge!==0&&(ce=B),oe.bindFramebuffer(L.FRAMEBUFFER,ce)&&oe.drawBuffers(T,ce),oe.viewport(Ie),oe.scissor(Me),oe.setScissorTest(ke),fe){let Ke=Pe.get(T.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ke.__webglTexture,ge)}else if(Ye){let Ke=$;for(let Qe=0;Qe<T.textures.length;Qe++){let at=Pe.get(T.textures[Qe]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Qe,at.__webglTexture,ge,Ke)}}else if(T!==null&&ge!==0){let Ke=Pe.get(T.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Ke.__webglTexture,ge)}re=-1};function $f(T){let $=Pe.get(T);return($.__readFormat!==T.format||$.__readType!==T.type)&&($.__readFormat=T.format,$.__readType=T.type,$.__formatReadable=le.textureFormatReadable(T.format),$.__typeReadable=le.textureTypeReadable(T.type)),$}this.readRenderTargetPixels=function(T,$,ge,ce,fe,Ye,nt,Ke=0){if(!(T&&T.isWebGLRenderTarget)){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Qe=Pe.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&nt!==void 0&&(Qe=Qe[nt]),Array.isArray(Qe)&&(Qe=Qe[0]),Qe){let at=oe.getBoundFramebuffer(L.READ_FRAMEBUFFER);oe.bindFramebuffer(L.READ_FRAMEBUFFER,Qe);try{let dt=T.textures[Ke],Pt=dt.format,st=dt.type;T.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Ke);let Rt=$f(dt);if(Rt.__formatReadable===!1){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Rt.__typeReadable===!1){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=T.width-ce&&ge>=0&&ge<=T.height-fe&&L.readPixels($,ge,ce,fe,Se.convert(Pt),Se.convert(st),Ye)}finally{oe.bindFramebuffer(L.READ_FRAMEBUFFER,at)}}},this.readRenderTargetPixelsAsync=async function(T,$,ge,ce,fe,Ye,nt,Ke=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Qe=Pe.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&nt!==void 0&&(Qe=Qe[nt]),Array.isArray(Qe)&&(Qe=Qe[0]),Qe)if($>=0&&$<=T.width-ce&&ge>=0&&ge<=T.height-fe){let at=oe.getBoundFramebuffer(L.READ_FRAMEBUFFER);oe.bindFramebuffer(L.READ_FRAMEBUFFER,Qe);let dt=T.textures[Ke],Pt=dt.format,st=dt.type;T.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Ke);let Rt=$f(dt);if(Rt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Rt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let nn=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,nn),L.bufferData(L.PIXEL_PACK_BUFFER,Ye.byteLength,L.STREAM_READ),L.readPixels($,ge,ce,fe,Se.convert(Pt),Se.convert(st),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),oe.bindFramebuffer(L.READ_FRAMEBUFFER,at);let Ht=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Ap(L,Ht,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,nn),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,Ye),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(nn),L.deleteSync(Ht),Ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,$=null,ge=0){let ce=Math.pow(2,-ge),fe=Math.floor(T.image.width*ce),Ye=Math.floor(T.image.height*ce),nt=$!==null?$.x:0,Ke=$!==null?$.y:0;ye.setTexture2D(T,0),oe.activeTexture(L.TEXTURE0),L.copyTexSubImage2D(L.TEXTURE_2D,ge,0,0,nt,Ke,fe,Ye),oe.unbindTexture()},this.copyTextureToTexture=function(T,$,ge=null,ce=null,fe=0,Ye=0){let nt,Ke,Qe,at,dt,Pt,st,Rt,nn,Ht=T.isCompressedTexture?T.mipmaps[Ye]:T.image;if(ge!==null)nt=ge.max.x-ge.min.x,Ke=ge.max.y-ge.min.y,Qe=ge.isBox3?ge.max.z-ge.min.z:1,at=ge.min.x,dt=ge.min.y,Pt=ge.isBox3?ge.min.z:0;else{let Dt=Math.pow(2,-fe);nt=Math.floor(T.width*Dt),Ke=Math.floor(T.height*Dt),T.isDataArrayTexture?Qe=Ht.depth:T.isData3DTexture?Qe=Math.floor(Ht.depth*Dt):Qe=1,at=0,dt=0,Pt=0}ce!==null?(st=ce.x,Rt=ce.y,nn=ce.z):(st=0,Rt=0,nn=0);let Bt=Se.convert($.format),Un=Se.convert($.type),it;$.isData3DTexture?(ye.setTexture3D($,0),it=L.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(ye.setTexture2DArray($,0),it=L.TEXTURE_2D_ARRAY):(ye.setTexture2D($,0),it=L.TEXTURE_2D),oe.activeTexture(L.TEXTURE0),oe.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,$.flipY),oe.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),oe.pixelStorei(L.UNPACK_ALIGNMENT,$.unpackAlignment);let Gn=oe.getParameter(L.UNPACK_ROW_LENGTH),Ft=oe.getParameter(L.UNPACK_IMAGE_HEIGHT),Ws=oe.getParameter(L.UNPACK_SKIP_PIXELS),Fn=oe.getParameter(L.UNPACK_SKIP_ROWS),za=oe.getParameter(L.UNPACK_SKIP_IMAGES);oe.pixelStorei(L.UNPACK_ROW_LENGTH,Ht.width),oe.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Ht.height),oe.pixelStorei(L.UNPACK_SKIP_PIXELS,at),oe.pixelStorei(L.UNPACK_SKIP_ROWS,dt),oe.pixelStorei(L.UNPACK_SKIP_IMAGES,Pt);let xs=T.isDataArrayTexture||T.isData3DTexture,qs=$.isDataArrayTexture||$.isData3DTexture;if(T.isDepthTexture){let Dt=Pe.get(T),Sn=Pe.get($),bi=Pe.get(Dt.__renderTarget),Yt=Pe.get(Sn.__renderTarget);oe.bindFramebuffer(L.READ_FRAMEBUFFER,bi.__webglFramebuffer),oe.bindFramebuffer(L.DRAW_FRAMEBUFFER,Yt.__webglFramebuffer);for(let mn=0;mn<Qe;mn++)xs&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Pe.get(T).__webglTexture,fe,Pt+mn),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Pe.get($).__webglTexture,Ye,nn+mn)),L.blitFramebuffer(at,dt,at+nt,dt+Ke,st,Rt,st+nt,Rt+Ke,L.DEPTH_BUFFER_BIT,L.NEAREST);oe.bindFramebuffer(L.READ_FRAMEBUFFER,null),oe.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(fe!==0||T.isRenderTargetTexture||Pe.has(T)){let Dt=Pe.get(T),Sn=Pe.get($);oe.bindFramebuffer(L.READ_FRAMEBUFFER,Z),oe.bindFramebuffer(L.DRAW_FRAMEBUFFER,se);for(let bi=0;bi<Qe;bi++)xs?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Dt.__webglTexture,fe,Pt+bi):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Dt.__webglTexture,fe),qs?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Sn.__webglTexture,Ye,nn+bi):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Sn.__webglTexture,Ye),fe!==0?L.blitFramebuffer(at,dt,at+nt,dt+Ke,st,Rt,st+nt,Rt+Ke,L.COLOR_BUFFER_BIT,L.NEAREST):qs?L.copyTexSubImage3D(it,Ye,st,Rt,nn+bi,at,dt,nt,Ke):L.copyTexSubImage2D(it,Ye,st,Rt,at,dt,nt,Ke);oe.bindFramebuffer(L.READ_FRAMEBUFFER,null),oe.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else qs?T.isDataTexture||T.isData3DTexture?L.texSubImage3D(it,Ye,st,Rt,nn,nt,Ke,Qe,Bt,Un,Ht.data):$.isCompressedArrayTexture?L.compressedTexSubImage3D(it,Ye,st,Rt,nn,Ht.width,Ht.height,Qe,Bt,Ht.data):L.texSubImage3D(it,Ye,st,Rt,nn,nt,Ke,Qe,Bt,Un,Ht):T.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,Ye,st,Rt,nt,Ke,Bt,Un,Ht.data):T.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,Ye,st,Rt,Ht.width,Ht.height,Bt,Ht.data):L.texSubImage2D(L.TEXTURE_2D,Ye,st,Rt,nt,Ke,Bt,Un,Ht);oe.pixelStorei(L.UNPACK_ROW_LENGTH,Gn),oe.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Ft),oe.pixelStorei(L.UNPACK_SKIP_PIXELS,Ws),oe.pixelStorei(L.UNPACK_SKIP_ROWS,Fn),oe.pixelStorei(L.UNPACK_SKIP_IMAGES,za),Ye===0&&$.generateMipmaps===!0&&$.mipmapsAutoUpdate===!0&&L.generateMipmap(it),oe.unbindTexture()},this.initRenderTarget=function(T){Pe.get(T).__webglFramebuffer===void 0&&ye.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?ye.setTextureCube(T,0):T.isData3DTexture?ye.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?ye.setTexture2DArray(T,0):ye.setTexture2D(T,0),oe.unbindTexture()},this.resetState=function(){te=0,j=0,ae=null,oe.reset(),Ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Et._getDrawingBufferColorSpace(e),t.unpackColorSpace=Et._getUnpackColorSpace()}};var Le=(i,e,t)=>i<e?e:i>t?t:i,ut=(i,e,t)=>i+(e-i)*t,Lt=(i,e,t)=>(t=Le((t-i)/(e-i),0,1),t*t*(3-2*t)),Nn=(i,e,t,n)=>ut(i,e,1-Math.exp(-t*n));function ri(i){let e=i>>>0;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var Zu={lvl:1},We={uTime:{value:0},uNoise:{value:null},uSunDir:{value:new G(0,1,0)},uSunCol:{value:new Ve},uCloud:{value:new gt(1,0,0,0)},uCov:{value:new gt(0,0,.4,.6)},uFogCol:{value:new Ve},uFogSun:{value:new Ve},uFogP:{value:new gt(.001,.02,0,0)},uWet:{value:0},uNight:{value:0},uAmb:{value:new Ve},uRefl:{value:null},uRes:{value:new we(1,1)},uReflOn:{value:0},uLamp:{value:new Ve},uRain:{value:0},uProbe:{value:null},uGlow:{value:new we(0,0)}},$u=`
float coverAt(vec2 p){ vec2 q=p+uCov.xy; float n=texture2D(uNoise,q/2600.).r*.60+texture2D(uNoise,q.yx/8300.+.31).r*.40; return smoothstep(uCov.z,uCov.w,n); }`,Yn=`
uniform vec4 uCov; uniform float uTime; uniform sampler2D uNoise; uniform vec3 uSunDir; uniform vec4 uCloud; uniform vec3 uFogCol; uniform vec3 uFogSun; uniform vec4 uFogP; uniform float uWet; uniform float uNight; uniform float uRain;
float h11(float p){p=fract(p*.1031);p*=p+33.33;p*=p+p;return fract(p);}
float h21(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
${$u}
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
}`,H_="vec3 wPos=cameraPosition+(-vViewPosition)*mat3(viewMatrix);",mm=xt.lights_fragment_begin.replace("getDirectionalLightInfo( directionalLight, directLight );","getDirectionalLightInfo( directionalLight, directLight ); directLight.color*=gCloud;"),gm=xt.lights_fragment_maps.replace("getIBLRadiance( geometryViewDir, geometryNormal, material.roughness )","irradiance*RECIPROCAL_PI");gm.includes("RECIPROCAL_PI")||console.error("three: zmienil sie chunk odbic");mm.includes("gCloud")||console.error("three: zmienil sie chunk swiatel");function Tn(i,e={}){let t=e.mask??1;i.userData.mask={value:t},i.onBeforeCompile=s=>{Object.assign(s.uniforms,We,e.u||{},{uMask:i.userData.mask}),s.vertexShader=(e.pv||"")+`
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
`+H_+(e.vc?`
float gCloud=vCl;`:`
float gCloud=cloudShadow(wPos);`)),r=r.replace("#include <lights_fragment_begin>",mm),e.probe&&(r=r.replace("#include <envmap_physical_pars_fragment>",`uniform samplerCube uProbe;
`+xt.envmap_physical_pars_fragment.replace("vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );","vec4 envMapColor = textureLod( uProbe, reflectVec, clamp(roughness*7.,0.,6.) );"))),e.dull&&(r=r.replace("#include <lights_fragment_maps>",gm)),e.map&&(r=r.replace("#include <map_fragment>",(e.keepMap?`#include <map_fragment>
`:"")+e.map)),e.rough&&(r=r.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
`+e.rough)),e.nrm&&(r=r.replace("#include <normal_fragment_maps>",(e.keepNrm?`#include <normal_fragment_maps>
`:"")+e.nrm)),e.emi&&(r=r.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
`+e.emi)),e.lp&&(r=r.replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
`+e.lp)),e.ao&&(r=r.replace("#include <aomap_fragment>",e.ao)),r=r.replace("#include <opaque_fragment>",(e.end||"")+`
outgoingLight=applyFog(outgoingLight,wPos,cameraPosition);
#include <opaque_fragment>
`+(i.transparent?"":"gl_FragColor.a=uMask;")),s.fragmentShader=r,i.userData.shader=s};let n=JSON.stringify([e.pv,e.v0,e.v,e.vn,e.pf,e.map,e.rough,e.nrm,e.emi,e.ao,e.lp,e.end,e.vc,e.dull,e.probe,i.transparent,Zu.lvl]);return i.customProgramCacheKey=()=>n,i.transparent&&(i.blending=pa,i.blendSrc=io,i.blendDst=so,i.blendSrcAlpha=ma,i.blendDstAlpha=no),i}function yn(i,e=!1){return i.transparent=!0,i.blending=pa,i.blendSrc=io,i.blendDst=e?no:so,i.blendSrcAlpha=ma,i.blendDstAlpha=no,i}function vm(){let e=new Uint8Array(1048576),t=ri(7),n=h=>{let u=new Float32Array(h*h);for(let f=0;f<h*h;f++)u[f]=t();return u},s=(h,u,f,d)=>{let m=f*u,v=d*u,p=Math.floor(m),g=Math.floor(v),y=m-p,_=v-g;y=y*y*(3-2*y),_=_*_*(3-2*_);let b=(w,S)=>h[(g+S)%u*u+(p+w)%u];return ut(ut(b(0,0),b(1,0),y),ut(b(0,1),b(1,1),y),_)},r=(h,u)=>{let f=[];for(let p=0;p<u;p++)f.push([n(h<<p),h<<p]);let d=new Float32Array(512*512),m=9,v=-9;for(let p=0;p<512;p++)for(let g=0;g<512;g++){let y=0,_=1;for(let[b,w]of f)y+=_*s(b,w,g/512,p/512),_*=.5;d[p*512+g]=y,y<m&&(m=y),y>v&&(v=y)}for(let p=0;p<d.length;p++)d[p]=(d[p]-m)/(v-m);return d},o=r(4,6),a=r(8,5),l=r(32,4);for(let h=0;h<512*512;h++)e[h*4]=o[h]*255,e[h*4+1]=a[h]*255,e[h*4+2]=l[h]*255,e[h*4+3]=t()*255;let c=new Gi(e,512,512);return c.wrapS=c.wrapT=wn,c.minFilter=ni,c.magFilter=bt,c.generateMipmaps=!0,c.needsUpdate=!0,c}var fo={cv:[],file:new Set},G_=new or,Ku={};function Hn(i,e=!0,t=!0,n=8){let s=i+e;if(Ku[s])return Ku[s];let r=new Promise((o,a)=>G_.load("assets/"+i,l=>{e&&(l.colorSpace=sn),t&&(l.wrapS=l.wrapT=wn),l.anisotropy=n,fo.file.add(l),o(l)},void 0,()=>a(new Error("Nie wczytano: "+i))));return Ku[s]=r,r}function un(i,e,t,n={}){let s=document.createElement("canvas");s.width=i,s.height=e,t(s.getContext("2d"),i,e);let r=new sr(s);return n.srgb!==!1&&(r.colorSpace=sn),r.anisotropy=n.aniso??8,n.rep&&(r.wrapS=r.wrapT=wn),fo.cv.push(r),r}function Kn(i,e,t=!0){let n=i.length,s=i[0].length,r=new Float32Array((n+(t?1:0))*s*3),o=new Float32Array(r.length/3*2),a=[],l=n+(t?1:0);for(let h=0;h<l;h++)for(let u=0;u<s;u++){let f=i[h%n][u],d=h*s+u;r.set(f,d*3);let m=e(h,u);o[d*2]=m[0],o[d*2+1]=m[1]}for(let h=0;h<l-1;h++)for(let u=0;u<s-1;u++){let f=h*s+u,d=f+1,m=f+s,v=m+1;i[h%n].skip||a.push(f,m,d,d,m,v)}let c=new _t;if(c.setAttribute("position",new ht(r,3)),c.setAttribute("uv",new ht(o,2)),c.setIndex(a),c.computeVertexNormals(),t){let h=c.attributes.normal;for(let u=0;u<s;u++){let f=u,d=(l-1)*s+u,m=h.getX(f)+h.getX(d),v=h.getY(f)+h.getY(d),p=h.getZ(f)+h.getZ(d),g=Math.hypot(m,v,p)||1;h.setXYZ(f,m/g,v/g,p/g),h.setXYZ(d,m/g,v/g,p/g)}}return c}var Us=(i,e)=>{let t=i*Math.PI/180,n=e*Math.PI/180;return new G(Math.sin(t)*Math.cos(n),Math.sin(n),Math.cos(t)*Math.cos(n))},Fs={zloto:{n:"Z\u0142ota godzina",vol:{d:.0045,h:.045,max:300,sun:.055},o:"Tor wy\u015Bcigowy, dramatyczne chmury",track:"tor",cl:{L:[900,2800,.04,.6],cov:[.24,.62],off:[300,0],wind:[13,7],sun:[13,7.6,3.6],top:[.17,.21,.3],bot:[.1,.08,.07],sky:[0,0,0],at:[1,1.6,.35,.6]},cab:[[.25,.32,.42],[.1,.095,.09]],sun:Us(-38,6.7),light:Us(-38,13),lightC:[1,.6,.3],lightI:8.5,envI:1.15,gain:1,disk:26,cloud:[.88,.8],wind:[.0011,6e-4],fogC:[.4,.35,.33],fogS:[1.25,.62,.24],fog:[62e-5,.012,0,.35],amb:[.46,.48,.55],wet:0,rain:0,night:0,lights:.25,beams:0,exp:1.24,bloom:.055,rays:.34,flare:1,sat:1.06,con:1.1,vig:.38,lift:[.006,.01,.022],gainC:[1.035,1,.955],ground:[.055,.05,.042],flood:[1.2,1.1,.9],floodG:.05,phys:{grip:19,aero:.45,acc:10.5,pow:560,top:80,brake:17},prof:[20.5,77,14.5]},deszcz:{n:"Ulewa",vol:{d:.0062,h:.05,max:160,sun:0,head:[1.5,1.4,1.25],lamp:[4.4,4.2,3.8]},o:"Mokry tor, mg\u0142a i reflektory",track:"tor",cl:{L:[520,2300,.01,.55],cov:[.08,.55],off:[0,0],wind:[24,9],sun:[1.1,1.25,1.45],top:[.22,.255,.31],bot:[.17,.195,.23],sky:[.2,.235,.28],at:[0,1,0,0]},cab:[[1.1,1.35,1.7],[.34,.36,.4]],sun:Us(-40,32),light:Us(-40,55),lightC:[.72,.82,1],lightI:.55,envI:1.25,gain:.74,disk:0,cloud:[0,0],wind:[.003,.001],fogC:[.105,.12,.14],fogS:[.125,.14,.155],fog:[.0031,.03,0,1],amb:[.26,.3,.36],wet:1,rain:1,night:0,lights:1.25,beams:.04,exp:1.42,bloom:.085,rays:0,flare:0,sat:.9,con:1.07,vig:.42,lift:[.004,.01,.02],gainC:[.97,1,1.03],ground:[.045,.05,.055],flood:[14,13,11],floodG:.55,spot:15,phys:{grip:14.5,aero:.35,acc:9,pow:520,top:74,brake:12.5},prof:[15,71,11]},noc:{n:"Noc w mie\u015Bcie",vol:{d:.0065,h:.09,max:140,sun:0,head:[2.4,2.25,2],lamp:[1.7,1.25,.85]},o:"Neony i mokre ulice",track:"miasto",cl:{L:[600,2300,.012,.58],cov:[.24,.72],off:[900,0],wind:[16,6],sun:[.1,.12,.2],top:[.018,.02,.04],bot:[.17,.105,.125],sky:[.01,.013,.03],at:[0,1,0,0]},cab:[[1.5,1.7,2.1],[.42,.36,.4]],sun:Us(-40,32),light:Us(20,70),lightC:[.55,.62,1],lightI:.22,envI:.95,gain:1,disk:0,cloud:[0,0],wind:[.002,.001],fogC:[.05,.036,.058],fogS:[.06,.04,.06],fog:[.0021,.02,0,.5],amb:[.085,.075,.115],wet:1,rain:.22,night:1,lights:1.35,beams:.028,exp:1.18,bloom:.1,rays:0,flare:0,sat:1.02,con:1.08,vig:.4,lift:[.006,.004,.018],gainC:[1,.99,1.02],ground:[.03,.022,.022],spot:10.5,trails:1,phys:{grip:17,aero:.35,acc:10,pow:540,top:78,brake:15},prof:[17.5,75,12.5]},zachod:{n:"Zach\xF3d w g\xF3rach",vol:{d:.0036,h:.04,max:340,sun:.05},o:"Kr\u0119ta asfaltowa trasa, d\u0142ugie cienie",track:"gory",noDust:1,cl:{L:[1100,2800,.035,.6],cov:[.28,.68],off:[2100,500],wind:[10,5],sun:[15,8.4,4],top:[.2,.23,.32],bot:[.17,.115,.095],sky:[.02,.03,.05],at:[1,1.25,.35,.55]},cab:[[.25,.32,.42],[.1,.095,.09]],sun:Us(-30,7.2),light:Us(-30,13),lightC:[1,.64,.36],lightI:8,envI:1.15,gain:.9,disk:18,cloud:[.5,.62],wind:[8e-4,5e-4],fogC:[.37,.33,.35],fogS:[1.1,.62,.32],fog:[55e-5,.012,0,.6],amb:[.4,.43,.53],wet:0,rain:0,night:0,lights:.55,beams:0,exp:.96,bloom:.045,rays:.1,flare:.75,sat:1.02,con:1.1,vig:.38,lift:[.004,.007,.018],gainC:[1.03,1,.965],ground:[.07,.066,.055],phys:{grip:18,aero:.4,acc:10.3,pow:550,top:79,brake:16},prof:[19.2,76,13.6]}},Hc=[{n:"Niska",lvl:0,scale:.62,maxPx:640*1138,msaa:0,shadow:1024,shR:34,mb:4,rays:0,refl:.22,aniso:2,terrain:90,trees:750,parts:220,rainN:1200,rocks:260,signs:24,hi:0,mir:3,rough:1},{n:"\u015Arednia",lvl:1,scale:.8,maxPx:900*1600,msaa:0,shadow:1536,shR:48,mb:5,rays:1,refl:.24,aniso:4,terrain:130,trees:1400,parts:420,rainN:2600,rocks:420,signs:36,hi:0,mir:2},{n:"Wysoka",lvl:2,scale:1,maxPx:1200*2133,msaa:2,shadow:2048,shR:62,mb:11,rays:1,refl:.5,aniso:8,dof:1,terrain:180,trees:2300,parts:700,rainN:4500,rocks:650,signs:48,hi:1,mir:1},{n:"Ultra",lvl:3,scale:1,dpr:2,maxPx:2160*3840,msaa:4,shadow:4096,shR:85,mb:17,rays:1,refl:.75,aniso:16,dof:1,terrain:230,trees:3600,parts:1100,rainN:7e3,rocks:900,signs:60,hi:1,mir:1}];var V_={tor:{w:6.6,pts:[[0,-360,60],[0,330,75],[150,420,70],[285,330,60],[235,150,55],[360,40,60],[520,95,70],[640,-20,60],[600,-230,75],[430,-205,45],[330,-330,50],[395,-470,55],[200,-560,70],[20,-520,75]],hill:i=>3.2*Math.sin(i*6.283*2+.6)+2.6*Math.sin(i*6.283*3+2.1)},miasto:{w:6.6,pts:[[0,-300,34],[0,300,34],[170,300,40],[170,150,34],[330,150,36],[330,330,40],[500,330,38],[500,-20,36],[380,-20,34],[380,-190,34],[540,-190,40],[540,-380,40],[190,-380,38],[130,-300,60]],hill:()=>0},gory:{w:5.4,pts:[[0,-300,60],[0,200,50],[-90,290,40],[-40,400,45],[90,430,50],[180,330,45],[130,210,40],[230,120,45],[350,190,45],[450,110,50],[400,-30,45],[500,-130,50],[430,-280,60],[280,-240,40],[230,-350,45],[110,-430,55]],hill:i=>4.5*Math.sin(i*6.283*2+1)+3.2*Math.sin(i*6.283*5)+.35*Math.sin(i*6.283*11+2)}},Gc=class{constructor(e){let t=V_[e];this.kind=e,this.W=t.w;let n=t.pts,s=n.length,r=[];for(let v=0;v<s;v++){let p=n[(v+s-1)%s],g=n[v],y=n[(v+1)%s],_=p[0]-g[0],b=p[1]-g[1],w=y[0]-g[0],S=y[1]-g[1],x=Math.hypot(_,b),M=Math.hypot(w,S);_/=x,b/=x,w/=M,S/=M;let I=Le(_*w+b*S,-1,1),A=Math.acos(I)/2,z=g[2]/Math.tan(A);z=Math.min(z,x*.48,M*.48);let U=[g[0]+_*z,g[1]+b*z],B=[g[0]+w*z,g[1]+S*z],Z=z*Math.tan(A),se=_+w,te=b+S,j=Math.hypot(se,te)||1,ae=Z/Math.sin(A),re=g[0]+se/j*ae,de=g[1]+te/j*ae,Ie=Math.atan2(U[1]-de,U[0]-re),Me=Math.atan2(B[1]-de,B[0]-re),ke=Me-Ie;for(;ke>Math.PI;)ke-=2*Math.PI;for(;ke<-Math.PI;)ke+=2*Math.PI;let ie=Math.max(4,Math.ceil(Math.abs(ke)*Z/2));for(let xe=0;xe<=ie;xe++){let Fe=Ie+ke*xe/ie;r.push([re+Math.cos(Fe)*Z,de+Math.sin(Fe)*Z])}}let o=(v,p)=>{let g=[0];for(let S=0;S<v.length;S++){let x=v[S],M=v[(S+1)%v.length];g.push(g[S]+Math.hypot(M[0]-x[0],M[1]-x[1]))}let y=g[v.length],_=Math.round(y/p),b=[],w=0;for(let S=0;S<_;S++){let x=S*y/_;for(;g[w+1]<x;)w++;let M=v[w],I=v[(w+1)%v.length],A=(x-g[w])/(g[w+1]-g[w]||1);b.push([ut(M[0],I[0],A),ut(M[1],I[1],A)])}return[b,y]},[a]=o(r,3);for(let v=0;v<(e==="miasto"?14:26);v++)a=a.map((p,g)=>{let y=a[(g+a.length-1)%a.length],_=a[(g+1)%a.length];return[(y[0]+_[0]+2*p[0])/4,(y[1]+_[1]+2*p[1])/4]});let l;[a,l]=o(a,3);let c=0,h=1e9,u=0,f=e==="gory"?-60:60;a.forEach((v,p)=>{let g=Math.hypot(v[0]-u,v[1]-f);g<h&&(h=g,c=p)}),a=[...a.slice(c),...a.slice(0,c)];let d=a.length;this.N=d,this.L=l,this.ds=l/d,this.x=new Float32Array(d),this.z=new Float32Array(d),this.y=new Float32Array(d),this.tx=new Float32Array(d),this.tz=new Float32Array(d),this.k=new Float32Array(d),this.ty=new Float32Array(d);let m=t.hill(0);for(let v=0;v<d;v++){this.x[v]=a[v][0],this.z[v]=a[v][1];let p=v/d,g=Math.min(p,1-p)*l;this.y[v]=(t.hill(p)-m)*Lt(90,260,g)}for(let v=0;v<d;v++){let p=(v+d-1)%d,g=(v+1)%d,y=this.x[g]-this.x[p],_=this.z[g]-this.z[p],b=Math.hypot(y,_);this.tx[v]=y/b,this.tz[v]=_/b,this.ty[v]=(this.y[g]-this.y[p])/b}for(let v=0;v<d;v++){let p=(v+d-2)%d,g=(v+2)%d;this.k[v]=(this.tz[p]*this.tx[g]-this.tx[p]*this.tz[g])/(4*this.ds)}this.smK=this.blur(this.k,8),this.wide=this.blur(this.k,22),this.bl=new Float32Array(d),this.br=new Float32Array(d);for(let v=0;v<d;v++){let p=this.wide[v],g,y;e==="miasto"?g=y=1.5:e==="gory"?(g=y=3,g+=Le(-p*150,0,2.5),y+=Le(p*150,0,2.5)):(g=5.5+Le(-p*900,0,9),y=5.5+Le(p*900,0,9)),this.bl[v]=g,this.br[v]=y}this.bl=this.blur(this.bl,10),this.br=this.blur(this.br,10),this.cell=24,this.hash=new Map;for(let v=0;v<d;v++){let p=Math.floor(this.x[v]/24)+","+Math.floor(this.z[v]/24);(this.hash.get(p)||this.hash.set(p,[]).get(p)).push(v)}this.line=this.raceLine(),this.vmax=null}blur(e,t){let n=e.length,s=new Float32Array(n);for(let r=0;r<n;r++){let o=0,a=0;for(let l=-t;l<=t;l++){let c=1-Math.abs(l)/(t+1);o+=e[(r+l+n*2)%n]*c,a+=c}s[r]=o/a}return s}raceLine(){let e=this.N,t=new Float32Array(e),n=this.W-1.55,s=o=>this.x[o]+this.tz[o]*t[o],r=o=>this.z[o]-this.tx[o]*t[o];for(let o=0;o<500;o++){let a=o<250?6:2;for(let l=0;l<e;l++){let c=(l+e-a)%e,h=(l+a)%e,u=(s(c)+s(h))/2,f=(r(c)+r(h))/2,d=(u-this.x[l])*this.tz[l]-(f-this.z[l])*this.tx[l];t[l]=Le(ut(t[l],d,.55),-n,n)}}return this.blur(t,3)}speedProfile(e,t,n){let s=this.N,r=new Float32Array(s),o=this.ds,a=c=>this.x[(c+s)%s]+this.tz[(c+s)%s]*this.line[(c+s)%s],l=c=>this.z[(c+s)%s]-this.tx[(c+s)%s]*this.line[(c+s)%s];for(let c=0;c<s;c++){let u=a(c)-a(c-4),f=l(c)-l(c-4),d=a(c+4)-a(c),m=l(c+4)-l(c),v=Math.hypot(u,f),p=Math.hypot(d,m),g=Math.abs(u*m-f*d)/(v*p)/((v+p)/2)+1e-5;r[c]=Math.min(t,Math.sqrt(e/g))}for(let c=0;c<2;c++)for(let h=s-1;h>=0;h--){let u=r[(h+1)%s];r[h]=Math.min(r[h],Math.sqrt(u*u+2*n*o))}return r}locate(e,t,n=-1){let s=-1,r=1e9,o=this.N,a=u=>{let f=(this.x[u]-e)**2+(this.z[u]-t)**2;f<r&&(r=f,s=u)};if(n>=0){for(let u=-14;u<=14;u++)a((n+u+o)%o);r>900&&(s=-1)}if(s<0){r=1e9;for(let u=1;u<4&&s<0;u+=2){let f=Math.floor(e/24),d=Math.floor(t/24);for(let m=-u;m<=u;m++)for(let v=-u;v<=u;v++){let p=this.hash.get(f+m+","+(d+v));p&&p.forEach(a)}}if(s<0)for(let u=0;u<o;u++)a(u)}let l=e-this.x[s],c=t-this.z[s],h=l*this.tx[s]+c*this.tz[s];return{i:s,s:s*this.ds+h,d:l*this.tz[s]-c*this.tx[s]}}at(e,t=0,n={}){let s=this.N,r=e/this.ds;r=(r%s+s)%s;let o=Math.floor(r),a=(o+1)%s,l=r-o,c=d=>d[o]+(d[a]-d[o])*l,h=c(this.tx),u=c(this.tz),f=Math.hypot(h,u);return h/=f,u/=f,n.i=o,n.tx=h,n.tz=u,n.x=c(this.x)+u*t,n.z=c(this.z)-h*t,n.y=c(this.y),n.ty=c(this.ty),n.k=c(this.smK),n.line=c(this.line),n.bl=c(this.bl),n.br=c(this.br),n}dist(e,t){let n=this.locate(e,t);return Math.hypot(e-this.x[n.i],t-this.z[n.i])}};var Ju="varying vec2 vU; void main(){ vU=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }",Ca=64,W_=`uniform float uZ; varying vec2 vU;
vec3 h33(vec3 p,float n){ p=mod(p,n); p=fract(p*vec3(.1031,.1030,.0973)); p+=dot(p,p.yxz+33.33); return fract((p.xxy+p.yxx)*p.zyx); }
float worley(vec3 p,float n){ p*=n; vec3 i=floor(p),f=fract(p); float d=1.; for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++)for(int z=-1;z<=1;z++){ vec3 o=vec3(float(x),float(y),float(z)); vec3 r=o+h33(i+o,n)-f; d=min(d,dot(r,r)); } return 1.-sqrt(d); }
float perlin(vec3 p,float n){ p*=n; vec3 i=floor(p),f=fract(p),u=f*f*f*(f*(f*6.-15.)+10.); 
#define GR(o) dot(h33(i+o,n)*2.-1.,f-o)
 return mix(mix(mix(GR(vec3(0.,0.,0.)),GR(vec3(1.,0.,0.)),u.x),mix(GR(vec3(0.,1.,0.)),GR(vec3(1.,1.,0.)),u.x),u.y),mix(mix(GR(vec3(0.,0.,1.)),GR(vec3(1.,0.,1.)),u.x),mix(GR(vec3(0.,1.,1.)),GR(vec3(1.,1.,1.)),u.x),u.y),u.z); }
void main(){ vec3 p=vec3(vU,uZ); float pf=0.,a=.5; for(int i=0;i<4;i++){ float n=4.*exp2(float(i)); pf+=a*perlin(p+float(i)*.13,n); a*=.5; } pf=clamp(pf*1.25+.5,0.,1.);
 float w1=worley(p,4.),w2=worley(p,8.),w3=worley(p,14.),w4=worley(p,22.); float wf=w1*.625+w2*.25+w3*.125; float pw=clamp((pf-(wf-1.)*-1.*.55+.0)/(1.-.55*(1.-wf)),0.,1.); pw=mix(pf,wf,.5)*.35+pw*.65; gl_FragColor=vec4(pw,w2*.625+w3*.25+w4*.125,w3*.6+w4*.4,pf); }`,xm=`
vec3 drift(vec3 d,vec2 o){ float y=max(d.y,.03); vec2 h=d.xz*1500./y+o; return normalize(vec3(h.x,1500.*d.y/y,h.y)); }
vec2 panoUV(vec3 d){ float e=asin(clamp(d.y,0.,1.))/1.5707963; return vec2(fract(atan(d.z,d.x)/6.2831853),pow(e,.625)); }`,q_=`precision highp sampler3D; varying vec2 vU; uniform sampler3D t3; uniform sampler2D uNoise; uniform vec3 uSunDir; uniform vec4 uCov; uniform float uT;
uniform vec4 uL; /* podstawa, szczyt, gestosc, postrzepienie */ uniform vec3 uSC,uAT,uAB,uSkyK,uHz; uniform vec4 uAt; /* sila atmosfery, zamglenie, chmury pierzaste, przeswit przy sloncu */
${$u}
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
 gl_FragColor=vec4(min(sky*T+L,vec3(40.)),T); }`,Vc=class{constructor(e,t,n){this.r=e;let s=n.cl;this.cam=new Ii(-1,1,1,-1,0,1);let r=new _t;r.setAttribute("position",new ht(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),this.quad=new et(r),this.quad.frustumCulled=!1,this.sc=new Ri,this.sc.add(this.quad),this.n3=new Go(Ca,Ca,Ca,{depthBuffer:!1,minFilter:bt,magFilter:bt,wrapS:wn,wrapT:wn}),this.n3.texture.wrapR=wn;let o=new Ct({vertexShader:Ju,fragmentShader:W_,uniforms:{uZ:{value:0}},depthTest:!1,depthWrite:!1});for(let f=0;f<Ca;f++)o.uniforms.uZ.value=(f+.5)/Ca,this.draw(o,this.n3,f);o.dispose();let[a,l,c,h]=[[896,288,40,3],[1280,400,48,4],[2560,768,96,6],[4096,1152,140,6]][t.lvl];this.w=a,this.h=l,this.rt=[0,1,2].map(()=>new Zt(a,l,{type:Kt,depthBuffer:!1,minFilter:bt,magFilter:bt,wrapS:wn}));let u=f=>({value:new G(...f)});this.mat=new Ct({vertexShader:Ju,fragmentShader:q_,defines:{NS:c,NL:h},depthTest:!1,depthWrite:!1,uniforms:{t3:{value:this.n3.texture},uNoise:We.uNoise,uSunDir:We.uSunDir,uCov:{value:We.uCov.value.clone()},uT:{value:0},uL:{value:new gt(...s.L)},uSC:u(s.sun),uAT:u(s.top),uAB:u(s.bot),uSkyK:u(s.sky),uHz:u(s.hz||[0,0,0]),uAt:{value:new gt(...s.at)}}}),this.skip=t.lvl<2?12:0,this.fr=0,this.bud=[.2,.25,.9,1.6][t.lvl],this.nx=16,this.ny=8,this.i=0,this.off=[0,1,2].map(()=>new we),this.u={uPA:{value:null},uPB:{value:null},uPK:{value:0},uDA:{value:new we},uDB:{value:new we}},this.set()}draw(e,t,n=0){let s=this.r,r=s.getRenderTarget();this.quad.material=e,s.setRenderTarget(t,n),s.render(this.sc,this.cam),s.setRenderTarget(r)}snap(){this.mat.uniforms.uCov.value.copy(We.uCov.value),this.mat.uniforms.uT.value=We.uTime.value}tile(e,t){let n=t%this.nx,s=Math.floor(t/this.nx),r=Math.round(n*e.width/this.nx),o=Math.round(s*e.height/this.ny);e.scissorTest=!0,e.scissor.set(r,o,Math.round((n+1)*e.width/this.nx)-r,Math.round((s+1)*e.height/this.ny)-o);let a=this.r.autoClear;this.r.autoClear=!1,this.draw(this.mat,e),this.r.autoClear=a}async full(e){this.snap();let t=new Zt(this.w>>1,this.h>>1,{type:Kt,depthBuffer:!1,minFilter:bt,magFilter:bt,wrapS:wn}),n=this.nx*this.ny;this.tile(t,0),await this.idle();let s=performance.now();for(let a=0;a<n;a++)this.tile(t,a),a%4===3&&(await this.idle(),e&&await e(a/n));this.ms=(performance.now()-s)*4;let r=new Ct({vertexShader:Ju,fragmentShader:"uniform sampler2D t; varying vec2 vU; void main(){ gl_FragColor=texture2D(t,vU); }",uniforms:{t:{value:t.texture}},depthTest:!1,depthWrite:!1});for(let a of this.rt)this.draw(r,a);r.dispose(),t.dispose();let o=Math.min(3e3,Math.max(96,this.ms/this.bud));this.ny=Math.max(6,Math.round(Math.sqrt(o*this.h/this.w*1.6))),this.nx=Math.ceil(o/this.ny);for(let a of this.off)a.set(this.mat.uniforms.uCov.value.x,this.mat.uniforms.uCov.value.y);this.set()}async idle(){let e=this.r.getContext(),t=e.fenceSync(e.SYNC_GPU_COMMANDS_COMPLETE,0);e.flush();for(let n=0;t&&n<400&&e.clientWaitSync(t,0,0)===e.TIMEOUT_EXPIRED;n++)await new Promise(s=>setTimeout(s,3));t&&e.deleteSync(t)}set(){this.u.uPA.value=this.rt[0].texture,this.u.uPB.value=this.rt[1].texture}step(){let e=this.nx*this.ny,t=We.uCov.value;this.skip&&this.fr++%this.skip||(this.i===0&&(this.snap(),this.off[2].set(t.x,t.y)),this.tile(this.rt[2],this.i),this.i++,this.i>=e&&(this.i=0,this.rt.push(this.rt.shift()),this.off.push(this.off.shift()),this.set()),this.u.uPK.value=this.i/e,this.u.uDA.value.set(t.x-this.off[0].x,t.y-this.off[0].y),this.u.uDB.value.set(t.x-this.off[1].x,t.y-this.off[1].y))}dispose(){for(let e of this.rt)e.dispose();this.n3.dispose(),this.mat.dispose(),this.quad.geometry.dispose()}};var X_=`
uniform sampler2D uPA,uPB; uniform float uPK,uGain; uniform vec2 uDA,uDB; varying vec3 vD; ${Yn} ${xm}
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
  gl_FragColor=vec4(c,1.); }`,Wc=class{constructor(e,t,n){this.cl=new Vc(e,t,n),this.u={...this.cl.u,uGain:{value:1},uSunDisk:{value:0},uGround:{value:new Ve}};let s=o=>new Ct({uniforms:{...We,...this.u},defines:o,vertexShader:"varying vec3 vD; void main(){ vD=position; vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position*800.,1.); gl_Position=p.xyww; gl_Position.z*=.99999; }",fragmentShader:(o.ENV?`uniform vec3 uGround;
`:"")+`uniform float uSunDisk;
`+X_,side:Ln,depthWrite:!1,depthFunc:ws}),r=new Rs(1,48,32);this.mesh=new et(r,s(t.lvl>1?{CUBIC:1}:{})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=1e3,this.mesh.layers.enable(1),this.mesh.layers.enable(2),this.envMesh=new et(r,s({ENV:1})),this.envMesh.frustumCulled=!1,this.envScene=new Ri,this.envScene.add(this.envMesh)}env(e){let t=new co(e),n=t.fromScene(this.envScene,0,.1,2e3);return t.dispose(),this.rt&&this.rt.dispose(),this.rt=n,n.texture}};var ju=`
uniform sampler2D uRefl; uniform vec2 uRes; uniform float uReflOn;
vec3 wetReflect(vec3 n,float blur){ vec2 uv=gl_FragCoord.xy/uRes; uv.x=1.-uv.x; vec2 o=vec2(-n.x,n.z)*.55; 
  float j=h21(gl_FragCoord.xy+fract(uTime)*71.)-.5; vec3 c=vec3(0.); float w=0.;
  for(int i=0;i<5;i++){ float t=(float(i)-1.6+j)*.5; float k=exp(-t*t*.8); vec2 q=clamp(uv+o*(.6+.3*float(i))+vec2(0.,t*blur),.002,.998); c+=min(textureLod(uRefl,q,0.).rgb,vec3(9.))*k; w+=k; }
  return c/w; }`,ym="vec3 nAt(vec3 t,float k){ return normalize(vec3((t.xy*2.-1.)*k,1.)); }";async function _m(i,e,t,n){let s=i.W,r=i.N,o=new Ot,a=e==="gory",l=e==="miasto",c=(U,B,Z=0)=>[i.x[U]+i.tz[U]*B,i.y[U]+Z,i.z[U]-i.tx[U]*B],[h,u,f,d,m]=await Promise.all([Hn("asphalt_d.webp",!0,!0,n.aniso),Hn("asphalt_n.webp",!1,!0,n.aniso),Hn(a?"dry_d.webp":"grass_d.webp",!0,!0,n.aniso),Hn("grass_n.webp",!1,!0,n.aniso),Hn(a?"grass_d.webp":"gravel_d.webp",!0,!0,n.aniso)]),v=[-1,-.75,-.5,-.25,0,.25,.5,.75,1],p=[];for(let U=0;U<r;U++)p.push(v.map(B=>c(U,B*s,.05*(1-B*B)-.05)));let g=Kn(p,(U,B)=>[v[B]*s,U*i.ds]),y=i.speedProfile(19,78,15),_=v.length,b=new Float32Array((r+1)*_*2);for(let U=0;U<=r;U++)for(let B=0;B<_;B++){let Z=U%r;b[(U*_+B)*2]=i.line[Z],b[(U*_+B)*2+1]=Le((y[Z]-y[(Z+6)%r])*.55,0,1)+Math.min(1,Math.abs(i.smK[Z])*30)*.5}g.setAttribute("aRd",new ht(b,2));let w=i.L.toFixed(3),S=`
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
    float rgh=mix(mix(.80,.52,ln*str*.8),mix(.30,.05,puddle),wetA); rgh=mix(rgh,.45,wl*.4*(1.-wetA)); float lineW=wl;`,x={uRain:We.uRain??={value:0}},M=Tn(new Wt({map:h,normalMap:u,roughness:1,metalness:0,envMapIntensity:.9}),{u:x,pv:"attribute vec2 aRd; varying vec2 vRd; varying vec2 vEx; varying vec3 vT;",v0:"vRd=uv; vEx=aRd;",pf:"varying vec2 vRd; varying vec2 vEx; "+ym+ju,map:S,rough:"roughnessFactor=rgh;",nrm:"{ vec3 dp1=dFdx(wPos),dp2=dFdy(wPos); vec2 d1=dFdx(vRd),d2=dFdy(vRd); vec3 T=normalize(dp1*d2.y-dp2*d1.y),Bt=normalize(dp2*d1.x-dp1*d2.x); if(d1.x*d2.y-d2.x*d1.y<0.){T=-T;Bt=-Bt;} vec3 up=vec3(0.,1.,0.); vec3 wn=normalize(T*nT.x+Bt*nT.y+up*nT.z); normal=normalize((viewMatrix*vec4(wn,0.)).xyz); }",end:`
    if(uNight>.5){ // sodowe i neonowe swiatlo latarni liczone analitycznie
      float P=36.; float ds=mod(vRd.y+P*.5,P)-P*.5; float sd=mod(floor((vRd.y+P*.5)/P),2.)<.5?1.:-1.; float dx=vRd.x-sd*${(s-1.6).toFixed(2)}; float r2=ds*ds+dx*dx; float pool=1./(1.+r2*.030); pool*=pool; outgoingLight+=diffuseColor.rgb*vec3(1.0,.74,.46)*pool*3.8;
      float P2=54.; float k2=floor(vRd.y/P2); float d2=mod(vRd.y,P2)-P2*.5; float h=h11(k2+3.); vec3 nc=.55+.45*cos(6.283*(h+vec3(0.,.33,.67))); nc=mix(nc,vec3(1.,.12,.45),step(.6,h)); float sd2=h11(k2*1.7)<.5?1.:-1.; float ed=(${s.toFixed(1)}+2.5-vRd.x*sd2); outgoingLight+=diffuseColor.rgb*nc*7./(1.+ed*ed*.12+d2*d2*.02);
    }
    if(uReflOn>.5&&uWet>.05){ vec3 wn=normalize((vec4(normal,0.)*viewMatrix).xyz); vec3 V=normalize(cameraPosition-wPos); float ndv=max(V.y,.0); float F=.025+.975*pow(1.-ndv,5.); F=mix(F*.72,min(F*1.9+.05,1.),puddle)*(1.-lineW*.25); vec3 rc=wetReflect(vec3(wn.x*viewMatrix[0][0]+wn.z*viewMatrix[2][0],0.,wn.x*viewMatrix[0][2]+wn.z*viewMatrix[2][2]),mix(.11,.022,puddle)); vec3 spec=reflectedLight.indirectSpecular; outgoingLight=outgoingLight-spec*uWet+rc*F*uWet*mix(1.,.50,smoothstep(25.,130.,length(vViewPosition))); }`}),I=new et(g,M);I.receiveShadow=!0,I.layers.enable(2),I.frustumCulled=!1,I.renderOrder=1,o.add(I);let A=U=>{let B=[],Z=[],se=[0,.12,.3,.55,.8,1,1.35];for(let ae=0;ae<r;ae++){let re=(U>0?i.bl:i.br)[ae],de=se.map((Ie,Me)=>{let ke=s+Ie*re+(Me===6?6:0),ie=-.012-(Me===0?0:.03);return l||(ie+=Me===6?a?-.1:-.6:0),c(ae,U*ke,ie)});U<0&&de.reverse(),B.push(de)}let te=Kn(B,(ae,re)=>{let de=U<0?6-re:re,Ie=(U>0?i.bl:i.br)[ae%r];return[U*(s+se[de]*Ie),ae*i.ds]}),j=new Float32Array((r+1)*7*2);for(let ae=0;ae<=r;ae++)for(let re=0;re<7;re++){let de=U<0?6-re:re,Ie=(ae*7+re)*2;j[Ie]=se[de];let Me=(U>0?i.bl:i.br)[ae%r];j[Ie+1]=Le((Me-6.5)/5,0,1)}return te.setAttribute("aRd",new ht(j,2)),te},z=Tn(new Wt({map:f,normalMap:d,roughness:1}),{dull:!l,u:{tGr:{value:m},tAs:{value:h}},pv:"attribute vec2 aRd; varying vec2 vRd; varying vec2 vEx;",v0:"vRd=uv; vEx=aRd;",pf:"varying vec2 vRd; varying vec2 vEx; uniform sampler2D tGr; uniform sampler2D tAs;"+ym+ju,map:`vec2 q=vRd; float n1=texture2D(uNoise,q/47.).r,n2=texture2D(uNoise,q/9.).g; float e=abs(q.x)-${s.toFixed(2)};
      ${l?"vec3 col=vec3(.10,.10,.105)*(.6+texture2D(tAs,q/1.8).g*5.)*(.7+.5*n1); float sl=step(fract(q.y/1.5),.02)+step(fract(q.x/1.5),.02); col*=1.-.35*min(sl,1.); col*=mix(1.,.5,uWet); float gr=0.; float puddle=smoothstep(.5,.7,n1)*uWet;":a?"vec3 a=texture2D(map,q/3.1).rgb,b=texture2D(tGr,q/2.6).rgb; vec3 col=mix(b*vec3(.70,.84,.44),a*vec3(.80,.76,.56),smoothstep(.30,.62,n1+n2*.4-.18))*(.50+.35*n1); float ap=1.-smoothstep(.55,.95,e+(n2-.5)*.6); vec3 as=vec3(.070,.070,.073)*(.5+texture2D(tAs,q/2.7).g*4.); col=mix(col,as,ap*.94); float gr=1.-ap; float puddle=0.;":`vec3 g1=texture2D(map,q/2.3).rgb,g2=texture2D(map,q.yx/8.7).rgb; vec3 col=mix(g1,g2,.45)*vec3(.66,.86,.40)*(.42+.62*n1); col=mix(col,col*vec3(1.55,1.2,.75),smoothstep(.5,.75,n2)*.55);
        float gr=1.; vec3 gv=texture2D(tGr,q/2.1).rgb*vec3(1.0,.98,.95)*.62; float gz=vEx.y*smoothstep(1.6,2.2,e+n2*.6)*(1.-smoothstep(.93,1.,vEx.x)); col=mix(col,gv,gz); 
        float ap=1.-smoothstep(1.25,1.6,e+(n2-.5)*.5); vec3 as=vec3(.075,.074,.075)*(.5+texture2D(tAs,q/2.7).g*4.); as=mix(as,vec3(.15,.12,.08),n2*.5); col=mix(col,as,ap*.92); gr=1.-ap;
        float mow=step(.5,fract(q.y/13.)); col*=1.-.07*mow*gr*(1.-gz); float puddle=0.; col*=mix(1.,.55,uWet);`} 
      diffuseColor.rgb=col;`,rough:`roughnessFactor=mix(.95,${l?".12":".55"},uWet);`,nrm:`{vec3 nT=nAt(texture2D(normalMap,q/2.3).rgb,${l?".0":"1.6*gr"}); vec3 wn=normalize((vec4(normal,0.)*viewMatrix).xyz); wn=normalize(wn+vec3(nT.x,0.,nT.y)*.8); normal=normalize((viewMatrix*vec4(wn,0.)).xyz);}`,end:l?"{ float P=36.; float ds=mod(vRd.y+P*.5,P)-P*.5; float r2=ds*ds+e*e; float pool=1./(1.+r2*.04); outgoingLight+=diffuseColor.rgb*vec3(1.,.74,.46)*pool*pool*4.; if(uReflOn>.5){ vec3 V=normalize(cameraPosition-wPos); float F=.03+.97*pow(1.-max(V.y,0.),5.); outgoingLight+=wetReflect(vec3(0.),.12)*F*.8*uWet; } }":""});for(let U of[1,-1]){let B=new et(A(U),z);B.receiveShadow=!0,B.layers.enable(2),B.frustumCulled=!1,B.renderOrder=3,o.add(B)}{let U=Tn(new Wt({roughness:.6}),{pv:"varying vec2 vRd;",v0:"vRd=uv;",pf:"varying vec2 vRd;"+ju,map:`vec2 q=vRd; float py=fwidth(q.y)+1e-4; float ph=fract(q.y/${l?"2.":"3.2"}); float w=py/3.2; float c=smoothstep(.5-w,.5+w,ph)-smoothstep(1.-w,1.,ph); c=mix(c,.5,clamp(w*1.4,0.,1.));
      float n=texture2D(uNoise,q/vec2(1.3,7.)).b,n2=texture2D(uNoise,q/vec2(3.,31.)).g; vec3 col=mix(vec3(.50,.035,.028),vec3(.62,.60,.56),c); col*=.55+.6*n; col=mix(col,vec3(.045),smoothstep(.45,.75,n2)*.62); 
      ${l||a?"":"float gb=smoothstep(1.02,1.06,q.x); col=mix(col,vec3(.05,.20,.09)*(.6+.6*n),gb);"} col*=mix(1.,.62,uWet); diffuseColor.rgb=col;`,rough:"roughnessFactor=mix(.72,.16,uWet);",end:"if(uReflOn>.5&&uWet>.05){ vec3 V=normalize(cameraPosition-wPos); float F=.03+.97*pow(1.-max(V.y,0.),5.); outgoingLight+=wetReflect(vec3(0.),.08)*F*.6*uWet; }"});for(let B of[1,-1]){let Z=[],se=!1;for(let ae=0;ae<r;ae++){let re=i.wide[ae]*B,de=l?Math.abs(i.wide[ae])>.006:re>.0035||re<-.0042||i.wide[(ae+r-26)%r]*B<-.006,Me=(l?[[-.02,0],[.25,.05],[.55,.055],[.6,-.02]]:a?[[-.02,-.004],[.25,.03],[.85,.07],[.95,-.05]]:[[-.02,-.004],[.25,.03],[.95,.075],[1.02,.03],[1.9,.02],[1.92,-.05]]).map(ke=>c(ae,B*(s+ke[0]),ke[1]));B<0&&Me.reverse(),Me.skip=!de,se||=de,Z.push(Me)}let te=Z[0].length,j=l?[0,.25,.55,.6]:a?[0,.25,.85,.95]:[0,.25,.95,1.02,1.9,1.92];if(se){let ae=new et(Kn(Z,(re,de)=>[j[B<0?te-1-de:de],re*i.ds]),U);ae.receiveShadow=!0,ae.layers.enable(2),ae.frustumCulled=!1,o.add(ae)}}}return t.add(o),{grp:o,road:I,mat:M}}var Mm="uniform sampler2D uSM; uniform mat4 uSMm; uniform float uSMon; float shd(vec3 w){ if(uSMon<.5)return 1.; vec4 s=uSMm*vec4(w,1.); vec3 u=s.xyz/s.w; if(any(lessThan(u,vec3(.01)))||any(greaterThan(u,vec3(.99))))return 1.; return step(u.z-.0012,textureLod(uSM,u.xy,0.).r); }",pr={uSM:{value:null},uSMm:{value:new Ze},uSMon:{value:0}};function bm(i,e,t){let n=i.N,s=t==="gory",r=new Float32Array(n*8);for(let p=0;p<n;p++)r.set([i.x[p],i.y[p],i.z[p],i.bl[p]],p*4),r.set([i.tx[p],i.tz[p],i.br[p],0],(n+p)*4);let o=new Gi(r,n,2,si,En);o.needsUpdate=!0;let a=[0,0,3e4,85e3][e.lvl],l=[0,0,62,100][e.lvl],c=ri(77),h=new ti,u=[];for(let p=0;p<4;p++)u.push(p,-1,0,p,1,0,p,0,1);h.setAttribute("position",new ht(new Float32Array(u),3));let f=new Float32Array(a*4);for(let p=0;p<a*4;p++)f[p]=c();h.setAttribute("aR",new It(f,4)),h.instanceCount=a;let d={...We,...pr,uTr:{value:o},uCS:{value:0},uL:{value:i.L}},m=new Ct({uniforms:d,side:2,vertexShader:`attribute vec4 aR; uniform sampler2D uTr; uniform float uCS,uL; varying vec3 vC; varying vec3 vW; ${Yn} ${Mm}
    uniform vec3 uSunCol,uAmb;
    void main(){ const float LEN=${l.toFixed(1)}; float s=mod(aR.x*LEN-uCS,LEN)-7.+uCS; float ce=floor((uCS-7.+mod(aR.x*LEN-uCS,LEN))/LEN); float S=mod(s,uL)/uL*${n.toFixed(1)}; int i=int(S),j=(i+1)%${n}; i=i%${n}; float f=fract(S);
      vec4 a=mix(texelFetch(uTr,ivec2(i,0),0),texelFetch(uTr,ivec2(j,0),0),f),c=mix(texelFetch(uTr,ivec2(i,1),0),texelFetch(uTr,ivec2(j,1),0),f); float sd=aR.y<.5?-1.:1.; float r2=fract(aR.y*2.); float b=sd>0.?a.w:c.z; r2=fract(r2+ce*.618);
      float e=mix(${s?".75":"1.55"},b+${s?"3.2":"2.4"},r2); float d=sd*(${i.W.toFixed(2)}+e); vec3 w=vec3(a.x+c.y*d,a.y-.045,a.z-c.x*d); ${s?"w.y-=smoothstep(b,b+4.,e)*.3;":"w.y-=max(0.,e-b)*.1;"}
      float n1=texture2D(uNoise,w.xz/47.).r,n2=texture2D(uNoise,w.zx/9.).g; float k=${s?"smoothstep(.25,.6,n1+n2*.3)":"1.-step(.02,clamp((b-6.5)/5.,0.,1.)*smoothstep(1.3,1.9,e)*(1.-step(.95,e/b)))"}; k*=smoothstep(.0,.35,n2+.12); float edge=smoothstep(b-.9,b+.2,e); 
      float dist=length(w-cameraPosition); k*=smoothstep(LEN-6.,LEN*.55,dist); float H=(.055+.075*aR.z+edge*(.10+.20*aR.w))*k*${s?"1.35":"1."}; float bl=position.x; float an=aR.w*6.28+bl*1.9; vec2 o=vec2(cos(an),sin(an)); vec3 q=w; q.xz+=o*.05*(.4+aR.z)*k;
      vec3 vd=cameraPosition-w; vec2 sdv=normalize(vec2(vd.z,-vd.x)+1e-4); float wd=(.0045+dist*.00055)*position.y*k; q.xz+=sdv*wd; float wi=sin(uTime*2.1+w.x*.35+w.z*.27)*.18+sin(uTime*5.3+aR.w*30.)*.06; q.y+=H*position.z; q.xz+=(o*(.45+.5*aR.z)+vec2(wi))*H*position.z;
      vW=q; float sh=cloudShadow(q)*shd(w+vec3(0.,.08,0.)); vec3 v=normalize(-vd); float back=pow(max(dot(v,uSunDir),0.),3.); vec3 alb=${s?"mix(vec3(.20,.17,.085),vec3(.085,.115,.035),n1)":"mix(vec3(.050,.082,.018),vec3(.105,.120,.036),clamp(n2*.8+aR.z*.4,0.,1.))"}*(.62+.6*aR.w); alb*=mix(1.,.6,uWet);
      vC=alb*(uSunCol*sh*(.34+.9*back*vec3(1.1,1.,.4))+uAmb*.95)*mix(.30,1.15,position.z); gl_Position=k<.02?vec4(2.,2.,2.,1.):projectionMatrix*viewMatrix*vec4(q,1.); }`,fragmentShader:`varying vec3 vC,vW; ${Yn} void main(){ gl_FragColor=vec4(applyFog(vC,vW,cameraPosition),1.); }`}),v=new et(h,m);return v.frustumCulled=!1,v.renderOrder=3,v.step=(p,g)=>{d.uCS.value=(g?p:p-l+14)+i.L},v}function Y_(i){return un(1024,512,e=>{let t=ri(9);e.clearRect(0,0,1024,512);let n=i.width/1024;e.save(),e.drawImage(i,140*n,384*n,110*n,92*n,0,4,508,248),e.translate(508,0),e.scale(-1,1),e.drawImage(i,4*n,394*n,127*n,84*n,0,260,508,248),e.restore();let s=document.createElement("canvas");s.width=s.height=512;let r=s.getContext("2d");r.beginPath();for(let a=0;a<150;a++){let l=t()*6.28,c=Math.pow(t(),.6)*225,h=256+Math.cos(l)*c,u=256+Math.sin(l)*c,f=13+t()*13,d=t()*3.14;r.moveTo(h+Math.cos(d)*f,u+Math.sin(d)*f),r.ellipse(h,u,f,f*.52,d,0,6.29)}r.fillStyle="#fff",r.fill(),r.globalCompositeOperation="source-in";let o=i.width/1024;r.drawImage(i,88*o,800*o,120*o,120*o,0,0,512,512),e.drawImage(s,512,0)},{srgb:!0})}function K_(i,e){let t=ri(e),n=[],s=[],r=[],o=[],a=[],l=(u,f,d,m,v,p,g,y)=>(n.push(u,f,d),s.push(m,v),r.push(p[0],p[1],p[2]),o.push(g,y),n.length/3-1),c=(u,f,d,m,v,p,g,y)=>{let b=n.length/3;for(let w=0;w<2;w++)for(let S=0;S<=7;S++){let x=S/7*6.2832,M=w?y:g,I=Math.cos(x),A=Math.sin(x);l((w?m:u)+I*M,w?v:f,(w?p:d)+A*M,S/7,w*3,[I,0,A],.8,1)}for(let w=0;w<7;w++)a.push(b+w,b+w+7+1,b+w+1,b+w+1,b+w+7+1,b+w+7+2)};if(i==="con"){c(0,0,0,0,1,0,.013,.002);let u=34;for(let f=0;f<u;f++){let d=.13+.85*Math.pow(f/(u-1),.92),m=.235*Math.pow(1-(d-.1)/.93,.8)*(.82+.36*t())+.012,v=d>.9?5:8,p=t()*6.28;for(let g=0;g<v;g++){if(t()<.07)continue;let y=p+g/v*6.283+(t()-.5)*.5,_=m*(.72+.5*t()),b=-.16-.24*(1-d)+(d>.8?.45:0)+t()*.14,w=Math.cos(y),S=Math.sin(y),x=_*.4,M=t()<.5?0:.5,I=(t()-.5)*.8;for(let A of[I,I+1.25]){let z=-S*Math.cos(A)*x,U=Math.sin(A)*x,B=w*Math.cos(A)*x,Z=w*_,se=b*_,te=S*_,j=(re,de,Ie)=>{let Me=[re*2.4,.55+(de-d),Ie*2.4],ke=Math.hypot(...Me)||1;return Me.map(ie=>ie/ke)},ae=l(-z,d-U,-B,0,M+.5,j(w*.05,d,S*.05),.3,0);l(z,d+U,B,0,M,j(w*.05,d,S*.05),.3,0),l(Z-z,d+se-U,te-B,.5,M+.5,j(Z,d,te),1,0),l(Z+z,d+se+U,te+B,.5,M,j(Z,d,te),1,0),a.push(ae,ae+2,ae+1,ae+1,ae+2,ae+3)}}}}else{c(0,0,0,.015,.3,0,.028,.019);let f=[];for(let d=0;d<9;d++){let m=d*2.4+t(),v=d<2?.05:.13+.1*t(),p=.5+.36*t()*(d<2?1.2:1);f.push([Math.cos(m)*v,Math.min(.86,p),Math.sin(m)*v,.115+.055*t()]),c(.015,.3-.02,0,f[d][0]*.8,f[d][1]-.03,f[d][2]*.8,.012,.004)}for(let d of f)for(let m=0;m<30;m++){let v=t()*6.283,p=t()*2-1,g=Math.sqrt(1-p*p),y=d[3]*(.55+.5*t()),_=[Math.cos(v)*g,p*.8,Math.sin(v)*g],b=d[0]+_[0]*y,w=d[1]+_[1]*y,S=d[2]+_[2]*y,x=.045+.028*t(),M=[b*1.6+_[0]*.5,(w-.52)*1.6+_[1]*.4+.12,S*1.6+_[2]*.5],I=Math.hypot(...M)||1,A=M.map(de=>de/I),z=Math.max(.3,Math.min(1,.32+Math.hypot(b*2.6,(w-.55)*2.2,S*2.6)*.95)),U=[t()-.5,t()-.5,t()-.5],B=Math.hypot(...U),Z=U.map(de=>de/B),se=[_[1]*Z[2]-_[2]*Z[1],_[2]*Z[0]-_[0]*Z[2],_[0]*Z[1]-_[1]*Z[0]],te=Math.hypot(...se)||1,j=se.map(de=>de/te),ae=[j[1]*_[2]-j[2]*_[1],j[2]*_[0]-j[0]*_[2],j[0]*_[1]-j[1]*_[0]],re=n.length/3;for(let[de,Ie,Me,ke]of[[-1,-1,.5,0],[1,-1,1,0],[-1,1,.5,1],[1,1,1,1]])l(b+(j[0]*de+ae[0]*Ie)*x,w+(j[1]*de+ae[1]*Ie)*x,S+(j[2]*de+ae[2]*Ie)*x,Me,ke,A,z,0);a.push(re,re+1,re+2,re+2,re+1,re+3)}}let h=new ti;for(let[u,f,d]of[["position",n,3],["uv",s,2],["normal",r,3],["aA",o,2]])h.setAttribute(u,new ht(new Float32Array(f),d));return h.setIndex(a),h}var qc=class{constructor(e,t,n,s,r){this.A=e,this.B=t,this.R=[0,0,75,130][n.lvl];let o=Y_(s);o.anisotropy=n.lvl>2?8:4,this.max=[0,0,70,170][n.lvl],this.k=[];let a=new Ct({uniforms:{...We,...pr,t:{value:o},uR:{value:this.R}},side:2,vertexShader:`attribute vec4 aP; attribute vec3 aQ; attribute vec2 aA; varying vec2 vU; varying vec3 vW,vN; varying vec4 vA; uniform float uTime,uR;
      void main(){ float c=cos(aQ.x),s=sin(aQ.x); vec3 p=position; p.xz*=aQ.y; p.xz=mat2(c,s,-s,c)*p.xz; vec3 n=normal; n.xz=mat2(c,s,-s,c)*n.xz; vN=n; vec3 w=aP.xyz+p*aP.w; float sw=(.012+.02*length(p.xz))*p.y*aP.w; w.x+=sin(uTime*1.3+aP.x*.3+p.y*4.)*sw*.5; w.z+=sin(uTime*1.7+aP.z*.3+p.x*9.)*sw*.4; vW=w; vU=uv; vA=vec4(aA,aQ.z,distance(aP.xz,cameraPosition.xz)/uR); gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }`,fragmentShader:`uniform sampler2D t; uniform vec3 uSunCol,uAmb; varying vec2 vU; varying vec3 vW,vN; varying vec4 vA; ${Yn} ${Mm}
      void main(){ float dz=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))); if(vA.w>.84+.16*dz)discard; vec3 alb; float leaf=1.-vA.y; if(vA.y>.5){ float n=texture2D(uNoise,vU*vec2(.5,.9)).g; alb=vec3(.115,.085,.062)*(.35+1.1*n); } else { vec4 s=texture2D(t,vU); vec2 dd=fwidth(vU)*1024.; float lod=max(0.,log2(max(dd.x,dd.y))); if(s.a*(1.+lod*.16)<.46)discard; alb=s.rgb*1.45*mix(vec3(1.),vec3(1.25,1.02,.70),vA.z*.7); }
        vec3 n=normalize(vN),vd=normalize(cameraPosition-vW); float cs=cloudShadow(vW); float ndl=dot(n,uSunDir); float w=max(0.,(ndl+.35*leaf)/(1.+.35*leaf)); float back=pow(max(dot(-vd,uSunDir),0.),4.)*leaf*vA.x; vec3 c=alb*(uSunCol*cs*(w*.36*mix(.4,1.,vA.x)+back*.55*vec3(1.2,1.,.35))+uAmb*(.55+.45*n.y)*vA.x*1.05); c*=mix(1.,.6,uWet); gl_FragColor=vec4(applyFog(c,vW,cameraPosition),1.); }`});for(let[l,c]of[["con",3],["con",14],["lis",5],["lis",21]]){let h=K_(l,c),u=new It(new Float32Array(this.max*4),4),f=new It(new Float32Array(this.max*3),3);u.setUsage(hn),f.setUsage(hn),h.setAttribute("aP",u),h.setAttribute("aQ",f),h.instanceCount=0;let d=new et(h,a);d.frustumCulled=!1,d.renderOrder=2,d.layers.enable(1),n.lvl>2&&d.layers.enable(2),r.add(d),this.k.push({g:h,a:u,b:f,n:0})}this.lx=1e9,this.lz=1e9}step(e){if(Math.hypot(e.x-this.lx,e.z-this.lz)<3)return;this.lx=e.x,this.lz=e.z;let{A:t,B:n,k:s,max:r}=this,o=(this.R+4)**2;for(let a of s)a.n=0;for(let a=0;a<t.length/4;a++){let l=a*4,c=t[l]-e.x,h=t[l+2]-e.z;if(c*c+h*h>o)continue;let u=n[l],f=(u<4?0:2)+(a&1),d=s[f];if(d.n>=r)continue;let m=[.86,.67,.98,.61,.52,.43,.29,.77][u];d.a.array.set([t[l],t[l+1],t[l+2],t[l+3]*m],d.n*4),d.b.array.set([a*2.4,(u<4?1:u<7?1.45:1.05)*(.9+.2*(a*7%10)/10),n[l+2]],d.n*3),d.n++}for(let a of s)a.g.instanceCount=a.n,a.a.needsUpdate=a.b.needsUpdate=!0}};function Sm(i){let e=new gi(1,72);e.rotateX(-Math.PI/2),e.scale(i.rx,1,i.rz),e.rotateY(i.a),e.translate(i.x,i.y,i.z);let t={...We},n=new Ct({uniforms:t,vertexShader:"varying vec3 vW; void main(){ vW=position; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }",fragmentShader:`uniform vec3 uSunCol,uAmb; varying vec3 vW; ${Yn}
    void main(){ vec3 V=normalize(vW-cameraPosition); float d=length(vW-cameraPosition); vec2 p=vW.xz; vec2 g=vec2(0.); float a=1.; for(int i=0;i<3;i++){ vec2 q=p*a/23.+uTime*vec2(.012,.017)*a*(i==1?-1.:1.); vec4 s=texture2D(uNoise,q),s2=texture2D(uNoise,q+.01); g+=vec2(s.g-s2.b,s.b-s2.r)*.5; a*=2.7; } float cal=smoothstep(.35,.65,texture2D(uNoise,p/310.).r); vec3 n=normalize(vec3(g.x*mix(.05,.20,cal),1.,g.y*mix(.05,.20,cal)));
      vec3 R=reflect(V,n); R.y=abs(R.y); float F=.02+.98*pow(1.-max(dot(-V,n),0.),5.); float up=smoothstep(.0,.55,R.y); vec3 sk=mix(uFogCol*1.25,uAmb*1.1,up); float s=max(dot(R,uSunDir),0.); sk+=uFogSun*pow(s,7.)*.9; float cs=cloudShadow(vW); vec3 c=mix(vec3(.010,.020,.022)*(uAmb*1.2+uSunCol*.05),sk,F); c+=uSunCol*cs*(pow(s,700.)*22.+pow(s,90.)*.55)*F; c*=mix(1.,.75,uWet); gl_FragColor=vec4(applyFog(c,vW,cameraPosition),1.); }`}),s=new et(e,n);return s.frustumCulled=!1,s.renderOrder=4,s.layers.enable(2),s}function An(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new _t;l.morphTargetsRelative=a;let c=0;for(let h=0;h<i.length;++h){let u=i[h],f=0,d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in u.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(u.attributes[m]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in u.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[m].length!==i[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;o[m]===void 0&&(o[m]=[]),o[m].push(u.morphAttributes[m]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=u.index.count;else if(u.attributes.position!==void 0)m=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,h),c+=m}}if(t){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let m=0;m<d.count;++m)u.push(d.getX(m)+h);h+=i[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=wm(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let v=0;v<o[h].length;++v)d.push(o[h][v][f]);let m=wm(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}}return l}function wm(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?En:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new ht(o,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let f=0,d=h.count;f<d;f++)for(let m=0;m<t;m++){let v=h.getComponent(f,m);a.setComponent(f+u,m,v)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}var Am=new Float64Array(1),Em=new Int32Array(Am.buffer);function Rm(i,e=1e-4){e=Math.max(e,Number.EPSILON);let t=i.getIndex(),n=Object.values(i.attributes),s=0;for(let S of n)s+=S.itemSize;let r=n.length>0?n[0].count:0,o=t?t.count:r,a=e*.5,l=Math.pow(10,Math.log10(1/e)),c=a*l,h=new Float64Array(r*s),u=0;for(let S of n){let x=S.itemSize;for(let M=0;M<r;M++)for(let I=0;I<x;I++){let A=Math.trunc(S.getComponent(M,I)*l+c)+0;h[M*s+u+I]=A===A?A:.5}u+=x}let f=1;for(;f<r*2;)f<<=1;let d=f-1,m=new Uint32Array(f).fill(4294967295),v=new Uint32Array(r).fill(4294967295),p=new Uint32Array(r),g=new Uint32Array(o),y=0;for(let S=0;S<o;S++){let x=t?t.getX(S):S,M=v[x];if(M===4294967295){let I=x*s,A=-2128831035;for(let U=0;U<s;U++)Am[0]=h[I+U],A^=Em[0]^Em[1],A=Math.imul(A,2654435761),A^=A>>>16;A=Math.imul(A,2246822507),A^=A>>>13,A=Math.imul(A,3266489909),A^=A>>>16;let z=A&d;for(;;){let U=m[z];if(U===4294967295){p[y]=x,M=y++,m[z]=x;break}let B=U*s,Z=!0;for(let se=0;se<s;se++)if(h[B+se]!==h[I+se]){Z=!1;break}if(Z){M=v[U];break}z=z+1&d}v[x]=M}g[S]=M}let _=p.subarray(0,y),b=new Map,w=i.clone();for(let S in i.attributes)w.setAttribute(S,Tm(i.attributes[S],_,b));for(let S in i.morphAttributes)w.morphAttributes[S]=i.morphAttributes[S].map(x=>Tm(x,_,b));return w.setIndex(y>65535?new nr(g.buffer,1):new tr(g,1)),w}function Qu(i,e){if(e===Su)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===ao||e===Ea){let t=i.getIndex();if(t===null){let r=[],o=i.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===ao)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function Tm(i,e,t=new Map){let n=i.isInterleavedBufferAttribute,s=n?i.data:i,r=n?s.stride:i.itemSize,o=n?t.get(s):void 0;if(o===void 0){let l=new s.array.constructor(e.length*r);for(let c=0;c<e.length;c++)for(let h=0;h<r;h++)l[c*r+h]=s.array[e[c]*r+h];o=n?new s.constructor(l,r,s.meshPerAttribute):new i.constructor(l,i.itemSize,i.normalized,i.meshPerAttribute),o.setUsage(s.usage),n&&t.set(s,o)}let a=n?new i.constructor(o,i.itemSize,i.offset,i.normalized):o;return a.name=i.name,n||(a.gpuType=i.gpuType),a}var _n=(i,e,t)=>new G(i,e,t),Z_=()=>new Ze,WS=_n(0,1,0),Jt=(i,e,t,n,s,r,o=0)=>{let a=new pn(i,e,t);return a.rotateY(o),a.translate(n,s,r),a},Ut=(i,e={})=>Tn(new Wt(i),e);function po(i,e,t){let n=0,s=1,r=1;for(let o=0;o<4;o++)n+=s*(Math.sin(i*r*.0061+t+o*1.7+1.3*Math.sin(e*r*.0043+o))*Math.cos(e*r*.0057-t*2+o*2.3+1.1*Math.sin(i*r*.0049+o*3))),s*=.5,r*=2.07;return n}async function Cm(i,e,t,n){let s=new Ot;t.add(s);let r=i.N,o=i.W,a=ri(e==="miasto"?11:e==="gory"?23:5),l=e==="miasto",c=e==="gory",h={grp:s,upd:[],lamps:[]},u=P=>{for(let X of[].concat(P))n.lvl>1&&X.layers.enable(1),n.lvl>2&&X.layers.enable(2);return P},f=(P,X=!0)=>{if(Array.isArray(P)){for(let Y of P)f(Y,X);return P}return P.layers.enable(1),X&&P.layers.enable(2),P},d=(P,X,Y=0)=>(P=(P%r+r)%r,[i.x[P]+i.tz[P]*X,i.y[P]+Y,i.z[P]-i.tx[P]*X]),m=P=>Math.round(P/i.ds),v=P=>(P=(P%r+r)%r,Math.atan2(i.tx[P],i.tz[P])),p=h.cull=[],g=(P,X,Y,C={})=>{if(Y.length>40&&!C.whole){let N=new Map;for(let O of Y){let K=Math.floor(O.x/(C.cell||220))+","+Math.floor(O.z/(C.cell||220));(N.get(K)||N.set(K,[]).get(K)).push(O)}return[...N.values()].map(O=>{let K=g(P,X,O,{...C,whole:!0});if(K.frustumCulled=!0,K.computeBoundingSphere(),C.far){let Q=K.boundingSphere;p.push({m:K,x:Q.center.x,z:Q.center.z,r:Q.radius+C.far*(.7+.15*n.lvl)})}return K})}if(Y[0]?.t){let N=new _t;for(let K in P.attributes)N.setAttribute(K,P.attributes[K]);N.setIndex(P.index);let O=new Float32Array(Y.length*4);Y.forEach((K,Q)=>O.set(K.t,Q*4)),N.setAttribute("aT",new It(O,4)),P=N}let k=new Qn(P,X,Y.length),W=Z_(),F=new cn;return Y.forEach((N,O)=>{F.setFromEuler(new Cn(N.rx||0,N.ry||0,N.rz||0)),W.compose(_n(N.x,N.y,N.z),F,N.s?.isVector3?N.s:_n(N.s||1,N.s||1,N.s||1)),k.setMatrixAt(O,W),N.c&&k.setColorAt(O,N.c)}),k.castShadow=C.cast??!0,k.receiveShadow=C.recv??!0,k.frustumCulled=!1,s.add(k),k},y=1e9,_=-1e9,b=1e9,w=-1e9;for(let P=0;P<r;P++)y=Math.min(y,i.x[P]),_=Math.max(_,i.x[P]),b=Math.min(b,i.z[P]),w=Math.max(w,i.z[P]);let S=(y+_)/2,x=(b+w)/2,M=null;if(!l){let P=We.uSunDir.value,X=Math.hypot(P.x,P.z)||1,Y=P.x/X,C=P.z/X,k=Math.min((_-y)/2/Math.max(.01,Math.abs(Y)),(w-b)/2/Math.max(.01,Math.abs(C)));M={dx:Y,dz:C,t:k,rx:360,rz:200,y:c?-9:-8,a:Math.atan2(Y,C)},M.x=S+Y*(k+330),M.z=x+C*(k+330);let W=Sm({...M,rx:M.rx*1.2,rz:M.rz*1.2});s.add(W)}let I=(P,X)=>{if(!M)return!1;let Y=P-S,C=X-x,k=Y*M.dx+C*M.dz,W=Y*M.dz-C*M.dx;return Math.hypot(W/M.rx,(k-M.t-330)/M.rz)<1.25?2:k>M.t*.5&&k<M.t+640&&Math.abs(W)<120+Math.max(0,k-M.t)*.62},A=(P,X,Y)=>{let C=i.locate(P,X),k=C.d>0?i.bl[C.i]:i.br[C.i],W=Math.hypot(P-i.x[C.i],X-i.z[C.i]),F=i.y[C.i],N=W-o-k;if(l)return{h:-.08,d:W,e:N,q:C};let O=P-S,K=X-x,Q=Math.hypot(O/((_-y)/2+60),K/((w-b)/2+60)),ve=c?po(P*1.5,X*1.5,4)*16+10+Lt(.95,1.9,Q)*95*(1+.35*po(P*.8,X*.8,9)):po(P,X,2)*7+3+Lt(.95,1.75,Q)*62*(1+.4*po(P*.7,X*.7,7)),Oe=We.uSunDir.value.x,L=We.uSunDir.value.z,Te=Math.hypot(Oe,L)*Math.hypot(O,K)||1,me=1-.8*Lt(.55,.95,(O*Oe+K*L)/Te),le=ut(F-.05,F*.3+Math.max(ve*me,-3),Lt(c?6:16,c?85:170,N));if(M){let oe=P-S,De=X-x,Pe=oe*M.dx+De*M.dz,ye=oe*M.dz-De*M.dx,R=Lt(230,90,Math.abs(ye))*Lt(M.t*.35,M.t*.75,Pe)*Lt(10,90,N);le=ut(le,Math.min(le,F-1.5-Lt(20,170,N)*(F-M.y+1)),R);let E=Math.hypot(ye/M.rx,(Pe-M.t-330)/M.rz)+.1*po(P*2.2,X*2.2,6);le=ut(le,M.y-3,Lt(1.12,.86,E)),le=ut(le,Math.min(le,M.y+1.2),Lt(1.45,1.1,E)*.8)}return Y&&(le-=2.2*(1-Lt(1,c?11:14,N))),{h:le,d:W,e:N,q:C}};h.hAt=A;let[z,U,B]=await Promise.all([Hn(c?"dry_d.webp":"grass_d.webp",!0,!0,n.aniso),Hn(c?"rocky_n.webp":"grass_n.webp",!1,!0,n.aniso),Hn(c?"rocky_d.webp":"grass_d.webp",!0,!0,n.aniso)]);if(l){let P=new $t(2600,2600);P.rotateX(-Math.PI/2),P.translate(S,-.12,x);let X=new et(P,Ut({color:789518,roughness:.6}));X.frustumCulled=!1,X.layers.enable(2),s.add(X)}else{let P=n.terrain,X=640,Y=_-y+X*2,C=w-b+X*2,k=new $t(Y,C,P,P);k.rotateX(-Math.PI/2),k.translate(S,0,x);let W=k.attributes.position;for(let O=0;O<W.count;O++)W.setY(O,A(W.getX(O),W.getZ(O),!0).h);k.computeVertexNormals();let F=Ut({map:z,roughness:1},{dull:!0,u:{tR:{value:B}},pf:"uniform sampler2D tR;",map:`vec2 q=wPos.xz; vec3 a=texture2D(map,q/4.7).rgb,b=texture2D(map,q.yx/23.).rgb; float n1=texture2D(uNoise,q/170.).r,n2=texture2D(uNoise,q/31.).g; float slope=1.-normalize((vec4(normalize(vNormal),0.)*viewMatrix).xyz).y;
      ${c?"vec3 r=texture2D(tR,q/9.).rgb*texture2D(tR,q.yx/41.).rgb*2.2; vec3 col=mix(a,b,.5)*mix(vec3(.50,.58,.34),vec3(.70,.64,.44),smoothstep(.35,.65,n2))*(.40+.55*n1); col=mix(col,r*vec3(.44,.42,.40),clamp(smoothstep(.04,.20,slope)+smoothstep(.70,.78,n2)*.5,0.,1.)); float n4=texture2D(uNoise,vec2(q.x+q.y,wPos.y*2.+q.x-q.y)/37.).b; col=mix(col,vec3(.020,.028,.014)*(.4+1.4*n4),smoothstep(16.,34.,wPos.y+n1*14.)*.8);":"vec3 col=mix(a,b,.55)*vec3(.62,.82,.40)*(.32+.62*n1); col=mix(col,col*vec3(1.45,1.15,.7),smoothstep(.5,.7,n2)*.5); float n4=texture2D(uNoise,vec2(q.x+q.y,wPos.y*2.+q.x-q.y)/37.).b; col=mix(col,vec3(.017,.024,.010)*(.35+1.5*n4*n2),smoothstep(5.,13.,wPos.y));"} ${n.lvl<1?"/*":""} { float cl=texture2D(uNoise,q/67.+.3).g*.6+texture2D(uNoise,q.yx/11.).b*.4; float sb=smoothstep(.50,.60,cl)*(1.-smoothstep(.25,.5,slope)); col=mix(col,${c?"vec3(.040,.050,.020)":"vec3(.022,.034,.012)"}*(.5+1.3*texture2D(uNoise,q/3.1).b),sb*${c?".75":".55"}); }${n.lvl<1?"*/":""} col*=mix(1.,.6,uWet); diffuseColor.rgb=col;`,nrm:n.lvl>1?"{ vec2 q3=wPos.xz; vec3 wn=normalize((vec4(normal,0.)*viewMatrix).xyz); vec2 gg=vec2(0.); float am=1.; for(int i=0;i<3;i++){ float sc=i==0?43.:(i==1?11.:2.9); vec4 s0=texture2D(uNoise,q3/sc); gg+=vec2(s0.g-texture2D(uNoise,(q3+vec2(sc*.02,0.))/sc).g,s0.g-texture2D(uNoise,(q3+vec2(0.,sc*.02))/sc).g)*am*3.; am*=.8; } wn=normalize(wn+vec3(gg.x,0.,gg.y)); normal=normalize((viewMatrix*vec4(wn,0.)).xyz); }":""}),N=new et(k,F);N.receiveShadow=!0,N.frustumCulled=!1,f(N),N.layers.disable(1),N.renderOrder=4,s.add(N);for(let[O,K,Q,ve]of c?[[1250,210,3,[.07,.072,.062]],[1900,390,8,[.085,.085,.092]]]:[[1150,105,3,[.03,.042,.022]],[1750,190,8,[.034,.045,.033]]]){let Oe=[];for(let oe=0;oe<260;oe++){let De=oe/260*6.28318,Pe=.45+.3*Math.sin(De*3+Q)+.18*Math.sin(De*7+Q*2.1)+.1*Math.sin(De*17+Q)+.05*Math.sin(De*41)+.022*Math.sin(De*97+Q),ye=Math.cos(De),R=Math.sin(De),E=We.uSunDir.value,ee=(ye*E.x+R*E.z)/Math.hypot(E.x,E.z),Ae=Math.max(.12,Pe)*K*(1-.72*Lt(.72,.97,ee));Oe.push([0,.35,.7,.92,1].map(_e=>[S+ye*(O+_e*220+40*Math.sin(De*23+_e*5)),-12+Ae*_e*(1-.1*Math.sin(De*31+_e*9)),x+R*(O+_e*220)]).reverse())}let Te=Kn(Oe,(oe,De)=>[oe,De]),me=Ut({color:new Ve(...ve),roughness:1,side:2},{dull:!0,map:"float n=texture2D(uNoise,vec2(wPos.x+wPos.z,wPos.y*1.7)/190.).g,n3=texture2D(uNoise,vec2(wPos.x-wPos.z,wPos.y*2.)/47.).b; diffuseColor.rgb*=.35+1.1*n*n3*2.;"}),le=new et(Te,me);le.frustumCulled=!1,le.renderOrder=5,f(le),s.add(le)}}let Z=[],se=(P,X,Y)=>Z.some(C=>C.side===X&&(P-C.a+i.L)%i.L<(C.b-C.a+i.L)%i.L+Y*2&&(P-C.a+Y+i.L)%i.L<(C.b-C.a+i.L)%i.L+Y*2),te=(P,X)=>(X>0?i.bl:i.br)[(P%r+r)%r],j={color:9277589,metalness:.85,roughness:.42},ae=P=>{P(1),P(-1)},re=(P,X,Y,C,k={})=>{let W=[];for(let N=0;N<r;N++){let O=te(N,P),K=X.map(Q=>d(N,P*(o+O+Q[0]),Q[1]));P<0&&K.reverse(),K.skip=k.skip?k.skip(N):!1,W.push(K)}let F=new et(Kn(W,(N,O)=>Y(N*i.ds,P<0?X.length-1-O:O)),C);return F.castShadow=k.cast??!0,F.receiveShadow=!0,F.frustumCulled=!1,f(F),k.noRefl&&F.layers.disable(1),s.add(F),F};if(!l&&!c){let P=[],X=[[0,0],[-.03,.03],[-.085,.05],[-.085,.1],[-.03,.12],[-.02,.155],[-.03,.19],[-.085,.21],[-.085,.26],[-.03,.28],[0,.31]];for(let O of[.18,.56]){let K=Ut({...j,side:2},{pv:"varying vec2 vR;",v0:"vR=uv;",pf:"varying vec2 vR;",map:"float n=texture2D(uNoise,vR/vec2(9.,1.7)).g; float sm=step(fract(vR.x/4.),.012); diffuseColor.rgb*=(.55+.7*n)*(1.-.5*sm);",rough:"roughnessFactor=mix(.38,.62,n);"});ae(Q=>re(Q,X.map(ve=>[ve[0],ve[1]+O]),(ve,Oe)=>[ve,Oe/10],K,{cast:O>.5}))}let Y=un(4096,128,(O,K,Q)=>{let ve=[["#d8d5cd","#a32218"],["#16283f","#c9ccd0"],["#b98d1f","#1b1b1d"],["#d8d5cd","#1d4a35"],["#8e1b16","#d9d6cf"],["#1c1d20","#b4541a"],["#d6d3cb","#27456e"],["#24503c","#cfae45"]],Oe=K/8;ve.forEach((L,Te)=>{let me=Te*Oe;O.fillStyle=L[0],O.fillRect(me,0,Oe,Q),O.fillStyle=L[1];let le=Te%4;if(le===0)for(let oe=0;oe<6;oe++)O.beginPath(),O.moveTo(me+120+oe*48,Q),O.lineTo(me+170+oe*48,0),O.lineTo(me+192+oe*48,0),O.lineTo(me+142+oe*48,Q),O.fill();else if(le===1)O.fillRect(me+60,54,Oe-120,20),O.beginPath(),O.arc(me+Oe/2,64,40,0,7),O.fill(),O.fillStyle=L[0],O.beginPath(),O.arc(me+Oe/2,64,24,0,7),O.fill();else if(le===2)for(let oe=0;oe<5;oe++)O.beginPath(),O.moveTo(me+110+oe*62,18),O.lineTo(me+150+oe*62,64),O.lineTo(me+110+oe*62,110),O.lineTo(me+136+oe*62,110),O.lineTo(me+176+oe*62,64),O.lineTo(me+136+oe*62,18),O.fill();else O.fillRect(me,Q*.72,Oe,Q*.28),O.fillRect(me+70,24,150,46),O.fillRect(me+240,24,46,46),O.fillRect(me+306,24,46,46);O.fillStyle="rgba(0,0,0,.35)",O.fillRect(me,0,3,Q)})},{rep:!0}),C=Ut({map:Y,roughness:.55,side:2},{dull:!0,keepMap:!0,map:"float dn=texture2D(uNoise,wPos.xz/7.+wPos.y*.3).g; diffuseColor.rgb*=.62+.4*dn; "});ae(O=>re(O,[[.42,.95],[.4,1.95]],(K,Q)=>[O*K/36*1,Q],C)),ae(O=>re(O,[[.42,1.95],[.62,1.95]],(K,Q)=>[K/36,.98],C,{cast:!1,noRefl:!0}));let k=An([Jt(.1,1,.14,0,.45,0),Jt(.07,4.6,.07,.55,2.3,0),Jt(.05,.9,.05,.33,5,0,0)].map((O,K)=>(K===2&&(O.translate(-.33,-5,0),O.rotateZ(.75),O.translate(.28,4.9,0)),O))),W=[];for(let O=0;O<r;O++)for(let K of[1,-1]){let Q=d(O,K*(o+te(O,K)+.05));W.push({x:Q[0],y:Q[1],z:Q[2],ry:v(O)+(K>0?0:Math.PI)})}f(g(k,Ut({color:7172726,metalness:.8,roughness:.5}),W,{cast:n.lvl>1,far:420}));let F=un(256,256,(O,K,Q)=>{O.clearRect(0,0,K,Q),O.strokeStyle="rgba(150,154,158,1)",O.lineWidth=2.2;for(let ve=0;ve<=8;ve++)O.beginPath(),O.moveTo(ve*32,0),O.lineTo(ve*32,Q),O.stroke();O.lineWidth=2.2;for(let ve=0;ve<=8;ve++)O.beginPath(),O.moveTo(0,ve*32),O.lineTo(K,ve*32),O.stroke();O.lineWidth=7,O.strokeStyle="rgba(120,124,130,1)";for(let ve of[2,128])O.beginPath(),O.moveTo(0,ve),O.lineTo(K,ve),O.stroke()},{rep:!0}),N=yn(Ut({map:F,transparent:!0,side:2,metalness:.4,roughness:.6,depthWrite:!1}));ae(O=>{let K=re(O,[[.6,1.9],[.6,4.6],[.02,5.2]],(Q,ve)=>[Q/1.6,[0,1.7,2.2][ve]],N,{cast:!1,noRefl:!0,skip:Q=>!de(Q,O)});K.renderOrder=5})}function de(P,X){return!0}if(l){let P=await Hn("concrete_d.webp"),X=Ut({map:P,roughness:.7,color:12105917},{keepMap:!0,pv:"varying vec2 vR;",v0:"vR=uv;",pf:"varying vec2 vR;",map:"float n=texture2D(uNoise,wPos.xz/11.+wPos.y*.4).g; diffuseColor.rgb*=.28+.45*n; float st=smoothstep(.012,.0,abs(fract(vR.x/4.)-.5)-.488); diffuseColor.rgb*=1.-.6*st; float ch=step(.5,fract(vR.x/1.6)); float bd=step(.36,vR.y)*step(vR.y,.50); diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.42,.03,.025),vec3(.5),ch)*(.4+.7*n),bd*step(.55,fract(vR.x/96.)));",rough:"roughnessFactor=.42;",end:"{float P=36.; float ds=mod(vR.x+P*.5,P)-P*.5; float pool=1./(1.+ds*ds*.05); outgoingLight+=diffuseColor.rgb*vec3(1.,.72,.44)*pool*2.4; float k2=floor(vR.x/54.); float h=h11(k2+3.); vec3 nc=mix(.55+.45*cos(6.283*(h+vec3(0.,.33,.67))),vec3(1.,.12,.45),step(.6,h)); float d2=mod(vR.x,54.)-27.; outgoingLight+=diffuseColor.rgb*nc*3./(1.+d2*d2*.02);}"});ae(W=>re(W,[[-.02,0],[.08,.1],[.2,.35],[.24,1.05],[.42,1.05],[.42,0]],(F,N)=>[F,[0,.08,.33,.95,1,1.4][N]],X));let Y=un(128,128,(W,F,N)=>{W.strokeStyle="rgba(120,125,135,1)",W.lineWidth=3;for(let O=-4;O<8;O++)W.beginPath(),W.moveTo(O*32,0),W.lineTo(O*32+128,128),W.stroke(),W.beginPath(),W.moveTo(O*32+128,0),W.lineTo(O*32,128),W.stroke();W.lineWidth=6,W.beginPath(),W.moveTo(0,2),W.lineTo(F,2),W.stroke()},{rep:!0}),C=yn(Ut({map:Y,transparent:!0,side:2,depthWrite:!1}));ae(W=>{let F=re(W,[[.33,1.05],[.33,3.1]],(N,O)=>[N/.9,O*2.2],C,{cast:!1,noRefl:!0});F.renderOrder=5});let k=[];for(let W=0;W<r;W++)for(let F of[1,-1]){let N=d(W,F*(o+te(W,F)+.33),2);k.push({x:N[0],y:N[1],z:N[2]})}g(new Pn(.035,.035,2.2,5,1,!0),Ut(j),k,{cast:!1,far:260})}if(!l){let[P,X]=await Promise.all([Hn("trees_a.webp",!0,!1,4),Hn("trees_n.webp",!1,!1,2)]);P.anisotropy=n.lvl>1?4:1;let Y={...We,tA:{value:P},tN:{value:X},uNR:{value:n.lvl>1?[0,0,75,130][n.lvl]:0},uFace:{value:_n(0,0,0)}},C=Te=>`attribute vec4 aP; attribute vec4 aQ; varying vec2 vU; varying vec3 vW; varying vec3 vR3; varying float vTn; varying float vH; varying float vDs; uniform float uNR; ${Te?"uniform vec3 uSunDir;":""}
      void main(){ vec3 b=aP.xyz; ${Te?"vec3 f=normalize(vec3(uSunDir.x,0.,uSunDir.z));":"vec3 f=cameraPosition-b; f.y=0.; f=normalize(f);"} vec3 r=vec3(f.z,0.,-f.x); float H=aP.w; vec3 w=b+r*position.x*H*.5*aQ.y+vec3(0.,(position.y-.004)*H,0.); vW=w; vR3=r*sign(aQ.y); vTn=aQ.z; vH=position.y; vDs=uNR>0.?distance(b.xz,cameraPosition.xz)/uNR:9.;
      float s=aQ.x; vec2 c=vec2(mod(s,4.),1.-floor(s/4.)); vU=(c+vec2(position.x+.5,position.y))*vec2(.25,.5); gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }`,k=new Ct({uniforms:Y,vertexShader:C(!1),side:2,fragmentShader:`uniform sampler2D tA,tN; uniform vec3 uSunCol,uAmb; varying vec2 vU; varying vec3 vW; varying vec3 vR3; varying float vTn; varying float vH; varying float vDs; ${Yn}
      void main(){ vec4 t=texture2D(tA,vU); vec2 dd=fwidth(vU)*2048.; float lod=max(0.,log2(max(dd.x,dd.y))); if(t.a*(1.+lod*.28)<.42) discard; if(vDs<1.&&vDs<=.84+.16*fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))) discard; vec3 n=texture2D(tN,vU).xyz*2.-1.; vec3 F=normalize(vec3(-vR3.z,0.,vR3.x)); vec3 vd=normalize(cameraPosition-vW); if(dot(F,vd)<0.)F=-F; vec3 nn=normalize(vR3*n.x+vec3(0.,1.,0.)*(n.y+.15)+F*n.z);
        float cs=cloudShadow(vW); vec3 alb=t.rgb*1.55*mix(vec3(1.),vec3(1.35,1.02,.62),vTn); float ndl=dot(nn,uSunDir); float w=max(0.,(ndl+.35)/1.35); float back=pow(max(dot(-vd,uSunDir),0.),5.); 
        vec3 c=alb*(uSunCol*cs*(w*.30+back*.55*vec3(1.2,1.,.35))+uAmb*(.50+.5*nn.y)*(.35+.65*vH)); c*=mix(1.,.6,uWet); gl_FragColor=vec4(applyFog(c,vW,cameraPosition),1.); }`}),W=new Ct({uniforms:Y,vertexShader:C(!0),side:2,fragmentShader:"uniform sampler2D tA; varying vec2 vU; void main(){ if(texture2D(tA,vU).a<.4) discard; gl_FragColor=vec4(1.); }"}),F=[],N=[],O=(Te,me,le,oe,De)=>{let Pe=I(Te,me);if(Pe===2||Pe&&a()<.93)return;let ye=De??A(Te,me).h;F.push(Te,ye-.12,me,le),N.push(oe,a()<.5?1:-1,a()*a(),0)},K=[],Q=n.trees;if(c){let Te=0;for(;Te<Q*.55;){let le=a()*i.L,oe=a()<.5?1:-1,De=Math.floor(le/i.ds),Pe=2.2+a()*a()*60,ye=d(De,oe*(o+te(De,oe)+Pe));if(i.dist(ye[0],ye[2])<o+6.5||Math.sin(le*.017+oe*2)<-.45){Te+=.3;continue}O(ye[0],ye[2],a()<.7?10+a()*9:9+a()*4,a()<.62?a()<.5?2:3:a()<.5?0:4+Math.floor(a()*3)),Te++}let me=0;for(;me<Q*(n.lvl>1?.95:.3);){let le=a()*6.283,oe=.9+a()*.9,De=S+Math.cos(le)*((_-y)/2+60)*oe,Pe=x+Math.sin(le)*((w-b)/2+60)*oe,ye=A(De,Pe);if(ye.e<14||n.lvl>1&&po(De*4,Pe*4,12)<-.15){me+=.3;continue}O(De,Pe,10+a()*10,a()<.6?2:3,ye.h),me++}}else{let Te=0;for(;Te<Q*.42;){let le=a()*i.L,oe=a()<.5?1:-1,De=Math.floor(le/i.ds),Pe=9+a()*a()*60,ye=d(De,oe*(o+te(De,oe)+Pe));if(i.dist(ye[0],ye[2])<o+17){Te+=.2;continue}if((le<240||le>i.L-240)&&Pe<42){Te+=.05;continue}let E=Math.sin(le*.011+oe)>-.25;K.push([ye[0],ye[2],E]),Te++}for(let le of K)le[2]?O(le[0],le[1],(15+a()*9)*(a()<.8?1.25:1),a()<.75?a()<.5?0:1:a()<.5?2:3):O(le[0],le[1],a()<.25?15+a()*6:19+a()*8,a()<.25?7:4+Math.floor(a()*3));let me=0;for(;me<Q*.95;){let le=a()*6.283,oe=1+a()*.62,De=S+Math.cos(le)*((_-y)/2+60)*oe,Pe=x+Math.sin(le)*((w-b)/2+60)*oe,ye=A(De,Pe);if(ye.e<26){me+=.3;continue}O(De,Pe,19+a()*15,a()<.86?a()<.6?0:1:a()<.5?2:3,ye.h),me++}}let ve=new ti,Oe=new $t(1,1);Oe.translate(0,.5,0),ve.index=Oe.index,ve.setAttribute("position",Oe.attributes.position),ve.setAttribute("aP",new It(new Float32Array(F),4)),ve.setAttribute("aQ",new It(new Float32Array(N),4)),ve.instanceCount=F.length/4;let L=new et(ve,k);if(L.customDepthMaterial=W,L.castShadow=n.lvl>0,L.frustumCulled=!1,f(L),L.renderOrder=2,s.add(L),h.trees=F.length/4,n.lvl>1){let Te=new qc(F,N,n,P.image,s),me=bm(i,n,e);s.add(me),h.nature=(le,oe,De)=>{Te.step(le),me.step(oe,De)}}}let Ie=un(2048,128,(P,X,Y)=>{let C=ri(99),k=["#7a2622","#2b3950","#b9b4aa","#26272b","#8f6a34","#41553f","#c4c2bd","#5e2e3a","#3c5a78","#a1481f","#191a1d","#7d7b78"];for(let W=0;W<32;W++){let F=W*64+32,N=k[Math.floor(C()*12)],O=["#c79a7c","#a87558","#dcb296","#6b4632"][Math.floor(C()*4)],K=["#2a1d15","#574028","#171412","#8a6a42","#8b1d1a","#d0ccc4"][Math.floor(C()*6)],Q=C()*12,ve=P.createLinearGradient(F-22,0,F+22,0);if(ve.addColorStop(0,N),ve.addColorStop(1,N),P.fillStyle=ve,P.beginPath(),P.moveTo(F-9,48+Q),P.quadraticCurveTo(F-23,51+Q,F-23,72+Q),P.lineTo(F-19,128),P.lineTo(F+19,128),P.lineTo(F+23,72+Q),P.quadraticCurveTo(F+23,51+Q,F+9,48+Q),P.fill(),C()<.35){P.strokeStyle=N,P.lineWidth=9,P.lineCap="round";let Oe=C()<.5?-1:1;P.beginPath(),P.moveTo(F+Oe*18,60+Q),P.lineTo(F+Oe*26,34+Q),P.lineTo(F+Oe*20,12+Q),P.stroke(),P.fillStyle=O,P.beginPath(),P.arc(F+Oe*20,10+Q,5,0,7),P.fill()}P.fillStyle=O,P.fillRect(F-4,40+Q,8,12),P.beginPath(),P.ellipse(F,32+Q,9.5,12,0,0,7),P.fill(),P.fillStyle=K,P.beginPath(),P.ellipse(F,26+Q,10.5,9,0,Math.PI,2*Math.PI),P.fill(),C()<.4&&P.fillRect(F-10,24+Q,C()<.5?20:24,3),ve=P.createLinearGradient(F-24,0,F+24,0),ve.addColorStop(0,"rgba(0,0,0,.45)"),ve.addColorStop(.45,"rgba(0,0,0,0)"),ve.addColorStop(1,"rgba(0,0,0,.30)"),P.globalCompositeOperation="source-atop",P.fillStyle=ve,P.fillRect(F-32,0,64,Y),ve=P.createLinearGradient(0,40,0,Y),ve.addColorStop(0,"rgba(0,0,0,0)"),ve.addColorStop(1,"rgba(0,0,0,.55)"),P.fillStyle=ve,P.fillRect(F-32,0,64,Y),P.globalCompositeOperation="source-over"}},{rep:!0}),Me=Tn(new Wt({map:Ie,alphaTest:.4,side:2,roughness:.9}),{dull:!0,pv:"varying vec2 vR;",v0:"vR=uv;",pf:"varying vec2 vR;",map:"float cell=floor(vR.x); float hh=h21(vec2(cell,floor(vR.y))); float hop=.04*max(0.,sin(uTime*(5.+hh*4.)+hh*40.))*step(.55,hh); vec2 uu=vec2((floor(hh*32.)+fract(vR.x))/32.,clamp(fract(vR.y)-hop,0.,1.)); vec4 sm=textureGrad(map,uu,dFdx(vR)/vec2(32.,1.),dFdy(vR)/vec2(32.,1.)); if(hh>.93) sm.a=0.; diffuseColor=sm; diffuseColor.rgb*=.62+.5*fract(hh*13.);"}),ke=await Hn("concrete_d.webp"),ie=Ut({map:ke,color:10131343,roughness:.9,side:2},{dull:!0,map:"vec3 cc=texture2D(map,vec2(wPos.x+wPos.z,wPos.y)/5.).rgb; diffuseColor.rgb*=cc*(.6+.5*texture2D(uNoise,wPos.xz/13.).g);"}),xe=Ut({color:2764081,roughness:.6,metalness:.5,side:2}),Fe=Ut({color:12171963,roughness:.5,side:2}),H=(P,X,Y,C,k)=>{let W=m(P),F=m(X);Z.push({a:P,b:X,side:Y});let N=4.2,O=.95,K=.48,Q=1.5,ve=[],Oe=[],L=[],Te=[],me=[];for(let ye=W;ye<=F;ye+=2){let R=o+te(ye,Y)+N,E=[];for(let ee=0;ee<C;ee++)E.push(d(ye,Y*(R+ee*O),Q+ee*K)),E.push(d(ye,Y*(R+(ee+1)*O),Q+ee*K));ve.push(E),L.push([d(ye,Y*(R+C*O),0),d(ye,Y*(R+C*O),Q+C*K+(k?3.4:.9))]),me.push([d(ye,Y*R,0),d(ye,Y*R,Q+.9)]),k&&Te.push([d(ye,Y*(R+C*O+.6),Q+C*K+3.6),d(ye,Y*(R+1),Q+C*K+4.9),d(ye,Y*(R+.95),Q+C*K+4.4)])}let le=(ye,R,E,ee=!0)=>{let Ae=new et(Kn(ye,E||((_e,He)=>[_e,He]),!1),R);return Ae.castShadow=ee,Ae.receiveShadow=!0,f(Ae),s.add(Ae),Ae};le(ve,ie),le(L,xe),le(me,Fe),k&&le(Te,Fe);for(let ye=0;ye<C;ye++){let R=[];for(let ee=W;ee<=F;ee+=2){let Ae=o+te(ee,Y)+N+ye*O+.45;R.push([d(ee,Y*Ae,Q+ye*K-.02),d(ee,Y*Ae,Q+ye*K+1.18)])}let E=le(R,Me,(ee,Ae)=>[ee*i.ds*2/.62+ye*7.3,ye+Ae*.999+5e-4],!1);E.layers.disable(2),n.lvl<1&&E.layers.disable(1)}if(k){let ye=[];for(let R=W;R<=F;R+=5){let E=o+te(R,Y)+N,ee=d(R,Y*(E+C*O),0),Ae=d(R,Y*(E+2.5),0),_e=Q+C*K+3.8;ye.push({x:ee[0],y:ee[1]+_e/2,z:ee[2],s:_n(1,_e,1)})}f(g(new pn(.28,1,.28),Fe,ye))}let oe=[];for(let ye=W;ye<=F;ye+=8){let R=o+te(ye,Y)+N+C*O,E=d(ye,Y*R,Q+C*K+(k?5.2:3));oe.push({x:E[0],y:E[1],z:E[2],ry:v(ye),c:new Ve([9379096,12170926,1848144,11568160][ye/8&3])})}let De=new $t(1.8,1.1,8,1);De.translate(.9,0,0);let Pe=Tn(new Wt({side:2,roughness:.9}),{v:"transformed.z+=sin(position.x*3.+uTimeV*6.+instanceMatrix[3].x)*.18*position.x; transformed.y+=sin(position.x*2.+uTimeV*5.)*.05*position.x;",pv:"uniform float uTimeV;",u:{uTimeV:We.uTime}});f(g(De,Pe,oe,{cast:!1}))},J=i.L;if(e==="tor"&&(H(J-175,J-20,1,13,!0),H(10,150,1,13,!0),H(330,430,-1,9,!1),H(760,880,1,10,!0),H(1500,1600,-1,9,!1),H(1890,1990,1,9,!1)),l&&(H(J-120,J-15,1,8,!0),H(15,110,1,8,!0),H(1180,1260,-1,7,!1)),e==="tor"){let P=m(J-190),Y=m(130)+r;Z.push({a:J-190,b:130,side:-1});let C=[],k=[],W=[];for(let K=P;K<=Y;K+=2){let Q=o+te(K,-1)+13;C.push([d(K,-Q,8.6),d(K,-Q,0)]),k.push([d(K,-(Q-3.2),8.9),d(K,-(Q-3.2),8.4),d(K,-(Q+14),8.6)].reverse()),W.push([d(K,-(Q+14),8.9),d(K,-(Q-3.2),8.9)])}let F=Ut({color:13224390,roughness:.45,side:2},{pv:"varying vec2 vR;",v0:"vR=uv;",pf:"varying vec2 vR;",map:"float x=vR.x,y=vR.y; float gx=abs(fract(x/6.)-.5)*6.; vec3 col=vec3(.50,.50,.49)*(.8+.3*texture2D(uNoise,vR/20.).g); float garage=step(gx,2.5)*step(y,3.4); float inn=smoothstep(3.4,.0,y)*.5; col=mix(col,vec3(.055,.06,.065)+vec3(.75,.72,.62)*inn*.20*(.5+h11(floor(x/6.))),garage); float glass=step(4.5,y)*step(y,7.6)*step(fract(x/1.5),.94)*step(.03,abs(y-6.1)); col=mix(col,vec3(.03,.035,.04),glass); float strp=step(3.7,y)*step(y,4.2); col=mix(col,vec3(.36,.045,.03),strp); diffuseColor.rgb=col; float gl2=glass;",rough:"roughnessFactor=mix(.6,.06,gl2); ",emi:"totalEmissiveRadiance+=vec3(1.,.82,.55)*garage*.10+vec3(1.,.8,.5)*glass*step(.55,h21(vec2(floor(x/1.5),1.)))*.16;"}),N=(K,Q,ve)=>{let Oe=new et(Kn(K,ve||((L,Te)=>[L,Te]),!1),Q);Oe.castShadow=Oe.receiveShadow=!0,f(Oe),s.add(Oe)};N(C,F,(K,Q)=>[K*i.ds*2,Q?0:8.6]),N(k,Fe),N(W,Fe);let O=[];for(let K=P+4;K<=Y-4;K+=2){let Q=o+te(K,-1)+2.4;O.push([d(K,-Q,1.25),d(K,-Q,0)])}N(O,Me,(K,Q)=>[K*i.ds*2/1.4,Q?0:.999])}{let X=o+Math.max(i.bl[0],i.br[0])+1.2,Y=[];for(let K of[-1,1])for(let Q of[-.6,.6])Y.push(Jt(.14,6.6,.14,K*X,6.6/2,Q));for(let K of[6.6,6.6-1.2])for(let Q of[-.6,.6])Y.push(Jt(X*2,.12,.12,0,K,Q));for(let K=-9;K<=9;K++){let Q=Jt(.06,1.7,.06,0,0,0);Q.rotateZ(K%2?.75:-.75),Q.translate(K*X/9.5,6.6-.6,.6),Y.push(Q);let ve=Q.clone();ve.translate(0,0,-1.2),Y.push(ve)}let C=new et(An(Y),Ut({...j,color:7370106})),k=new Ot;k.add(C);let W=un(1024,64,(K,Q,ve)=>{for(let Oe=0;Oe<64;Oe++)for(let L=0;L<4;L++)K.fillStyle=(Oe+L)%2?"#d6d4cf":"#141416",K.fillRect(Oe*16,L*16,16,16)}),F=new et(new pn(X*1.5,.95,.1),Ut({map:W,roughness:.5},{keepMap:!0}));F.position.set(0,6.6-.6,-.75),k.add(F);let N=new gi(.17,20);N.rotateY(Math.PI),h.startLights=[];let O=new et(new pn(3.4,.95,.25),Ut({color:1052947,roughness:.5}));O.position.set(0,6.6-1.75,-.7),k.add(O);for(let K=0;K<5;K++){let Q=new Vt({color:1442563}),ve=new et(N,Q);ve.position.set((2-K)*.62,6.6-1.75,-.84),k.add(ve),h.startLights.push(Q),f(ve,!1)}k.position.set(i.x[2],i.y[2],i.z[2]),k.rotation.y=v(2),k.traverse(K=>{K.isMesh&&(K.castShadow=!0,f(K))}),s.add(k)}let he=un(128,128,(P,X)=>{let Y=P.createImageData(X,X);for(let C=0;C<X;C++)for(let k=0;k<X;k++){let W=Math.min(1,Math.hypot(k-63.5,C-63.5)/63),F=Math.pow(1-W,3.2)*.2+Math.exp(-W*W*90)*.8,N=(C*X+k)*4;Y.data[N]=Y.data[N+1]=Y.data[N+2]=F*255+Math.random()*.9,Y.data[N+3]=255}P.putImageData(Y,0,0)},{srgb:!1});h.glowT=he;let pe=(P,X=!0)=>{let Y=new ti,C=new $t(1,1);Y.index=C.index,Y.setAttribute("position",C.attributes.position);let k=[],W=[];for(let O of P)k.push(O.x,O.y,O.z,O.s),W.push(O.c[0],O.c[1],O.c[2]);Y.setAttribute("aP",new It(new Float32Array(k),4)),Y.setAttribute("aC",new It(new Float32Array(W),3)),Y.instanceCount=P.length;let F=yn(new Ct({uniforms:{...We,t:{value:he}},depthWrite:!1,vertexShader:"attribute vec4 aP; attribute vec3 aC; varying vec2 vU; varying vec3 vC; void main(){ vU=position.xy+.5; vec4 p=viewMatrix*vec4(aP.xyz,1.); float d=length(p.xyz); p.xy+=position.xy*aP.w*(1.+d*.004); p.xyz*=1.-min(.6/d,.2); vC=aC*exp(-d*.0035); gl_Position=projectionMatrix*p; }",fragmentShader:"uniform sampler2D t; varying vec2 vU; varying vec3 vC; void main(){ float a=texture2D(t,vU).r; gl_FragColor=vec4(vC*a,1.); }"}),!0),N=new et(Y,F);return N.frustumCulled=!1,N.renderOrder=20,X&&f(N),s.add(N),N};if(h.glows=pe,!l&&!c){let P=[],X=[],Y=[];for(let N=40;N<i.L;N+=118){let O=m(N),K=(N/118|0)%2?1:-1,Q=se(N,K,8)?o+te(O,K)+2.6:o+te(O,K)+3.2,ve=d(O,K*Q);P.push({x:ve[0],y:ve[1],z:ve[2],ry:v(O)+(K>0?0:Math.PI)}),Y.push({x:ve[0]-0,y:ve[1]+23.2,z:ve[2],s:9,c:[3.2,3,2.6]})}let C=new Pn(.13,.3,23,8);C.translate(0,11.5,0);let k=[Jt(3.4,.1,.12,0,22.2,0),Jt(3.4,.1,.12,0,23.1,0),Jt(3.4,.1,.12,0,24,0)];for(let N=0;N<3;N++)for(let O=0;O<5;O++){let K=new Pn(.27,.2,.24,10);K.rotateZ(Math.PI/2*.8),K.translate(-1.4+O*.7,22.3+N*.9,0),K.rotateY(0),k.push(K)}f(g(An([C,...k].map(N=>(N.index,N))),Ut({color:5988195,metalness:.7,roughness:.5}),P));let W=[];for(let N=0;N<3;N++)for(let O=0;O<5;O++){let K=new gi(.24,12);K.rotateY(-Math.PI/2),K.translate(-1.4+O*.7-.15,22.3+N*.9,0),W.push(K)}let F=new Vt({color:16777215});h.flood=F,f(g(An(W),F,P,{cast:!1})),h.floodGlow=pe(Y),h.lampP=Y.map(N=>[N.x,N.y,N.z])}if(!l){let P=[];for(let k=0;k<4;k++)P.push(new we(.33,k*.22+.012),new we(.415,k*.22+.06),new we(.415,k*.22+.17));P.push(new we(.33,.89),new we(.16,.87),new we(.15,.6));let X=new ls(n.lvl>1?P:P.filter((k,W)=>W>11||W%3!==2),n.lvl>1?12:7),Y=[],C=[new Ve(.02,.02,.022),new Ve(.42,.03,.025),new Ve(.5,.49,.47)];for(let k of[1,-1])for(let W=0;W<r;W++)if(-i.wide[W]*k>(c?.013:.0075))for(let N of[0,.33,.66]){let O=(W+1)%r,K=d(W,k*(o+te(W,k)-.42)),Q=d(O,k*(o+te(O,k)-.42));Y.push({x:ut(K[0],Q[0],N),y:ut(K[1],Q[1],N),z:ut(K[2],Q[2],N),ry:a()*6,s:1.28,c:C[(Math.floor(W/3)+0)%3]})}Y.length&&f(g(X,Ut({roughness:.85,side:2}),Y,{cast:n.lvl>1,far:380}))}if(l){let P=un(1024,512,(q,Re,Ce)=>{q.lineCap="round",q.lineJoin="round",[V=>{for(let ne=0;ne<4;ne++)V.beginPath(),V.moveTo(50,60+ne*40),V.lineTo(128,95+ne*40),V.lineTo(206,60+ne*40),V.stroke()},V=>{for(let ne=0;ne<12;ne++){let Se=ne*.5236;V.beginPath(),V.moveTo(128+Math.cos(Se)*62,128+Math.sin(Se)*62),V.lineTo(128+Math.cos(Se)*98,128+Math.sin(Se)*98),V.stroke()}V.beginPath(),V.arc(128,128,36,0,7),V.stroke()},V=>{V.beginPath(),V.moveTo(148,24),V.lineTo(70,140),V.lineTo(124,140),V.lineTo(104,232),V.lineTo(190,108),V.lineTo(134,108),V.closePath(),V.stroke()},V=>{for(let ne=0;ne<7;ne++){let Se=30+Math.abs(Math.sin(ne*1.9))*85;V.beginPath(),V.moveTo(38+ne*30,128-Se),V.lineTo(38+ne*30,128+Se),V.stroke()}},V=>{for(let ne of[96,58])V.beginPath(),V.moveTo(128,128-ne),V.lineTo(128+ne,128),V.lineTo(128,128+ne),V.lineTo(128-ne,128),V.closePath(),V.stroke();V.beginPath(),V.arc(128,128,14,0,7),V.stroke()},V=>{for(let ne=0;ne<3;ne++){V.beginPath();for(let Se=24;Se<=232;Se+=4){let Ue=80+ne*48+Math.sin(Se*.06+ne)*20;Se===24?V.moveTo(Se,Ue):V.lineTo(Se,Ue)}V.stroke()}},V=>{V.beginPath();for(let ne=0;ne<=10;ne++){let Se=ne%2?42:96,Ue=-Math.PI/2+ne*Math.PI/5;ne?V.lineTo(128+Math.cos(Ue)*Se,132+Math.sin(Ue)*Se):V.moveTo(128+Math.cos(Ue)*Se,132+Math.sin(Ue)*Se)}V.closePath(),V.stroke()},V=>{for(let ne=0;ne<3;ne++)V.strokeRect(36+ne*22,36+ne*22,184-ne*44,184-ne*44)}].forEach((V,ne)=>{q.save(),q.translate(ne%4*256,(ne>>2)*256),q.strokeStyle="rgba(255,255,255,.16)",q.lineWidth=26,V(q),q.strokeStyle="rgba(255,255,255,.40)",q.lineWidth=15,V(q),q.strokeStyle="#fff",q.lineWidth=7,V(q),q.restore()})},{srgb:!1,aniso:4}),X=3.3,Y=[],C=[],k=[],W=[],F=[],N=[],O=[],K=[],Q=[],ve=[],Oe=[],L=q=>new Ve().setHSL([.93,.52,.08,.6,.8,0,.45,.13][q%8],.92,.55),Te=(q,Re,Ce,D,V,ne)=>{let Se=Math.cos(V),Ue=Math.sin(V);for(let Xe=-2;Xe<=2;Xe++)for(let Ee=-1;Ee<=1;Ee++){let rt=Xe*Ce/4,je=Ee*D/2;if(i.dist(q+rt*Ue+je*Se,Re+rt*Se-je*Ue)<o+ne)return!1}let ze=Math.hypot(Ce,D)*.5;for(let Xe of Oe)if(Math.hypot(Xe[0]-q,Xe[1]-Re)<(Xe[2]+ze)*.74)return!1;return Oe.push([q,Re,ze]),!0},me=(q,Re,Ce,D,V,ne,Se)=>{let Ue=Math.cos(Ce),ze=Math.sin(Ce),Xe=a(),Ee=Se?[0,0,1,2,3,4,4][Math.floor(a()*7)]:[1,2,2,3,0][Math.floor(a()*5)],rt=(pt,tt)=>{let mt=(tt-ne/2)*D;return[q+mt*Ue+pt*ze,Re-mt*ze+pt*Ue]},je=(pt,tt,mt,Xt,tn,bn,an=Ee,$n=0)=>{let Ui=rt(pt,tt);Y.push({x:Ui[0],y:mt+tn/2,z:Ui[1],ry:Ce,s:_n(bn,tn,Xt),t:[an,mt,Xe,$n]})},qe=(pt,tt,mt,Xt,tn,bn,an=0)=>{let $n=rt(pt,tt);k.push({x:$n[0],y:mt+tn/2,z:$n[1],ry:Ce,s:_n(bn,tn,Xt),c:new Ve().setScalar([.16,.09,.24][an])})},vt=(pt,tt,mt,Xt,tn)=>{qe(pt,tt,mt-.25,Xt+.7,.95,tn+.7,Se?2:0);let bn=1+Math.floor(a()*3);for(let an=0;an<bn;an++)qe(pt+(a()-.5)*Xt*.6,tt+(a()-.5)*tn*.6,mt+.6,2+a()*3.5,1.2+a()*2,2+a()*2.5,1);if(a()<(Se?.4:.15)){let an=rt(pt+(a()-.5)*Xt*.5,tt+(a()-.5)*tn*.4);N.push({x:an[0],y:mt+.6,z:an[1],s:1+a()*.35})}if(mt>36&&a()<.6){let an=rt(pt,tt),$n=6+a()*12;O.push({x:an[0],y:mt+$n/2,z:an[1],s:_n(1,$n,1)}),Q.push({x:an[0],y:mt+$n,z:an[1],s:3.4,c:[1.5,.1,.05]})}},qt=a(),Rn=Se?1:1.5;if(Se&&qt<.36){let pt=4+Math.floor(a()*4),tt=4.6+pt*X;je(0,ne/2,0,V,tt,ne,Ee===2?0:Ee,1),vt(0,ne/2,tt,V,ne),a()<.5&&je(V*.12,ne*.62,tt,V*.55,X*2,ne*.55,1)}else if(qt<.62){let pt=4.6+(1+Math.floor(a()*3))*X,tt=Math.round((22+a()*a()*52)*Rn/X)*X;je(0,ne/2,0,V,pt,ne,Ee,Se?1:0),qe(0,ne/2,pt-.3,V+.8,.8,ne+.8,2);let mt=.58+a()*.2;je((a()-.5)*V*.2,ne*.56,pt,V*mt,tt,ne*mt,Ee===0?1:Ee),vt(0,ne*.56,pt+tt,V*mt*.98,ne*mt*.98)}else if(qt<.84){let pt=0,tt=V,mt=ne,Xt=4.6+Math.round((12+a()*18)*Rn/X)*X,tn=2+Math.floor(a()*2);for(let bn=0;bn<tn;bn++)je(0,ne/2,pt,tt,Xt,mt,Ee,Se&&!bn?1:0),pt+=Xt,bn<tn-1&&(qe(0,ne/2,pt-.2,tt+.5,.7,mt+.5,2),tt*=.76,mt*=.76,Xt=Math.round((8+a()*14)*Rn/X)*X);vt(0,ne/2,pt,tt,mt)}else if(qt<.93||Se){let pt=4.6+Math.round((14+a()*22)*Rn/X)*X,tt=4.6+Math.round((24+a()*34)*Rn/X)*X;je(-V*.26,ne*.5,0,V*.48,pt,ne,Ee,Se?1:0),je(V*.24,ne*.56,0,V*.52,tt,ne*.88,(Ee+1)%4,Se?1:0),vt(-V*.26,ne*.5,pt,V*.48,ne),vt(V*.24,ne*.56,tt,V*.52,ne*.88)}else{let pt=Math.round((40+a()*60)/X)*X,tt=rt(0,ne/2),mt=Math.min(V,ne);C.push({x:tt[0],y:pt/2,z:tt[1],ry:Ce,s:_n(mt,pt,mt),t:[a()<.5?2:1,0,Xe,0]}),O.push({x:tt[0],y:pt+6,z:tt[1],s:_n(1.6,12,1.6)}),Q.push({x:tt[0],y:pt+12,z:tt[1],s:3.4,c:[1.5,.1,.05]})}if(!Se)return;qe(0,-.25,4.45,V+.3,.35,1.1,2);let uh=Y[Y.length-1],Vs=Math.max(2,Math.round(V/6)),So=V/Vs;for(let pt=0;pt<Vs;pt++)if(a()<.5){let tt=rt(-V/2+(pt+.5)*So,-.75);F.push({x:tt[0],y:3.35,z:tt[1],ry:Ce+(D>0?Math.PI:0),s:_n(1.5,.8,So*.82),c:new Ve([8133656,1919546,2111070,9071136,5593180][Math.floor(a()*5)])})}if(n.lvl>0){if(Ee===4||Ee===0){for(let tt=0;tt<4;tt++)for(let mt=0;mt<Math.round(V/4.6);mt++)if(a()<(Ee===4?.72:.16)){let Xt=rt(-V/2+(mt+.5)*V/Math.round(V/4.6),-.5);W.push({x:Xt[0],y:4.6+tt*X+.05,z:Xt[1],ry:Ce})}}if(Ee===3||Ee===1)for(let tt=0;tt<=Vs;tt++)qe(-V/2+tt*So,-.1,4.8,.35,X*4-.6,.5,2);if(Ee===0)for(let tt=1;tt<4;tt++)qe(0,-.06,4.6+tt*X+.55,V+.1,.16,.42,2);for(let tt=0;tt<4;tt++)qe((a()-.5)*V*.9,-.25,4.6+Math.floor(a()*4)*X+.75,.95,.62,.5,0)}if(a()<.72){let pt=(a()-.5)*V*.7,tt=rt(pt,-1.15),mt=L(Math.floor(a()*8)),Xt=1.7+a()*.5,tn=1+Math.floor(a()*3),bn=6.4+a()*2,an=Math.floor(a()*8);k.push({x:tt[0],y:bn+Xt*tn/2,z:tt[1],ry:Ce,s:_n(1.9,Xt*tn+.35,.24),c:new Ve(.035,.035,.04)});let $n=rt(pt,-.3);k.push({x:$n[0],y:bn+Xt*tn+.1,z:$n[1],ry:Ce,s:_n(1.2,.09,.09),c:new Ve(.1,.1,.1)});for(let Ui=0;Ui<tn;Ui++)for(let es of[1,-1])K.push({x:tt[0]+ze*es*.14,y:bn+Xt*(Ui+.5),z:tt[1]+Ue*es*.14,ry:Ce+(es<0?Math.PI:0),s:_n(1.6,1.6,1),c:mt,t:[(an+Ui*3)%8,0,0,0]});Q.push({x:tt[0],y:bn+Xt*tn/2,z:tt[1],s:Xt*tn*1.7+2.5,c:[mt.r*.34,mt.g*.34,mt.b*.34]})}if(a()<.16){let pt=rt(0,.4),tt=L(Math.floor(a()*8)),mt=9.5+a()*4;K.push({x:pt[0]-Ue*D*.9,y:mt,z:pt[1]+ze*D*.9,ry:Ce-D*Math.PI/2,s:_n(4.6,4.6,1),c:tt,t:[Math.floor(a()*8),0,0,0]}),Q.push({x:pt[0]-Ue*D*1.2,y:mt,z:pt[1]+ze*D*1.2,s:13,c:[tt.r*.4,tt.g*.4,tt.b*.4]})}};for(let q of[1,-1])for(let Re=0;Re<i.L;){let Ce=15+a()*13,D=m(Re+Ce/2),V=!1;if(!se(Re,q,4)&&!se(Re+Ce,q,4)){let ne=14+a()*8,Se=d(D,q*(o+te(D,q)+4.6+ne/2));Te(Se[0],Se[2],Ce,ne,v(D),3.6)&&(me(Se[0],Se[2],v(D),q,Ce-.25,ne,!0),V=!0)}Re+=V?Ce:5}for(let q=0;q<1e3;q++){let Re=S+(a()-.5)*1500,Ce=x+(a()-.5)*1700;if(i.dist(Re,Ce)<36)continue;let D=22+a()*20,V=20+a()*18,ne=Math.round(a()*4)*.785;Te(Re,Ce,D,V,ne,20)&&me(Re,Ce,ne,1,D,V,!1)}let le="attribute vec4 aT; varying vec3 vO; varying vec3 vNO; flat varying vec3 vSc; flat varying vec4 vT; varying vec3 vLv;",oe="varying vec3 vO; varying vec3 vNO; flat varying vec3 vSc; flat varying vec4 vT; varying vec3 vLv; uniform sampler2D tI;",De=q=>Ut({color:16777215,roughness:.6,metalness:0},{pv:le,u:{tI:{value:P}},v:"vO=position; vNO=normal; vT=aT; { vec3 a0=instanceMatrix[0].xyz,a1=instanceMatrix[1].xyz,a2=instanceMatrix[2].xyz; vSc=vec3(length(a0),length(a1),length(a2)); vec3 wv=(instanceMatrix*vec4(position,1.)).xyz-cameraPosition; vLv=vec3(dot(wv,a0)/vSc.x,wv.y,dot(wv,a2)/vSc.z); }",pf:oe+`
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
        ${q?"float half1=1.5708*vSc.x*.5*2.; float ux=(atan(vO.x,vO.z)+3.14159)*vSc.x*.5; float wdt=3.14159*vSc.x; vec3 rn=normalize(vec3(vNO.x,0.,vNO.z)+1e-5); vec3 rd=normalize(vec3(dot(vLv,vec3(rn.z,0.,-rn.x)),vLv.y,-dot(vLv,rn)));":"bool sx=an.x>.5; float wdt=sx?vSc.z:vSc.x; float ux=(sx?ps.z:ps.x)+wdt*.5; vec3 rd=normalize(sx?vec3(vLv.z,vLv.y,-vLv.x*sign(vNO.x)):vec3(vLv.x,vLv.y,-vLv.z*sign(vNO.z)));"}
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
        float ex=min(ux,wdt-ux); ${q?"":"e+=nc*smoothstep(.20,.06,ex)*3.6*step(.80,r2)*step(4.6,Ya);"} float tp=vSc.y-Y; e+=nc.gbr*smoothstep(.32,.10,tp)*3.6*step(.74,r3)*step(12.,Ya); float led=smoothstep(.16,.04,abs(Y-4.72)); e+=nc*led*grd*4.*step(.45,r1);
        if(an.y>.5){ col=vec3(.05); e=vec3(0.); bR=.9; }
        // swiatlo ulicy na scianach: ciepla lampa przy ziemi, lekka poswiata neonow
        float pl=.55+.45*sin(ux*.35+sd*20.); e+=col*(vec3(1.,.70,.42)*1.25*exp(-Ya*.105)*pl+nc*.34*exp(-Ya*.16)+vec3(.115,.085,.150)*(.5+.5*an.x)); 
        diffuseColor.rgb=col; bEm=e; }`,rough:"roughnessFactor=bR;",emi:"totalEmissiveRadiance+=bEm;"});f(g(new pn(1,1,1),De(!1),Y,{cast:!1,recv:!1,cell:200})),C.length&&f(g(new Pn(.5,.5,1,28,1),De(!0),C,{cast:!1,recv:!1,whole:!0})),h.buildings=Y.length+C.length;let Pe="{ outgoingLight+=diffuseColor.rgb*(vec3(1.,.70,.42)*1.1*exp(-wPos.y*.105)+vec3(.12,.09,.155)); }",ye=Ut({color:16777215,roughness:.75},{dull:!0,end:Pe});u(g(new pn(1,1,1),ye,k,{cast:!1,recv:!1,cell:330})),W.length&&u(g(An([Jt(1.25,.14,3.1,0,-.03,0),Jt(.05,.95,3.1,-.6,.5,0),Jt(.05,.95,3.1,.6,.5,0),Jt(1.2,.95,.05,0,.5,1.52),Jt(1.2,.95,.05,0,.5,-1.52)]),Ut({color:3816256,roughness:.6},{dull:!0,end:Pe}),W,{cast:!1,recv:!1,far:380,cell:300}));{let q=new _t,Re=[0,1,-.5,0,1,.5,1,0,-.5,1,0,.5,1,-.22,-.5,1,-.22,.5];q.setAttribute("position",new ht(new Float32Array(Re),3)),q.setAttribute("uv",new ht(new Float32Array([0,1,1,1,0,.2,1,.2,0,0,1,0]),2)),q.setIndex([0,1,2,2,1,3,2,3,4,4,3,5]),q.computeVertexNormals(),F.length&&u(g(q,Ut({color:16777215,roughness:.85,side:2},{dull:!0,pv:"varying vec2 vR;",v0:"vR=uv;",pf:"varying vec2 vR;",map:"diffuseColor.rgb*=mix(1.,2.6,step(.5,fract(vR.x*6.)));",end:Pe}),F,{cast:!1,recv:!1,cell:500}))}{let q=[];for(let D of[-1,1])for(let V of[-1,1])q.push(Jt(.14,1.8,.14,D*.9,.9,V*.9));let Re=new Pn(1.35,1.35,2.6,14);Re.translate(0,3.1,0);let Ce=new jo(1.5,1,14);Ce.translate(0,4.9,0),N.length&&u(g(An([...q,Re,Ce]),Ut({color:4863270,roughness:.9},{dull:!0,end:Pe}),N,{cast:!1,recv:!1,cell:900})),O.length&&u(g(new Pn(.07,.16,1,6),ye,O,{cast:!1,recv:!1,cell:900}))}let R=[],E=[];for(let q=0;q*36<i.L-18;q++){let Re=q*36,Ce=m(Re),D=q%2?-1:1,V=i.at(Re,0),ne=D*(o+te(Ce,D)+.9),Se=V.x+V.tz*ne,Ue=V.z-V.tx*ne;R.push({x:Se,y:0,z:Ue,ry:Math.atan2(V.tx,V.tz)+(D>0?0:Math.PI)});let ze=V.x+V.tz*(D*(o-1.2)),Xe=V.z-V.tx*(D*(o-1.2));E.push({x:ze,y:8.35,z:Xe,s:5.5,c:[2.6,1.75,.95]})}let ee=An([(()=>{let q=new Pn(.07,.13,8.4,8);return q.translate(0,4.2,0),q})(),Jt(3.4,.09,.09,-1.7,8.45,0),Jt(.95,.12,.3,-3.4,8.45,0)]);f(g(ee,Ut({color:3356219,metalness:.6,roughness:.5}),R,{cast:!1}));let Ae=Jt(.8,.03,.24,-3.4,8.375,0),_e=new Vt({color:new Ve(9,6.4,3.6)});f(g(Ae,_e,R,{cast:!1})),pe(E),h.lampP=E.map(q=>[q.x,q.y,q.z]);{let q=[],Re=[];for(let Ce=70;Ce<i.L-60;Ce+=128){let D=m(Ce);if(se(Ce,1,3)||se(Ce,-1,3))continue;let V=L(Math.floor(Ce/128)*3),ne=null,Se=o+1.5+3.8;for(let Ue=0;Ue<=22;Ue++){let ze=Ue/22*2-1,Xe=d(D,ze*Se,8.6-1.5*(1-ze*ze));q.push({x:Xe[0],y:Xe[1]-.12,z:Xe[2],s:1,c:Ue%2?new Ve(1,.74,.42):V}),ne&&Re.push(new Pi(new Kr(_n(...ne),_n(...Xe)),1,.018,3)),ne=Xe}}if(Re.length){let Ce=new et(An(Re),Ut({color:657931}));Ce.frustumCulled=!1,s.add(Ce),u(g(new $r(.085,n.lvl>1?1:0),new Vt({color:new Ve(5.5,5.5,5.5)}),q,{cast:!1,recv:!1,cell:500}))}}let He=yn(new Ct({uniforms:{...We,t:{value:P}},side:0,depthWrite:!1,vertexShader:"attribute vec4 aT; varying vec2 vU; varying vec3 vC; varying float vS; void main(){ vS=aT.x; vU=(vec2(mod(aT.x,4.),1.-floor(aT.x/4.))+uv)*vec2(.25,.5); vC=instanceColor; gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.); }",fragmentShader:"uniform sampler2D t; uniform float uTime; varying vec2 vU; varying vec3 vC; varying float vS; void main(){ vec4 a=texture2D(t,vU); float fl=.88+.12*sin(uTime*31.+vS*9.)*step(6.5,vS); gl_FragColor=vec4((vC*5.+smoothstep(.8,1.,a.r*a.a)*3.5)*a.r*a.a*fl,1.); }"}),!0);f(g(new $t(1,1),He,K,{cast:!1,recv:!1,cell:500})),pe(Q);{let q=[],Ce=[-150,215],D=[];for(let ze of Ce){q.push(Jt(1500,1.3,11,S,11.5,ze)),q.push(Jt(1500,1,.25,S,11.5+1.1,ze-5.4)),q.push(Jt(1500,1,.25,S,11.5+1.1,ze+5.4));for(let Xe=-600;Xe<900;Xe+=44)i.dist(Xe,ze)>o+5&&i.dist(Xe,ze+4)>o+4&&i.dist(Xe,ze-4)>o+4&&q.push(Jt(2.2,11.5,2.2,Xe,11.5/2,ze))}let V=new et(An(q),Ut({color:3882050,roughness:.8}));f(V),V.frustumCulled=!1,s.add(V);let ne=[];for(let ze of Ce)for(let Xe=0;Xe<4;Xe++){let Ee=new $t(1500,.32);Ee.translate(S,11.5+1.35+Xe%2*.35,ze+(Xe<2?-2.6-Xe:2.6+Xe-2)),Ee.deleteAttribute("normal");let rt=new Float32Array(12);for(let je=0;je<4;je++)rt.set(Xe<2?[1,.1,.05]:[1,.85,.62],je*3);Ee.setAttribute("color",new ht(rt,3)),ne.push(Ee)}let Se=yn(new Ct({uniforms:{...We},vertexColors:!0,side:2,depthWrite:!1,vertexShader:"varying vec3 vC; varying vec3 vW; void main(){vC=color; vW=position; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:"uniform float uTime; uniform sampler2D uNoise; varying vec3 vC; varying vec3 vW; void main(){ float d=vC.g>.5?1.:-1.; float n=texture2D(uNoise,vec2((vW.x*d+uTime*34.)/420.,vW.z*.13+vW.y*.31)).b; float a=smoothstep(.47,.72,n); gl_FragColor=vec4(vC*(.25+a*5.),1.); }"}),!0),Ue=new et(An(ne),Se);Ue.frustumCulled=!1,f(Ue),s.add(Ue)}let Ge=[],be=un(128,128,q=>{q.fillStyle="#000",q.fillRect(0,0,128,128),q.fillStyle="#fff",q.beginPath(),q.moveTo(28,16),q.lineTo(76,64),q.lineTo(28,112),q.lineTo(56,112),q.lineTo(104,64),q.lineTo(56,16),q.fill()});for(let q=0;q<r;q+=2){let Re=i.wide[q];if(Math.abs(Re)>.013){let Ce=Re>0?-1:1,D=d(q,Ce*(o+te(q,Ce)+.05),1.75);Ge.push({x:D[0],y:D[1],z:D[2],ry:v(q)-Ce*Math.PI/2,s:_n(Ce>0?1:-1,1,1)})}}if(Ge.length){let q=new Vt({map:be,color:new Ve(5,2.1,.25),side:2});f(g(new $t(1.25,1.1),q,Ge,{cast:!1}))}}if(c){let P=[[0,0],[-.03,.03],[-.085,.05],[-.085,.1],[-.03,.12],[-.02,.155],[-.03,.19],[-.085,.21],[-.085,.26],[-.03,.28],[0,.31]],X=Ut({...j,side:2},{pv:"varying vec2 vR;",v0:"vR=uv;",pf:"varying vec2 vR;",map:"float n=texture2D(uNoise,vR/vec2(9.,1.7)).g; float sm=step(fract(vR.x/4.),.012); diffuseColor.rgb*=(.50+.7*n)*(1.-.5*sm); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.20,.10,.05),smoothstep(.62,.8,n)*.5);",rough:"roughnessFactor=mix(.40,.66,n);"});ae(Q=>re(Q,P.map(ve=>[ve[0],ve[1]+.4]),(ve,Oe)=>[ve,Oe/10],X));let Y=[],C=[];for(let Q=0;Q<r;Q++)for(let ve of[1,-1]){let Oe=d(Q,ve*(o+te(Q,ve)+.05));if(Y.push({x:Oe[0],y:Oe[1],z:Oe[2],ry:v(Q)+(ve>0?0:Math.PI)}),Q%8===0){let L=d(Q,ve*(o+te(Q,ve)+.42));C.push({x:L[0],y:L[1],z:L[2],ry:v(Q)})}}f(g(Jt(.1,.8,.13,.03,.36,0),Ut({color:7172726,metalness:.7,roughness:.55}),Y,{cast:!1,far:320})),f(g(An([Jt(.11,1.05,.07,0,.52,0)]),Ut({color:13224130,roughness:.6},{pv:"varying float vY;",v0:"vY=position.y;",pf:"varying float vY;",map:"diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.02),vec3(.55,.05,.03),step(abs(vY-.86),.05)),step(.76,vY)*step(vY,.96));"}),C,{cast:!1,far:420}));let[k]=[B],W=new $r(1,n.lvl>1?9:3);W.deleteAttribute("uv"),W.deleteAttribute("normal"),W=Rm(W,.001);{let Q=W.attributes.position,ve=ri(31),Oe=[];for(let L=0;L<17;L++){let Te=ve()*2-1,me=ve()*6.283,le=Math.sqrt(1-Te*Te);Oe.push([Math.cos(me)*le,Te,Math.sin(me)*le,.66+.3*ve()])}for(let L=0;L<Q.count;L++){let Te=Q.getX(L),me=Q.getY(L),le=Q.getZ(L),oe=0;for(let Pe of Oe){let ye=Te*Pe[0]+me*Pe[1]+le*Pe[2];ye>.05&&(oe+=Math.pow(ye/Pe[3],22))}let De=Math.pow(oe+1e-6,-1/22);De=Math.min(De,1.35)+.03*Math.sin(Te*9+le*7+2*Math.sin(me*6))+.022*Math.abs(Math.sin(Te*17-me*21+le*5)),Q.setXYZ(L,Te*De*1.25,me*De*.85,le*De*1.1)}W.computeVertexNormals()}let F=Ut({map:k,roughness:1,color:16777215},{map:"vec3 w3=normalize((vec4(normalize(vNormal),0.)*viewMatrix).xyz); vec3 ww=abs(w3); ww/=ww.x+ww.y+ww.z; vec3 c=texture2D(map,wPos.yz/1.7).rgb*ww.x+texture2D(map,wPos.xz/1.7).rgb*ww.y+texture2D(map,wPos.xy/1.7).rgb*ww.z; diffuseColor.rgb=c*vec3(.60,.57,.53)*(.55+.6*texture2D(uNoise,wPos.xz/5.+wPos.y*.2).g); diffuseColor.rgb*=.6+.4*w3.y;",nrm:n.lvl>1?"{ vec3 wn=normalize((vec4(normal,0.)*viewMatrix).xyz); vec3 g3=vec3(0.); for(int i=0;i<2;i++){ float sc=i==0?2.9:.8; vec2 u1=(wPos.xy+wPos.z*.37)/sc,u2=(wPos.zy+wPos.x*.41)/sc; g3+=vec3(texture2D(uNoise,u1).b-texture2D(uNoise,u1+.03).b,texture2D(uNoise,u2).g-texture2D(uNoise,u2+.03).g,texture2D(uNoise,u2).b-texture2D(uNoise,u2+.03).b)*(i==0?1.9:1.2); } wn=normalize(wn+g3); normal=normalize((viewMatrix*vec4(wn,0.)).xyz); }":""}),N=[];for(let Q=0;Q<n.rocks;Q++){let ve=a()*i.L,Oe=a()<.5?1:-1,L=m(ve),Te=1.1+a()*a()*34,me=d(L,Oe*(o+te(L,Oe)+Te));if(i.dist(me[0],me[2])<o+4)continue;let le=(a()<.8?.22+a()*.5:.8+a()*2.4)*(Te<1.5?.8:1);N.push({x:me[0],y:(Te<5?d(L,0)[1]-.05:A(me[0],me[2]).h)+le*.12,z:me[2],ry:a()*6,rx:a()*.5,s:_n(le*(1+a()*.6),le*(.6+a()*.5),le)})}f(g(W,F,N));let O=[[60,150,1],[430,510,-1],[900,980,1],[1400,1480,-1],[1950,2040,1],[J-90,J-10,-1]],K=[];for(let[Q,ve,Oe]of O){Z.push({a:Q,b:ve,side:Oe});for(let me=0;me<3;me++){let le=[];for(let De=m(Q);De<=m(ve);De+=2){let Pe=Oe*(o+te(De,Oe)+2.6+me*1.1),ye=d(De,Pe),R=A(ye[0],ye[2]).h;le.push([[ye[0],R+.1+me*.25,ye[2]],[ye[0],R+1.75+me*.25,ye[2]]])}let oe=new et(Kn(le,(De,Pe)=>[De*i.ds*2/.9+me*9.1,me+Pe*.999+5e-4],!1),Me);oe.receiveShadow=!0,oe.castShadow=!0,f(oe),s.add(oe)}let L=[];for(let me=m(Q);me<=m(ve);me+=1){let le=d(me,Oe*(o+te(me,Oe)+1.4)),oe=le[1]+1.75;L.push([[le[0],oe,le[2]],[le[0],oe+.09,le[2]]]),me%2&&K.push({x:le[0],y:le[1]+1.25,z:le[2]})}let Te=new et(Kn(L,(me,le)=>[me*i.ds,le],!1),Ut({side:2},{pv:"varying vec2 vR;",v0:"vR=uv;",pf:"varying vec2 vR;",map:"diffuseColor.rgb=mix(vec3(.5,.03,.02),vec3(.6),step(.5,fract(vR.x*1.6+vR.y*.3)));"}));f(Te),s.add(Te)}g(new Pn(.03,.03,1.3,5),Ut({color:4865068,roughness:1}),K)}return h}var Xc=(i,e)=>1.1912-.1943*e-.0186*e*e+i*i*(-.051-.0863*e+.0798*e*e),ms={x:.3,z:1.69,A0:2.84,A1:1.17,R0:.31,R1:1.09,SL:1.026},mr=15,yi=10,$_=i=>1.625-.37*i*i,Pm=(i,e,t)=>{for(let n=0;n<t-1;n++)for(let s=0;s<4;s++){let r=e+n*4+s,o=e+n*4+(s+1)%4;i.push(r,r+4,o,o,r+4,o+4)}for(let n of[0,t-1]){let s=e+n*4;i.push(s,s+1,s+2,s,s+2,s+3)}},Yc=class{constructor(){this.t=0,this.T=1.2,this.C=1.9,this.gap=.7,this.n=1,this.on=!1,this.x=0,this.dx=0;let e=this.g=new _t,t=[];this.p=new Float32Array((mr*8+yi*2+1)*3),Pm(t,0,mr),Pm(t,mr*4,mr);{let s=mr*8;for(let r=0;r<yi;r++){let o=(r+1)%yi;t.push(s+r,s+o,s+yi+r,s+o,s+yi+o,s+yi+r,s+yi+r,s+yi+o,s+2*yi);let a=r/yi*6.2832,l=Xc(ms.x,ms.z);for(let[c,h,u]of[[0,.026,-.03],[yi,.021,.03]])this.p.set([ms.x+Math.cos(a)*h,l+u+(c?.012:0),ms.z+Math.sin(a)*h],(s+c+r)*3)}this.p.set([ms.x,Xc(ms.x,ms.z)+.05,ms.z],(s+2*yi)*3)}e.setAttribute("position",new ht(this.p,3).setUsage(hn)),e.setIndex(t);let n=(s,r)=>Tn(new Wt({color:s,roughness:r,metalness:.2,side:2}),{mask:0});this.m=new et(e,n(723725,.42)),this.m.matrixAutoUpdate=!1,this.m.frustumCulled=!1;{let s=[],r=[];for(let l=0;l<=34;l++){let c=ut(-1.02,1.02,l/34),h=$_(c),u=Le((Math.abs(c)-.3)/.62,0,1),f=.125*u*u*(3-2*u);for(let[d,m]of[[h-.012,-.1],[h-.012,-.001],[h+.004,.003],[h+.03,-.006],[h+.17,-.012]])s.push(c,Xc(Le(c,-.8,.8),d)+m-f,d)}for(let l=0;l<34;l++)for(let c=0;c<4;c++){let h=l*5+c;r.push(h,h+5,h+1,h+1,h+5,h+6)}let a=new _t;a.setAttribute("position",new Mt(s,3)),a.setIndex(r),a.computeVertexNormals(),this.cowl=new et(a,n(1513243,.8)),this.cowl.matrixAutoUpdate=!1,this.cowl.frustumCulled=!1}this.H=new ct,this.E=new G,this.P=new gt(-1,1,1,0),this.inv=new Ze,this.a=new G,this.shape()}step(e,t,n){let s=t>.05;if(s||this.t>0){if(this.on=!0,this.t+=e,this.t>=this.C){this.t=s?this.t-this.C:0,this.n=(this.n+1)%64,this.gap=this.C-this.T;let a=Le(n/65,0,1);this.T=t>.6?ut(1.25,1.05,a):ut(1.5,1.3,a),this.C=this.T+(t>.6?ut(.95,.75,a):ut(2.6,1.9,a)),this.t>this.C&&(this.t=0)}}else this.on=!1;let r=this.t<this.T?this.t/this.T:0,o=.5-.5*Math.cos(r*6.28318);this.dx=e>0?Math.abs(o-this.x)/e:0,o!==this.x&&(this.x=o,this.shape())}shape(){let e=ms,t=ut(e.A0,e.A1,this.x),n=Math.cos(t),s=Math.sin(t),r=this.p,o=0;for(let a of[0,1])for(let l=0;l<mr;l++){let c=l/(mr-1),h=a?ut(e.R0,e.R1,c):ut(0,.7,c),u=a?.0055:ut(.015,.007,c),f=a?.003:ut(.014,.015,c)+.006*Math.sin(c*3.14),d=f+(a?.013:.011);for(let[m,v]of[[-1,f],[1,f],[1,d],[-1,d]]){let p=e.x+n*h-s*m*u,g=e.z-(s*h+n*m*u)/e.SL;r[o++]=p,r[o++]=Xc(p,g)+v,r[o++]=g}}this.g.attributes.position.needsUpdate=!0,this.g.computeVertexNormals()}project(e,t){let n=e.matrixWorld.elements,s=this.inv.copy(t).invert(),r=Math.tan(e.fov*Math.PI/360),o=r*e.aspect,a=(f,d)=>this.a.set(n[f]*d,n[f+1]*d,n[f+2]*d).transformDirection(s).toArray(),l=a(0,1),c=a(4,1),h=a(8,-1);this.E.set(n[12],n[13],n[14]).applyMatrix4(s);let u=[0,1,2].map(f=>[2*o*l[f],2*r*c[f],h[f]-o*l[f]-r*c[f]]);this.H.set(...u[0],...u[1],...u[2]),this.P.set(this.on?this.t:-1,this.T,this.gap,this.n)}};function Im(i){let e=new Map,t=new Map,n=i.clone();return Lm(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Lm(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Lm(i.children[n],e.children[n],t)}var go=class extends qi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new af(t)}),this.register(function(t){return new lf(t)}),this.register(function(t){return new cf(t)}),this.register(function(t){return new xf(t)}),this.register(function(t){return new yf(t)}),this.register(function(t){return new _f(t)}),this.register(function(t){return new uf(t)}),this.register(function(t){return new ff(t)}),this.register(function(t){return new df(t)}),this.register(function(t){return new pf(t)}),this.register(function(t){return new of(t)}),this.register(function(t){return new mf(t)}),this.register(function(t){return new hf(t)}),this.register(function(t){return new vf(t)}),this.register(function(t){return new gf(t)}),this.register(function(t){return new sf(t)}),this.register(function(t){return new Kc(t,Tt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Kc(t,Tt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Mf(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=ds.extractUrlBase(e);o=ds.resolveURL(c,this.path)}else o=ds.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Jr(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Om){try{o[Tt.KHR_BINARY_GLTF]=new bf(e)}catch(u){s&&s(u);return}r=JSON.parse(o[Tt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Cf(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case Tt.KHR_MATERIALS_UNLIT:o[u]=new rf;break;case Tt.KHR_DRACO_MESH_COMPRESSION:o[u]=new Sf(r,this.dracoLoader);break;case Tt.KHR_TEXTURE_TRANSFORM:o[u]=new wf;break;case Tt.KHR_MESH_QUANTIZATION:o[u]=new Ef;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function J_(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function en(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var Tt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},sf=class{constructor(e){this.parser=e,this.name=Tt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new Ve(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Wn);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new lr(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new ua(h),c.distance=u;break;case"spot":c=new ar(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),$i(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},rf=class{constructor(){this.name=Tt.KHR_MATERIALS_UNLIT}getMaterialType(){return Vt}extendParams(e,t,n){let s=[];e.color=new Ve(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Wn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,sn))}return Promise.all(s)}},of=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=en(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},af=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return en(this.parser,e,this.name)!==null?In:null}extendMaterialParams(e,t){let n=en(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new we(r,r)}return Promise.all(s)}},lf=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return en(this.parser,e,this.name)!==null?In:null}extendMaterialParams(e,t){let n=en(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},cf=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return en(this.parser,e,this.name)!==null?In:null}extendMaterialParams(e,t){let n=en(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},hf=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return en(this.parser,e,this.name)!==null?In:null}extendMaterialParams(e,t){let n=en(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},uf=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_SHEEN}getMaterialType(e){return en(this.parser,e,this.name)!==null?In:null}extendMaterialParams(e,t){let n=en(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new Ve(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Wn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,sn)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},ff=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return en(this.parser,e,this.name)!==null?In:null}extendMaterialParams(e,t){let n=en(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},df=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_VOLUME}getMaterialType(e){return en(this.parser,e,this.name)!==null?In:null}extendMaterialParams(e,t){let n=en(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Ve().setRGB(r[0],r[1],r[2],Wn),Promise.all(s)}},pf=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_IOR}getMaterialType(e){return en(this.parser,e,this.name)!==null?In:null}extendMaterialParams(e,t){let n=en(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},mf=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return en(this.parser,e,this.name)!==null?In:null}extendMaterialParams(e,t){let n=en(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Ve().setRGB(r[0],r[1],r[2],Wn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,sn)),Promise.all(s)}},gf=class{constructor(e){this.parser=e,this.name=Tt.EXT_MATERIALS_BUMP}getMaterialType(e){return en(this.parser,e,this.name)!==null?In:null}extendMaterialParams(e,t){let n=en(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},vf=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return en(this.parser,e,this.name)!==null?In:null}extendMaterialParams(e,t){let n=en(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},xf=class{constructor(e){this.parser=e,this.name=Tt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},yf=class{constructor(e){this.parser=e,this.name=Tt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},_f=class{constructor(e){this.parser=e,this.name=Tt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},Kc=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,f=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,s.mode,s.filter),d})})}else return null}},Mf=class{constructor(e){this.name=Tt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==_i.TRIANGLES&&c.mode!==_i.TRIANGLE_STRIP&&c.mode!==_i.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,d=[];for(let m of u){let v=new Ze,p=new G,g=new cn,y=new G(1,1,1),_=new Qn(m.geometry,m.material,f);for(let w=0;w<f;w++)l.TRANSLATION&&p.fromBufferAttribute(l.TRANSLATION,w),l.ROTATION&&g.fromBufferAttribute(l.ROTATION,w),l.SCALE&&y.fromBufferAttribute(l.SCALE,w),_.setMatrixAt(w,v.compose(p,g,y));let b=null;for(let w in l)if(w==="_COLOR_0"){let S=l[w];_.instanceColor=new It(S.array,S.itemSize,S.normalized)}else if(w!=="TRANSLATION"&&w!=="ROTATION"&&w!=="SCALE"){if(b===null){let x=_.geometry;b=new _t,b.name=x.name;for(let M in x.attributes)b.setAttribute(M,x.attributes[M]);for(let M in x.morphAttributes)b.morphAttributes[M]=x.morphAttributes[M];x.index!==null&&b.setIndex(x.index),b.morphTargetsRelative=x.morphTargetsRelative;for(let M of x.groups)b.addGroup(M.start,M.count,M.materialIndex);x.boundingBox!==null&&(b.boundingBox=x.boundingBox.clone()),x.boundingSphere!==null&&(b.boundingSphere=x.boundingSphere.clone()),b.drawRange.start=x.drawRange.start,b.drawRange.count=x.drawRange.count,b.userData=Object.assign({},x.userData),_.geometry=b}let S=l[w];b.setAttribute(w,new It(S.array,S.itemSize,S.normalized))}Qt.prototype.copy.call(_,m),this.parser.assignFinalMaterial(_),d.push(_)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},Om="glTF",Pa=12,Nm={JSON:1313821514,BIN:5130562},bf=class{constructor(e){this.name=Tt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Pa),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Om)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Pa,r=new DataView(e,Pa),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===Nm.JSON){let c=new Uint8Array(e,Pa+o,a);this.content=n.decode(c)}else if(l===Nm.BIN){let c=Pa+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Sf=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Tt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let h in o){let u=Af[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=Af[h]||h.toLowerCase();if(o[h]!==void 0){let f=n.accessors[e.attributes[h]],d=mo[f.componentType];c[u]=d.name,l[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){s.decodeDracoFile(h,function(d){for(let m in d.attributes){let v=d.attributes[m],p=l[m];p!==void 0&&(v.normalized=p)}u(d)},a,c,Wn,f)})})}},wf=class{constructor(){this.name=Tt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Ef=class{constructor(){this.name=Tt.KHR_MESH_QUANTIZATION}},Zc=class extends Wi{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=s-t,u=(n-t)/h,f=u*u,d=f*u,m=e*c,v=m-c,p=-2*d+3*f,g=d-f,y=1-p,_=g-f+u;for(let b=0;b!==a;b++){let w=o[v+b+a],S=o[v+b+l]*h,x=o[m+b+a],M=o[m+b]*h;r[b]=y*w+_*S+p*x+g*M}return r}},j_=new cn,Tf=class extends Zc{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return j_.fromArray(r).normalize().toArray(r),r}},_i={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},mo={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Dm={9728:Gt,9729:bt,9984:ro,9985:Yl,9986:xa,9987:ni},Um={33071:fi,33648:Ur,10497:wn},ef={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Af={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Os={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Q_={CUBICSPLINE:void 0,LINEAR:js,STEP:Js},tf={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function e2(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Wt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Xi})),i.DefaultMaterial}function gr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function $i(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function t2(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;o.push(f)}if(s){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;a.push(f)}if(r){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],f=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function n2(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function i2(i){let e,t=i.extensions&&i.extensions[Tt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+nf(t.attributes):e=i.indices+":"+nf(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+nf(i.targets[n]);return e}function nf(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Rf(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function s2(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var r2=new Ze,Cf=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new J_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?(this.textureLoader=new or(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new fa(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Jr(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return gr(r,a,s),$i(a,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,h]of o.children.entries())r(h,a.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Tt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(ds.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=ef[s.type],a=mo[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new ht(c,o,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=ef[s.type],c=mo[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,m=s.normalized===!0,v,p;if(d&&d!==u){let g=Math.floor(f/d),y="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+g+":"+s.count,_=t.cache.get(y);_||(v=new c(a,g*d,s.count*d/h),_=new Gr(v,d/h),t.cache.add(y,_)),p=new Vr(_,l,f%d/h,m)}else a===null?v=new c(s.count*l):v=new c(a,f,s.count*l),p=new ht(v,l,m);if(s.sparse!==void 0){let g=ef.SCALAR,y=mo[s.sparse.indices.componentType],_=s.sparse.indices.byteOffset||0,b=s.sparse.values.byteOffset||0,w=new y(o[1],_,s.sparse.count*g),S=new c(o[2],b,s.sparse.count*l);a!==null&&(p=new ht(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let x=0,M=w.length;x<M;x++){let I=w[x];if(p.setX(I,S[x*l]),l>=2&&p.setY(I,S[x*l+1]),l>=3&&p.setZ(I,S[x*l+2]),l>=4&&p.setW(I,S[x*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=m}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return h.magFilter=Dm[f.magFilter]||bt,h.minFilter=Dm[f.minFilter]||ni,h.wrapS=Um[f.wrapS]||wn,h.wrapT=Um[f.wrapT]||wn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Gt&&h.minFilter!==bt,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());let o=s.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1,h;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)h=n.getDependency("bufferView",o.bufferView).then(function(f){return new Promise(function(d,m){t.parse(f,d,m)})});else{if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(f){c=!0;let d=new Blob([f],{type:o.mimeType});return l=a.createObjectURL(d),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(l).then(function(f){return new Promise(function(d,m){let v=d;t.isImageBitmapLoader===!0&&(v=function(p){let g=new gn(p);g.needsUpdate=!0,d(g)}),t.load(ds.resolveURL(f,r.path),v,void 0,m)})})}let u=h.then(function(f){return c===!0&&a.revokeObjectURL(l),$i(f,o),f.userData.mimeType=o.mimeType||s2(o.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),f});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[Tt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[Tt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[Tt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Xr,jn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new qr,jn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Wt}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[Tt.KHR_MATERIALS_UNLIT]){let u=s[Tt.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new Ve(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],Wn),a.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",u.baseColorTexture,sn)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=vi);let h=r.alphaMode||tf.OPAQUE;if(h===tf.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===tf.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Vt&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new we(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==Vt&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Vt){let u=r.emissiveFactor;a.emissive=new Ve().setRGB(u[0],u[1],u[2],Wn)}return r.emissiveTexture!==void 0&&o!==Vt&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,sn)),Promise.all(c).then(function(){let u=new o(a);return r.name&&(u.name=r.name),$i(u,r),t.associations.set(u,{materials:e}),r.extensions&&gr(s,u,r),u})}createUniqueName(e){let t=kt.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[Tt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return Fm(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],h=i2(c),u=s[h];if(u)o.push(u.promise);else{let f;c.extensions&&c.extensions[Tt.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=Fm(new _t,c,t),c.mode===_i.TRIANGLE_STRIP?f=f.then(d=>Qu(d,Ea)):c.mode===_i.TRIANGLE_FAN&&(f=f.then(d=>Qu(d,ao))),s[h]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let h=o[l].material===void 0?e2(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(async function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let d=0,m=h.length;d<m;d++){let v=h[d],p=o[d],g,y=c[d];if(p.mode===_i.TRIANGLES||p.mode===_i.TRIANGLE_STRIP||p.mode===_i.TRIANGLE_FAN||p.mode===void 0){let _=r.isSkinnedMesh===!0,b=v.hasAttribute("skinIndex")&&v.hasAttribute("skinWeight");_&&b===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),g=_&&b?new Wo(v,y):new et(v,y),g.isSkinnedMesh===!0&&g.normalizeSkinWeights()}else if(p.mode===_i.LINES)g=new Xo(v,y);else if(p.mode===_i.LINE_STRIP)g=new ir(v,y);else if(p.mode===_i.LINE_LOOP)g=new Yo(v,y);else if(p.mode===_i.POINTS)g=new Ko(v,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(g.geometry.morphAttributes).length>0&&n2(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),$i(g,r),p.extensions&&gr(s,g,p),t.assignFinalMaterial(g),u.push(g)}for(let d=0,m=u.length;d<m;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&gr(s,u[0],r),u[0];let f=new Ot;r.extensions&&gr(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,m=u.length;d<m;d++)f.add(u[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new ln(Nc.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Ii(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),$i(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],l=[];for(let c=0,h=o.length;c<h;c++){let u=o[c];if(u){a.push(u);let f=new Ze;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new qo(a,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],h=[];for(let u=0,f=s.channels.length;u<f;u++){let d=s.channels[u],m=s.samplers[d.sampler],v=d.target,p=v.node,g=s.parameters!==void 0?s.parameters[m.input]:m.input,y=s.parameters!==void 0?s.parameters[m.output]:m.output;v.node!==void 0&&(o.push(this.getDependency("node",p)),a.push(this.getDependency("accessor",g)),l.push(this.getDependency("accessor",y)),c.push(m),h.push(v))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],m=u[2],v=u[3],p=u[4],g=[];for(let _=0,b=f.length;_<b;_++){let w=f[_],S=d[_],x=m[_],M=v[_],I=p[_];if(w===void 0)continue;w.updateMatrix&&w.updateMatrix();let A=n._createAnimationTracks(w,S,x,M,I);if(A)for(let z=0;z<A.length;z++)g.push(A[z])}let y=new ca(r,void 0,g);return $i(y,s),y})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,r2)});for(let d=0,m=u.length;d<m;d++)h.add(u[d]);if(h.userData.pivot!==void 0&&u.length>0){let d=h.userData.pivot,m=u[0];h.pivot=new G().fromArray(d),h.position.x-=d[0],h.position.y-=d[1],h.position.z-=d[2],m.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new Wr:c.length>1?h=new Ot:c.length===1?h=c[0]:h=new Qt,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=o),$i(h,r),r.extensions&&gr(n,h,r),r.matrix!==void 0){let u=new Ze;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new Ot;n.name&&(r.name=s.createUniqueName(n.name)),$i(r,n),n.extensions&&gr(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++){let f=l[h];f.parent!==null?r.add(Im(f)):r.add(f)}let c=h=>{let u=new Map;for(let[f,d]of s.associations)(f instanceof jn||f instanceof gn)&&u.set(f,d);return h.traverse(f=>{let d=s.associations.get(f);d!=null&&u.set(f,d)}),u};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,l=[];function c(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}Os[r.path]===Os.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(a);let h;switch(Os[r.path]){case Os.weights:h=hs;break;case Os.rotation:h=us;break;case Os.translation:case Os.scale:h=Ps;break;default:n.itemSize===1?h=hs:h=Ps;break}let u=s.interpolation!==void 0?Q_[s.interpolation]:js,f=this._getArrayFromAccessor(n);for(let d=0,m=l.length;d<m;d++){let v=new h(l[d]+"."+Os[r.path],t.array,f,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(v),o.push(v)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Rf(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof us?Tf:Zc;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function o2(i,e,t){let n=e.attributes,s=new li;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new G(l[0],l[1],l[2]),new G(c[0],c[1],c[2])),a.normalized){let h=Rf(mo[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new G,l=new G;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],d=f.min,m=f.max;if(d!==void 0&&m!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(m[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(m[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(m[2]))),f.normalized){let v=Rf(mo[f.componentType]);l.multiplyScalar(v)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new Jn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function Fm(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(let o in n){let a=Af[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return Et.workingColorSpace!==Wn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Et.workingColorSpace}" not supported.`),$i(i,e),o2(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?t2(i,e.targets,t):i})}var Ia=[{n:"Czerwie\u0144 wy\u015Bcigowa",c:8913666},{n:"Biel per\u0142owa",c:12171960},{n:"B\u0142\u0119kit nocy",c:403038},{n:"Ziele\u0144 le\u015Bna",c:277020},{n:"\u017B\xF3\u0142\u0107 toru",c:12614146},{n:"Grafit",c:1513756},{n:"Pomara\u0144cz",c:12137474},{n:"Srebro",c:7633278}],a2=[[741219,3],[11842995,1],[1118997,2],[11561474,4],[336463,5],[6162952,1],[671520,4],[9146516,3],[11022850,2],[2756421,5],[12171440,4]],Lf=[[.955,.384,1.486],[-.955,.384,1.486],[.962,.384,-1.314],[-.962,.384,-1.314]],$c=null;async function l2(){if($c)return $c;let[i,e]=await Promise.all([new go().loadAsync("assets/car.glb"),Hn("car_ao.webp",!1,!1)]);e.flipY=!1,e.needsUpdate=!0;let t=[{},{},{}];return i.scene.traverse(n=>{if(n.isMesh){let s=n.name.match(/^L(\d)_(.+)$/);s&&(n.updateMatrixWorld(!0),t[s[1]][s[2]]=n.geometry)}}),$c={L:t,ao:e},$c}var Pf=null,If=null,rn=(i,e,t)=>(t=Le((t-i)/(e-i),0,1),t*t*(3-2*t));function c2(i,e,t,n){if(n)return[i*.93,e-.1,t-.1];let s=Math.abs(i),r=rn(.6,.86,e),o=rn(1.75,.9,Math.abs(t+.05)),a=i,l=e,c=t;c-=.3*r*o,l+=.055*rn(.84,1.1,e)*o;let h=rn(1,2,t)*rn(.42,.7,e);l+=.085*h*(1-.5*rn(.5,1,s)),t>1.95&&(c-=(t-1.95)*.28*rn(.2,.6,e));let u=Math.exp(-Math.pow((t+1.15)/.62,2))*rn(.3,.55,e)*rn(1,.72,e);a*=1+.04*u*rn(.4,.9,s);let f=rn(-1.45,-1.95,t);return l+=.075*f*rn(.62,.9,e),c-=.05*f,[a,l,c]}function h2(i,e,t,n){if(n)return[i*1.06,e+.055,t-.13+(t+1.95)*.3];let s=Math.abs(i),r=i,o=e,a=t,l=u=>Math.exp(-Math.pow((t-u)/.56,2))*rn(.16,.42,e)*rn(1.02,.66,e)*rn(.45,.88,s);r*=1+.058*l(-1.3)+.044*l(1.46),o+=.022*Math.exp(-Math.pow((t-1.46)/.5,2))*rn(.55,.75,e)*rn(.4,.75,s);let c=Math.exp(-Math.pow((s-.4)/.055,2))*rn(.9,1.4,t)*rn(2.35,2,t)*rn(.5,.62,e);o+=.016*c;let h=rn(-1.62,-1.95,t)*rn(.7,.92,e);return o+=.05*h,a-=.045*h,[r,o,a]}function zm(i,e=0){if(e?If:Pf)return e?If:Pf;let t=(l,c,h,u,f,d,m=0,v=0,p=0)=>{let g=new pn(l,c,h);return g.rotateX(m),g.rotateY(v),g.rotateZ(p),g.translate(u,f,d),g},n=(l,c,h=0)=>{let u=new Bn(l.map(d=>new we(-d[0],d[1]))),f=new qn(u,{depth:c,bevelEnabled:!0,bevelSize:.006,bevelThickness:.004,bevelSegments:1});return f.rotateY(Math.PI/2),f.translate(h-c/2,0,0),f},s=(l,c,h,u,f,d,m=.018)=>[-1,1].map(v=>n([[u,d],[u+.3,d+l],[f,d+l+.03],[f,d]],m,v*c)),r=e?{carbon:[...[-1,1].flatMap(l=>[t(.22,.009,.24,l*1.05,.33,2.08,-.24,0,l*.12),t(.17,.009,.18,l*1.065,.47,1.97,-.26,0,l*.12),t(.01,.1,.24,l*1.158,.345,2.08,-.24,l*.05),t(.1,.03,2.05,l*1.1,.115,.08),t(.012,.17,.62,l*1.15,.21,-.62,0,0,-l*.1),t(.012,.12,.34,l*1.15,.19,.86,0,0,-l*.1),t(.016,.46,.62,l*1.075,1.36,-2.1),t(.1,.055,.62,l*.4,1.185,-.6,0)]),t(2.12,.02,.13,0,1.545,-2.2,-.55),t(1.62,.022,.22,0,.08,2.31),t(.46,.12,.44,0,1.2,-.05,.12),n([[-.28,1.13],[-.62,1.27],[-1.1,1.26],[-1.7,1.02],[-1.2,.98],[-.6,1.08]],.014),...[-3,-2,-1,1,2,3].map(l=>t(.013,.21,.56,l*.21,.2,-1.98,.18)),...[-1,1].map(l=>t(.5,.016,.1,l*.62,.955,-1.9,-.7))],black:[t(.36,.08,.02,0,1.212,.178,.12),...[-1,1].flatMap(l=>[0,1,2,3,4].map(c=>t(.2,.01,.045,l*.8,.842-.004*c,1.28+c*.075,.55,0,-l*.16))),...[-1,1].flatMap(l=>[0,1,2].map(c=>t(.24,.01,.05,l*.24,.825-.016*c,1.22+c*.09,.5)))],neon:[...[-1,1].map(l=>t(.022,.016,2.1,l*1.045,.092,.06)),t(1.5,.016,.022,0,.06,2.3),t(1.3,.016,.022,0,.13,-1.92)]}:{paint:[n([[.02,1.15],[-.45,1.235],[-1.15,1.25],[-1.72,1.22],[-1.8,1],[-1.2,1],[-.5,1.1]],.018)],carbon:[...[-1,1].flatMap(l=>[t(.26,.012,.2,l*1.03,.4,2.02,-.22,0,l*.1),t(.22,.012,.16,l*1.05,.52,1.9,-.22,0,l*.1)]),t(.5,.1,.34,0,1.215,.02,.1),t(1.72,.03,.07,0,1.03,-1.93,-.5)],black:[t(.4,.066,.03,0,1.222,.195,.1),...[0,1,2,3].flatMap(l=>[-1,1].map(c=>t(.3,.012,.05,c*.34,.8-.012*l,1.16+l*.085,.45)))]},o=l=>{let c=new _t;for(let h of["position","normal","uv"]){let u=l.attributes[h],f=h==="uv"?2:3,d=l.attributes.position.count,m=new Float32Array(d*f);if(u)for(let v=0;v<d;v++)for(let p=0;p<f;p++)m[v*f+p]=u.getComponent(v,p);else m.fill(-1);c.setAttribute(h,new ht(m,f))}return c.setIndex(l.index?[...l.index.array]:[...Array(l.attributes.position.count).keys()]),c},a=i.map(l=>{let c={};e&&(l={...l,neon:null});for(let h in l){if(h.startsWith("w_")){c[h]=l[h];continue}if(h==="neon"){c[h]=An(r[h].map(p=>{let g=o(p);return g.attributes.uv.array.fill(-1),g}));continue}let u=o(l[h]),f=u.attributes.position,d=["driver","visor","suit","cage"].includes(h);for(let p=0;p<f.count;p++){let g=f.getX(p),y=f.getY(p),_=f.getZ(p),b=h==="paint2"?y>1.1&&_<-1.2:(h==="carbon"||h==="black")&&y>1.17&&_<-1.3,w=e?d?[g,y,_]:h2(g,y,_,b):d?[g,y+.02,_-.27]:c2(g,y,_,b);f.setXYZ(p,w[0],w[1],w[2])}let m=u.attributes.normal.clone();u.computeVertexNormals();let v=u.attributes.normal;for(let p=0;p<v.count;p++)v.getX(p)*m.getX(p)+v.getY(p)*m.getY(p)+v.getZ(p)*m.getZ(p)>.8||v.setXYZ(p,m.getX(p),m.getY(p),m.getZ(p));r[h]&&(u=An([u,...r[h].map(p=>{let g=o(p);return g.attributes.uv.array.fill(-1),g})])),c[h]=u}return c});return e?If=a:Pf=a,a}function u2(){return un(1024,1024,i=>{i.fillStyle="#000",i.fillRect(0,0,1024,1024),i.textAlign="center",i.textBaseline="middle",i.fillStyle="#fff",[27,8,14,33,46,5,62,19,88,21,75,9,3,54,77,12].forEach((t,n)=>{let s=n%4*256+128,r=(n>>2)*256+136;i.font='italic 900 168px "Arial Black",Arial,sans-serif',i.save(),i.translate(s,r),i.scale(t>9?.8:1,1.05),i.fillText(t,-6,0),i.restore()})},{srgb:!1})}var Jc=`
varying vec3 vO; varying vec3 vON; flat varying vec4 vCar; varying vec2 vAo; varying float vSpd; uniform sampler2D tNum; uniform sampler2D tAo; uniform float uCock; uniform vec2 uGlow; float vGr=0.;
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
float drops(vec3 p,vec3 n,out vec3 dn){ dn=vec3(0.); vec3 a=abs(n); vec2 q=a.y>.6?p.xz:(a.x>.5?p.zy:p.xy); q*=46.; vec2 i=floor(q),f=fract(q)-.5; float h=h21(i); vec2 o=(vec2(h,fract(h*37.))-.5)*.55; float r=.12+.24*fract(h*91.); vec2 e=f-o; float d=length(e); float m=smoothstep(r,r*.75,d)*step(.42,h); dn=vec3(e.x,0.,e.y)*m*2.6; return m; }`,f2="attribute vec4 aCar; varying vec3 vO; varying vec3 vON; flat varying vec4 vCar; varying vec2 vAo;",d2="vO=position; vON=normal; vCar=aCar; vAo=uv;",p2=`{ vec3 Vw=normalize(wPos-cameraPosition); vec3 nw=normalize((vec4(normal,0.)*viewMatrix).xyz); vec3 rw=reflect(Vw,nw); float s=vCar.w; float low=smoothstep(-.10,.02,rw.y)*(1.-smoothstep(.10,.34,rw.y)); float az=atan(rw.x,rw.z)*3.; float fr=.04+.96*pow(1.-max(dot(-Vw,nw),0.),5.);

  #ifndef PROBE
  float b=texture2D(uNoise,vec2(az*.11+s*.013,.3)).b; outgoingLight*=mix(1.,.62+.76*b,low*.8);
  #endif
 
  if(uNight>.5){ float t=7.2/max(rw.y,.03); float zz=wPos.z*0.+dot(rw.xz,vec2(sin(vHead),cos(vHead)))*t+s; float P=36.; float d=abs(mod(zz+P*.5,P)-P*.5); float xx=dot(rw.xz,vec2(cos(vHead),-sin(vHead)))*t; float hit=step(.04,rw.y)*exp(-d*d*.10)*exp(-pow(abs(abs(xx)-4.5),2.)*.10); hit*=clamp(1.3-fwidth(zz)*.12,0.,1.); outgoingLight+=vec3(1.,.70,.40)*hit*(fr*7.+.16)*GLOSS; 

    #ifndef PROBE
    float k=floor(zz/54.); float hh=h11(k+3.); vec3 nc=mix(.55+.45*cos(6.283*(hh+vec3(0.,.33,.67))),vec3(1.,.12,.45),step(.6,hh)); float side=smoothstep(.0,.12,rw.y)*(1.-smoothstep(.25,.6,rw.y)); outgoingLight+=nc*side*(fr*1.2+.02)*GLOSS*(.4+.6*sin(zz*.35)*sin(zz*.11));
    #endif
 } }`,m2="if(vCar.y<.5&&vCar.x<1.&&uGlow.x+uGlow.y>.001){ float dn=smoothstep(.50,.02,vO.y); vec3 nc=mix(vec3(.62,.07,1.),vec3(.06,.26,1.),smoothstep(-1.5,1.3,vO.z)); outgoingLight+=uGlow.x*nc*dn*dn*(.22+.78*max(-vON.y,0.))*(diffuseColor.rgb*2.5+.035)*1.5; outgoingLight+=uGlow.y*vec3(1.,.42,.10)*max(.25-vON.z*.75,0.)*smoothstep(-1.0,-1.7,vO.z)/(1.+9.*dot(vO-vec3(0.,.42,-2.35),vO-vec3(0.,.42,-2.35)))*(diffuseColor.rgb*2.2+.03)*1.5; }",Bm=i=>`float aoT=vAo.x>=0.?texture2D(tAo,vAo).r:1.; aoT=mix(1.,aoT,${i}); aoT*=smoothstep(-.12,.42,vO.y+.10*max(vON.y,0.)+.05)*.55+.45; reflectedLight.indirectDiffuse*=aoT; reflectedLight.indirectSpecular*=mix(1.,aoT,.75);
#ifdef USE_CLEARCOAT
clearcoatSpecularIndirect*=mix(1.,aoT,.6);
#endif
`;async function km(i,e,t,n){let{L:s,ao:r}=await l2(),o=s,a=e.lvl>1?zm(s):null,l=zm(s,1),c=[s[0],s[1],{...s[2],neon:l[2].neon}],h={value:0},u={tNum:{value:u2()},tAo:{value:r}},f=()=>We.uWet.value>.5,d=(ke,ie)=>{let xe=ie?`
#define PROBE
`:`
`,Fe={...u,uCock:ke===0?h:{value:0}},H=(pe,P={},X=!1)=>Tn(new(X?In:Wt)(pe),{mask:ke,vc:!0,probe:ie,u:Fe,pv:f2+"varying float vHead;",v0:d2+"vHead=atan(instanceMatrix[2].x,instanceMatrix[2].z);",ao:Bm(".9"),...P,pf:xe+(P.pf||Jc+`
#define GLOSS `+(P.gloss??"1.")+`
`),end:(P.end||"")+(P.flow===!1?"":p2)+m2}),he={paint:H({color:16777215,roughness:.45,metalness:0,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:1.15,ior:1.5,specularIntensity:.45},{flow:!0,lp:"material.clearcoat*=(1.-vGr); ",map:"if(uCock>.5&&vO.z<1.5) discard; diffuseColor.rgb=livery(vColor.rgb);",rough:"roughnessFactor=mix(mix(roughnessFactor,.30,gCarb),.95,vGr*.7);",nrm:ke===0?"if(gCarb>.5) normal=normalize(normal+mat3(viewMatrix)*(mat3(cos(vHead),0.,-sin(vHead),0.,1.,0.,sin(vHead),0.,cos(vHead))*cDn)); vec3 dn; float dm=0.; if(uWet>.5){ dm=drops(vO,vON,dn); normal=normalize(normal+mat3(viewMatrix)*dn*.55*uRain); }":"if(gCarb>.5) normal=normalize(normal+mat3(viewMatrix)*cDn);",pf:Jc+`
#define GLOSS 1.
`,ao:Bm(".9")},!0),carbon:H({roughness:.34,metalness:0,envMapIntensity:.95},{map:"if(uCock>.5&&vO.z<1.5) discard; "+"vec3 q3=vO*62.; vec2 cq=abs(vON.y)>.6?q3.xz:(abs(vON.x)>.6?q3.zy:q3.xy); vec2 ci=floor(cq); float ck=mod(ci.x+ci.y,2.); vec2 cf=fract(cq); float wv=ck>.5?abs(cf.x-.5):abs(cf.y-.5); float cfd=clamp(1.-length(fwidth(cq))*.7,0.,1.); diffuseColor.rgb=vec3(.016)+vec3(.022)*mix(.5,(1.-wv*2.)*(.6+.4*ck),cfd);",gloss:".5"}),black:H({color:657931,roughness:.62},{flow:!1}),neon:H({color:526346,roughness:.3,emissive:16777215},{flow:!1,emi:"totalEmissiveRadiance=vCar.y<.5&&vCar.x<1.?uGlow.x*mix(vec3(3.4,.35,6.),vec3(.35,1.5,6.),smoothstep(-1.4,1.2,vO.z)):vec3(0.);"}),paint2:H({color:855568,roughness:.25},{gloss:".6"}),glass:H({color:329223,roughness:.03,transparent:!0,opacity:.62,metalness:0,envMapIntensity:1.25},{gloss:".8",map:"float ban=step(.985,vO.y+step(vO.z,.0)*-1.)*step(.1,vO.z)*step(vON.y*0.+abs(vO.x),.70); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.01),ban); float gA=mix(.52,.96,ban);",end:"{ float f=pow(1.-max(dot(normalize(vViewPosition),normal),0.),4.); diffuseColor.a=clamp(gA+f*.5+dot(reflectedLight.indirectSpecular+reflectedLight.directSpecular,vec3(.33))*.8,0.,1.); outgoingLight/=max(diffuseColor.a,.3)*.9+.1; }"}),mirror:H({color:10133668,roughness:.06,metalness:1}),rim:H({color:1447706,roughness:.3,metalness:.75},{}),tow:H({color:10094598,roughness:.5},{flow:!1}),driver:H({color:12171702,roughness:.18},{gloss:".4",map:"diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.35,.02,.02),step(.045,abs(vO.x-.36))*step(abs(vO.x-.36),.075));"}),visor:H({color:789778,roughness:.05,metalness:.6}),suit:H({color:1776930,roughness:.9},{flow:!1}),cage:H({color:1842463,roughness:.5},{flow:!1}),head:H({color:2763822,roughness:.12,metalness:.3,emissive:16777215},{flow:!1,emi:"totalEmissiveRadiance=vec3(1.,.97,.90)*uHead*(.55+.45*step(.35,fract(abs(vO.x)*24.)));",pf:Jc+` uniform float uHead;
#define GLOSS 1.
`}),tail:H({color:2097666,roughness:.2,emissive:16777215},{flow:!1,emi:"totalEmissiveRadiance=vec3(1.,.025,.012)*(uTail+vCar.z*9.);",pf:Jc+` uniform float uTail;
#define GLOSS 1.
`}),rain:H({color:2097666,emissive:16777215},{flow:!1,emi:"totalEmissiveRadiance=vec3(1.,.02,.01)*uWet*step(.5,fract(uTime*3.7+vCar.x*.37))*14.;"})};{let pe=he.paint.onBeforeCompile;he.paint.onBeforeCompile=P=>{pe(P),P.fragmentShader=P.fragmentShader.replace("#include <color_fragment>","")}}he.wiper=he.black;for(let pe of["head","tail"]){let P=he[pe].onBeforeCompile;he[pe].onBeforeCompile=X=>{P(X),X.uniforms.uHead=m,X.uniforms.uTail=v}}return he},m={value:3},v={value:.5},p=ke=>({tyre:Tn(new Wt({color:723724,roughness:.82}),{mask:ke,vc:!0,pv:"varying vec3 vO;",v0:"vO=position;",pf:"varying vec3 vO;",map:"float r=length(vO.yz); float side=smoothstep(.118,.128,abs(vO.x)); float band=smoothstep(.330,.332,r)*(1.-smoothstep(.340,.342,r))*side; float an=atan(vO.y,vO.z); band*=step(.16,abs(fract(an/6.2832*2.)-.5)); float ax=abs(vO.x),am=an*.384; float gn=texture2D(uNoise,vec2(vO.x*3.,am*.35)).b; float gv=0.; if(uWet>.5){ float ch=abs(fract((am-ax*.9)/.085)-.5)*.085; gv=max(smoothstep(.0075,.005,ch)*step(.018,ax),max(smoothstep(.006,.004,abs(ax-.052)),smoothstep(.006,.004,ax)))*(1.-side); } else { gv=smoothstep(.62,.78,gn)*.35*(1.-side); } vec3 rub=mix(vec3(.016,.016,.017),vec3(.030,.029,.028),(1.-side)*gn*(1.-uWet)); diffuseColor.rgb=mix(rub*(1.+.5*sin(r*900.)*side*.3)*(1.-.75*gv),vec3(.42,.28,.02),band);",rough:"roughnessFactor=mix(.86,.5,uWet*.6+side*.2)+.1*gv;"}),rim:Tn(new Wt({color:1710878,metalness:.85,roughness:.32}),{mask:ke,vc:!0,pv:"varying vec3 vO;",v0:"vO=position;",pf:"varying vec3 vO;",map:"float r=length(vO.yz); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.40,.41,.43),smoothstep(.283,.287,r)); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.45,.24,.03),smoothstep(.040,.036,r));"}),disc:Tn(new Wt({color:4867908,metalness:.8,roughness:.4}),{mask:ke,vc:!0,pv:"attribute float aHt; varying float vHt; varying vec3 vO;",v0:"vO=position; vHt=aHt;",pf:"varying vec3 vO; varying float vHt;",map:"{ float r=length(vO.yz),an=atan(vO.y,vO.z); vec2 hq=vec2((fract(an*3.82+floor(r*42.)*.5)-.5)*r*.262,(fract(r*42.)-.5)*.0238); diffuseColor.rgb*=1.-.85*smoothstep(.0052,.0036,length(hq)); }",emi:"{ float r=length(vO.yz); float t=vHt*smoothstep(.085,.16,r)*(.75+.25*sin(r*180.)); totalEmissiveRadiance+=vec3(1.,.20,.025)*t*t*5.+vec3(.55,.03,.0)*t*1.2; }"}),cal:Tn(new Wt({color:9045765,roughness:.4}),{mask:ke,vc:!0})});for(let ke in p);let g={value:0},y=(()=>{let ke=[[.285,-.128],[.3,-.142],[.34,-.146],[.368,-.14],[.381,-.12],[.384,-.09],[.384,.09],[.381,.12],[.368,.14],[.34,.146],[.3,.142],[.285,.128]].map(xe=>new we(xe[0],xe[1])),ie=new ls(ke,40);return ie.rotateZ(-Math.PI/2),ie})(),_=new gi(.286,28);_.rotateY(Math.PI/2),_.translate(.128,0,0);let b=un(256,256,ke=>{let ie=ke.createImageData(256,256);for(let xe=0;xe<256;xe++)for(let Fe=0;Fe<256;Fe++){let H=Math.hypot(Fe-127.5,xe-127.5)/128,J=.09+.05*Math.sin(H*22)+.09*Le((H-.84)*9,0,1)*2;J+=H<.14?.1:0;let he=(xe*256+Fe)*4;ie.data[he]=ie.data[he+1]=ie.data[he+2]=J*255,ie.data[he+3]=H<1?H<.13?60:215:0}ke.putImageData(ie,0,0)}),w=new Qt,S=new Ze,x=new Ze,M=new cn,I=new Cn,A=new G(1,1,1),z=new G;class U{constructor(ie,xe,Fe,H,J,he=!1,pe=s){this.max=xe,this.car=new It(new Float32Array(xe*4),4),this.car.setUsage(hn),this.im=new It(new Float32Array(xe*16),16),this.im.setUsage(hn),this.col=new It(new Float32Array(xe*3),3),this.parts={},this.M=d(Fe,he),this.grp=new Ot;for(let X in pe[ie]){if(X.startsWith("w_"))continue;let Y=pe[ie][X].clone();Y.setAttribute("aCar",this.car);let C=new Qn(Y,this.M[X]||this.M.black,xe);C.instanceMatrix=this.im,X==="paint"&&(C.instanceColor=this.col),C.frustumCulled=!1,C.castShadow=J&&["paint","carbon","black"].includes(X),C.receiveShadow=ie<2,X==="glass"&&(C.renderOrder=8),this.parts[X]=C,this.grp.add(C)}this.W=p(Fe),this.wi=new It(new Float32Array(xe*64),16),this.wi.setUsage(hn),this.wh=[];let P=(X,Y,C)=>{let k=new Qn(X,Y,xe*4);return k.instanceMatrix=this.wi,k.frustumCulled=!1,k.castShadow=J&&C==="tyre",k.receiveShadow=ie<2,this.wh.push(k),this.grp.add(k),k};if(P(y,this.W.tyre,"tyre"),pe[H].w_rim&&P(pe[H].w_rim,this.W.rim,"rim"),ie<2){this.ht=new It(new Float32Array(xe*4),1),this.ht.setUsage(hn);let X=pe[ie].w_disc.clone();X.setAttribute("aHt",this.ht),P(X,this.W.disc),this.ci=new It(new Float32Array(xe*64),16);let Y=P(pe[ie].w_caliper,this.W.cal);Y.instanceMatrix=this.ci}this.bm=yn(new Wt({map:b,transparent:!0,metalness:.6,roughness:.35,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2})),this.bl=P(_,this.bm),this.bl.renderOrder=3,this.bl.castShadow=!1,this.n=0,i.add(this.grp)}begin(){this.n=0}push(ie){if(this.n>=this.max)return;let xe=this.n++;if(ie.mat.toArray(this.im.array,xe*16),this.car.array.set([ie.num+Math.min(.94,ie.dirt*.94),ie.liv,ie.brake,ie.s%1e5],xe*4),this.col.array.set([ie.color.r,ie.color.g,ie.color.b],xe*3),this.ht)for(let Fe=0;Fe<4;Fe++)this.ht.array[xe*4+Fe]=ie.heat*(Fe<2?1:.62);for(let Fe=0;Fe<4;Fe++){let H=Lf[Fe],J=Fe%2?-1:1;I.set(0,(Fe<2?ie.steer:0)+(J<0?Math.PI:0),0,"YXZ"),I.x=0,M.setFromEuler(I),z.set(H[0],H[1]+ie.susp[Fe],H[2]),S.compose(z,M,A),x.multiplyMatrices(ie.mat,S),this.ci&&x.toArray(this.ci.array,(xe*4+Fe)*16),S.makeRotationX(J*ie.spin),x.multiply(S),x.toArray(this.wi.array,(xe*4+Fe)*16)}}end(){if(this.grp.visible=this.n>0,!!this.n){for(let ie in this.parts)this.parts[ie].count=this.n;for(let ie of this.wh)ie.count=this.n*4;this.im.needsUpdate=this.car.needsUpdate=this.wi.needsUpdate=this.col.needsUpdate=!0,this.ci&&(this.ci.needsUpdate=!0),this.ht&&(this.ht.needsUpdate=!0)}}layers(ie,xe){this.grp.traverse(Fe=>xe?Fe.layers.enable(ie):Fe.layers.disable(ie))}}let B=e.lvl>0?0:1,Z=new U(B,1,0,B,!1,e.lvl>1,l),se=new U(1,n+1,.1,1,!1,e.lvl>1),te=new U(2,n+1,.1,2,!0),j=new U(2,n+1,0,2,!0,!1,c),ae=a&&e.lvl>0?new U(1,n+1,.1,1,!1,e.lvl>1,a):null,re=a&&e.lvl>1?new U(2,n+1,.1,2,!1,!1,a):null;j.grp.traverse(ke=>{ke.isMesh&&(ke.layers.set(1),ke.layers.enable(3),ke.castShadow=["paint","carbon","black"].some(ie=>j.parts[ie]===ke)||ke===j.wh[0])});for(let ke of[te,re])ke?.grp.traverse(ie=>{ie.isMesh&&(ie.castShadow=!1)});let de=un(128,256,(ke,ie,xe)=>{let Fe=ke.createImageData(ie,xe);for(let H=0;H<xe;H++)for(let J=0;J<ie;J++){let he=Math.max(Math.abs(J/ie-.5)-.24,0)/.26,pe=Math.max(Math.abs(H/xe-.5)-.34,0)/.16,P=Math.pow(Le(1-Math.hypot(he,pe),0,1),1.6);Fe.data[(H*ie+J)*4+3]=P*255}ke.putImageData(Fe,0,0)},{srgb:!1}),Ie=new $t(3.3,6);Ie.rotateX(-Math.PI/2);let Me=new Qn(Ie,yn(new Vt({map:de,color:0,opacity:.88,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3})),n+1);return Me.frustumCulled=!1,Me.renderOrder=1,Me.layers.enable(2),i.add(Me),{uCock:h,player:Z,near:se,far:te,near2:ae,far2:re,cast:j,blob:Me,uHead:m,uTail:v,uBrk:g,RIV:a2,L:o}}function Nf(i){return Object.assign({mat:new Ze,num:0,liv:0,brake:0,heat:0,dirt:0,body:0,s:0,color:new Ve,steer:0,spin:0,susp:[0,0,0,0]},i)}var Nt=(i,e,t)=>new G(i,e,t);async function Gm(i){let e=new Ot,t="varying vec3 vO; varying vec3 vON;",n="vO=position; vON=normal;",s={uDisp:{value:Nt(0,0,0)},uCab:{value:new Ve(0,0,0)},uCab2:{value:new Ve(0,0,0)}},r="{ vec3 nw=normalize((vec4(normal,0.)*viewMatrix).xyz); vec3 dd=uDisp-wPos; float d2=dot(dd,dd); outgoingLight+=diffuseColor.rgb*(uCab*max(dot(nw,dd)/sqrt(d2)*.8+.2,0.)*.045/(.03+d2)+uCab2*(.45+.55*nw.y)); }",o=(H,J="",he={})=>Tn(new Wt(H),{mask:0,vc:!0,pv:t,v0:n,map:J,...he,u:{...s,...he.u||{}},end:r,pf:t+"uniform vec3 uDisp,uCab,uCab2;"+(he.pf||"")}),a=H=>`vec3 an=abs(vON); vec3 q3=vO*${H}.; vec2 cq=an.y>.62?q3.xz:(an.x>.62?q3.zy:q3.xy); vec2 ci=floor(cq); float ck=step(1.5,mod(ci.x+ci.y,4.)); vec2 cf=fract(cq); float wv=ck>.5?cos((cf.x-.5)*3.1):cos((cf.y-.5)*3.1); float cfd=clamp(1.25-max(fwidth(cq).x,fwidth(cq).y)*1.6,0.,1.); vec3 rv=reflect(normalize(wPos-cameraPosition),normalize((vec4(normalize(vNormal),0.)*viewMatrix).xyz)); float sh=ck>.5?rv.x:rv.z; float thr=mix(.5,wv*(.55+.45*sh*(ck>.5?1.:-1.)),cfd); float ov=ck>.5?fract((ci.y+cf.y+ci.x)*.5):fract((ci.x+cf.x+ci.y)*.5); thr*=mix(1.,.72+.42*sin(ov*3.1416),cfd); diffuseColor.rgb*=.22+1.6*thr*thr;`,l=o({color:1842464,roughness:.25,metalness:0,envMapIntensity:1.15,side:2},a(400),{rough:"roughnessFactor=mix(.62,.40,thr);",end:"{ float lm=dot(outgoingLight,vec3(.333)); outgoingLight*=.22/(.22+max(lm-.03,0.)); }"}),c=o({color:1513498,roughness:.5,metalness:0,envMapIntensity:.75,side:2},a(340),{rough:"roughnessFactor=mix(.72,.50,thr);",end:"{ float lm=dot(outgoingLight,vec3(.333)); outgoingLight*=.22/(.22+max(lm-.03,0.)); }"}),h=o({color:1447448,roughness:.7,envMapIntensity:1.3},"float gr=texture2D(uNoise,vO.xy*9.+vO.z*7.).b; diffuseColor.rgb*=.7+.6*gr;"),u=o({color:1316119,roughness:.38,envMapIntensity:1.3,side:2}),f=o({color:9146260,roughness:.32,metalness:1}),d=o({color:328966,roughness:.9,envMapIntensity:.3,side:2}),m=o({color:1776414,roughness:.92,envMapIntensity:1.1,side:2},"float gr=texture2D(uNoise,vO.xz*5.).b*.6+texture2D(uNoise,vO.xz*23.).a*.4; diffuseColor.rgb*=.6+.7*gr;"),v=(H,J,he=e)=>{let pe=new et(H,J);return pe.frustumCulled=!1,pe.receiveShadow=!0,he.add(pe),pe},p=(H,J,he,pe,P,X,Y=0,C=0,k=0,W=0)=>{let F;if(W){let N=new Bn,O=H/2-W,K=J/2-W;N.absarc(O,K,W,0,Math.PI/2),N.absarc(-O,K,W,Math.PI/2,Math.PI),N.absarc(-O,-K,W,Math.PI,1.5*Math.PI),N.absarc(O,-K,W,1.5*Math.PI,2*Math.PI),F=new qn(N,{depth:he,bevelEnabled:!0,bevelSize:W*.25,bevelThickness:W*.25,bevelSegments:2,curveSegments:5}),F.translate(0,0,-he/2)}else F=new pn(H,J,he);return F.applyMatrix4(new Ze().compose(Nt(pe,P,X),new cn().setFromEuler(new Cn(Y,C,k)),Nt(1,1,1))),F},g=(H,J,he,pe,P,X=Math.PI/2,Y=H,C=24)=>{let k=new Pn(Y,H,J,C);return k.rotateX(X),k.translate(he,pe,P),k},y=H=>An(H.map(J=>{J.index||J.setIndex([...Array(J.attributes.position.count).keys()]);for(let he in J.attributes)["position","normal","uv"].includes(he)||J.deleteAttribute(he);return J})),_=.36,b=un(2048,128,H=>{H.fillStyle="#000",H.fillRect(0,0,2048,128),H.strokeStyle=H.fillStyle="#fff",H.lineWidth=9,H.lineCap="round",H.lineJoin="round";let J=(...P)=>{H.beginPath();for(let X=0;X<P.length;X+=2)X?H.lineTo(P[X],P[X+1]):H.moveTo(P[0],P[1]);H.stroke()},he=(P,X,Y,C=0,k=7)=>{H.beginPath(),H.arc(P,X,Y,C,k),H.stroke()};[()=>he(64,64,30),()=>{J(64,28,64,100),J(28,64,100,64)},()=>J(28,64,100,64),()=>J(74,20,42,68,84,62,54,108),()=>{for(let P=0;P<3;P++)J(56,40+P*24,104,40+P*24);H.beginPath(),H.arc(50,64,30,1.57,4.71),H.fill()},()=>J(36,88,64,36,92,88,36,88),()=>{he(64,64,30,-2.4,2),J(64,64,64,28)},()=>{for(let P=0;P<3;P++)H.beginPath(),H.ellipse(64+Math.cos(P*2.09)*22,64+Math.sin(P*2.09)*22,22,12,P*2.09,0,7),H.fill()},()=>{J(64,24,38,74),J(64,24,90,74),he(64,78,27,0,3.14)},()=>{J(36,104,36,26,96,26,82,46,96,66,36,66)},()=>{he(64,64,17);for(let P=0;P<8;P++)J(64+Math.cos(P*.785)*29,64+Math.sin(P*.785)*29,64+Math.cos(P*.785)*42,64+Math.sin(P*.785)*42)},()=>{J(26,42,102,42,102,94,26,94,26,42),J(44,30,44,42),J(84,30,84,42)},()=>J(34,76,64,44,94,76),()=>J(34,48,64,80,94,48),()=>{he(64,100,62,-2.4,-.75),J(64,100,92,48)},()=>{J(64,24,64,74),he(64,88,15)}].forEach((P,X)=>{H.save(),H.translate(X*128,0),P(),H.restore()})},{srgb:!1}),w=o({color:16777215,roughness:.36,vertexColors:!0},"",{u:{tI:{value:b}},pf:"uniform sampler2D tI; varying vec4 vB;",rough:"if(vB.z>=0.&&max(abs(vB.x),abs(vB.y))<1.){ vec2 du=vec2((vB.z+vB.x*.42+.5)/16.,vB.y*.42+.5); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.66),texture2D(tI,du).r); }",emi:"totalEmissiveRadiance+=vColor.rgb*max(vB.w,0.);"});{let H=w.onBeforeCompile;w.onBeforeCompile=J=>{H(J),J.vertexShader=J.vertexShader.replace("varying vec3 vO;","attribute vec4 aB; varying vec4 vB; varying vec3 vO;").replace("vO=position;","vO=position; vB=aB;")}}let S=(H,J,he=0,pe=-1,P=null)=>{let X=H.attributes.position,Y=X.count,C=new Float32Array(Y*3),k=new Float32Array(Y*4),W=new Ve(J),F=H.attributes.normal;for(let N=0;N<Y;N++){C.set([W.r,W.g,W.b],N*3);let O=pe>=0&&F.getZ(N)<-.35;k.set([P?-(X.getX(N)-P[0])/P[2]:0,P?(X.getY(N)-P[1])/P[2]:0,O?pe:-1,he],N*4)}return H.setAttribute("color",new ht(C,3)),H.setAttribute("aB",new ht(k,4)),H},x=H=>(H.userData.keep=!0,H),M=(H,J,he,pe=.0055,P=Math.PI/2)=>[g(pe,.005,H,J,he,P,pe*.86,10)];{let H=Y=>Math.pow(Math.max(0,Math.cos(Le((Y-_)/.27,-1,1)*Math.PI/2)),.55),J=[],he=[];for(let Y=0;Y<=72;Y++){let C=.94-1.88*Y/72,k=H(C),W=Math.abs(C)/.94,F=.765+.075*k-.035*W*W,N=.66-.045*k+.1*W*W,O=1.58-.42*W*W;J.push([[C,.795-.02*W,O],[C,.805+.012*k,O-.25],[C,.8+.032*k-.015*W,N+.32],[C,F+.012,N+.1],[C,F+.004,N+.02],[C,F-.008,N],[C,F-.022,N+.006]]);let K=k>.02?1:0;he.push([[C,F-.018,N+.006],[C,F-.03,N+.06*K+.012],[C,.655,N+.09*K+.015],[C,.6,N+.03],[C,.36,N+.12]])}v(Kn(J,(Y,C)=>[Y,C],!1),c),v(Kn(he,(Y,C)=>[Y,C],!1),l);let P=[];for(let Y=0;Y<=72;Y++){let C=.94-1.88*Y/72,k=H(C),W=Math.abs(C)/.94;P.push(Nt(C,.765+.075*k-.035*W*W-.01,.66-.045*k+.1*W*W-.001))}v(new Pi(new Vi(P),120,.0052,8),h);let X=[];for(let Y=0;Y<14;Y++){let C=.88-Y*.135;if(Math.abs(C-_)<.24)continue;let k=Math.abs(C)/.94;X.push(g(.0055,.006,C,.7,.688+.1*k*k-.005,Math.PI/2,.0045,12))}v(y(X),f)}let I=i.lvl>1?.75:.625,A=document.createElement("canvas");A.width=1024*I,A.height=400*I;let z=new sr(A);z.colorSpace=Li,z.generateMipmaps=!1,z.minFilter=bt,z.anisotropy=1;let U=new Ot;U.position.set(_,.779,.6),U.rotation.set(-.2,Math.PI,0,"YXZ"),e.add(U),v(p(.372,.152,.016,0,0,-.012,0,0,0,.012),u,U);let B=new Vt({map:z,color:new Ve(1.25,1.25,1.25)}),Z=x(new et(new $t(.358,.14),B));Z.position.z=.0025,Z.frustumCulled=!1,U.add(Z),B.onBeforeCompile=H=>{H.fragmentShader=H.fragmentShader.replace("#include <map_fragment>","vec2 qx=dFdx(vMapUv)*.25,qy=dFdy(vMapUv)*.25; vec3 sc4=texture2D(map,vMapUv+qx+qy*.5).rgb+texture2D(map,vMapUv-qx-qy*.5).rgb+texture2D(map,vMapUv+qy-qx*.5).rgb+texture2D(map,vMapUv-qy+qx*.5).rgb; diffuseColor.rgb*=pow(sc4*.25,vec3(2.2));").replace("#include <opaque_fragment>",`#include <opaque_fragment>
gl_FragColor.a=0.;`)},B.customProgramCacheKey=()=>"ekran";{let H=(Y,C,k,W=0)=>{let F=new Bn,N=Y/2-k,O=C/2-k;return F.absarc(N,O+W,k,0,Math.PI/2),F.absarc(-N,O+W,k,Math.PI/2,Math.PI),F.absarc(-N,-O+W,k,Math.PI,1.5*Math.PI),F.absarc(N,-O+W,k,1.5*Math.PI,2*Math.PI),F.closePath(),F},J=H(.468,.206,.078,.006);J.holes.push(H(.384,.166,.02));let he=new qn(J,{depth:.03,bevelEnabled:!0,bevelSize:.005,bevelThickness:.007,bevelSegments:4,curveSegments:18});he.translate(0,0,-.022),v(he,l,U);let pe=H(.478,.214,.082,.008);pe.holes.push(H(.46,.196,.074,.008));let P=new qn(pe,{depth:.052,bevelEnabled:!0,bevelSize:.002,bevelThickness:.003,bevelSegments:2,curveSegments:18});P.translate(0,0,-.04),v(P,h,U);let X=[];for(let Y of[-.212,.212])for(let C of[-.045,.055])X.push(...M(Y,C,.018,.0048));v(y(X),f,U);for(let Y of[1,-1])v(S(g(.0042,.004,Y*.214,.005,.017),Y>0?1622090:13666832,2.2),w,U)}let se=[];for(let H=0;H<10;H++){let J=new Vt({color:328965});Hm(J);let he=new et(new pn(.017,.0055,.004),J);he.position.set((H-4.5)*.024,.0745,.0035),he.frustumCulled=!1,x(he),U.add(he),se.push(J)}let te=new Ot,j=new Ot;j.position.set(_,.64,.43),j.rotation.x=.36,j.add(te),e.add(j);{let H=new Bn,J=[[0,.032],[.05,.036],[.082,.066],[.108,.084],[.132,.078],[.142,.052],[.136,.015],[.128,-.03],[.122,-.066],[.096,-.092],[.055,-.1],[0,-.102]],he=[...J,...J.slice(1,-1).reverse().map(F=>[-F[0],F[1]])];H.moveTo(...he[0]),H.splineThru(he.slice(1).concat([he[0]]).map(F=>new we(...F)));for(let F of[1,-1]){let N=new As;N.moveTo(F*.104,-.012),N.bezierCurveTo(F*.09,-.012,F*.084,-.03,F*.086,-.046),N.bezierCurveTo(F*.088,-.066,F*.104,-.07,F*.109,-.056),N.bezierCurveTo(F*.114,-.04,F*.116,-.012,F*.104,-.012),H.holes.push(N)}let pe=new qn(H,{depth:.014,bevelEnabled:!0,bevelSize:.0035,bevelThickness:.0035,bevelSegments:3,curveSegments:40});pe.translate(0,0,-.007),v(pe,l,te);for(let F of[1,-1]){let N=new Vi([Nt(F*.088,.08,0),Nt(F*.122,.092,-.002),Nt(F*.146,.07,-.004),Nt(F*.149,.03,-.004),Nt(F*.143,-.012,-.003),Nt(F*.137,-.055,-.002),Nt(F*.116,-.094,0),Nt(F*.085,-.1,0)]),O=new Pi(N,64,.0165,14),K=O.attributes.position;for(let Oe=0;Oe<=64;Oe++){let L=Oe/64,Te=.72+.4*Lt(0,.22,L)*(1-Lt(.8,1,L))+.05*Math.cos(L*38)*Lt(.3,.4,L)*(1-Lt(.65,.75,L)),me=N.getPointAt(L);for(let le=0;le<=14;le++){let oe=Oe*15+le;K.setXYZ(oe,me.x+(K.getX(oe)-me.x)*Te,me.y+(K.getY(oe)-me.y)*Te,me.z+(K.getZ(oe)-me.z)*Te*1.12)}}O.computeVertexNormals(),v(O,h,te);let Q=new Bn;Q.moveTo(F*.052,.03),Q.bezierCurveTo(F*.07,.05,F*.088,.076,F*.112,.074),Q.bezierCurveTo(F*.13,.066,F*.128,.01,F*.121,-.004),Q.bezierCurveTo(F*.108,-.012,F*.088,-.01,F*.078,-.028),Q.bezierCurveTo(F*.07,-.05,F*.05,-.05,F*.048,-.03),Q.closePath();let ve=new qn(Q,{depth:.006,bevelEnabled:!0,bevelSize:.002,bevelThickness:.002,bevelSegments:2,curveSegments:14});ve.translate(0,0,-.018),v(ve,u,te),v(p(.052,.075,.004,F*.1,.022,.03,0,F*.25,F*.12,.008),l,te)}let P=[[.062,.022,11538952,1],[.084,.046,12618248,2],[.108,.058,1382170,3],[.106,.034,10817288,4],[.086,.018,805536,5],[.108,.01,682536,6],[.062,-.004,12618248,7]],X=[],Y=[];for(let F of[1,-1])for(let[N,O,K,Q]of P){let ve=F*N;X.push((()=>{let Te=new Cs(.0088,.0016,8,24);return Te.translate(ve,O,-.0205),Te})()),Y.push(g(.0085,.004,ve,O,-.0195));let Oe=F<0?[805536,682536,10817288,1382170,12618248,9079950,11538952][Q-1]:K,L=new Rs(.0069,18,8,0,6.283,0,1.25);L.rotateX(-Math.PI/2),L.scale(1,1,.55),L.translate(ve,O,-.0205),v(S(L,Oe,.14,Q-1,[ve,O,.0068]),w,te)}v(y(X),f,te),v(y(Y),d,te);let C=un(256,256,F=>{F.fillStyle="#0b0b0c",F.beginPath(),F.arc(128,128,128,0,7),F.fill(),F.strokeStyle="#d8d8d4";for(let N=0;N<24;N++){let O=N/24*6.283;F.lineWidth=N%2?3:7,F.beginPath(),F.moveTo(128+Math.cos(O)*(N%2?104:96),128+Math.sin(O)*(N%2?104:96)),F.lineTo(128+Math.cos(O)*120,128+Math.sin(O)*120),F.stroke()}F.strokeStyle="#b01208",F.lineWidth=9,F.beginPath(),F.arc(128,128,122,-.5,.6),F.stroke()}),k=o({map:C,roughness:.5},"",{keepMap:!0});for(let[F,N,O,K]of[[.043,-.066,.0195,1711135],[-.043,-.066,.0195,1711135],[0,-.082,.0125,8129799]]){let Q=new gi(O,40);Q.rotateY(Math.PI),Q.translate(F,N,-.0112),v(Q,k,te),v(S(y([g(O*.6,.013,F,N,-.017,-Math.PI/2,O*.52,20),p(O*.16,O*1.05,.004,F,N,-.0245)]),K),w,te);let ve=p(O*.1,O*.45,.002,F,N+O*.28,-.0268);v(S(ve,14211284),w,te)}let W=[];for(let F=0;F<6;F++){let N=F/6*6.283+.52;W.push(g(.0032,.004,Math.cos(N)*.026,-.022+Math.sin(N)*.026,-.0125,Math.PI/2,.0028,6))}v(y(W),f,te),v(g(.036,.004,0,-.022,-.0108,Math.PI/2,.036,40),c,te),v(g(.013,.006,0,-.022,-.0125,Math.PI/2,.012,30),f,te);for(let F of[1,-1])v(g(.0062,.008,F*.113,.0735,-.019,-Math.PI/2,.005,16),f,te);v(g(.032,.05,0,-.022,.034),f,te),v(g(.026,.4,0,-.022,.24),u,te)}{let H=await new go().loadAsync("assets/handR.glb"),J;H.scene.updateMatrixWorld(!0),H.scene.traverse(le=>{le.isSkinnedMesh&&(J=le)});let he=J.geometry.clone(),pe=J.skeleton.bones,P=pe.map(le=>le.name),X=pe.map(le=>le.getWorldPosition(Nt(0,0,0))),Y=pe.map(()=>new Ze),C=(le,oe,De)=>new Ze().makeTranslation(le.x,le.y,le.z).multiply(new Ze().makeRotationAxis(oe.clone().normalize(),De)).multiply(new Ze().makeTranslation(-le.x,-le.y,-le.z)),k={"index-finger":[0,.72,1.05,.55],"middle-finger":[0,.95,1.15,.65],"ring-finger":[0,1.02,1.15,.7],"pinky-finger":[0,1.05,1.1,.65]};for(let le in k){let oe=new Ze;["metacarpal","phalanx-proximal","phalanx-intermediate","phalanx-distal","tip"].forEach((De,Pe)=>{let ye=P.indexOf(le+"-"+De);ye<0||(k[le][Pe]&&(oe=oe.clone().multiply(C(X[ye],Nt(0,0,-1),k[le][Pe]))),Y[ye]=oe)})}{let le=new Ze;["metacarpal","phalanx-proximal","phalanx-distal","tip"].forEach((oe,De)=>{let Pe=P.indexOf("thumb-"+oe);if(Pe<0)return;let ye=[.1,.3,.45][De];ye&&(le=le.clone().multiply(C(X[Pe],De?Nt(0,.7,-.6):Nt(1,0,0),ye))),Y[Pe]=le})}let W=he.attributes.position,F=he.attributes.normal,N=he.attributes.skinIndex,O=he.attributes.skinWeight,K=Nt(0,0,0),Q=Nt(0,0,0),ve=Nt(0,0,0),Oe=new Float32Array(W.count*3);for(let le=0;le<W.count;le++){K.fromBufferAttribute(W,le),Q.fromBufferAttribute(F,le).normalize(),Oe.set([K.x,K.y,K.z],le*3),K.addScaledVector(Q,.0021),ve.set(0,0,0);let oe=Nt(0,0,0);for(let De=0;De<4;De++){let Pe=O.getComponent(le,De);if(!Pe)continue;let ye=Y[N.getComponent(le,De)];ve.addScaledVector(K.clone().applyMatrix4(ye),Pe),oe.addScaledVector(Q.clone().transformDirection(ye),Pe)}W.setXYZ(le,ve.x,ve.y,ve.z),oe.normalize(),F.setXYZ(le,oe.x,oe.y,oe.z)}let L=new _t;L.setAttribute("position",W.clone()),L.setAttribute("normal",F.clone()),L.setAttribute("aRest",new ht(Oe,3)),L.setIndex(he.index.clone());let Te=o({color:4014152,roughness:.82,envMapIntensity:1.5},`vec3 r=vRest; float kn=texture2D(uNoise,r.yz*26.).b; vec2 mesh=fract(r.yz*520.+vec2(0.,.5*step(.5,fract(r.y*260.)))); float ms=smoothstep(.22,.45,length(mesh-.5)); float mfd=clamp(1.3-length(fwidth(r.yz))*520.,0.,1.); float bk=smoothstep(.030,.040,r.x); diffuseColor.rgb*=.62+.45*kn+.35*(ms-.5)*bk*mfd;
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
       float cu=smoothstep(.0500,.0508,r.y)*(1.-smoothstep(.0675,.0683,r.y)); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.115,.118,.125)*(.75+.5*kn),cu); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.36,.026,.018),smoothstep(.0013,.0006,abs(r.y-.0490))+smoothstep(.0013,.0006,abs(r.y-.0693)));`,{pf:"varying vec3 vRest;",rough:"roughnessFactor=mix(roughnessFactor,.45,max(pad,pan)*bk);"});{let le=Te.onBeforeCompile;Te.onBeforeCompile=oe=>{le(oe),oe.vertexShader=oe.vertexShader.replace("varying vec3 vO;","attribute vec3 aRest; varying vec3 vRest; varying vec3 vO;").replace("vO=position;","vO=position; vRest=aRest;")}}let me=o({color:2764343,roughness:.9,envMapIntensity:1.3},"float an2=atan(vO.x,vO.z); float f=texture2D(uNoise,vec2(an2*.35,vO.y*2.6)).g; float f2=texture2D(uNoise,vec2(an2*.12+vO.y*1.3,vO.y*4.)).r; diffuseColor.rgb*=.40+.9*f*f2*2.; float st=smoothstep(.004,.003,abs(abs(an2-.4)-.34)*.045); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.40,.03,.022)*(.5+f),st*.9); float cf=smoothstep(.006,.0,vO.y); ");for(let le of[-1,1]){let oe=new Ot,De=L;if(le>0){De=L.clone();let He=De.attributes.position,Ge=De.attributes.normal;for(let q=0;q<He.count;q++)He.setX(q,-He.getX(q)),Ge.setX(q,-Ge.getX(q));let be=De.index.array.slice();for(let q=0;q<be.length;q+=3){let Re=be[q];be[q]=be[q+1],be[q+1]=Re}De.setIndex(new ht(be,1))}let Pe=new Ze().makeBasis(Nt((le<0,-1),0,0),Nt(0,0,-1),Nt(0,-1,0)),ye=x(new et(De,Te));ye.frustumCulled=!1,ye.receiveShadow=!0,ye.matrixAutoUpdate=!1;let R=Nt(le<0?-.004:.004,-.04,.014);ye.matrix.copy(Pe).multiply(new Ze().makeTranslation(-R.x,-R.y,-R.z)),oe.add(ye),oe.position.set(le*.148,.02,-.002),oe.rotation.set(-.3,le*.42,le*-.1,"YXZ"),oe.scale.setScalar(1.06),te.add(oe);let E=Nt(le*.038,.002,-.092),ee=[];for(let He=0;He<=14;He++){let Ge=He/14;ee.push(new we((.0325+.021*Lt(0,.55,Ge)+.0016*Math.sin(Ge*46)+.0012*Math.sin(Ge*23+le))*(He===0?.86:1),Ge*.34))}let Ae=new ls(ee,28),_e=x(new et(Ae,me));_e.frustumCulled=!1,_e.receiveShadow=!0,_e.position.copy(E),_e.quaternion.setFromUnitVectors(Nt(0,1,0),Nt(le*.3,-.42,-.86).normalize()),_e.scale.set(1,1,.86),oe.add(_e)}}let ae=(H,J,he=24)=>new Pi(new Vi(H.map(pe=>Nt(...pe)),!1,"catmullrom",.4),he,J,12),re=o({color:1776671,roughness:.42,envMapIntensity:.9},"float gr=texture2D(uNoise,vO.zy*14.).b; diffuseColor.rgb*=.75+.5*gr;");for(let H of[1,-1]){v(ae([[H*.7,1.13,-.1],[H*.74,1.1,.18],[H*.855,.94,.72],[H*.93,.8,1.18],[H*.95,.55,1.3]],.024),re),v(ae([[H*.76,1.12,.02],[H*.815,1.07,.28],[H*.92,.93,.78],[H*.985,.79,1.25]],.04),c),v(ae([[H*.93,.8,1.18],[H*.93,.63,.5],[H*.92,.6,-.2]],.022),re);let J=[];for(let he=0;he<=16;he++){let pe=1.35-he*.12;J.push([[H*.985,.8,pe],[H*.95,.808,pe],[H*.925,.785,pe],[H*.935,.62,pe],[H*.93,.3,pe]])}v(Kn(H>0?J:J.map(he=>he),(he,pe)=>[he,pe],!1),l)}v(ae([[-.78,1.085,.1],[-.4,1.135,.1],[0,1.15,.1],[.4,1.135,.1],[.78,1.085,.1]],.03),c);{let H=[],J=[];for(let pe of[1,-1]){let P=new Bn;P.moveTo(0,0),P.lineTo(.17,0),P.lineTo(.03,.105),P.closePath();let X=new qn(P,{depth:.004,bevelEnabled:!0,bevelSize:.003,bevelThickness:.002,bevelSegments:2});X.rotateY((pe>0,-Math.PI/2)),X.translate(pe>0?.926:-.922,.655,.4),v(X,u);for(let[C,k]of[[.415,.665],[.555,.665],[.436,.742]])H.push(g(.0052,.006,0,0,0,Math.PI/2,.0044,10).rotateY(Math.PI/2).translate(pe*.922,k,C));for(let C=0;C<7;C++)H.push(g(.0046,.006,0,0,0,Math.PI/2,.004,10).rotateY(Math.PI/2).translate(pe*.931,.772,1.02-C*.15));v(p(.006,.012,1.15,pe*.931,.735,.55,0,0,0,.004),u);let Y=[];for(let C=0;C<4;C++)Y.push(new Cs(.0415,.0022,6,22).rotateX(1.571-.9).rotateY(pe*.25).translate(pe*(.8+C*.032),1.082-C*.04,.22+C*.137));v(y(Y),h);for(let C=0;C<8;C++){let k=C/7;J.push(g(.0034,.004,0,0,0,Math.PI/2,.003,8).rotateY(pe*-.9).translate(pe*ut(.775,.905,k),ut(1.075,.925,k),ut(.27,.755,k)))}}v(y(H),f),v(y(J),f);let he=new Pi(new Vi([Nt(.92,.7,.98),Nt(.895,.655,.9),Nt(.89,.64,.8),Nt(.9,.665,.7),Nt(.921,.705,.64)]),30,.0075,8);he.translate(0,-.69,0),he.scale(1,1.9,1),he.translate(0,.69,0),v(S(he,5902090,.02),w)}{let H=new pn(2.1,.02,2.2);H.translate(0,.32,.3);let J=new pn(2.1,.5,.02);J.translate(0,.5,.92),v(y([H,J]),d)}{let H=new Ot;H.position.set(-.06,.575,.575),H.rotation.set(.62,0,0),e.add(H),v(p(.186,.216,.03,0,0,.002,0,0,0,.014),l,H),v(p(.16,.188,.01,0,0,-.016,0,0,0,.01),u,H);let J=[11,7,8,10,12,13,14,15,1,2,9,3,5,0,6,4,12,13,10,7];for(let pe=0;pe<4;pe++)for(let P=0;P<5;P++){let X=[[0,1,11539466,1.5],[3,0,690736,1.2],[1,3,807088,.9],[2,1,12614152,.8]].find(k=>k[0]===pe&&k[1]===P),Y=(1.5-pe)*.0365,C=(2-P)*.035;v(S(p(.029,.028,.008,Y,C,-.024,0,0,0,.0045),X?X[2]:1842722,X?X[3]:0,J[pe*5+P],[Y,C,.0125]),w,H)}let he=[];for(let pe of[-.083,.083])for(let P of[-.098,.098])he.push(...M(pe,P,-.016,.0042));v(y(he),f,H)}{let H=new Ot;H.position.set(.045,.735,.64),H.rotation.set(-.12,0,0),e.add(H);let J=new Bn;J.moveTo(.085,.05),J.bezierCurveTo(.055,.066,-.05,.06,-.092,.03),J.bezierCurveTo(-.112,.012,-.112,-.03,-.092,-.044),J.lineTo(.06,-.06),J.bezierCurveTo(.085,-.058,.092,-.02,.085,.05);let he=new qn(J,{depth:.022,bevelEnabled:!0,bevelSize:.004,bevelThickness:.005,bevelSegments:3,curveSegments:14});he.translate(0,0,-.005),v(he,l,H);let pe=[],P=[];[[.058,.026,0],[.018,.032,1],[-.024,.026,2],[-.064,.01,3],[.058,-.016,4],[.016,-.014,5],[-.028,-.02,6]].forEach(([Y,C,k])=>{let W=new Cs(.0128,.0026,8,26);W.translate(Y,C,-.0115),pe.push(W),P.push(g(.0118,.006,Y,C,-.0105,Math.PI/2,.0118,20));let F=[2369066,11538952,2369066,13619146,12618248,2369066,805536][k],N=g(.0086,.01,Y,C,-.0165,-Math.PI/2,.0078,20);v(S(N,F,k===1?.5:.06,[0,3,7,-1,10,14,8][k],[Y,C,.0085]),w,H)}),v(y(pe),f,H),v(y(P),d,H);let X=[];for(let[Y,C]of[[.076,.04],[-.092,-.03],[.066,-.05],[-.09,.018]])X.push(...M(Y,C,-.0105,.004));v(y(X),f,H)}{let H=Te=>.688+.1*Math.pow(Math.abs(Te)/.94,2),J=[],he=[],pe=[],P=[],X=new Bn,Y=.25,C=.062;X.absarc(Y-.02,C-.02,.02,0,1.571),X.absarc(-Y+.02,C-.02,.02,1.571,3.142),X.absarc(-Y+.02,-C+.02,.02,3.142,4.712),X.absarc(Y-.02,-C+.02,.02,4.712,6.283),X.closePath();let k=new As,W=Y-.014,F=C-.014;k.absarc(W-.012,F-.012,.012,0,1.571),k.absarc(-W+.012,F-.012,.012,1.571,3.142),k.absarc(-W+.012,-F+.012,.012,3.142,4.712),k.absarc(W-.012,-F+.012,.012,4.712,6.283),k.closePath(),X.holes.push(k);let N=new qn(X,{depth:.012,bevelEnabled:!0,bevelSize:.003,bevelThickness:.004,bevelSegments:2,curveSegments:8}),O=new Ot;O.position.set(-.46,.672,.688),O.rotation.set(-.05,.115,0),e.add(O),v(N,u,O),v(p(.47,.096,.004,0,0,.012),d,O);for(let Te=0;Te<9;Te++){let me=.205-Te*.0515;for(let le of[.0555,-.0555])J.push(...M(me,le,-.006,.0036))}for(let Te=0;Te<5;Te++){let me=.19-Te*.05;if(P.push(p(.036,.066,.006,me,.004,.006,0,0,0,.004)),J.push(g(.0085,.005,me,-.004,.001,Math.PI/2,.0085,6)),J.push(g(.003,.026,me,Te%2?.006:-.012,-.01,Math.PI/2+(Te%2?.5:-.5),.0046,10)),Te===1||Te===3){let le=Te===3;pe.push(S(p(.026,.032,.014,me,le?.034:.01,le?-.01:-.014,le?.9:.25,0,0,.004),Te===1?11538952:13076998,.1))}pe.push(S(g(.0026,.003,me,-.024,.0015,Math.PI/2,.0026,10),[1622090,13638156,1622090,13666832,1622090][Te],Te===2?0:2.4))}P.push(p(.13,.074,.01,-.14,0,.006,0,0,0,.005));for(let Te=0;Te<6;Te++)for(let me=0;me<3;me++)pe.push(S(p(.0135,.015,.007,-.088-Te*.0205,.021-me*.021,-.002),[10099216,1724314,12159506,2783797,9408916,11688464][(Te*5+me*7)%6],.05));v(y(P),u,O),v(y(J),f,O);for(let Te of pe)v(Te,w,O);for(let[Te,me,le,oe]of[[-.8,.69,.726,.17],[.78,.69,.722,-.17]]){let De=new Ot;De.position.set(Te,me,le),De.rotation.set(-.1,oe,0),e.add(De);let Pe=new Cs(.036,.0052,10,36);v(Pe,f,De),v(g(.036,.004,0,0,.012,Math.PI/2,.036,30),d,De);let ye=[];for(let R=-2;R<=2;R++){let E=Math.sqrt(.0011560000000000001-(R*.0125)**2);ye.push(p(E*2,.0022,.014,0,R*.0125,.002,.45))}ye.push(p(.0024,.066,.012,0,0,.004)),v(y(ye),u,De),v(S(g(.0055,.01,0,0,-.006,-Math.PI/2,.0048,14),1842722),w,De)}{let Te=new Ot;Te.position.set(-.188,.722,.676),e.add(Te),v(g(.016,.006,0,0,0,Math.PI/2,.016,24),f,Te),v(g(.0045,.03,0,0,-.016),f,Te),v(S(p(.052,.014,.012,0,0,-.034,0,0,0,.005),11538952,.16),w,Te)}let K=(Te,me)=>{let le=new Vi(Te.map(Pe=>Nt(...Pe))),oe=new Pi(le,90,me,9),De=oe.attributes.position;for(let Pe=0;Pe<=90;Pe++){let ye=Pe/90,R=le.getPointAt(ye),E=1+.1*Math.sin(Pe*2.6);for(let ee=0;ee<=9;ee++){let Ae=Pe*10+ee;De.setXYZ(Ae,R.x+(De.getX(Ae)-R.x)*E,R.y+(De.getY(Ae)-R.y)*E,R.z+(De.getZ(Ae)-R.z)*E)}}return oe.computeVertexNormals(),oe};v(K([[-.2,.585,.7],[-.32,.56,.705],[-.5,.575,.72],[-.68,.56,.745],[-.88,.59,.79]],.0085),h),v(K([[-.19,.565,.705],[-.34,.535,.71],[-.55,.545,.735],[-.74,.52,.77],[-.9,.545,.8]],.0062),h);let Q=[];for(let Te of[-.26,-.42,-.6,-.78])Q.push(p(.01,.044,.022,Te,.556,H(Te)+.018,0,0,0,.003));v(y(Q),f);let ve=[];for(let Te=0;Te<150;Te++){let me=.925-Te*.01235,le=Math.pow(Math.max(0,Math.cos(Le((me-_)/.27,-1,1)*Math.PI/2)),.55),oe=Math.abs(me)/.94,De=.765+.075*le-.035*oe*oe,Pe=.66-.045*le+.1*oe*oe;ve.push(p(.0066,.0016,.0018,me,De+.0125,Pe+.06))}v(S(y(ve),9181714,.05),w);let Oe=[],L=[];for(let[Te,me]of[[-.4,26],[.62,16]]){for(let le=0;le<me;le++)Oe.push(p(.0045,.007,.04,Te+(le-me/2)*.0125,.8155,1.205,-.04,.32));L.push(p(me*.0125+.018,.004,.056,Te,.8125,1.205,-.04,0,0))}v(y(Oe),u),v(y(L),d)}{let H=[p(.215,.2,.62,-.06,.4,.34,-.1,0,0,.03)];v(y(H),c),v(g(.011,.2,-.175,.545,.4,.28,.009,14),f),v(S(new Rs(.019,18,12).translate(-.175,.643,.428),1316119),w),v(p(.03,.085,.03,-.175,.6,.416,.28,0,0,.008),h)}let de=new Vt({color:16777215});Hm(de);let Ie=[];for(let H of[1]){let J=new Ot;J.position.set(1.18,.905,.88),J.rotation.y=Math.PI+.52,J.scale.setScalar(1.45),e.add(J);let he=new Bn,pe=.105,P=.056;he.moveTo(-pe,-P*.7),he.bezierCurveTo(-pe,-P,-pe*.8,-P,-pe*.6,-P),he.lineTo(pe*.6,-P*.85),he.bezierCurveTo(pe,-P*.8,pe,P*.2,pe*.9,P*.6),he.bezierCurveTo(pe*.7,P*1.05,-pe*.6,P*1.05,-pe*.85,P*.8),he.bezierCurveTo(-pe,P*.6,-pe,0,-pe,-P*.7);let X=new qn(he,{depth:.02,bevelEnabled:!0,bevelSize:.01,bevelThickness:.045,bevelSegments:6,curveSegments:14});X.translate(0,0,-.07),v(X,l,J);let Y=new aa(he,20),C=Y.attributes.position,k=Y.attributes.uv;for(let F=0;F<C.count;F++){let N=(C.getX(F)/pe+1)/2,O=(C.getY(F)/P+1)/2;k.setXY(F,(.02+(1-N)*.46)*2,.12+O*.72)}Y.scale(.96,.94,1),Y.translate(0,0,5e-4);let W=x(new et(Y,de));W.frustumCulled=!1,J.add(W),Ie.push(W),v(ae([[0,-.05,-.04],[H*-.02,-.1,-.02],[H*-.06,-.16,0]],.014),u,J)}let Me=A.getContext("2d",{willReadFrequently:!0});Me.scale(I,I);let ke=0,ie='"Bahnschrift","DIN Alternate","Roboto Condensed","Arial Narrow",Arial,sans-serif',xe=(H,J,he,pe,P="#fff",X="left",Y=600)=>{Me.font=Y+" "+pe+"px "+ie,Me.fillStyle=P,Me.textAlign=X,Me.fillText(H,J,he)};function Fe(H,J){if(J-ke<80)return;ke=J,Me.fillStyle="#030507",Me.fillRect(0,0,1024,400),Me.textBaseline="alphabetic";let he=Me.createLinearGradient(0,60,0,400);he.addColorStop(0,"#0b1a30"),he.addColorStop(1,"#05080c");let pe=40,P=Math.round(Le((H.rpm-2e3)/6600,0,1)*pe);for(let C=0;C<pe;C++)Me.fillStyle=C<P?C>35?"#ff2b1c":C>28?"#ffb300":"#25d95a":"#1b2126",Me.fillRect(14+C*25,10,20,26);xe(H.gear,96,206,190,H.rpm>8200?"#ff4330":"#fff","center",700),xe("BIEG",96,252,40,"#9fb0bd","center"),xe(String(Math.round(H.rpm/10)*10),96,306,44,"#fff","center"),Me.fillStyle=he,Me.fillRect(196,50,238,266),xe("OSTATNIE",315,88,38,"#9fb0bd","center"),xe(H.last,315,132,46,"#fff","center"),xe("NAJLEPSZE",315,178,38,"#9fb0bd","center"),xe(H.best,315,222,46,"#cda0ff","center"),xe("OKR. "+H.lap,315,292,54,"#fff","center",700),Me.strokeStyle="#4a5b68",Me.lineWidth=3,Me.strokeRect(448,50,320,266),xe("POZ. "+H.pos,464,92,40,"#fff","left",700),xe(H.delta,756,92,34,"#ffb13d","right"),xe(String(H.kmh),608,240,164,"#fff","center",700),xe("km/h",608,296,40,"#9fb0bd","center");let X=(C,k,W,F,N)=>{xe(W,C,350,34,"#9fb0bd"),Me.fillStyle="#171d22",Me.fillRect(C,360,k,30),Me.fillStyle=N,Me.fillRect(C,360,k*F,30)};if(X(16,220,"HAMULEC",H.brk,"#ff3b2b"),X(254,220,"GAZ",H.thr,"#2bd45c"),X(492,276,"NITRO",H.nitro,"#2fa8ff"),xe("OLEJ "+H.oil+"\xB0",900,346,36,"#dfe6ea","center"),xe("OPONY "+H.tr+"\xB0",900,386,36,H.tc==="W\u0141."?"#dfe6ea":"#ffb13d","center"),H.map){Me.save(),Me.translate(898,184);let C=H.map.scale*1.75;Me.strokeStyle="#d5dde3",Me.lineWidth=7,Me.beginPath(),H.map.pts.forEach((k,W)=>{let F=-(k[0]-H.map.cx)*C,N=-(k[1]-H.map.cz)*C;W?Me.lineTo(F,N):Me.moveTo(F,N)}),Me.closePath(),Me.stroke();for(let k of H.map.cars)Me.fillStyle=k[2]?"#ff3b2b":"#9fb0bd",Me.beginPath(),Me.arc(-(k[0]-H.map.cx)*C,-(k[1]-H.map.cz)*C,k[2]?11:7,0,7),Me.fill();Me.restore()}z.needsUpdate=!0;let Y=Math.round(Le((H.rpm-5600)/2700,0,1)*10);se.forEach((C,k)=>{let W=k<Y&&!(Y>=10&&J%140<60);C.color.set(W?k<4?1638208:k<7?16761856:16716808:658188),W&&C.color.multiplyScalar(3.2)})}{e.updateMatrixWorld(!0);let H=new Map,J=new Map([[e,new Ze],[te,te.matrixWorld.clone().invert()]]),he=[];e.traverse(pe=>{if(!pe.isMesh||pe.userData.keep)return;let P=pe;for(;P!==te&&P!==e;)P=P.parent;let X=pe.geometry;X.index||X.setIndex([...Array(X.attributes.position.count).keys()]);let Y=pe.material===w;for(let k in X.attributes)["position","normal",...Y?["color","aB"]:pe.material.map?["uv"]:[]].includes(k)||X.deleteAttribute(k);X.applyMatrix4(new Ze().multiplyMatrices(J.get(P),pe.matrixWorld));let C=H.get(P);C||H.set(P,C=new Map),(C.get(pe.material)||C.set(pe.material,[]).get(pe.material)).push(X),he.push(pe)});for(let pe of he)pe.parent.remove(pe);for(let[pe,P]of H)for(let[X,Y]of P){let C=new et(An(Y),X);C.frustumCulled=!1,C.receiveShadow=!0,pe.add(C);for(let k of Y)k.dispose()}e.traverse(pe=>{pe.isMesh&&(pe.renderOrder=-10)})}return{root:e,wheel:te,draw:Fe,mirrorMat:de,cab:s,dispPos:U.position.clone()}}function Hm(i){return i.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace("#include <opaque_fragment>",`#include <opaque_fragment>
gl_FragColor.a=0.;`)},i.customProgramCacheKey=()=>"mb0",i}var g2="uniform mat4 iP; vec3 vp(vec2 uv){ vec4 p=iP*vec4(vec3(uv,TL(d,uv).r)*2.-1.,1.); return p.xyz/p.w; } float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}",Vm=null;function Wm(i){let e=xt,t="shadowmap_pars_fragment";if(Vm??=e[t],e[t]=Vm,i.lvl<2)return;let n=e[t].lastIndexOf("float getShadow( sampler2D shadowMap"),s=e[t].lastIndexOf("#else",n),r=e[t].indexOf("#if NUM_SUN_LIGHT_SHADOWS > 0",s);if(n<0||s<0||r<0){console.error("three: zmienil sie chunk cieni");return}e[t]=e[t].slice(0,s)+`#else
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
  `+e[t].slice(r)}var jc=class{constructor(e,t){this.M=e,this.pass=t,this.hal=[];for(let n=1;n<=16;n++){let s=(r,o)=>{let a=1,l=0;for(;r>0;)a/=o,l+=a*(r%o),r=Math.floor(r/o);return l};this.hal.push([s(n,2)-.5,s(n,3)-.5])}this.n=0}setup(e,t,n,s){this.dispose(),this.Q=s,this.w=t,this.h=n;let r=s.lvl>2,o=Kt,a=bt,l={depthBuffer:!1,minFilter:a,magFilter:a};this.rt={ao:e(t/2,n/2,{...l}),vol:e(t/(r?2:3),n/(r?2:3)),hdr:e(t,n),h0:e(t,n),h1:e(t,n)},(r||s.dof)&&(this.rt.dof=e(t,n));let c=()=>({value:new we}),h=()=>({value:new Ze}),u=()=>({value:null}),f=this.M;this.ao=f(`uniform sampler2D d; varying vec2 vU; uniform vec2 px; uniform mat4 mP; uniform vec3 sunV; uniform float sunK,fr; ${g2}
      void main(){ float z0=TL(d,vU).r; if(z0>=.99999){ gl_FragColor=vec4(1.); return; } vec3 P=vp(vU); float dist=-P.z; if(dist>140.){ gl_FragColor=vec4(1.); return; }
        vec3 r=vp(vU+vec2(px.x,0.))-P,l=P-vp(vU-vec2(px.x,0.)),t=vp(vU+vec2(0.,px.y))-P,b=P-vp(vU-vec2(0.,px.y)); vec3 dx=abs(r.z)<abs(l.z)?r:l,dy=abs(t.z)<abs(b.z)?t:b; vec3 N=normalize(cross(dx,dy)); 
        float R=min(1.5,dist*.30); vec2 ru=vec2(mP[0][0],mP[1][1])*.5*R/dist; ru*=min(1.,.16/max(ru.x,ru.y)); float ph=ign(gl_FragCoord.xy+fr*5.588)*6.2831853; float oc=0.;
        for(int i=0;i<NA;i++){ float k=(float(i)+.5)/float(NA); float a=float(i)*2.399963+ph; vec2 q=vU+vec2(cos(a),sin(a))*ru*mix(.06,1.,k); vec3 v=vp(q)-P; float dd=dot(v,v); float fa=clamp(1.-dd/(R*R),0.,1.); oc+=max(dot(v,N)/sqrt(dd+1e-6)-.10-.0012*dist,0.)*fa; }
        float ao=pow(clamp(1.-oc*2.1/float(NA),0.,1.),1.35); ao=mix(ao,1.,smoothstep(70.,140.,dist));
        // cien kontaktowy: krotki marsz po glebi w strone slonca
        float cs=1.; if(sunK>0.&&dist<45.&&dot(N,sunV)>.02){ float len=min(.85,.12+dist*.05); vec3 o=P+N*(.012+dist*.0022); float j=ign(gl_FragCoord.xy+fr*3.17); for(int i=0;i<NC;i++){ float s=(float(i)+j)/float(NC); vec3 S=o+sunV*len*s; vec4 c=mP*vec4(S,1.); vec2 q=c.xy/c.w*.5+.5; if(q.x<0.||q.x>1.||q.y<0.||q.y>1.) break; float zz=vp(q).z; float df=zz-S.z; if(df>.012+dist*.0015&&df<.34){ cs=mix(0.,1.,s*s); break; } } cs=mix(cs,1.,smoothstep(25.,45.,dist)); }
        gl_FragColor=vec4(ao,mix(1.,cs,sunK),1.-dist/140.,1.); }`,{d:u(),px:c(),mP:h(),iP:h(),sunV:{value:new G},sunK:{value:0},fr:{value:0}},{NA:r?18:10,NC:r?14:8}),this.vol=f(`uniform sampler2D d,sm; varying vec2 vU; uniform mat4 iVP,smM; uniform vec3 cam,uSunCol,hp,hd,hc; uniform vec4 vk; uniform float fr,smO; uniform vec4 lp[NLP]; uniform vec3 lc; ${Yn} float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
      void main(){ vec4 p=iVP*vec4(vec3(vU,TL(d,vU).r)*2.-1.,1.); vec3 W=p.xyz/p.w; vec3 v=W-cam; float L=length(v); v/=L; L=min(L,vk.z); float j=ign(gl_FragCoord.xy+fr*5.588); vec3 S=vec3(0.); float c=dot(v,uSunDir); float g=.80; float ph=.0796*(1.-g*g)/pow(1.+g*g-2.*g*c,1.5)+.018; float x0=0.; float T=1.;
        for(int i=0;i<NV;i++){ float k=(float(i)+1.)/float(NV); float x1=k*k*L; float x=mix(x0,x1,j),dx=x1-x0; x0=x1; vec3 q=cam+v*x; float hh=max(q.y-uFogP.z,0.); float n=texture2D(uNoise,q.xz/83.+vec2(uTime*.011,q.y*.013)).g; float de=vk.x*exp(-hh*vk.y)*smoothstep(.15,.75,n+.12); float lit=0.;
          if(vk.w>0.){ lit=cloudShadow(q); if(smO>0.){ vec4 s=smM*vec4(q,1.); vec3 u=s.xyz/s.w; if(all(greaterThan(u,vec3(0.)))&&all(lessThan(u,vec3(1.)))) lit*=step(u.z-.0006,textureLod(sm,u.xy,0.).r); } }
          vec3 I=uSunCol*ph*lit*vk.w;
          if(hc.r>0.){ vec3 w=q-hp; float hd1=length(w); float ca=dot(w/hd1,hd); float hcn=smoothstep(.86,.985,ca)*(.5+.5*smoothstep(-.10,.02,-(w.y)/hd1+.0)); I+=hc*hcn/(1.+hd1*hd1*.018)*(.5+1.2*n); }
          for(int l=0;l<NLP;l++){ if(lp[l].w<=0.) break; vec3 w=q-lp[l].xyz; float dd=dot(w,w); float cn=smoothstep(.15,.9,-w.y/sqrt(dd+.01)); I+=lc*lp[l].w*(cn+.10)/(1.+dd*.030); }
          float a=1.-exp(-de*dx); S+=T*I*a; T*=1.-a; }
        gl_FragColor=vec4(S,T); }`,{...We,d:u(),sm:u(),iVP:h(),smM:h(),cam:{value:new G},hp:{value:new G},hd:{value:new G},hc:{value:new G},vk:{value:new gt},fr:{value:0},smO:{value:0},lp:{value:Array.from({length:6},()=>new gt)},lc:{value:new G}},{NV:r?30:16,NLP:6}),this.cmp=f(`uniform sampler2D t,d,ao,vol; varying vec2 vU; uniform vec2 pa,pv; uniform float aoK; float lz(vec2 u){ float z=TL(d,u).r; return 1./max(1.-z,1e-6); }
      void main(){ vec4 c=TL(t,vU); vec3 a=vec3(0.); float w=0.; float z0=clamp((1.-TL(ao,vU).b),0.,1.); for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){ vec3 s=TL(ao,vU+vec2(float(i),float(j))*pa*1.15).rgb; float k=exp(-abs(1.-s.b-z0)*140.*.9); a+=s*k; w+=k; } a/=max(w,1e-4);
        vec3 V=vec3(0.); float VT=0.; for(int i=0;i<4;i++){ vec4 s=TL(vol,vU+(vec2(float(i&1),float(i>>1))-.5)*pv*1.3); V+=s.rgb; VT+=s.a; } V*=.25; VT*=.25;
        float l=dot(c.rgb,vec3(.3,.59,.11)); float dir=smoothstep(.25,1.6,l); float k=mix(1.,a.r,aoK*mix(1.,.45,dir)); vec3 tint=mix(vec3(1.),c.rgb/max(l,.02)*.35+.65,.5*(1.-k)); c.rgb*=mix(vec3(k),vec3(k)*tint,.8)*mix(1.,mix(.42,1.,a.g),smoothstep(.02,.30,l)); 
        gl_FragColor=vec4(c.rgb*mix(1.,VT,.65)+V,c.a); }`,{t:u(),d:u(),ao:u(),vol:u(),pa:c(),pv:c(),aoK:{value:.9}}),this.taa=f(`uniform sampler2D t,h,d; varying vec2 vU; uniform mat4 iVP,pVP; uniform vec2 px,jit; uniform float rst; 
      vec3 Y(vec3 c){ return vec3(dot(c,vec3(.25,.5,.25)),dot(c,vec3(.5,0.,-.5)),dot(c,vec3(-.25,.5,-.25))); } vec3 iY(vec3 c){ float q=c.x-c.z; return vec3(q+c.y,c.x+c.z,q-c.y); } vec3 tm(vec3 c){ return c/(1.+max(c.r,max(c.g,c.b))); } vec3 itm(vec3 c){ return c/max(1.-max(c.r,max(c.g,c.b)),.004); }
      vec3 cr(vec2 uv){ vec2 s=1./px,p=uv*s-.5,f=fract(p),i=floor(p); vec2 w0=f*(-.5+f*(1.-.5*f)),w1=1.+f*f*(-2.5+1.5*f),w2=f*(.5+f*(2.-1.5*f)),w3=f*f*(-.5+.5*f),w12=w1+w2; vec2 p0=(i-.5)*px,q=(i+.5+w2/w12)*px,p3=(i+2.5)*px; vec4 c=vec4(TL(h,vec2(q.x,p0.y)).rgb,1.)*w12.x*w0.y+vec4(TL(h,vec2(p0.x,q.y)).rgb,1.)*w0.x*w12.y+vec4(TL(h,q).rgb,1.)*w12.x*w12.y+vec4(TL(h,vec2(p3.x,q.y)).rgb,1.)*w3.x*w12.y+vec4(TL(h,vec2(q.x,p3.y)).rgb,1.)*w12.x*w3.y; return max(c.rgb/c.a,0.); }
      void main(){ vec4 c0=TL(t,vU); float zc=1.; vec2 zo=vec2(0.); vec3 m1=vec3(0.),m2=vec3(0.); for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){ vec2 o=vec2(float(i),float(j))*px; vec3 s=Y(tm(TL(t,vU+o).rgb)); m1+=s; m2+=s*s; float z=TL(d,vU+o).r; if(z<zc){ zc=z; zo=o; } } m1/=9.; vec3 sg=sqrt(max(m2/9.-m1*m1,0.));
        vec4 p=iVP*vec4(vec3(vU,zc)*2.-1.,1.); p/=p.w; vec4 q=pVP*p; vec2 pu=q.xy/q.w*.5+.5; float a=c0.a; if(a<.05) pu=vU; vec3 c=Y(tm(c0.rgb)); if(rst>.5||pu.x<0.||pu.x>1.||pu.y<0.||pu.y>1.){ gl_FragColor=c0; return; }
        vec3 hh=Y(tm(cr(pu))); float gm=a<.5?.75:1.15; vec3 e=sg*gm+1e-4; vec3 dv=hh-m1; vec3 u=abs(dv/e); float mx=max(u.x,max(u.y,u.z)); if(mx>1.) hh=m1+dv/mx; float mv=length((pu-vU)/px); float k=a<.5?.22:mix(.085,.16,clamp(mv*.03,0.,1.)); gl_FragColor=vec4(itm(iY(mix(hh,c,k))),c0.a); }`,{t:u(),h:u(),d:u(),iVP:h(),pVP:h(),px:c(),jit:c(),rst:{value:1}}),this.dofM=f(`uniform sampler2D t,d; varying vec2 vU; uniform mat4 iP; uniform vec2 px; uniform float fz,ap,asp,mxr,nearK; float vz(vec2 u){ vec4 p=iP*vec4(vec3(u,TL(d,u).r)*2.-1.,1.); return -p.z/p.w; } float coc(float z){ float c=(1./fz-1./z)*ap; if(c<0.) c*=nearK; return clamp(c,-mxr,mxr); }
      void main(){ vec4 c0=TL(t,vU); float z0=vz(vU),r0=coc(z0); vec3 a=min(c0.rgb,vec3(40.)); float w=1.; float ph=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.2831; for(int i=0;i<ND;i++){ float k=sqrt((float(i)+.5)/float(ND)); float an=float(i)*2.399963+ph; float R=mxr*k; vec2 u=vU+vec2(cos(an)/asp,sin(an))*R; float z=vz(u); float r=abs(coc(z)); if(z>z0) r=min(r,abs(r0)*1.6); float m=smoothstep(R-.0014,R+.0004,r); vec3 s=min(TL(t,u).rgb,vec3(40.)); m*=1.+min(dot(s,vec3(.33)),12.)*.35*smoothstep(.002,.008,r); a+=s*m; w+=m; } gl_FragColor=vec4(a/w,c0.a); }`,{t:u(),d:u(),iP:h(),px:c(),fz:{value:5},ap:{value:0},asp:{value:1},mxr:{value:.012},nearK:{value:1}},{ND:r?56:30}),this.rst=!0}jitter(e){this.n=(this.n+1)%16;let t=this.hal[this.n];this.jx=t[0]/this.w,this.jy=t[1]/this.h;let n=e.projectionMatrix.elements;n[8]+=this.jx*2,n[9]+=this.jy*2,e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}unjitter(e){let t=e.projectionMatrix.elements;t[8]-=this.jx*2,t[9]-=this.jy*2}run(e,t,n){let s=this.rt,r=this.w,o=this.h,a=t.projectionMatrixInverse,l=e.depthTexture;this.fr=((this.fr||0)+1)%64;let c=this.ao.uniforms;c.d.value=l,c.px.value.set(1/r,1/o),c.mP.value.copy(t.projectionMatrix),c.iP.value.copy(a),c.sunV.value.copy(n.sunDir).transformDirection(t.matrixWorldInverse),c.sunK.value=n.sunK,c.fr.value=this.fr,this.pass(this.ao,s.ao),c=this.vol.uniforms,c.d.value=l,c.iVP.value.copy(n.iVP),c.cam.value.setFromMatrixPosition(t.matrixWorld),c.vk.value.set(...n.vk),c.sm.value=n.sm||We.uNoise.value,c.smO.value=n.sm?1:0,n.smM&&c.smM.value.copy(n.smM),c.hc.value.set(0,0,0),n.hc&&(c.hc.value.set(...n.hc),c.hp.value.copy(n.hp),c.hd.value.copy(n.hd)),c.lc.value.set(...n.lc||[0,0,0]),c.lp.value.forEach((f,d)=>{let m=n.lamps?.[d];m?f.set(m[0],m[1],m[2],m[3]):f.set(0,0,0,0)}),c.fr.value=this.fr,this.pass(this.vol,s.vol),c=this.cmp.uniforms,c.t.value=e.texture,c.d.value=l,c.ao.value=s.ao.texture,c.vol.value=s.vol.texture,c.pa.value.set(1/s.ao.width,1/s.ao.height),c.pv.value.set(1/s.vol.width,1/s.vol.height),this.pass(this.cmp,s.hdr),c=this.taa.uniforms,c.t.value=s.hdr.texture,c.h.value=s.h0.texture,c.d.value=l,c.iVP.value.copy(n.iVP),c.pVP.value.copy(n.pVP),c.px.value.set(1/r,1/o),c.rst.value=this.rst||n.cut?1:0,this.rst=!1,this.pass(this.taa,s.h1);let h=s.h0;s.h0=s.h1,s.h1=h;let u=s.h0;return n.dof&&s.dof&&(c=this.dofM.uniforms,c.t.value=u.texture,c.d.value=l,c.iP.value.copy(a),c.px.value.set(1/r,1/o),c.asp.value=r/o,c.fz.value=n.dof.f,c.ap.value=n.dof.a,c.mxr.value=n.dof.m,c.nearK.value=n.dof.n??1,this.pass(this.dofM,s.dof),u=s.dof),u.texture}dispose(){for(let e in this.rt||{})this.rt[e].dispose();for(let e of[this.ao,this.vol,this.cmp,this.taa,this.dofM])e?.dispose();this.rt=null}};var v2="varying vec2 vU; varying float vFl; uniform sampler2D dz; uniform float flS,asp; uniform vec2 sun; void main(){ vU=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); float fv=0.; if(flS>.001){ for(int i=0;i<8;i++){ float a=float(i)*2.4,r=.002+.0022*float(i); vec2 q=sun+vec2(cos(a)/asp,sin(a))*r; fv+=(q.x<0.||q.x>1.||q.y<0.||q.y>1.)?.5:step(.99999,textureLod(dz,q,0.).r); } fv/=8.; } vFl=fv; }",x2="varying vec2 vU; void main(){ vU=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }",zs=33;function y2(i,e,t,n,s){let r=i.image.data,o=(d,m,v,p)=>[p[0]*d+p[3]*m+p[6]*v,p[1]*d+p[4]*m+p[7]*v,p[2]*d+p[5]*m+p[8]*v],a=[.842479,.0423282,.0423757,.0784336,.8784686,.0784336,.0792237,.0791661,.879143],l=[1.196879,-.0528969,-.0529716,-.0980209,1.151903,-.0980435,-.0990297,-.0989612,1.1510737],c=d=>Math.min(1,Math.max(0,d)),h=d=>{let m=Math.min(d/(zs-1),.9995)**2;return .5*m/(1-m)},u=d=>{let m=c((Math.log2(Math.max(d,1e-10))+12.47393)/16.5),v=m*m,p=v*v;return Math.max(0,15.5*p*v-40.14*p*m+31.96*p-6.868*v*m+.4298*v+.1191*m-.00232)**1.3},f=0;for(let d=0;d<zs;d++)for(let m=0;m<zs;m++)for(let v=0;v<zs;v++){let p=o(h(v),h(m),h(d),a).map(u),g=.2126*p[0]+.7152*p[1]+.0722*p[2];p=p.map(y=>g+(y-g)*1.28),p=o(...p,l).map(c),g=.3*p[0]+.59*p[1]+.11*p[2];for(let y=0;y<3;y++){let _=(g+(p[y]-g)*e-.5)*t+.5;_=_*n[y]+s[y]*(1-_)*(1-g),r[f++]=Math.round(c(_)*255)}r[f++]=255}i.needsUpdate=!0}var Qc=class{constructor(e){this.r=e,this.cam=new Ii(-1,1,1,-1,0,1);let t=new _t;t.setAttribute("position",new ht(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),this.quad=new et(t),this.quad.frustumCulled=!1,this.sc=new Ri,this.sc.add(this.quad);let n=(s,r,o={},a=x2)=>new Ct({vertexShader:a,fragmentShader:`#define TL(s,u) textureLod(s,u,0.)
`+s,uniforms:r,defines:o,depthTest:!1,depthWrite:!1});this.M=n,this.mb=null,this.u={t:{value:null},d:{value:null},iVP:{value:new Ze},pVP:{value:new Ze},str:{value:1},px:{value:new we},edge:{value:0},ctr:{value:new we(.5,.5)}},this.pre=n("uniform sampler2D t; uniform vec2 px; uniform float th; varying vec2 vU; vec3 s(vec2 o){vec3 c=min(TL(t,vU+o*px).rgb,vec3(24.)); float l=max(c.r,max(c.g,c.b)); return c*smoothstep(th*.6,th*1.8,l)/(1.+l*.08);} void main(){ gl_FragColor=vec4((s(vec2(-1.))+s(vec2(1.,-1.))+s(vec2(-1.,1.))+s(vec2(1.)))*.25,1.); }",{t:{value:null},px:{value:new we},th:{value:1}}),this.dn=n("uniform sampler2D t; uniform vec2 px; varying vec2 vU; void main(){ vec3 c=TL(t,vU).rgb*4.; c+=TL(t,vU+px).rgb+TL(t,vU-px).rgb+TL(t,vU+vec2(px.x,-px.y)).rgb+TL(t,vU-vec2(px.x,-px.y)).rgb; gl_FragColor=vec4(c/8.,1.); }",{t:{value:null},px:{value:new we}}),this.up=n("uniform sampler2D t,b; uniform vec2 px; uniform float w; varying vec2 vU; void main(){ vec3 c=vec3(0.); c+=TL(t,vU+vec2(-px.x*2.,0.)).rgb+TL(t,vU+vec2(px.x*2.,0.)).rgb+TL(t,vU+vec2(0.,px.y*2.)).rgb+TL(t,vU-vec2(0.,px.y*2.)).rgb; c+=2.*(TL(t,vU+px).rgb+TL(t,vU-px).rgb+TL(t,vU+vec2(px.x,-px.y)).rgb+TL(t,vU-vec2(px.x,-px.y)).rgb); gl_FragColor=vec4(TL(b,vU).rgb+c/12.*w,1.); }",{t:{value:null},b:{value:null},px:{value:new we},w:{value:1}}),this.ray=n("uniform sampler2D t,d; uniform vec2 sun; uniform float asp; varying vec2 vU; float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);} void main(){ vec2 dl=(sun-vU)/RS*.91; vec2 ip=mod(floor(gl_FragCoord.xy),4.); float bn=mod(ip.x*5.+ip.y*7.+floor(ip.x*.5)*2.,16.)/16.; vec2 p=vU+dl*bn; vec3 a=vec3(0.); float w=1.; for(int i=0;i<int(RS);i++){ vec2 q=clamp(p,0.,1.); float z=TL(d,q).r; vec3 c=min(TL(t,q).rgb,vec3(3.)); vec2 e=(q-sun)*vec2(asp,1.); a+=c*step(.99999,z)*smoothstep(.75,.0,length(e))*w; w*=pow(.955,20./RS); p+=dl; } gl_FragColor=vec4(a/RS,1.); }",{t:{value:null},d:{value:null},sun:{value:new we},asp:{value:1}},{RS:"20."}),this.rb=n("uniform sampler2D t; uniform vec2 px; varying vec2 vU; void main(){ vec3 c=vec3(0.); for(int i=-2;i<=1;i++)for(int j=-2;j<=1;j++) c+=TL(t,vU+(vec2(float(i),float(j))+.5)*px).rgb; gl_FragColor=vec4(c/16.,1.); }",{t:{value:null},px:{value:new we}}),this.fin=n(`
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
      void glass(vec2 uv,out vec2 g,out vec2 q){ vec3 d=uWH*vec3(uv,1.),p=uWE; float t=clamp((1.2142-p.y-.2208*p.z-.02*d.x*d.x)/max(d.y+.2208*d.z,.05),.15,4.); for(int i=0;i<NG;i++){ p=uWE+d*t; float x=clamp(p.x,-.95,.95),x2=x*x,k=-.051-.0863*p.z+.0798*p.z*p.z; float F=p.y-(1.1912-.1943*p.z-.0186*p.z*p.z+x2*k); float D=d.y+d.z*(.1943+.0372*p.z-x2*(-.0863+.1596*p.z))-2.*x*k*d.x; t=clamp(t-F/max(D,.05),.15,4.); } p=uWE+d*t; g=vec2(p.x-.30,(1.69-p.z)*1.026); vec3 e=p-vec3(.36,.965,-.10); q=vec2(-e.x,e.y)/max(e.z,.08); }
      /* x: czas od ostatniego przejscia piora (poza lukiem 99 s), y: numer przejscia, z: odleglosc przed piorem (m) */
      vec3 wiped(vec2 g){ if(uWP.x<0.)return vec3(99.,0.,0.); float rr=length(g),a=atan(g.y,g.x),x=(2.84-a)/1.67; /* poza lukiem: y=promien, z=czy w zakresie katow */ if(rr<.31||rr>1.09||x<0.||x>1.)return vec3(99.,rr,smoothstep(.06,.24,x)*step(x,1.)); float ta=acos(1.-2.*x)/6.28318*uWP.y,T=uWP.y; float f=min(uWP.x/T,1.),X=.5-.5*cos(f*6.28318),ah=f<1.?(x-X)*(f<.5?1.:-1.)*1.67*rr:9.; vec2 r=uWP.x>=T-ta?vec2(uWP.x-T+ta,1.):(uWP.x>=ta?vec2(uWP.x-ta,0.):vec2(uWP.x+uWP.z+ta,-1.)); return vec3(r.x,uWP.w*2.+r.y,ah); }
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
        /* brzeg luku: tu pioro odklada zebrana wode */ if(uWP.x>=0.){ float e=smoothstep(.026,.0,abs(w.y-1.102))*step(99.,w.x)*w.z; if(e>0.){ o+=vec2(.003,.010)*e; sh=mix(sh,.35*sin(q.x*150.),e*.5); hi=max(hi,e*.22); } }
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
        c+=(h(gl_FragCoord.xy+fract(uTime)*91.)-.5)*.016; c=mix(c,vec3(.6,.05,.02),hit*r2*1.2); c*=fade; gl_FragColor=vec4(clamp(c,0.,1.),dot(clamp(c,0.,1.),vec3(.3,.59,.11))); }`,{lut:{value:null},t:{value:null},bl:{value:null},ry:{value:null},dz:{value:null},uNoise:We.uNoise,exp0:{value:1},blS:{value:.05},ryS:{value:0},uTime:We.uTime,sat:{value:1},con:{value:1.05},vig:{value:.35},asp:{value:1},flS:{value:0},uWH:{value:new ct},uWE:{value:new G},uWP:{value:new gt(-1,1,1,0)},drp:{value:0},dcut:{value:0},hit:{value:0},fade:{value:1},spd:{value:0},sun:{value:new we},lift:{value:new G},gain:{value:new G(1,1,1)},sunC:{value:new G(1,.7,.4)}},{},v2),this.out=n(`uniform sampler2D t; uniform vec2 px; uniform float shp; varying vec2 vU; void main(){ vec4 m=TL(t,vU); 
      #ifdef FXAA
      float nw=TL(t,vU+vec2(-1.,1.)*px).a,ne=TL(t,vU+px).a,sw=TL(t,vU-px).a,se=TL(t,vU+vec2(1.,-1.)*px).a; float mn=min(m.a,min(min(nw,ne),min(sw,se))),mx=max(m.a,max(max(nw,ne),max(sw,se)));
      if(mx-mn>max(.05,mx*.12)){ vec2 d=vec2(-((nw+ne)-(sw+se)),((nw+sw)-(ne+se))); d=vec2(d.x,d.y); float rd=max((nw+ne+sw+se)*.03125,.0078); float k=1./(min(abs(d.x),abs(d.y))+rd); d=clamp(d*k,-6.,6.)*px; vec3 A=.5*(TL(t,vU-d*.1667).rgb+TL(t,vU+d*.1667).rgb); vec3 B=A*.5+.25*(TL(t,vU-d*.5).rgb+TL(t,vU+d*.5).rgb); float lb=dot(B,vec3(.3,.59,.11)); m.rgb=(lb<mn||lb>mx)?A:B; }
      #endif
      vec3 n=TL(t,vU+vec2(0.,px.y)).rgb,s=TL(t,vU-vec2(0.,px.y)).rgb,e=TL(t,vU+vec2(px.x,0.)).rgb,w=TL(t,vU-vec2(px.x,0.)).rgb; vec3 lo=min(m.rgb,min(min(n,s),min(e,w))),hi=max(m.rgb,max(max(n,s),max(e,w))); vec3 am=sqrt(clamp(min(lo,1.-hi)/max(hi,.001),0.,1.)); vec3 W=-am*shp; gl_FragColor=vec4(clamp((m.rgb+(n+s+e+w)*W)/(1.+4.*W),0.,1.),1.); }`,{t:{value:null},px:{value:new we},shp:{value:.12}},{FXAA:1}),this.rt={},this.pVP=new Ze,this.first=!0}setup(e,t,n){this.dispose();let s=Kt,r={type:s,depthBuffer:!1,minFilter:bt,magFilter:bt},o=(u,f,d=r)=>new Zt(Math.max(2,Math.round(u)),Math.max(2,Math.round(f)),d),a=o(e,t,{type:s,samples:n.msaa,minFilter:bt,magFilter:bt});a.depthTexture=new Ci(a.width,a.height,hi),a.depthTexture.format=mi,this.rt.main=a,this.rt.mb=o(e,t),this.rt.ldr=o(e,t,{depthBuffer:!1,minFilter:bt,magFilter:bt}),this.b=[],this.c=[];let l=e/2,c=t/2,h=n.lvl===0?4:5;for(let u=0;u<h;u++)this.b.push(o(l,c)),u<h-1&&this.c.push(o(l,c)),l/=2,c/=2;if(n.rays){let u=n.lvl<2?"10.":"20.";this.ray.defines.RS!==u&&(this.ray.defines.RS=u,this.ray.needsUpdate=!0),this.rt.ray=o(e/4,t/4),this.rt.ray2=o(e/4,t/4)}this.w=a.width,this.h=a.height,this.Q=n,n.lvl>1?(this.hq??=new jc(this.M,(u,f)=>this.pass(u,f)),this.hq.setup(o,this.w,this.h,n)):(this.hq?.dispose(),this.hq=null),this.mb?.dispose(),this.mb=this.M(`uniform sampler2D t,d; uniform mat4 iVP,pVP; uniform float str,edge; uniform vec2 px,ctr; varying vec2 vU; float h(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
      void main(){ vec4 c=TL(t,vU); float z=TL(d,vU).r; vec4 p=iVP*vec4(vec3(vU,z)*2.-1.,1.); p/=p.w; vec4 q=pVP*p; vec2 o=q.xy/q.w*.5+.5; vec2 v=(vU-o)*str; float r=length((vU-ctr)*vec2(1.,.8)); v+=(vU-ctr)*edge*smoothstep(.30,.85,r); 
        float l=length(v); float mx=.075; if(l>mx)v*=mx/l; v*=c.a; if(l*c.a<px.x*.7){gl_FragColor=vec4(min(c.rgb,vec3(30.)),c.a);return;} float j=h(gl_FragCoord.xy)-.5; vec3 a=min(c.rgb,vec3(30.)); float w=1.; for(int i=0;i<N;i++){ float f=(float(i)+.5+j)/float(N)-.5; vec4 s=TL(t,clamp(vU+v*f,0.,1.)); float k=mix(.02,1.,smoothstep(.0,.6,s.a)); a+=min(s.rgb,vec3(12.))*k; w+=k; } gl_FragColor=vec4(a/w,c.a); }`,this.u,{N:n.mb}),this.first=!0}dispose(){for(let e in this.rt)this.rt[e]?.dispose();for(let e of[...this.b||[],...this.c||[]])e.dispose();this.rt={}}pass(e,t){this.quad.material=e,this.r.setRenderTarget(t),this.r.render(this.sc,this.cam)}render(e,t){let n=this.r,s=this.rt,r=this.w,o=this.h,a=new Ze().multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),l=a,c=s.main.texture,h=a.clone().invert();this.hq&&(this.hq.unjitter(e),l.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse));let u=this.first||t.cut;if(u&&(this.pVP.copy(l),this.first=!1),this.hq){let p=t.hq;c=this.hq.run(s.main,e,{...p,iVP:h,pVP:this.pVP,cut:u})}let f=this.u;f.t.value=c,f.d.value=s.main.depthTexture,f.iVP.value.copy(h),f.pVP.value.copy(this.pVP),f.str.value=t.shutter,f.edge.value=t.edge,f.px.value.set(1/r,1/o),f.ctr.value.set(.5,t.cy??.5),this.pass(this.mb,s.mb),this.pVP.copy(l);let d=this.pre.uniforms;d.t.value=s.mb.texture,d.px.value.set(1/r,1/o),d.th.value=t.th,this.pass(this.pre,this.b[0]);for(let p=1;p<this.b.length;p++){let g=this.b[p-1];this.dn.uniforms.t.value=g.texture,this.dn.uniforms.px.value.set(1/g.width,1/g.height),this.pass(this.dn,this.b[p])}let m=this.b[this.b.length-1];for(let p=this.b.length-2;p>=0;p--){let g=this.up.uniforms;g.t.value=m.texture,g.b.value=this.b[p].texture,g.px.value.set(.5/m.width,.5/m.height),g.w.value=1.1,this.pass(this.up,this.c[p]),m=this.c[p]}if(this.Q.lvl<2!=!!this.fin.defines.LUT){if(this.Q.lvl<2){if(this.fin.defines.LUT=1,!this.fin.uniforms.lut.value){let p=new er(new Uint8Array(zs**3*4),zs,zs,zs);p.minFilter=p.magFilter=bt,this.fin.uniforms.lut.value=p}}else delete this.fin.defines.LUT;this.fin.needsUpdate=!0}!!t.rm!=!!this.fin.defines.DR&&(t.rm?this.fin.defines.DR=1:delete this.fin.defines.DR,this.fin.needsUpdate=!0);let v=this.fin.uniforms;if(v.ryS.value=0,s.ray&&t.sun&&t.rays>0){let p=this.ray.uniforms;p.t.value=s.main.texture,p.d.value=s.main.depthTexture,p.sun.value.copy(t.sun),p.asp.value=r/o,this.pass(this.ray,s.ray),this.rb.uniforms.t.value=s.ray.texture,this.rb.uniforms.px.value.set(1/s.ray.width,1/s.ray.height),this.pass(this.rb,s.ray2),v.ry.value=s.ray2.texture,v.ryS.value=t.rays}else v.ry.value=this.b[0].texture;v.t.value=s.mb.texture,v.dz.value=s.main.depthTexture,v.bl.value=m.texture,v.asp.value=r/o,v.flS.value=t.flare,t.sun&&v.sun.value.copy(t.sun);for(let p of["exp0","blS","sat","con","vig","drp","hit","fade","spd","dcut"])t[p]!==void 0&&(v[p].value=t[p]);if(t.wip&&(v.uWH.value.copy(t.wip.H),v.uWP.value.copy(t.wip.P),v.uWE.value.copy(t.wip.E)),t.lift&&v.lift.value.set(...t.lift),t.gain&&v.gain.value.set(...t.gain),this.fin.defines.LUT){let p=v.gain.value.toArray(),g=v.lift.value.toArray(),y=[v.sat.value,v.con.value,...p,...g].join();y!==this.lk&&(this.lk=y,y2(v.lut.value,v.sat.value,v.con.value,p,g))}this.pass(this.fin,s.ldr),this.out.uniforms.t.value=s.ldr.texture,this.out.uniforms.px.value.set(1/r,1/o),this.out.uniforms.shp.value=t.shp??.14,this.pass(this.out,null)}};var eh=class{constructor(e,t){this.r=e;let n=t.lvl>2?256:128;this.rt=new dr(n,{type:Kt,generateMipmaps:!0,minFilter:ni,magFilter:bt}),this.cc=new Is(.25,1600,this.rt),this.cc.coordinateSystem=e.coordinateSystem,this.cc.updateCoordinateSystem(),this.cams=[...this.cc.children];for(let s of this.cams)s.layers.set(2);this.i=0,this.n=0}step(e,t){let n=this.r;this.cc.position.copy(t),this.cc.updateMatrixWorld(!0);let s=this.n++<1?6:1;for(let r=0;r<s;r++)n.setRenderTarget(this.rt,this.i),n.render(e,this.cams[this.i]),this.i=(this.i+1)%6;n.setRenderTarget(null)}dispose(){this.rt.dispose()}};var th=class{constructor(e,t,n,s){this.max=t.parts,this.n=0,this.i=0;let r=this.max;this.p=new Float32Array(r*4),this.c=new Float32Array(r*4),this.e=new Float32Array(r*4),this.v=new Float32Array(r*3),this.l=new Float32Array(r*2),this.g=new Float32Array(r*4);let o=un(256,256,(c,h)=>{let u=c.createImageData(h,h),f=ri(3),d=[];for(let m=0;m<46;m++){let v=f()*6.28,p=Math.sqrt(f())*.6;d.push([Math.cos(v)*p,Math.sin(v)*p,.1+f()*.24,f()*.6+.4])}for(let m=0;m<h;m++)for(let v=0;v<h;v++){let p=v/h*2-1,g=m/h*2-1,y=0,_=0;for(let M of d){let I=Math.hypot(p-M[0],g-M[1])/M[2];if(I<1.6){let A=Math.exp(-I*I*2.2)*M[3];y+=A,_+=A*(M[1]*-.8+.5)}}let b=Math.hypot(p,g),w=(1-Math.exp(-y*1.25))*Le((1-b)*3,0,1),S=(m*h+v)*4,x=Le(.62+.38*(y>0?_/y:0),0,1)*255;u.data[S]=u.data[S+1]=u.data[S+2]=x,u.data[S+3]=w*255}c.putImageData(u,0,0)},{srgb:!1}),a=new ti,l=new $t(1,1);a.index=l.index,a.setAttribute("position",l.attributes.position),this.aP=new It(this.p,4),this.aC=new It(this.c,4),this.aE=new It(this.e,4);for(let[c,h]of[["aP",this.aP],["aC",this.aC],["aE",this.aE]])h.setUsage(hn),a.setAttribute(c,h);if(a.instanceCount=r,this.mat=yn(new Ct({uniforms:{...We,t:{value:o}},depthWrite:!1,vertexShader:`attribute vec4 aP,aC,aE; varying vec2 vU; varying vec4 vC; varying vec3 vW; varying float vK; void main(){ vK=aE.w; vC=aC; if(aC.a<=.001){ gl_Position=vec4(2.,2.,2.,1.); return; } vU=position.xy+.5; vec4 p=viewMatrix*vec4(aP.xyz,1.); float a=aE.x; vec2 o=mat2(cos(a),-sin(a),sin(a),cos(a))*position.xy*aP.w; 
        if(aE.w>1.5){ vec3 vv=mat3(viewMatrix)*vec3(aE.y,0.,aE.z); vec2 d=normalize(vv.xy+1e-4); o=position.x*aP.w*vec2(-d.y,d.x)*.5+position.y*aP.w*d*(1.+length(vv.xy)*.12); }
        p.xy+=o; vW=aP.xyz+vec3(0.,position.y*aP.w,0.); vC.a*=smoothstep(1.6,6.5,-p.z); gl_Position=projectionMatrix*p; }`,fragmentShader:`uniform sampler2D t; uniform vec3 uSunCol,uAmb; varying vec2 vU; varying vec4 vC; varying vec3 vW; varying float vK; ${Yn}
        void main(){ if(vK>.5){ float d=length(vU-.5)*2.; if(vK<1.5&&d*(1.+.35*sin(atan(vU.y-.5,vU.x-.5)*3.+vC.a*9.+vW.x))>.85) discard; vec3 c=vC.rgb; if(vK<1.5) c*=(uAmb*.8+uSunCol*.05)*(.6+.6*vU.y); gl_FragColor=vec4(applyFog(c,vW,cameraPosition),vC.a*(vK>1.5?smoothstep(1.,.2,d):1.)); return; }
          vec4 s=texture2D(t,vU); vec3 V=normalize(vW-cameraPosition); float cs=cloudShadow(vW); float f=pow(max(dot(V,uSunDir),0.),4.); vec3 L=uAmb*1.0+uSunCol*cs*(.16+.65*f); gl_FragColor=vec4(applyFog(vC.rgb*L*(.55+.6*s.r),vW,cameraPosition),s.a*vC.a); }`})),this.m=new et(a,this.mat),this.m.frustumCulled=!1,this.m.renderOrder=12,e.add(this.m),t.rainN&&n.rain>0){let c=Math.round(t.rainN*n.rain),h=ri(1),u=new ti;u.index=l.index,u.setAttribute("position",l.attributes.position);let f=new Float32Array(c*4);for(let v=0;v<c*4;v++)f[v]=h();u.setAttribute("aR",new It(f,4)),u.instanceCount=c,this.uV={value:new G};let d=yn(new Ct({uniforms:{...We,uV:this.uV},depthWrite:!1,side:2,vertexShader:"attribute vec4 aR; uniform vec3 uV; uniform float uTime; varying float vA; varying vec2 vU; void main(){ vec3 B=vec3(26.,14.,26.); vec3 p=aR.xyz*B; p.y-=uTime*(17.+aR.w*6.); p.x+=uTime*2.2; vec3 c=cameraPosition; p=mod(p-c+B*.5,B)-B*.5+c; vec3 vel=vec3(2.2,-(17.+aR.w*6.),0.)-uV*.55; vec3 dir=normalize(vel); float len=length(vel)*.017; vec3 e=normalize(cross(dir,p-c)); float d=length(p-c); vec3 w=p+dir*position.y*len+e*position.x*(.0035+d*.0006); vA=smoothstep(.9,3.,d)*smoothstep(13.,7.,d); vU=position.xy; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }",fragmentShader:"uniform vec3 uAmb,uSunCol; uniform float uNight; varying float vA; varying vec2 vU; void main(){ gl_FragColor=vec4(uAmb*1.5+vec3(.05)+vec3(.30,.24,.18)*uNight,vA*.30*(1.-abs(vU.x*2.))*(1.-abs(vU.y*2.))); }"})),m=new et(u,d);m.frustumCulled=!1,m.renderOrder=14,e.add(m),this.rain=m}this.sk={n:t.lvl>1?900:420,i:0};{let c=this.sk.n,h=new _t;this.sk.p=new Float32Array(c*12),this.sk.a=new Float32Array(c*4),h.setAttribute("position",new ht(this.sk.p,3).setUsage(hn)),h.setAttribute("aA",new ht(this.sk.a,1).setUsage(hn));let u=[];for(let d=0;d<c;d++){let m=d*4;u.push(m,m+1,m+2,m+2,m+1,m+3)}h.setIndex(u),this.sk.g=h;let f=new et(h,yn(new Ct({depthWrite:!1,side:2,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,uniforms:{c:{value:new Ve(.008,.008,.009)}},vertexShader:"attribute float aA; varying float vA; void main(){vA=aA;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:"uniform vec3 c; varying float vA; void main(){gl_FragColor=vec4(c,vA);}"})));f.frustumCulled=!1,f.renderOrder=1,e.add(f),this.sk.last={}}if(this.trails=null,n.trails){let u=new _t,f=new Float32Array(336*6),d=new Float32Array(336*2);u.setAttribute("position",new ht(f,3).setUsage(hn)),u.setAttribute("aA",new ht(d,1).setUsage(hn));let m=[];for(let p=0;p<24;p++)for(let g=0;g<13;g++){let y=(p*14+g)*2;m.push(y,y+1,y+2,y+2,y+1,y+3)}u.setIndex(m);let v=new et(u,yn(new Ct({depthWrite:!1,side:2,vertexShader:"attribute float aA; varying float vA; void main(){vA=aA*smoothstep(5.,20.,length(cameraPosition-position));gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:"varying float vA; void main(){gl_FragColor=vec4(vec3(1.,.05,.03)*vA*vA*2.6,1.);}"}),!0));v.frustumCulled=!1,v.renderOrder=9,v.layers.enable(1),e.add(v),this.trails={p:f,a:d,g:u,S:14,h:Array.from({length:12},()=>[])}}if(this.beams=null,n.beams){let h=new Pn(.1,2.5,17,14,1,!0);h.translate(0,-8.5,0),h.rotateX(-Math.PI/2),this.bm=new Qn(h,yn(new Ct({uniforms:{...We,uB:{value:n.beams}},depthWrite:!1,side:2,vertexShader:"varying float vZ; varying vec3 vN; varying vec3 vP; void main(){ vZ=position.z/17.; mat4 m=modelMatrix*instanceMatrix; vec4 w=m*vec4(position,1.); vN=normalize(mat3(m)*normal); vP=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:"uniform float uB,uTime; uniform sampler2D uNoise; varying float vZ; varying vec3 vN; varying vec3 vP; void main(){ vec3 V=normalize(cameraPosition-vP); float e=abs(dot(V,normalize(vN))); float n=texture2D(uNoise,vP.xz*.05+vec2(uTime*.06,vP.y*.1)).g; float d=length(cameraPosition-vP); gl_FragColor=vec4(vec3(1.,.95,.85)*uB*pow(max(e,1e-3),1.6)*pow(clamp(1.-vZ,0.,1.),1.7)*(.35+n)*smoothstep(1.5,7.,d),1.); }"}),!0),24),this.bm.frustumCulled=!1,this.bm.renderOrder=11,e.add(this.bm),this.beams=!0;let u=new $t(1,1);u.rotateX(-Math.PI/2);let f=un(128,256,(d,m,v)=>{let p=d.createImageData(m,v);for(let g=0;g<v;g++)for(let y=0;y<m;y++){let _=1-g/v,b=(y/m-.5)*2,w=.18+.75*_,S=Math.exp(-Math.pow((Math.abs(b)-w*.35)/(w*.42),2))*Math.pow(1-_,.9)*Le(_*9,0,1);S*=Le((1-Math.abs(b))*5,0,1);let x=(g*m+y)*4;p.data[x]=p.data[x+1]=p.data[x+2]=S*255,p.data[x+3]=255}d.putImageData(p,0,0)},{srgb:!1});this.pool=new Qn(u,yn(new Vt({map:f,color:new Ve(.3,.28,.24),depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}),!0),12),this.pool.frustumCulled=!1,this.pool.renderOrder=2,e.add(this.pool)}{let c=t.lvl<2,h=new $t(c?4.7:6.4,c?7.2:9.4);h.rotateX(-Math.PI/2),this.neon=new et(h,yn(new Ct({uniforms:{...We},depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-5,polygonOffsetUnits:-5,vertexShader:"varying vec2 q; varying vec3 w; void main(){ q=position.xz; vec4 p=modelMatrix*vec4(position,1.); w=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }",fragmentShader:"uniform vec2 uGlow; uniform float uWet,uTime; uniform sampler2D uNoise; varying vec2 q; varying vec3 w; void main(){ vec2 d2=abs(q-vec2(0.,.12))-vec2(.92,1.95); float d=length(max(d2,0.))+min(max(d2.x,d2.y),0.); float e=exp(-max(d,0.)*2.5)*(d<0.?mix(.55,1.,exp(d*2.2)):1.); vec2 ed=smoothstep("+(c?"vec2(2.35,3.6),vec2(1.5,2.6)":"vec2(3.2,4.7),vec2(1.9,3.2)")+",abs(q)); vec3 c=mix(vec3(.60,.06,1.),vec3(.05,.24,1.),smoothstep(-1.7,1.5,q.y)); float n=.55+.9*texture2D(uNoise,w.xz*.9).b*texture2D(uNoise,w.zx*.23).g*2.; vec3 o=uGlow.x*c*e*n*mix(.62,.80,uWet); { vec2 k=vec2(abs(q.x)-.88,min(abs(q.y-1.40),abs(q.y+1.38))); k.x*=k.x>0.?.75:2.; o*=1.-.93*exp(-(k.x*k.x*16.+k.y*k.y*14.)); } vec2 f=q-vec2(0.,-2.75); o+=uGlow.y*vec3(1.,.40,.08)*exp(-dot(f,f)*1.25)*.40*n; gl_FragColor=vec4(o*ed.x*ed.y,1.); }"}),!0)),this.neon.matrixAutoUpdate=!1,this.neon.frustumCulled=!1,this.neon.renderOrder=2,e.add(this.neon)}{let h=new ti;h.index=l.index,h.setAttribute("position",l.attributes.position),this.fp=new It(new Float32Array(192),4),this.fd=new It(new Float32Array(192),4),this.fp.setUsage(hn),this.fd.setUsage(hn),h.setAttribute("aP",this.fp),h.setAttribute("aD",this.fd),h.instanceCount=0,this.fl=new et(h,yn(new Ct({uniforms:{...We},depthWrite:!1,side:2,vertexShader:"attribute vec4 aP,aD; varying vec2 vU; varying float vS,vK; void main(){ vS=aD.w; vK=step(aP.w,0.); vec3 D=aD.xyz; vec3 b=aP.xyz; vec3 c; if(vK<.5){ vec3 v=normalize(cameraPosition-b); vec3 s=normalize(cross(D,v)+1e-4); vU=vec2(position.x*2.,position.y+.5); c=b+D*vU.y*aP.w+s*position.x*(.20+.30*vU.y)*min(aP.w,1.); } else { vU=position.xy*2.; vec4 p=viewMatrix*vec4(b+D*.10,1.); p.xy+=position.xy*-aP.w; gl_Position=projectionMatrix*p; return; } gl_Position=projectionMatrix*viewMatrix*vec4(c,1.); }",fragmentShader:"uniform sampler2D uNoise; uniform float uTime; varying vec2 vU; varying float vS,vK; void main(){ float a; if(vK<.5){ float y=vU.y; float n=texture2D(uNoise,vec2(vU.x*.10+vS,y*.22-uTime*2.6)).g,n2=texture2D(uNoise,vec2(vU.x*.23+vS*3.,y*.5-uTime*4.3)).b; float w=mix(.55,.95,y)*(.55+.9*n); float r=abs(vU.x+(n2-.5)*.7*y)/w; a=smoothstep(1.,.1,r)*smoothstep(0.,.05,y)*pow(clamp(1.-y*(.70+.75*n2),0.,1.),1.15); } else { float r=length(vU); float n=texture2D(uNoise,vec2(atan(vU.y,vU.x)*.16+vS,r*.2-uTime*1.7)).g; a=smoothstep(1.,.0,r*(1.25+.9*(n-.5)))*.75; } vec3 c=mix(vec3(1.6,.16,.015),vec3(4.6,1.5,.16),smoothstep(.12,.5,a)); c=mix(c,vec3(6.5,4.4,1.7),smoothstep(.55,.95,a)); gl_FragColor=vec4(c*a,1.); }"}),!0)),this.fl.frustumCulled=!1,this.fl.renderOrder=12,this.fl.layers.enable(1),this.fl.layers.enable(2),e.add(this.fl),this.fk=new Float32Array(12)}{let h=new ti;h.index=l.index,h.setAttribute("position",l.attributes.position),this.gp=new It(new Float32Array(96),4),this.gc=new It(new Float32Array(72),3),this.gp.setUsage(hn),this.gc.setUsage(hn),h.setAttribute("aP",this.gp),h.setAttribute("aC",this.gc);let u=new et(h,yn(new Ct({uniforms:{t:{value:s}},depthWrite:!1,vertexShader:"attribute vec4 aP; attribute vec3 aC; varying vec2 vU; varying vec3 vC; void main(){vU=position.xy+.5;vC=aC;vec4 p=viewMatrix*vec4(aP.xyz,1.);p.xy+=position.xy*aP.w;p.z+=.25;gl_Position=projectionMatrix*p;}",fragmentShader:"uniform sampler2D t; varying vec2 vU; varying vec3 vC; void main(){gl_FragColor=vec4(vC*texture2D(t,vU).r,1.);}"}),!0));u.frustumCulled=!1,u.renderOrder=13,u.layers.enable(1),u.layers.enable(2),e.add(u)}this.mt=new Ze,this.m2=new Ze,this.v1=new G,this.v2=new G}spawn(e,t,n,s,r,o,a,l,c,h,u,f,d,m=0,v=0,p=1.5){let g=this.i;this.i=(g+1)%this.max,this.p.set([e,t,n,a],g*4),this.c.set([h,u,f,d],g*4),this.e.set([Math.random()*6.28,s,o,m],g*4),this.v.set([s,r,o],g*3),this.l.set([c,c],g*2),this.g.set([l,d,v,p],g*4)}step(e,t){let{p:n,c:s,e:r,v:o,l:a,g:l}=this;for(let c=0;c<this.max;c++){if(a[c*2]<=0){s[c*4+3]!==0&&(s[c*4+3]=0);continue}a[c*2]-=e;let h=Math.max(0,a[c*2]/a[c*2+1]),u=c*3,f=c*4,d=Math.exp(-l[f+3]*e);o[u]*=d,o[u+2]*=d,o[u+1]=o[u+1]*d-l[f+2]*e,n[f]+=o[u]*e,n[f+1]+=o[u+1]*e,n[f+2]+=o[u+2]*e,r[f+3]>0&&n[f+1]<t+.03&&(n[f+1]=t+.03,o[u+1]*=-.38,o[u]*=.6,o[u+2]*=.6),n[f+3]+=l[f]*e,s[f+3]=a[c*2]<=0?0:l[f+1]*(r[f+3]>0?Math.min(1,h*4):h*Math.min(1,(1-h)*9+.25)),r[f]+=e*.35*(c%2?1:-1)}this.aP.needsUpdate=this.aC.needsUpdate=this.aE.needsUpdate=!0}skid(e,t,n,s,r,o,a,l){let c=this.sk,h=c.last[e],u=[t-r*a,n+.015,s-o*a,t+r*a,n+.015,s+o*a];if(h&&l>0){let f=Math.hypot(h[0]-u[0],h[2]-u[2]);if(f<.55)return;if(f<4){let d=c.i*12;c.p.set(h.slice(0,6),d),c.p.set(u,d+6),c.a.set([h[6],h[6],l,l],c.i*4),c.i=(c.i+1)%c.n,c.g.attributes.position.needsUpdate=c.g.attributes.aA.needsUpdate=!0}}c.last[e]=l>0?[...u,l]:null}flames(e,t,n){let s=this.fp.array,r=this.fd.array,o=this.v1,a=this.v2,l=0;return e.forEach((c,h)=>{let u=this.fk[h]+=((t[h]?1:0)-this.fk[h])*Math.min(1,n*(t[h]?14:9));if(u<.03)return;let f=c.mat.elements;a.set(-f[8],-f[9]+.05,-f[10]).normalize();for(let d of[-1,1]){o.set(d*(c.isP,.13),.47,-2.04).applyMatrix4(c.mat);let m=.8+.28*Math.sin(We.uTime.value*47+h*3+d)+.16*Math.random();for(let v of[0,1])s.set([o.x,o.y,o.z,v?-(.34*u*m):.98*u*m],l*4),r.set([a.x,a.y,a.z,h*.37+d*.21],l*4),l++}}),this.fl.geometry.instanceCount=l,this.fp.needsUpdate=this.fd.needsUpdate=!0,this.fk[0]*(.8+.35*Math.random())}cars(e,t,n,s){let r=this.v1,o=this.gp.array,a=this.gc.array,l=0,c=this.trails;e.forEach((h,u)=>{let f=[[.62,.66,2.22,1],[-.62,.66,2.22,1]];for(let d of f){r.set(d[0],d[1],d[2]).applyMatrix4(h.mat);let m=r.clone().sub(n),v=m.length();m.multiplyScalar(1/v);let p=h.mat.elements,g=(p[8]*m.x+p[9]*m.y+p[10]*m.z)*(d[3]?-1:1),y=Le(g*1.4,0,1);s&&h.isP&&(y=0);let _=Le(v*.1+.35,0,1.6),b=t.lights*y*y;if(o.set([r.x,r.y,r.z,d[3]?(1.3+.75*_)*(t.lights>.6?1:.7):.62+.34*_],l*4),d[3])a.set([1.8*b,1.65*b,1.35*b],l*3);else{let w=(.3*t.lights+h.brake*.62)*y*y;a.set([1.3*w,.05*w,.02*w],l*3)}l++}if(this.beams){for(let d of[0,1])this.mt.makeTranslation(d?.62:-.62,.66,2.2),this.m2.multiplyMatrices(h.mat,this.mt),this.bm.setMatrixAt(u*2+d,this.m2);this.mt.makeScale(9,1,26).setPosition(0,.03,15.5),this.m2.multiplyMatrices(h.mat,this.mt),this.pool.setMatrixAt(u,this.m2)}if(c){let d=c.h[u],m=r.set(.56,.88,-1.95).applyMatrix4(h.mat).toArray(),v=r.set(-.56,.88,-1.95).applyMatrix4(h.mat).toArray();(!d.length||Math.hypot(d[0][0][0]-m[0],d[0][0][2]-m[2])>1.3)&&(d.unshift([m,v]),d.length>c.S-1&&d.pop()),d.length>1&&Math.hypot(d[0][0][0]-d[1][0][0],d[0][0][2]-d[1][0][2])>30&&(d.length=1);for(let p=0;p<2;p++)for(let g=0;g<c.S;g++){let y=g===0?p?v:m:(d[Math.min(g-1,d.length-1)]||[m,v])[p],_=((u*2+p)*c.S+g)*2;c.p.set([y[0],y[1]-.022,y[2],y[0],y[1]+.022,y[2]],_*3),c.a[_]=c.a[_+1]=h.isP?0:Math.pow(1-g/(c.S-1),1.3)*(h.v>12?1:h.v/12)}}}),this.gp.needsUpdate=this.gc.needsUpdate=!0,this.beams&&(this.bm.instanceMatrix.needsUpdate=this.pool.instanceMatrix.needsUpdate=!0),c&&(c.g.attributes.position.needsUpdate=c.g.attributes.aA.needsUpdate=!0)}};var Df={on800:[12480,151200,800],on1200:[169920,153600,1200],on1800:[329760,70400,1800],on2500:[406400,71424,2500],on3300:[484064,71564,3299.983],on4200:[561868,71314,4200.017],on5200:[639422,72e3,5200],on6200:[717662,72465,6199.959],on7200:[796367,72e3,7200],off800:[874607,151200,800],off1200:[1032047,153600,1200],off1800:[1191887,70400,1800],off2500:[1268527,71424,2500],off3300:[1346191,71564,3299.983],off4200:[1423995,71314,4200.017],off5200:[1501549,72e3,5200],off6200:[1579789,72465,6199.959],off7200:[1658494,72e3,7200],in2500:[1736734,71424,2500],in3300:[1814398,71564,3299.983],in4200:[1892202,71314,4200.017],in5200:[1969756,72e3,5200],in6200:[2047996,72465,6199.959],in7200:[2126701,72e3,7200],sc:[2204941,72e3,6e3],nroar:[2283181,96e3,0],pop0:[2382541,10580,0],pop1:[2394561,10580,0],pop2:[2406581,10580,0],pop3:[2418601,10580,0],pop4:[2430621,10580,0],pop5:[2442641,10580,0],pop6:[2454661,10580,0],pop7:[2466681,10580,0],bang0:[2478701,38400,0],bang1:[2518541,38400,0],bang2:[2558381,38400,0],bang3:[2598221,38400,0],nburst:[2638061,38400,0],flut:[2677901,43200,0],swoosh:[2722541,35996,0],starter:[2759977,52800,0]};var nh=[800,1200,1800,2500,3300,4200,5200,6200,7200],Uf=[2500,3300,4200,5200,6200,7200],M2=.06,qm=.86,b2=1.12,Xm=i=>Le(800+(i-1150)*.866,780,7400),Ym=()=>"pop"+(Math.random()*8|0),Ff=()=>"bang"+(Math.random()*4|0);function Km(i,e,t){for(let n=0;n<i.length;n++)t[n]=0;if(e<=i[0]){t[0]=1;return}if(e>=i[i.length-1]){t[i.length-1]=1;return}for(let n=0;n<i.length-1;n++)if(e<i[n+1]){let s=(e-i[n])/(i[n+1]-i[n]);t[n]=1-s,t[n+1]=s;return}}var ih=class{constructor(){this.on=!0,this.c=null,this.vE=.8,this.vR=.7,this.maxRiv=4,this.log=null}now(){return this.tn??this.c.currentTime}start(){if(this.c){this.c.state!=="running"&&!document.hidden&&this.c.resume?.();return}let e=window.AudioContext||window.webkitAudioContext;if(!e)return;let t;try{t=new e({latencyHint:"interactive"})}catch{return}this.build(t),t.resume?.(),document.addEventListener("visibilitychange",()=>{document.hidden?t.suspend?.():t.resume?.()}),(this.raw||this.fetch()).then(n=>n&&this.load(n)).catch(()=>{})}fetch(){if(this.raw)return this.raw;let e=window.OfflineAudioContext||window.webkitOfflineAudioContext;return this.raw=fetch("assets/silnik.mp3").then(t=>t.ok?t.arrayBuffer():null).then(t=>t&&new Promise((n,s)=>{new e(1,48e3,48e3).decodeAudioData(t,n,s)?.catch?.(s)})).catch(()=>null)}build(e){this.c=e;let t=(a,l)=>{let c=e.createGain();return c.gain.value=a,l&&c.connect(l),c};this.G=t,this.vol=t(this.on?.9:0,e.destination);let n=this.out=e.createDynamicsCompressor();n.threshold.value=-3.5,n.knee.value=5,n.ratio.value=14,n.attack.value=.002,n.release.value=.16,n.connect(this.vol),this.busE=t(this.vE,this.out),this.busR=t(this.vR,this.out);let s=e.createBuffer(1,e.sampleRate*2,e.sampleRate),r=s.getChannelData(0);for(let a=0;a<r.length;a++)r[a]=Math.random()*2-1;this.nb=s;let o=(a,l,c)=>{let h=e.createBufferSource();h.buffer=s,h.loop=!0;let u=e.createBiquadFilter();u.type=a,u.frequency.value=l,u.Q.value=c;let f=t(0,this.busR);return h.connect(u).connect(f),h.start(0,Math.random()),{f:u,g:f}};this.tyre=o("bandpass",900,3),this.wind=o("bandpass",500,.5),this.rain=o("highpass",2500,.4),this.road=o("lowpass",180,.7),this.wip=o("bandpass",1150,1.4)}async load(e){let t=this.c;e instanceof ArrayBuffer&&(e=await t.decodeAudioData(e));let n=e.getChannelData(0),s=e.sampleRate,r=s/48e3,o=0,a=0;for(let l=0,c=Math.floor(.2*s);l<c;l++)Math.abs(n[l])>o&&(o=Math.abs(n[l]),a=l);this.B={};for(let l in Df){let[c,h,u]=Df[l],f=u||l==="nroar"?M2:0,d=Math.round(a+(c-f*48e3)*r),m=Math.min(n.length-d,Math.ceil((h+2*f*48e3)*r)),v=t.createBuffer(1,m,s);v.copyToChannel(n.subarray(d,d+m),0),this.B[l]={b:v,l:h/48e3,r:u,p:f}}this.engine()}loop(e,t,n){let s=this.B[e],r=this.c.createBufferSource();r.buffer=s.b,r.loop=!0,r.loopStart=s.p,r.loopEnd=s.p+s.l;let o=this.G(0,t);return r.connect(o),r.start(n,s.p),{s:r,g:o.gain,r:s.r,k:r.playbackRate}}engine(){let e=this.c,t=this.G,n=this.now()+.05,s=(o,a,l,c,h)=>{let u=e.createBiquadFilter();return u.type=o,u.frequency.value=a,u.Q.value=l,u.gain.value=c,u.connect(h),u};this.lp=s("lowpass",18e3,.5,0,this.busE),this.body=s("peaking",850,.6,0,this.lp),this.eg=t(0,this.body);let r=o=>{let a=e.createWaveShaper(),l=new Float32Array(2049);for(let f=0;f<2049;f++){let d=(f-1024)/1024*3;l[f]=qm*Math.tanh(d/qm)}a.curve=l,a.oversample="2x",a.connect(o);let c=t(1/3,a),h=s("peaking",220,.8,this.phone?2:0,c);return s("lowshelf",125,.7,this.phone?2:4,h)};this.bass=r(this.lp),this.body.disconnect(),this.body.connect(this.bass),this.rbus=r(this.busE),this.eg2=t(.62,this.lp),this.lon=nh.map(o=>this.loop("on"+o,this.eg,n)),this.lof=nh.map(o=>this.loop("off"+o,this.eg,n)),this.lin=Uf.map(o=>this.loop("in"+o,this.eg,n)),this.sc=this.loop("sc",this.eg,n),this.nl=s("lowpass",18e3,.5,0,this.busE),this.nr=this.loop("nroar",this.nl,n),this.pl=s("lowpass",18e3,.5,0,this.busE),this.rv=[];for(let o=0;o<this.maxRiv;o++){let a=e.createPanner();a.panningModel="equalpower",a.distanceModel="inverse",a.refDistance=8,a.rolloffFactor=1.35,a.maxDistance=220,a.connect(this.rbus);let l=s("lowpass",4e3,.6,0,a),c=t(0,l);this.rv.push({p:a,l,g:c.gain,a:this.loop("on4200",c,n),b:this.loop("on6200",c,n),id:-1,pop:0,nx:0,thr:0,w:0,d:0,vr:0})}this.e={rpm:800,st:0,pd:1,tail:0,was:!1,load:0,gear:1,cut:0,pop:0,thr:0,nx:0,nit:!1,sp:0,wa:new Float32Array(nh.length),wc:new Float32Array(Uf.length),last:this.now()}}set(e,t,n=.03){if(!Number.isFinite(t))return;let s=e._v;s!==void 0&&Math.abs(s-t)<=Math.abs(s)*4e-4+1e-6||(e._v=t,e.setTargetAtTime(t,this.now(),n))}shot(e,t,n=1,s=this.pl,r=0){let o=this.B?.[e];if(!o)return;let a=this.now()+r,l=this.c.createBufferSource();l.buffer=o.b,l.playbackRate.value=n;let c=this.G(t,s);l.connect(c),l.start(a),l.onended=()=>c.disconnect(),this.log?.push([+a.toFixed(3),e,+t.toFixed(2)])}upd(e){if(!this.c||this.c.state==="closed")return;let t=(_,b,w)=>this.set(_,b,w);t(this.tyre.g.gain,e.active?Le(e.slip,0,1)*.17:0),t(this.tyre.f.frequency,760+e.slip*420),t(this.wind.g.gain,e.active?e.v/80*(e.inside?.07:.11):0),t(this.wind.f.frequency,350+e.v*9),t(this.rain.g.gain,e.active||e.menu?e.rain*.05:0),t(this.road.g.gain,e.active?e.rough*.6+e.v/80*.1:0),t(this.wip.g.gain,e.active&&e.wip?Math.min(.03,e.wip*.01):0,.03);let n=this.e;if(!n)return;let s=this.now(),r=Le(s-n.last,0,.1);if(n.last=s,!e.active){t(this.eg.gain,0,.05),t(this.nr.g,0,.05);for(let _ of this.rv)t(_.g,0,.05);n.pop=n.tail=0,n.nit=!1,n.was=!1,e.pause||(n.st=0);return}n.was||(n.was=!0,e.grid&&(n.st=1.5,n.rpm=800,n.load=0,this.shot("starter",.85,1,this.eg2)));let o=n.st>.55;n.st>0&&(n.st=Math.max(0,n.st-r));let a=n.st>0&&!o;if(e.gear!==n.gear){let _=e.gear>n.gear;_&&n.gear>0?(n.cut=.1,n.load>.6&&n.rpm>4600&&this.shot(Ff(),.75+.25*Math.random(),.95+.15*Math.random(),this.pl,.045)):!_&&n.rpm>2600&&e.v>8&&(n.blip=.18,e.thr<.3&&(n.pd=Math.max(n.pop,.8+.5*Math.random()),n.pop=n.pd,n.tail=1.9,n.nx=.03)),n.gear=e.gear}n.cut=Math.max(0,n.cut-r),n.blip=Math.max(0,(n.blip||0)-r);let l=a?2650:Xm(e.rpm*(n.blip>0?1.06:1));n.rpm+=(l-n.rpm)*(1-Math.exp(-r/(l<n.rpm?e.grid?.3:.05:.035)));let c=n.cut>0||o?0:a?.55:Math.max(e.thr,n.blip>0?.6:0);if(n.load+=(c-n.load)*(1-Math.exp(-r/(c<n.load?.025:.03))),n.sp+=(n.load*Le(n.rpm/7e3,0,1)-n.sp)*(1-Math.exp(-r/.4)),n.thr>.45&&e.thr<.15&&n.rpm>3e3&&(n.pd=n.pop=Le(.5+1.9*(n.rpm-3e3)/4e3+.4*(Math.random()-.5),.5,2.4),n.tail=n.rpm>4500?2.6:1.1,n.nx=.02+.04*Math.random(),n.sp>.35&&this.shot(Math.random()<.4?"flut":"swoosh",.3+.45*n.sp,.94+.12*Math.random(),this.eg2)),n.thr=e.thr<.15&&n.thr>.45?0:Math.max(e.thr,n.thr-r*2.5),e.thr>.2&&(n.pop=n.tail=0),(n.pop>0||n.tail>0)&&n.rpm>1900&&(n.pop>0?n.pop-=r:n.tail-=r,n.nx-=r,n.nx<=0)){let _=n.pop>0?Le(n.pop/n.pd,.25,1):.18,b=Math.random()<.11;this.shot(b?Ff():Ym(),b?1.1:.68+.47*Math.random(),.9+.2*Math.random()),n.nx=Le(-Math.log(1-Math.random()*.97)*.05+.022,0,.2)/_**.8}let h=n.rpm,u=n.load,f=e.inside;Km(nh,h,n.wa),Km(Uf,h,n.wc);let d=.012,m=Le((h-1900)/600,0,1);this.lon.forEach((_,b)=>{t(_.k,h/_.r,d),t(_.g,n.wa[b]*u,d)}),this.lof.forEach((_,b)=>{t(_.k,h/_.r,d),t(_.g,n.wa[b]*(1-u),d)}),this.lin.forEach((_,b)=>{t(_.k,h/_.r,d),t(_.g,n.wc[b]*u*.7*m*(f?1.5:1),d)}),t(this.sc.k,h/6e3,d),t(this.sc.g,Math.pow(Le((h-1e3)/6e3,0,1.1),1.3)*(.1+.9*u)*(f?.75:.42),d),t(this.eg.gain,o?0:b2*ut(.66,1,Le((h-850)/1400,0,1))*(f?.7:1),d),t(this.lp.frequency,f?900+1500*u+h*.12:6500),t(this.bass.gain,(this.phone?2:4)*ut(.6,1,Le((h-850)/1400,0,1))+1.3*Le((h-5200)/1600,0,1)*u),t(this.body.frequency,f?150:850),t(this.body.gain,f?4:2.2);let v=e.nitro>0;v&&!n.nit&&this.shot("nburst",.9,1,this.nl),n.nit=v,t(this.nr.g,e.nitro*.68,v?.08:.09),t(this.nl.frequency,f?1500:18e3),t(this.pl.frequency,f?1700:18e3);let g=(e.riv||[]).slice().sort((_,b)=>_.d-b.d).slice(0,this.rv.length),y=g.map(_=>_.id);for(let _ of this.rv){let b=g.find(w=>w.id===_.id);if(b)_.w=Math.min(1,_.w+r*5);else if(_.w=Math.max(0,_.w-r*7),_.w<=0){let w=g.find(S=>!this.rv.some(x=>x.id===S.id));w?(_.id=w.id,_.d=w.d,_.vr=0,_.x=w,b=w):_.id=-1}if(b){if(r>0){let A=Le((_.d-b.d)/r,-95,95);_.vr+=(A-_.vr)*(1-Math.exp(-r/.06))}_.d=b.d;let w=_.p,S=[.93,1,1.06,.88,1.12][b.kind%5],x=_.dop=Le(343/(343-_.vr),.78,1.36),M=Xm(b.rpm*S);w.positionX?(t(w.positionX,b.x,.02),t(w.positionY,b.y,.02),t(w.positionZ,b.z,.02)):w.setPosition(b.x,b.y,b.z);let I=Le((M-4200)/2e3,0,1);t(_.a.k,M/4200*x,.03),t(_.b.k,M/6200*x,.03),_.thr>.5&&b.thr<.5&&b.d<70&&M>3e3&&(_.pop=2.4),_.thr=b.thr,b.thr>.5&&(_.pop=0),b.nit&&!_.nit&&b.d<70&&this.shot("nburst",.8*_.w,1,_.l),_.nit=b.nit,_.pop>0&&(_.pop-=r,_.nx-=r,_.nx<=0&&(this.shot(Math.random()<.1?Ff():Ym(),.8*_.w,x*(.9+.2*Math.random()),_.l),_.nx=.035+.16*Math.random()/Le(_.pop/1.6,.25,1))),t(_.a.g,1-I),t(_.b.g,I),t(_.l.frequency,(5200+3200*b.thr+[0,900,-900,1500,300][b.kind%5])*(f?.3:1)*ut(1,.16,Math.sqrt(Le(b.d/110,0,1))))}t(_.g,_.w*(b?.55+.45*b.thr:.5)*(f?.6:1.75),.03)}}test(e){if(!this.c)return;if(e==="R"){this.beep(660,.18);return}if(!this.B||this.tst)return;this.tst=1;let t=performance.now(),n=()=>{let s=(performance.now()-t)/1e3;if(s>1.5){this.tst=0;return}this.upd({active:!0,rpm:1200+5600*Lt(0,.7,s)-3800*Lt(.8,1.5,s),gear:1,thr:s<.75?1:0,brk:0,inside:!1,slip:0,v:0,rain:0,nitro:0,rough:0}),requestAnimationFrame(n)};this.e.gear=1,n()}beep(e,t=.16,n=.22){if(!this.c)return;let s=this.c,r=s.createOscillator(),o=s.currentTime;r.frequency.value=e,r.type="triangle";let a=this.G(n,this.busR);a.gain.setValueAtTime(n,o),a.gain.exponentialRampToValueAtTime(.001,o+t),r.connect(a),r.start(),r.stop(o+t)}hit(e){if(!this.c)return;let t=this.c,n=t.currentTime,s=t.createBufferSource();s.buffer=this.nb;let r=t.createBiquadFilter();r.type="lowpass",r.frequency.value=260+e*1100;let o=this.G(0,this.busR);o.gain.setValueAtTime(Le(e,.1,1)*1.1,n),o.gain.exponentialRampToValueAtTime(.001,n+.38),s.connect(r).connect(o),s.start(0,Math.random(),.4)}volume(e,t){this.vE=e,this.vR=t,this.c&&(this.set(this.busE.gain,e,.02),this.set(this.busR.gain,t,.02))}toggle(){return this.on=!this.on,this.c&&this.set(this.vol.gain,this.on?.9:0,.02),this.on}};var oh=[0,17,27,38,50,63,77,92];function vo(i,e){return Le(1400+7300*i/oh[e],1500,8900)}var sh=class{constructor(e,t){this.t=e,this.m=t,this.q={}}place(e,t){let n=this.t.at(e,t,this.q);return this.x=n.x,this.z=n.z,this.h=Math.atan2(n.tx,n.tz),this.vx=this.vz=0,this.v=0,this.vl=0,this.r=0,this.st=0,this.loc=this.t.locate(this.x,this.z),this.prog=e,this.lastS=this.loc.s,this.gear=1,this.nitro=.35,this.drift=0,this.dscore=0,this.off=!1,this.rough=0,this.hitT=9,this.shake=0,this.spin=0,this.thr=this.brk=0,this.nOn=!1,this.wrong=0,this.slip=0,this.pitch=this.roll=0,this.ax=0,this.alat=0,this.ghost=0,this}step(e,t,n){let s=this.m,r=this.t,o=Math.sin(this.h),a=Math.cos(this.h),l=this.vx*o+this.vz*a,c=this.vx*a-this.vz*o;this.thr=n?t.gas:0,this.brk=t.brake;let h=Le(t.steer,-1,1),u=Math.abs(h)>Math.abs(this.st)&&h*this.st>=0?t.analog?11:4.6-2*Le(l/75,0,1):9;this.st=Nn(this.st,h,u,e),this.nOn=!!(t.nitro&&this.nitro>0&&n&&l>4&&this.thr>.1),this.nOn&&(this.nitro=Math.max(0,this.nitro-e*.215));let f=Math.abs(this.loc.d)-r.W,d=f>0&&f<1.2;this.off=f>1.4;let m=(this.off?s.grip*.58:s.grip)*(1+Le(l/80,0,1)*s.aero),v=0,p=this.nOn?1.62:1;this.thr>0&&(v+=this.thr*Math.min(s.acc*p,s.pow*p/Math.max(l,6)));let g=s.top*(this.nOn?1.13:1);v*=Le((g-l)/7,0,1),v-=9e-4*l*l*(this.nOn?.6:1)+.25+(this.thr<.05?1.6:0),this.off&&(v-=Le(l*.16,0,7.5)),this.brk>0&&(l>.8?v-=this.brk*s.brake*(this.off?.55:1):n&&(v-=this.brk*4.5*Le((9+l)/6,0,1))),l<.3&&v<0&&this.brk<.05&&(v=(l>0,-l*3));let y=Math.abs(l),_=1/ut(6.2,13,Le(y/60,0,1)),b=this.st*Math.min(_,m*1.1/Math.max(y*y,18));this.brk>.25&&y>15&&Math.abs(this.st)>.45?this.drift=Math.min(1,this.drift+e*2.6):this.drift=Math.max(0,this.drift-e*(Math.abs(this.st)>.3&&this.thr>.3?.55:2.2));let S=b*l*(1+this.drift*.62);this.r=Nn(this.r,S,ut(11,5.5,this.drift),e);let x=m*ut(1.28,.7,this.drift),M=-c*ut(13,4.2,this.drift),I=Le(M,-x,x);c+=I*e;let A=Math.atan2(c,Math.max(y,1));Math.abs(A)>.62&&(this.r*=1-e*4.5),this.slip=y>5?Math.abs(A):0,this.drift>.3&&y>12&&(v-=Math.abs(Math.sin(A))*3.2),l+=v*e,l=Math.max(l,-9),this.ax=Nn(this.ax,v,8,e),this.alat=Nn(this.alat,this.r*l,8,e),this.vx=o*l+a*c,this.vz=a*l-o*c,this.h+=this.r*e,this.x+=this.vx*e,this.z+=this.vz*e,this.v=l,this.vl=c,this.spin+=l*e/.384,this.loc=r.locate(this.x,this.z,this.loc.i);let z=this.loc,U=r.W,B=(z.d>0?r.bl:r.br)[z.i]+U-1.02;this.hitT+=e;let Z=null;if(Math.abs(z.d)>B){let j=Math.sign(z.d),ae=r.tz[z.i]*j,re=-r.tx[z.i]*j,de=Math.abs(z.d)-B;this.x-=ae*de,this.z-=re*de;let Ie=this.vx*ae+this.vz*re;if(Ie>0){let Me=Le(Ie/13,0,1);this.vx-=ae*Ie*1.28,this.vz-=re*Ie*1.28;let ke=1-.52*Me-.004;this.vx*=ke,this.vz*=ke;let xe=Math.atan2(r.tx[z.i],r.tz[z.i])-this.h;for(;xe>Math.PI;)xe-=6.28318;for(;xe<-Math.PI;)xe+=6.28318;Math.abs(xe)<1.6&&(this.h+=xe*Le(.1+Me*.5,0,.6)),this.r*=.4,this.drift*=.4,Ie>1.6&&(Z={type:"wall",v:Me,x:this.x+ae,z:this.z+re},this.hitT=0,this.shake=Math.max(this.shake,Me*1.1+.15))}z.d=j*B}let se=z.s-this.lastS;se>r.L/2&&(se-=r.L),se<-r.L/2&&(se+=r.L),this.prog+=se,this.lastS=z.s;let te=this.vx*r.tx[z.i]+this.vz*r.tz[z.i];if(this.wrong=te<-3?this.wrong+e:0,this.rough=(this.off?1:d?.65:.04)*Le(y/22,0,1),this.shake=Nn(this.shake,0,4.5,e),this.gain=0,this.slip>.13&&y>14&&!this.off&&this.hitT>.6){let j=Le(this.slip/.45,0,1);this.gain=e*(.05+.13*j),this.nitro=Math.min(1,this.nitro+this.gain),this.dscore+=e*j*60}return l<1&&this.brk>0&&l<-.3?this.gear=0:(this.gear===0&&(this.gear=1),vo(y,this.gear)>8450&&this.gear<7?this.gear++:this.gear>1&&y<oh[this.gear-1]*.7&&this.gear--),Z}reset(){let e=this.loc.s,t=this.prog,n=this.t.at(e,Le(this.loc.d,-3,3),{});this.x=n.x,this.z=n.z,this.h=Math.atan2(n.tx,n.tz),this.vx=n.tx*8,this.vz=n.tz*8,this.r=0,this.drift=0,this.loc=this.t.locate(n.x,n.z),this.lastS=this.loc.s,this.prog=t,this.ghost=2}},xo=[{k:"latwy",n:"\u0141atwy",o:"Spokojne tempo, hamuj\u0105 wcze\u015Bnie i zostawiaj\u0105 miejsce",cor:[.875,.77],look:6,band:[-.09,0],see:20,side:2.8,nit:0,err:5,gas:.8,shy:1},{k:"sredni",n:"\u015Aredni",o:"R\xF3wna walka, czasem pope\u0142niaj\u0105 b\u0142\u0105d",cor:[.96,.835],look:3,band:[-.045,.02],see:27,side:3.6,nit:.006,err:2,gas:.95,shy:0},{k:"trudny",n:"Trudny",o:"Jad\u0105 na granicy przyczepno\u015Bci, atakuj\u0105 i u\u017Cywaj\u0105 nitro",cor:[.98,.895],look:1,band:[0,0],see:36,side:4.6,nit:.011,err:.4,gas:1,shy:0}],rh=class{constructor(e,t,n,s){this.t=e,this.i=n,this.u=n/(s-1),this.q={},this.m=t,this.level(1)}level(e){this.L=xo[e],this.sk=ut(this.L.cor[0],this.L.cor[1],this.u)+this.i%3*.005}place(e,t){return this.prog=e,this.d=t,this.dv=0,this.v=0,this.off=t,this.brk=0,this.spin=0,this.hd=0,this.bump=0,this.yaw=0,this.pd=1e9,this.cd=0,this.fin=0,this.nit=this.L.nit?.35:0,this.nOn=!1,this.er=0,this.erT=5+Math.random()*40,this.upd(0),this}step(e,t,n,s,r){let o=this.t,a=o.N,l=this.L,c=this.m,h=(this.prog%o.L+o.L)%o.L,u=Math.floor(h/o.ds)%a;t&&(this.erT-=e,this.erT<0&&(this.erT=(.5+Math.random())*60/l.err,this.er=.9)),this.er=Math.max(0,this.er-e);let f=r[(u+l.look)%a]*this.sk,d=s.prog-this.prog;f*=1+Le(d/420,l.band[0],l.band[1]),this.bump=Math.max(0,this.bump-e),this.bump>0&&(f*=.82),this.er>0&&(f*=.88),t&&(this.nit=Math.min(1,this.nit+l.nit*e));let m=r[u]>c.top*.93&&r[(u+30)%a]>c.top*.8;this.nOn=t&&this.v>16&&m&&(this.nOn?this.nit>.01:this.nit>.3),this.nOn&&(this.nit=Math.max(0,this.nit-e*.215),f=c.top*1.13);let v=o.line[(u+5)%a]*.86+Math.sin(this.i*2.4)*.6+(this.er>0?-Math.sign(o.line[u]||1)*1.6:0),p=99;for(let M of n){if(M===this)continue;let I=M.prog-this.prog,A=l.shy&&M.c===s;if(I>0&&I<l.see&&Math.abs(M.d-this.d)<2.3){if(M.v<this.v+3||I<9){let z=Math.abs(this.d-M.d)>.8?Math.sign(this.d-M.d):M.d>0?-1:1,U=M.d+z*2.9;Math.abs(U)>o.W-1.25&&(U=M.d-z*2.9),(!A||I<7)&&(v=ut(v,U,Lt(l.see,7,I)));let B=A?14:8.5;I<B&&Math.abs(M.d-this.d)<1.9&&(p=Math.min(p,M.v-(B-I)*.7))}}else Math.abs(I)<=6&&Math.abs(M.d-this.d)<(l.shy?3.4:2.9)&&(v=M.d+Math.sign(this.d-M.d||1)*(l.shy?3.5:3))}v=Le(v,-o.W+1.25,o.W-1.25),f=Math.min(f,Math.max(p,4));let g=this.nOn?1.62:1,y=c.top*(this.nOn?1.13:1),_=this.v,b=l.gas*Math.min(c.acc*g,c.pow*g/Math.max(_,6))*Le((y-_)/7,0,1)-9e-4*_*_*(this.nOn?.6:1)-.25,w=t?f>_?b*(_<f-1?1:.4):-Math.min(c.brake,(_-f)*4):-_*3;this.brk=Nn(this.brk,w<-3.5?1:0,14,e),this.v=Math.max(0,this.v+w*e),this.dv=Nn(this.dv,Le((v-this.d)*1.4,-l.side,l.side)*Le(this.v/16,0,1),4.5,e),this.d+=this.dv*e;let S=o.W+1;Math.abs(this.d)>S&&(this.d=Math.sign(this.d)*S,this.dv*=-.3);let x=o.smK[u];this.prog+=this.v*e/(1-Le(x*this.d,-.3,.3)),this.spin+=this.v*e/.384,this.hd=Nn(this.hd,Math.atan2(this.dv,Math.max(this.v,7)),9,e),this.yaw=Nn(this.yaw,0,3,e),this.ax=w,this.upd(e)}upd(){let e=this.t.at(this.prog,this.d,this.q);this.x=e.x,this.z=e.z,this.h=Math.atan2(e.tx,e.tz)+this.hd+this.yaw,this.y=e.y,this.ty=e.ty,this.k=e.k,this.vx=e.tx*this.v+e.tz*this.dv,this.vz=e.tz*this.v-e.tx*this.dv}};function Zm(i,e){if(i.ghost>0)return null;let t=e.x-i.x,n=e.z-i.z;if(t*t+n*n>30)return null;let s=null;for(let f of[1.12,0,-1.12])for(let d of[1.12,0,-1.12]){let m=i.x+Math.sin(i.h)*f*1.12,v=i.z+Math.cos(i.h)*f*1.12,p=e.x+Math.sin(e.h)*d*1.12,g=e.z+Math.cos(e.h)*d*1.12,y=p-m,_=g-v,b=Math.hypot(y,_);b<2.06&&(!s||b<s.d)&&(s={d:b,nx:y/(b||1),nz:_/(b||1),x:(m+p)/2,z:(v+g)/2})}if(!s)return null;let{nx:r,nz:o,d:a}=s,l=2.06-a;i.x-=r*l*.6,i.z-=o*l*.6;let c=r*e.q.tz-o*e.q.tx,h=r*e.q.tx+o*e.q.tz;e.d+=c*l*.5;let u=(i.vx-e.vx)*r+(i.vz-e.vz)*o;if(u>0){let f=u*.62;i.vx-=r*f,i.vz-=o*f;let d=1-Le(u/26,0,.35);return i.vx*=d,i.vz*=d,e.v=Math.max(0,e.v+h*f*.8),e.dv+=c*f*.9,e.yaw+=Le(c*h*-u*.03,-.25,.25),e.bump=.9,u>1.2&&(i.shake=Math.max(i.shake,Le(u/12,.12,1)),i.hitT=0),{type:"car",v:Le(u/13,0,1),x:s.x,z:s.z,rv:u}}return{type:"touch",v:0,rv:0,x:s.x,z:s.z}}var $e=i=>document.getElementById(i),Dn=(i=0,e=0,t=0)=>new G(i,e,t),S2=new URL(import.meta.url).search,Di=3,Hs=12,Qi=i=>i==null||!isFinite(i)?"\u2013":Math.floor(i/60)+":"+(i%60).toFixed(3).padStart(6,"0"),Mn={get(i,e){try{return JSON.parse(localStorage.getItem("petla_"+i))??e}catch{return e}},set(i,e){try{localStorage.setItem("petla_"+i,JSON.stringify(e))}catch{}}},Ua=matchMedia("(pointer:coarse)").matches||navigator.maxTouchPoints>1&&/iPhone|iPad|Android/i.test(navigator.userAgent),wt,ks,fn=new ih;try{wt=new zc({canvas:$e("c"),antialias:!1,alpha:!1,powerPreference:"high-performance",stencil:!1})}catch(i){throw $e("err").hidden=!1,$e("errT").textContent="Ta przegl\u0105darka nie obs\u0142uguje WebGL 2. Zaktualizuj j\u0105 albo w\u0142\u0105cz przyspieszenie sprz\u0119towe.",i}wt.shadowMap.enabled=!0;wt.shadowMap.type=Ls;wt.toneMapping=xi;wt.autoClear=!0;wt.info.autoReset=!1;We.uNoise.value=vm();ks=new Qc(wt);var Bs=(()=>{let i=wt.getContext(),e=i.getExtension("WEBGL_debug_renderer_info");return e?String(i.getParameter(e.UNMASKED_RENDERER_WEBGL)):""})();function w2(){let i=navigator.deviceMemory||4,e=navigator.hardwareConcurrency||4;return Ua?/Apple/.test(Bs)||/Adreno \(TM\) [78]\d\d|Mali-G7[1-9]|Immortalis|Xclipse/.test(Bs)?1:0:/RTX|RX (6|7|9)\d{3}|Apple M[2-9]|Arc/i.test(Bs)?3:/GTX 1[0-6]|GTX 9[78]|RX 5|Apple/i.test(Bs)?2:/SwiftShader|llvmpipe|Basic Render/i.test(Bs)?0:/Intel|MX\d|GT \d|Radeon\(TM\) Graphics|Vega/i.test(Bs)?e>=8&&/Iris|Xe|Vega|Radeon/i.test(Bs)?1:0:i>=8&&e>=8?2:1}var Be={mode:Mn.get("mode","zloto"),color:Mn.get("color",0),q:Mn.get("q",null)??w2(),auto:Mn.get("auto",!0),snd:Mn.get("snd",!0),vE:Mn.get("vE",80),vR:Mn.get("vR",70),neon:Mn.get("neon",!0),fps:Mn.get("fps",!1),lv:Le(Mn.get("lv",1)|0,0,2),tilt:!1,cam:0,state:"menu"};Be.mode==="rajd"&&(Be.mode="zachod");Fs[Be.mode]||(Be.mode="zloto");var ue=null,$m=0,Mi=1,Gs={w:0,h:0};async function E2(i,e=()=>{}){let t=++$m;fo.cv=[];let n=Fs[i],s=Hc[Be.q],r=new Ri,o=async w=>{if(e(w),await new Promise(S=>setTimeout(S,0)),t!==$m){let S=new Error("przerwano");throw S.abort=!0,S}};await o(.05);let a=new Gc(n.track);await o(.12),We.uWet.value=n.wet,We.uRain.value=n.rain,We.uNight.value=n.night,We.uSunDir.value.copy(n.sun).normalize(),We.uSunCol.value.setRGB(...n.lightC).multiplyScalar(n.lightI),We.uFogCol.value.setRGB(...n.fogC),We.uFogSun.value.setRGB(...n.fogS),We.uFogP.value.set(...n.fog),We.uCloud.value.set(n.cloud[0],n.cloud[1],.13,.41),We.uAmb.value.setRGB(...n.amb),Zu.lvl=s.lvl,Wm(s),wt.shadowMap.type=s.lvl>1?su:Ls,We.uCov.value.set(...n.cl.off,...n.cl.cov);let l=new Wc(wt,s,n);if(await l.cl.full(async w=>o(.12+.13*w)),await o(.25),l.u.uGain.value=n.gain,l.u.uSunDisk.value=n.disk,l.u.uGround.value.setRGB(...n.ground),r.add(l.mesh),n.night){let w=ri(4),S=(x,M,I,A,z,U)=>{let B=new et(new $t(M,I),new Vt({color:new Ve(...x),side:2}));B.position.set(A,z,U),B.lookAt(0,0,0),l.envScene.add(B)};for(let x=0;x<9;x++)for(let M of[-1,1]){S([9,6.2,3.4],1.6,.5,M*7,8,-40+x*10);let I=w();S(I<.4?[2.6,.25,1.1]:I<.7?[.25,1.6,2.6]:[2.4,1.3,.5],4+w()*5,1.2+w()*2,M*(15+w()*4),3+w()*8,-44+x*11)}}r.environment=l.env(wt),r.environmentIntensity=n.envI,await _m(a,n.track,r,s),await o(.45);let c=await Cm(a,n.track,r,s);await o(.7);let h=new lr(new Ve(...n.lightC),n.lightI);h.castShadow=s.lvl>1||!(n.night||n.rain);let u=s.shR;Object.assign(h.shadow.camera,{left:-u,right:u,top:u,bottom:-u,near:10,far:460}),h.shadow.mapSize.set(s.shadow,s.shadow),h.shadow.bias=s.lvl>1?-2e-4:-7e-4,h.shadow.normalBias=.035,h.shadow.radius=s.lvl>1?1/(2*u):1.6,h.layers.enable(1),h.layers.enable(2),r.add(h,h.target);let f=null;n.spot&&(f=new ar(16773596,n.spot,110,.46,.85,.8),f.layers.enable(1),f.layers.enable(2),r.add(f,f.target));let d=await km(r,s,null,Hs-1);await o(.85);let m=await Gm(s);m.cab.uCab.value.setRGB(...n.cab[0]),m.cab.uCab2.value.setRGB(...n.cab[1]),m.root.matrixAutoUpdate=!1,m.root.visible=!1,r.add(m.root),d.uHead.value=n.lights*4.2+.8,d.uTail.value=.25+n.lights*1.5;let v=new th(r,s,{rain:n.rain,trails:n.trails,beams:n.beams,lights:n.lights},c.glowT);if(c.flood){c.flood.color.setRGB(...n.flood),c.floodGlow.material.uniforms.k={value:1},c.floodGlow.scale.setScalar(1),c.floodGlow.visible=n.floodG>.02;let w=c.floodGlow.geometry.attributes.aC;for(let S=0;S<w.array.length;S++)w.array[S]*=n.floodG}let p=new ln(55,1,.3,4200),g=new ln,y=new ln(34,3,.5,900);g.layers.set(1),y.layers.set(2);let _={cvT:fo.cv,modeKey:i,mode:n,Q:s,qi:Be.q,scene:r,track:a,sky:l,light:h,spot:f,cars:d,cock:m,fx:v,sc:c,cam:p,rcam:g,mcam:y};_.mrt=new Zt(s.lvl>1?384:192,s.lvl>1?256:128,{type:Kt}),m.mirrorMat.map=_.mrt.texture,n.wet?(_.rrt=new Zt(16,16,{type:Kt,samples:s.lvl>2?4:0}),We.uRefl.value=_.rrt.texture,We.uReflOn.value=1,_.wetOn=1):(We.uReflOn.value=0,We.uRefl.value=We.uNoise.value),s.lvl>1&&(_.probe=new eh(wt,s)),We.uProbe.value=_.probe?.rt.texture||r.environment;let b=a.speedProfile(...n.prof);_.prof=b,_.player=new sh(a,n.phys),_.riv=[];for(let w=0;w<Hs-1;w++)_.riv.push(new rh(a,n.phys,w,Hs-1));_.pc=Nf({num:0,liv:0,isP:!0}),_.pc.color.setHex(Ia[Be.color].c),_.rc=_.riv.map((w,S)=>{let x=Nf({num:S+1,liv:d.RIV[S][1],body:S%2?0:1});return x.color.setHex(d.RIV[S][0]),x}),_.minimap=(()=>{let w=1e9,S=-1e9,x=1e9,M=-1e9,I=[];for(let z=0;z<a.N;z+=5){let U=a.x[z],B=a.z[z];I.push([U,B]),w=Math.min(w,U),S=Math.max(S,U),x=Math.min(x,B),M=Math.max(M,B)}let A=Math.max(S-w,M-x);return{pts:I,cx:(w+S)/2,cz:(x+M)/2,sp:A}})(),await o(.88);{let w=new Zt(4,4,{type:Kt,samples:s.msaa}),S=x=>{wt.setRenderTarget(w);let M=wt.compileAsync(r,x);return wt.setRenderTarget(null),M};m.root.visible=!0;try{await S(p)}catch{}m.root.visible=!1,w.dispose()}return _.wip=new Yc,r.add(_.wip.m,_.wip.cowl),await o(.96),ue&&T2(ue),ue=_,_.pc.color.setHex(Ia[Be.color].c),_o(!0),qf(),hh(0),p.position.set(0,3,-10),e(1),_}function T2(i){for(let e of i.cvT)e.dispose();for(let e of fo.file)e.dispose();i.scene.traverse(e=>{if(e.geometry?.dispose(),e.material)for(let t of[].concat(e.material)){for(let n in t)t[n]?.isTexture&&t[n].dispose();t.dispose()}e.shadow?.map&&e.shadow.dispose?.(),e.isInstancedMesh&&e.dispose()}),i.mrt.dispose(),i.rrt?.dispose(),i.probe?.dispose(),i.sky.rt?.dispose(),i.sky.cl.dispose()}var Ne={};function qf(){if(ue.pc)for(let e of[ue.pc,...ue.rc])e.dirt=.06,e.heat=0;let i=ue.track.L;for(let e of ue.riv)e.level(Be.lv);Ne.lv=Be.lv,ue.riv.forEach((e,t)=>e.place(i-4.6-t*8,(t%2?-2.6:2.6)*(ue.track.W/6.6))),ue.player.place(i-4.6-(Hs-1)*8,-2.6*(ue.track.W/6.6));for(let e of ue.riv)e.prog-=i;ue.player.prog-=i,Object.assign(Ne,{t:0,lapT:0,lap:1,best:null,last:null,pts:0,cd:null,go:!1,done:!1,res:null,passed:ue.riv.map(()=>-99),ahead:ue.riv.map(()=>!0),clean:9,ovt:0,cleanOvt:0,walls:0,hits:0,nitroOvt:0,nitroDrift:0,maxLap:0,drAcc:0,laps:[],delta:null,fin:[]}),Ne.pl=null}function _o(i){let e=innerWidth,t=innerHeight,n=Hc[ue?ue.qi:Be.q],s=Math.min(devicePixelRatio||1,n.dpr||2),r=n.scale*Mi*(n.lvl===1&&ue?.mode.wet?.98:1),o=e*s*r,a=t*s*r,l=Math.min(1,Math.sqrt(n.maxPx/(o*a)));o=Math.round(o*l),a=Math.round(a*l),!(!i&&o===Gs.w&&a===Gs.h)&&(Gs={w:o,h:a,cw:e,ch:t},wt.setPixelRatio(1),n.lvl===0?wt.setSize(o,a,!1):wt.setSize(Math.round(e*s),Math.round(t*s),!1),ks.setup(o,a,n),We.uRes.value.set(o,a),ue&&(ue.cam.aspect=e/t,ue.cam.updateProjectionMatrix(),ue.rrt&&ue.rrt.setSize(Math.round(o*n.refl),Math.round(a*n.refl))))}addEventListener("resize",()=>_o(!1));var Zn={},Ji={steer:0,gas:0,brake:0,nitro:!1,analog:!1},vs={L:0,R:0,G:0,B:0,N:0},Oa={v:0,on:!1};addEventListener("keydown",i=>{i.target.tagName==="INPUT"&&i.code!=="Escape"||(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(i.code)&&Be.state!=="menu"&&i.preventDefault(),!i.repeat&&(Zn[i.code]=1,Be.state==="race"?(i.code==="KeyC"&&Yf(),i.code==="KeyR"&&Ne.go&&!Ne.done&&ue.player.reset(),(i.code==="Escape"||i.code==="KeyP")&&bo(!0)):Be.state==="pause"&&i.code==="Escape"&&bo(!1)))});addEventListener("keyup",i=>{Zn[i.code]=0});addEventListener("blur",()=>{for(let i in Zn)Zn[i]=0;Be.state==="race"&&!At.on&&bo(!0)});document.addEventListener("visibilitychange",()=>{document.hidden&&Be.state==="race"&&!At.on&&bo(!0)});for(let i of["L","R","G","B","N"]){let e=$e("t"+i),t=n=>s=>{if(s.preventDefault(),n)try{e.setPointerCapture(s.pointerId)}catch{}vs[i]=n,e.classList.toggle("on",!!n)};e.addEventListener("pointerdown",t(1));for(let n of["pointerup","pointercancel","lostpointercapture"])e.addEventListener(n,t(0));e.addEventListener("contextmenu",n=>n.preventDefault())}function c0(i,e,t){let n;Math.abs(i)>90&&t%180!==0&&(i=Math.sign(i)*180-i);let s=(t%360+360)%360;s===90?n=i:s===270?n=-i:s===180?n=-e:n=e;let r=2.5,o=Math.abs(n)<r?0:(n-Math.sign(n)*r)/24;return Le(-o,-1,1)}function Jm(i){i.beta!=null&&(Oa.on=!0,Oa.v=c0(i.beta,i.gamma,screen.orientation?.angle??window.orientation??90))}async function A2(i){if(removeEventListener("deviceorientation",Jm),Oa.on=!1,Be.tilt=!1,document.body.classList.remove("tilt"),!i)return!0;try{if(!window.isSecureContext)throw new Error("https");let e=window.DeviceOrientationEvent;if(!e)throw new Error("brak");if(typeof e.requestPermission=="function"&&await e.requestPermission()!=="granted")throw new Error("odmowa");return addEventListener("deviceorientation",Jm),Be.tilt=!0,document.body.classList.add("tilt"),!0}catch(e){return $e("oTilt").checked=!1,yr(e.message==="https"?"Przechylanie dzia\u0142a tylko przez bezpieczne po\u0142\u0105czenie (https)":e.message==="odmowa"?"Brak zgody na czujnik ruchu":"Ten telefon nie udost\u0119pnia czujnika ruchu",!0),!1}}function R2(){let i=Zn.ArrowLeft||Zn.KeyA||vs.L,e=Zn.ArrowRight||Zn.KeyD||vs.R;Ji.analog=!1,Ji.steer=(i?1:0)-(e?1:0),Be.tilt&&Oa.on&&!Ji.steer&&(Ji.steer=Oa.v,Ji.analog=!0),Ji.gas=Zn.ArrowUp||Zn.KeyW||vs.G?1:0,Ji.brake=Zn.ArrowDown||Zn.KeyS||vs.B?1:0,Ji.nitro=!!(Zn.Space||vs.N)}function C2(i,e=.93){let t=ue.track,n=9+i.v*.42,s=t.at(i.loc.s+n,0,{}),r=s.line*.9,o=1e9,a=99,l=ue.riv.filter(v=>{let p=v.prog-i.prog;return p>-6&&p<32});if(l.length){let v=r;for(let p=-t.W+1.3;p<=t.W-1.3;p+=.6){let g=Math.abs(p-v)*.12+Math.abs(p-i.loc.d)*.22;for(let y of l){let _=y.prog-i.prog,b=3-Math.abs(y.d-p);b>0&&(g+=b*(_<7?3:1.6*(1-_/40))),_<6&&(y.d-i.loc.d)*(y.d-p)<0&&(g+=8)}g<o&&(o=g,r=p)}for(let p of l){let g=p.prog-i.prog;g>3&&g<12&&Math.abs(p.d-i.loc.d)<2.2&&(a=Math.min(a,p.v+(g-6)*.8))}}r=Le(r,-t.W+1.3,t.W-1.3);let c=s.x+s.tz*r,h=s.z-s.tx*r,u=Math.atan2(c-i.x,h-i.z)-i.h;for(;u>Math.PI;)u-=6.28318;for(;u<-Math.PI;)u+=6.28318;let f=Math.min(a,ue.prof[(i.loc.i+3)%t.N]*e),d=2*Math.sin(u)/n,m=Math.min(1/ut(6.2,13,Le(i.v/60,0,1)),ue.mode.phys.grip*1.1/Math.max(i.v*i.v,18));return{steer:Le(d/m,-1,1),gas:i.v<f?1:0,brake:i.v>f+1.2?Le((i.v-f)/5,.2,1):0,nitro:i.nitro>.6&&Math.abs(s.k)<.002||i.nOn&&i.nitro>.05&&Math.abs(s.k)<.004,analog:!0}}var At={on:!1,auto:!1,speed:1,log:[]},Fa=0;function yr(i,e){let t=$e("msg");if(e){let n=$e("colN");n.textContent=i;return}t.textContent=i,t.classList.add("s"),Fa=1.6}function h0(){let i=1,e=ue.player.prog;for(let t of ue.riv)(t.prog>e||t.fin&&!Ne.done)&&(i+=t.prog>e||t.fin?1:0);return i}function Gf(i){let e=ue.player,t=ue.mode,n=Be.state==="race";if(n&&Ne.cd!=null){let h=Math.ceil(Ne.cd);Ne.cd-=i;let u=Math.ceil(Ne.cd);u!==h&&(u>0&&u<=3?(jm(String(u)),fn.beep(440)):u===0&&(jm("START!"),fn.beep(880,.5),Ne.go=!0,Ne.cd=null)),ue.sc.startLights.forEach((d,m)=>d.color.setRGB(Ne.go?.04:(Ne.cd??0)<4-m*.62?11:.1,Ne.go?7:.01,Ne.go?.6:.01))}let s=n?Ne.go:!0,r=!n||Ne.done||At.auto;(!n||Be.state==="race")&&R2();let o=r?C2(e,n?At.auto&&!Ne.done?At.skill||1:.72:.8):Ji;At.nit&&(o.nitro=!0),At.brk&&(o.brake=1,o.gas=0),e.ghost>0&&(e.ghost-=i);let a=e.nitro,l=e.step(i,o,s);Ne.nitroDrift+=e.gain,e.hitR=(e.hitR??9)+i;let c=[e,...ue.riv].map(h=>({prog:h.prog,d:h.loc?h.loc.d:h.d,v:h.v,c:h}));for(let h=0;h<ue.riv.length;h++){let u=c[h+1];ue.riv[h].step(i,s,c.filter(f=>f!==u),e,ue.prof)}l&&(Ne.walls++,e.hitR=0,fn.hit(l.v),Qm(l));for(let h=0;h<ue.riv.length;h++){let u=Zm(e,ue.riv[h]);u&&u.rv>1&&(e.hitR>.5&&Ne.hits++,e.hitR=0,fn.hit(u.v*.8+.1),Qm(u))}if(!(!n||!Ne.go)){if(!Ne.done){Ne.t+=i,Ne.lapT+=i;let h=ue.track.L,u=Math.floor(e.prog/h)+1;if(u>Ne.maxLap){if(Ne.maxLap>0){Ne.last=Ne.lapT,Ne.laps.push(Ne.lapT);let d=Ne.best==null||Ne.lapT<Ne.best;d&&(Ne.best=Ne.lapT),yr(d&&Ne.laps.length>1?"Najlepsze okr\u0105\u017Cenie "+Qi(Ne.last):"Okr\u0105\u017Cenie "+Qi(Ne.last)),Ne.lapT=0}if(Ne.maxLap=u,Ne.lap=Math.min(u,Di),u===Di&&yr("Ostatnie okr\u0105\u017Cenie"),u>Di)return P2()}if(ue.riv.forEach((d,m)=>{let v=e.prog-d.prog;if(Ne.ahead[m]&&v>4.5){if(Ne.ahead[m]=!1,Ne.t-Ne.passed[m]>9&&Ne.t>1.5)if(Ne.passed[m]=Ne.t,Ne.ovt++,e.hitR>2.2){Ne.cleanOvt++,Ne.pts+=150;let p=e.nitro;e.nitro=Math.min(1,e.nitro+.24),Ne.nitroOvt+=e.nitro-p,yr("Czyste wyprzedzenie +150"),fn.beep(990,.12,.12)}else Ne.pts+=60,yr("Wyprzedzenie +60")}else!Ne.ahead[m]&&v<-4.5&&(Ne.ahead[m]=!0)}),e.gain>0)Ne.drAcc+=i;else if(Ne.drAcc>0){if(Ne.drAcc>.7){let d=Math.round(Ne.drAcc*40);Ne.pts+=d,Fa<.3&&yr("Po\u015Blizg +"+d)}Ne.drAcc=0}let f=null;for(let d of ue.riv){let m=d.prog-e.prog;m>0&&(!f||m<f.g)&&(f={g:m,r:d})}Ne.gap=f?f.g/Math.max(e.v,12):null}ue.riv.forEach((h,u)=>{!h.fin&&h.prog>=Di*ue.track.L&&(h.fin=Ne.t)})}}function P2(){Ne.done=!0;let i=1+ue.riv.filter(s=>s.fin).length;Ne.pos=i,Ne.pts+=Math.max(0,Hs-i)*50,Ne.lap=Di;let e=ue.track.L,t=ue.riv.map((s,r)=>({n:"Rywal nr "+[27,8,14,33,46,5,62,19,88,21,75,9][r+1],t:s.fin||Ne.t+Math.max(.05,(Di*e-s.prog)/Math.max(30,e/(Ne.t/Di)))}));t.push({n:"Ty",t:Ne.t,me:1}),t.sort((s,r)=>s.t-r.t),Ne.res=t,At.log.push({mode:ue.modeKey,lv:xo[Ne.lv].k,gap1:t[0].me?+(t[1].t-Ne.t).toFixed(2):+(t[0].t-Ne.t).toFixed(2),pos:i,t:Ne.t,best:Ne.best,laps:Ne.laps,pts:Ne.pts,ovt:Ne.ovt,clean:Ne.cleanOvt,walls:Ne.walls,hits:Ne.hits,nitroOvt:Ne.nitroOvt,nitroDrift:Ne.nitroDrift}),fn.beep(660,.2),setTimeout(()=>fn.beep(990,.4),180),setTimeout(()=>{if(!(Be.state!=="race"||!Ne.done)){$e("fH").textContent=i===1?"Zwyci\u0119stwo":i<=3?"Podium":"Meta",$e("fP").textContent=i+"/"+Hs,$e("fV").textContent=Fs[ue.modeKey].n+", rywale: "+xo[Ne.lv].n.toLowerCase(),$e("fT").textContent=Qi(Ne.t),$e("fB").textContent=Qi(Ne.best),$e("fS").textContent=Ne.pts,$e("fL").innerHTML="";for(let s of t){let r=document.createElement("li");r.textContent=s.n+"  "+Qi(s.t),s.me&&(r.className="me"),$e("fL").append(r)}$e("fin").hidden=!1,$e("hud").hidden=!0,$e("touch").hidden=!0,$e("fRe").focus({preventScroll:!0})}},At.on?300:1700)}function jm(i){let e=$e("count");e.textContent=i,e.style.fontSize=i.length>2?"clamp(60px,20vh,170px)":"",e.classList.remove("a"),e.offsetWidth,e.classList.add("a")}function Qm(i){let e=ue.track.y[ue.player.loc.i]+.45,t=Math.round(6+i.v*26);for(let n=0;n<t;n++)ue.fx.spawn(i.x,e+Math.random()*.4,i.z,ue.player.vx*.6+(Math.random()-.5)*9,1+Math.random()*4,ue.player.vz*.6+(Math.random()-.5)*9,.03+Math.random()*.03,0,.35+Math.random()*.5,7,3.6,1.1,1,2,9,.6);if(i.v>.25)for(let n=0;n<5;n++)ue.fx.spawn(i.x,e,i.z,ue.player.vx*.4,1,ue.player.vz*.4,.8,1.6,.9,.32,.3,.28,.32)}var Vf=new cn,e0=new Cn,ft=Dn(),I2=Dn(1,1,1);function t0(i,e,t,n,s,r){let o=r?Le(e.ax*.0024,-.034,.026):Le((e.ax||0)*.0018,-.02,.018),a=r?Le(e.alat*.0021,-.042,.042):Le(e.v*e.v*(e.k||0)*.0021,-.04,.04);e0.set(-Math.atan(n)-o,e.h,-a*-1*-1,"YXZ"),Vf.setFromEuler(e0);let l=r?e.rough*(Math.random()-.5)*.035:0;ft.set(e.x,t+l,e.z),i.mat.compose(ft,Vf,I2),i.spin=e.spin%6.28318,i.v=e.v,i.s=e.prog,i.brake=r?e.brk>.1?1:0:e.brk>.4?1:0;let c=(r?e.brk>.45:e.brk>.25)&&e.v>16;i.heat=Nn(i.heat,c?1:0,c?1.3:.42,s),i.dirt=Le(i.dirt+s*(r&&e.off?.055:.0038)*Le(e.v/40,0,1),0,1),i.steer=r?e.st*ut(.42,.14,Le(e.v/60,0,1)):Le((e.k||0)*3.2,-.3,.3);for(let h=0;h<4;h++){let u=Lf[h],f=Le(e.v/45,0,1)*(.0035+(r?e.rough*.016:.002)),d=Math.sin(e.spin*(1.3+.21*h)+h*2.1)*f+Math.sin(e.spin*3.7+h)*f*.5;i.susp[h]=Le(u[0]*a-u[2]*o+d,-.055,.055)}}function hh(i){let e=ue.player,n=ue.track.at(e.loc.s,0,{});e.y=n.y;let s=Math.cos(e.h-Math.atan2(n.tx,n.tz));e.slo=n.ty*s,t0(ue.pc,e,e.y,n.ty*s,i,!0),ue.riv.forEach((r,o)=>t0(ue.rc[o],r,r.y,r.ty,i,!1))}var vr={free:1150,riv:[]},yt={pos:Dn(),look:Dn(),h:0,fov:60,init:!1,t:0,sx:0};function u0(i){let e=ue.player,t=ue.cam,n=Be.state==="menu",s=Le(e.v/80,0,1.1),r=!n&&!Ne.done&&Be.cam===2,o=!n&&!Ne.done&&Be.cam===1,a=.3,l,c=ue.pc.mat,h=e.shake,u=Math.random()-.5,f=Math.random()-.5,d=s*s*.006+e.rough*.018+(e.nOn?.006:0)+h*.08;if(At.shot){let v=At.shot;ft.set(...v.p).applyMatrix4(c),t.position.copy(ft),t.up.set(0,1,0),ft.set(...v.l).applyMatrix4(c),t.lookAt(ft),l=v.f,yt.init=!1}else if(r)a=.045,ft.set(.36+Le(e.alat*-.0011,-.03,.03),.965+f*d*.35,-.1+Le(-e.ax*.0016,-.02,.028)).applyMatrix4(c),t.position.copy(ft),yt.sx=Nn(yt.sx,e.st*.1,4,i),ft.set(.36+yt.sx*10+u*d*2,.965-.165*10*1+f*d*2+0,-.1+10).applyMatrix4(c),t.up.set(0,1,0).applyQuaternion(Vf.setFromRotationMatrix(c)),t.lookAt(ft),l=t.aspect>1.9?52:58,l+=s*3+(e.nOn?3:0);else if(o)a=.12,ft.set(0,1.02+f*d*.5,1.5).applyMatrix4(c),t.position.copy(ft),ft.set(yt.sx*10+u*d*2,1.02-.85+f*d*2,11.5).applyMatrix4(c),yt.sx=Nn(yt.sx,e.st*.06,4,i),t.up.set(0,1,0),t.lookAt(ft),l=56+s*9+(e.nOn?6:0);else if(n){yt.t+=i;let v=Math.floor(yt.t/10),p=yt.t%10/10,g=innerWidth>820;(yt.sh!==v||yt.sw!==ue)&&(yt.sh=v,yt.sw=ue,ue.cutN=3,F2(v));let y=yt.sd,_=y*ut(.62,.98,p)+Math.sin(yt.t*.31)*.02,b=ut(8.3,7.2,p);ft.set(Math.sin(_)*b+u*.012,.4+.1*p+f*.01+.02*Math.sin(yt.t*2.3),Math.cos(_)*b).applyMatrix4(c);let w=ue.track.locate(ft.x,ft.z,e.loc.i),S=(w.d>0?ue.track.bl:ue.track.br)[w.i]+ue.track.W-.45;if(Math.abs(w.d)>S){let M=Math.abs(w.d)-S,I=Math.sign(w.d);ft.x-=ue.track.tz[w.i]*I*M,ft.z+=ue.track.tx[w.i]*I*M}ft.y=Math.max(ft.y,ue.track.y[w.i]+.3),t.position.copy(ft),t.up.set(0,1,0),ft.set(0,.58,.15).applyMatrix4(c);let x=Dn(t.position.z-ft.z,0,-(t.position.x-ft.x)).normalize();ft.addScaledVector(x,g?-1.62:-1.3),t.lookAt(ft),t.rotateZ(y*.03),l=g?37:40,yt.init=!1}else if(Ne.done){yt.t+=i;let v=2.5+yt.t*.16;ft.set(Math.sin(v)*6.4,1.35,Math.cos(v)*6.4).applyMatrix4(c),t.position.copy(ft),t.up.set(0,1,0),ft.set(0,.6,0).applyMatrix4(c),t.lookAt(ft),l=48,yt.init=!1}else{let v=e.v>6?Math.atan2(e.vx,e.vz):e.h,p=e.h+Le(n0(v,e.h),-.5,.5)*.55;yt.init||(yt.h=p,yt.init=!0,yt.d=5.4),yt.h+=n0(p,yt.h)*(1-Math.exp(-7.5*i)),yt.d=Nn(yt.d,5.15+s*.75+(e.nOn?.75:0)-Le(-e.ax*.02,0,.35),4,i);let g=Math.sin(yt.h),y=Math.cos(yt.h),_=ue.track.at(e.loc.s-yt.d,0,{}).y;t.position.set(e.x-g*yt.d+u*d,Math.max(e.y+1.72,_+1.45)+f*d,e.z-y*yt.d);let b=ue.track.at(e.loc.s+14,0,{}).y;t.up.set(0,1,0),ft.set(e.x+g*7+u*d*2,ut(e.y,b,.6)+.78+f*d*2,e.z+y*7),t.lookAt(ft),t.rotateZ(Le(-e.alat*.0011,-.03,.03)*-1),l=52+s*13+(e.nOn?9:0);let w=ue.track.locate(t.position.x,t.position.z,e.loc.i),S=(w.d>0?ue.track.bl:ue.track.br)[w.i]+ue.track.W-.25;if(Math.abs(w.d)>S){let x=Math.abs(w.d)-S,M=Math.sign(w.d);t.position.x-=ue.track.tz[w.i]*M*x,t.position.z+=ue.track.tx[w.i]*M*x}}innerWidth/innerHeight<1&&!n&&(l*=1.2),yt.fov=Nn(yt.fov,l,yt.key===Be.cam+Be.state+Ne.done?5:99,i);let m=yt.key!==Be.cam+Be.state+Ne.done;return yt.key=Be.cam+Be.state+Ne.done,t.near=a,t.fov=yt.fov,t.updateProjectionMatrix(),t.updateMatrixWorld(!0),{inside:r,hood:o,cut:m}}var n0=(i,e)=>{let t=i-e;for(;t>Math.PI;)t-=6.28318531;for(;t<-Math.PI;)t+=6.28318531;return t},L2=0;function f0(i){let e=ue.fx,t=ue.player,n=ue.mode,s=Math.random;L2+=i;let r=[.45,.7,1,1.35][ue.qi],o=[[ue.pc,t,1]];for(let a=0;a<ue.riv.length;a++){let l=ue.riv[a];Math.abs(l.prog-t.prog)<95&&o.push([ue.rc[a],l,.45])}for(let[a,l,c]of o){let h=l.v;if(h<4)continue;let u=a.mat.elements,f=l.vx,d=l.vz;for(let m of[1,-1]){let v=u[0]*m*.95+u[8]*-1.55+u[12],p=u[2]*m*.95+u[10]*-1.55+u[14],g=u[13];if(n.wet){let y=h*.55*r*c*i*n.rain**.5;for(let _=y+s();_>=1;_--)e.spawn(v+(s()-.5)*.3,g+.18,p+(s()-.5)*.3,f*.62+(s()-.5)*2.2+u[0]*m*.9,1.1+s()*2.1*h/60,d*.62+(s()-.5)*2.2+u[2]*m*.9,.42,3+h*.03,.55+s()*.55,.74,.78,.82,(n.night?.1:.17)*Le(h/40,.2,1),0,.8,1.3);if(ue.qi>1){let _=Lt(18,62,h)*h*.42*r*c*i*n.rain**.5;for(let b=_+s();b>=1;b--)e.spawn(v+(s()-.5)*.25-u[8]*.3,g+.35,p+(s()-.5)*.25-u[10]*.3,f*.74+(s()-.5)*1.4,2.4+s()*2.6*h/60,d*.74+(s()-.5)*1.4,.3,3.6+h*.045,.75+s()*.6,.8,.84,.88,n.night?.07:.12,0,2.6,1.05)}c===1&&s()<h*r*i*(ue.qi>1?1.5:.6)&&e.spawn(v,g+.2,p,f*.55+(s()-.5)*5,1.5+s()*3,d*.55+(s()-.5)*5,.018+s()*.02,0,.6,1.1,1.15,1.2,.5,1,9.8,.3)}else if(l===t){let y=Lt(.13,.38,t.slip)+(t.brk>.6&&h>12&&t.thr<.1?.22:0)+(t.off&&!n.noDust?.5:0),_=y*30*r*i;for(let b=_+s();b>=1;b--)e.spawn(v+(s()-.5)*.3,g+.15,p+(s()-.5)*.3,f*.28+(s()-.5)*1.5,.5+s(),d*.28+(s()-.5)*1.5,.55,2.6,1.1+s()*.8,...t.off&&!n.noDust?[.4,.33,.22]:[.62,.61,.6],.26*y,0,-.25,1.4)}if(l===t){let y=t.off||n.wet?0:Lt(.12,.32,t.slip)*.75+(t.brk>.8&&h>10&&t.ax<-11?.3:0);e.skid(m,v,g,p,u[0],u[2],.13,y>.04?y:0)}}}}var Of=0,Da=0,yo=0,ah=[],zf=0,N2=new we;function D2(){let i=ue.cam,e=ue.rcam,t=ue.player,n=ue.track.at(t.loc.s+8,0,{}),s=Dn(-n.tx*n.ty,1,-n.tz*n.ty).normalize(),r=Dn(n.x,n.y+.01,n.z),o=(d,m)=>{let v=s.dot(m?ft.copy(d).sub(r):d);return d.clone().addScaledVector(s,-2*v)},a=i.matrixWorld.elements,l=o(Dn(a[12],a[13],a[14]),!0),c=o(Dn(a[0],a[1],a[2])).negate(),h=o(Dn(a[4],a[5],a[6])),u=o(Dn(a[8],a[9],a[10]));e.matrixAutoUpdate=!1,e.matrixWorldAutoUpdate=!1,e.matrixWorld.makeBasis(c,h,u).setPosition(l),e.matrixWorldInverse.copy(e.matrixWorld).invert(),e.projectionMatrix.copy(i.projectionMatrix);let f=e.projectionMatrix.elements;f[8]=-f[8],e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}function U2(i,e){let t=i.mode.wet||e?1:0;We.uWet.value=i.mode.wet||(e?.92:0),t&&!i.rrt&&(i.rrt=new Zt(Math.max(16,Math.round(Gs.w*i.Q.refl)),Math.max(16,Math.round(Gs.h*i.Q.refl)),{type:Kt,samples:i.Q.lvl>2?4:0})),We.uRefl.value=t?i.rrt.texture:We.uNoise.value,We.uReflOn.value=t,i.wetOn=t}var Wf=[[.312,1],[.155,-1],[.55,1],[.235,1]];function F2(i){let e=ue.track,[t,n]=Wf[i%Wf.length],s=t*e.L,r=e.W/6.6;ue.riv.forEach((l,c)=>l.place((s-13-c*11+e.L)%e.L,(c%2?-2.4:2.4)*r));let o=ue.player;o.place(s,0);let a=o.h;o.vx=Math.sin(a)*46,o.vz=Math.cos(a)*46,o.v=46,ue.riv.forEach(l=>{l.v=44}),yt.sd=n,hh(.001)}function d0(i,e){let t=ue,n=t.cars,s=t.player,r=t.mode,o=t.Q;yo++,n.player.begin(),n.player.push(t.pc),n.player.end(),n.near.begin(),n.far.begin(),n.near2?.begin(),n.far2?.begin(),n.cast.begin();let a=t.cam.position;t.rc.forEach(M=>{let I=M.mat.elements;(Math.hypot(I[12]-a.x,I[14]-a.z)<[24,36,75,75][o.lvl]?M.body&&n.near2||n.near:M.body&&n.far2||n.far).push(M),n.cast.push(M)});let l=n.cast.n;n.cast.push(t.pc),n.cast.end(),n.near.end(),n.far.end(),n.near2?.end(),n.far2?.end();let c=[t.pc,...t.rc];c.forEach((M,I)=>n.blob.setMatrixAt(I,M.mat)),n.blob.instanceMatrix.needsUpdate=!0;let h=n.player.parts;for(let M of["driver","suit","visor","cage","black","glass","paint","carbon","paint2","mirror","tow"])h[M]&&(h[M].visible=!e.inside&&!(e.hood&&M==="glass"));h.wiper&&(h.wiper.visible=!1),t.wip.step(i,Be.state==="race"?r.rain:0,s.v),t.wip.m.matrix.copy(t.pc.mat),t.wip.m.matrixWorldNeedsUpdate=!0,(t.wip.cowl.visible=e.inside)&&(t.wip.cowl.matrix.copy(t.pc.mat),t.wip.cowl.matrixWorldNeedsUpdate=!0),e.inside&&r.rain&&t.wip.project(t.cam,t.pc.mat);for(let M of n.player.wh)M.visible=!e.inside;n.player.bm.opacity=Lt(9,30,s.v)*.86,n.near.bm.opacity=.86,n.near2&&(n.near2.bm.opacity=.86),n.player.bl.visible=!e.inside&&s.v>8,t.cock.root.visible=e.inside,n.uCock.value=e.inside?1:0;let u=Be.state==="menu"&&!t.mode.wet;(t.menuWet||!1)!==u&&(t.menuWet=u,U2(t,u));let f=t.fx.flames(c,c.map((M,I)=>I?!!t.riv[I-1].nOn:s.nOn||u&&yt.t%10>3&&yt.t%10<7),i);We.uGlow.value.set(Be.neon?t.mode.night?.85:t.mode.wet?.7:u?1.05:.58:0,f);{let M=Math.sin(s.h),I=Math.cos(s.h),A=s.slo||0,z=t.pc.mat.elements;t.fx.neon.matrix.set(I,-M*A,M,z[12],0,1,A,s.y+.03,-M,-I*A,I,z[14],0,0,0,1)}if(t.fx.neon.matrixWorldNeedsUpdate=!0,t.fx.neon.visible=We.uGlow.value.x+f>.01,yo%8===1)for(let M of t.sc.cull)M.m.visible=(M.x-a.x)**2+(M.z-a.z)**2<M.r*M.r;let d=t.light,m=Dn(Math.sin(s.h),0,Math.cos(s.h)),v=Dn(s.x,s.y,s.z).addScaledVector(m,o.shR*(e.inside||e.hood?.75:.55)),p=r.light,g=o.shR*2/o.shadow;d.target.position.copy(v),d.position.copy(v).addScaledVector(p,230),d.updateMatrixWorld();{let M=new Ze().lookAt(d.position,d.target.position,Dn(0,1,0)),I=M.clone().invert(),A=v.clone().applyMatrix4(I);A.x=Math.round(A.x/g)*g,A.y=Math.round(A.y/g)*g,A.applyMatrix4(M),d.position.add(A).sub(v),d.target.position.copy(A)}if(d.target.updateMatrixWorld(),t.sc.nature){let M=t.cam.matrixWorld.elements,I=t.track.locate(a.x,a.z,s.loc.i),A=-(M[8]*t.track.tx[I.i]+M[10]*t.track.tz[I.i])>0;pr.uSM.value=d.castShadow&&d.shadow.map?.depthTexture||null,pr.uSMon.value=pr.uSM.value?1:0,pr.uSMm.value=d.shadow.matrix,t.sc.nature(a,I.s,A)}if(t.spot){let M=t.pc.mat;t.spot.position.set(0,.75,2.1).applyMatrix4(M),t.spot.target.position.set(0,-.35,17).applyMatrix4(M),t.spot.target.updateMatrixWorld()}if(e.inside&&(t.cock.root.matrix.copy(t.pc.mat),t.cock.root.matrixWorldNeedsUpdate=!0,t.cock.cab.uDisp.value.copy(t.cock.dispPos).applyMatrix4(t.pc.mat),t.cock.wheel.rotation.z=-s.st*ut(.95,.42,Le(s.v/60,0,1)),t.cock.draw(k2(),performance.now())),We.uCloud.value.z+=i*r.wind[0],We.uCloud.value.w+=i*r.wind[1],We.uCov.value.x+=i*r.cl.wind[0],We.uCov.value.y+=i*r.cl.wind[1],i>0&&t.sky.cl.step(),t.fx.uV&&t.fx.uV.value.set(s.vx,0,s.vz),wt.info.reset(),e.inside&&yo%o.mir===0){for(let U of n.cast.grp.children)U.count!==void 0&&U.layers.enable(2);let M=[];for(let U in n.cast.parts)M.push(n.cast.parts[U]),n.cast.parts[U].count=l;for(let U of n.cast.wh)U.count=l*4;let I=t.mcam;if(ft.set(0,1.02,-1.3).applyMatrix4(t.pc.mat),I.position.copy(ft),ft.set(0,.75,-14).applyMatrix4(t.pc.mat),I.up.set(0,1,0),I.lookAt(ft),!I.view){let U=t.mrt;I.setViewOffset(U.width*2,U.height,U.width,0,U.width,U.height)}I.updateMatrixWorld();let A=wt.shadowMap.autoUpdate;wt.shadowMap.autoUpdate=!1;let z=We.uReflOn.value;We.uReflOn.value=0,wt.setRenderTarget(t.mrt),wt.render(t.scene,I),We.uReflOn.value=z,wt.shadowMap.autoUpdate=A;for(let U of M)U.count=l+1;for(let U of n.cast.wh)U.count=(l+1)*4;for(let U of n.cast.grp.children)U.layers.disable(2)}if(t.rrt&&t.wetOn){D2();let M=wt.shadowMap.autoUpdate;wt.shadowMap.autoUpdate=!1,We.uReflOn.value=0,wt.setRenderTarget(t.rrt),wt.render(t.scene,t.rcam),wt.shadowMap.autoUpdate=M,We.uReflOn.value=1}if(t.probe){let M=ft.set(0,.75,.2).applyMatrix4(t.pc.mat).clone();O2(()=>t.probe.step(t.scene,M))}ks.hq&&ks.hq.jitter(t.cam),o.lvl===1&&t.wetOn?(wt.shadowMap.autoUpdate=!1,wt.shadowMap.needsUpdate=yo%2===0||e.cut):wt.shadowMap.autoUpdate=!0,wt.setRenderTarget(ks.rt.main),wt.render(t.scene,t.cam);let y=null;ft.copy(We.uSunDir.value).multiplyScalar(1e3).add(a).project(t.cam);let _=m.set(0,0,-1).applyQuaternion(t.cam.quaternion).dot(We.uSunDir.value),b=0,w=0;if(_>.05){y=N2.set(ft.x*.5+.5,ft.y*.5+.5);let M=Math.max(Math.abs(ft.x),Math.abs(ft.y));b=r.flare*Lt(1.55,.8,M),w=r.rays*Lt(2.4,1,M);let I=.72+.28*Math.sin(We.uTime.value*.21);b*=I*B2(y),w*=I}let S=Le(s.v/75,0,1.2),x=Le(i*60,.4,2.5);ks.render(t.cam,{hq:ks.hq&&z2(e),shutter:.72/x*(Be.state==="menu"?1.5:1),edge:(e.inside?.01:.018)*S*S+(s.nOn?.032:0),cy:.5,th:1.15,sun:y,flare:b*(e.inside?.45:1),rays:w*(e.inside?.35:1),exp0:r.exp,blS:r.bloom,sat:r.sat,con:r.con,vig:r.vig,lift:r.lift,gain:r.gainC,wip:t.wip,rm:r.rain>0&&(o.lvl>1||e.inside||e.hood||!t.warm),drp:e.inside&&r.rain?1+Le(.45+r.rain*.55,0,1):e.hood?Le(r.rain,0,1):Be.state==="race"&&t.qi>1?Le(r.rain,0,1)*.8:0,hit:Le(s.shake*.7,0,.6),dcut:e.inside?(1-t.cam.near/2.15)/(1-t.cam.near/t.cam.far):0,fade:1,spd:S+(s.nOn?.8:0),cut:e.cut||t.cutN-- >0,shp:o.lvl<2?.17:.12}),t.warm=1}function O2(i){let e=ue.cars,t=e.cast.n-1;for(let o of e.cast.grp.children)o.layers.enable(2);let n=[];for(let o in e.cast.parts)n.push(e.cast.parts[o]),e.cast.parts[o].count=t;for(let o of e.cast.wh)o.count=t*4;let s=wt.shadowMap.autoUpdate,r=We.uReflOn.value;wt.shadowMap.autoUpdate=!1,We.uReflOn.value=0,i(),We.uReflOn.value=r,wt.shadowMap.autoUpdate=s;for(let o of n)o.count=t+1;for(let o of e.cast.wh)o.count=(t+1)*4;for(let o of e.cast.grp.children)o.layers.disable(2)}var i0=Dn(),s0=Dn();function z2(i){let e=ue,t=e.mode,n=t.vol,s=e.cam.position,r=null;if(e.sc.lampP&&n.lamp){let l=Dn(0,0,-1).applyQuaternion(e.cam.quaternion);r=e.sc.lampP.map(c=>{let h=c[0]-s.x,u=c[2]-s.z;return[Math.hypot(h,u)+(h*l.x+u*l.z<-12?1e4:0),c]}).filter(c=>c[0]<170).sort((c,h)=>c[0]-h[0]).slice(0,6).map(c=>[...c[1],Lt(170,110,c[0])])}n.head&&(i0.set(0,.68,2.1).applyMatrix4(e.pc.mat),s0.set(0,-.03,1).transformDirection(e.pc.mat));let o=null,a=Be.state==="menu";return a||Ne.done?o={f:Math.max(2,Math.hypot(s.x-e.player.x,s.z-e.player.z)-1.6),a:a?.03:.034,m:a?.008:.011,n:.35}:i.inside&&e.Q.lvl>2&&(o={f:9,a:.0013,m:.0022}),{sunDir:t.light,sunK:n.sun>0?1:0,vk:[n.d,n.h,n.max,n.sun],sm:e.light.castShadow?e.light.shadow.map?.depthTexture:null,smM:e.light.shadow.matrix,hp:i0,hd:s0,hc:n.head,lamps:r,lc:n.lamp,dof:o}}var r0=1,Bw=new da;function B2(i){return r0=Nn(r0,i.x>-.1&&i.x<1.1&&i.y>-.1&&i.y<1.1?1:.6,6,.016)}function k2(){let i=ue.player,e=Ne,t=Math.abs(i.v);return{gear:i.gear===0?"W":String(i.gear),rpm:Le(vo(t,Math.max(1,i.gear))+Math.random()*40,1500,8900),kmh:Math.round(t*3.6),last:Qi(e.last),best:Qi(e.best),lap:Math.min(e.lap,Di)+"/"+Di,pos:h0()+"/"+Hs,delta:e.gap!=null?"+"+Math.min(e.gap,99).toFixed(2)+" s":"prowadzisz",oil:112+Math.round(4*Math.sin(e.t*.05)),water:96+Math.round(3*Math.sin(e.t*.04+1)),fuel:(42.6-e.t*.045).toFixed(1),tf:Math.round((ue.mode.wet?64:88)+i.slip*30+Math.min(e.t*.05,6)),tr:Math.round((ue.mode.wet?66:91)+i.slip*40+Math.min(e.t*.05,6)),brk:i.brk,thr:i.thr,nitro:i.nitro,tc:i.slip>.12?"PRACUJE":"W\u0141.",map:{pts:ue.minimap.pts,cx:ue.minimap.cx,cz:ue.minimap.cz,scale:210/ue.minimap.sp*.62,cars:[...ue.riv.filter((n,s)=>s%2===0).map(n=>[n.x,n.z,0]),[i.x,i.z,1]]}}}var on=$e("map").getContext("2d"),H2=0,Bf=null,La=null,ji={},gs=(i,e)=>{e=String(e),ji[i]!==e&&(ji[i]=e,$e(i).textContent=e)},o0=(i,e)=>{e=e.toFixed(2),ji[i]!==e&&(ji[i]=e,$e(i).style.transform=`scaleX(${e})`)},a0=(i,e)=>{ji[i+"c"]!==e&&(ji[i+"c"]=e,$e(i).className=e)};function p0(){let i=ue.player,e=Ne,t=Math.abs(i.v),n=e.done?e.pos:h0();gs("hPos",n),gs("hOf","/"+Hs),gs("hLap",Math.min(e.lap,Di)+"/"+Di),gs("hPts",e.pts),gs("hT",Qi(e.lapT)),gs("hL",Qi(e.last)),gs("hB",Qi(e.best));let s=Be.cam===2&&!e.done;if(ji.ck!==s&&(ji.ck=s,document.body.classList.toggle("kokpit",s)),!s){gs("hS",Math.round(t*3.6)),gs("hG",i.gear===0?"W":i.gear);let h=Le((vo(t,Math.max(1,i.gear))-1400)/7300,0,1);o0("hR",h),a0("hR",h>.93?"r":""),o0("hN",i.nitro),a0("hN",i.nOn?"on":"")}let r=i.wrong>1;if(ji.wr!==r&&(ji.wr=r,$e("wrong").hidden=!r),(H2^=1)&&Bf===ue)return;let o=ue.minimap,a=262/o.sp,l=h=>-(h-o.cx)*a+150,c=h=>-(h-o.cz)*a+150;if(Bf!==ue){Bf=ue,La=document.createElement("canvas"),La.width=La.height=300;let h=La.getContext("2d");h.lineJoin="round";for(let[u,f]of[[15,"rgba(8,9,11,.35)"],[12,"rgba(8,9,11,.8)"],[6,"#f1efe9"]])h.lineWidth=u,h.strokeStyle=f,h.beginPath(),o.pts.forEach((d,m)=>m?h.lineTo(l(d[0]),c(d[1])):h.moveTo(l(d[0]),c(d[1]))),h.closePath(),h.stroke();h.fillStyle="#c4261b",h.fillRect(l(ue.track.x[0])-9,c(ue.track.z[0])-2,18,4),ue.rc.forEach(u=>u.css="#"+u.color.clone().lerp(new Ve(1,1,1),.18).getHexString())}on.setTransform(1,0,0,1,0,0),on.clearRect(0,0,300,300),on.drawImage(La,0,0),on.strokeStyle="#0b0c0e",on.lineWidth=2,ue.riv.forEach((h,u)=>{on.fillStyle=ue.rc[u].css,on.beginPath(),on.arc(l(h.x),c(h.z),8.5,0,7),on.fill(),on.stroke()}),on.translate(l(i.x),c(i.z)),on.rotate(-i.h),on.fillStyle="#ffb84a",on.lineWidth=2.5,on.beginPath(),on.moveTo(0,-16),on.lineTo(11,11),on.lineTo(0,6),on.lineTo(-11,11),on.closePath(),on.fill(),on.stroke()}var xr=[],kf=0,lh=0,Hf=0;function G2(i){let e=wt.getContext();for(;xr.length&&e.clientWaitSync(xr[0],0,0)!==e.TIMEOUT_EXPIRED;)e.deleteSync(xr.shift());if(xr.length<3)return kf=i,!1;if(i-kf>600){for(;xr.length;)e.deleteSync(xr.shift());return kf=i,!1}return!0}function V2(){let i=wt.getContext(),e=i.fenceSync(i.SYNC_GPU_COMMANDS_COMPLETE,0);e&&xr.push(e),i.flush()}function m0(i){if(requestAnimationFrame(m0),ue&&Be.state!=="load"&&!At.hold&&G2(i))return;if(!ue||Be.state==="load"){Of=i;return}let e=(i-Of)/1e3;if(Of=i,!(e>0)||At.hold)return;let t=e;e=Math.min(e,.1),Be.state==="pause"&&(e=0);let n=1/120,s=At.on?At.speed:1;if(e>0){Da+=e*s;let u=0;for(;Da>=n&&u<At.max;)Gf(n),Da-=n,u++;u>=At.max&&(Da=0),We.uTime.value+=e}hh(e);let r=u0(Math.max(e,1e-4));e>0&&(f0(e),ue.fx.step(e,ue.player.y)),ue.fx.cars([ue.pc,...ue.rc],ue.mode,ue.cam.position,r.inside||r.hood),Be.state!=="pause"||yo%10===0?(d0(Math.max(e,1/240),r),V2(),At.fr=(At.fr||0)+1,At.ft&&At.ft.push(performance.now())):yo++,Fa>0&&(Fa-=e,Fa<=0&&$e("msg").classList.remove("s")),zf+=t,zf>.05&&Be.state==="race"&&(zf=0,p0());let o=ue.player,a=Math.abs(o.v),l=Ne.go?o.thr:Zn.ArrowUp||Zn.KeyW||vs.G?.75:0,c=Math.max(1,o.gear);Ne.go?vr.free=1150:vr.free+=((l?6100+500*Math.sin(We.uTime.value*9):1150)-vr.free)*(1-Math.exp(-e/(l?.22:.38)));let h=ue.cam.matrixWorldInverse;if(vr.riv.length=0,ue.riv.forEach((u,f)=>{if(Math.hypot(u.x-o.x,u.z-o.z)>130)return;ft.set(u.x,(u.y||0)+.5,u.z).applyMatrix4(h);let d=1;for(;d<7&&u.v>oh[d]*.93;)d++;vr.riv.push({id:f,kind:f,x:ft.x,y:ft.y,z:ft.z,d:ft.length(),rpm:vo(u.v,d),thr:u.brk>.1?0:1,nit:u.nOn})}),fn.upd({active:Be.state==="race",pause:Be.state==="pause",grid:!Ne.go,menu:Be.state==="menu",rpm:Ne.go?Math.max(a<4&&!o.thr?1150+a*90:vo(a,c),c===1?o.thr*4200:0):vr.free,gear:c,thr:l,brk:o.brk,inside:r.inside,slip:Le((o.slip-.08)*3+(o.brk>.7&&o.v>15?.18:0),0,1),v:a,rain:ue.mode.rain,wip:r.inside?ue.wip.dx:0,nitro:o.nOn?1:0,rough:o.rough*.2,riv:vr.riv}),Be.fps&&(lh+=t,Hf++,lh>=.5&&($e("fps").textContent=Math.round(Hf/lh)+" kl./s, "+Gs.w+" x "+Gs.h,lh=Hf=0)),ah.push(t),ah.length>=45){let u=[...ah].sort((f,d)=>f-d)[22];if(At.fps=1/u,ah.length=0,Be.auto&&!At.fix&&Be.state!=="pause"){let f=Mi;At.pm&&u>At.pm*.96&&(At.no=(At.no||0)+1),At.pm=0,u>1/52?(At.no||0)<3&&(At.pm=u,Mi=Math.max(.6,Mi*(u>1/40?.86:.93))):u<1/58&&Mi<1&&(At.up=(At.up||0)+1)>6&&(Mi=Math.min(1,Mi*1.05),At.up=0),f!==Mi&&_o(!1)}}}At.max=60;function W2(){let i=$e("modes");for(let e in Fs){let t=document.createElement("button");t.setAttribute("role","radio"),t.dataset.k=e,t.style.backgroundImage=`url(assets/m_${e}.webp${S2})`,t.innerHTML=`<span>${Fs[e].n}<small>${Fs[e].o}</small></span>`,t.onclick=()=>{Be.mode=e,Mn.set("mode",e),Na()},i.append(t)}Ia.forEach((e,t)=>{let n=document.createElement("button");n.setAttribute("role","radio"),n.setAttribute("aria-label",e.n),n.style.background="#"+new Ve(e.c).multiplyScalar(1.25).getHexString(),n.onclick=()=>{Be.color=t,Mn.set("color",t),ue&&ue.pc.color.setHex(e.c),Na()},$e("cols").append(n)}),Hc.forEach((e,t)=>{let n=document.createElement("button");n.setAttribute("role","radio"),n.textContent=e.n,n.onclick=()=>{Be.q=t,Mi=1,At.no=0,Mn.set("q",t),Na(),Mo(ch)},$e("qual").append(n)}),xo.forEach((e,t)=>{let n=document.createElement("button");n.setAttribute("role","radio"),n.textContent=e.n,n.onclick=()=>{if(Be.lv=t,Mn.set("lv",t),ue&&Be.state==="menu")for(let s of ue.riv)s.level(t);Na()},$e("lev").append(n)}),$e("yr").textContent=new Date().getFullYear(),$e("oAuto").checked=Be.auto,$e("oAuto").onchange=e=>{Be.auto=e.target.checked,Mn.set("auto",Be.auto),Mi=1,_o(!1)},$e("oSnd").checked=Be.snd,fn.on=Be.snd,$e("oSnd").onchange=e=>{Be.snd=e.target.checked,Mn.set("snd",Be.snd),fn.on!==Be.snd&&fn.toggle()},fn.maxRiv=Ua?2:4,fn.phone=Ua,fn.vE=Be.vE/100,fn.vR=Be.vR/100;for(let[e,t]of[["vE","E"],["vR","R"]]){let n=$e(e);n.value=Be[e],n.oninput=()=>{Be[e]=+n.value,Mn.set(e,Be[e]),fn.volume(Be.vE/100,Be.vR/100)},n.onchange=()=>{fn.start(),fn.test(t)}}for(let e of["pointerup","touchend","keydown"])addEventListener(e,()=>fn.start(),{passive:!0});setTimeout(()=>fn.fetch(),1500),$e("oNeon").checked=Be.neon,$e("oNeon").onchange=e=>{Be.neon=e.target.checked,Mn.set("neon",Be.neon)},$e("oFps").checked=Be.fps,$e("fps").hidden=!Be.fps,$e("oFps").onchange=e=>{Be.fps=e.target.checked,Mn.set("fps",Be.fps),$e("fps").hidden=!Be.fps},$e("oTilt").onchange=e=>A2(e.target.checked),$e("go").onclick=g0,$e("pGo").onclick=()=>bo(!1),$e("pRe").onclick=$e("fRe").onclick=Xf,$e("pMe").onclick=$e("fMe").onclick=v0,$e("bCam").onclick=Yf,$e("bPause").onclick=()=>bo(!0),Ua&&document.body.classList.add("touch"),Na()}function Na(){for(let i of $e("modes").children)i.setAttribute("aria-checked",i.dataset.k===Be.mode);[...$e("cols").children].forEach((i,e)=>i.setAttribute("aria-checked",e===Be.color)),[...$e("qual").children].forEach((i,e)=>i.setAttribute("aria-checked",e===Be.q)),$e("colN").textContent=Ia[Be.color].n,[...$e("lev").children].forEach((i,e)=>i.setAttribute("aria-checked",e===Be.lv)),$e("levN").textContent=xo[Be.lv].o}var ch="zloto",l0=null;function Mo(i=Be.mode){return l0=E2(i,e=>{$e("loadB").style.transform=`scaleX(${e})`}).catch(e=>(e.abort||q2(e),null)),l0}function q2(i){console.error(i),$e("err").hidden=!1,$e("errT").textContent="Szczeg\xF3\u0142y: "+(i.message||i)+". Od\u015Bwie\u017C stron\u0119; je\u015Bli to nie pomo\u017Ce, wybierz ni\u017Csz\u0105 jako\u015B\u0107 grafiki."}async function g0(){if(fn.start(),Ua&&!At.on)try{await document.documentElement.requestFullscreen?.({navigationUI:"hide"}),await screen.orientation?.lock?.("landscape")}catch{}if($e("menu").hidden=!0,!ue||ue.modeKey!==Be.mode||ue.qi!==Be.q){$e("load").hidden=!1,$e("loadT").textContent="Wczytywanie: "+Fs[Be.mode].n,Be.state="load";let i=await Mo();if(i||(i=await Mo()),$e("load").hidden=!0,!i){Be.state="menu";return}}Xf()}function Xf(){$e("fin").hidden=$e("pause").hidden=!0,qf(),yt.init=!1,Ne.cd=4.2,Be.state="race",ue.cutN=4;for(let i in ue.fx.sk.last)ue.fx.sk.last[i]=null;ue.fx.sk.a.fill(0),ue.fx.sk.g.attributes.aA.needsUpdate=!0,$e("hud").hidden=!1,$e("touch").hidden=!document.body.classList.contains("touch"),$e("msg").classList.remove("s"),document.activeElement?.blur?.(),Da=0}function bo(i){if(!(i&&Be.state!=="race"||i&&Ne.done||!i&&Be.state!=="pause"))if(Be.state=i?"pause":"race",$e("pause").hidden=!i,i){for(let e in vs)vs[e]=0;$e("pGo").focus()}else document.activeElement?.blur?.()}function v0(){$e("fin").hidden=$e("pause").hidden=!0,$e("hud").hidden=$e("touch").hidden=!0,$e("menu").hidden=!1,Be.state="menu",qf(),Ne.go=!0,yt.t=0,ue.cutN=4,ue.modeKey!==ch&&Mo(ch)}function Yf(){Be.cam=(Be.cam+1)%3,yr(["Kamera za autem","Kamera na masce","Kokpit"][Be.cam]),ue.cutN=2}new URLSearchParams(location.search).has("test")&&(At.on=!0,window.__gra={get SHOTS(){return Wf},T:At,S:Be,race:Ne,G:We,get W(){return ue},get size(){return Gs},get dyn(){return Mi},set dyn(i){Mi=i,_o(!1)},bg:Mo,startRace:g0,restart:Xf,toMenu:v0,nextCam:Yf,resize:_o,tiltSteer:c0,renderer:wt,post:ks,gpu:Bs,inp:Ji,cs:yt,stepOnce(i){Gf(i)},frame(i=1/60){We.uTime.value+=i;let e=Math.round(i*120);for(let n=0;n<e;n++)Gf(1/120);hh(i);let t=u0(i);f0(i),ue.fx.step(i,ue.player.y),ue.fx.cars([ue.pc,...ue.rc],ue.mode,ue.cam.position,t.inside||t.hood),d0(i,t),p0()}});W2();Mo(At.on?Be.mode:ch);requestAnimationFrame(m0);export{c0 as tiltSteer};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
