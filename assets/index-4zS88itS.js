(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const Ba="188",jc=0,Oo=1,eh=2,Ws=1,Jo=2,Ms=3,Pi=0,nn=1,Ut=2,$i=0,xs=1,Li=2,Bo=3,ko=4,th=5,qi=100,nh=101,ih=102,sh=103,rh=104,ah=200,oh=201,lh=202,ch=203,Qo=204,jo=205,hh=206,fh=207,uh=208,dh=209,ph=210,mh=211,gh=212,_h=213,vh=214,Yr=0,qr=1,$r=2,ws=3,Zr=4,Kr=5,Jr=6,Qr=7,el=0,Mh=1,xh=2,Qn=0,tl=1,nl=2,il=3,ka=4,sl=5,rl=6,al=7,ol=300,mi=301,Ii=302,Xs=303,Ys=304,Ci=1e3,Kn=1001,jr=1002,It=1003,Hr=1004,zo=1005,cn=1006,Sh=1007,Zi=1008,un=1009,ll=1010,cl=1011,Es=1012,za=1013,Un=1014,gn=1015,On=1016,Ga=1017,Ha=1018,Ki=1020,hl=35902,fl=35899,ul=1021,dl=1022,Dn=1023,ei=1026,Zn=1027,Va=1028,Wa=1029,Di=1030,Xa=1031,Ya=1033,qs=33776,$s=33777,Zs=33778,Ks=33779,ea=35840,ta=35841,na=35842,ia=35843,sa=36196,ra=37492,aa=37496,oa=37488,la=37489,js=37490,ca=37491,ha=37808,fa=37809,ua=37810,da=37811,pa=37812,ma=37813,ga=37814,_a=37815,va=37816,Ma=37817,xa=37818,Sa=37819,ya=37820,ba=37821,wa=36492,Ea=36494,Ta=36495,Aa=36283,Ra=36284,er=36285,Ca=36286,yh=3200,Pa=0,bh=1,hi="",Bt="srgb",tr="srgb-linear",nr="linear",St="srgb",Vr=7680,wh=519,Eh=512,Th=513,Ah=514,pl=515,Rh=516,Ch=517,ml=518,gl=519,Ph=35044,Go="300 es",xn=2e3,Ts=2001;function Tf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function La(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Lh(){const i=La("canvas");return i.style.display="block",i}const jl={};function Ho(...i){const e="THREE."+i.shift();console.log(e,...i)}function Ih(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Je(...i){i=Ih(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Mt(...i){i=Ih(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Sn(...i){const e=i.join(" ");e in jl||(jl[e]=!0,Je(...i))}function Af(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const Rf={[Yr]:Yr,[$r]:Jr,[Zr]:Zr,[ws]:Kr,[qr]:qr,[Jr]:$r,[Qr]:Qr,[Kr]:ws};class Ni{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const jt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ao=Math.PI/180,Ia=180/Math.PI;function sr(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(jt[i&255]+jt[i>>8&255]+jt[i>>16&255]+jt[i>>24&255]+"-"+jt[e&255]+jt[e>>8&255]+"-"+jt[e>>16&15|64]+jt[e>>24&255]+"-"+jt[t&63|128]+jt[t>>8&255]+"-"+jt[t>>16&255]+jt[t>>24&255]+jt[n&255]+jt[n>>8&255]+jt[n>>16&255]+jt[n>>24&255]).toLowerCase()}function ht(i,e,t){return Math.max(e,Math.min(t,i))}function Cf(i,e){return(i%e+e)%e}function oo(i,e,t){return(1-t)*i+t*e}function Vo(i){return Math.pow(2,Math.floor(Math.log2(i)))}function _l(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Pf(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;const t=_l(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Lf(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;const t=_l(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}const Bl=class Bl{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Bl.prototype.isVector2=!0;let je=Bl;class Fn{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,c){let o=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],g=r[a+1],_=r[a+2],M=r[a+3];if(u!==M||o!==d||l!==g||h!==_){let f=o*d+l*g+h*_+u*M;f<0&&(d=-d,g=-g,_=-_,M=-M,f=-f);let p=1-c;if(f<.9995){const v=Math.acos(f),E=Math.sin(v);p=Math.sin(p*v)/E,c=Math.sin(c*v)/E,o=o*p+d*c,l=l*p+g*c,h=h*p+_*c,u=u*p+M*c}else{o=o*p+d*c,l=l*p+g*c,h=h*p+_*c,u=u*p+M*c;const v=1/Math.sqrt(o*o+l*l+h*h+u*u);o*=v,l*=v,h*=v,u*=v}}e[t]=o,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){const c=n[s],o=n[s+1],l=n[s+2],h=n[s+3],u=r[a],d=r[a+1],g=r[a+2],_=r[a+3];return e[t]=c*_+h*u+o*g-l*d,e[t+1]=o*_+h*d+l*u-c*g,e[t+2]=l*_+h*g+c*d-o*u,e[t+3]=h*_-c*u-o*d-l*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,a=e._order,c=Math.cos,o=Math.sin,l=c(n/2),h=c(s/2),u=c(r/2),d=o(n/2),g=o(s/2),_=o(r/2);switch(a){case"XYZ":this._x=d*h*u+l*g*_,this._y=l*g*u-d*h*_,this._z=l*h*_+d*g*u,this._w=l*h*u-d*g*_;break;case"YXZ":this._x=d*h*u+l*g*_,this._y=l*g*u-d*h*_,this._z=l*h*_-d*g*u,this._w=l*h*u+d*g*_;break;case"ZXY":this._x=d*h*u-l*g*_,this._y=l*g*u+d*h*_,this._z=l*h*_+d*g*u,this._w=l*h*u-d*g*_;break;case"ZYX":this._x=d*h*u-l*g*_,this._y=l*g*u+d*h*_,this._z=l*h*_-d*g*u,this._w=l*h*u+d*g*_;break;case"YZX":this._x=d*h*u+l*g*_,this._y=l*g*u+d*h*_,this._z=l*h*_-d*g*u,this._w=l*h*u-d*g*_;break;case"XZY":this._x=d*h*u-l*g*_,this._y=l*g*u-d*h*_,this._z=l*h*_+d*g*u,this._w=l*h*u+d*g*_;break;default:Je("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],c=t[5],o=t[9],l=t[2],h=t[6],u=t[10],d=n+c+u;if(d>0){const g=.5/Math.sqrt(d+1);this._w=.25/g,this._x=(h-o)*g,this._y=(r-l)*g,this._z=(a-s)*g}else if(n>c&&n>u){const g=2*Math.sqrt(1+n-c-u);this._w=(h-o)/g,this._x=.25*g,this._y=(s+a)/g,this._z=(r+l)/g}else if(c>u){const g=2*Math.sqrt(1+c-n-u);this._w=(r-l)/g,this._x=(s+a)/g,this._y=.25*g,this._z=(o+h)/g}else{const g=2*Math.sqrt(1+u-n-c);this._w=(a-s)/g,this._x=(r+l)/g,this._y=(o+h)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ht(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,a=e._w,c=t._x,o=t._y,l=t._z,h=t._w;return this._x=n*h+a*c+s*l-r*o,this._y=s*h+a*o+r*c-n*l,this._z=r*h+a*l+n*o-s*c,this._w=a*h-n*c-s*o-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,c=this.dot(e);c<0&&(n=-n,s=-s,r=-r,a=-a,c=-c);let o=1-t;if(c<.9995){const l=Math.acos(c),h=Math.sin(l);o=Math.sin(o*l)/h,t=Math.sin(t*l)/h,this._x=this._x*o+n*t,this._y=this._y*o+s*t,this._z=this._z*o+r*t,this._w=this._w*o+a*t,this._onChangeCallback()}else this._x=this._x*o+n*t,this._y=this._y*o+s*t,this._z=this._z*o+r*t,this._w=this._w*o+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const kl=class kl{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ec.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ec.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,c=e.z,o=e.w,l=2*(a*s-c*n),h=2*(c*t-r*s),u=2*(r*n-a*t);return this.x=t+o*l+a*u-c*h,this.y=n+o*h+c*l-r*u,this.z=s+o*u+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,a=t.x,c=t.y,o=t.z;return this.x=s*o-r*c,this.y=r*a-n*o,this.z=n*c-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return lo.copy(this).projectOnVector(e),this.sub(lo)}reflect(e){return this.sub(lo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};kl.prototype.isVector3=!0;let O=kl;const lo=new O,ec=new Fn,zl=class zl{constructor(e,t,n,s,r,a,c,o,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,c,o,l)}set(e,t,n,s,r,a,c,o,l){const h=this.elements;return h[0]=e,h[1]=s,h[2]=c,h[3]=t,h[4]=r,h[5]=o,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],c=n[3],o=n[6],l=n[1],h=n[4],u=n[7],d=n[2],g=n[5],_=n[8],M=s[0],f=s[3],p=s[6],v=s[1],E=s[4],y=s[7],T=s[2],w=s[5],m=s[8];return r[0]=a*M+c*v+o*T,r[3]=a*f+c*E+o*w,r[6]=a*p+c*y+o*m,r[1]=l*M+h*v+u*T,r[4]=l*f+h*E+u*w,r[7]=l*p+h*y+u*m,r[2]=d*M+g*v+_*T,r[5]=d*f+g*E+_*w,r[8]=d*p+g*y+_*m,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],c=e[5],o=e[6],l=e[7],h=e[8];return t*a*h-t*c*l-n*r*h+n*c*o+s*r*l-s*a*o}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],c=e[5],o=e[6],l=e[7],h=e[8],u=h*a-c*l,d=c*o-h*r,g=l*r-a*o,_=t*u+n*d+s*g;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/_;return e[0]=u*M,e[1]=(s*l-h*n)*M,e[2]=(c*n-s*a)*M,e[3]=d*M,e[4]=(h*t-s*o)*M,e[5]=(s*r-c*t)*M,e[6]=g*M,e[7]=(n*o-l*t)*M,e[8]=(a*t-n*r)*M,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,c){const o=Math.cos(r),l=Math.sin(r);return this.set(n*o,n*l,-n*(o*a+l*c)+a+e,-s*l,s*o,-s*(-l*a+o*c)+c+t,0,0,1),this}scale(e,t){return Sn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(co.makeScale(e,t)),this}rotate(e){return Sn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(co.makeRotation(-e)),this}translate(e,t){return Sn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(co.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};zl.prototype.isMatrix3=!0;let Ke=zl;const co=new Ke,tc=new Ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),nc=new Ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function If(){const i={enabled:!0,workingColorSpace:tr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===St&&(s.r=pi(s.r),s.g=pi(s.g),s.b=pi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===St&&(s.r=Ss(s.r),s.g=Ss(s.g),s.b=Ss(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===hi?nr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[tr]:{primaries:e,whitePoint:n,transfer:nr,toXYZ:tc,fromXYZ:nc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Bt},outputColorSpaceConfig:{drawingBufferColorSpace:Bt}},[Bt]:{primaries:e,whitePoint:n,transfer:St,toXYZ:tc,fromXYZ:nc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Bt}}}),i}const ut=If();function pi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ss(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let ns;class Dh{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ns===void 0&&(ns=La("canvas")),ns.width=e.width,ns.height=e.height;const s=ns.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ns}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=La("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=pi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(pi(t[n]/255)*255):t[n]=pi(t[n]);return{data:t,width:e.width,height:e.height}}else return Je("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Df=0;class qa{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Df++}),this.uuid=sr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,c=s.length;a<c;a++)s[a].isDataTexture?r.push(ho(s[a].image)):r.push(ho(s[a]))}else r=ho(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function ho(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Dh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Je("Texture: Unable to serialize Texture."),{})}let Ff=0;const fo=new O;class Kt extends Ni{constructor(e=Kt.DEFAULT_IMAGE,t=Kt.DEFAULT_MAPPING,n=Kn,s=Kn,r=cn,a=Zi,c=Dn,o=un,l=Kt.DEFAULT_ANISOTROPY,h=hi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ff++}),this.uuid=sr(),this.name="",this.source=new qa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=c,this.internalFormat=null,this.type=o,this.offset=new je(0,0),this.repeat=new je(1,1),this.center=new je(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ke,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(fo).x}get height(){return this.source.getSize(fo).y}get depth(){return this.source.getSize(fo).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Je(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Je(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ol)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ci:e.x=e.x-Math.floor(e.x);break;case Kn:e.x=e.x<0?0:1;break;case jr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ci:e.y=e.y-Math.floor(e.y);break;case Kn:e.y=e.y<0?0:1;break;case jr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Kt.DEFAULT_IMAGE=null;Kt.DEFAULT_MAPPING=ol;Kt.DEFAULT_ANISOTROPY=1;const Gl=class Gl{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){const t=ht(e.w,-1,1);this.w=2*Math.acos(t);const n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const o=e.elements,l=o[0],h=o[4],u=o[8],d=o[1],g=o[5],_=o[9],M=o[2],f=o[6],p=o[10];if(Math.abs(h-d)<.01&&Math.abs(u-M)<.01&&Math.abs(_-f)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+M)<.1&&Math.abs(_+f)<.1&&Math.abs(l+g+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const E=(l+1)/2,y=(g+1)/2,T=(p+1)/2,w=(h+d)/4,m=(u+M)/4,x=(_+f)/4;return E>y&&E>T?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=w/n,r=m/n):y>T?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=w/s,r=x/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=m/r,s=x/r),this.set(n,s,r,t),this}let v=Math.sqrt((f-_)*(f-_)+(u-M)*(u-M)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(f-_)/v,this.y=(u-M)/v,this.z=(d-h)/v,this.w=Math.acos((l+g+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this.w=ht(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this.w=ht(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Gl.prototype.isVector4=!0;let At=Gl;class Fh extends Ni{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:cn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new At(0,0,e,t),this.scissorTest=!1,this.viewport=new At(0,0,e,t),this.textures=[];const s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Kt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:cn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){const c=this.textures[r],o=c.images?c.images[0]:c.image;o.width=e,o.height=t,o.depth=n,c.isData3DTexture!==!0&&(c.isArrayTexture=o.depth>1)}const s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new qa(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Nn extends Fh{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class vl extends Kt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=It,this.minFilter=It,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Nh extends Kt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=It,this.minFilter=It,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Oa=class Oa{constructor(e,t,n,s,r,a,c,o,l,h,u,d,g,_,M,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,c,o,l,h,u,d,g,_,M,f)}set(e,t,n,s,r,a,c,o,l,h,u,d,g,_,M,f){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=c,p[13]=o,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=g,p[7]=_,p[11]=M,p[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Oa().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,s=1/is.setFromMatrixColumn(e,0).length(),r=1/is.setFromMatrixColumn(e,1).length(),a=1/is.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),c=Math.sin(n),o=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const d=a*h,g=a*u,_=c*h,M=c*u;t[0]=o*h,t[4]=-o*u,t[8]=l,t[1]=g+_*l,t[5]=d-M*l,t[9]=-c*o,t[2]=M-d*l,t[6]=_+g*l,t[10]=a*o}else if(e.order==="YXZ"){const d=o*h,g=o*u,_=l*h,M=l*u;t[0]=d+M*c,t[4]=_*c-g,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-c,t[2]=g*c-_,t[6]=M+d*c,t[10]=a*o}else if(e.order==="ZXY"){const d=o*h,g=o*u,_=l*h,M=l*u;t[0]=d-M*c,t[4]=-a*u,t[8]=_+g*c,t[1]=g+_*c,t[5]=a*h,t[9]=M-d*c,t[2]=-a*l,t[6]=c,t[10]=a*o}else if(e.order==="ZYX"){const d=a*h,g=a*u,_=c*h,M=c*u;t[0]=o*h,t[4]=_*l-g,t[8]=d*l+M,t[1]=o*u,t[5]=M*l+d,t[9]=g*l-_,t[2]=-l,t[6]=c*o,t[10]=a*o}else if(e.order==="YZX"){const d=a*o,g=a*l,_=c*o,M=c*l;t[0]=o*h,t[4]=M-d*u,t[8]=_*u+g,t[1]=u,t[5]=a*h,t[9]=-c*h,t[2]=-l*h,t[6]=g*u+_,t[10]=d-M*u}else if(e.order==="XZY"){const d=a*o,g=a*l,_=c*o,M=c*l;t[0]=o*h,t[4]=-u,t[8]=l*h,t[1]=d*u+M,t[5]=a*h,t[9]=g*u-_,t[2]=_*u-g,t[6]=c*h,t[10]=M*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Nf,e,Uf)}lookAt(e,t,n){const s=this.elements;return dn.subVectors(e,t),dn.lengthSq()===0&&(dn.z=1),dn.normalize(),xi.crossVectors(n,dn),xi.lengthSq()===0&&(Math.abs(n.z)===1?dn.x+=1e-4:dn.z+=1e-4,dn.normalize(),xi.crossVectors(n,dn)),xi.normalize(),fr.crossVectors(dn,xi),s[0]=xi.x,s[4]=fr.x,s[8]=dn.x,s[1]=xi.y,s[5]=fr.y,s[9]=dn.y,s[2]=xi.z,s[6]=fr.z,s[10]=dn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],c=n[4],o=n[8],l=n[12],h=n[1],u=n[5],d=n[9],g=n[13],_=n[2],M=n[6],f=n[10],p=n[14],v=n[3],E=n[7],y=n[11],T=n[15],w=s[0],m=s[4],x=s[8],C=s[12],A=s[1],L=s[5],U=s[9],P=s[13],k=s[2],z=s[6],B=s[10],G=s[14],Q=s[3],$=s[7],te=s[11],ue=s[15];return r[0]=a*w+c*A+o*k+l*Q,r[4]=a*m+c*L+o*z+l*$,r[8]=a*x+c*U+o*B+l*te,r[12]=a*C+c*P+o*G+l*ue,r[1]=h*w+u*A+d*k+g*Q,r[5]=h*m+u*L+d*z+g*$,r[9]=h*x+u*U+d*B+g*te,r[13]=h*C+u*P+d*G+g*ue,r[2]=_*w+M*A+f*k+p*Q,r[6]=_*m+M*L+f*z+p*$,r[10]=_*x+M*U+f*B+p*te,r[14]=_*C+M*P+f*G+p*ue,r[3]=v*w+E*A+y*k+T*Q,r[7]=v*m+E*L+y*z+T*$,r[11]=v*x+E*U+y*B+T*te,r[15]=v*C+E*P+y*G+T*ue,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],c=e[5],o=e[9],l=e[13],h=e[2],u=e[6],d=e[10],g=e[14],_=e[3],M=e[7],f=e[11],p=e[15],v=o*g-l*d,E=c*g-l*u,y=c*d-o*u,T=a*g-l*h,w=a*d-o*h,m=a*u-c*h;return t*(M*v-f*E+p*y)-n*(_*v-f*T+p*w)+s*(_*E-M*T+p*m)-r*(_*y-M*w+f*m)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],c=e[9],o=e[2],l=e[6],h=e[10];return t*(a*h-c*l)-n*(r*h-c*o)+s*(r*l-a*o)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],c=e[5],o=e[6],l=e[7],h=e[8],u=e[9],d=e[10],g=e[11],_=e[12],M=e[13],f=e[14],p=e[15],v=t*c-n*a,E=t*o-s*a,y=t*l-r*a,T=n*o-s*c,w=n*l-r*c,m=s*l-r*o,x=h*M-u*_,C=h*f-d*_,A=h*p-g*_,L=u*f-d*M,U=u*p-g*M,P=d*p-g*f,k=v*P-E*U+y*L+T*A-w*C+m*x;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const z=1/k;return e[0]=(c*P-o*U+l*L)*z,e[1]=(s*U-n*P-r*L)*z,e[2]=(M*m-f*w+p*T)*z,e[3]=(d*w-u*m-g*T)*z,e[4]=(o*A-a*P-l*C)*z,e[5]=(t*P-s*A+r*C)*z,e[6]=(f*y-_*m-p*E)*z,e[7]=(h*m-d*y+g*E)*z,e[8]=(a*U-c*A+l*x)*z,e[9]=(n*A-t*U-r*x)*z,e[10]=(_*w-M*y+p*v)*z,e[11]=(u*y-h*w-g*v)*z,e[12]=(c*C-a*L-o*x)*z,e[13]=(t*L-n*C+s*x)*z,e[14]=(M*E-_*T-f*v)*z,e[15]=(h*T-u*E+d*v)*z,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,c=e.y,o=e.z,l=r*a,h=r*c;return this.set(l*a+n,l*c-s*o,l*o+s*c,0,l*c+s*o,h*c+n,h*o-s*a,0,l*o-s*c,h*o+s*a,r*o*o+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,a=t._y,c=t._z,o=t._w,l=r+r,h=a+a,u=c+c,d=r*l,g=r*h,_=r*u,M=a*h,f=a*u,p=c*u,v=o*l,E=o*h,y=o*u,T=n.x,w=n.y,m=n.z;return s[0]=(1-(M+p))*T,s[1]=(g+y)*T,s[2]=(_-E)*T,s[3]=0,s[4]=(g-y)*w,s[5]=(1-(d+p))*w,s[6]=(f+v)*w,s[7]=0,s[8]=(_+E)*m,s[9]=(f-v)*m,s[10]=(1-(d+M))*m,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=is.set(s[0],s[1],s[2]).length();const c=is.set(s[4],s[5],s[6]).length(),o=is.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Tn.copy(this);const l=1/a,h=1/c,u=1/o;return Tn.elements[0]*=l,Tn.elements[1]*=l,Tn.elements[2]*=l,Tn.elements[4]*=h,Tn.elements[5]*=h,Tn.elements[6]*=h,Tn.elements[8]*=u,Tn.elements[9]*=u,Tn.elements[10]*=u,t.setFromRotationMatrix(Tn),n.x=a,n.y=c,n.z=o,this}makePerspective(e,t,n,s,r,a,c=xn,o=!1){const l=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),g=(n+s)/(n-s);let _,M;if(o)_=r/(a-r),M=a*r/(a-r);else if(c===xn)_=-(a+r)/(a-r),M=-2*a*r/(a-r);else if(c===Ts)_=-a/(a-r),M=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=g,l[13]=0,l[2]=0,l[6]=0,l[10]=_,l[14]=M,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,c=xn,o=!1){const l=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),g=-(n+s)/(n-s);let _,M;if(o)_=1/(a-r),M=a/(a-r);else if(c===xn)_=-2/(a-r),M=-(a+r)/(a-r);else if(c===Ts)_=-1/(a-r),M=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=g,l[2]=0,l[6]=0,l[10]=_,l[14]=M,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Oa.prototype.isMatrix4=!0;let Qe=Oa;const is=new O,Tn=new Qe,Nf=new O(0,0,0),Uf=new O(1,1,1),xi=new O,fr=new O,dn=new O,ic=new Qe,sc=new Fn;class Bn{constructor(e=0,t=0,n=0,s=Bn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],a=s[4],c=s[8],o=s[1],l=s[5],h=s[9],u=s[2],d=s[6],g=s[10];switch(t){case"XYZ":this._y=Math.asin(ht(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,g),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ht(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(c,g),this._z=Math.atan2(o,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ht(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,g),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(o,r));break;case"ZYX":this._y=Math.asin(-ht(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,g),this._z=Math.atan2(o,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(c,g));break;case"XZY":this._z=Math.asin(-ht(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(c,r)):(this._x=Math.atan2(-h,g),this._y=0);break;default:Je("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ic.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ic,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return sc.setFromEuler(this),this.setFromQuaternion(sc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Bn.DEFAULT_ORDER="XYZ";class Ml{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Of=0;const rc=new O,ss=new Fn,ni=new Qe,ur=new O,Fs=new O,Bf=new O,kf=new Fn,ac=new O(1,0,0),oc=new O(0,1,0),lc=new O(0,0,1),cc={type:"added"},zf={type:"removed"},rs={type:"childadded",child:null},uo={type:"childremoved",child:null};let po=!0,mo=!0;class $t extends Ni{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Of++}),this.uuid=sr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=$t.DEFAULT_UP.clone();const e=new O,t=new Bn,n=new Fn,s=new O(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Qe},normalMatrix:{value:new Ke}}),this.matrix=new Qe,this.matrixWorld=new Qe,this.matrixAutoUpdate=po,this.matrixWorldAutoUpdate=mo,this.matrixWorldNeedsUpdate=!1,this.layers=new Ml,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ss.setFromAxisAngle(e,t),this.quaternion.multiply(ss),this}rotateOnWorldAxis(e,t){return ss.setFromAxisAngle(e,t),this.quaternion.premultiply(ss),this}rotateX(e){return this.rotateOnAxis(ac,e)}rotateY(e){return this.rotateOnAxis(oc,e)}rotateZ(e){return this.rotateOnAxis(lc,e)}translateOnAxis(e,t){return rc.copy(e).applyQuaternion(this.quaternion),this.position.add(rc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ac,e)}translateY(e){return this.translateOnAxis(oc,e)}translateZ(e){return this.translateOnAxis(lc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ni.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ur.copy(e):ur.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Fs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ni.lookAt(Fs,ur,this.up):ni.lookAt(ur,Fs,this.up),this.quaternion.setFromRotationMatrix(ni),s&&(ni.extractRotation(s.matrixWorld),ss.setFromRotationMatrix(ni),this.quaternion.premultiply(ss.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Mt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(cc),rs.child=e,this.dispatchEvent(rs),rs.child=null):Mt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(zf),uo.child=e,this.dispatchEvent(uo),uo.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ni.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ni.multiply(e.parent.matrixWorld)),e.applyMatrix4(ni),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(cc),rs.child=e,this.dispatchEvent(rs),rs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fs,e,Bf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fs,kf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const r=this.children;for(let a=0,c=r.length;a<c;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(c=>({...c,boundingBox:c.boundingBox?c.boundingBox.toJSON():void 0,boundingSphere:c.boundingSphere?c.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(c=>({...c})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(c,o){return c[o.uuid]===void 0&&(c[o.uuid]=o.toJSON(e)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){const o=c.shapes;if(Array.isArray(o))for(let l=0,h=o.length;l<h;l++){const u=o[l];r(e.shapes,u)}else r(e.shapes,o)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const c=[];for(let o=0,l=this.material.length;o<l;o++)c.push(r(e.materials,this.material[o]));s.material=c}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let c=0;c<this.children.length;c++)s.children.push(this.children[c].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let c=0;c<this.animations.length;c++){const o=this.animations[c];s.animations.push(r(e.animations,o))}}if(t){const c=a(e.geometries),o=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),g=a(e.animations),_=a(e.nodes);c.length>0&&(n.geometries=c),o.length>0&&(n.materials=o),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),g.length>0&&(n.animations=g),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(c){const o=[];for(const l in c){const h=c[l];delete h.metadata,o.push(h)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Sn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),po}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Sn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),po=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Sn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),mo}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Sn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),mo=e}}$t.DEFAULT_UP=new O(0,1,0);class Ot extends $t{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Gf={type:"move"};class Wr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ot,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ot,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ot,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null;const c=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(const M of e.hand.values()){const f=t.getJointPose(M,n),p=this._getHandJoint(l,M);f!==null&&(p.matrix.fromArray(f.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=f.radius),p.visible=f!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),g=.02,_=.005;l.inputState.pinching&&d>g+_?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=g-_&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:e,target:this})));c!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,this.dispatchEvent(Gf)))}return c!==null&&(c.visible=s!==null),o!==null&&(o.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Ot;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Uh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},An={h:0,s:0,l:0},Gi={h:0,s:0,l:0};function go(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class We{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Bt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ut.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ut.workingColorSpace){return this.r=e,this.g=t,this.b=n,ut.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ut.workingColorSpace){if(e=Cf(e,1),t=ht(t,0,1),n=ht(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=go(a,r,e+1/3),this.g=go(a,r,e),this.b=go(a,r,e-1/3)}return ut.colorSpaceToWorking(this,s),this}setStyle(e,t=Bt){function n(r){r!==void 0&&parseFloat(r)<1&&Je("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],c=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Je("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Je("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Bt){const n=Uh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Je("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=pi(e.r),this.g=pi(e.g),this.b=pi(e.b),this}copyLinearToSRGB(e){return this.r=Ss(e.r),this.g=Ss(e.g),this.b=Ss(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Bt){return ut.workingToColorSpace(en.copy(this),e),Math.round(ht(en.r*255,0,255))*65536+Math.round(ht(en.g*255,0,255))*256+Math.round(ht(en.b*255,0,255))}getHexString(e=Bt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ut.workingColorSpace){ut.workingToColorSpace(en.copy(this),t);const n=en.r,s=en.g,r=en.b,a=Math.max(n,s,r),c=Math.min(n,s,r);let o,l;const h=(c+a)/2;if(c===a)o=0,l=0;else{const u=a-c;switch(l=h<=.5?u/(a+c):u/(2-a-c),a){case n:o=(s-r)/u+(s<r?6:0);break;case s:o=(r-n)/u+2;break;case r:o=(n-s)/u+4;break}o/=6}return e.h=o,e.s=l,e.l=h,e}getRGB(e,t=ut.workingColorSpace){return ut.workingToColorSpace(en.copy(this),t),e.r=en.r,e.g=en.g,e.b=en.b,e}getStyle(e=Bt){ut.workingToColorSpace(en.copy(this),e);const t=en.r,n=en.g,s=en.b;return e!==Bt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(An),this.setHSL(An.h+e,An.s+t,An.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(An),e.getHSL(Gi),An.s===0&&(An.h=Gi.h),Gi.s===0&&(Gi.h=An.h);const n=oo(An.h,Gi.h,t),s=oo(An.s,Gi.s,t),r=oo(An.l,Gi.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const en=new We;We.NAMES=Uh;class rr{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new We(e),this.near=t,this.far=n}clone(){return new rr(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class $a extends $t{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Bn,this.environmentIntensity=1,this.environmentRotation=new Bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Rn=new O,ii=new O,_o=new O,si=new O,as=new O,os=new O,hc=new O,vo=new O,Mo=new O,xo=new O,So=new At,yo=new At,bo=new At;class fi{constructor(e=new O,t=new O,n=new O){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Rn.subVectors(e,t),s.cross(Rn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Rn.subVectors(s,t),ii.subVectors(n,t),_o.subVectors(e,t);const a=Rn.dot(Rn),c=Rn.dot(ii),o=Rn.dot(_o),l=ii.dot(ii),h=ii.dot(_o),u=a*l-c*c;if(u===0)return r.set(0,0,0),null;const d=1/u,g=(l*o-c*h)*d,_=(a*h-c*o)*d;return r.set(1-g-_,_,g)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,si)===null?!1:si.x>=0&&si.y>=0&&si.x+si.y<=1}static getInterpolation(e,t,n,s,r,a,c,o){return this.getBarycoord(e,t,n,s,si)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(r,si.x),o.addScaledVector(a,si.y),o.addScaledVector(c,si.z),o)}static getInterpolatedAttribute(e,t,n,s,r,a){return So.setScalar(0),yo.setScalar(0),bo.setScalar(0),So.fromBufferAttribute(e,t),yo.fromBufferAttribute(e,n),bo.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(So,r.x),a.addScaledVector(yo,r.y),a.addScaledVector(bo,r.z),a}static isFrontFacing(e,t,n,s){return Rn.subVectors(n,t),ii.subVectors(e,t),Rn.cross(ii).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Rn.subVectors(this.c,this.b),ii.subVectors(this.a,this.b),Rn.cross(ii).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return fi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return fi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return fi.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return fi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return fi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let a,c;as.subVectors(s,n),os.subVectors(r,n),vo.subVectors(e,n);const o=as.dot(vo),l=os.dot(vo);if(o<=0&&l<=0)return t.copy(n);Mo.subVectors(e,s);const h=as.dot(Mo),u=os.dot(Mo);if(h>=0&&u<=h)return t.copy(s);const d=o*u-h*l;if(d<=0&&o>=0&&h<=0&&o-h>0)return a=o/(o-h),t.copy(n).addScaledVector(as,a);xo.subVectors(e,r);const g=as.dot(xo),_=os.dot(xo);if(_>=0&&g<=_)return t.copy(r);const M=g*l-o*_;if(M<=0&&l>=0&&_<=0)return c=l/(l-_),t.copy(n).addScaledVector(os,c);const f=h*_-g*u;if(f<=0&&u-h>=0&&g-_>=0)return hc.subVectors(r,s),c=(u-h)/(u-h+(g-_)),t.copy(s).addScaledVector(hc,c);const p=1/(f+M+d);return a=M*p,c=d*p,t.copy(n).addScaledVector(as,a).addScaledVector(os,c)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Ui{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Cn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Cn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Cn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,c=r.count;a<c;a++)e.isMesh===!0?e.getVertexPosition(a,Cn):Cn.fromBufferAttribute(r,a),Cn.applyMatrix4(e.matrixWorld),this.expandByPoint(Cn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),dr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),dr.copy(n.boundingBox)),dr.applyMatrix4(e.matrixWorld),this.union(dr)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Cn),Cn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Ns),pr.subVectors(this.max,Ns),ls.subVectors(e.a,Ns),cs.subVectors(e.b,Ns),hs.subVectors(e.c,Ns),!wo(Hf,ls,cs,hs,pr)))return!1;Si.subVectors(cs,ls),yi.subVectors(hs,cs),Hi.subVectors(ls,hs);let t=[0,-Si.z,Si.y,0,-yi.z,yi.y,0,-Hi.z,Hi.y,Si.z,0,-Si.x,yi.z,0,-yi.x,Hi.z,0,-Hi.x,-Si.y,Si.x,0,-yi.y,yi.x,0,-Hi.y,Hi.x,0];return wo(t,ls,cs,hs,pr)?(mr.crossVectors(Si,yi),t=[mr.x,mr.y,mr.z],wo(t,ls,cs,hs,pr)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Cn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Cn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ri),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const ri=[new O,new O,new O,new O,new O,new O,new O,new O],Cn=new O,dr=new Ui,ls=new O,cs=new O,hs=new O,Si=new O,yi=new O,Hi=new O,Ns=new O,pr=new O,mr=new O,Vi=new O,Hf=[1,0,0,0,1,0,0,0,1];function wo(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Vi.fromArray(i,r);const c=s.x*Math.abs(Vi.x)+s.y*Math.abs(Vi.y)+s.z*Math.abs(Vi.z),o=e.dot(Vi),l=t.dot(Vi),h=n.dot(Vi);if(Math.max(-Math.max(o,l,h),Math.min(o,l,h))>c)return!1}return!0}const Gt=new O,gr=new je;let Vf=0;class jn extends Ni{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Vf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ph,this.updateRanges=[],this.gpuType=gn,this.version=0,this._normalizationScale=e!==void 0?_l(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)gr.fromBufferAttribute(this,t),gr.applyMatrix3(e),this.setXY(t,gr.x,gr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix3(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix4(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyNormalMatrix(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.transformDirection(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Pf(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Lf(e,this.array)}}class xl extends jn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Sl extends jn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Rt extends jn{constructor(e,t,n){super(new Float32Array(e),t,n)}}const Wf=new Ui,Us=new O,Eo=new O;class ji{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Wf.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Us.subVectors(e,this.center);const t=Us.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Us,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Eo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Us.copy(e.center).add(Eo)),this.expandByPoint(Us.copy(e.center).sub(Eo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Xf=0;const _n=new Qe,To=new $t,fs=new O,pn=new Ui,Os=new Ui,Gn=new O,_r=new O,vr=new O;class rn extends Ni{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Xf++}),this.uuid=sr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Tf(e)?Sl:xl)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Ke().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return _n.makeRotationFromQuaternion(e),this.applyMatrix4(_n),this}rotateX(e){return _n.makeRotationX(e),this.applyMatrix4(_n),this}rotateY(e){return _n.makeRotationY(e),this.applyMatrix4(_n),this}rotateZ(e){return _n.makeRotationZ(e),this.applyMatrix4(_n),this}translate(e,t,n){return _n.makeTranslation(e,t,n),this.applyMatrix4(_n),this}scale(e,t,n){return _n.makeScale(e,t,n),this.applyMatrix4(_n),this}lookAt(e){return To.lookAt(e),To.updateMatrix(),this.applyMatrix4(To.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fs).negate(),this.translate(fs.x,fs.y,fs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Rt(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Je("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ui);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Mt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];pn.setFromBufferAttribute(r),this.morphTargetsRelative?(_r.addVectors(this.boundingBox.min,pn.min),vr.addVectors(this.boundingBox.max,pn.max),this.boundingBox.expandByPoint(_r),this.boundingBox.expandByPoint(vr)):(this.boundingBox.expandByPoint(pn.min),this.boundingBox.expandByPoint(pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Mt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ji);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Mt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){const n=this.boundingSphere.center;if(pn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const c=t[r];Os.setFromBufferAttribute(c),this.morphTargetsRelative?(_r.addVectors(pn.min,Os.min),vr.addVectors(pn.max,Os.max),pn.expandByPoint(_r),pn.expandByPoint(vr)):(pn.expandByPoint(Os.min),pn.expandByPoint(Os.max))}pn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Gn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Gn));if(t)for(let r=0,a=t.length;r<a;r++){const c=t[r],o=this.morphTargetsRelative;for(let l=0,h=c.count;l<h;l++)Gn.fromBufferAttribute(c,l),o&&(fs.fromBufferAttribute(e,l),Gn.add(fs)),s=Math.max(s,n.distanceToSquared(Gn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Mt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Mt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new jn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const c=[],o=[],l=new Uint8Array(n.count);for(let C=0;C<n.count;C++)c[C]=new O,o[C]=new O;const h=new O,u=new O,d=new O,g=new je,_=new je,M=new je,f=new O,p=new O;function v(C,A,L){l[C]=l[A]=l[L]=1,h.fromBufferAttribute(n,C),u.fromBufferAttribute(n,A),d.fromBufferAttribute(n,L),g.fromBufferAttribute(r,C),_.fromBufferAttribute(r,A),M.fromBufferAttribute(r,L),u.sub(h),d.sub(h),_.sub(g),M.sub(g);const U=1/(_.x*M.y-M.x*_.y);isFinite(U)&&(f.copy(u).multiplyScalar(M.y).addScaledVector(d,-_.y).multiplyScalar(U),p.copy(d).multiplyScalar(_.x).addScaledVector(u,-M.x).multiplyScalar(U),c[C].add(f),c[A].add(f),c[L].add(f),o[C].add(p),o[A].add(p),o[L].add(p))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let C=0,A=E.length;C<A;++C){const L=E[C],U=L.start,P=L.count;for(let k=U,z=Math.min(e.count,U+P);k<z;k+=3)v(e.getX(k+0),e.getX(k+1),e.getX(k+2))}const y=new O,T=new O,w=new O,m=new O;function x(C){w.fromBufferAttribute(s,C),m.copy(w);const A=c[C];y.copy(A),y.sub(w.multiplyScalar(w.dot(A))).normalize(),y.lengthSq()===0&&(Math.abs(m.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(m,y).normalize()),T.crossVectors(m,A);const U=T.dot(o[C])<0?-1:1;a.setXYZW(C,y.x,y.y,y.z,U)}for(let C=0,A=n.count;C<A;++C)l[C]&&x(C);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new jn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,g=n.count;d<g;d++)n.setXYZ(d,0,0,0);const s=new O,r=new O,a=new O,c=new O,o=new O,l=new O,h=new O,u=new O;if(e)for(let d=0,g=e.count;d<g;d+=3){const _=e.getX(d+0),M=e.getX(d+1),f=e.getX(d+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,M),a.fromBufferAttribute(t,f),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),c.fromBufferAttribute(n,_),o.fromBufferAttribute(n,M),l.fromBufferAttribute(n,f),c.add(h),o.add(h),l.add(h),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(M,o.x,o.y,o.z),n.setXYZ(f,l.x,l.y,l.z)}else for(let d=0,g=t.count;d<g;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Gn.fromBufferAttribute(e,t),Gn.normalize(),e.setXYZ(t,Gn.x,Gn.y,Gn.z)}toNonIndexed(){function e(c,o){const l=c.array,h=c.itemSize,u=c.normalized,d=new l.constructor(o.length*h);let g=0,_=0;for(let M=0,f=o.length;M<f;M++){c.isInterleavedBufferAttribute?g=o[M]*c.data.stride+c.offset:g=o[M]*h;for(let p=0;p<h;p++)d[_++]=l[g++]}return new jn(d,h,u)}if(this.index===null)return Je("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new rn,n=this.index.array,s=this.attributes;for(const c in s){const o=s[c],l=e(o,n);t.setAttribute(c,l)}const r=this.morphAttributes;for(const c in r){const o=[],l=r[c];for(let h=0,u=l.length;h<u;h++){const d=l[h],g=e(d,n);o.push(g)}t.morphAttributes[c]=o}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let c=0,o=a.length;c<o;c++){const l=a[c];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const o=this.parameters;for(const l in o)o[l]!==void 0&&(e[l]=o[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const o in n){const l=n[o];e.data.attributes[o]=l.toJSON(e.data)}const s={};let r=!1;for(const o in this.morphAttributes){const l=this.morphAttributes[o],h=[];for(let u=0,d=l.length;u<d;u++){const g=l[u];h.push(g.toJSON(e.data))}h.length>0&&(s[o]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const c=this.boundingSphere;return c!==null&&(e.data.boundingSphere=c.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(t))}const r=e.morphAttributes;for(const l in r){const h=[],u=r[l];for(let d=0,g=u.length;d<g;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let l=0,h=a.length;l<h;l++){const u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}const c=e.boundingBox;c!==null&&(this.boundingBox=c.clone());const o=e.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ao=new O,Yf=new O,qf=new Ke;class ci{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=Ao.subVectors(n,t).cross(Yf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const s=e.delta(Ao),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||qf.getNormalMatrix(e),s=this.coplanarPoint(Ao).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let $f=0;class es extends Ni{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$f++}),this.uuid=sr(),this.name="",this.type="Material",this.blending=xs,this.side=Pi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Qo,this.blendDst=jo,this.blendEquation=qi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new We(0,0,0),this.blendAlpha=0,this.depthFunc=ws,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=wh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Vr,this.stencilZFail=Vr,this.stencilZPass=Vr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Je(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Je(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const c in r){const o=r[c];delete o.metadata,a.push(o)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new We().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new ci().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new je().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new je().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const ai=new O,Ro=new O,Mr=new O,xr=new O;class yl{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ai)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=ai.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ai.copy(this.origin).addScaledVector(this.direction,t),ai.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ro.copy(e).add(t).multiplyScalar(.5),Mr.copy(t).sub(e).normalize(),xr.copy(this.origin).sub(Ro);const r=e.distanceTo(t)*.5,a=-this.direction.dot(Mr),c=xr.dot(this.direction),o=-xr.dot(Mr),l=xr.lengthSq(),h=Math.abs(1-a*a);let u,d,g,_;if(h>0)if(u=a*o-c,d=a*c-o,_=r*h,u>=0)if(d>=-_)if(d<=_){const M=1/h;u*=M,d*=M,g=u*(u+a*d+2*c)+d*(a*u+d+2*o)+l}else d=r,u=Math.max(0,-(a*d+c)),g=-u*u+d*(d+2*o)+l;else d=-r,u=Math.max(0,-(a*d+c)),g=-u*u+d*(d+2*o)+l;else d<=-_?(u=Math.max(0,-(-a*r+c)),d=u>0?-r:Math.min(Math.max(-r,-o),r),g=-u*u+d*(d+2*o)+l):d<=_?(u=0,d=Math.min(Math.max(-r,-o),r),g=d*(d+2*o)+l):(u=Math.max(0,-(a*r+c)),d=u>0?r:Math.min(Math.max(-r,-o),r),g=-u*u+d*(d+2*o)+l);else d=a>0?-r:r,u=Math.max(0,-(a*d+c)),g=-u*u+d*(d+2*o)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ro).addScaledVector(Mr,d),g}intersectSphere(e,t){if(e.radius<0)return null;ai.subVectors(e.center,this.origin);const n=ai.dot(this.direction),s=ai.dot(ai)-n*n,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),c=n-a,o=n+a;return o<0?null:c<0?this.at(o,t):this.at(c,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,c,o;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(c=(e.min.z-d.z)*u,o=(e.max.z-d.z)*u):(c=(e.max.z-d.z)*u,o=(e.min.z-d.z)*u),n>o||c>s)||((c>n||n!==n)&&(n=c),(o<s||s!==s)&&(s=o),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ai)!==null}intersectTriangle(e,t,n,s,r){const a=this.origin,c=this.direction,o=c.x,l=c.y,h=c.z,u=e.x-a.x,d=e.y-a.y,g=e.z-a.z,_=t.x-a.x,M=t.y-a.y,f=t.z-a.z,p=n.x-a.x,v=n.y-a.y,E=n.z-a.z,y=Math.abs(o),T=Math.abs(l),w=Math.abs(h);let m,x,C,A,L,U,P,k,z,B,G,Q;if(y>=T&&y>=w?(C=o,U=u,z=_,Q=p,o>=0?(m=l,x=h,A=d,L=g,P=M,k=f,B=v,G=E):(m=h,x=l,A=g,L=d,P=f,k=M,B=E,G=v)):T>=w?(C=l,U=d,z=M,Q=v,l>=0?(m=h,x=o,A=g,L=u,P=f,k=_,B=E,G=p):(m=o,x=h,A=u,L=g,P=_,k=f,B=p,G=E)):(C=h,U=g,z=f,Q=E,h>=0?(m=o,x=l,A=u,L=d,P=_,k=M,B=p,G=v):(m=l,x=o,A=d,L=u,P=M,k=_,B=v,G=p)),C===0)return null;const $=m/C,te=x/C,ue=1/C,Te=A-$*U,Fe=L-te*U,D=P-$*z,ie=k-te*z,le=B-$*Q,me=G-te*Q,he=le*ie-me*D,Be=Te*me-Fe*le,rt=D*Fe-ie*Te;if(s){if(he<0||Be<0||rt<0)return null}else if((he<0||Be<0||rt<0)&&(he>0||Be>0||rt>0))return null;const Ce=he+Be+rt;if(Ce===0)return null;const et=ue*(he*U+Be*z+rt*Q);return(Ce>0?et<0:et>0)?null:this.at(et/Ce,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class pt extends es{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bn,this.combine=el,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const fc=new Qe,Wi=new yl,Sr=new ji,uc=new O,yr=new O,br=new O,wr=new O,dc=new O,pc=new O,mc=new O,Er=new je,Tr=new je,Ar=new je,Co=new At,Rr=new At,gc=new O,Cr=new O;class Dt extends $t{constructor(e=new rn,t=new pt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const c=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){const s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],c=s.morphTargetsRelative;n.fromBufferAttribute(r,t);const o=this.morphTargetInfluences;if(a&&o){Rr.setScalar(0);for(let l=0,h=a.length;l<h;l++){const u=o[l];u!==0&&(Co.fromBufferAttribute(a[l],t),c?Rr.addScaledVector(Co,u):Rr.addScaledVector(Co.sub(n),u))}n.add(Rr)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Sr.copy(n.boundingSphere),Sr.applyMatrix4(r),Wi.copy(e.ray).recast(e.near),!(Sr.containsPoint(Wi.origin)===!1&&(Wi.intersectSphere(Sr,uc)===null||Wi.origin.distanceToSquared(uc)>(e.far-e.near)**2))&&(fc.copy(r).invert(),Wi.copy(e.ray).applyMatrix4(fc),!(n.boundingBox!==null&&Wi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Wi)))}_computeIntersections(e,t,n){let s;const r=this.geometry,a=this.material,c=r.index,o=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,g=r.drawRange;if(c!==null)if(Array.isArray(a))for(let _=0,M=d.length;_<M;_++){const f=d[_],p=a[f.materialIndex],v=Math.max(f.start,g.start),E=Math.min(c.count,Math.min(f.start+f.count,g.start+g.count));for(let y=v,T=E;y<T;y+=3){const w=c.getX(y),m=c.getX(y+1),x=c.getX(y+2);s=Pr(this,p,e,n,l,h,u,w,m,x),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{const _=Math.max(0,g.start),M=Math.min(c.count,g.start+g.count);for(let f=_,p=M;f<p;f+=3){const v=c.getX(f),E=c.getX(f+1),y=c.getX(f+2);s=Pr(this,a,e,n,l,h,u,v,E,y),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}else if(o!==void 0)if(Array.isArray(a))for(let _=0,M=d.length;_<M;_++){const f=d[_],p=a[f.materialIndex],v=Math.max(f.start,g.start),E=Math.min(o.count,Math.min(f.start+f.count,g.start+g.count));for(let y=v,T=E;y<T;y+=3){const w=y,m=y+1,x=y+2;s=Pr(this,p,e,n,l,h,u,w,m,x),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{const _=Math.max(0,g.start),M=Math.min(o.count,g.start+g.count);for(let f=_,p=M;f<p;f+=3){const v=f,E=f+1,y=f+2;s=Pr(this,a,e,n,l,h,u,v,E,y),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}}}function Zf(i,e,t,n,s,r,a,c){let o;if(e.side===nn?o=n.intersectTriangle(a,r,s,!0,c):o=n.intersectTriangle(s,r,a,e.side===Pi,c),o===null)return null;Cr.copy(c),Cr.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(Cr);return l<t.near||l>t.far?null:{distance:l,point:Cr.clone(),object:i}}function Pr(i,e,t,n,s,r,a,c,o,l){i.getVertexAttribute("position",c,yr),i.getVertexAttribute("position",o,br),i.getVertexAttribute("position",l,wr);const h=Zf(i,e,t,n,yr,br,wr,gc);if(h){const u=new O;fi.getBarycoord(gc,yr,br,wr,u),s&&(i.getVertexAttribute("uv",c,Er),i.getVertexAttribute("uv",o,Tr),i.getVertexAttribute("uv",l,Ar),h.uv=new je().addScaledVector(Er,u.x).addScaledVector(Tr,u.y).addScaledVector(Ar,u.z)),r&&(i.getVertexAttribute("uv1",c,Er),i.getVertexAttribute("uv1",o,Tr),i.getVertexAttribute("uv1",l,Ar),h.uv1=new je().addScaledVector(Er,u.x).addScaledVector(Tr,u.y).addScaledVector(Ar,u.z)),a&&(i.getVertexAttribute("normal",c,dc),i.getVertexAttribute("normal",o,pc),i.getVertexAttribute("normal",l,mc),h.normal=new O().addScaledVector(dc,u.x).addScaledVector(pc,u.y).addScaledVector(mc,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a:c,b:o,c:l,normal:new O,materialIndex:0};fi.getNormal(yr,br,wr,d.normal),h.face=d,h.barycoord=u}return h}class bl extends Kt{constructor(e=null,t=1,n=1,s,r,a,c,o,l=It,h=It,u,d){super(null,a,c,o,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Wo extends jn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const us=new Qe,_c=new Qe,Lr=[],vc=new Ui,Kf=new Qe,Bs=new Dt,ks=new ji;class Oh extends Dt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Wo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Kf)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ui),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,us),vc.copy(e.boundingBox).applyMatrix4(us),this.boundingBox.union(vc)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ji),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,us),ks.copy(e.boundingSphere).applyMatrix4(us),this.boundingSphere.union(ks)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let c=0;c<n.length;c++)n[c]=s[a+c]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(Bs.geometry=this.geometry,Bs.material=this.material,Bs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ks.copy(this.boundingSphere),ks.applyMatrix4(n),e.ray.intersectsSphere(ks)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,us),_c.multiplyMatrices(n,us),Bs.matrixWorld=_c,Bs.raycast(e,Lr);for(let a=0,c=Lr.length;a<c;a++){const o=Lr[a];o.instanceId=r,o.object=this,t.push(o)}Lr.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Wo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new bl(new Float32Array(s*this.count),s,this.count,Va,gn));const r=this.morphTexture.source.data.data;let a=0;for(let l=0;l<n.length;l++)a+=n[l];const c=this.geometry.morphTargetsRelative?1:1-a,o=s*e;return r[o]=c,r.set(n,o+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}}const Xi=new ji,Jf=new je(.5,.5),Ir=new O;class As{constructor(e=new ci,t=new ci,n=new ci,s=new ci,r=new ci,a=new ci){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){const c=this.planes;return c[0].copy(e),c[1].copy(t),c[2].copy(n),c[3].copy(s),c[4].copy(r),c[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=xn,n=!1){const s=this.planes,r=e.elements,a=r[0],c=r[1],o=r[2],l=r[3],h=r[4],u=r[5],d=r[6],g=r[7],_=r[8],M=r[9],f=r[10],p=r[11],v=r[12],E=r[13],y=r[14],T=r[15];if(s[0].setComponents(l-a,g-h,p-_,T-v).normalize(),s[1].setComponents(l+a,g+h,p+_,T+v).normalize(),s[2].setComponents(l+c,g+u,p+M,T+E).normalize(),s[3].setComponents(l-c,g-u,p-M,T-E).normalize(),n)s[4].setComponents(o,d,f,y).normalize(),s[5].setComponents(l-o,g-d,p-f,T-y).normalize();else if(s[4].setComponents(l-o,g-d,p-f,T-y).normalize(),t===xn)s[5].setComponents(l+o,g+d,p+f,T+y).normalize();else if(t===Ts)s[5].setComponents(o,d,f,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Xi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Xi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Xi)}intersectsSprite(e){Xi.center.set(0,0,0);const t=Jf.distanceTo(e.center);return Xi.radius=.7071067811865476+t,Xi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Xi)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(Ir.x=s.normal.x>0?e.max.x:e.min.x,Ir.y=s.normal.y>0?e.max.y:e.min.y,Ir.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ir)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Mc=new Qe;class Za{constructor(){this.coordinateSystem=xn,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){const r=t[s];Mc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new As),n[s].setFromProjectionMatrix(Mc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new As),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new Za().copy(this)}}class wl extends es{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new We(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const xc=new Qe,Xo=new yl,Dr=new ji,Fr=new O;class Bh extends $t{constructor(e=new rn,t=new wl){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Dr.copy(n.boundingSphere),Dr.applyMatrix4(s),Dr.radius+=r,e.ray.intersectsSphere(Dr)===!1)return;xc.copy(s).invert(),Xo.copy(e.ray).applyMatrix4(xc);const c=r/s.getMaxScaleOnAxis(),o=c*c,l=n.index,u=n.attributes.position;if(l!==null){const d=Math.max(0,a.start),g=Math.min(l.count,a.start+a.count);for(let _=d,M=g;_<M;_++){const f=l.getX(_);Fr.fromBufferAttribute(u,f),Sc(Fr,f,o,s,e,t,this)}}else{const d=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let _=d,M=g;_<M;_++)Fr.fromBufferAttribute(u,_),Sc(Fr,_,o,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const c=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=r}}}}}function Sc(i,e,t,n,s,r,a){const c=Xo.distanceSqToPoint(i);if(c<t){const o=new O;Xo.closestPointToPoint(i,o),o.applyMatrix4(n);const l=s.ray.origin.distanceTo(o);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(c),point:o,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class El extends Kt{constructor(e=[],t=mi,n,s,r,a,c,o,l,h){super(e,t,n,s,r,a,c,o,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class gi extends Kt{constructor(e,t,n,s,r,a,c,o,l){super(e,t,n,s,r,a,c,o,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ji extends Kt{constructor(e,t,n=Un,s,r,a,c=It,o=It,l,h=ei,u=1){if(h!==ei&&h!==Zn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:u};super(d,s,r,a,c,o,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new qa(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Tl extends Ji{constructor(e,t=Un,n=mi,s,r,a=It,c=It,o,l=ei){const h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,c,o,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Al extends Kt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Ue extends rn{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const c=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const o=[],l=[],h=[],u=[];let d=0,g=0;_("z","y","x",-1,-1,n,t,e,a,r,0),_("z","y","x",1,-1,n,t,-e,a,r,1),_("x","z","y",1,1,e,n,t,s,a,2),_("x","z","y",1,-1,e,n,-t,s,a,3),_("x","y","z",1,-1,e,t,n,s,r,4),_("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(o),this.setAttribute("position",new Rt(l,3)),this.setAttribute("normal",new Rt(h,3)),this.setAttribute("uv",new Rt(u,2));function _(M,f,p,v,E,y,T,w,m,x,C){const A=y/m,L=T/x,U=y/2,P=T/2,k=w/2,z=m+1,B=x+1;let G=0,Q=0;const $=new O;for(let te=0;te<B;te++){const ue=te*L-P;for(let Te=0;Te<z;Te++){const Fe=Te*A-U;$[M]=Fe*v,$[f]=ue*E,$[p]=k,l.push($.x,$.y,$.z),$[M]=0,$[f]=0,$[p]=w>0?1:-1,h.push($.x,$.y,$.z),u.push(Te/m),u.push(1-te/x),G+=1}}for(let te=0;te<x;te++)for(let ue=0;ue<m;ue++){const Te=d+ue+z*te,Fe=d+ue+z*(te+1),D=d+(ue+1)+z*(te+1),ie=d+(ue+1)+z*te;o.push(Te,Fe,ie),o.push(Fe,D,ie),Q+=6}c.addGroup(g,Q,C),g+=Q,d+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ue(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Ln extends rn{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const r=[],a=[],c=[],o=[],l=new O,h=new je;a.push(0,0,0),c.push(0,0,1),o.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){const g=n+u/t*s;l.x=e*Math.cos(g),l.y=e*Math.sin(g),a.push(l.x,l.y,l.z),c.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,o.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Rt(a,3)),this.setAttribute("normal",new Rt(c,3)),this.setAttribute("uv",new Rt(o,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ln(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class lt extends rn{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,c=0,o=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:c,thetaLength:o};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],d=[],g=[];let _=0;const M=[],f=n/2;let p=0;v(),a===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new Rt(u,3)),this.setAttribute("normal",new Rt(d,3)),this.setAttribute("uv",new Rt(g,2));function v(){const y=new O,T=new O;let w=0;const m=(t-e)/n;for(let x=0;x<=r;x++){const C=[],A=x/r,L=A*(t-e)+e;for(let U=0;U<=s;U++){const P=U/s,k=P*o+c,z=Math.sin(k),B=Math.cos(k);T.x=L*z,T.y=-A*n+f,T.z=L*B,u.push(T.x,T.y,T.z),y.set(z,m,B).normalize(),d.push(y.x,y.y,y.z),g.push(P,1-A),C.push(_++)}M.push(C)}for(let x=0;x<s;x++)for(let C=0;C<r;C++){const A=M[C][x],L=M[C+1][x],U=M[C+1][x+1],P=M[C][x+1];(e>0||C!==0)&&(h.push(A,L,P),w+=3),(t>0||C!==r-1)&&(h.push(L,U,P),w+=3)}l.addGroup(p,w,0),p+=w}function E(y){const T=_,w=new je,m=new O;let x=0;const C=y===!0?e:t,A=y===!0?1:-1;for(let U=1;U<=s;U++)u.push(0,f*A,0),d.push(0,A,0),g.push(.5,.5),_++;const L=_;for(let U=0;U<=s;U++){const k=U/s*o+c,z=Math.cos(k),B=Math.sin(k);m.x=C*B,m.y=f*A,m.z=C*z,u.push(m.x,m.y,m.z),d.push(0,A,0),w.x=z*.5+.5,w.y=B*.5*A+.5,g.push(w.x,w.y),_++}for(let U=0;U<s;U++){const P=T+U,k=L+U;y===!0?h.push(k,k+1,P):h.push(k+1,k,P),x+=3}l.addGroup(p,x,y===!0?1:2),p+=x}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new lt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ir extends lt{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,c=Math.PI*2){super(0,e,t,n,s,r,a,c),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:c}}static fromJSON(e){return new ir(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ar extends rn{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const r=[],a=[];c(s),l(n),h(),this.setAttribute("position",new Rt(r,3)),this.setAttribute("normal",new Rt(r.slice(),3)),this.setAttribute("uv",new Rt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function c(v){const E=new O,y=new O,T=new O;for(let w=0;w<t.length;w+=3)g(t[w+0],E),g(t[w+1],y),g(t[w+2],T),o(E,y,T,v)}function o(v,E,y,T){const w=T+1,m=[];for(let x=0;x<=w;x++){m[x]=[];const C=v.clone().lerp(y,x/w),A=E.clone().lerp(y,x/w),L=w-x;for(let U=0;U<=L;U++)U===0&&x===w?m[x][U]=C:m[x][U]=C.clone().lerp(A,U/L)}for(let x=0;x<w;x++)for(let C=0;C<2*(w-x)-1;C++){const A=Math.floor(C/2);C%2===0?(d(m[x][A+1]),d(m[x+1][A]),d(m[x][A])):(d(m[x][A+1]),d(m[x+1][A+1]),d(m[x+1][A]))}}function l(v){const E=new O;for(let y=0;y<r.length;y+=3)E.x=r[y+0],E.y=r[y+1],E.z=r[y+2],E.normalize().multiplyScalar(v),r[y+0]=E.x,r[y+1]=E.y,r[y+2]=E.z}function h(){const v=new O;for(let E=0;E<r.length;E+=3){v.x=r[E+0],v.y=r[E+1],v.z=r[E+2];const y=f(v)/2/Math.PI+.5,T=p(v)/Math.PI+.5;a.push(y,1-T)}_(),u()}function u(){for(let v=0;v<a.length;v+=6){const E=a[v+0],y=a[v+2],T=a[v+4],w=Math.max(E,y,T),m=Math.min(E,y,T);w>.9&&m<.1&&(E<.2&&(a[v+0]+=1),y<.2&&(a[v+2]+=1),T<.2&&(a[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function g(v,E){const y=v*3;E.x=e[y+0],E.y=e[y+1],E.z=e[y+2]}function _(){const v=new O,E=new O,y=new O,T=new O,w=new je,m=new je,x=new je;for(let C=0,A=0;C<r.length;C+=9,A+=6){v.set(r[C+0],r[C+1],r[C+2]),E.set(r[C+3],r[C+4],r[C+5]),y.set(r[C+6],r[C+7],r[C+8]),w.set(a[A+0],a[A+1]),m.set(a[A+2],a[A+3]),x.set(a[A+4],a[A+5]),T.copy(v).add(E).add(y).divideScalar(3);const L=f(T);M(w,A+0,v,L),M(m,A+2,E,L),M(x,A+4,y,L)}}function M(v,E,y,T){T<0&&v.x===1&&(a[E]=v.x-1),y.x===0&&y.z===0&&(a[E]=T/2/Math.PI+.5)}function f(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ar(e.vertices,e.indices,e.radius,e.detail)}}class ys extends ar{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new ys(e.radius,e.detail)}}class Ka extends ar{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Ka(e.radius,e.detail)}}class yt extends rn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,a=t/2,c=Math.floor(n),o=Math.floor(s),l=c+1,h=o+1,u=e/c,d=t/o,g=[],_=[],M=[],f=[];for(let p=0;p<h;p++){const v=p*d-a;for(let E=0;E<l;E++){const y=E*u-r;_.push(y,-v,0),M.push(0,0,1),f.push(E/c),f.push(1-p/o)}}for(let p=0;p<o;p++)for(let v=0;v<c;v++){const E=v+l*p,y=v+l*(p+1),T=v+1+l*(p+1),w=v+1+l*p;g.push(E,y,w),g.push(y,T,w)}this.setIndex(g),this.setAttribute("position",new Rt(_,3)),this.setAttribute("normal",new Rt(M,3)),this.setAttribute("uv",new Rt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new yt(e.width,e.height,e.widthSegments,e.heightSegments)}}class fn extends rn{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,c=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:c},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const o=Math.min(a+c,Math.PI);let l=0;const h=[],u=new O,d=new O,g=[],_=[],M=[],f=[];for(let p=0;p<=n;p++){const v=[],E=p/n,y=a+E*c,T=e*Math.cos(y),w=Math.sqrt(e*e-T*T);let m=0;p===0&&a===0?m=.5/t:p===n&&o===Math.PI&&(m=-.5/t);for(let x=0;x<=t;x++){const C=x/t,A=s+C*r;u.x=-w*Math.cos(A),u.y=T,u.z=w*Math.sin(A),_.push(u.x,u.y,u.z),d.copy(u).normalize(),M.push(d.x,d.y,d.z),f.push(C+m,1-E),v.push(l++)}h.push(v)}for(let p=0;p<n;p++)for(let v=0;v<t;v++){const E=h[p][v+1],y=h[p][v],T=h[p+1][v],w=h[p+1][v+1];(p!==0||a>0)&&g.push(E,y,w),(p!==n-1||o<Math.PI)&&g.push(y,T,w)}this.setIndex(g),this.setAttribute("position",new Rt(_,3)),this.setAttribute("normal",new Rt(M,3)),this.setAttribute("uv",new Rt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new fn(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class tn extends rn{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,c=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:c},n=Math.floor(n),s=Math.floor(s);const o=[],l=[],h=[],u=[],d=new O,g=new O,_=new O;for(let M=0;M<=n;M++){const f=a+M/n*c;for(let p=0;p<=s;p++){const v=p/s*r;g.x=(e+t*Math.cos(f))*Math.cos(v),g.y=(e+t*Math.cos(f))*Math.sin(v),g.z=t*Math.sin(f),l.push(g.x,g.y,g.z),d.x=e*Math.cos(v),d.y=e*Math.sin(v),_.subVectors(g,d).normalize(),h.push(_.x,_.y,_.z),u.push(p/s),u.push(M/n)}}for(let M=1;M<=n;M++)for(let f=1;f<=s;f++){const p=(s+1)*M+f-1,v=(s+1)*(M-1)+f-1,E=(s+1)*(M-1)+f,y=(s+1)*M+f;o.push(p,v,y),o.push(v,E,y)}this.setIndex(o),this.setAttribute("position",new Rt(l,3)),this.setAttribute("normal",new Rt(h,3)),this.setAttribute("uv",new Rt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new tn(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function Rs(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];if(yc(s))s.isRenderTargetTexture?(Je("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(yc(s[0])){const r=[];for(let a=0,c=s.length;a<c;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function on(i){const e={};for(let t=0;t<i.length;t++){const n=Rs(i[t]);for(const s in n)e[s]=n[s]}return e}function yc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Qf(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function kh(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ut.workingColorSpace}const zh={clone:Rs,merge:on};var jf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,eu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class _i extends es{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jf,this.fragmentShader=eu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Rs(e.uniforms),this.uniformsGroups=Qf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new We().setHex(s.value);break;case"v2":this.uniforms[n].value=new je().fromArray(s.value);break;case"v3":this.uniforms[n].value=new O().fromArray(s.value);break;case"v4":this.uniforms[n].value=new At().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ke().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Qe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Gh extends _i{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class De extends es{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new We(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new We(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Pa,this.normalScale=new je(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class ui extends De{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new je(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new We(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new We(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new We(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return ht(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Sn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Sn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Hh extends es{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=yh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Vh extends es{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class or extends $t{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new We(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class Rl extends or{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy($t.DEFAULT_UP),this.updateMatrix(),this.groundColor=new We(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Po=new Qe,bc=new O,wc=new O;class Ja{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new je(512,512),this.mapType=un,this.map=null,this.mapPass=null,this.matrix=new Qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new As,this._frameExtents=new je(1,1),this._viewportCount=1,this._viewports=[new At(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;bc.setFromMatrixPosition(e.matrixWorld),t.position.copy(bc),wc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(wc),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Po.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Po,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,c=s?s.w/r.y:1,o=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===Ts||e.reversedDepth?t.set(.5*a,0,0,.5*a+o,0,.5*c,0,.5*c+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+o,0,.5*c,0,.5*c+l,0,0,.5,.5,0,0,0,1),t.multiply(Po)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Nr=new O,Ur=new Fn,Hn=new O;class Cl extends $t{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qe,this.projectionMatrix=new Qe,this.projectionMatrixInverse=new Qe,this.coordinateSystem=xn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Nr,Ur,Hn),Hn.x===1&&Hn.y===1&&Hn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Nr,Ur,Hn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){const s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Nr,Ur,Hn),Hn.x===1&&Hn.y===1&&Hn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Nr,Ur,Hn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}}const bi=new O,Ec=new je,Tc=new je;class ln extends Cl{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Ia*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ao*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ia*2*Math.atan(Math.tan(ao*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){bi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(bi.x,bi.y).multiplyScalar(-e/bi.z),bi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(bi.x,bi.y).multiplyScalar(-e/bi.z)}getViewSize(e,t){return this.getViewBounds(e,Ec,Tc),t.subVectors(Tc,Ec)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ao*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const o=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/o,t-=a.offsetY*n/l,s*=a.width/o,n*=a.height/l}const c=this.filmOffset;c!==0&&(r+=e*c/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class tu extends Ja{constructor(){super(new ln(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=Ia*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class Wh extends or{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy($t.DEFAULT_UP),this.updateMatrix(),this.target=new $t,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new tu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class nu extends Ja{constructor(){super(new ln(90,1,.5,500)),this.isPointLightShadow=!0}}class Xh extends or{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new nu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Pl extends Cl{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,a=n+e,c=s+t,o=s-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,c-=h*this.view.offsetY,o=c-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,c,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class iu extends Ja{constructor(){super(new Pl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Da extends or{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy($t.DEFAULT_UP),this.updateMatrix(),this.target=new $t,this.shadow=new iu}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const ds=-90,ps=1;class Qa extends $t{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new ln(ds,ps,e,t);s.layers=this.layers,this.add(s);const r=new ln(ds,ps,e,t);r.layers=this.layers,this.add(r);const a=new ln(ds,ps,e,t);a.layers=this.layers,this.add(a);const c=new ln(ds,ps,e,t);c.layers=this.layers,this.add(c);const o=new ln(ds,ps,e,t);o.layers=this.layers,this.add(o);const l=new ln(ds,ps,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,c,o]=t;for(const l of t)this.remove(l);if(e===xn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),c.up.set(0,1,0),c.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===Ts)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),c.up.set(0,-1,0),c.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,c,o,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let f=!1;e.isWebGLRenderer===!0?f=e.state.buffers.depth.getReversed():f=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,3,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,4,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=M,e.setRenderTarget(n,5,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,g),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class Yh extends ln{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}function Ac(i,e,t,n){const s=su(n);switch(t){case ul:return i*e;case Va:return i*e/s.components*s.byteLength;case Wa:return i*e/s.components*s.byteLength;case Di:return i*e*2/s.components*s.byteLength;case Xa:return i*e*2/s.components*s.byteLength;case dl:return i*e*3/s.components*s.byteLength;case Dn:return i*e*4/s.components*s.byteLength;case Ya:return i*e*4/s.components*s.byteLength;case qs:case $s:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Zs:case Ks:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ta:case ia:return Math.max(i,16)*Math.max(e,8)/4;case ea:case na:return Math.max(i,8)*Math.max(e,8)/2;case sa:case ra:case oa:case la:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case aa:case js:case ca:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ha:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case fa:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ua:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case da:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case pa:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ma:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case ga:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case _a:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case va:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ma:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case xa:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Sa:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ya:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ba:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case wa:case Ea:case Ta:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Aa:case Ra:return Math.ceil(i/4)*Math.ceil(e/4)*8;case er:case Ca:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function su(i){switch(i){case un:case ll:return{byteLength:1,components:1};case Es:case cl:case On:return{byteLength:2,components:1};case Ga:case Ha:return{byteLength:2,components:4};case Un:case za:case gn:return{byteLength:4,components:1};case hl:case fl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ba}}));typeof window<"u"&&(window.__THREE__?Je("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ba);function qh(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function ru(i){const e=new WeakMap;function t(o,l){const h=o.array,u=o.usage,d=h.byteLength,g=i.createBuffer();i.bindBuffer(l,g),i.bufferData(l,h,u),o.onUploadCallback();let _;if(h instanceof Float32Array)_=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)_=i.HALF_FLOAT;else if(h instanceof Uint16Array)_=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)_=i.SHORT;else if(h instanceof Uint32Array)_=i.UNSIGNED_INT;else if(h instanceof Int32Array)_=i.INT;else if(h instanceof Int8Array)_=i.BYTE;else if(h instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:g,type:_,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,h){const u=l.array,d=l.updateRanges;if(i.bindBuffer(h,o),d.length===0)i.bufferSubData(h,0,u);else{d.sort(s);let g=0;for(let _=1;_<d.length;_++){const M=d[g],f=d[_];f.start<=M.start+M.count+1?M.count=Math.max(M.count,f.start+f.count-M.start):(++g,d[g]=f)}d.length=g+1;for(let _=0,M=d.length;_<M;_++){const f=d[_];i.bufferSubData(h,f.start*u.BYTES_PER_ELEMENT,u,f.start,f.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o,l){return o.start-l.start}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function c(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const h=e.get(o);if(h===void 0)e.set(o,t(o,l));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,o,l),h.version=o.version}}return{get:r,remove:a,update:c}}var au=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ou=`#ifdef USE_ALPHAHASH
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
#endif`,lu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,cu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,fu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,uu=`#ifdef USE_AOMAP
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
#endif`,du=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,pu=`#ifdef USE_BATCHING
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
#endif`,mu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,gu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_u=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,vu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Mu=`#ifdef USE_IRIDESCENCE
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
#endif`,xu=`#ifdef USE_BUMPMAP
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
#endif`,Su=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,yu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,bu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,wu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Eu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Tu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Au=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ru=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Cu=`#define PI 3.141592653589793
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
} // validated`,Pu=`vec3 transformedNormal = objectNormal;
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
#endif`,Lu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Iu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Du=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Fu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Nu="gl_FragColor = linearToOutputTexel( gl_FragColor );",Uu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ou=`#ifdef USE_ENVMAP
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
#endif`,Bu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ku=`#ifdef USE_ENVMAP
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
#endif`,zu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Gu=`#ifdef USE_ENVMAP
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
#endif`,Hu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Vu=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Wu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Xu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Yu=`#ifdef USE_GRADIENTMAP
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
}`,qu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$u=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Zu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ku=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Ju=`#ifdef USE_ANISOTROPY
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
#endif`,Qu=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ju=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ed=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,td=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,nd=`PhysicalMaterial material;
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
#endif`,id=`uniform sampler2D dfgLUT;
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
}`,sd=`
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
#endif`,rd=`#if defined( RE_IndirectDiffuse )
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
#endif`,ad=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,od=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,ld=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,cd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ud=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,dd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,pd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,md=`#if defined( USE_POINTS_UV )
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
#endif`,gd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_d=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,vd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Md=`#if defined( USE_MORPHCOLORS )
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
#endif`,xd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sd=`#ifdef USE_MORPHTARGETS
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
#endif`,yd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,wd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ed=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Td=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ad=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Rd=`#ifdef USE_NORMALMAP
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
#endif`,Cd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Pd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ld=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Id=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Dd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Fd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Nd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ud=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Od=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Bd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,kd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,zd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Gd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Wd=`float getShadowMask() {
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
}`,Xd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Yd=`#ifdef USE_SKINNING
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
#endif`,qd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$d=`#ifdef USE_SKINNING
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
#endif`,Zd=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Kd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Jd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Qd=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,jd=`#ifdef USE_TRANSMISSION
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
#endif`,ep=`#ifdef USE_TRANSMISSION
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
#endif`,tp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,np=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ip=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const rp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ap=`uniform sampler2D t2D;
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
}`,op=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lp=`uniform float backgroundBlurriness;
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
}`,cp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fp=`#include <common>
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
}`,up=`#if DEPTH_PACKING == 3200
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
}`,dp=`#define DISTANCE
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
}`,pp=`#define DISTANCE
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
}`,mp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,gp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_p=`uniform float scale;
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
}`,vp=`uniform vec3 diffuse;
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
}`,Mp=`#include <common>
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
}`,xp=`uniform vec3 diffuse;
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
}`,Sp=`#define LAMBERT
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
}`,yp=`#define LAMBERT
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
}`,bp=`#define MATCAP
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
}`,wp=`#define MATCAP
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
}`,Ep=`#define NORMAL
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
}`,Tp=`#define NORMAL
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
}`,Ap=`#define PHONG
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
}`,Rp=`#define PHONG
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
}`,Cp=`#define STANDARD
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
}`,Pp=`#define STANDARD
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
}`,Lp=`#define TOON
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
}`,Ip=`#define TOON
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
}`,Dp=`uniform float size;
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
}`,Fp=`uniform vec3 diffuse;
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
}`,Np=`#include <common>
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
}`,Up=`uniform vec3 color;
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
}`,Op=`uniform float rotation;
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
}`,Bp=`uniform vec3 diffuse;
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
}`,it={alphahash_fragment:au,alphahash_pars_fragment:ou,alphamap_fragment:lu,alphamap_pars_fragment:cu,alphatest_fragment:hu,alphatest_pars_fragment:fu,aomap_fragment:uu,aomap_pars_fragment:du,batching_pars_vertex:pu,batching_vertex:mu,begin_vertex:gu,beginnormal_vertex:_u,bsdfs:vu,iridescence_fragment:Mu,bumpmap_pars_fragment:xu,clipping_planes_fragment:Su,clipping_planes_pars_fragment:yu,clipping_planes_pars_vertex:bu,clipping_planes_vertex:wu,color_fragment:Eu,color_pars_fragment:Tu,color_pars_vertex:Au,color_vertex:Ru,common:Cu,defaultnormal_vertex:Pu,displacementmap_pars_vertex:Lu,displacementmap_vertex:Iu,emissivemap_fragment:Du,emissivemap_pars_fragment:Fu,colorspace_fragment:Nu,colorspace_pars_fragment:Uu,envmap_fragment:Ou,envmap_common_pars_fragment:Bu,envmap_pars_fragment:ku,envmap_pars_vertex:zu,envmap_physical_pars_fragment:Ju,envmap_vertex:Gu,fog_vertex:Hu,fog_pars_vertex:Vu,fog_fragment:Wu,fog_pars_fragment:Xu,gradientmap_pars_fragment:Yu,lightmap_pars_fragment:qu,lights_lambert_fragment:$u,lights_lambert_pars_fragment:Zu,lights_pars_begin:Ku,lights_toon_fragment:Qu,lights_toon_pars_fragment:ju,lights_phong_fragment:ed,lights_phong_pars_fragment:td,lights_physical_fragment:nd,lights_physical_pars_fragment:id,lights_fragment_begin:sd,lights_fragment_maps:rd,lights_fragment_end:ad,lightprobes_pars_fragment:od,logdepthbuf_fragment:ld,logdepthbuf_pars_fragment:cd,logdepthbuf_pars_vertex:hd,logdepthbuf_vertex:fd,map_fragment:ud,map_pars_fragment:dd,map_particle_fragment:pd,map_particle_pars_fragment:md,metalnessmap_fragment:gd,metalnessmap_pars_fragment:_d,morphinstance_vertex:vd,morphcolor_vertex:Md,morphnormal_vertex:xd,morphtarget_pars_vertex:Sd,morphtarget_vertex:yd,normal_fragment_begin:bd,normal_fragment_maps:wd,normal_pars_fragment:Ed,normal_pars_vertex:Td,normal_vertex:Ad,normalmap_pars_fragment:Rd,clearcoat_normal_fragment_begin:Cd,clearcoat_normal_fragment_maps:Pd,clearcoat_pars_fragment:Ld,iridescence_pars_fragment:Id,opaque_fragment:Dd,packing:Fd,premultiplied_alpha_fragment:Nd,project_vertex:Ud,dithering_fragment:Od,dithering_pars_fragment:Bd,roughnessmap_fragment:kd,roughnessmap_pars_fragment:zd,shadowmap_pars_fragment:Gd,shadowmap_pars_vertex:Hd,shadowmap_vertex:Vd,shadowmask_pars_fragment:Wd,skinbase_vertex:Xd,skinning_pars_vertex:Yd,skinning_vertex:qd,skinnormal_vertex:$d,specularmap_fragment:Zd,specularmap_pars_fragment:Kd,tonemapping_fragment:Jd,tonemapping_pars_fragment:Qd,transmission_fragment:jd,transmission_pars_fragment:ep,uv_pars_fragment:tp,uv_pars_vertex:np,uv_vertex:ip,worldpos_vertex:sp,background_vert:rp,background_frag:ap,backgroundCube_vert:op,backgroundCube_frag:lp,cube_vert:cp,cube_frag:hp,depth_vert:fp,depth_frag:up,distance_vert:dp,distance_frag:pp,equirect_vert:mp,equirect_frag:gp,linedashed_vert:_p,linedashed_frag:vp,meshbasic_vert:Mp,meshbasic_frag:xp,meshlambert_vert:Sp,meshlambert_frag:yp,meshmatcap_vert:bp,meshmatcap_frag:wp,meshnormal_vert:Ep,meshnormal_frag:Tp,meshphong_vert:Ap,meshphong_frag:Rp,meshphysical_vert:Cp,meshphysical_frag:Pp,meshtoon_vert:Lp,meshtoon_frag:Ip,points_vert:Dp,points_frag:Fp,shadow_vert:Np,shadow_frag:Up,sprite_vert:Op,sprite_frag:Bp};class ja extends Nn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new El(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ue(5,5,5),r=new _i({name:"CubemapFromEquirect",uniforms:Rs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:nn,blending:$i});r.uniforms.tEquirect.value=t;const a=new Dt(s,r),c=t.minFilter;return t.minFilter===Zi&&(t.minFilter=cn),new Qa(1,10,this).update(e,a),t.minFilter=c,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}}class $h{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Qa(1,10,null),this._boxMesh=new Dt(new Ue(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===mi||e.mapping===Ii?(this._cubemapMaterial===null&&(this._cubemapMaterial=Cc(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Rc(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){const s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Cc(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Rc(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function Fa(i,e,t){return new ja(i,{minFilter:Zi,generateMipmaps:e,type:On,colorSpace:tr,depthBuffer:t})}function Ls(i,e,t){return new _i({name:i,uniforms:e,vertexShader:it.cube_vert,fragmentShader:t,side:nn,blending:$i,depthTest:!1,depthWrite:!1})}function Rc(i){return Ls(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Cc(i){return Ls(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const kp=256,Pc=256,zp=512;class Gp{constructor(e){this._cubeMapGenerator=new $h(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){const s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Vo(6/r),16),kp),c=Math.min(2*a,Pc),o=2/c,l=2/a,h=Math.max(Math.sqrt(Math.max(r*r-l*l/3-o*o/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Fa(a,!1,!1),n.texture.minFilter=cn);const u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Hp());const d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/c),d.sourceSize.value=c,d.radius.value=a>16?Math.ceil(4*h/o):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){const t=e.image,s=e.mapping===mi||e.mapping===Ii?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Vo(s),Pc),zp);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Fa(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function Hp(){return Ls("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}const be={common:{diffuse:{value:new We(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ke}},envmap:{envMap:{value:null},envMapRotation:{value:new Ke},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ke},normalScale:{value:new je(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new We(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new We(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0},uvTransform:{value:new Ke}},sprite:{diffuse:{value:new We(16777215)},opacity:{value:1},center:{value:new je(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}}},Pn={basic:{uniforms:on([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:on([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new We(0)},envMapIntensity:{value:1}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:on([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new We(0)},specular:{value:new We(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:on([be.common,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.roughnessmap,be.metalnessmap,be.fog,be.lights,{emissive:{value:new We(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:on([be.common,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.gradientmap,be.fog,be.lights,{emissive:{value:new We(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:on([be.common,be.bumpmap,be.normalmap,be.displacementmap,be.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:on([be.points,be.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:on([be.common,be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:on([be.common,be.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:on([be.common,be.bumpmap,be.normalmap,be.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:on([be.sprite,be.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new Ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ke}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distance:{uniforms:on([be.common,be.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:it.distance_vert,fragmentShader:it.distance_frag},shadow:{uniforms:on([be.lights,be.fog,{color:{value:new We(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};Pn.physical={uniforms:on([Pn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ke},clearcoatNormalScale:{value:new je(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ke},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ke},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ke},sheen:{value:0},sheenColor:{value:new We(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ke},transmissionSamplerSize:{value:new je},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ke},attenuationDistance:{value:0},attenuationColor:{value:new We(0)},specularColor:{value:new We(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ke},anisotropyVector:{value:new je},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ke}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};const Or={r:0,b:0,g:0},Vp=new Qe,Zh=new Ke;Zh.set(-1,0,0,0,1,0,0,0,1);function Wp(i,e,t,n,s,r){const a=new We(0);let c=s===!0?0:1,o,l,h=null,u=0,d=null,g=new WeakMap,_=null;function M(T){let w=T.isScene===!0?T.background:null;if(w&&w.isTexture){const m=w.mapping;(m===mi||m===Ii||m===Xs||m===Ys)&&T.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=f(T):w=e.get(w)}return w}function f(T){const w=T.background;let m=g.get(T);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},g.set(T,m));const x=T.backgroundBlurriness;if(m.texture!==w||m.version!==w.pmremVersion||m.blurriness!==x){const C=w.image;if(!(C&&(w.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;_===null&&(_=new Gp(i)),m.renderTarget=_.fromTexture(w,x,m.renderTarget),m.texture!==w&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),w.addEventListener("dispose",m.onTextureDispose),m.texture=w),m.version=w.pmremVersion,m.blurriness=x}return m.renderTarget.texture}function p(T){let w=!1;const m=M(T);m===null?E(a,c):m&&m.isColor&&(E(m,1),w=!0);const x=i.xr.getEnvironmentBlendMode();x==="additive"?t.buffers.color.setClear(0,0,0,1,r):x==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(T,w){const m=M(w);m&&m.isCubeTexture?(l===void 0&&(l=new Dt(new Ue(1,1,1),new _i({name:"BackgroundCubeMaterial",uniforms:Rs(Pn.backgroundCube.uniforms),vertexShader:Pn.backgroundCube.vertexShader,fragmentShader:Pn.backgroundCube.fragmentShader,side:nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(x,C,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=m,l.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Vp.makeRotationFromEuler(w.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Zh),l.material.toneMapped=ut.getTransfer(m.colorSpace)!==St,(h!==m||u!==m.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=m,u=m.version,d=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null)):m&&m.isTexture&&(o===void 0&&(o=new Dt(new yt(2,2),new _i({name:"BackgroundMaterial",uniforms:Rs(Pn.background.uniforms),vertexShader:Pn.background.vertexShader,fragmentShader:Pn.background.fragmentShader,side:Pi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(o)),o.material.uniforms.t2D.value=m,o.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,o.material.toneMapped=ut.getTransfer(m.colorSpace)!==St,m.matrixAutoUpdate===!0&&m.updateMatrix(),o.material.uniforms.uvTransform.value.copy(m.matrix),(h!==m||u!==m.version||d!==i.toneMapping)&&(o.material.needsUpdate=!0,h=m,u=m.version,d=i.toneMapping),o.layers.enableAll(),T.unshift(o,o.geometry,o.material,0,0,null))}function E(T,w){T.getRGB(Or,kh(i)),t.buffers.color.setClear(Or.r,Or.g,Or.b,w,r)}function y(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),g=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return a},setClearColor:function(T,w=1){a.set(T),c=w,E(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(T){c=T,E(a,c)},render:p,addToRenderList:v,dispose:y}}function Xp(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,a=!1;function c(L,U,P,k,z){let B=!1;const G=u(L,k,P,U);r!==G&&(r=G,l(r.object)),B=g(L,k,P,z),B&&_(L,k,P,z),z!==null&&e.update(z,i.ELEMENT_ARRAY_BUFFER),(B||a)&&(a=!1,y(L,U,P,k),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function o(){return i.createVertexArray()}function l(L){return i.bindVertexArray(L)}function h(L){return i.deleteVertexArray(L)}function u(L,U,P,k){const z=k.wireframe===!0;let B=n[U.id];B===void 0&&(B={},n[U.id]=B);const G=L.isInstancedMesh===!0?L.id:0;let Q=B[G];Q===void 0&&(Q={},B[G]=Q);let $=Q[P.id];$===void 0&&($={},Q[P.id]=$);let te=$[z];return te===void 0&&(te=d(o()),$[z]=te),te}function d(L){const U=[],P=[],k=[];for(let z=0;z<t;z++)U[z]=0,P[z]=0,k[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:P,attributeDivisors:k,object:L,attributes:{},index:null}}function g(L,U,P,k){const z=r.attributes,B=U.attributes;let G=0;const Q=P.getAttributes();for(const $ in Q)if(Q[$].location>=0){const ue=z[$];let Te=B[$];if(Te===void 0&&($==="instanceMatrix"&&L.instanceMatrix&&(Te=L.instanceMatrix),$==="instanceColor"&&L.instanceColor&&(Te=L.instanceColor)),ue===void 0||ue.attribute!==Te||Te&&ue.data!==Te.data)return!0;G++}return r.attributesNum!==G||r.index!==k}function _(L,U,P,k){const z={},B=U.attributes;let G=0;const Q=P.getAttributes();for(const $ in Q)if(Q[$].location>=0){let ue=B[$];ue===void 0&&($==="instanceMatrix"&&L.instanceMatrix&&(ue=L.instanceMatrix),$==="instanceColor"&&L.instanceColor&&(ue=L.instanceColor));const Te={};Te.attribute=ue,ue&&ue.data&&(Te.data=ue.data),z[$]=Te,G++}r.attributes=z,r.attributesNum=G,r.index=k}function M(){const L=r.newAttributes;for(let U=0,P=L.length;U<P;U++)L[U]=0}function f(L){p(L,0)}function p(L,U){const P=r.newAttributes,k=r.enabledAttributes,z=r.attributeDivisors;P[L]=1,k[L]===0&&(i.enableVertexAttribArray(L),k[L]=1),z[L]!==U&&(i.vertexAttribDivisor(L,U),z[L]=U)}function v(){const L=r.newAttributes,U=r.enabledAttributes;for(let P=0,k=U.length;P<k;P++)U[P]!==L[P]&&(i.disableVertexAttribArray(P),U[P]=0)}function E(L,U,P,k,z,B,G){G===!0?i.vertexAttribIPointer(L,U,P,z,B):i.vertexAttribPointer(L,U,P,k,z,B)}function y(L,U,P,k){M();const z=k.attributes,B=P.getAttributes(),G=U.defaultAttributeValues;for(const Q in B){const $=B[Q];if($.location>=0){let te=z[Q];if(te===void 0&&(Q==="instanceMatrix"&&L.instanceMatrix&&(te=L.instanceMatrix),Q==="instanceColor"&&L.instanceColor&&(te=L.instanceColor)),te!==void 0){const ue=te.normalized,Te=te.itemSize,Fe=e.get(te);if(Fe===void 0)continue;const D=Fe.buffer,ie=Fe.type,le=Fe.bytesPerElement,me=ie===i.INT||ie===i.UNSIGNED_INT||te.gpuType===za;if(te.isInterleavedBufferAttribute){const he=te.data,Be=he.isInterleavedBuffer===!0?he.stride:he.itemSize,rt=te.offset;if(he.isInstancedInterleavedBuffer||he.isInstancedBufferAttribute){for(let Ce=0;Ce<$.locationSize;Ce++)p($.location+Ce,he.meshPerAttribute);L.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let Ce=0;Ce<$.locationSize;Ce++)f($.location+Ce);i.bindBuffer(i.ARRAY_BUFFER,D);for(let Ce=0;Ce<$.locationSize;Ce++)E($.location+Ce,Te/$.locationSize,ie,ue,Be*le,(rt+Te/$.locationSize*Ce)*le,me)}else{if(te.isInstancedBufferAttribute){for(let he=0;he<$.locationSize;he++)p($.location+he,te.meshPerAttribute);L.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let he=0;he<$.locationSize;he++)f($.location+he);i.bindBuffer(i.ARRAY_BUFFER,D);for(let he=0;he<$.locationSize;he++)E($.location+he,Te/$.locationSize,ie,ue,Te*le,Te/$.locationSize*he*le,me)}}else if(G!==void 0){const ue=G[Q];if(ue!==void 0)switch(ue.length){case 2:i.vertexAttrib2fv($.location,ue);break;case 3:i.vertexAttrib3fv($.location,ue);break;case 4:i.vertexAttrib4fv($.location,ue);break;default:i.vertexAttrib1fv($.location,ue)}}}}v()}function T(){C();for(const L in n){const U=n[L];for(const P in U){const k=U[P];for(const z in k){const B=k[z];for(const G in B)h(B[G].object),delete B[G];delete k[z]}}delete n[L]}}function w(L){if(n[L.id]===void 0)return;const U=n[L.id];for(const P in U){const k=U[P];for(const z in k){const B=k[z];for(const G in B)h(B[G].object),delete B[G];delete k[z]}}delete n[L.id]}function m(L){for(const U in n){const P=n[U];for(const k in P){const z=P[k];if(z[L.id]===void 0)continue;const B=z[L.id];for(const G in B)h(B[G].object),delete B[G];delete z[L.id]}}}function x(L){for(const U in n){const P=n[U],k=L.isInstancedMesh===!0?L.id:0,z=P[k];if(z!==void 0){for(const B in z){const G=z[B];for(const Q in G)h(G[Q].object),delete G[Q];delete z[B]}delete P[k],Object.keys(P).length===0&&delete n[U]}}}function C(){A(),a=!0,r!==s&&(r=s,l(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:c,reset:C,resetDefaultState:A,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfObject:x,releaseStatesOfProgram:m,initAttributes:M,enableAttribute:f,disableUnusedAttributes:v}}function Yp(i,e,t){let n;function s(o){n=o}function r(o,l){i.drawArrays(n,o,l),t.update(l,n,1)}function a(o,l,h){h!==0&&(i.drawArraysInstanced(n,o,l,h),t.update(l,n,h))}function c(o,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,o,0,l,0,h);let d=0;for(let g=0;g<h;g++)d+=l[g];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=c}function qp(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const m=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(m){return!(m!==Dn&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function c(m){const x=m===On&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(m!==un&&m!==gn&&!x&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function o(m){if(m==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const h=o(l);h!==l&&(Je("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Je("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Je("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),f=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:o,textureFormatReadable:a,textureTypeReadable:c,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:g,maxVertexTextures:_,maxTextureSize:M,maxCubemapSize:f,maxAttributes:p,maxVertexUniforms:v,maxVaryings:E,maxFragmentUniforms:y,maxSamples:T,samples:w}}function $p(i){const e=this;let t=null,n=0,s=!1,r=!1;const a=new ci,c=new Ke,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const g=u.length!==0||d||n!==0||s;return s=d,n=u.length,g},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,g){const _=u.clippingPlanes,M=u.clipIntersection,f=u.clipShadows,p=i.get(u);if(!s||_===null||_.length===0||r&&!f)r?h(null):l();else{const v=r?0:n,E=v*4;let y=p.clippingState||null;o.value=y,y=h(_,d,E,g);for(let T=0;T!==E;++T)y[T]=t[T];p.clippingState=y,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=v}};function l(){o.value!==t&&(o.value=t,o.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,g,_){const M=u!==null?u.length:0;let f=null;if(M!==0){if(f=o.value,_!==!0||f===null){const p=g+M*4,v=d.matrixWorldInverse;c.getNormalMatrix(v),(f===null||f.length<p)&&(f=new Float32Array(p));for(let E=0,y=g;E!==M;++E,y+=4)a.copy(u[E]).applyMatrix4(v,c),a.normal.toArray(f,y),f[y+3]=a.constant}o.value=f,o.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,f}}const Lc=256,Zp=3,Kp=20,Kh=256,Jh=16,Jp=3,Qp=new O,jp=new We;class Cs{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new $h(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){const{size:a=256,position:c=Qp}=r,o=this._renderer;this._setSize(a);const l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);const u=o.autoClear,d=o.autoClearColor,g=o.autoClearDepth,_=o.autoClearStencil,M=e.background;o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,M===null&&(e.background=o.getClearColor(jp));const f=new Qa(n,s,h);return f.position.copy(c),f.update(o,e),o.autoClear=u,o.autoClearColor=d,o.autoClearDepth=g,o.autoClearStencil=_,e.background=M,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Lc,Vo(e))}_fromTexture(e,t){e.mapping===mi||e.mapping===Ii?this._setSize(e.image.length===0?Lc:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=Fa(e,!1,!1),n=Math.log2(e)-Zp;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Fa(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=e0(),this._integrationMaterial=t0());const t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Jh);for(let a=0;a<=n;a++){const c=Cs.lodToRoughness(a,n);if(a>n-Jp)r.roughness.value=c,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{const o=c>0?Math.log2(t)+.5*Math.log2(6/(Kh*Math.pow(c,4)))+.5:0;s.roughness.value=c,s.lodBias.value=o,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=n0());const n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}}function e0(){return Ls("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Kh}u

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
	`)}function t0(){return Ls("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Jh}},`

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
	`)}function n0(){return Ls("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Kp}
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
	`)}function i0(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,g=!1){return d==null?null:g?a(d):r(d)}function r(d){if(d&&d.isTexture){const g=d.mapping;if(g===Xs||g===Ys)if(e.has(d)){const _=e.get(d).texture;return c(_,d.mapping)}else{const _=d.image;if(_&&_.height>0){const M=new ja(_.height);return M.fromEquirectangularTexture(i,d),e.set(d,M),d.addEventListener("dispose",l),c(M.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){const g=d.mapping,_=g===Xs||g===Ys,M=g===mi||g===Ii;if(_||M){let f=t.get(d);const p=f!==void 0?f.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return n===null&&(n=new Cs(i)),f=_?n.fromEquirectangular(d,f):n.fromCubemap(d,f),f.texture.pmremVersion=d.pmremVersion,t.set(d,f),f.texture;if(f!==void 0)return f.texture;{const v=d.image;return _&&v&&v.height>0||M&&v&&o(v)?(n===null&&(n=new Cs(i)),f=_?n.fromEquirectangular(d):n.fromCubemap(d),f.texture.pmremVersion=d.pmremVersion,t.set(d,f),d.addEventListener("dispose",h),f.texture):null}}}return d}function c(d,g){return g===Xs?d.mapping=mi:g===Ys&&(d.mapping=Ii),d}function o(d){let g=0;const _=6;for(let M=0;M<_;M++)d[M]!==void 0&&g++;return g===_}function l(d){const g=d.target;g.removeEventListener("dispose",l);const _=e.get(g);_!==void 0&&(e.delete(g),_.dispose())}function h(d){const g=d.target;g.removeEventListener("dispose",h);const _=t.get(g);_!==void 0&&(t.delete(g),_.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function s0(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&Sn("WebGLRenderer: "+n+" extension not supported."),s}}}function r0(i,e,t,n){const s={},r=new WeakMap,a=new FinalizationRegistry(_=>delete s[_]);function c(_){o(_.target)}function o(_){_.index!==null&&e.remove(_.index);for(const f in _.attributes)e.remove(_.attributes[f]);_.removeEventListener("dispose",c),delete s[_.id],a.unregister(_);const M=r.get(_);M&&(e.remove(M),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function l(_,M){return s[M.id]!==void 0||(M.addEventListener("dispose",c),s[M.id]=new WeakRef(M),a.register(M,M.id,M),t.memory.geometries++),M}function h(_){const M=_.attributes;for(const f in M)e.update(M[f],i.ARRAY_BUFFER)}function u(_){const M=_.index,f=_.attributes.position;let p=0;if(f===void 0)return;const v=M!==null?M.count:f.count-1,E=f.count>=65535?Sl:xl,y=new E(Math.ceil(v/3)*6,1),T=y.array;if(M!==null){const m=M.array;p=M.version;for(let x=0,C=0;x<v;x+=3){const A=m[x+0],L=m[x+1],U=m[x+2];T[C++]=A,T[C++]=L,T[C++]=L,T[C++]=U,T[C++]=U,T[C++]=A}}else{p=f.version;for(let m=0,x=0;m<v;m+=3){const C=m+0,A=m+1,L=m+2;T[x++]=C,T[x++]=A,T[x++]=A,T[x++]=L,T[x++]=L,T[x++]=C}}y.version=p;const w=r.get(_);w&&e.remove(w),r.set(_,y)}function d(_){const M=r.get(_);if(M){const f=_.index;f!==null&&M.version<f.version&&u(_)}else u(_);return r.get(_)}function g(){for(const _ in s){const M=s[_].deref();M!==void 0&&o(M)}}return{get:l,update:h,getWireframeAttribute:d,dispose:g}}function a0(i,e,t){let n;function s(u){n=u}let r,a;function c(u){r=u.type,a=u.bytesPerElement}function o(u,d){i.drawElements(n,d,r,u*a),t.update(d,n,1)}function l(u,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,u*a,g),t.update(d,n,g))}function h(u,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,g);let M=0;for(let f=0;f<g;f++)M+=d[f];t.update(M,n,1)}this.setMode=s,this.setIndex=c,this.render=o,this.renderInstances=l,this.renderMultiDraw=h}function o0(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,c){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=c*(r/3);break;case i.LINES:t.lines+=c*(r/2);break;case i.LINE_STRIP:t.lines+=c*(r-1);break;case i.LINE_LOOP:t.lines+=c*r;break;case i.POINTS:t.points+=c*r;break;default:Mt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function l0(i,e,t){const n=new WeakMap,s=new At;function r(a,c,o){const l=a.morphTargetInfluences,h=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(c);if(d===void 0||d.count!==u){let A=function(){x.dispose(),n.delete(c),c.removeEventListener("dispose",A)};var g=A;d!==void 0&&d.texture.dispose();const _=c.morphAttributes.position!==void 0,M=c.morphAttributes.normal!==void 0,f=c.morphAttributes.color!==void 0,p=c.morphAttributes.position||[],v=c.morphAttributes.normal||[],E=c.morphAttributes.color||[];let y=0;_===!0&&(y=1),M===!0&&(y=2),f===!0&&(y=3);let T=c.attributes.position.count*y,w=1;T>e.maxTextureSize&&(w=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);const m=new Float32Array(T*w*4*u),x=new vl(m,T,w,u);x.type=gn,x.needsUpdate=!0;const C=y*4;for(let L=0;L<u;L++){const U=p[L],P=v[L],k=E[L],z=T*w*4*L;for(let B=0;B<U.count;B++){const G=B*C;_===!0&&(s.fromBufferAttribute(U,B),m[z+G+0]=s.x,m[z+G+1]=s.y,m[z+G+2]=s.z,m[z+G+3]=0),M===!0&&(s.fromBufferAttribute(P,B),m[z+G+4]=s.x,m[z+G+5]=s.y,m[z+G+6]=s.z,m[z+G+7]=0),f===!0&&(s.fromBufferAttribute(k,B),m[z+G+8]=s.x,m[z+G+9]=s.y,m[z+G+10]=s.z,m[z+G+11]=k.itemSize===4?s.w:1)}}d={count:u,texture:x,size:new je(T,w)},n.set(c,d),c.addEventListener("dispose",A)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let _=0;for(let f=0;f<l.length;f++)_+=l[f];const M=c.morphTargetsRelative?1:1-_;o.getUniforms().setValue(i,"morphTargetBaseInfluence",M),o.getUniforms().setValue(i,"morphTargetInfluences",l)}o.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),o.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function c0(i,e,t,n,s){let r=new WeakMap;function a(l){const h=s.render.frame,u=l.geometry,d=e.get(l,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==h&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){const g=l.skeleton;r.get(g)!==h&&(g.update(),r.set(g,h))}return d}function c(){r=new WeakMap}function o(l){const h=l.target;h.removeEventListener("dispose",o),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:c}}const h0={[tl]:"LINEAR_TONE_MAPPING",[nl]:"REINHARD_TONE_MAPPING",[il]:"CINEON_TONE_MAPPING",[ka]:"ACES_FILMIC_TONE_MAPPING",[rl]:"AGX_TONE_MAPPING",[al]:"NEUTRAL_TONE_MAPPING",[sl]:"CUSTOM_TONE_MAPPING"};function f0(i,e,t,n,s,r){const a=new Nn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let c=null,o=null,l=null;const h=new rn;h.setAttribute("position",new Rt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Rt([0,2,0,0,2,0],2));const u=new Gh({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Dt(h,u),g=new Pl(-1,1,1,-1,0,1);let _=null,M=null,f=!1,p,v=null,E=[],y=!1,T=performance.now();this.setSize=function(w,m){a.setSize(w,m),c!==null&&c.setSize(w,m),o!==null&&o.setSize(w,m);for(let x=0;x<E.length;x++){const C=E[x];C.setSize&&C.setSize(w,m)}},this.setEffects=function(w){E=w,y=E.length>0&&E[0].isRenderPass===!0;const m=a.width,x=a.height;E.length>0&&c===null&&(c=new Nn(m,x,{type:On,depthBuffer:!1,stencilBuffer:!1}),o=new Nn(m,x,{type:On,depthBuffer:!1,stencilBuffer:!1}));const C=s===!0&&E.some(A=>A.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&l===null&&(l=new Ji(m,x),r===!0&&(l.format=Zn,l.type=Ki)),a.dispose(),a.depthTexture=C?l:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let A=0;A<E.length;A++){const L=E[A];L.setSize&&L.setSize(m,x),C&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(l)}},this.begin=function(w,m){if(f||w.toneMapping===Qn&&E.length===0)return!1;if(v=m,m!==null){const x=m.width,C=m.height;(a.width!==x||a.height!==C)&&this.setSize(x,C)}return y===!1&&w.setRenderTarget(a),p=w.toneMapping,w.toneMapping=Qn,!0},this.hasRenderPass=function(){return y},this.end=function(w){w.toneMapping=p,f=!0;const m=performance.now(),x=(m-T)/1e3;T=m;let C=a,A=c;for(let L=0;L<E.length;L++){const U=E[L];U.enabled!==!1&&(U.render(w,A,C,x),U.needsSwap!==!1&&(C=A,A=A===c?o:c))}if(_!==w.outputColorSpace||M!==w.toneMapping){_=w.outputColorSpace,M=w.toneMapping,u.defines={},ut.getTransfer(_)===St&&(u.defines.SRGB_TRANSFER="");const L=h0[M];L&&(u.defines[L]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=C.texture,w.setRenderTarget(v),w.render(d,g),v=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){a.dispose(),c!==null&&c.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}const Qh=new Kt,jh=new Ji(1,1),ef=new Tl(1),tf=new vl,nf=new Nh,sf=new El,Ic=[],Dc=[],Fc=new Float32Array(16),Nc=new Float32Array(9),Uc=new Float32Array(4);function Is(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=Ic[s];if(r===void 0&&(r=new Float32Array(s),Ic[s]=r),e!==0){n.toArray(r,0);for(let a=1,c=0;a!==e;++a)c+=t,i[a].toArray(r,c)}return r}function Xt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Yt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function eo(i,e){let t=Dc[e];t===void 0&&(t=new Int32Array(e),Dc[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function u0(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function d0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2fv(this.addr,e),Yt(t,e)}}function p0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Xt(t,e))return;i.uniform3fv(this.addr,e),Yt(t,e)}}function m0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4fv(this.addr,e),Yt(t,e)}}function g0(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Yt(t,e)}else{if(Xt(t,n))return;Uc.set(n),i.uniformMatrix2fv(this.addr,!1,Uc),Yt(t,n)}}function _0(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Yt(t,e)}else{if(Xt(t,n))return;Nc.set(n),i.uniformMatrix3fv(this.addr,!1,Nc),Yt(t,n)}}function v0(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Yt(t,e)}else{if(Xt(t,n))return;Fc.set(n),i.uniformMatrix4fv(this.addr,!1,Fc),Yt(t,n)}}function M0(i,e){const t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function x0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2iv(this.addr,e),Yt(t,e)}}function S0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;i.uniform3iv(this.addr,e),Yt(t,e)}}function y0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4iv(this.addr,e),Yt(t,e)}}function b0(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function w0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2uiv(this.addr,e),Yt(t,e)}}function E0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;i.uniform3uiv(this.addr,e),Yt(t,e)}}function T0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4uiv(this.addr,e),Yt(t,e)}}function to(i){return i.version===0&&(i.compareFunction=gl,i.needsUpdate=!0),i}function A0(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=to(jh):r=Qh,t.setTexture2D(e||r,s)}function R0(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||nf,s)}function C0(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=to(ef):r=sf,t.setTextureCube(e||r,s)}function P0(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||tf,s)}function L0(i){switch(i){case 5126:return u0;case 35664:return d0;case 35665:return p0;case 35666:return m0;case 35674:return g0;case 35675:return _0;case 35676:return v0;case 5124:case 35670:return M0;case 35667:case 35671:return x0;case 35668:case 35672:return S0;case 35669:case 35673:return y0;case 5125:return b0;case 36294:return w0;case 36295:return E0;case 36296:return T0;case 35678:case 36198:case 36298:case 36306:case 35682:return A0;case 35679:case 36299:case 36307:return R0;case 35680:case 36300:case 36308:case 36293:return C0;case 36289:case 36303:case 36311:case 36292:return P0}}function I0(i,e){i.uniform1fv(this.addr,e)}function D0(i,e){const t=Is(e,this.size,2);i.uniform2fv(this.addr,t)}function F0(i,e){const t=Is(e,this.size,3);i.uniform3fv(this.addr,t)}function N0(i,e){const t=Is(e,this.size,4);i.uniform4fv(this.addr,t)}function U0(i,e){const t=Is(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function O0(i,e){const t=Is(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function B0(i,e){const t=Is(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function k0(i,e){i.uniform1iv(this.addr,e)}function z0(i,e){i.uniform2iv(this.addr,e)}function G0(i,e){i.uniform3iv(this.addr,e)}function H0(i,e){i.uniform4iv(this.addr,e)}function V0(i,e){i.uniform1uiv(this.addr,e)}function W0(i,e){i.uniform2uiv(this.addr,e)}function X0(i,e){i.uniform3uiv(this.addr,e)}function Y0(i,e){i.uniform4uiv(this.addr,e)}function q0(i,e,t){const n=this.cache,s=e.length,r=eo(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),Yt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=to(jh):a=Qh;for(let c=0;c!==s;++c)t.setTexture2D(e[c]||a,r[c])}function $0(i,e,t){const n=this.cache,s=e.length,r=eo(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),Yt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||nf,r[a])}function Z0(i,e,t){const n=this.cache,s=e.length,r=eo(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),Yt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=to(ef):a=sf;for(let c=0;c!==s;++c)t.setTextureCube(e[c]||a,r[c])}function K0(i,e,t){const n=this.cache,s=e.length,r=eo(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),Yt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||tf,r[a])}function J0(i){switch(i){case 5126:return I0;case 35664:return D0;case 35665:return F0;case 35666:return N0;case 35674:return U0;case 35675:return O0;case 35676:return B0;case 5124:case 35670:return k0;case 35667:case 35671:return z0;case 35668:case 35672:return G0;case 35669:case 35673:return H0;case 5125:return V0;case 36294:return W0;case 36295:return X0;case 36296:return Y0;case 35678:case 36198:case 36298:case 36306:case 35682:return q0;case 35679:case 36299:case 36307:return $0;case 35680:case 36300:case 36308:case 36293:return Z0;case 36289:case 36303:case 36311:case 36292:return K0}}class Q0{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=L0(t.type)}}class j0{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=J0(t.type)}}class em{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const c=s[r];c.setValue(e,t[c.id],n)}}}const Lo=/(\w+)(\])?(\[|\.)?/g;function Oc(i,e){i.seq.push(e),i.map[e.id]=e}function tm(i,e,t){const n=i.name,s=n.length;for(Lo.lastIndex=0;;){const r=Lo.exec(n),a=Lo.lastIndex;let c=r[1];const o=r[2]==="]",l=r[3];if(o&&(c=c|0),l===void 0||l==="["&&a+2===s){Oc(t,l===void 0?new Q0(c,i,e):new j0(c,i,e));break}else{let u=t.map[c];u===void 0&&(u=new em(c),Oc(t,u)),t=u}}}class Xr{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const c=e.getActiveUniform(t,a),o=e.getUniformLocation(t,c.name);tm(c,o,this)}const s=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){const c=t[r],o=n[c.id];o.needsUpdate!==!1&&c.setValue(e,o.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function Bc(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const nm=37297;let im=0;function sm(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const c=a+1;n.push(`${c===e?">":" "} ${c}: ${t[a]}`)}return n.join(`
`)}const kc=new Ke;function rm(i){ut._getMatrix(kc,ut.workingColorSpace,i);const e=`mat3( ${kc.elements.map(t=>t.toFixed(4))} )`;switch(ut.getTransfer(i)){case nr:return[e,"LinearTransferOETF"];case St:return[e,"sRGBTransferOETF"];default:return Je("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function zc(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const c=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+sm(i.getShaderSource(e),c)}else return r}function am(i,e){const t=rm(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const om={[tl]:"Linear",[nl]:"Reinhard",[il]:"Cineon",[ka]:"ACESFilmic",[rl]:"AgX",[al]:"Neutral",[sl]:"Custom"};function lm(i,e){const t=om[e];return t===void 0?(Je("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Br=new O;function cm(){ut.getLuminanceCoefficients(Br);const i=Br.x.toFixed(4),e=Br.y.toFixed(4),t=Br.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function hm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Vs).join(`
`)}function fm(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function um(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),a=r.name;let c=1;r.type===i.FLOAT_MAT2&&(c=2),r.type===i.FLOAT_MAT3&&(c=3),r.type===i.FLOAT_MAT4&&(c=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:c}}return t}function Vs(i){return i!==""}function Gc(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Hc(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const dm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yo(i){return i.replace(dm,pm)}function pm(i,e){const t=it[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Yo(t)}const mm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vc(i){return i.replace(mm,gm)}function gm(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Wc(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}const _m={[Ws]:"SHADOWMAP_TYPE_PCF",[Ms]:"SHADOWMAP_TYPE_VSM"};function vm(i){return _m[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Mm={[Ii]:"ENVMAP_MODE_REFRACTION"};function xm(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Mm[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Sm={[el]:"ENVMAP_BLENDING_MULTIPLY",[Mh]:"ENVMAP_BLENDING_MIX",[xh]:"ENVMAP_BLENDING_ADD"};function ym(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Sm[i.combine]||"ENVMAP_BLENDING_NONE"}function bm(i,e,t,n){const s=i.getContext(),r=t.defines;let a=t.vertexShader,c=t.fragmentShader;const o=vm(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=xm(t),u=ym(t),d=hm(t),g=fm(r),_=s.createProgram();let M,f,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(M=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Vs).join(`
`),M.length>0&&(M+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Vs).join(`
`),f.length>0&&(f+=`
`)):(M=[Wc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Vs).join(`
`),f=[Wc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Qn?"#define TONE_MAPPING":"",t.toneMapping!==Qn?it.tonemapping_pars_fragment:"",t.toneMapping!==Qn?lm("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",it.colorspace_pars_fragment,am("linearToOutputTexel",t.outputColorSpace),cm(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Vs).join(`
`)),a=Yo(a),a=Gc(a,t),a=Hc(a,t),c=Yo(c),c=Gc(c,t),c=Hc(c,t),a=Vc(a),c=Vc(c),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,M=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,f=["#define varying in",t.glslVersion===Go?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Go?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const v=p+M+a,E=p+f+c,y=Bc(s,s.VERTEX_SHADER,v),T=Bc(s,s.FRAGMENT_SHADER,E);s.attachShader(_,y),s.attachShader(_,T),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function w(A){if(i.debug.checkShaderErrors){const L=s.getProgramInfoLog(_)||"",U=s.getShaderInfoLog(y)||"",P=s.getShaderInfoLog(T)||"",k=L.trim(),z=U.trim(),B=P.trim();let G=!0,Q=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,y,T);else{const $=zc(s,y,"vertex"),te=zc(s,T,"fragment");Mt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+k+`
`+$+`
`+te)}else k!==""?Je("WebGLProgram: Program Info Log:",k):(z===""||B==="")&&(Q=!1);Q&&(A.diagnostics={runnable:G,programLog:k,vertexShader:{log:z,prefix:M},fragmentShader:{log:B,prefix:f}})}s.deleteShader(y),s.deleteShader(T),m=new Xr(s,_),x=um(s,_)}let m;this.getUniforms=function(){return m===void 0&&w(this),m};let x;this.getAttributes=function(){return x===void 0&&w(this),x};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(_,nm)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=im++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=y,this.fragmentShader=T,this}let wm=0;class Em{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Tm(e),t.set(e,n)),n}}class Tm{constructor(e){this.id=wm++,this.code=e,this.usedTimes=0}}function Am(i){return i===Di||i===js||i===er}function Rm(i,e,t,n,s,r){const a=new Ml,c=new Em,o=new Set,l=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(m){return o.add(m),m===0?"uv":`uv${m}`}function _(m,x,C,A,L,U){const P=A.fog,k=L.geometry,z=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?A.environment:null,B=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,G=e.get(m.envMap||z,B),Q=d[m.type];let $=n.precision;m.precision!==null&&($=n.getMaxPrecision(m.precision),$!==m.precision&&Je("WebGLProgram.getParameters:",m.precision,"not supported, using",$,"instead."));const te=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,ue=te!==void 0?te.length:0;let Te=0;k.morphAttributes.position!==void 0&&(Te=1),k.morphAttributes.normal!==void 0&&(Te=2),k.morphAttributes.color!==void 0&&(Te=3);let Fe,D,ie,le;if(Q){const ye=Pn[Q];Fe=ye.vertexShader,D=ye.fragmentShader}else{Fe=m.vertexShader,D=m.fragmentShader;const ye=c.getVertexShaderStage(m),st=c.getFragmentShaderStage(m);c.update(m,ye,st),ie=ye.id,le=st.id}const me=i.getRenderTarget(),he=i.state.buffers.depth.getReversed(),Be=L.isInstancedMesh===!0,rt=L.isBatchedMesh===!0,Ce=!!m.map,et=!!m.matcap,tt=!!G,$e=tt&&G.isPMREMTexture===!0,at=!!m.aoMap,ze=!!m.lightMap,Lt=!!m.bumpMap&&m.wireframe===!1,H=!!m.normalMap,Me=!!m.displacementMap,se=!!m.emissiveMap,we=!!m.metalnessMap,Re=!!m.roughnessMap,Ve=m.anisotropy>0,F=m.clearcoat>0,ct=m.diffuseRoughness>0,gt=m.dispersion>0,mt=m.retroreflectivity>0,ce=m.iridescence>0,bt=m.sheen>0,ke=m.transmission>0,Xe=Ve&&!!m.anisotropyMap,R=F&&!!m.clearcoatMap,S=F&&!!m.clearcoatNormalMap,V=F&&!!m.clearcoatRoughnessMap,re=ct&&!!m.diffuseRoughnessMap,ne=ce&&!!m.iridescenceMap,de=ce&&!!m.iridescenceThicknessMap,ge=bt&&!!m.sheenColorMap,j=bt&&!!m.sheenRoughnessMap,ee=!!m.specularMap,pe=!!m.specularColorMap,Pe=!!m.specularIntensityMap,I=ke&&!!m.transmissionMap,J=ke&&!!m.thicknessMap,ae=!!m.gradientMap,fe=!!m.alphaMap,xe=m.alphaTest>0,Se=!!m.alphaHash,qe=!!m.extensions;let oe=Qn;m.toneMapped&&(me===null||me.isXRRenderTarget===!0)&&(oe=i.toneMapping);const nt=$e?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,Oe={shaderID:Q,shaderType:m.type,shaderName:m.name,vertexShader:Fe,fragmentShader:D,defines:m.defines,customVertexShaderID:ie,customFragmentShaderID:le,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:$,batching:rt,batchingColor:rt&&L._colorsTexture!==null,instancing:Be,instancingColor:Be&&L.instanceColor!==null,instancingMorph:Be&&L.morphTexture!==null,outputColorSpace:me===null?i.outputColorSpace:me.isXRRenderTarget===!0?me.texture.colorSpace:ut.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:Ce,matcap:et,envMap:tt,envMapMode:tt&&G.mapping,envMapPMREM:$e,envMapMaxLod:$e?nt.length-1:null,envMapSize:$e?nt[0].width:null,aoMap:at,lightMap:ze,bumpMap:Lt,normalMap:H,displacementMap:Me,emissiveMap:se,normalMapObjectSpace:H&&m.normalMapType===bh,normalMapTangentSpace:H&&m.normalMapType===Pa,packedNormalMap:H&&m.normalMapType===Pa&&Am(m.normalMap.format),metalnessMap:we,roughnessMap:Re,anisotropy:Ve,anisotropyMap:Xe,clearcoat:F,clearcoatMap:R,clearcoatNormalMap:S,clearcoatRoughnessMap:V,diffuseRoughness:ct,diffuseRoughnessMap:re,dispersion:gt,retroreflection:mt,iridescence:ce,iridescenceMap:ne,iridescenceThicknessMap:de,sheen:bt,sheenColorMap:ge,sheenRoughnessMap:j,specularMap:ee,specularColorMap:pe,specularIntensityMap:Pe,transmission:ke,transmissionMap:I,thicknessMap:J,gradientMap:ae,opaque:m.transparent===!1&&m.blending===xs&&m.alphaToCoverage===!1,alphaMap:fe,alphaTest:xe,alphaHash:Se,combine:m.combine,mapUv:Ce&&g(m.map.channel),aoMapUv:at&&g(m.aoMap.channel),lightMapUv:ze&&g(m.lightMap.channel),bumpMapUv:Lt&&g(m.bumpMap.channel),normalMapUv:H&&g(m.normalMap.channel),displacementMapUv:Me&&g(m.displacementMap.channel),emissiveMapUv:se&&g(m.emissiveMap.channel),metalnessMapUv:we&&g(m.metalnessMap.channel),roughnessMapUv:Re&&g(m.roughnessMap.channel),anisotropyMapUv:Xe&&g(m.anisotropyMap.channel),clearcoatMapUv:R&&g(m.clearcoatMap.channel),clearcoatNormalMapUv:S&&g(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&g(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:re&&g(m.diffuseRoughnessMap.channel),iridescenceMapUv:ne&&g(m.iridescenceMap.channel),iridescenceThicknessMapUv:de&&g(m.iridescenceThicknessMap.channel),sheenColorMapUv:ge&&g(m.sheenColorMap.channel),sheenRoughnessMapUv:j&&g(m.sheenRoughnessMap.channel),specularMapUv:ee&&g(m.specularMap.channel),specularColorMapUv:pe&&g(m.specularColorMap.channel),specularIntensityMapUv:Pe&&g(m.specularIntensityMap.channel),transmissionMapUv:I&&g(m.transmissionMap.channel),thicknessMapUv:J&&g(m.thicknessMap.channel),alphaMapUv:fe&&g(m.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(H||Ve),vertexNormals:!!k.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!k.attributes.uv&&(Ce||fe),fog:!!P,useFog:m.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||k.attributes.normal===void 0&&H===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:he,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:ue,morphTextureStride:Te,numSunLights:x.sun.length,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numSunLightShadows:x.sunShadowMap.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbeGrids:U.filter(ye=>ye.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:oe,decodeVideoTexture:Ce&&m.map.isVideoTexture===!0&&ut.getTransfer(m.map.colorSpace)===St,decodeVideoTextureEmissive:se&&m.emissiveMap.isVideoTexture===!0&&ut.getTransfer(m.emissiveMap.colorSpace)===St,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===Ut,flipSided:m.side===nn,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:qe&&m.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qe&&m.extensions.multiDraw===!0||rt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return Oe.vertexUv1s=o.has(1),Oe.vertexUv2s=o.has(2),Oe.vertexUv3s=o.has(3),o.clear(),Oe}function M(m){const x=[];if(m.shaderID?x.push(m.shaderID):(x.push(m.customVertexShaderID),x.push(m.customFragmentShaderID)),m.defines!==void 0)for(const C in m.defines)x.push(C),x.push(m.defines[C]);return m.isRawShaderMaterial===!1&&(f(x,m),p(x,m)),x.push(m.customProgramCacheKey),x.join()}function f(m,x){m.push(x.precision),m.push(x.outputColorSpace),m.push(x.envMapMode),m.push(x.envMapPMREM),m.push(x.envMapMaxLod),m.push(x.envMapSize),m.push(x.mapUv),m.push(x.alphaMapUv),m.push(x.lightMapUv),m.push(x.aoMapUv),m.push(x.bumpMapUv),m.push(x.normalMapUv),m.push(x.displacementMapUv),m.push(x.emissiveMapUv),m.push(x.metalnessMapUv),m.push(x.roughnessMapUv),m.push(x.anisotropyMapUv),m.push(x.clearcoatMapUv),m.push(x.clearcoatNormalMapUv),m.push(x.clearcoatRoughnessMapUv),m.push(x.diffuseRoughnessMapUv),m.push(x.iridescenceMapUv),m.push(x.iridescenceThicknessMapUv),m.push(x.sheenColorMapUv),m.push(x.sheenRoughnessMapUv),m.push(x.specularMapUv),m.push(x.specularColorMapUv),m.push(x.specularIntensityMapUv),m.push(x.transmissionMapUv),m.push(x.thicknessMapUv),m.push(x.combine),m.push(x.fogExp2),m.push(x.sizeAttenuation),m.push(x.morphTargetsCount),m.push(x.numSunLights),m.push(x.numDirLights),m.push(x.numPointLights),m.push(x.numSpotLights),m.push(x.numSpotLightMaps),m.push(x.numHemiLights),m.push(x.numRectAreaLights),m.push(x.numSunLightShadows),m.push(x.numDirLightShadows),m.push(x.numPointLightShadows),m.push(x.numSpotLightShadows),m.push(x.numSpotLightShadowsWithMaps),m.push(x.numLightProbeGrids),m.push(x.shadowMapType),m.push(x.toneMapping),m.push(x.numClippingPlanes),m.push(x.numClipIntersection),m.push(x.depthPacking)}function p(m,x){a.disableAll(),x.instancing&&a.enable(0),x.instancingColor&&a.enable(1),x.instancingMorph&&a.enable(2),x.matcap&&a.enable(3),x.envMap&&a.enable(4),x.normalMapObjectSpace&&a.enable(5),x.normalMapTangentSpace&&a.enable(6),x.clearcoat&&a.enable(7),x.iridescence&&a.enable(8),x.alphaTest&&a.enable(9),x.vertexColors&&a.enable(10),x.vertexAlphas&&a.enable(11),x.vertexUv1s&&a.enable(12),x.vertexUv2s&&a.enable(13),x.vertexUv3s&&a.enable(14),x.vertexTangents&&a.enable(15),x.anisotropy&&a.enable(16),x.alphaHash&&a.enable(17),x.batching&&a.enable(18),x.dispersion&&a.enable(19),x.retroreflection&&a.enable(24),x.diffuseRoughness&&a.enable(25),x.batchingColor&&a.enable(20),x.gradientMap&&a.enable(21),x.packedNormalMap&&a.enable(22),x.vertexNormals&&a.enable(23),m.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reversedDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.decodeVideoTextureEmissive&&a.enable(20),x.alphaToCoverage&&a.enable(21),x.numLightProbeGrids>0&&a.enable(22),x.hasPositionAttribute&&a.enable(23),m.push(a.mask)}function v(m){const x=d[m.type];let C;if(x){const A=Pn[x];C=zh.clone(A.uniforms)}else C=m.uniforms;return C}function E(m,x){let C=h.get(x);return C!==void 0?++C.usedTimes:(C=new bm(i,x,m,s),l.push(C),h.set(x,C)),C}function y(m){if(--m.usedTimes===0){const x=l.indexOf(m);l[x]=l[l.length-1],l.pop(),h.delete(m.cacheKey),m.destroy()}}function T(m){c.remove(m)}function w(){c.dispose()}return{getParameters:_,getProgramCacheKey:M,getUniforms:v,acquireProgram:E,releaseProgram:y,releaseShaderCache:T,programs:l,dispose:w}}function Cm(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let c=i.get(a);return c===void 0&&(c={},i.set(a,c)),c}function n(a){i.delete(a)}function s(a,c,o){i.get(a)[c]=o}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Pm(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Xc(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Yc(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let g=0;return d.isInstancedMesh&&(g+=2),d.isSkinnedMesh&&(g+=1),g}function c(d,g,_,M,f,p){let v=i[e];return v===void 0?(v={id:d.id,object:d,geometry:g,material:_,materialVariant:a(d),groupOrder:M,renderOrder:d.renderOrder,z:f,group:p},i[e]=v):(v.id=d.id,v.object=d,v.geometry=g,v.material=_,v.materialVariant=a(d),v.groupOrder=M,v.renderOrder=d.renderOrder,v.z=f,v.group=p),e++,v}function o(d,g,_,M,f,p,v){v.reversedDepth===!0&&(f=-f);const E=c(d,g,_,M,f,p);_.transmission>0?n.push(E):_.transparent===!0?s.push(E):t.push(E)}function l(d,g,_,M,f,p){const v=c(d,g,_,M,f,p);_.transmission>0?n.unshift(v):_.transparent===!0?s.unshift(v):t.unshift(v)}function h(d,g){t.length>1&&t.sort(d||Pm),n.length>1&&n.sort(g||Xc),s.length>1&&s.sort(g||Xc)}function u(){for(let d=e,g=i.length;d<g;d++){const _=i[d];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:u,sort:h}}function Lm(){let i=new WeakMap;function e(n,s){const r=i.get(n);let a;return r===void 0?(a=new Yc,i.set(n,[a])):s>=r.length?(a=new Yc,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Im(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new O,color:new We};break;case"SpotLight":t={position:new O,direction:new O,color:new We,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new We,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new We,groundColor:new We};break;case"RectAreaLight":t={color:new We,position:new O,halfWidth:new O,halfHeight:new O};break}return i[e.id]=t,t}}}function Dm(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let Fm=0;function Nm(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Um(i){const e=new Im,t=Dm(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new O,r=new Qe,a=new Qe;function c(l){let h=0,u=0,d=0,g=0,_=0,M=0,f=0,p=0,v=0,E=0,y=0,T=0,w=0,m=0,x=0,C=0;l.sort(Nm);for(let L=0,U=l.length;L<U;L++){const P=l[L],k=P.color,z=P.intensity,B=P.distance;let G=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Di?G=P.shadow.map.texture:G=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=k.r*z,u+=k.g*z,d+=k.b*z;else if(P.isSunLight){const Q=e.get(P);if(Q.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const $=P.shadow,te=t.get(P);te.shadowIntensity=$.intensity,te.shadowBias=$.bias,te.shadowNormalBias=$.normalBias,te.shadowRadius=$.radius,te.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),n.sunShadow[_]=te,n.sunShadowMap[_]=G;const ue=$.getViewportCount();for(let Te=0;Te<ue;Te++)n.sunShadowMatrix[M+Te]=$.getMatrix(Te),n.sunShadowCascade[M+Te]=$._cascadeData[Te];M+=ue,_++}n.sun[g]=Q,g++}else if(P.isDirectionalLight){const Q=e.get(P);if(Q.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const $=P.shadow,te=t.get(P);te.shadowIntensity=$.intensity,te.shadowBias=$.bias,te.shadowNormalBias=$.normalBias,te.shadowRadius=$.radius,te.shadowMapSize=$.mapSize,n.directionalShadow[f]=te,n.directionalShadowMap[f]=G,n.directionalShadowMatrix[f]=P.shadow.matrix,T++}n.directional[f]=Q,f++}else if(P.isSpotLight){const Q=e.get(P);Q.position.setFromMatrixPosition(P.matrixWorld),Q.color.copy(k).multiplyScalar(z),Q.distance=B,Q.coneCos=Math.cos(P.angle),Q.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),Q.decay=P.decay,n.spot[v]=Q;const $=P.shadow;if(P.map&&(n.spotLightMap[x]=P.map,x++,$.updateMatrices(P),P.castShadow&&C++),n.spotLightMatrix[v]=$.matrix,P.castShadow){const te=t.get(P);te.shadowIntensity=$.intensity,te.shadowBias=$.bias,te.shadowNormalBias=$.normalBias,te.shadowRadius=$.radius,te.shadowMapSize=$.mapSize,n.spotShadow[v]=te,n.spotShadowMap[v]=G,m++}v++}else if(P.isRectAreaLight){const Q=e.get(P);Q.color.copy(k).multiplyScalar(z),Q.halfWidth.set(P.width*.5,0,0),Q.halfHeight.set(0,P.height*.5,0),n.rectArea[E]=Q,E++}else if(P.isPointLight){const Q=e.get(P);if(Q.color.copy(P.color).multiplyScalar(P.intensity),Q.distance=P.distance,Q.decay=P.decay,P.castShadow){const $=P.shadow,te=t.get(P);te.shadowIntensity=$.intensity,te.shadowBias=$.bias,te.shadowNormalBias=$.normalBias,te.shadowRadius=$.radius,te.shadowMapSize=$.mapSize,te.shadowCameraNear=$.camera.near,te.shadowCameraFar=$.camera.far,n.pointShadow[p]=te,n.pointShadowMap[p]=G,n.pointShadowMatrix[p]=P.shadow.matrix,w++}n.point[p]=Q,p++}else if(P.isHemisphereLight){const Q=e.get(P);Q.skyColor.copy(P.color).multiplyScalar(z),Q.groundColor.copy(P.groundColor).multiplyScalar(z),n.hemi[y]=Q,y++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=be.LTC_FLOAT_1,n.rectAreaLTC2=be.LTC_FLOAT_2):(n.rectAreaLTC1=be.LTC_HALF_1,n.rectAreaLTC2=be.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const A=n.hash;(A.sunLength!==g||A.directionalLength!==f||A.pointLength!==p||A.spotLength!==v||A.rectAreaLength!==E||A.hemiLength!==y||A.numSunShadows!==_||A.numDirectionalShadows!==T||A.numPointShadows!==w||A.numSpotShadows!==m||A.numSpotMaps!==x)&&(n.sun.length=g,n.directional.length=f,n.spot.length=v,n.rectArea.length=E,n.point.length=p,n.hemi.length=y,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=m,n.spotShadowMap.length=m,n.spotLightMatrix.length=m+x-C,n.spotLightMap.length=x,n.numSpotLightShadowsWithMaps=C,A.sunLength=g,A.directionalLength=f,A.pointLength=p,A.spotLength=v,A.rectAreaLength=E,A.hemiLength=y,A.numSunShadows=_,A.numDirectionalShadows=T,A.numPointShadows=w,A.numSpotShadows=m,A.numSpotMaps=x,n.version=Fm++)}function o(l,h){let u=0,d=0,g=0,_=0,M=0,f=0;const p=h.matrixWorldInverse;for(let v=0,E=l.length;v<E;v++){const y=l[v];if(y.isSunLight){const T=n.sun[u];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(p),u++}else if(y.isDirectionalLight){const T=n.directional[d];T.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(p),d++}else if(y.isSpotLight){const T=n.spot[_];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(p),T.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(p),_++}else if(y.isRectAreaLight){const T=n.rectArea[M];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(p),a.identity(),r.copy(y.matrixWorld),r.premultiply(p),a.extractRotation(r),T.halfWidth.set(y.width*.5,0,0),T.halfHeight.set(0,y.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),M++}else if(y.isPointLight){const T=n.point[g];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(p),g++}else if(y.isHemisphereLight){const T=n.hemi[f];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(p),f++}}}return{setup:c,setupView:o,state:n}}function qc(i){const e=new Um(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function c(u){n.push(u)}function o(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function l(u){e.setupView(t,u)}const h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:o,setupLightsView:l,pushLight:a,pushShadow:c}}function Om(i){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let c;return a===void 0?(c=new qc(i),e.set(s,[c])):r>=a.length?(c=new qc(i),a.push(c)):c=a[r],c}function n(){e=new WeakMap}return{get:t,dispose:n}}const Bm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,km=`uniform sampler2D shadow_pass;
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
}`,zm=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],Gm=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],$c=new Qe,zs=new O,Io=new O;function Hm(i,e,t){let n=new As;const s=new je,r=new je,a=new At,c=new Hh,o=new Vh,l={},h=t.maxTextureSize,u={[Pi]:nn,[nn]:Pi,[Ut]:Ut},d=new _i({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new je},radius:{value:4}},vertexShader:Bm,fragmentShader:km}),g=d.clone();g.defines.HORIZONTAL_PASS=1;const _=new rn;_.setAttribute("position",new jn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new Dt(_,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ws;let p=this.type;this.render=function(w,m,x){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||w.length===0)return;this.type===Jo&&(Je("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ws);const C=i.getRenderTarget(),A=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),U=i.state;U.setBlending($i),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const P=p!==this.type;P&&m.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(z=>z.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,z=w.length;k<z;k++){const B=w[k],G=B.shadow;if(G===void 0){Je("WebGLShadowMap:",B,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);const Q=G.getFrameExtents();s.multiply(Q),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Q.x),s.x=r.x*Q.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Q.y),s.y=r.y*Q.y,G.mapSize.y=r.y));const $=i.state.buffers.depth.getReversed();if(G.camera._reversedDepth=$,G.map===null||P===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===Ms){if(B.isPointLight){Je("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new Nn(s.x,s.y,{format:Di,type:On,minFilter:cn,magFilter:cn,generateMipmaps:!1}),G.map.texture.name=B.name+".shadowMap",G.map.depthTexture=new Ji(s.x,s.y,gn),G.map.depthTexture.name=B.name+".shadowMapDepth",G.map.depthTexture.format=ei,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=It,G.map.depthTexture.magFilter=It}else B.isPointLight?(G.map=new ja(s.x),G.map.depthTexture=new Tl(s.x,Un)):(G.map=new Nn(s.x,s.y),G.map.depthTexture=new Ji(s.x,s.y,Un)),G.map.depthTexture.name=B.name+".shadowMap",G.map.depthTexture.format=ei,this.type===Ws?(G.map.depthTexture.compareFunction=$?ml:pl,G.map.depthTexture.minFilter=cn,G.map.depthTexture.magFilter=cn):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=It,G.map.depthTexture.magFilter=It);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);const te=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();B.isPointLight!==!0&&G.updateMatrices(B,x);const ue=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:x.layers;for(let Te=0;Te<te;Te++){const Fe=G.getCamera(Te);if(B.isPointLight){const D=G.camera,ie=G.matrix,le=B.distance||D.far;le!==D.far&&(D.far=le,D.updateProjectionMatrix()),zs.setFromMatrixPosition(B.matrixWorld),D.position.copy(zs),Io.copy(D.position),Io.add(zm[Te]),D.up.copy(Gm[Te]),D.lookAt(Io),D.updateMatrixWorld(),ie.makeTranslation(-zs.x,-zs.y,-zs.z),$c.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),G._frustum.setFromProjectionMatrix($c,D.coordinateSystem,D.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)i.setRenderTarget(G.map,Te),i.clear();else{Te===0&&(i.setRenderTarget(G.map),i.clear());const D=G.getViewport(Te);a.set(r.x*D.x,r.y*D.y,r.x*D.z,r.y*D.w),U.viewport(a)}n=G.getFrustum(Te),y(m,x,Fe,B,ue,this.type)}G.isPointLightShadow!==!0&&this.type===Ms&&v(G,x),G.needsUpdate=!1}p=this.type,f.needsUpdate=!1,i.setRenderTarget(C,A,L)};function v(w,m){const x=e.update(M);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,g.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,g.needsUpdate=!0),w.mapPass===null?w.mapPass=new Nn(s.x,s.y,{format:Di,type:On}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),d.uniforms.shadow_pass.value=w.map.depthTexture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(m,null,x,d,M,null),g.uniforms.shadow_pass.value=w.mapPass.texture,g.uniforms.resolution.value.set(w.map.width,w.map.height),g.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(m,null,x,g,M,null)}function E(w,m,x,C){let A=null;const L=x.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(L!==void 0)A=L;else if(A=x.isPointLight===!0?o:c,i.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){const U=A.uuid,P=m.uuid;let k=l[U];k===void 0&&(k={},l[U]=k);let z=k[P];z===void 0&&(z=A.clone(),k[P]=z,m.addEventListener("dispose",T)),A=z}if(A.visible=m.visible,A.wireframe=m.wireframe,C===Ms?A.side=m.shadowSide!==null?m.shadowSide:m.side:A.side=m.shadowSide!==null?m.shadowSide:u[m.side],A.alphaMap=m.alphaMap,A.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,A.map=m.map,A.clipShadows=m.clipShadows,A.clippingPlanes=m.clippingPlanes,A.clipIntersection=m.clipIntersection,A.displacementMap=m.displacementMap,A.displacementScale=m.displacementScale,A.displacementBias=m.displacementBias,A.wireframeLinewidth=m.wireframeLinewidth,A.linewidth=m.linewidth,x.isPointLight===!0&&A.isMeshDistanceMaterial===!0){const U=i.properties.get(A);U.light=x}return A}function y(w,m,x,C,A,L){if(w.visible===!1)return;if(w.layers.test(A)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&L===Ms)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,w.matrixWorld);const k=e.update(w),z=w.material;if(Array.isArray(z)){const B=k.groups;for(let G=0,Q=B.length;G<Q;G++){const $=B[G],te=z[$.materialIndex];if(te&&te.visible){const ue=E(w,te,C,L);w.onBeforeShadow(i,w,m,x,k,ue,$),i.renderBufferDirect(x,null,k,ue,w,$),w.onAfterShadow(i,w,m,x,k,ue,$)}}}else if(z.visible){const B=E(w,z,C,L);w.onBeforeShadow(i,w,m,x,k,B,null),i.renderBufferDirect(x,null,k,B,w,null),w.onAfterShadow(i,w,m,x,k,B,null)}}const P=w.children;for(let k=0,z=P.length;k<z;k++)y(P[k],m,x,C,A,L)}function T(w){w.target.removeEventListener("dispose",T);for(const x in l){const C=l[x],A=w.target.uuid;A in C&&(C[A].dispose(),delete C[A])}}}function Vm(i,e){function t(){let I=!1;const J=new At;let ae=null;const fe=new At(0,0,0,0);return{setMask:function(xe){ae!==xe&&!I&&(i.colorMask(xe,xe,xe,xe),ae=xe)},setLocked:function(xe){I=xe},setClear:function(xe,Se,qe,oe,nt){nt===!0&&(xe*=oe,Se*=oe,qe*=oe),J.set(xe,Se,qe,oe),fe.equals(J)===!1&&(i.clearColor(xe,Se,qe,oe),fe.copy(J))},reset:function(){I=!1,ae=null,fe.set(-1,0,0,0)}}}function n(){let I=!1,J=!1,ae=null,fe=null,xe=null;return{setReversed:function(Se){if(J!==Se){const qe=e.get("EXT_clip_control");Se?qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.ZERO_TO_ONE_EXT):qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.NEGATIVE_ONE_TO_ONE_EXT),J=Se;const oe=xe;xe=null,this.setClear(oe)}},getReversed:function(){return J},setTest:function(Se){Se?he(i.DEPTH_TEST):Be(i.DEPTH_TEST)},setMask:function(Se){ae!==Se&&!I&&(i.depthMask(Se),ae=Se)},setFunc:function(Se){if(J&&(Se=Rf[Se]),fe!==Se){switch(Se){case Yr:i.depthFunc(i.NEVER);break;case qr:i.depthFunc(i.ALWAYS);break;case $r:i.depthFunc(i.LESS);break;case ws:i.depthFunc(i.LEQUAL);break;case Zr:i.depthFunc(i.EQUAL);break;case Kr:i.depthFunc(i.GEQUAL);break;case Jr:i.depthFunc(i.GREATER);break;case Qr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}fe=Se}},setLocked:function(Se){I=Se},setClear:function(Se){xe!==Se&&(xe=Se,J&&(Se=1-Se),i.clearDepth(Se))},reset:function(){I=!1,ae=null,fe=null,xe=null,J=!1}}}function s(){let I=!1,J=null,ae=null,fe=null,xe=null,Se=null,qe=null,oe=null,nt=null;return{setTest:function(Oe){I||(Oe?he(i.STENCIL_TEST):Be(i.STENCIL_TEST))},setMask:function(Oe){J!==Oe&&!I&&(i.stencilMask(Oe),J=Oe)},setFunc:function(Oe,ye,st){(ae!==Oe||fe!==ye||xe!==st)&&(i.stencilFunc(Oe,ye,st),ae=Oe,fe=ye,xe=st)},setOp:function(Oe,ye,st){(Se!==Oe||qe!==ye||oe!==st)&&(i.stencilOp(Oe,ye,st),Se=Oe,qe=ye,oe=st)},setLocked:function(Oe){I=Oe},setClear:function(Oe){nt!==Oe&&(i.clearStencil(Oe),nt=Oe)},reset:function(){I=!1,J=null,ae=null,fe=null,xe=null,Se=null,qe=null,oe=null,nt=null}}}const r=new t,a=new n,c=new s;let o={};const l=new WeakMap;let h={},u={},d={},g=new WeakMap,_=[],M=null,f=!1,p=null,v=null,E=null,y=null,T=null,w=null,m=null,x=new We(0,0,0),C=0,A=!1,L=null,U=null,P=null,k=null,z=null;const B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,Q=0;const $=i.getParameter(i.VERSION);$.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec($)[1]),G=Q>=1):$.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),G=Q>=2);let te=null,ue={};const Te=i.getParameter(i.SCISSOR_BOX),Fe=i.getParameter(i.VIEWPORT),D=new At().fromArray(Te),ie=new At().fromArray(Fe);function le(I,J,ae,fe){const xe=new Uint8Array(4),Se=i.createTexture();i.bindTexture(I,Se),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let qe=0;qe<ae;qe++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(J,0,i.RGBA,1,1,fe,0,i.RGBA,i.UNSIGNED_BYTE,xe):i.texImage2D(J+qe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,xe);return Se}const me={};me[i.TEXTURE_2D]=le(i.TEXTURE_2D,i.TEXTURE_2D,1),me[i.TEXTURE_CUBE_MAP]=le(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),me[i.TEXTURE_2D_ARRAY]=le(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),me[i.TEXTURE_3D]=le(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),c.setClear(0),he(i.DEPTH_TEST),a.setFunc(ws),H(!1),Me(Oo),he(i.CULL_FACE),ze($i);function he(I){h[I]!==!0&&(i.enable(I),h[I]=!0)}function Be(I){h[I]!==!1&&(i.disable(I),h[I]=!1)}function rt(I,J){return I===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===J&&d[i.READ_FRAMEBUFFER]===J?!1:(i.bindFramebuffer(i.FRAMEBUFFER,J),d[i.DRAW_FRAMEBUFFER]=J,d[i.READ_FRAMEBUFFER]=J,!0):d[I]===J?!1:(i.bindFramebuffer(I,J),d[I]=J,!0)}function Ce(I){return I===i.FRAMEBUFFER&&(I=i.DRAW_FRAMEBUFFER),d[I]||null}function et(I,J){let ae=_,fe=!1;if(I){ae=g.get(J),ae===void 0&&(ae=[],g.set(J,ae));const xe=I.textures;if(ae.length!==xe.length||ae[0]!==i.COLOR_ATTACHMENT0){for(let Se=0,qe=xe.length;Se<qe;Se++)ae[Se]=i.COLOR_ATTACHMENT0+Se;ae.length=xe.length,fe=!0}}else ae[0]!==i.BACK&&(ae[0]=i.BACK,fe=!0);fe&&i.drawBuffers(ae)}function tt(I){return M!==I?(i.useProgram(I),M=I,!0):!1}const $e={[qi]:i.FUNC_ADD,[nh]:i.FUNC_SUBTRACT,[ih]:i.FUNC_REVERSE_SUBTRACT};$e[sh]=i.MIN,$e[rh]=i.MAX;const at={[ah]:i.ZERO,[oh]:i.ONE,[lh]:i.SRC_COLOR,[Qo]:i.SRC_ALPHA,[ph]:i.SRC_ALPHA_SATURATE,[uh]:i.DST_COLOR,[hh]:i.DST_ALPHA,[ch]:i.ONE_MINUS_SRC_COLOR,[jo]:i.ONE_MINUS_SRC_ALPHA,[dh]:i.ONE_MINUS_DST_COLOR,[fh]:i.ONE_MINUS_DST_ALPHA,[mh]:i.CONSTANT_COLOR,[gh]:i.ONE_MINUS_CONSTANT_COLOR,[_h]:i.CONSTANT_ALPHA,[vh]:i.ONE_MINUS_CONSTANT_ALPHA};function ze(I,J,ae,fe,xe,Se,qe,oe,nt,Oe){if(I===$i){f===!0&&(Be(i.BLEND),f=!1);return}if(f===!1&&(he(i.BLEND),f=!0),I!==th){if(I!==p||Oe!==A){if((v!==qi||T!==qi)&&(i.blendEquation(i.FUNC_ADD),v=qi,T=qi),Oe)switch(I){case xs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Li:i.blendFunc(i.ONE,i.ONE);break;case Bo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ko:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Mt("WebGLState: Invalid blending: ",I);break}else switch(I){case xs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Li:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Bo:Mt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ko:Mt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Mt("WebGLState: Invalid blending: ",I);break}E=null,y=null,w=null,m=null,x.set(0,0,0),C=0,p=I,A=Oe}return}xe=xe||J,Se=Se||ae,qe=qe||fe,(J!==v||xe!==T)&&(i.blendEquationSeparate($e[J],$e[xe]),v=J,T=xe),(ae!==E||fe!==y||Se!==w||qe!==m)&&(i.blendFuncSeparate(at[ae],at[fe],at[Se],at[qe]),E=ae,y=fe,w=Se,m=qe),(oe.equals(x)===!1||nt!==C)&&(i.blendColor(oe.r,oe.g,oe.b,nt),x.copy(oe),C=nt),p=I,A=!1}function Lt(I,J){I.side===Ut?Be(i.CULL_FACE):he(i.CULL_FACE);let ae=I.side===nn;J&&(ae=!ae),H(ae),I.blending===xs&&I.transparent===!1?ze($i):ze(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);const fe=I.stencilWrite;c.setTest(fe),fe&&(c.setMask(I.stencilWriteMask),c.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),c.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),we(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?he(i.SAMPLE_ALPHA_TO_COVERAGE):Be(i.SAMPLE_ALPHA_TO_COVERAGE)}function H(I){L!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),L=I)}function Me(I){I!==jc?(he(i.CULL_FACE),I!==U&&(I===Oo?i.cullFace(i.BACK):I===eh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Be(i.CULL_FACE),U=I}function se(I){I!==P&&(G&&i.lineWidth(I),P=I)}function we(I,J,ae){I?(he(i.POLYGON_OFFSET_FILL),(k!==J||z!==ae)&&(k=J,z=ae,a.getReversed()&&(J=-J,ae=-ae),i.polygonOffset(J,ae))):Be(i.POLYGON_OFFSET_FILL)}function Re(I){I?he(i.SCISSOR_TEST):Be(i.SCISSOR_TEST)}function Ve(I){I===void 0&&(I=i.TEXTURE0+B-1),te!==I&&(i.activeTexture(I),te=I)}function F(I,J,ae){ae===void 0&&(te===null?ae=i.TEXTURE0+B-1:ae=te);let fe=ue[ae];fe===void 0&&(fe={type:void 0,texture:void 0},ue[ae]=fe),(fe.type!==I||fe.texture!==J)&&(te!==ae&&(i.activeTexture(ae),te=ae),i.bindTexture(I,J||me[I]),fe.type=I,fe.texture=J)}function ct(){const I=ue[te];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function gt(){try{i.compressedTexImage2D(...arguments)}catch(I){Mt("WebGLState:",I)}}function mt(){try{i.compressedTexImage3D(...arguments)}catch(I){Mt("WebGLState:",I)}}function ce(){try{i.texSubImage2D(...arguments)}catch(I){Mt("WebGLState:",I)}}function bt(){try{i.texSubImage3D(...arguments)}catch(I){Mt("WebGLState:",I)}}function ke(){try{i.compressedTexSubImage2D(...arguments)}catch(I){Mt("WebGLState:",I)}}function Xe(){try{i.compressedTexSubImage3D(...arguments)}catch(I){Mt("WebGLState:",I)}}function R(){try{i.texStorage2D(...arguments)}catch(I){Mt("WebGLState:",I)}}function S(){try{i.texStorage3D(...arguments)}catch(I){Mt("WebGLState:",I)}}function V(){try{i.texImage2D(...arguments)}catch(I){Mt("WebGLState:",I)}}function re(){try{i.texImage3D(...arguments)}catch(I){Mt("WebGLState:",I)}}function ne(I){return u[I]!==void 0?u[I]:i.getParameter(I)}function de(I,J){u[I]!==J&&(i.pixelStorei(I,J),u[I]=J)}function ge(I){D.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),D.copy(I))}function j(I){ie.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),ie.copy(I))}function ee(I,J){let ae=l.get(J);ae===void 0&&(ae=new WeakMap,l.set(J,ae));let fe=ae.get(I);fe===void 0&&(fe=i.getUniformBlockIndex(J,I.name),i.uniformBlockBinding(J,fe,fe),ae.set(I,fe))}function pe(I,J,ae){const xe=l.get(J).get(I);o[xe]!==ae&&(i.bindBufferBase(i.UNIFORM_BUFFER,xe,ae),o[xe]=ae)}function Pe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},te=null,ue={},d={},o={},g=new WeakMap,_=[],M=null,f=!1,p=null,v=null,E=null,y=null,T=null,w=null,m=null,x=new We(0,0,0),C=0,A=!1,L=null,U=null,P=null,k=null,z=null,D.set(0,0,i.canvas.width,i.canvas.height),ie.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),c.reset()}return{buffers:{color:r,depth:a,stencil:c},enable:he,disable:Be,bindFramebuffer:rt,getBoundFramebuffer:Ce,drawBuffers:et,useProgram:tt,setBlending:ze,setMaterial:Lt,setFlipSided:H,setCullFace:Me,setLineWidth:se,setPolygonOffset:we,setScissorTest:Re,activeTexture:Ve,bindTexture:F,unbindTexture:ct,compressedTexImage2D:gt,compressedTexImage3D:mt,texImage2D:V,texImage3D:re,pixelStorei:de,getParameter:ne,updateUBOMapping:ee,uniformBlockBinding:pe,texStorage2D:R,texStorage3D:S,texSubImage2D:ce,texSubImage3D:bt,compressedTexSubImage2D:ke,compressedTexSubImage3D:Xe,scissor:ge,viewport:j,reset:Pe}}function Wm(i,e,t,n,s,r,a){const c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new je,h=new WeakMap,u=new Set;let d;const g=new WeakMap,_=new Set,M=new FinalizationRegistry(R=>_.delete(R));let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(R,S){return f?new OffscreenCanvas(R,S):La("canvas")}function v(R,S,V){let re=1;const ne=Xe(R);if((ne.width>V||ne.height>V)&&(re=V/Math.max(ne.width,ne.height)),re<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const de=Math.floor(re*ne.width),ge=Math.floor(re*ne.height);d===void 0&&(d=p(de,ge));const j=S?p(de,ge):d;return j.width=de,j.height=ge,j.getContext("2d").drawImage(R,0,0,de,ge),Je("WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+de+"x"+ge+")."),j}else return"data"in R&&Je("WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),R;return R}function E(R){return R.type===gn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function y(R){i.generateMipmap(R)}function T(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(R,S,V,re,ne,de=!1){if(R!==null){if(i[R]!==void 0)return i[R];Je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let ge;re&&(ge=e.get("EXT_texture_norm16"),ge||Je("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=S;if(S===i.RED&&(V===i.FLOAT&&(j=i.R32F),V===i.HALF_FLOAT&&(j=i.R16F),V===i.UNSIGNED_BYTE&&(j=i.R8),V===i.UNSIGNED_SHORT&&ge&&(j=ge.R16_EXT),V===i.SHORT&&ge&&(j=ge.R16_SNORM_EXT)),S===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(j=i.R8UI),V===i.UNSIGNED_SHORT&&(j=i.R16UI),V===i.UNSIGNED_INT&&(j=i.R32UI),V===i.BYTE&&(j=i.R8I),V===i.SHORT&&(j=i.R16I),V===i.INT&&(j=i.R32I)),S===i.RG&&(V===i.FLOAT&&(j=i.RG32F),V===i.HALF_FLOAT&&(j=i.RG16F),V===i.UNSIGNED_BYTE&&(j=i.RG8),V===i.UNSIGNED_SHORT&&ge&&(j=ge.RG16_EXT),V===i.SHORT&&ge&&(j=ge.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(j=i.RG8UI),V===i.UNSIGNED_SHORT&&(j=i.RG16UI),V===i.UNSIGNED_INT&&(j=i.RG32UI),V===i.BYTE&&(j=i.RG8I),V===i.SHORT&&(j=i.RG16I),V===i.INT&&(j=i.RG32I)),S===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(j=i.RGB8UI),V===i.UNSIGNED_SHORT&&(j=i.RGB16UI),V===i.UNSIGNED_INT&&(j=i.RGB32UI),V===i.BYTE&&(j=i.RGB8I),V===i.SHORT&&(j=i.RGB16I),V===i.INT&&(j=i.RGB32I)),S===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),V===i.UNSIGNED_INT&&(j=i.RGBA32UI),V===i.BYTE&&(j=i.RGBA8I),V===i.SHORT&&(j=i.RGBA16I),V===i.INT&&(j=i.RGBA32I)),S===i.RGB&&(V===i.UNSIGNED_SHORT&&ge&&(j=ge.RGB16_EXT),V===i.SHORT&&ge&&(j=ge.RGB16_SNORM_EXT),V===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),S===i.RGBA){const ee=de?nr:ut.getTransfer(ne);V===i.FLOAT&&(j=i.RGBA32F),V===i.HALF_FLOAT&&(j=i.RGBA16F),V===i.UNSIGNED_BYTE&&(j=ee===St?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT&&ge&&(j=ge.RGBA16_EXT),V===i.SHORT&&ge&&(j=ge.RGBA16_SNORM_EXT),V===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function m(R,S){let V;return R?S===null||S===Un||S===Ki?V=i.DEPTH24_STENCIL8:S===gn?V=i.DEPTH32F_STENCIL8:S===Es&&(V=i.DEPTH24_STENCIL8,Je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Un||S===Ki?V=i.DEPTH_COMPONENT24:S===gn?V=i.DEPTH_COMPONENT32F:S===Es&&(V=i.DEPTH_COMPONENT16),V}function x(R,S){return E(R)===!0||R.isFramebufferTexture&&R.minFilter!==It&&R.minFilter!==cn?Math.log2(Math.max(S.width,S.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?S.mipmaps.length:1}function C(R){const S=new WeakRef(R);n.get(R).__ref=S,_.add(S),M.register(R,S,S)}function A(R){const S=n.get(R).__ref;S!==void 0&&(_.delete(S),M.unregister(S))}function L(R){P(R.target)}function U(R){k(R.target)}function P(R){R.removeEventListener("dispose",L),A(R),B(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&u.delete(R)}function k(R){R.removeEventListener("dispose",U),A(R),Q(R)}function z(){for(const R of _){const S=R.deref();S!==void 0&&(S.isRenderTarget===!0?k(S):P(S))}_.clear(),u.clear()}function B(R){const S=n.get(R);if(S.__webglInit===void 0)return;const V=R.source,re=g.get(V);if(re){const ne=re[S.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&G(R),Object.keys(re).length===0&&g.delete(V)}n.remove(R)}function G(R){const S=n.get(R);i.deleteTexture(S.__webglTexture);const V=R.source,re=g.get(V);delete re[S.__cacheKey],a.memory.textures--}function Q(R){const S=n.get(R);S.__depthDisposeCallback&&S.__depthDisposeCallback();const V=R.depthTexture;if(V&&V.renderTarget===R&&P(V),R.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(S.__webglFramebuffer[ne]))for(let de=0;de<S.__webglFramebuffer[ne].length;de++)i.deleteFramebuffer(S.__webglFramebuffer[ne][de]);else i.deleteFramebuffer(S.__webglFramebuffer[ne]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[ne])}else{if(Array.isArray(S.__webglFramebuffer))for(let ne=0;ne<S.__webglFramebuffer.length;ne++)i.deleteFramebuffer(S.__webglFramebuffer[ne]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let ne=0;ne<S.__webglColorRenderbuffer.length;ne++)S.__webglColorRenderbuffer[ne]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[ne]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const re=R.textures;for(let ne=0,de=re.length;ne<de;ne++){const ge=n.get(re[ne]);ge.__webglTexture&&(i.deleteTexture(ge.__webglTexture),a.memory.textures--),n.remove(re[ne])}n.remove(R)}let $=0;function te(){$=0}function ue(){return $}function Te(R){$=R}function Fe(){const R=$;return R>=s.maxTextures&&Je("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),$+=1,R}function D(R){const S=[];return S.push(R.wrapS),S.push(R.wrapT),S.push(R.wrapR||0),S.push(R.magFilter),S.push(R.minFilter),S.push(R.anisotropy),S.push(R.internalFormat),S.push(R.format),S.push(R.type),S.push(R.generateMipmaps),S.push(R.mipmapsAutoUpdate),S.push(R.premultiplyAlpha),S.push(R.flipY),S.push(R.unpackAlignment),S.push(R.colorSpace),S.join()}function ie(R,S){const V=n.get(R);if(R.isVideoTexture&&bt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&V.__version!==R.version){const re=R.image;if(re===null)Je("WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)Je("WebGLRenderer: Texture marked for update but image is incomplete");else{ze(V,R,S);return}}else R.isExternalTexture&&(V.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+S)}function le(R,S){const V=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&V.__version!==R.version){ze(V,R,S);return}else R.isExternalTexture&&(V.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+S)}function me(R,S){const V=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&V.__version!==R.version){ze(V,R,S);return}t.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+S)}function he(R,S){const V=n.get(R);if(R.version>0&&V.__version!==R.version){Lt(V,R,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+S)}const Be={[Ci]:i.REPEAT,[Kn]:i.CLAMP_TO_EDGE,[jr]:i.MIRRORED_REPEAT},rt={[It]:i.NEAREST,[Hr]:i.NEAREST_MIPMAP_NEAREST,[zo]:i.NEAREST_MIPMAP_LINEAR,[cn]:i.LINEAR,[Sh]:i.LINEAR_MIPMAP_NEAREST,[Zi]:i.LINEAR_MIPMAP_LINEAR},Ce={[Eh]:i.NEVER,[gl]:i.ALWAYS,[Th]:i.LESS,[pl]:i.LEQUAL,[Ah]:i.EQUAL,[ml]:i.GEQUAL,[Rh]:i.GREATER,[Ch]:i.NOTEQUAL};function et(R,S){let V=S.magFilter,re=S.minFilter;if(S.type===gn&&S.format!==ei&&S.format!==Zn&&e.has("OES_texture_float_linear")===!1&&((V!==It||re!==It&&re!==Hr)&&Sn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),V=It,re=re!==It&&re!==cn&&S.mipmaps.length>0?Hr:It),i.texParameteri(R,i.TEXTURE_WRAP_S,Be[S.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,Be[S.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,Be[S.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,rt[V]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,rt[re]),S.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,Ce[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===It||S.minFilter!==zo&&S.minFilter!==Zi||S.type===gn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){const ne=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,ne.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function tt(R,S){let V=!1;R.__webglInit===void 0&&(R.__webglInit=!0,S.addEventListener("dispose",L),C(S));const re=S.source;let ne=g.get(re);ne===void 0&&(ne={},g.set(re,ne));const de=D(S);if(de!==R.__cacheKey){ne[de]===void 0&&(ne[de]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,V=!0),ne[de].usedTimes++;const ge=ne[R.__cacheKey];ge!==void 0&&(ne[R.__cacheKey].usedTimes--,ge.usedTimes===0&&G(S)),R.__cacheKey=de,R.__webglTexture=ne[de].texture}return V}function $e(R,S,V){return Math.floor(Math.floor(R/V)/S)}function at(R,S,V,re){const de=R.updateRanges;if(de.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,V,re,S.data);else{de.sort((Pe,I)=>Pe.start-I.start);let ge=0;for(let Pe=1;Pe<de.length;Pe++){const I=de[ge],J=de[Pe],ae=I.start+I.count,fe=$e(J.start,S.width,4),xe=$e(I.start,S.width,4);J.start<=ae+1&&fe===xe&&$e(J.start+J.count-1,S.width,4)===fe?I.count=Math.max(I.count,J.start+J.count-I.start):(++ge,de[ge]=J)}de.length=ge+1;const j=t.getParameter(i.UNPACK_ROW_LENGTH),ee=t.getParameter(i.UNPACK_SKIP_PIXELS),pe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let Pe=0,I=de.length;Pe<I;Pe++){const J=de[Pe],ae=Math.floor(J.start/4),fe=Math.ceil(J.count/4),xe=ae%S.width,Se=Math.floor(ae/S.width),qe=fe,oe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,xe),t.pixelStorei(i.UNPACK_SKIP_ROWS,Se),t.texSubImage2D(i.TEXTURE_2D,0,xe,Se,qe,oe,V,re,S.data)}R.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,j),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ee),t.pixelStorei(i.UNPACK_SKIP_ROWS,pe)}}function ze(R,S,V){let re=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(re=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(re=i.TEXTURE_3D);const ne=tt(R,S),de=S.source;t.bindTexture(re,R.__webglTexture,i.TEXTURE0+V);const ge=n.get(de);if(de.version!==ge.__version||ne===!0){if(t.activeTexture(i.TEXTURE0+V),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){const oe=ut.getPrimaries(ut.workingColorSpace),nt=S.colorSpace===hi?null:ut.getPrimaries(S.colorSpace),Oe=S.colorSpace===hi||oe===nt?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Oe)}t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let ee=v(S.image,!1,s.maxTextureSize);ee=ke(S,ee);const pe=r.convert(S.format,S.colorSpace),Pe=r.convert(S.type);let I=w(S.internalFormat,pe,Pe,S.normalized,S.colorSpace,S.isVideoTexture);et(re,S);let J;const ae=S.mipmaps,fe=S.isVideoTexture!==!0,xe=ge.__version===void 0||ne===!0,Se=de.dataReady,qe=x(S,ee);if(S.isDepthTexture)I=m(S.format===Zn,S.type),xe&&(fe?t.texStorage2D(i.TEXTURE_2D,1,I,ee.width,ee.height):t.texImage2D(i.TEXTURE_2D,0,I,ee.width,ee.height,0,pe,Pe,null));else if(S.isDataTexture)if(ae.length>0){fe&&xe&&t.texStorage2D(i.TEXTURE_2D,qe,I,ae[0].width,ae[0].height);for(let oe=0,nt=ae.length;oe<nt;oe++)J=ae[oe],fe?Se&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,J.width,J.height,pe,Pe,J.data):t.texImage2D(i.TEXTURE_2D,oe,I,J.width,J.height,0,pe,Pe,J.data);S.generateMipmaps=!1}else fe?(xe&&t.texStorage2D(i.TEXTURE_2D,qe,I,ee.width,ee.height),Se&&at(S,ee,pe,Pe)):t.texImage2D(i.TEXTURE_2D,0,I,ee.width,ee.height,0,pe,Pe,ee.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){fe&&xe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,qe,I,ae[0].width,ae[0].height,ee.depth);for(let oe=0,nt=ae.length;oe<nt;oe++)if(J=ae[oe],S.format!==Dn)if(pe!==null)if(fe){if(Se)if(S.layerUpdates.size>0){const Oe=Ac(J.width,J.height,S.format,S.type);for(const ye of S.layerUpdates){const st=J.data.subarray(ye*Oe/J.data.BYTES_PER_ELEMENT,(ye+1)*Oe/J.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,ye,J.width,J.height,1,pe,st)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,0,J.width,J.height,ee.depth,pe,J.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,oe,I,J.width,J.height,ee.depth,0,J.data,0,0);else Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else fe?Se&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,0,J.width,J.height,ee.depth,pe,Pe,J.data):t.texImage3D(i.TEXTURE_2D_ARRAY,oe,I,J.width,J.height,ee.depth,0,pe,Pe,J.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{fe&&xe&&t.texStorage2D(i.TEXTURE_2D,qe,I,ae[0].width,ae[0].height);for(let oe=0,nt=ae.length;oe<nt;oe++)J=ae[oe],S.format!==Dn?pe!==null?fe?Se&&t.compressedTexSubImage2D(i.TEXTURE_2D,oe,0,0,J.width,J.height,pe,J.data):t.compressedTexImage2D(i.TEXTURE_2D,oe,I,J.width,J.height,0,J.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):fe?Se&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,J.width,J.height,pe,Pe,J.data):t.texImage2D(i.TEXTURE_2D,oe,I,J.width,J.height,0,pe,Pe,J.data)}else if(S.isDataArrayTexture)if(fe){if(xe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,qe,I,ee.width,ee.height,ee.depth),Se)if(S.layerUpdates.size>0){const oe=Ac(ee.width,ee.height,S.format,S.type);for(const nt of S.layerUpdates){const Oe=ee.data.subarray(nt*oe/ee.data.BYTES_PER_ELEMENT,(nt+1)*oe/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,nt,ee.width,ee.height,1,pe,Pe,Oe)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,pe,Pe,ee.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,I,ee.width,ee.height,ee.depth,0,pe,Pe,ee.data);else if(S.isData3DTexture)fe?(xe&&t.texStorage3D(i.TEXTURE_3D,qe,I,ee.width,ee.height,ee.depth),Se&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,pe,Pe,ee.data)):t.texImage3D(i.TEXTURE_3D,0,I,ee.width,ee.height,ee.depth,0,pe,Pe,ee.data);else if(S.isFramebufferTexture){if(xe)if(fe)t.texStorage2D(i.TEXTURE_2D,qe,I,ee.width,ee.height);else{let oe=ee.width,nt=ee.height;for(let Oe=0;Oe<qe;Oe++)t.texImage2D(i.TEXTURE_2D,Oe,I,oe,nt,0,pe,Pe,null),oe>>=1,nt>>=1}}else if(S.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){const oe=i.canvas;if(oe.getAttribute("content")!=="drawable"&&oe.setAttribute("content","drawable"),ee.hasAttribute("drawable")||ee.setAttribute("drawable",""),ee.parentNode!==oe){oe.appendChild(ee),u.add(S),oe.onpaint=st=>{const zt=st.changedElements;for(const wn of u)zt.includes(wn.image)&&(wn.needsUpdate=!0)},oe.requestPaint();return}let nt;try{nt=oe.getElementImageDefaultSize(ee)}catch(st){if(st.name!=="InvalidStateError")throw st;oe.requestPaint();return}const Oe=Math.ceil(nt.width),ye=Math.ceil(nt.height);if(Oe===0||ye===0)return;(xe||R.__width!==Oe||R.__height!==ye)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Oe,ye,0,i.RGBA,i.UNSIGNED_BYTE,null),R.__width=Oe,R.__height=ye),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ee,{width:Oe,height:ye}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ae.length>0){if(fe&&xe){const oe=Xe(ae[0]);t.texStorage2D(i.TEXTURE_2D,qe,I,oe.width,oe.height)}for(let oe=0,nt=ae.length;oe<nt;oe++)J=ae[oe],fe?Se&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,pe,Pe,J):t.texImage2D(i.TEXTURE_2D,oe,I,pe,Pe,J);S.generateMipmaps=!1}else if(fe){if(xe){const oe=Xe(ee);t.texStorage2D(i.TEXTURE_2D,qe,I,oe.width,oe.height)}Se&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,pe,Pe,ee)}else t.texImage2D(i.TEXTURE_2D,0,I,pe,Pe,ee);E(S)&&S.mipmapsAutoUpdate===!0&&y(re),ge.__version=de.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function Lt(R,S,V){if(S.image.length!==6)return;const re=tt(R,S),ne=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+V);const de=n.get(ne);if(ne.version!==de.__version||re===!0){t.activeTexture(i.TEXTURE0+V);const ge=ut.getPrimaries(ut.workingColorSpace),j=S.colorSpace===hi?null:ut.getPrimaries(S.colorSpace),ee=S.colorSpace===hi||ge===j?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);const pe=S.isCompressedTexture||S.image[0].isCompressedTexture,Pe=S.image[0]&&S.image[0].isDataTexture,I=[];for(let ye=0;ye<6;ye++)!pe&&!Pe?I[ye]=v(S.image[ye],!0,s.maxCubemapSize):I[ye]=Pe?S.image[ye].image:S.image[ye],I[ye]=ke(S,I[ye]);const J=I[0],ae=r.convert(S.format,S.colorSpace),fe=r.convert(S.type);let xe=w(S.internalFormat,ae,fe,S.normalized,S.colorSpace);const Se=S.isVideoTexture!==!0,qe=de.__version===void 0||re===!0,oe=ne.dataReady;let nt=x(S,J);et(i.TEXTURE_CUBE_MAP,S);let Oe;if(S.isDepthTexture){if(xe=m(S.format===Zn,S.type),qe)if(Se)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,xe,J.width,J.height);else for(let ye=0;ye<6;ye++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,xe,J.width,J.height,0,ae,fe,null)}else if(pe){Se&&qe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,nt,xe,J.width,J.height);for(let ye=0;ye<6;ye++){Oe=I[ye].mipmaps;for(let st=0;st<Oe.length;st++){const zt=Oe[st];S.format!==Dn?ae!==null?Se?oe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,st,0,0,zt.width,zt.height,ae,zt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,st,xe,zt.width,zt.height,0,zt.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Se?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,st,0,0,zt.width,zt.height,ae,fe,zt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,st,xe,zt.width,zt.height,0,ae,fe,zt.data)}}}else{if(Oe=S.mipmaps,Se&&qe){Oe.length>0&&nt++;const ye=Xe(I[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,nt,xe,ye.width,ye.height)}for(let ye=0;ye<6;ye++)if(Pe){Se?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,I[ye].width,I[ye].height,ae,fe,I[ye].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,xe,I[ye].width,I[ye].height,0,ae,fe,I[ye].data);for(let st=0;st<Oe.length;st++){const wn=Oe[st].image[ye].image;Se?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,st+1,0,0,wn.width,wn.height,ae,fe,wn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,st+1,xe,wn.width,wn.height,0,ae,fe,wn.data)}}else{Se?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,ae,fe,I[ye]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,xe,ae,fe,I[ye]);for(let st=0;st<Oe.length;st++){const zt=Oe[st];Se?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,st+1,0,0,ae,fe,zt.image[ye]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,st+1,xe,ae,fe,zt.image[ye])}}}E(S)&&S.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),de.__version=ne.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function H(R,S,V,re,ne,de){const ge=r.convert(V.format,V.colorSpace),j=r.convert(V.type),ee=w(V.internalFormat,ge,j,V.normalized,V.colorSpace),pe=n.get(S),Pe=n.get(V);if(Pe.__renderTarget=S,!pe.__hasExternalTextures){const I=Math.max(1,S.width>>de),J=Math.max(1,S.height>>de);ne===i.TEXTURE_3D||ne===i.TEXTURE_2D_ARRAY?t.texImage3D(ne,de,ee,I,J,S.depth,0,ge,j,null):t.texImage2D(ne,de,ee,I,J,0,ge,j,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),ce(S)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,re,ne,Pe.__webglTexture,0,mt(S)):(ne===i.TEXTURE_2D||ne>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,re,ne,Pe.__webglTexture,de),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Me(R,S,V){if(i.bindRenderbuffer(i.RENDERBUFFER,R),S.depthBuffer){const re=S.depthTexture,ne=re&&re.isDepthTexture?re.type:null,de=m(S.stencilBuffer,ne),ge=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ce(S)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,mt(S),de,S.width,S.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,mt(S),de,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,de,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ge,i.RENDERBUFFER,R)}else{const re=S.textures;for(let ne=0;ne<re.length;ne++){const de=re[ne],ge=r.convert(de.format,de.colorSpace),j=r.convert(de.type),ee=w(de.internalFormat,ge,j,de.normalized,de.colorSpace);ce(S)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,mt(S),ee,S.width,S.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,mt(S),ee,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,ee,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function se(R,S,V){const re=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ne=n.get(S.depthTexture);ne.__renderTarget=S;const de=re?S.depthTexture.image[0]:S.depthTexture.image;(!ne.__webglTexture||de.width!==S.width||de.height!==S.height)&&(de.width=S.width,de.height=S.height,S.depthTexture.needsUpdate=!0),re?he(S.depthTexture,0):ie(S.depthTexture,0);const ge=ne.__webglTexture,j=mt(S),ee=re?i.TEXTURE_CUBE_MAP_POSITIVE_X+V:i.TEXTURE_2D,pe=S.depthTexture.format===Zn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===ei)ce(S)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pe,ee,ge,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,pe,ee,ge,0);else if(S.depthTexture.format===Zn)ce(S)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pe,ee,ge,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,pe,ee,ge,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function we(R){const S=n.get(R),V=R.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==R.depthTexture){const re=R.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),re){const ne=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,re.removeEventListener("dispose",ne)};re.addEventListener("dispose",ne),S.__depthDisposeCallback=ne}S.__boundDepthTexture=re}if(R.depthTexture&&!S.__autoAllocateDepthBuffer)if(V)for(let re=0;re<6;re++)se(S.__webglFramebuffer[re],R,re);else R.texture.mipmaps.length>0?se(S.__webglFramebuffer[0],R,0):se(S.__webglFramebuffer,R,0);else if(V){S.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[re]),S.__webglDepthbuffer[re]===void 0)S.__webglDepthbuffer[re]=i.createRenderbuffer(),Me(S.__webglDepthbuffer[re],R,!1);else{const ne=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=S.__webglDepthbuffer[re];i.bindRenderbuffer(i.RENDERBUFFER,de),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,de)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),Me(S.__webglDepthbuffer,R,!1);else{const ne=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,de),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,de)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Re(R,S,V){const re=n.get(R);S!==void 0&&H(re.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&we(R)}function Ve(R){const S=R.texture,V=n.get(R),re=n.get(S);R.addEventListener("dispose",U),C(R);const ne=R.textures,de=R.isWebGLCubeRenderTarget===!0,ge=ne.length>1;if(ge||(re.__webglTexture===void 0&&(re.__webglTexture=i.createTexture()),re.__version=S.version,a.memory.textures++),de){V.__webglFramebuffer=[];for(let j=0;j<6;j++)if(S.mipmaps.length>0){V.__webglFramebuffer[j]=[];for(let ee=0;ee<S.mipmaps.length;ee++)V.__webglFramebuffer[j][ee]=i.createFramebuffer()}else V.__webglFramebuffer[j]=i.createFramebuffer()}else{if(S.mipmaps.length>0){V.__webglFramebuffer=[];for(let j=0;j<S.mipmaps.length;j++)V.__webglFramebuffer[j]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(ge)for(let j=0,ee=ne.length;j<ee;j++){const pe=n.get(ne[j]);pe.__webglTexture===void 0&&(pe.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&ce(R)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let j=0;j<ne.length;j++){const ee=ne[j];V.__webglColorRenderbuffer[j]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[j]);const pe=r.convert(ee.format,ee.colorSpace),Pe=r.convert(ee.type),I=w(ee.internalFormat,pe,Pe,ee.normalized,ee.colorSpace,R.isXRRenderTarget===!0),J=mt(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,J,I,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,V.__webglColorRenderbuffer[j])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),Me(V.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(de){t.bindTexture(i.TEXTURE_CUBE_MAP,re.__webglTexture),et(i.TEXTURE_CUBE_MAP,S);for(let j=0;j<6;j++)if(S.mipmaps.length>0)for(let ee=0;ee<S.mipmaps.length;ee++)H(V.__webglFramebuffer[j][ee],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ee);else H(V.__webglFramebuffer[j],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);E(S)?y(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}else if(ge){for(let j=0,ee=ne.length;j<ee;j++){const pe=ne[j],Pe=n.get(pe);let I=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(I=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(I,Pe.__webglTexture),et(I,pe),H(V.__webglFramebuffer,R,pe,i.COLOR_ATTACHMENT0+j,I,0),E(pe)&&y(I)}t.unbindTexture()}else{let j=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(j=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(j,re.__webglTexture),et(j,S),S.mipmaps.length>0)for(let ee=0;ee<S.mipmaps.length;ee++)H(V.__webglFramebuffer[ee],R,S,i.COLOR_ATTACHMENT0,j,ee);else H(V.__webglFramebuffer,R,S,i.COLOR_ATTACHMENT0,j,0);E(S)?y(j):S.mipmaps.length>0&&i.texParameteri(j,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&we(R)}function F(R){const S=R.textures;for(let V=0,re=S.length;V<re;V++){const ne=S[V];if(E(ne)&&ne.mipmapsAutoUpdate===!0){const de=T(R),ge=n.get(ne).__webglTexture;t.bindTexture(de,ge),y(de),t.unbindTexture()}}}const ct=[];function gt(R){if(R.samples>0){if(ce(R)===!1){const S=R.textures,V=R.width,re=R.height;let ne=i.COLOR_BUFFER_BIT;const de=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=n.get(R),j=S.length>1;if(j)for(let pe=0;pe<S.length;pe++)t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ge.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ge.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ge.__webglFramebuffer);for(let pe=0;pe<S.length;pe++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ne|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ne|=i.STENCIL_BUFFER_BIT)),j){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ge.__webglColorRenderbuffer[pe]);const Pe=n.get(S[pe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Pe,0)}i.blitFramebuffer(0,0,V,re,0,0,V,re,ne,i.NEAREST),o===!0&&(ct.length=0,ct.push(i.COLOR_ATTACHMENT0+pe),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&ct.push(de),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ct))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),j)for(let pe=0;pe<S.length;pe++){t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,ge.__webglColorRenderbuffer[pe]);const Pe=n.get(S[pe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.TEXTURE_2D,Pe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ge.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&o){const S=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function mt(R){return Math.min(s.maxSamples,R.samples)}function ce(R){const S=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function bt(R){const S=a.render.frame;h.get(R)!==S&&(h.set(R,S),R.update())}function ke(R,S){const V=R.colorSpace,re=R.format,ne=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||V!==tr&&V!==hi&&(ut.getTransfer(V)===St?(re!==Dn||ne!==un)&&Je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Mt("WebGLTextures: Unsupported texture color space:",V)),S}function Xe(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=Fe,this.resetTextureUnits=te,this.getTextureUnits=ue,this.setTextureUnits=Te,this.setTexture2D=ie,this.setTexture2DArray=le,this.setTexture3D=me,this.setTextureCube=he,this.rebindTextures=Re,this.setupRenderTarget=Ve,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=gt,this.setupDepthRenderbuffer=we,this.setupFrameBufferTexture=H,this.useMultisampledRTT=ce,this.dispose=z}function rf(i,e){function t(n,s=hi){let r;const a=ut.getTransfer(s);if(n===un)return i.UNSIGNED_BYTE;if(n===Ga)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ha)return i.UNSIGNED_SHORT_5_5_5_1;if(n===hl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===fl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ll)return i.BYTE;if(n===cl)return i.SHORT;if(n===Es)return i.UNSIGNED_SHORT;if(n===za)return i.INT;if(n===Un)return i.UNSIGNED_INT;if(n===gn)return i.FLOAT;if(n===On)return i.HALF_FLOAT;if(n===ul)return i.ALPHA;if(n===dl)return i.RGB;if(n===Dn)return i.RGBA;if(n===ei)return i.DEPTH_COMPONENT;if(n===Zn)return i.DEPTH_STENCIL;if(n===Va)return i.RED;if(n===Wa)return i.RED_INTEGER;if(n===Di)return i.RG;if(n===Xa)return i.RG_INTEGER;if(n===Ya)return i.RGBA_INTEGER;if(n===qs||n===$s||n===Zs||n===Ks)if(a===St)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===qs)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===$s)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Zs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ks)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===qs)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===$s)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Zs)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ks)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ea||n===ta||n===na||n===ia)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ea)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ta)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===na)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ia)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===sa||n===ra||n===aa||n===oa||n===la||n===js||n===ca)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===sa||n===ra)return a===St?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===aa)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===oa)return r.COMPRESSED_R11_EAC;if(n===la)return r.COMPRESSED_SIGNED_R11_EAC;if(n===js)return r.COMPRESSED_RG11_EAC;if(n===ca)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ha||n===fa||n===ua||n===da||n===pa||n===ma||n===ga||n===_a||n===va||n===Ma||n===xa||n===Sa||n===ya||n===ba)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ha)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===fa)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ua)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===da)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===pa)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ma)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ga)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===_a)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===va)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ma)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===xa)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Sa)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ya)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ba)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===wa||n===Ea||n===Ta)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===wa)return a===St?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ea)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ta)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Aa||n===Ra||n===er||n===Ca)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Aa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ra)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===er)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ca)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ki?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const Xm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ym=`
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

}`;class qm{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Al(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new _i({vertexShader:Xm,fragmentShader:Ym,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Dt(new yt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class $m extends Ni{constructor(e,t){super();const n=this;let s=null,r=1,a=null,c="local-floor",o=1,l=null,h=null,u=null,d=null,g=null,_=null;const M=typeof XRWebGLBinding<"u",f=new qm,p={},v=t.getContextAttributes();let E=null,y=null;const T=[],w=[],m=new je;let x=null,C=null;const A=new ln;A.viewport=new At;const L=new ln;L.viewport=new At;const U=[A,L],P=new Yh;let k=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(D){let ie=T[D];return ie===void 0&&(ie=new Wr,T[D]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(D){let ie=T[D];return ie===void 0&&(ie=new Wr,T[D]=ie),ie.getGripSpace()},this.getHand=function(D){let ie=T[D];return ie===void 0&&(ie=new Wr,T[D]=ie),ie.getHandSpace()};function B(D){const ie=w.indexOf(D.inputSource);if(ie===-1)return;const le=T[ie];le!==void 0&&(le.update(D.inputSource,D.frame,l||a),le.dispatchEvent({type:D.type,data:D.inputSource}))}function G(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",Q);for(let D=0;D<T.length;D++){const ie=w[D];ie!==null&&(w[D]=null,T[D].disconnect(ie))}k=null,z=null,f.reset();for(const D in p)delete p[D];if(e.setRenderTarget(E),g=null,d=null,u=null,s=null,y=null,Fe.stop(),n.isPresenting=!1,e.setPixelRatio(x),e.setSize(m.width,m.height,!1),C!==null){const D=C.camera;D.fov=C.fov,D.zoom=C.zoom,D.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(D){r=D,n.isPresenting===!0&&Je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(D){c=D,n.isPresenting===!0&&Je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(D){l=D},this.getBaseLayer=function(){return d!==null?d:g},this.getBinding=function(){return u===null&&M&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(D){if(s=D,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",G),s.addEventListener("inputsourceschange",Q),v.xrCompatible!==!0&&await t.makeXRCompatible(),x=e.getPixelRatio(),e.getSize(m),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let le=null,me=null,he=null;v.depth&&(he=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,le=v.stencil?Zn:ei,me=v.stencil?Ki:Un);const Be={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Be),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Nn(d.textureWidth,d.textureHeight,{format:Dn,type:un,depthTexture:new Ji(d.textureWidth,d.textureHeight,me,void 0,void 0,void 0,void 0,void 0,void 0,le),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const le={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,t,le),s.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),y=new Nn(g.framebufferWidth,g.framebufferHeight,{format:Dn,type:un,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(o),l=null,a=await s.requestReferenceSpace(c),Fe.setContext(s),Fe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function Q(D){for(let ie=0;ie<D.removed.length;ie++){const le=D.removed[ie],me=w.indexOf(le);me>=0&&(w[me]=null,T[me].disconnect(le))}for(let ie=0;ie<D.added.length;ie++){const le=D.added[ie];let me=w.indexOf(le);if(me===-1){for(let Be=0;Be<T.length;Be++)if(Be>=w.length){w.push(le),me=Be;break}else if(w[Be]===null){w[Be]=le,me=Be;break}if(me===-1)break}const he=T[me];he&&he.connect(le)}}function $(D,ie){ie===null?D.matrixWorld.copy(D.matrix):D.matrixWorld.multiplyMatrices(ie.matrixWorld,D.matrix),D.matrixWorldInverse.copy(D.matrixWorld).invert()}this.updateCamera=function(D){if(s===null)return;let ie=D.near,le=D.far;f.texture!==null&&(f.depthNear>0&&(ie=f.depthNear),f.depthFar>0&&(le=f.depthFar)),P.near=L.near=A.near=ie,P.far=L.far=A.far=le,(k!==P.near||z!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),k=P.near,z=P.far),P.layers.mask=D.layers.mask|6,A.layers.mask=P.layers.mask&-5,L.layers.mask=P.layers.mask&-3;const me=D.parent,he=P.cameras;$(P,me);for(let Be=0;Be<he.length;Be++)$(he[Be],me);P.projectionMatrix.copy(A.projectionMatrix),P.projectionMatrixInverse.copy(A.projectionMatrixInverse),C===null&&D.isPerspectiveCamera&&(C={camera:D,fov:D.fov,zoom:D.zoom}),te(D,P,me)};function te(D,ie,le){le===null?D.matrix.copy(ie.matrixWorld):(D.matrix.copy(le.matrixWorld),D.matrix.invert(),D.matrix.multiply(ie.matrixWorld)),D.matrix.decompose(D.position,D.quaternion,D.scale),D.updateMatrixWorld(!0),D.projectionMatrix.copy(ie.projectionMatrix),D.projectionMatrixInverse.copy(ie.projectionMatrixInverse),D.isPerspectiveCamera&&(D.fov=Ia*2*Math.atan(1/D.projectionMatrix.elements[5]),D.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(d===null&&g===null))return o},this.setFoveation=function(D){o=D,d!==null&&(d.fixedFoveation=D),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=D)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(P)},this.getCameraTexture=function(D){return p[D]};let ue=null;function Te(D,ie){if(h=ie.getViewerPose(l||a),_=ie,h!==null){const le=h.views;g!==null&&(e.setRenderTargetFramebuffer(y,g.framebuffer),e.setRenderTarget(y));let me=!1;le.length!==P.cameras.length&&(P.cameras.length=0,me=!0);for(let Ce=0;Ce<le.length;Ce++){const et=le[Ce];let tt=null;if(g!==null)tt=g.getViewport(et);else{const at=u.getViewSubImage(d,et);tt=at.viewport,Ce===0&&(e.setRenderTargetTextures(y,at.colorTexture,at.depthStencilTexture),e.setRenderTarget(y))}let $e=U[Ce];$e===void 0&&($e=new ln,$e.layers.enable(Ce),$e.viewport=new At,U[Ce]=$e),$e.matrix.fromArray(et.transform.matrix),$e.matrix.decompose($e.position,$e.quaternion,$e.scale),$e.projectionMatrix.fromArray(et.projectionMatrix),$e.projectionMatrixInverse.copy($e.projectionMatrix).invert(),$e.viewport.set(tt.x,tt.y,tt.width,tt.height),Ce===0&&(P.matrix.copy($e.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),me===!0&&P.cameras.push($e)}const he=s.enabledFeatures;if(he&&he.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){u=n.getBinding();const Ce=u.getDepthInformation(le[0]);Ce&&Ce.isValid&&Ce.texture&&f.init(Ce,s.renderState)}if(he&&he.includes("camera-access")&&M){e.state.unbindTexture(),u=n.getBinding();for(let Ce=0;Ce<le.length;Ce++){const et=le[Ce].camera;if(et){let tt=p[et];tt||(tt=new Al,p[et]=tt);const $e=u.getCameraImage(et);tt.sourceTexture=$e}}}}for(let le=0;le<T.length;le++){const me=w[le],he=T[le];me!==null&&he!==void 0&&he.update(me,ie,l||a)}ue&&ue(D,ie),ie.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ie}),_=null}const Fe=new qh;Fe.setAnimationLoop(Te),this.setAnimationLoop=function(D){ue=D},this.dispose=function(){}}}const Zm=new Qe,af=new Ke;af.set(-1,0,0,0,1,0,0,0,1);function Km(i,e){function t(f,p){f.matrixAutoUpdate===!0&&f.updateMatrix(),p.value.copy(f.matrix)}function n(f,p){p.color.getRGB(f.fogColor.value,kh(i)),p.isFog?(f.fogNear.value=p.near,f.fogFar.value=p.far):p.isFogExp2&&(f.fogDensity.value=p.density)}function s(f,p,v,E,y){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(f,p):p.isMeshLambertMaterial?(r(f,p),p.envMap&&(f.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(f,p),u(f,p)):p.isMeshPhongMaterial?(r(f,p),h(f,p),p.envMap&&(f.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(f,p),d(f,p),p.isMeshPhysicalMaterial&&g(f,p,y)):p.isMeshMatcapMaterial?(r(f,p),_(f,p)):p.isMeshDepthMaterial?r(f,p):p.isMeshDistanceMaterial?(r(f,p),M(f,p)):p.isMeshNormalMaterial?r(f,p):p.isLineBasicMaterial?(a(f,p),p.isLineDashedMaterial&&c(f,p)):p.isPointsMaterial?o(f,p,v,E):p.isSpriteMaterial?l(f,p):p.isShadowMaterial?(f.color.value.copy(p.color),f.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(f,p){f.opacity.value=p.opacity,p.color&&f.diffuse.value.copy(p.color),p.emissive&&f.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(f.map.value=p.map,t(p.map,f.mapTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,t(p.alphaMap,f.alphaMapTransform)),p.bumpMap&&(f.bumpMap.value=p.bumpMap,t(p.bumpMap,f.bumpMapTransform),f.bumpScale.value=p.bumpScale,p.side===nn&&(f.bumpScale.value*=-1)),p.normalMap&&(f.normalMap.value=p.normalMap,t(p.normalMap,f.normalMapTransform),f.normalScale.value.copy(p.normalScale),p.side===nn&&f.normalScale.value.negate()),p.displacementMap&&(f.displacementMap.value=p.displacementMap,t(p.displacementMap,f.displacementMapTransform),f.displacementScale.value=p.displacementScale,f.displacementBias.value=p.displacementBias),p.emissiveMap&&(f.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,f.emissiveMapTransform)),p.specularMap&&(f.specularMap.value=p.specularMap,t(p.specularMap,f.specularMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest);const v=e.get(p),E=v.envMap,y=v.envMapRotation;E&&(f.envMap.value=E,f.envMapRotation.value.setFromMatrix4(Zm.makeRotationFromEuler(y)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(af),f.reflectivity.value=p.reflectivity,f.ior.value=p.ior,f.refractionRatio.value=p.refractionRatio),p.lightMap&&(f.lightMap.value=p.lightMap,f.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,f.lightMapTransform)),p.aoMap&&(f.aoMap.value=p.aoMap,f.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,f.aoMapTransform))}function a(f,p){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,p.map&&(f.map.value=p.map,t(p.map,f.mapTransform))}function c(f,p){f.dashSize.value=p.dashSize,f.totalSize.value=p.dashSize+p.gapSize,f.scale.value=p.scale}function o(f,p,v,E){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.size.value=p.size*v,f.scale.value=E*.5,p.map&&(f.map.value=p.map,t(p.map,f.uvTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,t(p.alphaMap,f.alphaMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest)}function l(f,p){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.rotation.value=p.rotation,p.map&&(f.map.value=p.map,t(p.map,f.mapTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,t(p.alphaMap,f.alphaMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest)}function h(f,p){f.specular.value.copy(p.specular),f.shininess.value=Math.max(p.shininess,1e-4)}function u(f,p){p.gradientMap&&(f.gradientMap.value=p.gradientMap)}function d(f,p){f.metalness.value=p.metalness,p.metalnessMap&&(f.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,f.metalnessMapTransform)),f.roughness.value=p.roughness,p.roughnessMap&&(f.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,f.roughnessMapTransform)),p.envMap&&(f.envMapIntensity.value=p.envMapIntensity)}function g(f,p,v){f.ior.value=p.ior,p.diffuseRoughness>0&&(f.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),p.sheen>0&&(f.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),f.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(f.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,f.sheenColorMapTransform)),p.sheenRoughnessMap&&(f.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,f.sheenRoughnessMapTransform))),p.clearcoat>0&&(f.clearcoat.value=p.clearcoat,f.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(f.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,f.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(f.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===nn&&f.clearcoatNormalScale.value.negate())),p.dispersion>0&&(f.dispersion.value=p.dispersion),p.retroreflectivity>0&&(f.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(f.iridescence.value=p.iridescence,f.iridescenceIOR.value=p.iridescenceIOR,f.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(f.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,f.iridescenceMapTransform)),p.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),p.transmission>0&&(f.transmission.value=p.transmission,f.transmissionSamplerMap.value=v.texture,f.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(f.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,f.transmissionMapTransform)),f.thickness.value=p.thickness,p.thicknessMap&&(f.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=p.attenuationDistance,f.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(f.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(f.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=p.specularIntensity,f.specularColor.value.copy(p.specularColor),p.specularColorMap&&(f.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,f.specularColorMapTransform)),p.specularIntensityMap&&(f.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,f.specularIntensityMapTransform))}function _(f,p){p.matcap&&(f.matcap.value=p.matcap)}function M(f,p){const v=e.get(p).light;f.referencePosition.value.setFromMatrixPosition(v.matrixWorld),f.nearDistance.value=v.shadow.camera.near,f.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Jm(i,e,t,n){let s={},r={};function a(v,E){const y=E.program;n.uniformBlockBinding(v,y,s[v.id])}function c(v,E){let y=s[v.id];y===void 0&&(_(v),y=o(v),s[v.id]=y,v.addEventListener("dispose",f));const T=E.program;n.updateUBOMapping(v,T);const w=e.render.frame;r[v.id]!==w&&(l(v),r[v.id]=w)}function o(v){const E=i.createBuffer(),y=v.__size,T=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,y,T),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function l(v){const E=s[v.id],y=v.uniforms,T=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let w=0,m=y.length;w<m;w++){const x=y[w];if(Array.isArray(x))for(let C=0,A=x.length;C<A;C++)h(x[C],w,C,T);else h(x,w,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,E,y,T){if(d(v,E,y,T)===!0){const w=v.__offset,m=v.value;if(Array.isArray(m)){let x=0;for(let C=0;C<m.length;C++){const A=m[C],L=M(A,!0);u(A,v.__data,x),x+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else u(m,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,v.__data)}}function u(v,E,y){typeof v=="number"||typeof v=="boolean"?E[y]=v:v.isMatrix3?(E[y]=v.elements[0],E[y+1]=v.elements[1],E[y+2]=v.elements[2],E[y+3]=0,E[y+4]=v.elements[3],E[y+5]=v.elements[4],E[y+6]=v.elements[5],E[y+7]=0,E[y+8]=v.elements[6],E[y+9]=v.elements[7],E[y+10]=v.elements[8],E[y+11]=0):ArrayBuffer.isView(v)?E.set(v.subarray(0,E.length-y),y):v.toArray(E,y)}function d(v,E,y,T){const w=v.value,m=E+"_"+y;if(Array.isArray(w)){T[m]===void 0&&(T[m]=[]);const x=T[m];let C=!1;for(let A=0;A<w.length;A++)g(w[A],x,A)===!0&&(C=!0);return C}return g(w,T,m)}function g(v,E,y){if(E[y]===void 0)return typeof v=="number"||typeof v=="boolean"?E[y]=v:ArrayBuffer.isView(v)?E[y]=v.slice():E[y]=v.clone(),!0;{const T=E[y];if(typeof v=="number"||typeof v=="boolean"){if(T!==v)return E[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(T.equals(v)===!1)return T.copy(v),!0}}return!1}function _(v){const E=v.uniforms;let y=0;const T=16;for(let m=0,x=E.length;m<x;m++){const C=Array.isArray(E[m])?E[m]:[E[m]];for(let A=0,L=C.length;A<L;A++){const U=C[A],P=Array.isArray(U.value)?U.value:[U.value],k=Array.isArray(E[m])||Array.isArray(U.value);let z=y;for(let G=0,Q=P.length;G<Q;G++){const $=P[G],te=M($,k),ue=y%T,Te=ue%te.boundary,Fe=ue+Te;y+=Te,Fe!==0&&T-Fe<te.storage&&(y+=T-Fe),G===0&&(z=y),y+=te.storage}const B=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new B((y-z)/Float32Array.BYTES_PER_ELEMENT),U.__offset=z}}const w=y%T;return w>0&&(y+=T-w),v.__size=y,v.__cache={},this}function M(v,E){const y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?Je("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):Je("WebGLRenderer: Unsupported uniform value type.",v),E===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function f(v){const E=v.target;E.removeEventListener("dispose",f),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function p(){for(const v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:c,dispose:p}}const Qm=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Vn=null;function jm(){return Vn===null&&(Vn=new bl(Qm,16,16,Di,On),Vn.name="DFG_LUT",Vn.minFilter=cn,Vn.magFilter=cn,Vn.wrapS=Kn,Vn.wrapT=Kn,Vn.generateMipmaps=!1,Vn.needsUpdate=!0),Vn}class of{constructor(e={}){const{canvas:t=Lh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:c=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:g=un}=e;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;const M=g,f=new Set([Ya,Xa,Wa]),p=new Set([un,Un,Es,Ki,Ga,Ha]),v=new Uint32Array(4),E=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]};let T=null,w=null;const m=[],x=[];let C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Qn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const A=this;let L=!1,U=null,P=null,k=null,z=null;this._outputColorSpace=Bt;let B=0,G=0,Q=null,$=-1,te=null;const ue=new At,Te=new At;let Fe=null;const D=new We(0);let ie=0,le=t.width,me=t.height,he=1,Be=null,rt=null;const Ce=new At(0,0,le,me),et=new At(0,0,le,me);let tt=!1;const $e=new As,at=new Za;let ze=!1,Lt=!1;const H=new Qe,Me=new O,se=new At,we={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Re=!1;function Ve(){return Q===null?he:1}let F=n;function ct(b,N){return t.getContext(b,N)}let gt,mt,ce,bt,ke,Xe,R,S,V,re,ne,de,ge,j,ee,pe,Pe,I,J,ae,fe,xe,Se;try{const b={alpha:!0,depth:s,stencil:r,antialias:c,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Ba}`),t.addEventListener("webglcontextlost",nt,!1),t.addEventListener("webglcontextrestored",Oe,!1),t.addEventListener("webglcontextcreationerror",ye,!1),F===null){const N="webgl2";if(F=ct(N,b),F===null)throw ct(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}qe()}catch(b){throw t.removeEventListener("webglcontextlost",nt,!1),t.removeEventListener("webglcontextrestored",Oe,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),Mt("WebGLRenderer: "+b.message),b}function qe(){gt=new s0(F),gt.init(),fe=new rf(F,gt),mt=new qp(F,gt,e,fe),ce=new Vm(F,gt),mt.reversedDepthBuffer&&d&&ce.buffers.depth.setReversed(!0),P=F.createFramebuffer(),k=F.createFramebuffer(),z=F.createFramebuffer(),bt=new o0(F),ke=new Cm,Xe=new Wm(F,gt,ce,ke,mt,fe,bt),R=new i0(A),S=new ru(F),xe=new Xp(F,S),V=new r0(F,S,bt,xe),re=new c0(F,V,S,xe,bt),I=new l0(F,mt,Xe),ee=new $p(ke),ne=new Rm(A,R,gt,mt,xe,ee),de=new Km(A,ke),ge=new Lm,j=new Om(gt),Pe=new Wp(A,R,ce,re,_,o),pe=new Hm(A,re,mt),Se=new Jm(F,bt,mt,ce),J=new Yp(F,gt,bt),ae=new a0(F,gt,bt),bt.programs=ne.programs,A.capabilities=mt,A.extensions=gt,A.properties=ke,A.renderLists=ge,A.shadowMap=pe,A.state=ce,A.info=bt}M!==un&&(C=new f0(M,t.width,t.height,c,s,r));const oe=new $m(A,F);this.xr=oe,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const b=gt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=gt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return he},this.setPixelRatio=function(b){b===void 0||b===he||(he=b,this.setSize(le,me,!1))},this.getSize=function(b){return b.set(le,me)},this.setSize=function(b,N,Z=!0){if(oe.isPresenting){Je("WebGLRenderer: Can't change size while VR device is presenting.");return}le=b,me=N,t.width=Math.floor(b*he),t.height=Math.floor(N*he),Z===!0&&(t.style.width=b+"px",t.style.height=N+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,b,N)},this.getDrawingBufferSize=function(b){return b.set(le*he,me*he).floor()},this.setDrawingBufferSize=function(b,N,Z){le=b,me=N,he=Z,t.width=Math.floor(b*Z),t.height=Math.floor(N*Z),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,b,N)},this.setEffects=function(b){if(M===un){Mt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let N=0;N<b.length;N++)if(b[N].isOutputPass===!0){Je("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(ue)},this.getViewport=function(b){return b.copy(Ce)},this.setViewport=function(b,N,Z,W){b.isVector4?Ce.set(b.x,b.y,b.z,b.w):Ce.set(b,N,Z,W),ce.viewport(ue.copy(Ce).multiplyScalar(Ve()).round())},this.getScissor=function(b){return b.copy(et)},this.setScissor=function(b,N,Z,W){b.isVector4?et.set(b.x,b.y,b.z,b.w):et.set(b,N,Z,W),ce.scissor(Te.copy(et).multiplyScalar(Ve()).round())},this.getScissorTest=function(){return tt},this.setScissorTest=function(b){ce.setScissorTest(tt=b)},this.setOpaqueSort=function(b){Be=b},this.setTransparentSort=function(b){rt=b},this.getClearColor=function(b){return b.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor(...arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha(...arguments)},this.clear=function(b=!0,N=!0,Z=!0){let W=0;if(b){let X=!1;if(Q!==null){const _e=Q.texture.format;X=f.has(_e)}if(X){const _e=Q.texture.type,Le=p.has(_e),ve=Pe.getClearColor(),Ee=Pe.getClearAlpha(),He=ve.r,Ze=ve.g,ft=ve.b;Le?(v[0]=He,v[1]=Ze,v[2]=ft,v[3]=Ee,F.clearBufferuiv(F.COLOR,0,v)):(E[0]=He,E[1]=Ze,E[2]=ft,E[3]=Ee,F.clearBufferiv(F.COLOR,0,E))}else W|=F.COLOR_BUFFER_BIT}N&&(W|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(W|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&F.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),U=b},this.dispose=function(){t.removeEventListener("webglcontextlost",nt,!1),t.removeEventListener("webglcontextrestored",Oe,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),C!==null&&C.dispose(),Pe.dispose(),ge.dispose(),j.dispose(),Xe.dispose(),ke.dispose(),R.dispose(),re.dispose(),V.dispose(),xe.dispose(),Se.dispose(),ne.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",Vl),oe.removeEventListener("sessionend",Wl),Bi.stop()};function nt(b){b.preventDefault(),Ho("WebGLRenderer: Context Lost."),L=!0}function Oe(){Ho("WebGLRenderer: Context Restored."),L=!1;const b=bt.autoReset,N=pe.enabled,Z=pe.autoUpdate,W=pe.needsUpdate,X=pe.type;qe(),bt.autoReset=b,pe.enabled=N,pe.autoUpdate=Z,pe.needsUpdate=W,pe.type=X}function ye(b){Mt("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function st(b){const N=b.target;N.removeEventListener("dispose",st),zt(N)}function zt(b){wn(b),ke.remove(b)}function wn(b){const N=ke.get(b).programs;N!==void 0&&(N.forEach(function(Z){ne.releaseProgram(Z)}),(b.isShaderMaterial||b.isNodeMaterial)&&ne.releaseShaderCache(b))}this.renderBufferDirect=function(b,N,Z,W,X,_e){N===null&&(N=we);const Le=X.isMesh&&X.matrixWorld.determinantAffine()<0,ve=bf(b,N,Z,W,X);ce.setMaterial(W,Le);let Ee=Z.index,He=1;if(W.wireframe===!0){if(Ee=V.getWireframeAttribute(Z),Ee===void 0)return;He=2}const Ze=Z.drawRange,ft=Z.attributes.position;let Ne=Ze.start*He,ot=(Ze.start+Ze.count)*He;_e!==null&&(Ne=Math.max(Ne,_e.start*He),ot=Math.min(ot,(_e.start+_e.count)*He)),Ee!==null?(Ne=Math.max(Ne,0),ot=Math.min(ot,Ee.count)):ft!=null&&(Ne=Math.max(Ne,0),ot=Math.min(ot,ft.count));const Ft=ot-Ne;if(Ft<0||Ft===1/0)return;xe.setup(X,W,ve,Z,Ee);let Tt,wt=J;if(Ee!==null&&(Tt=S.get(Ee),wt=ae,wt.setIndex(Tt)),X.isMesh)W.wireframe===!0?(ce.setLineWidth(W.wireframeLinewidth*Ve()),wt.setMode(F.LINES)):wt.setMode(F.TRIANGLES);else if(X.isLine){let Jt=W.linewidth;Jt===void 0&&(Jt=1),ce.setLineWidth(Jt*Ve()),X.isLineSegments?wt.setMode(F.LINES):X.isLineLoop?wt.setMode(F.LINE_LOOP):wt.setMode(F.LINE_STRIP)}else X.isPoints?wt.setMode(F.POINTS):X.isSprite&&wt.setMode(F.TRIANGLES);if(X.isBatchedMesh)if(gt.get("WEBGL_multi_draw"))wt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{const Jt=X._multiDrawStarts,Ie=X._multiDrawCounts,an=X._multiDrawCount,xt=Ee?S.get(Ee).bytesPerElement:1,ki=ke.get(W).currentProgram.getUniforms();for(let Qt=0;Qt<an;Qt++)ki.setValue(F,"_gl_DrawID",Qt),wt.render(Jt[Qt]/xt,Ie[Qt])}else if(X.isInstancedMesh)wt.renderInstances(Ne,Ft,X.count);else if(Z.isInstancedBufferGeometry){const Jt=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Ie=Math.min(Z.instanceCount,Jt);wt.renderInstances(Ne,Ft,Ie)}else wt.render(Ne,Ft)};function Hl(b,N,Z,W){U!==null&&b.isNodeMaterial&&U.setObject(W,b),ze===!0&&ee.setState(b,Z,!1),b.transparent===!0&&b.side===Ut&&b.forceSinglePass===!1?(b.side=nn,b.needsUpdate=!0,Ds(b,N,W),b.side=Pi,b.needsUpdate=!0,Ds(b,N,W),b.side=Ut):Ds(b,N,W)}this.compile=function(b,N,Z=null){Z===null&&(Z=b),U!==null&&U.renderStart(b,N,Z),w=j.get(Z),w.init(N),x.push(w),Z.traverseVisible(function(X){X.isLight&&X.layers.test(N.layers)&&(w.pushLight(X),X.castShadow&&w.pushShadow(X))}),b!==Z&&b.traverseVisible(function(X){X.isLight&&X.layers.test(N.layers)&&(w.pushLight(X),X.castShadow&&w.pushShadow(X))}),w.setupLights(),U!==null&&U.updateLights(w.state.lightsArray),Lt=this.localClippingEnabled,ze=ee.init(this.clippingPlanes,Lt),ze===!0&&ee.setGlobalState(this.clippingPlanes,N),U!==null&&pe.render(w.state.shadowsArray,Z,N);const W=new Set;return b.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;const _e=X.material;if(_e)if(Array.isArray(_e))for(let Le=0;Le<_e.length;Le++){const ve=_e[Le];Hl(ve,Z,N,X),W.add(ve)}else Hl(_e,Z,N,X),W.add(_e)}),w=x.pop(),U!==null&&U.renderEnd(),W},this.compileAsync=function(b,N,Z=null){const W=this.compile(b,N,Z);return new Promise(X=>{function _e(){if(W.forEach(function(Le){const Ee=ke.get(Le).currentProgram;(Ee===void 0||Ee.isReady())&&W.delete(Le)}),W.size===0){X(b);return}setTimeout(_e,10)}gt.get("KHR_parallel_shader_compile")!==null?_e():setTimeout(_e,10)})};let so=null;function Sf(b){so&&so(b)}function Vl(){Bi.stop()}function Wl(){Bi.start()}const Bi=new qh;Bi.setAnimationLoop(Sf),typeof self<"u"&&Bi.setContext(self),this.setAnimationLoop=function(b){so=b,oe.setAnimationLoop(b),b===null?Bi.stop():Bi.start()},oe.addEventListener("sessionstart",Vl),oe.addEventListener("sessionend",Wl),this.render=function(b,N){if(N!==void 0&&N.isCamera!==!0){Mt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;U!==null&&U.renderStart(b,N);const Z=oe.enabled===!0&&oe.isPresenting===!0,W=C!==null&&(Q===null||Z)&&C.begin(A,Q);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(N),N=oe.getCamera()),b.isScene===!0&&b.onBeforeRender(A,b,N,Q),w=j.get(b,x.length),w.init(N),w.state.textureUnits=Xe.getTextureUnits(),x.push(w),H.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?at.setFromArrayCamera(N):$e.setFromProjectionMatrix(H,xn,N.reversedDepth),Lt=this.localClippingEnabled,ze=ee.init(this.clippingPlanes,Lt),T=ge.get(b,m.length),T.init(),m.push(T),this.info.render.frame++,oe.enabled===!0&&oe.isPresenting===!0){const Le=A.xr.getDepthSensingMesh();Le!==null&&ro(Le,N,-1/0,A.sortObjects)}ro(b,N,0,A.sortObjects),T.finish(),U!==null&&U.updateLights(w.state.lightsArray),A.sortObjects===!0&&T.sort(Be,rt),Re=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,Re&&Pe.addToRenderList(T,b),this.info.autoReset===!0&&this.info.reset(),ze===!0&&ee.beginShadows();const X=w.state.shadowsArray;if(pe.render(X,b,N),ze===!0&&ee.endShadows(),(W&&C.hasRenderPass())===!1){const Le=T.opaque,ve=T.transmissive;if(w.setupLights(),N.isArrayCamera){const Ee=N.cameras;if(ve.length>0)for(let He=0,Ze=Ee.length;He<Ze;He++){const ft=Ee[He];Yl(Le,ve,b,ft)}Re&&Pe.render(b);for(let He=0,Ze=Ee.length;He<Ze;He++){const ft=Ee[He];Xl(T,b,ft,ft.viewport)}}else ve.length>0&&Yl(Le,ve,b,N),Re&&Pe.render(b),Xl(T,b,N)}Q!==null&&G===0&&(Xe.updateMultisampleRenderTarget(Q),Xe.updateRenderTargetMipmap(Q)),W&&C.end(A),b.isScene===!0&&b.onAfterRender(A,b,N),xe.resetDefaultState(),$=-1,te=null,x.pop(),x.length>0?(w=x[x.length-1],Xe.setTextureUnits(w.state.textureUnits),ze===!0&&ee.setGlobalState(A.clippingPlanes,w.state.camera)):w=null,m.pop(),m.length>0?T=m[m.length-1]:T=null,U!==null&&U.renderEnd()};function ro(b,N,Z,W){if(b.visible===!1)return;if(b.layers.test(N.layers)){if(b.isGroup)Z=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(N);else if(b.isLight)w.pushLight(b),b.castShadow&&w.pushShadow(b);else if(b.isSprite){const Le=N.isArrayCamera?at:$e;if(!b.frustumCulled||b.intersectsFrustum(Le)){W&&se.setFromMatrixPosition(b.matrixWorld).applyMatrix4(H);const ve=re.update(b),Ee=b.material;Ee.visible&&T.push(b,ve,Ee,Z,se.z,null,N)}}else if(b.isMesh||b.isLine||b.isPoints){const Le=N.isArrayCamera?at:$e;if(!b.frustumCulled||b.intersectsFrustum(Le)){const ve=re.update(b),Ee=b.material;if(W&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),se.copy(b.boundingSphere.center)):(ve.boundingSphere===null&&ve.computeBoundingSphere(),se.copy(ve.boundingSphere.center)),se.applyMatrix4(b.matrixWorld).applyMatrix4(H)),Array.isArray(Ee)){const He=ve.groups;for(let Ze=0,ft=He.length;Ze<ft;Ze++){const Ne=He[Ze],ot=Ee[Ne.materialIndex];ot&&ot.visible&&T.push(b,ve,ot,Z,se.z,Ne,N)}}else Ee.visible&&T.push(b,ve,Ee,Z,se.z,null,N)}}}const _e=b.children;for(let Le=0,ve=_e.length;Le<ve;Le++)ro(_e[Le],N,Z,W)}function Xl(b,N,Z,W){const{opaque:X,transmissive:_e,transparent:Le}=b;w.setupLightsView(Z),ze===!0&&ee.setGlobalState(A.clippingPlanes,Z),W&&ce.viewport(ue.copy(W)),X.length>0&&cr(X,N,Z),_e.length>0&&cr(_e,N,Z),Le.length>0&&cr(Le,N,Z),ce.buffers.depth.setTest(!0),ce.buffers.depth.setMask(!0),ce.buffers.color.setMask(!0),ce.setPolygonOffset(!1)}function Yl(b,N,Z,W){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[W.id]===void 0){const Ne=gt.has("EXT_color_buffer_half_float")||gt.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[W.id]=new Nn(1,1,{generateMipmaps:!0,type:Ne?On:un,minFilter:Zi,samples:Math.max(4,mt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ut.workingColorSpace})}const _e=w.state.transmissionRenderTarget[W.id],Le=W.viewport||ue;_e.setSize(Le.z*A.transmissionResolutionScale,Le.w*A.transmissionResolutionScale);const ve=A.getRenderTarget(),Ee=A.getActiveCubeFace(),He=A.getActiveMipmapLevel();A.setRenderTarget(_e),A.getClearColor(D),ie=A.getClearAlpha(),ie<1&&A.setClearColor(16777215,.5),A.clear(),Re&&Pe.render(Z);const Ze=A.toneMapping;A.toneMapping=Qn;const ft=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),w.setupLightsView(W),ze===!0&&ee.setGlobalState(A.clippingPlanes,W),cr(b,Z,W),Xe.updateMultisampleRenderTarget(_e),Xe.updateRenderTargetMipmap(_e),gt.has("WEBGL_multisampled_render_to_texture")===!1){let Ne=!1;for(let ot=0,Ft=N.length;ot<Ft;ot++){const Tt=N[ot],{object:wt,geometry:Jt,material:Ie,group:an}=Tt;if(Ie.side===Ut&&wt.layers.test(W.layers)){const xt=Ie.side;Ie.side=nn,Ie.needsUpdate=!0,ql(wt,Z,W,Jt,Ie,an),Ie.side=xt,Ie.needsUpdate=!0,Ne=!0}}Ne===!0&&(Xe.updateMultisampleRenderTarget(_e),Xe.updateRenderTargetMipmap(_e))}A.setRenderTarget(ve,Ee,He),A.setClearColor(D,ie),ft!==void 0&&(W.viewport=ft),A.toneMapping=Ze}function cr(b,N,Z){const W=N.isScene===!0?N.overrideMaterial:null;for(let X=0,_e=b.length;X<_e;X++){const Le=b[X],{object:ve,geometry:Ee,group:He}=Le;let Ze=Le.material;Ze.allowOverride===!0&&W!==null&&(Ze=W),ve.layers.test(Z.layers)&&ql(ve,N,Z,Ee,Ze,He)}}function ql(b,N,Z,W,X,_e){U!==null&&X.isNodeMaterial&&U.setObject(b,X),b.onBeforeRender(A,N,Z,W,X,_e),b.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),X.onBeforeRender(A,N,Z,W,b,_e),X.transparent===!0&&X.side===Ut&&X.forceSinglePass===!1?(X.side=nn,X.needsUpdate=!0,A.renderBufferDirect(Z,N,W,X,b,_e),X.side=Pi,X.needsUpdate=!0,A.renderBufferDirect(Z,N,W,X,b,_e),X.side=Ut):A.renderBufferDirect(Z,N,W,X,b,_e),b.onAfterRender(A,N,Z,W,X,_e)}function $l(b){let N=0;for(const Z of b)Z.texture!==null&&N++;return N}function Ds(b,N,Z){N.isScene!==!0&&(N=we);const W=ke.get(b),X=w.state.lights,_e=w.state.shadowsArray,Le=X.state.version,ve=ne.getParameters(b,X.state,_e,N,Z,w.state.lightProbeGridArray),Ee=ne.getProgramCacheKey(ve);let He=W.programs;W.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?N.environment:null,W.fog=N.fog;const Ze=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;W.envMap=R.get(b.envMap||W.environment,Ze),W.envMapRotation=W.environment!==null&&b.envMap===null?N.environmentRotation:b.envMapRotation,He===void 0&&(b.addEventListener("dispose",st),He=new Map,W.programs=He,W.programVariants=new Map);let ft=He.get(Ee);if(ft!==void 0){if(W.currentProgram===ft&&W.lightsStateVersion===Le)return Kl(b,ve),ft}else ve.uniforms=ne.getUniforms(b),U!==null&&b.isNodeMaterial&&U.build(b,Z,ve),b.onBeforeCompile(ve,A),ft=ne.acquireProgram(ve,Ee),He.set(Ee,ft),W.uniforms=ve.uniforms;const Ne=W.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Ne.clippingPlanes=ee.uniform),Kl(b,ve),W.needsLights=Ef(b),W.lightsStateVersion=Le,W.needsLights&&(Ne.ambientLightColor.value=X.state.ambient,Ne.sunLights.value=X.state.sun,Ne.sunLightShadows.value=X.state.sunShadow,Ne.directionalLights.value=X.state.directional,Ne.directionalLightShadows.value=X.state.directionalShadow,Ne.spotLights.value=X.state.spot,Ne.spotLightShadows.value=X.state.spotShadow,Ne.rectAreaLights.value=X.state.rectArea,Ne.ltc_1.value=X.state.rectAreaLTC1,Ne.ltc_2.value=X.state.rectAreaLTC2,Ne.pointLights.value=X.state.point,Ne.pointLightShadows.value=X.state.pointShadow,Ne.hemisphereLights.value=X.state.hemi,Ne.sunShadowMatrix.value=X.state.sunShadowMatrix,Ne.sunShadowCascade.value=X.state.sunShadowCascade,Ne.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Ne.spotLightMatrix.value=X.state.spotLightMatrix,Ne.spotLightMap.value=X.state.spotLightMap,Ne.pointShadowMatrix.value=X.state.pointShadowMatrix),W.numLightProbeGrids=$l(w.state.lightProbeGridArray),W.currentProgram=ft,W.uniformsList=null,ft}function yf(b,N,Z,W,X){const _e=ke.get(b),Le=_e.currentProgram.id+","+W+","+X;let ve=_e.programVariants.get(Le);return ve===void 0?(ve=Ds(b,N,Z),_e.programVariants.set(Le,ve)):(_e.currentProgram=ve,_e.uniformsList=null,_e.outputColorSpace=W,_e.toneMapping=X),ve}function Zl(b){if(b.uniformsList===null){const N=b.currentProgram.getUniforms();b.uniformsList=Xr.seqWithValue(N.seq,b.uniforms)}return b.uniformsList}function Kl(b,N){const Z=ke.get(b);Z.outputColorSpace=N.outputColorSpace,Z.batching=N.batching,Z.batchingColor=N.batchingColor,Z.instancing=N.instancing,Z.instancingColor=N.instancingColor,Z.instancingMorph=N.instancingMorph,Z.skinning=N.skinning,Z.morphTargets=N.morphTargets,Z.morphNormals=N.morphNormals,Z.morphColors=N.morphColors,Z.morphTargetsCount=N.morphTargetsCount,Z.numClippingPlanes=N.numClippingPlanes,Z.numIntersection=N.numClipIntersection,Z.vertexAlphas=N.vertexAlphas,Z.vertexTangents=N.vertexTangents,Z.toneMapping=N.toneMapping}function bf(b,N,Z,W,X){N.isScene!==!0&&(N=we),Xe.resetTextureUnits();const _e=N.fog,Le=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?N.environment:null,ve=Q===null?A.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:ut.workingColorSpace,Ee=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,He=R.get(W.envMap||Le,Ee),Ze=W.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,ft=!!Z.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Ne=!!Z.morphAttributes.position,ot=!!Z.morphAttributes.normal,Ft=!!Z.morphAttributes.color;let Tt=Qn;W.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Tt=A.toneMapping);const wt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Jt=wt!==void 0?wt.length:0,Ie=ke.get(W),an=w.state.lights;if(ze===!0&&(Lt===!0||b!==te)){const Ct=b===te&&W.id===$;ee.setState(W,b,Ct)}let xt=!1,ki=!1;W.version===Ie.__version?Ie.needsLights&&Ie.lightsStateVersion!==an.state.version||X.isBatchedMesh&&Ie.batching===!1||!X.isBatchedMesh&&Ie.batching===!0||X.isBatchedMesh&&Ie.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Ie.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Ie.instancing===!1||!X.isInstancedMesh&&Ie.instancing===!0||X.isSkinnedMesh&&Ie.skinning===!1||!X.isSkinnedMesh&&Ie.skinning===!0||X.isInstancedMesh&&Ie.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Ie.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Ie.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Ie.instancingMorph===!1&&X.morphTexture!==null||Ie.envMap!==He||W.fog===!0&&Ie.fog!==_e||Ie.numClippingPlanes!==void 0&&(Ie.numClippingPlanes!==ee.numPlanes||Ie.numIntersection!==ee.numIntersection)||Ie.vertexAlphas!==Ze||Ie.vertexTangents!==ft||Ie.morphTargets!==Ne||Ie.morphNormals!==ot||Ie.morphColors!==Ft||Ie.morphTargetsCount!==Jt||Ie.numLightProbeGrids!==$l(w.state.lightProbeGridArray)?xt=!0:(Ie.outputColorSpace!==ve||Ie.toneMapping!==Tt)&&(ki=!0):(xt=!0,Ie.__version=W.version);let Qt=Ie.currentProgram;(xt===!0||ki===!0)&&(Qt=ki===!0?yf(W,N,X,ve,Tt):Ds(W,N,X),U&&W.isNodeMaterial&&U.onUpdateProgram(W,Qt,Ie));let hr=!1,Mi=!1,zi=!1;const _t=Qt.getUniforms(),qt=Ie.uniforms;if(ce.useProgram(Qt.program)&&(hr=!0,Mi=!0,zi=!0),W.id!==$&&($=W.id,Mi=!0),hr||te!==b){ce.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),_t.setValue(F,"projectionMatrix",b.projectionMatrix),_t.setValue(F,"viewMatrix",b.matrixWorldInverse);const Vt=_t.map.cameraPosition;Vt!==void 0&&Vt.setValue(F,Me.setFromMatrixPosition(b.matrixWorld)),mt.logarithmicDepthBuffer&&_t.setValue(F,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&_t.setValue(F,"isOrthographic",b.isOrthographicCamera===!0),te!==b&&(te=b,Mi=!0,zi=!0)}if(Ie.needsLights&&(an.state.sunShadowMap.length>0&&_t.setValue(F,"sunShadowMap",an.state.sunShadowMap,Xe),an.state.directionalShadowMap.length>0&&_t.setValue(F,"directionalShadowMap",an.state.directionalShadowMap,Xe),an.state.spotShadowMap.length>0&&_t.setValue(F,"spotShadowMap",an.state.spotShadowMap,Xe),an.state.pointShadowMap.length>0&&_t.setValue(F,"pointShadowMap",an.state.pointShadowMap,Xe)),X.isSkinnedMesh){_t.setOptional(F,X,"bindMatrix"),_t.setOptional(F,X,"bindMatrixInverse");const Ct=X.skeleton;Ct&&(Ct.boneTexture===null&&Ct.computeBoneTexture(),_t.setValue(F,"boneTexture",Ct.boneTexture,Xe))}X.isBatchedMesh&&(_t.setOptional(F,X,"batchingTexture"),_t.setValue(F,"batchingTexture",X._matricesTexture,Xe),_t.setOptional(F,X,"batchingIdTexture"),_t.setValue(F,"batchingIdTexture",X._indirectTexture,Xe),_t.setOptional(F,X,"batchingColorTexture"),X._colorsTexture!==null&&_t.setValue(F,"batchingColorTexture",X._colorsTexture,Xe));const En=Z.morphAttributes;if((En.position!==void 0||En.normal!==void 0||En.color!==void 0)&&I.update(X,Z,Qt),(Mi||Ie.receiveShadow!==X.receiveShadow)&&(Ie.receiveShadow=X.receiveShadow,_t.setValue(F,"receiveShadow",X.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&N.environment!==null&&(qt.envMapIntensity.value=N.environmentIntensity),qt.dfgLUT!==void 0&&(qt.dfgLUT.value=jm()),Mi){if(_t.setValue(F,"toneMappingExposure",A.toneMappingExposure),Ie.needsLights&&wf(qt,zi),_e&&W.fog===!0&&de.refreshFogUniforms(qt,_e),de.refreshMaterialUniforms(qt,W,he,me,w.state.transmissionRenderTarget[b.id]),Ie.needsLights&&Ie.numLightProbeGrids>0){const Ct=y;let Vt=0;for(const zn of w.state.lightProbeGridArray)zn.texture!==null&&(Ct.textures[Vt]=zn.texture,Ct.min[Vt]=zn.boundingBox.min,Ct.max[Vt]=zn.boundingBox.max,Ct.resolution[Vt]=zn.resolution,Ct.intensity[Vt]=zn.intensity,Vt++);for(const zn in Ct)Ct[zn].length=Vt;qt.probesSH.value=Ct.textures,qt.probesMin.value=Ct.min,qt.probesMax.value=Ct.max,qt.probesResolution.value=Ct.resolution,qt.probesIntensity.value=Ct.intensity}Xr.upload(F,Zl(Ie),qt,Xe)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Xr.upload(F,Zl(Ie),qt,Xe),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&_t.setValue(F,"center",X.center),_t.setValue(F,"modelViewMatrix",X.modelViewMatrix),_t.setValue(F,"normalMatrix",X.normalMatrix),_t.setValue(F,"modelMatrix",X.matrixWorld),W.uniformsGroups!==void 0){const Ct=W.uniformsGroups;for(let Vt=0,zn=Ct.length;Vt<zn;Vt++){const Ql=Ct[Vt];Se.update(Ql,Qt),Se.bind(Ql,Qt)}}return Qt}function wf(b,N){b.ambientLightColor.needsUpdate=N,b.sunLights.needsUpdate=N,b.sunLightShadows.needsUpdate=N,b.directionalLights.needsUpdate=N,b.directionalLightShadows.needsUpdate=N,b.pointLights.needsUpdate=N,b.pointLightShadows.needsUpdate=N,b.spotLights.needsUpdate=N,b.spotLightShadows.needsUpdate=N,b.rectAreaLights.needsUpdate=N,b.hemisphereLights.needsUpdate=N}function Ef(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(b,N,Z){const W=ke.get(b);W.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),ke.get(b.texture).__webglTexture=N,ke.get(b.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:Z,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,N){const Z=ke.get(b);Z.__webglFramebuffer=N,Z.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(b,N=0,Z=0){Q=b,B=N,G=Z;let W=null,X=!1,_e=!1;if(b){const ve=ke.get(b);if(ve.__useDefaultFramebuffer!==void 0){ce.bindFramebuffer(F.FRAMEBUFFER,ve.__webglFramebuffer),ue.copy(b.viewport),Te.copy(b.scissor),Fe=b.scissorTest,ce.viewport(ue),ce.scissor(Te),ce.setScissorTest(Fe),$=-1;return}else if(ve.__webglFramebuffer===void 0)Xe.setupRenderTarget(b);else if(ve.__hasExternalTextures)Xe.rebindTextures(b,ke.get(b.texture).__webglTexture,ke.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const Ze=b.depthTexture;if(ve.__boundDepthTexture!==Ze){if(Ze!==null&&ke.has(Ze)&&(b.width!==Ze.image.width||b.height!==Ze.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Xe.setupDepthRenderbuffer(b)}}const Ee=b.texture;(Ee.isData3DTexture||Ee.isDataArrayTexture||Ee.isCompressedArrayTexture)&&(_e=!0);const He=ke.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(He[N])?W=He[N][Z]:W=He[N],X=!0):b.samples>0&&Xe.useMultisampledRTT(b)===!1?W=ke.get(b).__webglMultisampledFramebuffer:Array.isArray(He)?W=He[Z]:W=He,ue.copy(b.viewport),Te.copy(b.scissor),Fe=b.scissorTest}else ue.copy(Ce).multiplyScalar(he).round(),Te.copy(et).multiplyScalar(he).round(),Fe=tt;if(Z!==0&&(W=P),ce.bindFramebuffer(F.FRAMEBUFFER,W)&&ce.drawBuffers(b,W),ce.viewport(ue),ce.scissor(Te),ce.setScissorTest(Fe),X){const ve=ke.get(b.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+N,ve.__webglTexture,Z)}else if(_e){const ve=N;for(let Ee=0;Ee<b.textures.length;Ee++){const He=ke.get(b.textures[Ee]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Ee,He.__webglTexture,Z,ve)}}else if(b!==null&&Z!==0){const ve=ke.get(b.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ve.__webglTexture,Z)}$=-1};function Jl(b){const N=ke.get(b);return(N.__readFormat!==b.format||N.__readType!==b.type)&&(N.__readFormat=b.format,N.__readType=b.type,N.__formatReadable=mt.textureFormatReadable(b.format),N.__typeReadable=mt.textureTypeReadable(b.type)),N}this.readRenderTargetPixels=function(b,N,Z,W,X,_e,Le,ve=0){if(!(b&&b.isWebGLRenderTarget)){Mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=ke.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Le!==void 0&&(Ee=Ee[Le]),Array.isArray(Ee)&&(Ee=Ee[0]),Ee){const He=ce.getBoundFramebuffer(F.READ_FRAMEBUFFER);ce.bindFramebuffer(F.READ_FRAMEBUFFER,Ee);try{const Ze=b.textures[ve],ft=Ze.format,Ne=Ze.type;b.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+ve);const ot=Jl(Ze);if(ot.__formatReadable===!1){Mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ot.__typeReadable===!1){Mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=b.width-W&&Z>=0&&Z<=b.height-X&&F.readPixels(N,Z,W,X,fe.convert(ft),fe.convert(Ne),_e)}finally{ce.bindFramebuffer(F.READ_FRAMEBUFFER,He)}}},this.readRenderTargetPixelsAsync=async function(b,N,Z,W,X,_e,Le,ve=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=ke.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Le!==void 0&&(Ee=Ee[Le]),Array.isArray(Ee)&&(Ee=Ee[0]),Ee)if(N>=0&&N<=b.width-W&&Z>=0&&Z<=b.height-X){const He=ce.getBoundFramebuffer(F.READ_FRAMEBUFFER);ce.bindFramebuffer(F.READ_FRAMEBUFFER,Ee);const Ze=b.textures[ve],ft=Ze.format,Ne=Ze.type;b.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+ve);const ot=Jl(Ze);if(ot.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ot.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ft=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Ft),F.bufferData(F.PIXEL_PACK_BUFFER,_e.byteLength,F.STREAM_READ),F.readPixels(N,Z,W,X,fe.convert(ft),fe.convert(Ne),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),ce.bindFramebuffer(F.READ_FRAMEBUFFER,He);const Tt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Af(F,Tt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Ft),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,_e),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(Ft),F.deleteSync(Tt),_e}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,N=null,Z=0){const W=Math.pow(2,-Z),X=Math.floor(b.image.width*W),_e=Math.floor(b.image.height*W),Le=N!==null?N.x:0,ve=N!==null?N.y:0;Xe.setTexture2D(b,0),ce.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,Z,0,0,Le,ve,X,_e),ce.unbindTexture()},this.copyTextureToTexture=function(b,N,Z=null,W=null,X=0,_e=0){let Le,ve,Ee,He,Ze,ft,Ne,ot,Ft;const Tt=b.isCompressedTexture?b.mipmaps[_e]:b.image;if(Z!==null)Le=Z.max.x-Z.min.x,ve=Z.max.y-Z.min.y,Ee=Z.isBox3?Z.max.z-Z.min.z:1,He=Z.min.x,Ze=Z.min.y,ft=Z.isBox3?Z.min.z:0;else{const _t=Math.pow(2,-X);Le=Math.floor(b.width*_t),ve=Math.floor(b.height*_t),b.isDataArrayTexture?Ee=Tt.depth:b.isData3DTexture?Ee=Math.floor(Tt.depth*_t):Ee=1,He=0,Ze=0,ft=0}W!==null?(Ne=W.x,ot=W.y,Ft=W.z):(Ne=0,ot=0,Ft=0);const wt=fe.convert(N.format),Jt=fe.convert(N.type);let Ie;N.isData3DTexture?(Xe.setTexture3D(N,0),Ie=F.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Xe.setTexture2DArray(N,0),Ie=F.TEXTURE_2D_ARRAY):(Xe.setTexture2D(N,0),Ie=F.TEXTURE_2D),ce.activeTexture(F.TEXTURE0),ce.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,N.flipY),ce.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),ce.pixelStorei(F.UNPACK_ALIGNMENT,N.unpackAlignment);const an=ce.getParameter(F.UNPACK_ROW_LENGTH),xt=ce.getParameter(F.UNPACK_IMAGE_HEIGHT),ki=ce.getParameter(F.UNPACK_SKIP_PIXELS),Qt=ce.getParameter(F.UNPACK_SKIP_ROWS),hr=ce.getParameter(F.UNPACK_SKIP_IMAGES);ce.pixelStorei(F.UNPACK_ROW_LENGTH,Tt.width),ce.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Tt.height),ce.pixelStorei(F.UNPACK_SKIP_PIXELS,He),ce.pixelStorei(F.UNPACK_SKIP_ROWS,Ze),ce.pixelStorei(F.UNPACK_SKIP_IMAGES,ft);const Mi=b.isDataArrayTexture||b.isData3DTexture,zi=N.isDataArrayTexture||N.isData3DTexture;if(b.isDepthTexture){const _t=ke.get(b),qt=ke.get(N),En=ke.get(_t.__renderTarget),Ct=ke.get(qt.__renderTarget);ce.bindFramebuffer(F.READ_FRAMEBUFFER,En.__webglFramebuffer),ce.bindFramebuffer(F.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let Vt=0;Vt<Ee;Vt++)Mi&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ke.get(b).__webglTexture,X,ft+Vt),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ke.get(N).__webglTexture,_e,Ft+Vt)),F.blitFramebuffer(He,Ze,He+Le,Ze+ve,Ne,ot,Ne+Le,ot+ve,F.DEPTH_BUFFER_BIT,F.NEAREST);ce.bindFramebuffer(F.READ_FRAMEBUFFER,null),ce.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(X!==0||b.isRenderTargetTexture||ke.has(b)){const _t=ke.get(b),qt=ke.get(N);ce.bindFramebuffer(F.READ_FRAMEBUFFER,k),ce.bindFramebuffer(F.DRAW_FRAMEBUFFER,z);for(let En=0;En<Ee;En++)Mi?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,_t.__webglTexture,X,ft+En):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,_t.__webglTexture,X),zi?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,qt.__webglTexture,_e,Ft+En):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,qt.__webglTexture,_e),X!==0?F.blitFramebuffer(He,Ze,He+Le,Ze+ve,Ne,ot,Ne+Le,ot+ve,F.COLOR_BUFFER_BIT,F.NEAREST):zi?F.copyTexSubImage3D(Ie,_e,Ne,ot,Ft+En,He,Ze,Le,ve):F.copyTexSubImage2D(Ie,_e,Ne,ot,He,Ze,Le,ve);ce.bindFramebuffer(F.READ_FRAMEBUFFER,null),ce.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else zi?b.isDataTexture||b.isData3DTexture?F.texSubImage3D(Ie,_e,Ne,ot,Ft,Le,ve,Ee,wt,Jt,Tt.data):N.isCompressedArrayTexture?F.compressedTexSubImage3D(Ie,_e,Ne,ot,Ft,Tt.width,Tt.height,Ee,wt,Tt.data):F.texSubImage3D(Ie,_e,Ne,ot,Ft,Le,ve,Ee,wt,Jt,Tt):b.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,_e,Ne,ot,Le,ve,wt,Jt,Tt.data):b.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,_e,Ne,ot,Tt.width,Tt.height,wt,Tt.data):F.texSubImage2D(F.TEXTURE_2D,_e,Ne,ot,Le,ve,wt,Jt,Tt);ce.pixelStorei(F.UNPACK_ROW_LENGTH,an),ce.pixelStorei(F.UNPACK_IMAGE_HEIGHT,xt),ce.pixelStorei(F.UNPACK_SKIP_PIXELS,ki),ce.pixelStorei(F.UNPACK_SKIP_ROWS,Qt),ce.pixelStorei(F.UNPACK_SKIP_IMAGES,hr),_e===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&F.generateMipmap(Ie),ce.unbindTexture()},this.initRenderTarget=function(b){ke.get(b).__webglFramebuffer===void 0&&Xe.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Xe.setTextureCube(b,0):b.isData3DTexture?Xe.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Xe.setTexture2DArray(b,0):Xe.setTexture2D(b,0),ce.unbindTexture()},this.resetState=function(){B=0,G=0,Q=null,ce.reset(),xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=ut._getUnpackColorSpace()}}const vs=Object.freeze(Object.defineProperty({__proto__:null,ACESFilmicToneMapping:ka,AddEquation:qi,AddOperation:xh,AdditiveBlending:Li,AgXToneMapping:rl,AlphaFormat:ul,AlwaysCompare:gl,AlwaysDepth:qr,AlwaysStencilFunc:wh,ArrayCamera:Yh,BackSide:nn,BasicDepthPacking:yh,Box3:Ui,BoxGeometry:Ue,BufferAttribute:jn,BufferGeometry:rn,ByteType:ll,Camera:Cl,CanvasTexture:gi,CineonToneMapping:il,CircleGeometry:Ln,ClampToEdgeWrapping:Kn,Color:We,ColorManagement:ut,ConeGeometry:ir,ConstantAlphaFactor:_h,ConstantColorFactor:mh,CubeCamera:Qa,CubeDepthTexture:Tl,CubeReflectionMapping:mi,CubeRefractionMapping:Ii,CubeTexture:El,CullFaceBack:Oo,CullFaceFront:eh,CullFaceNone:jc,CustomBlending:th,CustomToneMapping:sl,CylinderGeometry:lt,Data3DTexture:Nh,DataArrayTexture:vl,DataTexture:bl,DepthFormat:ei,DepthStencilFormat:Zn,DepthTexture:Ji,DirectionalLight:Da,DoubleSide:Ut,DstAlphaFactor:hh,DstColorFactor:uh,EqualCompare:Ah,EqualDepth:Zr,EquirectangularReflectionMapping:Xs,EquirectangularRefractionMapping:Ys,Euler:Bn,EventDispatcher:Ni,ExternalTexture:Al,Float32BufferAttribute:Rt,FloatType:gn,Fog:rr,FrontSide:Pi,Frustum:As,FrustumArray:Za,GLSL3:Go,GreaterCompare:Rh,GreaterDepth:Jr,GreaterEqualCompare:ml,GreaterEqualDepth:Kr,Group:Ot,HalfFloatType:On,HemisphereLight:Rl,IcosahedronGeometry:ys,ImageUtils:Dh,InstancedBufferAttribute:Wo,InstancedMesh:Oh,IntType:za,KeepStencilOp:Vr,Layers:Ml,LessCompare:Th,LessDepth:$r,LessEqualCompare:pl,LessEqualDepth:ws,Light:or,LightShadow:Ja,LinearFilter:cn,LinearMipmapLinearFilter:Zi,LinearMipmapNearestFilter:Sh,LinearSRGBColorSpace:tr,LinearToneMapping:tl,LinearTransfer:nr,Material:es,Matrix3:Ke,Matrix4:Qe,MaxEquation:rh,Mesh:Dt,MeshBasicMaterial:pt,MeshDepthMaterial:Hh,MeshDistanceMaterial:Vh,MeshPhysicalMaterial:ui,MeshStandardMaterial:De,MinEquation:sh,MirroredRepeatWrapping:jr,MixOperation:Mh,MultiplyBlending:ko,MultiplyOperation:el,NearestFilter:It,NearestMipmapLinearFilter:zo,NearestMipmapNearestFilter:Hr,NeutralToneMapping:al,NeverCompare:Eh,NeverDepth:Yr,NoBlending:$i,NoColorSpace:hi,NoToneMapping:Qn,NormalBlending:xs,NotEqualCompare:Ch,NotEqualDepth:Qr,Object3D:$t,ObjectSpaceNormalMap:bh,OctahedronGeometry:Ka,OneFactor:oh,OneMinusConstantAlphaFactor:vh,OneMinusConstantColorFactor:gh,OneMinusDstAlphaFactor:fh,OneMinusDstColorFactor:dh,OneMinusSrcAlphaFactor:jo,OneMinusSrcColorFactor:ch,OrthographicCamera:Pl,PCFShadowMap:Ws,PCFSoftShadowMap:Jo,PMREMGenerator:Cs,PerspectiveCamera:ln,Plane:ci,PlaneGeometry:yt,PointLight:Xh,Points:Bh,PointsMaterial:wl,PolyhedronGeometry:ar,Quaternion:Fn,R11_EAC_Format:oa,RED_GREEN_RGTC2_Format:er,RED_RGTC1_Format:Aa,REVISION:Ba,RG11_EAC_Format:js,RGBAFormat:Dn,RGBAIntegerFormat:Ya,RGBA_ASTC_10x10_Format:Sa,RGBA_ASTC_10x5_Format:va,RGBA_ASTC_10x6_Format:Ma,RGBA_ASTC_10x8_Format:xa,RGBA_ASTC_12x10_Format:ya,RGBA_ASTC_12x12_Format:ba,RGBA_ASTC_4x4_Format:ha,RGBA_ASTC_5x4_Format:fa,RGBA_ASTC_5x5_Format:ua,RGBA_ASTC_6x5_Format:da,RGBA_ASTC_6x6_Format:pa,RGBA_ASTC_8x5_Format:ma,RGBA_ASTC_8x6_Format:ga,RGBA_ASTC_8x8_Format:_a,RGBA_BPTC_Format:wa,RGBA_ETC2_EAC_Format:aa,RGBA_PVRTC_2BPPV1_Format:ia,RGBA_PVRTC_4BPPV1_Format:na,RGBA_S3TC_DXT1_Format:$s,RGBA_S3TC_DXT3_Format:Zs,RGBA_S3TC_DXT5_Format:Ks,RGBFormat:dl,RGB_BPTC_SIGNED_Format:Ea,RGB_BPTC_UNSIGNED_Format:Ta,RGB_ETC1_Format:sa,RGB_ETC2_Format:ra,RGB_PVRTC_2BPPV1_Format:ta,RGB_PVRTC_4BPPV1_Format:ea,RGB_S3TC_DXT1_Format:qs,RGFormat:Di,RGIntegerFormat:Xa,RawShaderMaterial:Gh,Ray:yl,RedFormat:Va,RedIntegerFormat:Wa,ReinhardToneMapping:nl,RenderTarget:Fh,RepeatWrapping:Ci,ReverseSubtractEquation:ih,SIGNED_R11_EAC_Format:la,SIGNED_RED_GREEN_RGTC2_Format:Ca,SIGNED_RED_RGTC1_Format:Ra,SIGNED_RG11_EAC_Format:ca,SRGBColorSpace:Bt,SRGBTransfer:St,Scene:$a,ShaderChunk:it,ShaderLib:Pn,ShaderMaterial:_i,ShortType:cl,Sphere:ji,SphereGeometry:fn,SpotLight:Wh,SrcAlphaFactor:Qo,SrcAlphaSaturateFactor:ph,SrcColorFactor:lh,StaticDrawUsage:Ph,SubtractEquation:nh,SubtractiveBlending:Bo,TangentSpaceNormalMap:Pa,Texture:Kt,TextureSource:qa,TorusGeometry:tn,Triangle:fi,UVMapping:ol,Uint16BufferAttribute:xl,Uint32BufferAttribute:Sl,UniformsLib:be,UniformsUtils:zh,UnsignedByteType:un,UnsignedInt101111Type:fl,UnsignedInt248Type:Ki,UnsignedInt5999Type:hl,UnsignedIntType:Un,UnsignedShort4444Type:Ga,UnsignedShort5551Type:Ha,UnsignedShortType:Es,VSMShadowMap:Ms,Vector2:je,Vector3:O,Vector4:At,WebGLCoordinateSystem:xn,WebGLCubeRenderTarget:ja,WebGLRenderTarget:Nn,WebGLRenderer:of,WebGLUtils:rf,WebGPUCoordinateSystem:Ts,WebXRController:Wr,ZeroFactor:ah,createCanvasElement:Lh,error:Mt,log:Ho,warn:Je,warnOnce:Sn},Symbol.toStringTag,{value:"Module"})),di=[{id:"city12",num:"01",name:"Міський 12",short:"Міський",category:"Низькопідлоговий · клас I",tagline:"Золота класика міста",description:"Головний трудяга маршруту №16. Рівна підлога, широкі двері та жовтий силует, який знає кожен квартал.",body:"city",livery:"belt",length:11.8,width:2.52,height:3.05,wheelR:.5,primary:"#FFC62E",secondary:"#17191D",accent:"#FFF6DE",glass:"#0C1620",topSpeed:74,accel:3,handling:7.4,capacity:86,fare:24,display:"16  ЦЕНТР",tags:["Низька підлога","Кондиціонер","USB-зарядка"]},{id:"express15",num:"02",name:"Експрес 15",short:"Експрес",category:"Міжміський лайнер · клас III",tagline:"Далеке шосе кличе",description:"Довгий туристичний лайнер із багажним відсіком і м’якими кріслами. Найшвидший спосіб перетнути все місто.",body:"coach",livery:"swoosh",length:14.6,width:2.55,height:3.68,wheelR:.53,primary:"#F1EEE4",secondary:"#0E7C78",accent:"#FF6B35",glass:"#0A141C",topSpeed:106,accel:3.25,handling:5.6,capacity:58,fare:38,display:"16  ЕКСПРЕС",tags:["Багажний відсік","Панорамні вікна","Круїз-контроль"]},{id:"sight16",num:"03",name:"Сіті Тур 16",short:"Сіті Тур",category:"Двоповерховий · клас I",tagline:"Усе місто як на долоні",description:"Червоний двоповерховий красень із оглядовим верхнім ярусом. Наймісткіший автобус у гаражі.",body:"double",livery:"sight",length:12.4,width:2.55,height:4.36,wheelR:.52,primary:"#D73A32",secondary:"#F5E9D6",accent:"#1B1D22",glass:"#0A131B",topSpeed:68,accel:2.6,handling:5.8,capacity:96,fare:32,display:"16  СІТІ ТУР",bands:[{y0:1.14,y1:2.02},{y0:2.34,y1:3.94}],tags:["Два поверхи","Оглядовий дах","Аудіогід"]},{id:"accordion18",num:"04",name:"Гармошка 18",short:"Гармошка",category:"Зчленований · клас I",tagline:"Більше місця — більше людей",description:"18 метрів зчленованого корпусу з гнучкою «гармошкою» посередині. Розвертається довше, зате вміщає цілу родину.",body:"articulated",livery:"belt",length:18,width:2.55,height:3.08,wheelR:.5,primary:"#FF8A1F",secondary:"#F4EFE3",accent:"#132A4A",glass:"#0A141C",topSpeed:64,accel:2.45,handling:4.7,capacity:148,fare:22,display:"16  ГАРМОШКА",tags:["Зчленований","148 місць","Три осі"]},{id:"electro12",num:"05",name:"Електро 12",short:"Електро",category:"Електробус · клас I",tagline:"Тиша та миттєвий розгін",description:"Без вихлопу, зате з миттєвим крутним моментом. Блакитний електробус із батареєю на даху та світлодіодною лінією.",body:"electric",livery:"wave",length:12,width:2.55,height:3.1,wheelR:.5,primary:"#2E7CF6",secondary:"#EAF2FF",accent:"#7DFFD1",glass:"#09151F",topSpeed:80,accel:3.9,handling:7.9,capacity:82,fare:26,display:"16  ЕЛЕКТРО",tags:["Електробус","Миттєвий розгін","Рекуперація"]},{id:"retro10",num:"06",name:"Ретро 10",short:"Ретро",category:"Ретро-автобус · клас II",tagline:"Ностальгія у кожній деталі",description:"Кремово-вишневий автобус із круглими фарами, хромом і округлим капотом. Не поспішає — і це його чарівність.",body:"retro",livery:"stripe",length:9.6,width:2.42,height:3.02,wheelR:.5,primary:"#EAD9B8",secondary:"#B23A32",accent:"#F3C14B",glass:"#101A20",topSpeed:62,accel:2.2,handling:6.3,capacity:44,fare:30,display:"16  РЕТРО",hood:{len:1.3,top:1.58,width:.78,radius:.32},bands:[{y0:1.4,y1:2.68}],tags:["Ретро-дизайн","Хром","Екскурсійний"]},{id:"mini08",num:"07",name:"Міні 08",short:"Міні",category:"Мікроавтобус · клас B",tagline:"Король вузьких вулиць",description:"Компактний зелений мінібус, який проскакує де завгодно і паркується будь-де. Найлегший у керуванні.",body:"mini",livery:"dots",length:6.4,width:2.12,height:2.72,wheelR:.42,primary:"#2FB36A",secondary:"#F6F2E8",accent:"#FFE35B",glass:"#0B161C",topSpeed:78,accel:3.5,handling:9.2,capacity:22,fare:28,display:"16  МІНІ",bands:[{y0:1.1,y1:2.32}],tags:["Компактний","Легке керування","Максимум маневру"]},{id:"night12",num:"08",name:"Нічний 12",short:"Нічний",category:"Нічний експрес · клас I",tagline:"Місто не спить — і ти теж",description:"Матово-чорний силует із неоновим підсвічуванням і фіолетовим підсвітом днища. Створений для нічних вулиць.",body:"city",livery:"neon",length:12.2,width:2.52,height:3.1,wheelR:.5,primary:"#171821",secondary:"#7A3CFF",accent:"#39F4FF",glass:"#070B12",topSpeed:90,accel:3.6,handling:7.1,capacity:78,fare:34,display:"16  НІЧНИЙ",neon:!0,tags:["Неон","Нічний маршрут","Підсвітка днища"]},{id:"school10",num:"09",name:"Шкільний 10",short:"Шкільний",category:"Шкільний автобус · клас B",tagline:"Обережно, діти!",description:"Канонічний жовтий шкільний автобус із капотом, знаком STOP та ліхтарями на даху. Гучний клаксон додається.",body:"school",livery:"school",length:10.8,width:2.46,height:3.16,wheelR:.5,primary:"#FFC21A",secondary:"#17181B",accent:"#F7F7F2",glass:"#0B141B",topSpeed:66,accel:2.7,handling:6.5,capacity:56,fare:20,display:"16  ШКОЛА",hood:{len:1.55,top:1.66,width:.74,radius:.2},bands:[{y0:1.76,y1:2.8}],tags:["Класичний капот","Знак STOP","Гучний гудок"]},{id:"mountain11",num:"10",name:"Гірський 11",short:"Гірський",category:"Позашляховий · клас A",tagline:"Туди, де закінчуються дороги",description:"Піднятий на великих колесах, із захистом бампера та експедиційним багажником на даху. Підкорює будь-які підйоми.",body:"offroad",livery:"adventure",length:11,width:2.5,height:3.34,wheelR:.62,primary:"#DF612B",secondary:"#2B3137",accent:"#DDE3E7",glass:"#0A1218",topSpeed:66,accel:2.85,handling:5.5,capacity:48,fare:36,display:"16  ГІРСЬКИЙ",clearance:.58,bands:[{y0:1.38,y1:3}],tags:["4×4","Багажник на даху","Кліренс +"]},{id:"airport13",num:"11",name:"Аеропорт 13",short:"Аеропорт",category:"Аеропортовий шатл · клас II",tagline:"Прямо до трапа",description:"Білосніжний шатл із синьою хвилею та авіаційним лівреєм. Швидкий, солідний і з великим багажним відсіком.",body:"coach",livery:"airport",length:13.2,width:2.55,height:3.52,wheelR:.52,primary:"#F5F7FA",secondary:"#1F5FD6",accent:"#55C2FF",glass:"#0A1520",topSpeed:96,accel:3.35,handling:6.1,capacity:64,fare:44,display:"16  АЕРОПОРТ",tags:["Шатл","Багажний відсік","Маячок"]},{id:"tourist14",num:"12",name:"Турист 14",short:"Турист",category:"Панорамний коуч · клас III",tagline:"Погляд крізь скло",description:"Високий панорамний автобус із величезним скляним дахом і ніжним градієнтом заходу сонця на борту.",body:"panorama",livery:"sunset",length:14,width:2.55,height:4.02,wheelR:.53,primary:"#6E4BFF",secondary:"#F5F0FF",accent:"#FF8AD8",glass:"#0C1220",topSpeed:98,accel:3.15,handling:5.3,capacity:46,fare:46,display:"16  ТУРИСТ",bands:[{y0:1.6,y1:3.62}],tags:["Скляний дах","Панорама","Преміум-салон"]},{id:"polar12",num:"13",name:"Полярник 12",short:"Полярник",category:"Північний експрес · клас I",tagline:"Холодний розум, теплий салон",description:"Крижано-білий автобус із помаранчевим акцентом і посиленим опаленням. Впізнається здалеку навіть у заметіль.",body:"city",livery:"arctic",length:12.1,width:2.52,height:3.24,wheelR:.52,primary:"#E9F4FF",secondary:"#2C6E9B",accent:"#FF5A36",glass:"#0B1721",topSpeed:76,accel:3.05,handling:6.9,capacity:76,fare:28,display:"16  ПОЛЯРНИК",bands:[{y0:1.24,y1:2.9}],tags:["Північний пакет","Теплий салон","Підігрів скла"]},{id:"cargo09",num:"14",name:"Карго 09",short:"Карго",category:"Вантажопасажирський · клас B",tagline:"І люди, і вантаж",description:"Практичний бус із закритим вантажним відсіком, експедиційним дахом і ланцюгами на борту. Характер — що треба.",body:"cargo",livery:"cargo",length:9.8,width:2.42,height:3.36,wheelR:.5,primary:"#9BA3AD",secondary:"#173F38",accent:"#F4B740",glass:"#0A1318",topSpeed:72,accel:2.65,handling:6.1,capacity:34,fare:32,display:"16  КАРГО",bands:[{y0:1.28,y1:2.9}],tags:["Вантажний відсік","Дах-багажник","Міцний кузов"]},{id:"sport12",num:"15",name:"Спорт 12",short:"Спорт",category:"Швидкісний експрес · клас III",tagline:"Найшвидший автобус міста",description:"Низький, злий і неймовірно швидкий. Спойлер, передній спліттер і 112 км/год на спідометрі — рекордсмен маршруту.",body:"sport",livery:"racing",length:12,width:2.52,height:2.96,wheelR:.47,primary:"#E01B2D",secondary:"#14161B",accent:"#F7F5EE",glass:"#090D13",topSpeed:112,accel:4.5,handling:8.5,capacity:70,fare:42,display:"16  СПОРТ",clearance:.3,bands:[{y0:1.06,y1:2.62}],tags:["Спойлер","Спліттер","112 км/год"]},{id:"galaxy15",num:"16",name:"Галактика 15",short:"Галактика",category:"Флагманський коуч · клас III",tagline:"Космічна подорож містом",description:"Темно-синій флагман із зоряним лівреєм, золотими акцентами та скляним дахом. Найтехнологічніший автобус гаража.",body:"coach",livery:"galaxy",length:15.2,width:2.55,height:3.82,wheelR:.54,primary:"#111E45",secondary:"#6C2BD9",accent:"#FFB703",glass:"#080D1A",topSpeed:102,accel:3.45,handling:5.6,capacity:62,fare:50,display:"16  ГАЛАКТИКА",glassRoof:!0,tags:["Зоряний дах","Флагман","Преміум-салон"]}],vi={day:{label:"День",icon:"sun",skyTop:"#2a76d2",skyHorizon:"#c4e3ff",skyBottom:"#e9f2fa",sunColor:"#fff3d2",sunDir:[.42,.72,-.55],sunPower:1,cloudColor:"#ffffff",cloudAmount:.55,stars:0,fog:"#bcd9f2",fogNear:170,fogFar:700,hemiSky:"#d6ecff",hemiGround:"#8d8576",hemiIntensity:1.05,sunIntensity:3,sunLight:"#fff0d2",envIntensity:.85,exposure:1.02,litWindows:.06,lampGlow:.04,headlights:0,glowPools:0,showTop:"#173a66",showHorizon:"#ffb469",showBottom:"#0e1724",showSun:"#ffe2a8",showSunPos:[.22,.12,-1],showAccent:"#ffcf5c"},sunset:{label:"Захід",icon:"sunset",skyTop:"#22347e",skyHorizon:"#ffa55f",skyBottom:"#ffd2a1",sunColor:"#ffcf87",sunDir:[-.62,.2,-.76],sunPower:1.25,cloudColor:"#ffd0ae",cloudAmount:.5,stars:.12,fog:"#e8a47c",fogNear:130,fogFar:640,hemiSky:"#ffd7b0",hemiGround:"#54476a",hemiIntensity:.72,sunIntensity:2.6,sunLight:"#ffb36b",envIntensity:.65,exposure:1.04,litWindows:.6,lampGlow:.85,headlights:16,glowPools:.6,showTop:"#17173a",showHorizon:"#ff7b4d",showBottom:"#160f1c",showSun:"#ffd08a",showSunPos:[-.3,.08,-1],showAccent:"#ff9d5c"},night:{label:"Ніч",icon:"moon",skyTop:"#030712",skyHorizon:"#101c3a",skyBottom:"#16233f",sunColor:"#b8c8ff",sunDir:[-.35,.52,-.78],sunPower:.45,cloudColor:"#243354",cloudAmount:.22,stars:1,fog:"#0a142a",fogNear:100,fogFar:520,hemiSky:"#4d6bb5",hemiGround:"#11131f",hemiIntensity:.55,sunIntensity:.95,sunLight:"#a9beff",envIntensity:.35,exposure:1.05,litWindows:1.35,lampGlow:1.5,headlights:70,glowPools:1,showTop:"#070a1c",showHorizon:"#2b2358",showBottom:"#070a12",showSun:"#d7dcff",showSunPos:[-.28,.22,-1],showAccent:"#ffe066"}},Gs=new O;function vn(i,e,t,n,s,r){const a=2*Math.PI*s/4,c=Math.max(r-2*s,0),o=Math.PI/4;Gs.copy(e),Gs[n]=0,Gs.normalize();const l=.5*a/(a+c),h=1-Gs.angleTo(i)/o;return Math.sign(Gs[t])===1?h*l:c/(a+c)+l+l*(1-h)}class no extends Ue{constructor(e=1,t=1,n=1,s=2,r=.1){const a=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},a===1)return;const c=this.toNonIndexed();this.index=null,this.attributes.position=c.attributes.position,this.attributes.normal=c.attributes.normal,this.attributes.uv=c.attributes.uv;const o=new O,l=new O,h=new O(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,g=this.attributes.uv.array,_=u.length/6,M=new O,f=.5/a;for(let p=0,v=0;p<u.length;p+=3,v+=2)switch(o.fromArray(u,p),l.copy(o),l.x-=Math.sign(l.x)*f,l.y-=Math.sign(l.y)*f,l.z-=Math.sign(l.z)*f,l.normalize(),u[p+0]=h.x*Math.sign(o.x)+l.x*r,u[p+1]=h.y*Math.sign(o.y)+l.y*r,u[p+2]=h.z*Math.sign(o.z)+l.z*r,d[p+0]=l.x,d[p+1]=l.y,d[p+2]=l.z,Math.floor(p/_)){case 0:M.set(1,0,0),g[v+0]=vn(M,l,"z","y",r,n),g[v+1]=1-vn(M,l,"y","z",r,t);break;case 1:M.set(-1,0,0),g[v+0]=1-vn(M,l,"z","y",r,n),g[v+1]=1-vn(M,l,"y","z",r,t);break;case 2:M.set(0,1,0),g[v+0]=1-vn(M,l,"x","z",r,e),g[v+1]=vn(M,l,"z","x",r,n);break;case 3:M.set(0,-1,0),g[v+0]=1-vn(M,l,"x","z",r,e),g[v+1]=1-vn(M,l,"z","x",r,n);break;case 4:M.set(0,0,1),g[v+0]=1-vn(M,l,"x","y",r,e),g[v+1]=1-vn(M,l,"y","x",r,t);break;case 5:M.set(0,0,-1),g[v+0]=vn(M,l,"x","y",r,e),g[v+1]=1-vn(M,l,"y","x",r,t);break}}static fromJSON(e){return new no(e.width,e.height,e.depth,e.segments,e.radius)}}function lf(i){const e=i.replace("#",""),t=parseInt(e.length===3?e.split("").map(n=>n+n).join(""):e,16);return[t>>16&255,t>>8&255,t&255]}function Nt(i,e=1){const[t,n,s]=lf(i);return`rgba(${t},${n},${s},${e})`}function qo(i){const[e,t,n]=lf(i).map(s=>(s/=255,s<=.03928?s/12.92:((s+.055)/1.055)**2.4));return .2126*e+.7152*t+.0722*n}function ms(i){return qo(i)>.42?"#12151A":"#FFFFFF"}function eg(i){let e=i>>>0;return()=>(e=e*1664525+1013904223>>>0,e/4294967296)}function kr(i,e,t,n,s,r,a,c=0){i.save(),i.strokeStyle=r,i.lineWidth=a,i.lineCap="round",c&&(i.shadowColor=r,i.shadowBlur=c),i.beginPath(),i.moveTo(e,t),i.lineTo(n,s),i.stroke(),i.restore()}function oi(i,e,t,n,s,r,a=0){i.fillStyle=n,i.beginPath(),i.moveTo(0,t);for(let c=0;c<=e;c+=16){const o=c/e,l=t*s+Math.sin(o*Math.PI*2+a)*t*r+Math.sin(o*Math.PI*5+a*2)*t*r*.25;i.lineTo(c,l)}i.lineTo(e,t),i.closePath(),i.fill()}function tg(i,e,t,n,s,r,a,c){i.save(),c&&(i.beginPath(),i.arc(e,t,n+n*.13,0,Math.PI*2),i.fillStyle=c,i.fill()),i.beginPath(),i.arc(e,t,n,0,Math.PI*2),i.fillStyle=s,i.fill(),i.fillStyle=r,i.font=`900 ${Math.round(n*1.08)}px "Unbounded", "Arial Black", sans-serif`,i.textAlign="center",i.textBaseline="middle",i.fillText(a,e,t+n*.04),i.restore()}function ng(i,e,t,n,s){i.save(),i.translate(e,t),i.rotate(-.38),i.fillStyle=s,i.beginPath(),i.moveTo(0,-n),i.lineTo(n*.16,-n*.42),i.lineTo(n*.95,n*.1),i.lineTo(n*.95,n*.26),i.lineTo(n*.15,n*.02),i.lineTo(n*.12,n*.52),i.lineTo(n*.38,n*.76),i.lineTo(n*.35,n*.9),i.lineTo(0,n*.66),i.lineTo(-n*.35,n*.9),i.lineTo(-n*.38,n*.76),i.lineTo(-n*.12,n*.52),i.lineTo(-n*.15,n*.02),i.lineTo(-n*.95,n*.26),i.lineTo(-n*.95,n*.1),i.lineTo(-n*.16,-n*.42),i.closePath(),i.fill(),i.restore()}function Do(i,e,t,n,s,r=5,a=.44){i.save(),i.translate(e,t),i.fillStyle=s,i.beginPath();for(let c=0;c<r*2;c++){const o=-Math.PI/2+c*Math.PI/r,l=c%2?n*a:n;i.lineTo(Math.cos(o)*l,Math.sin(o)*l)}i.closePath(),i.fill(),i.restore()}function ig(i,e,t=8){const n=i.length-.45,s=i.height-.82,r=1024,a=Math.round(Math.max(196,Math.min(340,1024*(s/n)))),c=document.createElement("canvas");c.width=r,c.height=a;const o=c.getContext("2d"),l=i.primary,h=i.secondary,u=i.accent,d="#12151A",g=i.num,_=i.name,M=eg(parseInt(i.num,10)*7919+13);let f=ms(h),p=u,v=ms(u),E=null,y=a*.34,T=a*.875,w=a*.195,m=r-a*.44,x=a*.78,C=a*.24,A='"Unbounded", "Arial Black", sans-serif',L=0;switch(i.livery){case"belt":{o.fillStyle=h,o.fillRect(0,a*.66,r,a*.34),o.fillStyle=u,o.fillRect(0,a*.62,r,a*.038),o.fillStyle=Nt(u,.16),o.fillRect(0,a*.66,r,a*.035),p=u,v=ms(u),f=ms(h);break}case"swoosh":{o.fillStyle=h,o.beginPath(),o.moveTo(0,a*.58),o.bezierCurveTo(r*.28,a*.58,r*.55,a*.48,r,a*.24),o.lineTo(r,a*.44),o.bezierCurveTo(r*.62,a*.68,r*.28,a*.76,0,a*.83),o.closePath(),o.fill(),o.strokeStyle=u,o.lineWidth=a*.035,o.lineCap="round",o.beginPath(),o.moveTo(0,a*.92),o.bezierCurveTo(r*.35,a*.86,r*.66,a*.74,r,a*.52),o.stroke(),f=ms(l),y=a*.34,T=a*.955,w=a*.155,p=h,v=ms(h),E=l,x=a*.64;break}case"sight":{o.fillStyle=h,o.fillRect(0,a*.73,r,a*.27),o.fillStyle=u,o.fillRect(0,a*.695,r,a*.038);for(let B=0;B<9;B++)o.fillStyle=Nt(h,.9),o.beginPath(),o.arc(r*.08+B*r*.07,a*.14-Math.sin(B*1.3)*a*.06,a*.025,0,6.3),o.fill();f=d,p=d,v=h,E=u,x=a*.76;break}case"wave":{oi(o,r,a,h,.74,.035,.6),oi(o,r,a,Nt(u,.9),.84,.025,2.2),o.strokeStyle=u,o.lineWidth=a*.02,o.beginPath(),o.moveTo(r*.55,a*.64),o.lineTo(r*.64,a*.64),o.stroke(),f=d,p=u,v=d,E=h,x=a*.66;break}case"stripe":{o.fillStyle=h,o.fillRect(0,a*.76,r,a*.24),o.fillStyle=u,o.fillRect(0,a*.7,r,a*.075),o.fillStyle=h,o.fillRect(0,a*.682,r,a*.018),o.fillStyle=h,o.fillRect(0,a*.775,r,a*.018),o.strokeStyle=Nt(h,.65),o.lineWidth=a*.02;for(let B=0;B<4;B++)o.beginPath(),o.moveTo(r*.06,a*(.3+B*.07)),o.lineTo(r*.3,a*(.3+B*.07)),o.stroke();f="#FFF8E8",w=a*.17,T=a*.92,p=u,v=d,E=h,x=a*.72;break}case"dots":{for(let B=0;B<36;B++){const G=r*M(),Q=a*(.06+M()*.48),$=a*(.012+M()*.026);o.fillStyle=B%3===0?Nt(l,.75):B%3===1?Nt(u,.85):Nt(h,.45),o.beginPath(),o.arc(G,Q,$,0,6.3),o.fill()}oi(o,r,a,h,.78,.025,1.2),o.fillStyle=l,o.fillRect(0,a*.83,r,a*.05),f=d,w=a*.18,T=a*.85,p=l,v="#FFFFFF",E=h,x=a*.7,y=a*.3;break}case"neon":{const B=o.createLinearGradient(0,a*.55,r,a);B.addColorStop(0,Nt(h,.15)),B.addColorStop(.55,Nt(h,.75)),B.addColorStop(1,Nt("#1C5BFF",.35)),oi(o,r,a,h,.79,.03,.4),o.save(),o.globalAlpha=.4,oi(o,r,a,B,.77,.035,.4),o.restore(),kr(o,r*.02,a*.6,r*.98,a*.6,u,a*.018,a*.08),kr(o,r*.36,a*.68,r*.7,a*.68,h,a*.028,a*.12);for(let G=0;G<7;G++){const Q=r*(.08+G*.045),$=a*(.12+G%3*.09);kr(o,Q,$,Q+a*.08,$,u,a*.012,a*.06)}o.save(),o.shadowColor=u,o.shadowBlur=a*.08,f="#FFFFFF",p="rgba(8,10,20,0.85)",v=u,E=h,x=a*.76,y=a*.34,T=a*.9,w=a*.18;break}case"school":{o.fillStyle=h;for(let B=0;B<3;B++)o.fillRect(0,a*(.615+B*.062),r,a*.03);o.fillStyle=h,o.fillRect(0,a*.8,r,a*.2),o.fillStyle=u,o.fillRect(0,a*.785,r,a*.018),f="#FFFFFF",w=a*.17,T=a*.94,p=u,v=d,E=h,x=a*.76;break}case"adventure":{o.fillStyle=h,o.beginPath(),o.moveTo(0,a),o.lineTo(0,a*.8),o.lineTo(r*.12,a*.6),o.lineTo(r*.22,a*.73),o.lineTo(r*.36,a*.48),o.lineTo(r*.5,a*.72),o.lineTo(r*.62,a*.58),o.lineTo(r*.78,a*.78),o.lineTo(r*.9,a*.66),o.lineTo(r,a*.82),o.lineTo(r,a),o.closePath(),o.fill(),o.fillStyle=u,o.beginPath(),o.moveTo(r*.36,a*.48),o.lineTo(r*.43,a*.59),o.lineTo(r*.38,a*.56),o.lineTo(r*.36,a*.6),o.lineTo(r*.32,a*.55),o.closePath(),o.fill(),o.beginPath(),o.moveTo(r*.12,a*.6),o.lineTo(r*.165,a*.67),o.lineTo(r*.13,a*.65),o.lineTo(r*.1,a*.68),o.lineTo(r*.08,a*.64),o.closePath(),o.fill(),o.strokeStyle=u,o.lineWidth=a*.028,o.lineCap="round",o.beginPath(),o.moveTo(0,a*.92),o.lineTo(r,a*.92),o.stroke(),f="#FFFFFF",T=a*.885,w=a*.175,y=a*.3,p=u,v=d,E=h,x=a*.68;break}case"airport":{o.fillStyle=h,o.beginPath(),o.moveTo(0,a*.74),o.lineTo(r,a*.64),o.lineTo(r,a),o.lineTo(0,a),o.closePath(),o.fill(),o.strokeStyle=u,o.lineWidth=a*.05,o.beginPath(),o.moveTo(0,a*.69),o.lineTo(r,a*.59),o.stroke();for(let B=0;B<5;B++)o.fillStyle=Nt(u,.55),o.beginPath(),o.arc(r*(.08+B*.055),a*.2,a*.012,0,6.3),o.fill();ng(o,r*.8,a*.34,a*.2,Nt(h,.75)),f="#FFFFFF",T=a*.885,w=a*.185,y=a*.32,p="#FFFFFF",v=h,E=u,x=a*.72;break}case"sunset":{o.save();const B=o.createLinearGradient(0,a*.55,r,a);B.addColorStop(0,"#FF5B8D"),B.addColorStop(.48,"#FF8A5B"),B.addColorStop(1,"#FFC65B"),oi(o,r,a,"#3A2475",.8,.04,.3),o.globalAlpha=.85,oi(o,r,a,B,.73,.05,.9),o.restore(),o.fillStyle=Nt("#FFE08A",.85),o.beginPath(),o.arc(r*.08,a*.32,a*.11,0,6.3),o.fill(),o.strokeStyle=Nt("#FFFFFF",.55),o.lineWidth=a*.012,o.setLineDash([a*.06,a*.06]),o.beginPath(),o.moveTo(0,a*.29),o.lineTo(r*.55,a*.29),o.stroke(),o.setLineDash([]),f="#FFFFFF",T=a*.915,w=a*.185,y=a*.32,p="#2B1B5E",v="#FFE08A",E="#FF8AD8",x=a*.72;break}case"arctic":{o.fillStyle=h,o.beginPath(),o.moveTo(0,a*.79),o.lineTo(r*.16,a*.64),o.lineTo(r*.3,a*.75),o.lineTo(r*.46,a*.59),o.lineTo(r*.62,a*.78),o.lineTo(r*.82,a*.62),o.lineTo(r,a*.76),o.lineTo(r,a),o.lineTo(0,a),o.closePath(),o.fill(),o.fillStyle=Nt("#FFFFFF",.2),o.beginPath(),o.moveTo(r*.4,a),o.lineTo(r*.58,a*.59),o.lineTo(r*.62,a*.67),o.lineTo(r*.5,a),o.closePath(),o.fill(),o.strokeStyle=u,o.lineWidth=a*.035,o.lineCap="round",o.beginPath(),o.moveTo(r*.68,a*.86),o.lineTo(r*.9,a*.72),o.stroke(),f="#FFFFFF",T=a*.9,w=a*.175,y=a*.3,p="#FFFFFF",v=h,E=u,x=a*.7;break}case"cargo":{o.fillStyle=h,o.fillRect(0,a*.7,r,a*.3),o.fillStyle=u,o.fillRect(0,a*.665,r,a*.035),o.save(),o.beginPath(),o.rect(0,a*.83,r,a*.17),o.clip();for(let B=-a;B<r+a;B+=a*.16)o.fillStyle=u,o.beginPath(),o.moveTo(B,a),o.lineTo(B+a*.08,a),o.lineTo(B+a*.19,a*.83),o.lineTo(B+a*.11,a*.83),o.closePath(),o.fill();o.restore();for(let B=0;B<12;B++)o.fillStyle=Nt("#FFFFFF",.28),o.beginPath(),o.arc(r*(.06+B*.08),a*.735,a*.012,0,6.3),o.fill();f="#FFFFFF",T=a*.81,w=a*.17,y=a*.3,p=u,v=d,E=h,x=a*.72;break}case"racing":{o.fillStyle=h,o.fillRect(0,a*.78,r,a*.22),o.fillStyle=l,o.beginPath(),o.moveTo(r*.42,a),o.lineTo(r*.52,a*.78),o.lineTo(r*.56,a*.78),o.lineTo(r*.46,a),o.closePath(),o.fill(),o.fillStyle="#FFFFFF",o.beginPath(),o.moveTo(r*.36,a),o.lineTo(r*.46,a*.78),o.lineTo(r*.475,a*.78),o.lineTo(r*.375,a),o.closePath(),o.fill(),o.fillStyle=h;for(let B=0;B<6;B++)o.fillRect(r*.03+B*r*.022,a*.86+B%2*a*.06,r*.015,a*.06);o.fillStyle=l,o.fillRect(0,a*.835,r*.38,a*.022),o.strokeStyle="#FFFFFF",o.lineWidth=a*.02,o.beginPath(),o.moveTo(r*.57,a*.72),o.lineTo(r*.72,a*.72),o.stroke(),f="#FFFFFF",T=a*.965,w=a*.17,y=a*.3,L=-.12,p="#FFFFFF",v=l,E=h,x=a*.68;break}case"galaxy":{o.save();const B=o.createLinearGradient(0,a*.45,r,a);B.addColorStop(0,Nt("#23115C",.2)),B.addColorStop(.35,Nt("#6C2BD9",.78)),B.addColorStop(.7,Nt("#C13AA0",.65)),B.addColorStop(1,Nt("#2C5BFF",.35)),oi(o,r,a,"#0B1230",.8,.035,.8),o.globalAlpha=.8,oi(o,r,a,B,.73,.055,.8),o.restore();for(let G=0;G<46;G++){const Q=r*M(),$=a*(.05+M()*.62),te=a*(.006+M()*.018);o.fillStyle=Nt(G%4===0?"#FFD166":"#FFFFFF",.45+M()*.5),o.beginPath(),o.arc(Q,$,te,0,6.3),o.fill()}Do(o,r*.7,a*.2,a*.075,"#FFD166",4,.28),Do(o,r*.13,a*.24,a*.05,"#FFFFFF",4,.3),Do(o,r*.34,a*.16,a*.032,"#FFD166",4,.3),kr(o,0,a*.745,r,a*.745,u,a*.02,a*.07),f="#FFFFFF",T=a*.9,w=a*.19,y=a*.32,p=u,v=d,E="#6C2BD9",x=a*.77;break}}o.save(),L&&o.transform(1,0,L,1,-L*T,0),o.font=`900 ${Math.round(w)}px ${A}`,o.textAlign="left",o.textBaseline="alphabetic",o.shadowColor=Nt("#000000",qo(l)>.5&&qo(h)>.35?0:.3),o.shadowBlur=a*.025,o.shadowOffsetY=a*.012,o.fillStyle=f;let U=w;const P=m-C-y-a*.16;for(;o.measureText(_).width>P&&U>a*.1;)U-=2,o.font=`900 ${U}px ${A}`;o.fillText(_,y,T),o.restore(),tg(o,m,x,C,p,v,g,E);const k=o.createLinearGradient(0,a*.5,0,a);k.addColorStop(0,"rgba(255,255,255,0)"),k.addColorStop(.55,"rgba(255,255,255,0.06)"),k.addColorStop(1,"rgba(0,0,0,0.12)"),o.globalCompositeOperation="source-atop",o.fillStyle=k,o.fillRect(0,0,r,a),o.globalCompositeOperation="source-over";const z=new e.CanvasTexture(c);return z.colorSpace=e.SRGBColorSpace,z.anisotropy=t,z.needsUpdate=!0,z}function sg(i,e="#FFB347"){const t=document.createElement("canvas");t.width=512,t.height=96;const n=t.getContext("2d");n.fillStyle="#07090B",n.fillRect(0,0,512,96),n.strokeStyle="rgba(255,255,255,0.12)",n.lineWidth=4,n.strokeRect(3,3,506,90),n.fillStyle="rgba(255,255,255,0.045)";for(let a=0;a<512;a+=8)for(let c=0;c<96;c+=8)n.fillRect(a,c,2,2);n.font='800 54px "Unbounded", "Arial", sans-serif',n.textAlign="center",n.textBaseline="middle",n.shadowColor=e,n.shadowBlur=16,n.fillStyle=e;let s=54;for(;n.measureText(i).width>460&&s>28;)s-=2,n.font=`800 ${s}px "Unbounded", "Arial", sans-serif`;n.fillText(i,256,52),n.shadowBlur=0;const r=new gi(t);return r.colorSpace=Bt,r.anisotropy=4,r}function Zc(i){const e=document.createElement("canvas");e.width=256,e.height=64;const t=e.getContext("2d");t.fillStyle="#F4F4EF",t.fillRect(0,0,256,64),t.fillStyle="#1B53C9",t.fillRect(0,0,34,64),t.fillStyle="#FFD500",t.fillRect(34,0,8,64),t.fillStyle="#14171B",t.font='800 40px "Unbounded", Arial, sans-serif',t.textAlign="center",t.textBaseline="middle",t.fillText(i,148,35);const n=new gi(e);return n.colorSpace=Bt,n}function rg(){const i=document.createElement("canvas");i.width=128,i.height=128;const e=i.getContext("2d");e.clearRect(0,0,128,128),e.beginPath();for(let n=0;n<8;n++){const s=Math.PI/8+n*Math.PI/4,r=64+Math.cos(s)*60,a=64+Math.sin(s)*60;n?e.lineTo(r,a):e.moveTo(r,a)}e.closePath(),e.fillStyle="#D62828",e.fill(),e.lineWidth=6,e.strokeStyle="#FFFFFF",e.stroke(),e.fillStyle="#FFFFFF",e.font='900 32px "Unbounded", Arial, sans-serif',e.textAlign="center",e.textBaseline="middle",e.fillText("STOP",64,66);const t=new gi(i);return t.colorSpace=Bt,t}function ag(i,e,t,n){return Math.max(.015,Math.min(i,e/2-.004,t/2-.004,n/2-.004))}function K(i,e,t,n=.1,s=3){return new no(i,e,t,s,ag(n,i,e,t))}function Zt(i,e,t,n=16){return new lt(i,e,t,n)}function Y(i,e,t,n=0,s=0,r=0){const a=new Dt(e,t);return a.position.set(n,s,r),a.castShadow=!0,a.receiveShadow=!0,i.add(a),a}function wi(i,e,t,n=0,s=0,r=0){const a=new Dt(e,t);return a.position.set(n,s,r),a.castShadow=!1,a.receiveShadow=!1,i.add(a),a}function cf(i,e={}){const t=e.anisotropy||8,n=i.length,s=i.width,r=i.height,a=i.wheelR,c=i.clearance??.34,o=i.body,l=new Ot;l.name=`bus-${i.id}`;const h=[],u=new ui({color:i.primary,roughness:.34,metalness:.32,clearcoat:.9,clearcoatRoughness:.12,envMapIntensity:1.15}),d=new ui({color:i.secondary,roughness:.42,metalness:.22,clearcoat:.65,clearcoatRoughness:.2,envMapIntensity:1}),g=new De({color:i.accent,roughness:.4,metalness:.3}),_=new ui({color:i.glass,roughness:.07,metalness:.55,clearcoat:1,clearcoatRoughness:.04,envMapIntensity:1.55}),M=new ui({color:"#12222e",roughness:.06,metalness:.5,clearcoat:1,clearcoatRoughness:.04,envMapIntensity:1.6,transparent:!0,opacity:.88}),f=new De({color:"#171A1F",roughness:.62,metalness:.3}),p=new De({color:"#262B32",roughness:.82,metalness:.08}),v=new De({color:"#DCE0E5",roughness:.16,metalness:.95,envMapIntensity:1.4}),E=new De({color:"#111317",roughness:.94,metalness:.02}),y=new De({color:"#C9CFD7",roughness:.26,metalness:.88,envMapIntensity:1.35}),T=new De({color:i.accent,roughness:.3,metalness:.55}),w=new De({color:"#FFF9E9",emissive:"#FFE5AD",emissiveIntensity:1.25,roughness:.18,metalness:.1}),m=new De({color:"#FF2B2B",emissive:"#FF1414",emissiveIntensity:.9,roughness:.25}),x=new De({color:"#FF9418",emissive:"#FF7A00",emissiveIntensity:.7,roughness:.3}),C=new De({color:i.accent,emissive:i.accent,emissiveIntensity:1.9,roughness:.3}),A=u,L=n/2-(i.hood?i.hood.len:0),U=-n/2,P=(L+U)/2,k=L-U,z=i.bands||[{y0:1.2,y1:r-.34}],B=o==="double"?2.14:Math.min(z[0].y1+.06,r-.5),G=c+.16;function Q(H,Me,se,we,Re=[]){const Ve=Me-H,F=(H+Me)/2;Y(l,K(s,se-c,Ve,.26,4),A,0,(se+c)/2,F),Y(l,K(s*.985,.12,Ve-.08,.055,2),o==="coach"||o==="panorama"?d:A,0,se+.035,F);for(const S of we)Y(l,K(s+.026,S.y1-S.y0,Ve-.3,.13,3),_,0,(S.y0+S.y1)/2,F);const ct=H+.92,mt=Me-.92-ct,ce=Math.max(1,Math.round(mt/1.34)),bt=we[0],ke=we[we.length-1],Xe=bt.y0,R=ke.y1;for(let S=1;S<ce;S++){const V=ct+mt*(S/ce);if(!Re.some(([re,ne])=>V>re-.5&&V<ne+.5))for(const re of[-1,1])Y(l,K(.075,R-Xe,.13,.025,2),A,re*(s/2+.026),(Xe+R)/2,V)}Y(l,K(.055,.17,Ve-.55,.035,2),f,s/2+.018,c+.13,F),Y(l,K(.055,.17,Ve-.55,.035,2),f,-s/2-.018,c+.13,F)}function $(H){const Me=B-G,se=(B+G)/2;for(const we of[-1,1])Y(l,K(.085,Me+.06,1.14,.07,2),f,we*(s/2+.055),se,H),Y(l,K(.06,Me-.12,.48,.045,2),M,we*(s/2+.082),se,H-.26),Y(l,K(.06,Me-.12,.48,.045,2),M,we*(s/2+.082),se,H+.26),Y(l,K(.066,Me+.02,.045,.02,2),f,we*(s/2+.088),se,H),Y(l,K(.065,.1,.5,.025,2),g,we*(s/2+.085),B-.1,H-.26)}let te,ue,Te=[];if(o==="mini"?(te=n*.22,ue=null):o==="articulated"?(te=n/2-2.15,ue=-1.55):o==="coach"?(te=n/2-2.05,ue=null):o==="double"?(te=n/2-2.1,ue=-.55):(te=n/2-2.05,ue=-.35),Te=[te,...ue!=null?[ue]:[]].map(H=>[H-.55,H+.55]),o==="articulated"){Q(.75,n/2,r,z,Te.filter(([we])=>we>0)),Q(-n/2,-.15,r,z,Te.filter(([we])=>we<0)),Y(l,K(s*.93,r-.52,.94,.16,3),p,0,.48+(r-.52)/2,.3);for(let we=-3;we<=3;we++)Y(l,K(s*.955,r-.63,.085,.035,2),f,0,.52+(r-.63)/2,.3+we*.13);Y(l,K(s*.86,.1,.98,.04,2),f,0,c+.05,.3)}else Q(-n/2,L,r,z,Te);o==="articulated"?($(te),$(ue)):($(te),ue!=null&&$(ue));const Fe=(i.hood?n-i.hood.len:n)-.45,D=r-.82,ie=i.hood?-i.hood.len/2:0,le=ig({...i,length:Fe+.45,height:D+.82},vs,t),me=new De({map:le,transparent:!0,alphaTest:.02,roughness:.5,metalness:.05,polygonOffset:!0,polygonOffsetFactor:-1,depthWrite:!1,envMapIntensity:.5});for(const H of[-1,1]){const Me=wi(l,new yt(Fe,D),me,H*(s/2+.032),.82+D/2-.05,ie);Me.rotation.y=H*Math.PI/2,Me.renderOrder=2}if(i.hood){const H=i.hood,Me=s*H.width,se=n/2-H.len/2,we=c+.1;Y(l,K(Me,H.top-we,H.len,H.radius,4),u,0,(H.top+we)/2,se);for(const Re of[-1,1])Y(l,K(s*.2,H.top-we-.1,H.len-.25,.18,3),u,Re*(s/2-s*.09),we+(H.top-we-.1)/2,se-.05);if(o==="retro"){Y(l,K(.2,.035,H.len-.3,.02,2),d,0,H.top+.018,se),Y(l,K(.9,.035,.03,.015,2),d,0,H.top+.02,n/2-.05),Y(l,K(Me*.46,.46,.07,.06,2),f,0,H.top-.42,n/2+.025);for(let Re=-2;Re<=2;Re++)Y(l,K(Me*.4,.035,.05,.02,2),v,0,H.top-.42+Re*.075,n/2+.06);for(const Re of[-1,1]){const Ve=Re*Me*.34,F=Y(l,Zt(.2,.2,.09,24),v,Ve,H.top-.42,n/2+.015);F.rotation.x=Math.PI/2;const ct=Y(l,Zt(.155,.155,.075,24),w,Ve,H.top-.42,n/2+.06);ct.rotation.x=Math.PI/2,Y(l,K(.09,.07,.04,.025,2),x,Re*s*.39,c+.46,n/2+.03)}Y(l,K(s*1.01,.17,.24,.085,3),v,0,.56,n/2+.02),Y(l,K(s*.44,.1,.22,.045,2),f,0,.42,n/2+.03),Y(l,K(.07,z[0].y1-z[0].y0,.065,.025,2),f,0,(z[0].y0+z[0].y1)/2,L+.095);for(const Re of[-1,1]){const Ve=Y(l,K(.035,.55,.03,.012,2),f,Re*s*.2,z[0].y0+.32,L+.105);Ve.rotation.z=Re*.5}for(const Re of[-1,1])Y(l,K(.08,.16,n*.35,.035,2),v,Re*(s/2+.01),z[0].y0-.13,-n/2+n*.19)}else{Y(l,K(Me*.56,.52,.075,.07,2),f,0,H.top-.5,n/2+.02);for(let ct=-2;ct<=2;ct++)Y(l,K(Me*.48,.03,.045,.015,2),v,0,H.top-.5+ct*.085,n/2+.062);for(const ct of[-1,1]){const gt=ct*Me*.36;Y(l,Zt(.18,.18,.075,22),v,gt,H.top-.48,n/2+.02).rotation.x=Math.PI/2,Y(l,Zt(.135,.135,.07,22),w,gt,H.top-.48,n/2+.06).rotation.x=Math.PI/2,Y(l,K(.12,.11,.05,.035,2),x,ct*s*.4,H.top-.24,n/2-.02)}Y(l,K(s*1,.21,.26,.085,3),f,0,.58,n/2+.015),Y(l,K(s*.42,.075,.24,.03,2),v,0,.58,n/2+.04);for(let ct=-2;ct<=2;ct++)Y(l,K(.11,.085,.12,.04,2),x,ct*.24,r+.075,L-.28);const Re=rg(),Ve=new pt({map:Re,transparent:!0,alphaTest:.2,side:Ut}),F=wi(l,new yt(.68,.68),Ve,-(s/2+.34),1.95,L-1.25);F.rotation.y=-Math.PI/2,Y(l,K(.26,.045,.045,.02,2),f,-(s/2+.16),2.26,L-1.25);for(const ct of[-1,1])Y(l,K(s*.21,.12,H.len*.82,.05,2),f,ct*(s/2-.07),H.top-.05,se-.08)}}function he(H,Me){z.forEach((F,ct)=>{F.y1-F.y0,(F.y0+F.y1)/2;const gt=Me&&ct===0?Math.max(F.y0,(i.hood?.top||0)+.1):F.y0,mt=Math.max(.5,F.y1-gt),ce=gt+mt/2;Y(l,K(s*.9,mt+.12,.075,.08,3),d,0,ce,H+.018),Y(l,K(s*.82,mt-.02,.075,.11,3),M,0,ce,H+.055);for(const bt of[-.26,.2]){const ke=wi(l,K(s*.055,mt*.78,.012,.006,1),new pt({color:"#B7D7EE",transparent:!0,opacity:.16,depthWrite:!1}),bt*s,ce+.02,H+.096);ke.rotation.z=-.42}});const se=r-.29;Y(l,K(s*.63,.31,.085,.055,2),f,0,se,H+.055);const we=sg(i.display,i.livery==="neon"?"#4EF4FF":"#FFB347"),Re=new pt({map:we,toneMapped:!1});wi(l,new yt(s*.58,.215),Re,0,se,H+.102),Y(l,K(s*1.005,.3,.28,.11,3),f,0,c+.24,H+.02),Y(l,K(s*.44,.15,.07,.05,2),p,0,c+.25,H+.165);for(let F=-2;F<=2;F++)Y(l,K(s*.4,.018,.03,.008,1),v,0,c+.25+F*.027,H+.2);const Ve=c+.46;for(const F of[-1,1]){const ct=F*(s/2-.4);Y(l,K(.4,.19,.075,.075,3),f,ct,Ve,H+.13),Y(l,K(.32,.125,.06,.055,3),w,ct,Ve,H+.165),Y(l,K(.12,.065,.065,.03,2),x,F*(s/2-.11),Ve-.005,H+.145)}if(!Me){const F=wi(l,new yt(.62,.155),new pt({map:Zc(`16 ${i.num}`)}),0,c+.07,H+.205);F.position.z=H+.165+.03}}he(L,!!i.hood);function Be(H){z.forEach(se=>{const we=se.y1-se.y0,Re=(se.y0+se.y1)/2;Y(l,K(s*.84,we+.06,.07,.08,3),d,0,Re,H-.012),Y(l,K(s*.77,we-.06,.07,.1,3),M,0,Re,H-.05),o==="double"&&se===z[0]&&Y(l,K(s*.8,.12,.06,.04,2),f,0,se.y0-.02,H-.055)}),Y(l,K(s*.78,.16,.07,.05,2),p,0,c+.3,H-.045);for(const se of[-1,1]){const we=se*(s/2-.28);Y(l,K(.23,.52,.075,.075,3),f,we,c+.64,H-.045),Y(l,K(.15,.4,.06,.055,3),m,we,c+.66,H-.08),Y(l,K(.13,.09,.06,.04,2),x,we,c+.42,H-.075)}Y(l,K(s*1,.29,.27,.11,3),f,0,c+.17,H-.015);const Me=wi(l,new yt(.62,.155),new pt({map:Zc(`16 ${i.num}`)}),0,c+.16,H-.158);Me.rotation.y=Math.PI,Y(l,K(.42,.055,.05,.025,2),m,0,r+.09,H+.05)}Be(-n/2);const rt=o==="double"?2.36:Math.min(z[0].y1-.1,2.2);for(const H of[-1,1]){const Me=H*(s/2+.31),se=L-.28;Y(l,K(.4,.06,.085,.03,2),f,H*(s/2+.15),rt,se),Y(l,K(.19,.42,.24,.075,3),f,Me,rt-.16,se-.02),Y(l,K(.02,.31,.17,.04,2),M,Me+H*.095,rt-.16,se-.02)}const Ce=o==="mini"?n/2-1.18:i.hood?L-(o==="school"?.95:1):n/2-(o==="coach"?2.55:2.2),et=-n/2+(o==="mini"?1.25:i.hood?2.35:2.65);let tt=[Ce,et];o==="articulated"?tt=[n/2-2.35,-2.5,-n/2+2.45]:!i.hood&&n>=13.4&&(tt=[Ce,et,et+1.45]),i.axles&&(tt=i.axles);function $e(H,Me,se,we){const Re=new Ot;Re.position.set(H,se,Me);const Ve=new Ot;Re.add(Ve);const F=Y(Ve,Zt(se,se,.34,26),E,0,0,0);F.rotation.z=Math.PI/2;const ct=Y(Ve,Zt(se+.012,se+.012,.2,26),E,0,0,0);ct.rotation.z=Math.PI/2;const gt=Y(Ve,Zt(se*.62,se*.62,.355,16),y,0,0,0);gt.rotation.z=Math.PI/2;const mt=Y(Ve,Zt(se*.23,se*.23,.375,14),T,0,0,0);mt.rotation.z=Math.PI/2,Y(Ve,K(.362,se*.9,.075,.03,2),o==="sport"?f:y,0,0,0);const ce=Y(Ve,K(.362,se*.9,.075,.03,2),o==="sport"?f:y,0,0,0);if(ce.rotation.x=Math.PI/2,se>.58)for(let bt=0;bt<14;bt++){const ke=bt/14*Math.PI*2,Xe=Y(Ve,K(.36,.075,.11,.025,1),p,0,Math.cos(ke)*(se+.015),Math.sin(ke)*(se+.015));Xe.rotation.x=-ke}l.add(Re),h.push({pivot:Re,spin:Ve,front:we,radius:se})}for(const H of tt){const Me=Math.abs(H-Ce)<.01;for(const se of[-1,1]){const we=wi(l,new Ln(a+.23,26),f,se*(s/2+.05),a+.02,H);we.rotation.y=se*Math.PI/2,$e(se*(s/2-.055),H,a,Me)}}for(const H of tt){const Me=Y(l,Zt(.075,.075,s-.3,8),f,0,a,H);Me.rotation.z=Math.PI/2}const at=r+.095,ze=i.hood?L/2:0;function Lt(H=1.62,Me=.24,se=2.7,we=ze-.55,Re=p){Y(l,K(H,Me,se,.105,3),Re,0,at+Me/2-.02,we),Y(l,K(H*.78,.04,se*.72,.025,2),f,0,at+Me-.01,we);for(let Ve=-1;Ve<=1;Ve++)Y(l,K(H*.55,.03,.06,.015,2),Re,0,at+Me+.018,we+Ve*se*.23)}if(o==="city")Lt(1.6,.24,2.75,ze-.85),Y(l,K(1,.13,1.25,.06,2),p,0,at+.06,ze+1.65);else if(o==="mini")Lt(1.22,.2,1.7,ze-.35),Y(l,K(1.1,.1,.45,.045,2),d,0,r+.14,-n/2+.35);else if(o==="electric"){const H=s*.74,Me=k*.52;Y(l,K(H,.23,Me,.105,4),d,0,at+.105,ze-.25),Y(l,K(H*.7,.035,Me*.7,.02,2),u,0,at+.235,ze-.25);for(const se of[-1,1])Y(l,K(.035,.045,Me*.82,.015,2),C,se*(H/2+.012),at+.12,ze-.25);Y(l,K(s*.48,.055,.06,.025,2),C,0,z[0].y1+.14,L+.045),Y(l,K(.2,.2,.05,.055,2),g,s/2+.035,1.02,-n/2+3.25),Y(l,K(.95,.14,1.3,.065,2),p,0,at+.07,ze-.25-Me/2+.2)}else if(o==="coach"){Lt(1.7,.27,3.1,ze-1),Y(l,K(1,.13,1.25,.06,2),p,0,at+.06,ze+1.7),Y(l,K(s*.93,.19,.62,.085,3),u,0,r+.08,-n/2+.22);for(const H of[-1,1])Y(l,K(.06,.25,k-2.4,.07,2),d,H*(s/2+.022),c+.27,P+.3),Y(l,K(.064,.04,k-2.6,.018,2),g,H*(s/2+.05),c+.435,P+.3);for(const H of[-1,1])for(let Me=0;Me<3;Me++)Y(l,K(.03,.03,1.75,.01,1),f,H*(s/2+.024),c+.49,P-3.3+Me*1.9)}else if(o==="panorama"){const H=k*.55;Y(l,K(s*.74,.06,H,.03,3),M,0,r+.075,ze-.1);for(const Me of[-1,1])Y(l,K(.3,.085,H+.35,.04,2),d,Me*(s/2-.2),r+.065,ze-.1),Y(l,K(.045,.055,H+.4,.02,2),g,Me*(s/2-.09),r+.095,ze-.1);Lt(1.5,.23,1.7,ze-H/2-.95),Y(l,K(1,.11,.7,.055,2),d,0,r+.12,-n/2+.38)}else if(o==="double"){Lt(1.45,.22,2.5,ze-1.3),Y(l,K(1.15,.12,1.2,.055,2),p,0,r+.14,ze+1.3);for(const H of[-1,1])Y(l,K(.05,.08,k-2.2,.02,2),g,H*(s/2+.02),2.19,P),Y(l,K(.06,.2,k-2,.065,2),f,H*(s/2+.012),c+.17,P)}else if(o==="sport"){for(const H of[-1,1])Y(l,K(.085,.35,.3,.035,2),f,H*s*.29,r+.24,-n/2+.36),Y(l,K(.065,.23,.52,.03,2),g,H*s*.47,r+.4,-n/2+.3);Y(l,K(s*.94,.075,.5,.04,3),d,0,r+.43,-n/2+.3),Y(l,K(s*.82,.03,.14,.015,2),g,0,r+.475,-n/2+.17),Y(l,K(s*1.03,.06,.52,.035,3),f,0,.255,n/2+.09),Y(l,K(s*.82,.045,.24,.025,2),g,0,.3,n/2+.19);for(const H of[-1,1])Y(l,K(.075,.09,k-2.25,.035,2),g,H*(s/2+.028),c+.1,P),Y(l,K(.07,.05,.34,.02,2),g,H*(s/2-.16),.45,n/2+.22),Y(l,Zt(.08,.08,.22,14),v,H*.46,.32,-n/2-.08).rotation.x=Math.PI/2;Y(l,K(.72,.12,1.15,.055,2),d,0,r+.16,ze+1.3),Y(l,K(.56,.055,.5,.025,2),f,0,r+.2,ze+1.85),Y(l,K(s*.62,.1,.18,.04,2),f,0,.34,-n/2-.06);for(let H=-2;H<=2;H++)Y(l,K(.045,.14,.25,.02,1),f,H*s*.12,.29,-n/2-.06)}else if(o==="offroad"){const H=r+.43;for(const se of[-1,1])Y(l,K(.07,.07,k-1.5,.03,2),f,se*(s/2-.3),H,P);for(let se=0;se<5;se++){const we=P-(k-1.8)/2+se*(k-1.8)/4;Y(l,K(s*.82,.06,.075,.025,2),f,0,H,we);for(const Re of[-1,1])Y(l,K(.07,.44,.075,.025,2),f,Re*(s/2-.3),r+.22,we)}Y(l,K(s*.52,.33,1.35,.09,3),d,-.12,H+.2,P+1.05),Y(l,K(s*.36,.24,.95,.075,3),g,.25,H+.155,P-.65),Y(l,K(s*.22,.22,.8,.07,2),u,-.35,H+.15,P-.65);const Me=Y(l,Zt(.17,.17,s*.55,14),p,.1,H+.24,P+.02);Me.rotation.z=Math.PI/2;for(let se=-1;se<=1;se++)Y(l,Zt(.175,.175,.035,12),g,.1+se*.3,H+.24,P+.02).rotation.z=Math.PI/2;for(const se of[-1,1]){Y(l,K(.085,.72,.09,.035,2),f,se*.52,c+.3,n/2+.2);const we=Y(l,Zt(.055,.055,1.25,12),v,se*0,c+.55,n/2+.24);we.rotation.z=Math.PI/2,we.scale.y=1,we.position.x=0}for(const se of[c+.38,c+.72]){const we=Y(l,Zt(.05,.05,1.25,12),f,0,se,n/2+.25);we.rotation.z=Math.PI/2}for(const se of[-1,1])Y(l,K(.09,.32,.2,.04,2),f,se*.52,c+.36,n/2+.13);for(const se of[-.48,-.16,.16,.48])Y(l,K(.24,.24,.16,.07,3),f,se,r+.3,L-.46),Y(l,Zt(.085,.085,.06,16),w,se,r+.3,L-.36).rotation.x=Math.PI/2;Y(l,K(s*.82,.07,.1,.03,2),f,0,r+.3,L-.48),Y(l,K(.09,1.25,.12,.035,2),f,-(s/2+.09),2.15,L-.55),Y(l,K(.15,.11,.35,.04,2),f,-(s/2+.09),2.78,L-.5);for(const se of[-1,1])Y(l,K(.14,.07,1.9,.03,2),f,se*(s/2+.05),c-.02,-.2)}else if(o==="cargo"){const H=(z[0].y0+z[0].y1)/2,Me=z[0].y1-z[0].y0,se=k*.43;Y(l,K(s+.04,Me+.1,se,.14,3),u,0,H,-n/2+se/2+.16);for(const Re of[-1,1])Y(l,K(.035,Me+.03,.05,.015,2),f,Re*(s/2+.026),H,-n/2+.4),Y(l,K(.04,.055,se-.2,.02,2),f,Re*(s/2+.027),H+Me*.25,-n/2+se/2+.2),Y(l,K(.045,.07,se-.2,.02,2),g,Re*(s/2+.027),H-Me*.3,-n/2+se/2+.2);const we=r+.36;for(const Re of[-1,1])Y(l,K(.06,.06,k-2.1,.025,2),f,Re*(s/2-.28),we,P-.3);for(let Re=0;Re<5;Re++){const Ve=P-(k-2.4)/2-.1+Re*(k-2.4)/4;Y(l,K(s*.78,.055,.07,.022,2),f,0,we,Ve);for(const F of[-1,1])Y(l,K(.065,.31,.07,.022,2),f,F*(s/2-.28),r+.18,Ve)}Y(l,K(s*.5,.3,1.2,.085,3),d,-.1,we+.18,P+.75),Y(l,K(s*.32,.22,.9,.07,3),g,.22,we+.14,P-.6),Y(l,K(s*.2,.23,.5,.06,2),p,-.35,we+.145,P-.5);for(const Re of[-1,1]){const Ve=Y(l,Zt(.035,.035,2.05,8),v,Re*.36,1.95,-n/2-.06);Y(l,K(.08,.06,.2,.02,2),f,Re*.36,2.9,-n/2-.02),Y(l,K(.08,.06,.2,.02,2),f,Re*.36,1,-n/2-.02),Ve.castShadow=!0}for(let Re=0;Re<6;Re++){const Ve=Y(l,Zt(.028,.028,.78,8),v,0,1.2+Re*.31,-n/2-.085);Ve.rotation.z=Math.PI/2}for(const Re of[-1,1])Y(l,K(.18,.07,2,.035,2),f,Re*(s/2+.06),c-.04,0)}else if(o==="retro"){for(const H of[-1,1]){Y(l,K(.055,.055,3.4,.022,2),v,H*(s/2-.36),r+.27,ze-1.3);for(const Me of[-1.4,1.4])Y(l,K(.055,.24,.055,.022,2),v,H*(s/2-.36),r+.14,ze-1.3+Me)}for(let H=0;H<4;H++)Y(l,K(s*.8,.05,.055,.022,2),v,0,r+.27,ze-2.6+H*.86);Y(l,K(.85,.34,.62,.11,3),d,-.35,r+.45,ze-1.2),Y(l,K(.62,.27,.55,.1,3),g,.36,r+.41,ze-1.65),Y(l,K(.55,.22,.45,.08,2),p,.25,r+.385,ze-.72);for(const H of[ze-1.42,ze-.97])Y(l,K(.88,.05,.05,.02,2),f,-.35,r+.52,H);Y(l,K(s*.9,.055,.4,.025,2),u,0,z[0].y1+.12,L+.23)}else if(o==="school"){for(const H of[ze-1.2,ze+.95])Y(l,K(.72,.1,.72,.04,2),p,0,r+.14,H),Y(l,K(.58,.04,.58,.02,2),u,0,r+.195,H);Y(l,K(.9,.13,1.35,.06,2),p,0,r+.155,ze-2.15);for(const H of[-1,1])Y(l,K(.05,.06,k-2.8,.02,2),f,H*(s/2+.03),c+.5,P)}else o==="articulated"&&(Lt(1.55,.23,2.55,4.9),Lt(1.5,.22,2.2,-5.2),Y(l,K(1.05,.12,.9,.055,2),p,0,at+.06,-2.3));if(i.neon){for(const F of[-1,1])Y(l,K(.038,.038,k-1.3,.014,2),C,F*(s/2+.038),c+.13,P),Y(l,K(.038,.034,k-1.6,.014,2),C,F*(s/2+.038),r-.43,P),Y(l,K(.05,.04,k-2.2,.016,2),C,F*(s/2-.2),r+.1,P);Y(l,K(s*.62,.042,.05,.016,2),C,0,z[0].y1+.2,L+.04),Y(l,K(s*.62,.042,.05,.016,2),C,0,z[0].y1+.2,-n/2-.04);const H=document.createElement("canvas");H.width=256,H.height=512;const Me=H.getContext("2d"),se=Me.createRadialGradient(128,256,8,128,256,230);se.addColorStop(0,"rgba(57,244,255,0.85)"),se.addColorStop(.45,"rgba(122,60,255,0.55)"),se.addColorStop(1,"rgba(122,60,255,0)"),Me.fillStyle=se,Me.fillRect(0,0,256,512);const we=new gi(H);we.colorSpace=Bt;const Re=new pt({map:we,transparent:!0,opacity:.58,blending:Li,depthWrite:!1,toneMapped:!1}),Ve=wi(l,new yt(s*2.9,n*1.16),Re,0,.045,0);Ve.rotation.x=-Math.PI/2,Ve.renderOrder=1}if(o==="retro"||o==="school"||i.hood)for(const H of[-1,1])Y(l,K(.09,.44,.42,.04,2),f,H*(s/2-.22),a*.72,et-a-.02);return Y(l,K(s*.82,.1,n*.84,.04,2),p,0,c-.02,0),l.traverse(H=>{H.isMesh&&(H.frustumCulled=!0)}),{group:l,wheels:h,config:i,materials:{paint:u,paint2:d,accent:g,glass:_,headMat:w,tailMat:m,amberMat:x,neonMat:C},dimensions:{length:n,width:s,height:r,wheelR:a},axles:tt}}function Ll(i){if(!i)return;const e=new Set;i.group.traverse(t=>{if(t.isMesh){t.geometry&&!e.has(t.geometry)&&(e.add(t.geometry),t.geometry.dispose());const n=Array.isArray(t.material)?t.material:[t.material];for(const s of n)!s||e.has(s)||(e.add(s),s.map&&s.map.dispose(),s.dispose())}})}class hf{constructor(e=1400){this.radius=e,this.uniforms={topColor:{value:new We("#2a76d2")},horizonColor:{value:new We("#c4e3ff")},bottomColor:{value:new We("#e9f2fa")},sunColor:{value:new We("#fff3d2")},sunDir:{value:new O(.4,.7,-.5).normalize()},sunPower:{value:1},cloudColor:{value:new We("#ffffff")},cloudAmount:{value:.5},uTime:{value:0}};const t=new fn(e,48,24),n=new _i({uniforms:this.uniforms,side:nn,depthWrite:!1,fog:!1,vertexShader:`
        varying vec3 vDir;
        void main() {
          vDir = normalize(position);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        uniform vec3 topColor;
        uniform vec3 horizonColor;
        uniform vec3 bottomColor;
        uniform vec3 sunColor;
        uniform vec3 sunDir;
        uniform vec3 cloudColor;
        uniform float sunPower;
        uniform float cloudAmount;
        uniform float uTime;
        varying vec3 vDir;

        float hash21(vec2 p) {
          p = fract(p * vec2(123.34, 456.21));
          p += dot(p, p + 45.32);
          return fract(p.x * p.y);
        }
        float noise(vec2 p) {
          vec2 i = floor(p), f = fract(p);
          f = f * f * (3.0 - 2.0 * f);
          float a = hash21(i);
          float b = hash21(i + vec2(1.0, 0.0));
          float c = hash21(i + vec2(0.0, 1.0));
          float d = hash21(i + vec2(1.0, 1.0));
          return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
        }
        float fbm(vec2 p) {
          float v = 0.0, a = 0.5;
          for (int i = 0; i < 5; i++) { v += a * noise(p); p = p * 2.03 + vec2(17.1, 9.2); a *= 0.5; }
          return v;
        }

        void main() {
          vec3 d = normalize(vDir);
          float h = d.y;
          vec3 col = mix(horizonColor, topColor, pow(clamp(h, 0.0, 1.0), 0.52));
          if (h < 0.0) col = mix(horizonColor, bottomColor, smoothstep(0.0, -0.22, h));

          vec3 sd = normalize(sunDir);
          float s = max(dot(d, sd), 0.0);
          float disc = smoothstep(0.9992, 0.99965, s);
          float halo = pow(s, 90.0) * 0.55 + pow(s, 12.0) * 0.22 + pow(s, 3.0) * 0.06;
          col += sunColor * sunPower * (disc * 2.6 + halo);

          if (cloudAmount > 0.002 && h > -0.02) {
            vec2 uv = d.xz / (max(h, 0.0) + 0.23) * 1.35;
            uv += vec2(uTime * 0.008, uTime * 0.0025);
            float n = fbm(uv) * 0.68 + fbm(uv * 2.15 + 4.7) * 0.32;
            float cover = smoothstep(0.66 - cloudAmount * 0.24, 0.86 - cloudAmount * 0.1, n);
            float faint = smoothstep(0.48, 0.8, n) * 0.25;
            float fade = smoothstep(-0.01, 0.16, h);
            float sunTint = pow(s, 3.0) * 0.7;
            vec3 cbase = mix(cloudColor * 0.72, cloudColor, 0.35 + sunTint);
            vec3 cedge = mix(cloudColor, sunColor, 0.25 + sunTint * 0.6);
            vec3 ccol = mix(cbase, cedge, smoothstep(0.62, 0.82, n));
            col = mix(col, ccol, clamp(cover * 0.62 + faint, 0.0, 0.82) * fade);
          }

          gl_FragColor = vec4(col, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `});this.mesh=new Dt(t,n),this.mesh.renderOrder=-100,this.mesh.frustumCulled=!1,this.group=new Ot,this.group.add(this.mesh);const s=700,r=new Float32Array(s*3),a=(()=>{let o=1234567;return()=>(o=o*1664525+1013904223>>>0,o/4294967296)})();for(let o=0;o<s;o++){const l=a()*Math.PI*2,h=Math.asin(.06+a()*.92),u=e*.97;r[o*3]=Math.cos(h)*Math.cos(l)*u,r[o*3+1]=Math.sin(h)*u,r[o*3+2]=Math.cos(h)*Math.sin(l)*u}const c=new rn;c.setAttribute("position",new jn(r,3)),this.starMat=new wl({color:"#dfe8ff",size:1.7,sizeAttenuation:!1,transparent:!0,opacity:0,depthWrite:!1,depthTest:!1,blending:Li,fog:!1}),this.stars=new Bh(c,this.starMat),this.stars.renderOrder=-99,this.stars.frustumCulled=!1,this.group.add(this.stars)}setMode(e,t="city"){const n=vi[e]||vi.day,s=this.uniforms;t==="show"?(s.topColor.value.set(n.showTop),s.horizonColor.value.set(n.showHorizon),s.bottomColor.value.set(n.showBottom),s.sunColor.value.set(n.showSun),s.sunDir.value.set(...n.showSunPos).normalize(),s.sunPower.value=e==="day"?.55:1.15,s.cloudColor.value.set(e==="night"?"#2a3664":e==="sunset"?"#ffc09a":"#ffe4c4"),s.cloudAmount.value=e==="night"?.22:.46,this.starMat.opacity=e==="night"?.95:e==="sunset"?.35:.08,this.starMat.size=e==="night"?2:1.5):(s.topColor.value.set(n.skyTop),s.horizonColor.value.set(n.skyHorizon),s.bottomColor.value.set(n.skyBottom),s.sunColor.value.set(n.sunColor),s.sunDir.value.set(...n.sunDir).normalize(),s.sunPower.value=n.sunPower,s.cloudColor.value.set(n.cloudColor),s.cloudAmount.value=n.cloudAmount,this.starMat.opacity=n.stars)}update(e,t){this.uniforms.uTime.value+=e,t&&this.group.position.copy(t)}}const og={day:{hemiSky:"#ffe2bf",hemiGround:"#262c42",hemi:1,key:"#ffe0b6",keyI:3.3,rim:"#83a8ff",rimI:2.3,fill:"#ffb45e",fillI:38,env:.8,exposure:1.03,rimPos:[-7,5,-9],pool:.35},sunset:{hemiSky:"#ffcfa4",hemiGround:"#2a1c49",hemi:.72,key:"#ff9b5c",keyI:3.1,rim:"#7578ff",rimI:2.6,fill:"#ffb05e",fillI:34,env:.62,exposure:1.04,rimPos:[-8,4,-7],pool:.65},night:{hemiSky:"#5a6ab4",hemiGround:"#070a15",hemi:.5,key:"#a9b8ff",keyI:1.55,rim:"#8a4dff",rimI:3.3,fill:"#39d9ff",fillI:26,env:.45,exposure:1.12,rimPos:[-7,4.5,-8],pool:1}};function lg(i){const e=document.createElement("canvas");e.width=1024,e.height=1024;const t=e.getContext("2d"),n=t.createRadialGradient(512,530,40,512,512,520);n.addColorStop(0,"#2a3040"),n.addColorStop(.22,"#1a1f2d"),n.addColorStop(.6,"#0e121c"),n.addColorStop(1,"#080b12"),t.fillStyle=n,t.fillRect(0,0,1024,1024);for(const[r,a,c]of[[270,.24,2],[360,.13,2],[420,.18,1.5],[486,.09,1.5]])t.strokeStyle=`rgba(210,220,240,${a})`,t.lineWidth=c,t.beginPath(),t.arc(512,512,r,0,Math.PI*2),t.stroke();t.strokeStyle="rgba(255,200,70,0.28)",t.lineWidth=3,t.setLineDash([34,26]),t.beginPath(),t.arc(512,512,395,0,Math.PI*2),t.stroke(),t.setLineDash([]);for(let r=0;r<72;r++){const a=r/72*Math.PI*2,c=440,o=r%6===0?462:451;t.strokeStyle=`rgba(225,232,246,${r%6===0?.3:.14})`,t.lineWidth=2,t.beginPath(),t.moveTo(512+Math.cos(a)*c,512+Math.sin(a)*c),t.lineTo(512+Math.cos(a)*o,512+Math.sin(a)*o),t.stroke()}const s=new i.CanvasTexture(e);return s.colorSpace=i.SRGBColorSpace,s.anisotropy=8,s}function cg(i,e="#FFC83D"){const t=document.createElement("canvas");t.width=1024,t.height=1024;const n=t.getContext("2d");n.clearRect(0,0,1024,1024);const s=n.createRadialGradient(512,512,40,512,512,512);s.addColorStop(0,"#262c3a"),s.addColorStop(.72,"#191e2a"),s.addColorStop(.93,"#141822"),s.addColorStop(1,"#0c0f16"),n.fillStyle=s,n.beginPath(),n.arc(512,512,508,0,6.3),n.fill();for(let a=60;a<500;a+=14)n.strokeStyle=`rgba(255,255,255,${a%28===0?.035:.018})`,n.lineWidth=1.5,n.beginPath(),n.arc(512,512,a,0,6.3),n.stroke();n.strokeStyle="rgba(255,255,255,0.16)",n.lineWidth=3,n.beginPath(),n.arc(512,512,472,0,6.3),n.stroke(),n.strokeStyle=e,n.lineWidth=12,n.beginPath(),n.arc(512,512,452,.18,1.22),n.stroke(),n.beginPath(),n.arc(512,512,452,3.32,4.36),n.stroke();for(let a=0;a<48;a++){const c=a/48*Math.PI*2,o=426,l=a%4===0?444:436;n.strokeStyle=a%4===0?"rgba(255,200,61,0.85)":"rgba(255,255,255,0.28)",n.lineWidth=a%4===0?5:3,n.beginPath(),n.moveTo(512+Math.cos(c)*o,512+Math.sin(c)*o),n.lineTo(512+Math.cos(c)*l,512+Math.sin(c)*l),n.stroke()}n.save(),n.translate(512,512),n.rotate(-.04),n.strokeStyle="rgba(255,255,255,0.1)",n.lineWidth=6,n.beginPath(),n.arc(0,0,190,0,6.3),n.stroke(),n.strokeStyle="rgba(255,200,61,0.22)",n.lineWidth=10,n.beginPath(),n.arc(0,0,150,0,6.3),n.stroke(),n.fillStyle="rgba(255,255,255,0.075)",n.font='900 210px "Unbounded", Arial, sans-serif',n.textAlign="center",n.textBaseline="middle",n.fillText("16",0,8),n.restore();const r=new i.CanvasTexture(t);return r.colorSpace=i.SRGBColorSpace,r.anisotropy=8,r}function hg(i,e,t,n,s,r,a){const c=document.createElement("canvas");c.width=128,c.height=256;const o=c.getContext("2d");let l=r>>>0;const h=()=>(l=l*1664525+1013904223>>>0,l/4294967296);o.fillStyle=s.wall,o.fillRect(0,0,128,256);const u=o.createLinearGradient(0,0,0,256);u.addColorStop(0,"rgba(255,255,255,0.09)"),u.addColorStop(1,"rgba(0,0,0,0.24)"),o.fillStyle=u,o.fillRect(0,0,128,256);const d=Math.max(3,Math.round(e/1.5)),g=Math.max(4,Math.round(t/1.9)),_=128/d,M=256/g;for(let v=0;v<g;v++)for(let E=0;E<d;E++){const y=h()<a;o.fillStyle=y?h()<.25?"rgba(140,205,255,0.92)":"rgba(255,214,138,0.95)":"rgba(8,12,24,0.72)";const T=E*_+_*.22,w=v*M+M*.2;o.fillRect(T,w,_*.56,M*.52),y&&(o.fillStyle="rgba(255,255,255,0.34)",o.fillRect(T,w,_*.56,M*.12))}o.fillStyle=s.crown||"#0b0f1a",o.fillRect(0,0,128,6);const f=new i.CanvasTexture(c);f.colorSpace=i.SRGBColorSpace,f.anisotropy=4;const p=new i.MeshBasicMaterial({map:f,fog:!0});return new i.Mesh(new i.BoxGeometry(e,t,n),p)}function fg(i){const e=new i.Group,t=document.createElement("canvas");t.width=256,t.height=512;const n=t.getContext("2d");n.fillStyle="#FFC83D",n.beginPath(),n.roundRect(6,6,244,500,34),n.fill(),n.fillStyle="#0E1116",n.font='900 168px "Unbounded", Arial, sans-serif',n.textAlign="center",n.textBaseline="middle",n.fillText("16",128,168),n.fillRect(32,258,192,5),n.font='800 31px "Unbounded", Arial, sans-serif',n.fillText("МАРШРУТ",128,304),n.font='700 26px "Manrope", Arial, sans-serif',n.fillText("МІСЬКИЙ ЕКСПРЕС",128,346),n.fillStyle="#0E1116",n.beginPath(),n.roundRect(62,394,132,54,14),n.fill(),n.fillStyle="#FFC83D",n.fillRect(76,404,104,20),n.fillStyle="#0E1116",n.beginPath(),n.arc(88,452,13,0,6.3),n.arc(168,452,13,0,6.3),n.fill();const s=new i.CanvasTexture(t);s.colorSpace=i.SRGBColorSpace,s.anisotropy=8;const r=new i.Mesh(new i.PlaneGeometry(1.42,2.84),new i.MeshBasicMaterial({map:s,toneMapped:!1}));r.position.set(0,3.25,.08),e.add(r);const a=new i.Mesh(new i.BoxGeometry(1.56,3,.14),new i.MeshStandardMaterial({color:"#11151c",roughness:.42,metalness:.55}));a.position.set(0,3.25,0),e.add(a);const c=new i.MeshStandardMaterial({color:"#1b202b",roughness:.35,metalness:.8}),o=new i.Mesh(new i.CylinderGeometry(.07,.09,1.9,14),c);o.position.y=.95,e.add(o);const l=new i.Mesh(new i.CylinderGeometry(.48,.56,.12,28),c);l.position.y=.06,e.add(l);const h=new i.Mesh(new i.TorusGeometry(.5,.035,10,32),new i.MeshBasicMaterial({color:"#FFC83D",toneMapped:!1}));return h.rotation.x=Math.PI/2,h.position.y=.125,e.add(h),e.traverse(u=>{u.isMesh&&(u.castShadow=!0,u.receiveShadow=!0)}),e}class ug{constructor(e){this.renderer=e,this.scene=new $a,this.camera=new ln(31,1,.1,400),this.sky=new hf(190),this.scene.add(this.sky.group),this.scene.fog=new rr("#ffb469",26,120),this.clock=0,this.rotationOffset=0,this.dragVelocity=0,this.dragging=!1,this.locked=!1,this.baseAngle=-.34,this.preset="day",this.pop=1,this.currentBuilt=null,this.width=1,this.height=1;const t=new Cs(e);this.envMap=t.fromScene(new dg,.04).texture,this.scene.environment=this.envMap,t.dispose(),this.hemi=new Rl("#ffe2bf","#262c42",1),this.scene.add(this.hemi),this.key=new Da("#ffe0b6",3.3),this.key.position.set(8,12,10),this.key.castShadow=!0,this.key.shadow.mapSize.set(2048,2048),this.key.shadow.camera.left=-12,this.key.shadow.camera.right=12,this.key.shadow.camera.top=11,this.key.shadow.camera.bottom=-8,this.key.shadow.camera.near=1,this.key.shadow.camera.far=42,this.key.shadow.bias=-35e-5,this.key.shadow.normalBias=.035,this.key.shadow.radius=3,this.scene.add(this.key),this.scene.add(this.key.target),this.rim=new Da("#83a8ff",2.3),this.rim.position.set(-7,5,-9),this.scene.add(this.rim),this.fill=new Xh("#ffb45e",38,26,2),this.fill.position.set(5.5,2.2,6.5),this.scene.add(this.fill),this.floor=new Dt(new Ln(75,72),new De({map:lg(vs),roughness:.4,metalness:.45,envMapIntensity:.55})),this.floor.rotation.x=-Math.PI/2,this.floor.position.y=-.22,this.floor.receiveShadow=!0,this.scene.add(this.floor),this.stage=new Ot,this.scene.add(this.stage),this.padGroup=new Ot,this.stage.add(this.padGroup);const n=new De({color:"#0c0f16",roughness:.3,metalness:.72,envMapIntensity:.8});this.padSide=new Dt(new lt(5.2,5.32,.24,96,1,!0),n),this.padSide.position.y=-.12,this.padSide.receiveShadow=!0,this.padGroup.add(this.padSide),this.padTop=new Dt(new Ln(5.2,96),new De({map:cg(vs),roughness:.34,metalness:.55,envMapIntensity:.65})),this.padTop.rotation.x=-Math.PI/2,this.padTop.position.y=.002,this.padTop.receiveShadow=!0,this.padGroup.add(this.padTop),this.rimMat=new De({color:"#FFC83D",emissive:"#FFC83D",emissiveIntensity:.35,roughness:.3,metalness:.6}),this.padRim=new Dt(new tn(5.2,.055,12,128),this.rimMat),this.padRim.rotation.x=Math.PI/2,this.padRim.position.y=.03,this.padGroup.add(this.padRim),this.underRim=new Dt(new tn(5.34,.035,8,128),new pt({color:"#FFC83D",toneMapped:!1,transparent:!0,opacity:.5})),this.underRim.rotation.x=Math.PI/2,this.underRim.position.y=-.235,this.padGroup.add(this.underRim);const s=document.createElement("canvas");s.width=512,s.height=512;const r=s.getContext("2d"),a=r.createRadialGradient(256,256,100,256,256,256);a.addColorStop(0,"rgba(255,200,61,0)"),a.addColorStop(.78,"rgba(255,190,70,0.2)"),a.addColorStop(1,"rgba(255,170,60,0)"),r.fillStyle=a,r.fillRect(0,0,512,512);const c=new gi(s);this.poolMat=new pt({map:c,transparent:!0,opacity:.5,blending:Li,depthWrite:!1,toneMapped:!1}),this.pool=new Dt(new yt(17,17),this.poolMat),this.pool.rotation.x=-Math.PI/2,this.pool.position.y=-.21,this.scene.add(this.pool),this.busSlot=new Ot,this.busSlot.position.y=.025,this.stage.add(this.busSlot),this.skyline=new Ot,this.scene.add(this.skyline);const o=[{wall:"#182033",crown:"#0b1020"},{wall:"#1d2740",crown:"#101828"},{wall:"#22283b",crown:"#0c1120"},{wall:"#161d2d",crown:"#080c16"},{wall:"#252a44",crown:"#11142a"},{wall:"#1c2435",crown:"#0a0e18"}],l=(()=>{let d=9917;return()=>(d=d*1664525+1013904223>>>0,d/4294967296)})(),h={day:.42,sunset:.52,night:.66};this.towerMats=[];const u=(d,g,_,M,f,p,v)=>{const E=o[p%o.length],y=hg(vs,_,M,f,E,Math.floor(l()*1e9),v);if(y.position.set(d,M/2-.25,g),this.skyline.add(y),M>22){const T=new Dt(new lt(.06,.14,3.8,6),new pt({color:"#141a2a"}));T.position.set(d,M+1.65,g),this.skyline.add(T)}return y};for(let d=0;d<14;d++){const g=-52+d*8+(l()-.5)*3,_=5+l()*4,M=10+l()*18+(d===3||d===9?9:0);u(g,-46-l()*9,_,M,6,d+1,h[this.preset])}for(let d=0;d<11;d++){const g=-36+d*7.3+(l()-.5)*2.5,_=4+l()*3.4,M=6+l()*11+(d===2||d===7?6:0);u(g,-27-l()*6,_,M,5,d+3,h[this.preset])}for(let d=0;d<12;d++){const g=-46+d*8.4+(l()-.5)*3;pg(vs,this.skyline,g,-21-l()*3,7+l()*3,3.2+l()*2.6,o[(d+2)%o.length])}this.totem=fg(vs),this.totem.position.set(5.9,-.2,-2.6),this.totem.rotation.y=.52,this.scene.add(this.totem),this.setPreset("day")}setPreset(e){this.preset=vi[e]?e:"day";const t=vi[this.preset],n=og[this.preset];this.sky.setMode(this.preset,"show"),this.scene.fog.color.set(t.showHorizon),this.scene.fog.near=24,this.scene.fog.far=this.preset==="night"?108:125,this.hemi.color.set(n.hemiSky),this.hemi.groundColor.set(n.hemiGround),this.hemi.intensity=n.hemi,this.key.color.set(n.key),this.key.intensity=n.keyI,this.rim.color.set(n.rim),this.rim.intensity=n.rimI,this.rim.position.set(...n.rimPos),this.fill.color.set(n.fill),this.fill.intensity=n.fillI,this.scene.environmentIntensity=n.env,this.exposure=n.exposure,this.rimMat.emissiveIntensity=.3+n.pool*.6,this.rimMat.color.set(t.showAccent==="#ff9d5c"?"#FFB15E":"#FFC83D"),this.rimMat.emissive.set(this.rimMat.color),this.underRim.material.color.set(this.rimMat.color),this.poolMat.opacity=.25+n.pool*.45,this.poolMat.color.set(this.preset==="night"?"#705CFF":"#FFB64D")}setSize(e,t){this.width=e,this.height=t,this.camera.aspect=e/t,this.updateCamera()}updateCamera(){const e=this.width,t=this.height,n=e<960,s=this.currentBuilt?this.currentBuilt.dimensions.length:11.8,r=this.camera;if(n){const a=e/t,c=32,o=Math.tan(c*Math.PI/180/2),h=(s*.98+4.6)/(2*o*a)*1.02,u=new O(.55,.3,1).normalize();r.fov=c,r.position.copy(u.multiplyScalar(h));const g=Math.min(t*.46,420)+82,_=60,M=_+Math.max(80,t-g-_)/2,f=(t/2-M)/t,p=2*h*o,v=1.8-f*p;this.lookTarget=new O(0,v,0),this.camDist=h}else{const a=.72+(s-6)/28,o=e/t<1.5?1.08:1;r.fov=31,r.position.set(13.6*a*o,2.5*a+1.2,18.8*a*o),this.lookTarget=new O(-2.9*o,1.18*a+.25,0),this.camDist=r.position.length()}r.updateProjectionMatrix(),r.lookAt(this.lookTarget)}setBus(e){this.currentBuilt&&this.busSlot.remove(this.currentBuilt.group),this.currentBuilt=e,this.busSlot.add(e.group);const t=e.dimensions.length;this.padScale=Math.max(1,(t/2+.95)/5.05),this.padGroup.scale.set(1,1,this.padScale),this.pool.scale.set(1,1,this.padScale),this.pop=0,this.rotationOffset=0,this.dragVelocity=0,this.updateCamera()}setActive(e){this.locked=!e,e&&(this.pop=Math.min(this.pop,.35))}beginDrag(){this.dragging=!0,this.dragVelocity=0}dragBy(e){const t=e*.0072;this.rotationOffset+=t,this.dragVelocity=t*55}endDrag(){this.dragging=!1}update(e,t){this.clock+=e,this.dragging?this.dragVelocity*=Math.exp(-e*12):(this.rotationOffset+=this.dragVelocity*e,this.dragVelocity*=Math.exp(-e*3.4),this.rotationOffset*=Math.exp(-e*.35));const n=t?Math.sin(this.clock*.34)*.34:0,s=this.baseAngle+n+this.rotationOffset;this.stage.rotation.y=s,this.pop=Math.min(1,this.pop+e*3.4);const r=1-(1-this.pop)**3;if(this.busSlot.position.y=.025+(1-r)*.45,this.busSlot.scale.setScalar(.95+r*.05),this.currentBuilt)for(const a of this.currentBuilt.wheels)a.front&&(a.pivot.rotation.y=.16);this.sky.update(e,this.camera.position),this.underRim.material.opacity=.38+Math.sin(this.clock*1.6)*.1}render(){this.renderer.render(this.scene,this.camera)}}class dg extends $a{constructor(){super();const e=new Ue,t=(s,r,a,c,o,l,h,u)=>{const d=new Dt(e,new pt({color:new We(s).multiplyScalar(r),side:Ut}));d.position.set(a,c,o),d.scale.set(l,h,u),this.add(d)};t("#dbe9ff",5.5,0,12,0,22,.2,22),t("#fff0d8",7,10,5,8,.2,10,12),t("#ffcf9a",3.2,8,2,-10,.2,8,10),t("#7f9dff",4.5,-10,4,-7,.2,9,12),t("#ffffff",3,-9,3,9,.2,7,10),t("#ffd28a",2.2,0,-9,0,22,.2,22);const n=new Dt(new tn(9,.35,8,32),new pt({color:new We("#ffe0b0").multiplyScalar(4)}));n.rotation.x=Math.PI/2,this.add(n)}}function pg(i,e,t,n,s,r,a){const c=new i.Mesh(new i.BoxGeometry(s,r,4),new i.MeshBasicMaterial({color:a.crown}));c.position.set(t,r/2-.25,n),e.add(c)}const Yn=[-300,-180,-60,60,180,300],Na=[-240,-120,0,120,240],mg=.28,qn={x:-25,z:56.5,yaw:-Math.PI/2},Ht=[{name:"Центральний вокзал",hint:"Площа перед вокзалом",x:-90,z:56.5,yaw:-Math.PI/2},{name:"Ботанічний сад",hint:"Оранжерея та ставок",x:-296.5,z:-60,yaw:Math.PI},{name:"Південний ринок",hint:"Торгові ряди",x:-120,z:-296.5,yaw:Math.PI/2},{name:"Медіацентр",hint:"Скляні вежі",x:296.5,z:-120,yaw:0},{name:"Східний парк",hint:"Колесо огляду",x:296.5,z:120,yaw:0},{name:"Північна брама",hint:"Бульвар і арки",x:60,z:296.5,yaw:-Math.PI/2},{name:"Парк Перемоги",hint:"Фонтан і алеї",x:-56.5,z:120,yaw:Math.PI}],Js=[[-90,56.5],[-296.5,56.5],[-296.5,-60],[-296.5,-296.5],[-120,-296.5],[296.5,-296.5],[296.5,-120],[296.5,120],[296.5,296.5],[60,296.5],[-56.5,296.5],[-56.5,120],[-56.5,56.5]],Kc=[0,2,4,6,7,9,11];function mn(i){let e=i>>>0;return()=>(e=e*1664525+1013904223>>>0,e/4294967296)}function Fo(i,e){if(i===-1)return[[qn.x,qn.z],[Ht[0].x,Ht[0].z]];const t=Kc[i],n=Kc[e];return i<e?Js.slice(t,n+1):[...Js.slice(t),...Js.slice(0,n+1)]}function ff(){return[...Js,Js[0]]}function gg(i,e,t,n){return Math.max(.01,Math.min(i,e/2-.003,t/2-.003,n/2-.003))}function dt(i,e,t,n=.1,s=2){return new no(i,e,t,s,gg(n,i,e,t))}function q(i,e,t,n=0,s=0,r=0,a=!0,c=!0){const o=new Dt(e,t);return o.position.set(n,s,r),o.castShadow=a,o.receiveShadow=c,i.add(o),o}function gs(i,e,t,n,s,r=0,a=0){const c=new Ue(i,e,t),o=c.attributes.uv;for(let l=0;l<24;l++){const h=Math.floor(l/4);let u=o.getX(l),d=o.getY(l);h===0||h===1?o.setXY(l,u*t/n+r,d*e/s+a):h===4||h===5?o.setXY(l,u*i/n+r,d*e/s+a):o.setXY(l,u,d)}return o.needsUpdate=!0,c}function sn(i,e,t,{repeat:n=null,srgb:s=!0,aniso:r=8}={}){const a=document.createElement("canvas");a.width=i,a.height=e,t(a.getContext("2d"),i,e);const c=new gi(a);return s&&(c.colorSpace=Bt),c.anisotropy=r,n&&(c.wrapS=c.wrapT=Ci,c.repeat.set(n[0],n[1])),c.needsUpdate=!0,c}function _g(){return sn(512,512,(i,e,t)=>{i.fillStyle="#2b2f36",i.fillRect(0,0,e,t);const n=mn(77);for(let s=0;s<9e3;s++){const r=38+Math.floor(n()*30);i.fillStyle=`rgba(${r},${r+2},${r+6},${.15+n()*.35})`;const a=n()<.85?1.3:2.6;i.fillRect(n()*e,n()*t,a,a)}for(let s=0;s<16;s++){i.strokeStyle=`rgba(18,20,25,${.12+n()*.14})`,i.lineWidth=1+n()*2,i.beginPath();let r=n()*e,a=n()*t;i.moveTo(r,a);for(let c=0;c<5;c++)r+=(n()-.5)*60,a+=(n()-.5)*60,i.lineTo(r,a);i.stroke()}},{repeat:[20,20],aniso:8})}function vg(){return sn(256,256,(i,e,t)=>{i.fillStyle="#c2beb4",i.fillRect(0,0,e,t);const n=mn(15);for(let s=0;s<1600;s++)i.fillStyle=`rgba(${n()>.5?255:40},${n()>.5?250:42},${n()>.5?240:46},${n()*.07})`,i.fillRect(n()*e,n()*t,2,2);i.strokeStyle="rgba(70,68,64,0.28)",i.lineWidth=2;for(let s=0;s<=4;s++)i.beginPath(),i.moveTo(s*e/4,0),i.lineTo(s*e/4,t),i.stroke(),i.beginPath(),i.moveTo(0,s*t/4),i.lineTo(e,s*t/4),i.stroke()},{repeat:[22,22],aniso:8})}function Mg(){return sn(256,256,(i,e,t)=>{i.fillStyle="#6a9552",i.fillRect(0,0,e,t);const n=mn(31);for(let s=0;s<5200;s++){const r=n();i.fillStyle=r<.4?"rgba(50,92,46,0.35)":r<.8?"rgba(132,170,88,0.3)":"rgba(84,130,74,0.35)",i.fillRect(n()*e,n()*t,1.6,3+n()*2)}for(let s=0;s<26;s++)i.fillStyle="rgba(50,86,44,0.14)",i.beginPath(),i.ellipse(n()*e,n()*t,12+n()*25,7+n()*14,n()*3,0,6.3),i.fill()},{repeat:[6,6],aniso:4})}function No(i="#b9aa93",e="rgba(70,55,40,0.28)",t="#9e7d5f"){return sn(512,512,(n,s,r)=>{n.fillStyle=i,n.fillRect(0,0,s,r);const a=mn(9+i.length),c=8,o=s/c;for(let l=0;l<c;l++)for(let h=0;h<c;h++){const u=(a()-.5)*20;n.fillStyle=`rgba(${u>0?255:0},${u>0?250:0},${u>0?240:0},${Math.abs(u)/170})`,n.fillRect(l*o,h*o,o,o),(l+h)%5===0&&(n.fillStyle=t,n.globalAlpha=.18,n.fillRect(l*o+o*.3,h*o+o*.3,o*.4,o*.4),n.globalAlpha=1)}n.strokeStyle=e,n.lineWidth=2.5;for(let l=0;l<=c;l++)n.beginPath(),n.moveTo(l*o,0),n.lineTo(l*o,r),n.stroke(),n.beginPath(),n.moveTo(0,l*o),n.lineTo(s,l*o),n.stroke()},{repeat:[3,3],aniso:8})}function xg(){return sn(128,256,(i,e,t)=>{i.fillStyle="#d9cdb8",i.fillRect(0,0,e,t);const n=mn(4);for(let s=0;s<600;s++)i.fillStyle=`rgba(${n()>.5?255:80},${n()>.5?250:72},${n()>.5?240:60},0.08)`,i.fillRect(n()*e,n()*t,2,2);i.strokeStyle="rgba(110,90,70,0.3)",i.lineWidth=2;for(let s=0;s<8;s++)i.beginPath(),i.moveTo(0,s*t/8),i.lineTo(e,s*t/8),i.stroke()},{repeat:[1,6],aniso:4})}function Sg(){const i=[{key:"glass",wall:"#4c6d80",wall2:"#3b586c",winA:"#b9def2",winB:"#4d86ac",frame:"#2f4a5b",lit:.4,litWarm:.75,cols:4,rows:4,win:[.12,.14,.76,.72]},{key:"teal",wall:"#3d6a6c",wall2:"#2e5258",winA:"#9fd3d4",winB:"#315f6b",frame:"#254448",lit:.38,litWarm:.7,cols:4,rows:4,win:[.16,.16,.68,.66]},{key:"sand",wall:"#c8b89d",wall2:"#b5a386",winA:"#7ea4ba",winB:"#334c5e",frame:"#7f705d",lit:.44,litWarm:.85,cols:4,rows:4,win:[.2,.18,.6,.62]},{key:"brick",wall:"#a45f48",wall2:"#8a4c3a",winA:"#7d9fb2",winB:"#2c3f4e",frame:"#d7c8b2",lit:.45,litWarm:.9,cols:4,rows:4,win:[.22,.2,.56,.6]},{key:"dark",wall:"#3e444f",wall2:"#2f343e",winA:"#86b4cf",winB:"#24394a",frame:"#1d2129",lit:.34,litWarm:.55,cols:5,rows:4,win:[.18,.12,.64,.74]},{key:"cream",wall:"#d8d2c4",wall2:"#c4bcab",winA:"#86a9bd",winB:"#374e5f",frame:"#8f8677",lit:.42,litWarm:.88,cols:4,rows:4,win:[.2,.18,.6,.62]}],e=256,t={};for(const n of i){const s=sn(e,e,(a,c,o)=>{a.fillStyle=n.wall,a.fillRect(0,0,c,o);const l=a.createLinearGradient(0,0,0,o);l.addColorStop(0,"rgba(255,255,255,0.1)"),l.addColorStop(1,"rgba(0,0,0,0.13)"),a.fillStyle=l,a.fillRect(0,0,c,o);const h=c/n.cols,u=o/n.rows;if(n.key==="brick"){a.strokeStyle="rgba(50,25,18,0.25)",a.lineWidth=1;for(let d=0;d<32;d++)a.beginPath(),a.moveTo(0,d*8),a.lineTo(c,d*8),a.stroke()}else if(n.key==="dark"){a.fillStyle="rgba(255,255,255,0.045)";for(let d=0;d<n.cols;d++)a.fillRect(d*h+h*.04,0,2,o)}for(let d=0;d<n.rows;d++)for(let g=0;g<n.cols;g++){const _=g*h+h*n.win[0],M=d*u+u*n.win[1],f=h*n.win[2],p=u*n.win[3];n.key!=="glass"&&n.key!=="dark"&&(a.fillStyle=yg(n.wall2,.8),a.fillRect(_-3,M-3,f+6,p+6));const v=a.createLinearGradient(_,M,_+f,M+p);v.addColorStop(0,n.winA),v.addColorStop(.48,n.winB),v.addColorStop(1,n.winB),a.fillStyle=v,a.fillRect(_,M,f,p),a.save(),a.beginPath(),a.rect(_,M,f,p),a.clip(),a.fillStyle="rgba(255,255,255,0.2)",a.beginPath(),a.moveTo(_-6,M+p*.75),a.lineTo(_+f*.45,M-6),a.lineTo(_+f*.68,M-6),a.lineTo(_-6,M+p*1.08),a.closePath(),a.fill(),a.fillStyle="rgba(8,16,26,0.24)",a.fillRect(_,M+p*.52,f,2.5),(n.key==="glass"||n.key==="dark"||n.key==="teal")&&a.fillRect(_+f/2-1.2,M,2.4,p),a.restore(),(n.key==="brick"||n.key==="sand"||n.key==="cream")&&(a.fillStyle=n.frame,a.fillRect(_+f/2-1.5,M,3,p)),a.strokeStyle=n.frame,a.lineWidth=n.key==="glass"?3:2,a.strokeRect(_,M,f,p),(n.key==="sand"||n.key==="cream")&&(a.fillStyle=n.wall2,a.fillRect(_-4,M+p+2,f+8,4)),(d*3+g*5)%7===2&&(a.fillStyle="#8e949b",a.fillRect(_+f*.62,M+p+4,f*.28,8),a.fillStyle="#5a6068",a.fillRect(_+f*.64,M+p+6,f*.24,2))}a.fillStyle="rgba(0,0,0,0.12)";for(let d=0;d<=n.rows;d++)a.fillRect(0,d*u-1.5,c,3)}),r=sn(e,e,(a,c,o)=>{a.fillStyle="#000",a.fillRect(0,0,c,o);const l=mn(n.key.length*991+17),h=c/n.cols,u=o/n.rows;for(let d=0;d<n.rows;d++)for(let g=0;g<n.cols;g++){if(l()>n.lit)continue;const _=g*h+h*n.win[0],M=d*u+u*n.win[1],f=h*n.win[2],p=u*n.win[3],v=l()<n.litWarm,E=a.createLinearGradient(_,M,_,M+p);v?(E.addColorStop(0,"#ffe4ad"),E.addColorStop(.55,"#ffc56e"),E.addColorStop(1,"#e69a48")):(E.addColorStop(0,"#d8f1ff"),E.addColorStop(1,"#7fb4d8")),a.fillStyle=E,a.fillRect(_+2,M+2,f-4,p-4),a.fillStyle="rgba(40,24,14,0.35)",a.fillRect(_+2,M+2,f*.2,p-4),l()<.55&&a.fillRect(_+2,M+p*.62,f-4,p*.38),l()<.6&&(a.fillStyle="rgba(0,0,0,0.45)",a.fillRect(_+f/2-1.5,M,3,p)),a.fillStyle="rgba(0,0,0,0.5)",a.fillRect(_,M+p*.48,f,2.5)}});t[n.key]={key:n.key,material:new De({map:s,emissiveMap:r,emissive:"#ffffff",emissiveIntensity:0,roughness:n.key==="glass"?.45:.82,metalness:n.key==="glass"?.28:.06,envMapIntensity:.55}),map:s,emissiveMap:r}}return t}function yg(i,e){const t=parseInt(i.slice(1),16);return`rgba(${t>>16&255},${t>>8&255},${t&255},${e})`}function bg(){const i=[{wall:"#3a3f49",trim:"#f0b23e",trim2:"#e86252",sign:"#ffd88a",shop:["#ffe2a8","#ffc87a"],name:"КАВА · КНИГИ"},{wall:"#5a463c",trim:"#3d9b8f",trim2:"#f2c14e",sign:"#bff5ea",shop:["#fff0c4","#ffe0a3"],name:"МАРКЕТ · КВІТИ"},{wall:"#4b4e59",trim:"#d6504c",trim2:"#2f7fd4",sign:"#ffe3d0",shop:["#d8f0ff","#ffdfad"],name:"ПЕКАРНЯ · 16"}],e=[];for(let t=0;t<i.length;t++){const n=i[t],s=512,r=256,a=sn(s,r,o=>{o.fillStyle=n.wall,o.fillRect(0,0,s,r),o.fillStyle="#232831",o.fillRect(0,0,s,44);for(let h=0;h<2;h++){const u=h*256;o.fillStyle=h===0?"#f4efe4":"#1c2129",o.beginPath(),o.roundRect(u+26,8,204,28,6),o.fill(),o.fillStyle=h===0?"#232831":n.trim,o.font='800 17px "Manrope", Arial, sans-serif',o.textAlign="center",o.textBaseline="middle",o.fillText(h===0?n.name.split(" · ")[0]:n.name.split(" · ")[1],u+128,23);const d=h===0?164:188,g=u+(h===0?22:44),_=o.createLinearGradient(g,70,g+d,r-8);_.addColorStop(0,"#9fc3d9"),_.addColorStop(.4,"#48677d"),_.addColorStop(1,"#1c2c3b"),o.fillStyle=_,o.fillRect(g,72,d,r-86);for(let p=0;p<5;p++){o.fillStyle=`rgba(${20+p*18},${26+p*12},${34+p*9},0.55)`;const v=g+12+p*d/5;o.fillRect(v,146+p%2*16,d/5-12,80)}o.fillStyle="rgba(255,255,255,0.22)",o.beginPath(),o.moveTo(g,160),o.lineTo(g+70,72),o.lineTo(g+114,72),o.lineTo(g,194),o.closePath(),o.fill(),o.fillStyle=n.wall,o.fillRect(g+d/2-4,72,8,r-86),h===1&&(o.fillRect(g+44,72,7,r-86),o.fillStyle="#1b2027",o.fillRect(g+106,104,6,46));const f=Math.floor(d/34);for(let p=0;p<f;p++)o.fillStyle=p%2?n.trim:"#f2ede4",o.fillRect(g+p*(d/f),56,d/f,32);o.fillStyle="rgba(0,0,0,0.25)",o.fillRect(g,88,d,6),h===0?(o.fillStyle="#1c2129",o.fillRect(u+198,92,44,r-92),o.fillStyle="#7ba6be",o.fillRect(u+203,100,34,112),o.fillStyle=n.trim,o.fillRect(u+230,152,5,26)):(o.fillStyle="#1c2129",o.fillRect(u+12,92,28,r-92),o.fillStyle="#7ba6be",o.fillRect(u+16,100,20,112)),o.fillStyle="#262b33",o.fillRect(u,r-12,256,12)}o.fillStyle=n.wall,o.fillRect(250,44,12,r-44),o.fillRect(0,44,8,r-44),o.fillRect(s-8,44,8,r-44);const l=o.createLinearGradient(0,44,0,r);l.addColorStop(0,"rgba(0,0,0,0.0)"),l.addColorStop(1,"rgba(0,0,0,0.25)"),o.fillStyle=l,o.fillRect(0,44,s,r-44),o.fillStyle=n.trim2,o.fillRect(0,43,s,4)},{aniso:8}),c=sn(s,r,o=>{o.fillStyle="#000",o.fillRect(0,0,s,r);for(let l=0;l<2;l++){const h=l*256,u=l===0?164:188,d=h+(l===0?22:44),g=o.createLinearGradient(d,72,d,r-14);g.addColorStop(0,n.shop[0]),g.addColorStop(1,n.shop[1]),o.fillStyle=g,o.globalAlpha=.82,o.fillRect(d+3,74,u-6,r-92),o.globalAlpha=1,o.fillStyle="rgba(0,0,0,0.6)",o.fillRect(d+u/2-4,72,8,r-86),o.fillStyle=n.sign,o.globalAlpha=.85,o.beginPath(),o.roundRect(h+26,8,204,28,6),o.fill(),o.globalAlpha=1,o.fillStyle="rgba(0,0,0,0.35)",o.font='800 17px "Manrope", Arial, sans-serif',o.textAlign="center",o.textBaseline="middle",o.fillText(l===0?n.name.split(" · ")[0]:n.name.split(" · ")[1],h+128,23)}});e.push(new De({map:a,emissiveMap:c,emissive:"#ffffff",emissiveIntensity:0,roughness:.68,metalness:.08,envMapIntensity:.6}))}return e}function Hs({w:i=1024,h:e=192,bg:t="#11151b",fg:n="#ffffff",accent:s="#FFC83D",lines:r=[],radius:a=34,border:c=null,stripe:o=!1,font:l="Unbounded"}){return sn(i,e,h=>{h.clearRect(0,0,i,e),t!=="transparent"&&(h.fillStyle=t,h.beginPath(),h.roundRect(0,0,i,e,a),h.fill()),o&&(h.save(),h.beginPath(),h.roundRect(0,0,i,e,a),h.clip(),h.fillStyle=s,h.fillRect(0,0,20,e),h.fillRect(i-20,0,20,e),h.restore()),c&&(h.strokeStyle=c,h.lineWidth=8,h.beginPath(),h.roundRect(4,4,i-8,e-8,a),h.stroke()),h.textAlign="center",h.textBaseline="middle";for(const u of r){if(h.fillStyle=u.color||n,h.font=`${u.weight||800} ${u.size||62}px "${u.font||l}", "Arial", sans-serif`,u.shadow?(h.shadowColor=u.shadow,h.shadowBlur=16):h.shadowBlur=0,u.spacing)try{h.letterSpacing=u.spacing}catch{}h.fillText(u.text,u.x??i/2,u.y??e/2)}h.shadowBlur=0},{aniso:8})}function wg(){return sn(256,384,(i,e,t)=>{i.fillStyle="#FFC83D",i.fillRect(0,0,e,t),i.fillStyle="#101318",i.font='900 98px "Unbounded", Arial, sans-serif',i.textAlign="left",i.textBaseline="alphabetic",i.fillText("16",20,112),i.font='800 22px "Unbounded", Arial, sans-serif',i.fillText("МАРШРУТ",22,148),i.fillStyle="#101318",i.beginPath(),i.roundRect(22,176,212,96,22),i.fill(),i.fillStyle="#FFC83D";for(let n=0;n<4;n++)i.fillRect(40+n*46,194,34,32);i.fillStyle="#101318",i.beginPath(),i.arc(66,274,20,0,6.3),i.arc(190,274,20,0,6.3),i.fill(),i.fillStyle="#101318",i.beginPath(),i.arc(66,274,9,0,6.3),i.arc(190,274,9,0,6.3),i.fill(),i.fillStyle="#101318",i.font='800 25px "Unbounded", Arial, sans-serif',i.fillText("УСЕ МІСТО",22,328),i.fillText("ЗА ОДИН КВИТОК",22,360)})}function Eg(){return sn(256,640,(i,e,t)=>{i.clearRect(0,0,e,t),i.strokeStyle="#FFC83D",i.lineWidth=12,i.beginPath(),i.roundRect(14,14,e-28,t-28,42),i.stroke(),i.setLineDash([26,20]),i.lineWidth=6,i.beginPath(),i.roundRect(32,32,e-64,t-64,30),i.stroke(),i.setLineDash([]),i.save(),i.translate(e/2,t/2),i.rotate(-Math.PI/2),i.fillStyle="#FFC83D",i.font='900 92px "Unbounded", Arial, sans-serif',i.textAlign="center",i.textBaseline="middle",i.fillText("АВТОБУС",0,-2),i.restore(),i.fillStyle="#FFC83D",i.font='900 88px "Unbounded", Arial, sans-serif',i.textAlign="center",i.textBaseline="middle",i.fillText("16",e/2,74),i.fillText("16",e/2,t-74)})}function Tg(){return sn(256,256,(i,e,t)=>{i.clearRect(0,0,e,t),i.fillStyle="#FFC83D",i.beginPath(),i.roundRect(8,8,240,240,46),i.fill(),i.strokeStyle="#11151b",i.lineWidth=10,i.beginPath(),i.roundRect(14,14,228,228,42),i.stroke(),i.fillStyle="#11151b",i.font='900 124px "Unbounded", Arial, sans-serif',i.textAlign="center",i.textBaseline="middle",i.fillText("16",128,112),i.fillStyle="#11151b",i.beginPath(),i.roundRect(72,184,112,30,9),i.fill(),i.fillStyle="#FFC83D",i.fillRect(84,190,26,12),i.fillRect(116,190,26,12),i.fillRect(148,190,24,12),i.fillStyle="#11151b",i.beginPath(),i.arc(96,216,8,0,6.3),i.arc(160,216,8,0,6.3),i.fill()})}function Ag(){return sn(256,256,(i,e,t)=>{i.clearRect(0,0,e,t),i.fillStyle="#f7f1e3",i.beginPath(),i.arc(128,128,122,0,6.3),i.fill(),i.strokeStyle="#20242c",i.lineWidth=12,i.beginPath(),i.arc(128,128,118,0,6.3),i.stroke(),i.fillStyle="#20242c";for(let s=0;s<12;s++){const r=s/12*Math.PI*2;i.save(),i.translate(128+Math.cos(r)*94,128+Math.sin(r)*94),i.rotate(r),i.fillRect(s%3===0?-4:-2,-13,s%3===0?8:4,26),i.restore()}const n=(s,r,a,c)=>{i.save(),i.translate(128,128),i.rotate(s),i.strokeStyle=c,i.lineWidth=a,i.lineCap="round",i.beginPath(),i.moveTo(0,14),i.lineTo(0,-r),i.stroke(),i.restore()};n(-Math.PI*.25,58,11,"#20242c"),n(Math.PI*.56,84,8,"#20242c"),n(-Math.PI*.82,98,4,"#D24B3F"),i.fillStyle="#FFC83D",i.beginPath(),i.arc(128,128,11,0,6.3),i.fill()},{aniso:8})}function zr(i,e,t=8){return sn(256,64,(n,s,r)=>{for(let a=0;a<t*2;a++)n.fillStyle=a%2?e:i,n.fillRect(a*s/(t*2),0,s/(t*2)+1,r);n.fillStyle="rgba(0,0,0,0.1)",n.fillRect(0,r-10,s,10)},{repeat:[2,1],aniso:4})}class Rg{constructor(e,t,n={}){this.scene=e,this.renderer=t,this.quality=n.quality||"high",this.colliders=[],this.walkAreas=[],this.litMaterials=[],this.blocks=[],this.animated=[],this.stopObjects=[],this.treeSpots=[],this.benches=[],this.flowerBeds=[],this.flagPoles=[],this.extraProps=[],this.preset="day",this.sunDir=new O(.4,.7,-.5).normalize(),this.focus=new O,this.time=0,this.markerIndex=-1,this.tex={asphalt:_g(),sidewalk:vg(),grass:Mg(),path:xg(),plazaStation:No("#b8aa93","rgba(84,68,48,0.32)","#a17e5d"),plazaMarket:No("#a99a86","rgba(64,50,40,0.32)","#b5654a"),parkPlaza:No("#cdbb9e","rgba(95,78,54,0.3)","#b99a73"),shelterPoster:wg(),stopZone:Eg(),stopFlag:Tg(),clock:Ag()},this.facades=Sg(),this.storefronts=bg();for(const r of Object.values(this.facades))this.litMaterials.push({mat:r.material,mul:1});for(const r of this.storefronts)this.litMaterials.push({mat:r,mul:1.55});this.mats={road:new De({map:this.tex.asphalt,color:"#ffffff",roughness:.93,metalness:.02}),sidewalk:new De({map:this.tex.sidewalk,color:"#ffffff",roughness:.9,metalness:0}),innerUrban:new De({color:"#8c8880",roughness:.92}),grass:new De({map:this.tex.grass,color:"#ffffff",roughness:.95}),path:new De({map:this.tex.path,color:"#ffffff",roughness:.88}),roof:new De({color:"#4b515b",roughness:.86,metalness:.15}),roofDark:new De({color:"#252b34",roughness:.8,metalness:.25}),metal:new De({color:"#20252d",roughness:.42,metalness:.75}),steel:new De({color:"#cfd6de",roughness:.32,metalness:.82,envMapIntensity:1}),white:new De({color:"#e9e6dc",roughness:.7}),cream:new De({color:"#e6dcc8",roughness:.72}),stone:new De({color:"#c8b89f",roughness:.82}),glass:new ui({color:"#173044",roughness:.08,metalness:.55,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:1.45,transparent:!0,opacity:.82}),glassOpaque:new ui({color:"#11283b",roughness:.07,metalness:.55,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:1.45}),greenhouse:new ui({color:"#bfe8e3",roughness:.1,metalness:.2,clearcoat:1,transparent:!0,opacity:.38,side:Ut,envMapIntensity:1.2}),water:new ui({color:"#2b8aa5",roughness:.06,metalness:.4,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:1.4,transparent:!0,opacity:.9}),wood:new De({color:"#9b6b43",roughness:.78}),woodLight:new De({color:"#c69a68",roughness:.75}),laneWhite:new De({color:"#e9e5d8",roughness:.75}),laneYellow:new De({color:"#f5bf38",roughness:.7,emissive:"#3a2800",emissiveIntensity:.15})},this.lampMat=new De({color:"#fff3d4",emissive:"#ffd28a",emissiveIntensity:.2,roughness:.35}),this.lampGlowMat=new pt({map:this._makeGlowTexture(),color:"#ffca7a",transparent:!0,opacity:0,blending:Li,depthWrite:!1,toneMapped:!1}),this.beaconMat=new pt({color:"#FFC83D",transparent:!0,opacity:.9,toneMapped:!1,depthWrite:!1}),this.sky=new hf(1600),this.scene.add(this.sky.group),this.scene.fog=new rr("#bcd9f2",170,700),this.hemi=new Rl("#d6ecff","#8d8576",1),this.scene.add(this.hemi),this.sun=new Da("#fff0d2",3),this.sun.castShadow=!0;const s=this.quality==="low"?1024:2048;this.sun.shadow.mapSize.set(s,s),this.sun.shadow.camera.left=-95,this.sun.shadow.camera.right=95,this.sun.shadow.camera.top=95,this.sun.shadow.camera.bottom=-95,this.sun.shadow.camera.near=1,this.sun.shadow.camera.far=380,this.sun.shadow.bias=-4e-4,this.sun.shadow.normalBias=.09,this.scene.add(this.sun),this.scene.add(this.sun.target),this.buildGroundAndRoads(),this.buildBlocks(),this.buildStops(),this.buildOuterTreeLine(),this.buildStreetFurniture(),this.buildParkedCars(),this.buildRouteVisuals(),this.headlights=[],this.applyPreset("day")}_makeGlowTexture(){const e=document.createElement("canvas");e.width=128,e.height=128;const t=e.getContext("2d"),n=t.createRadialGradient(64,64,2,64,64,64);n.addColorStop(0,"rgba(255,236,196,1)"),n.addColorStop(.35,"rgba(255,196,110,0.55)"),n.addColorStop(1,"rgba(255,160,60,0)"),t.fillStyle=n,t.fillRect(0,0,128,128);const s=new gi(e);return s.colorSpace=Bt,s}_makeHeadlightTexture(){const e=document.createElement("canvas");e.width=128,e.height=128;const t=e.getContext("2d"),n=t.createRadialGradient(64,64,2,64,64,64);n.addColorStop(0,"rgba(255,250,232,1)"),n.addColorStop(.3,"rgba(255,232,180,0.6)"),n.addColorStop(1,"rgba(255,210,130,0)"),t.fillStyle=n,t.fillRect(0,0,128,128);const s=new gi(e);return s.colorSpace=Bt,s}_instanced(e,t,n,s=null,r=!1,a=!0){const c=new Oh(e,t,Math.max(1,n.length)),o=new Qe;for(let l=0;l<n.length;l++)n[l].isMatrix4?o.copy(n[l]):o.compose(n[l].p,n[l].q||new Fn,n[l].s||new O(1,1,1)),c.setMatrixAt(l,o),s&&c.setColorAt(l,s[l]);return c.count=n.length,c.castShadow=r,c.receiveShadow=a,c.instanceMatrix.needsUpdate=!0,s&&(c.instanceColor.needsUpdate=!0),c.computeBoundingSphere(),this.scene.add(c),c}_mat4(e,t,n,s=1,r=1,a=1,c=0,o=0,l=0){const h=new Fn().setFromEuler(new Bn(o,c,l,"YXZ"));return new Qe().compose(new O(e,t,n),h,new O(s,r,a))}buildGroundAndRoads(){const e=q(this.scene,new yt(840,840),this.mats.road,0,0,0,!1,!0);e.rotation.x=-Math.PI/2;const t=this.mats.grass;for(const o of[-1,1])q(this.scene,new Ue(840,.24,62),t,0,.1,o*348,!1,!0),q(this.scene,new Ue(62,.24,840),t,o*348,.1,0,!1,!0);const n=[],s=[],r=[];for(const o of Yn){for(let l=-345;l<=345;l+=7.2)Yn.some(h=>Math.abs(l-h)<20.5)||(n.push(this._mat4(o-7.1,.016,l)),n.push(this._mat4(o+7.1,.016,l)));for(let l=-345;l<=345;l+=7.2)Yn.some(h=>Math.abs(l-h)<20.5)||(n.push(this._mat4(l,.016,o-7.1,1,1,1,Math.PI/2)),n.push(this._mat4(l,.016,o+7.1,1,1,1,Math.PI/2)))}const a=[];let c=-346;for(const o of Yn)o-14.9>c&&a.push([c,o-14.9]),c=o+14.9;a.push([c,346]);for(const o of Yn)for(const[l,h]of a){const u=(l+h)/2,d=h-l;s.push(this._mat4(o-.22,.017,u,1,1,d)),s.push(this._mat4(o+.22,.017,u,1,1,d)),s.push(this._mat4(u,.017,o-.22,1,1,d,Math.PI/2)),s.push(this._mat4(u,.017,o+.22,1,1,d,Math.PI/2))}for(const o of Yn)for(const l of Yn){for(const h of[-17.3,17.3])for(let u=-10;u<=10;u++)r.push(this._mat4(o+u*1.22,.018,l+h));for(const h of[-17.3,17.3])for(let u=-10;u<=10;u++)r.push(this._mat4(o+h,.018,l+u*1.22,1,1,1,Math.PI/2))}this._instanced(new Ue(.15,.02,2.6),this.mats.laneWhite,n,null,!1,!1),this._instanced(new Ue(.15,.02,1),this.mats.laneYellow,s,null,!1,!1),this._instanced(new Ue(.62,.02,3.1),this.mats.laneWhite,r,null,!1,!1)}buildBlocks(){for(let e=0;e<5;e++)for(let t=0;t<5;t++){const n=Na[t],s=Na[e];let r="urban";t===1&&e===2?r="station":t===0&&e===1?r="botanical":t===2&&e===3?r="victory":t===4&&e===3?r="eastpark":t===1&&e===0&&(r="market"),this.blocks.push({i:t,j:e,cx:n,cz:s,theme:r}),q(this.scene,new Ue(92,.24,92),this.mats.sidewalk,n,.12,s,!1,!0),r==="urban"?(q(this.scene,new Ue(88.4,.045,88.4),this.mats.innerUrban,n,.262,s,!1,!0),this.buildUrbanBlock(t,e,n,s)):this.buildSpecialBlock(r,t,e,n,s)}}buildUrbanBlock(e,t,n,s){const r=mn(e*131+t*977+42),a=Math.hypot(n,s),c=Math.max(0,1-a/380),o=e===2&&t===2,l=[126,86,76,66],h=[[-22,-22],[22,-22],[-22,22],[22,22]],u=[0,1,2,3].sort(()=>r()-.5);for(let d=0;d<4;d++){const g=u[d],[_,M]=h[g],f=26.5+r()*6.6,p=26.5+r()*6.6;let v;o?v=l[g]+(r()-.5)*8:(v=14+c*26+r()*(11+c*48),c>.56&&r()<.34&&(v+=12+r()*12),c<.35&&(v=15+r()*21)),v=Math.max(13,Math.round(v));let E;const y=r();c>.55?E=y<.3?"glass":y<.52?"teal":y<.72?"dark":y<.86?"cream":"sand":c>.3?E=y<.18?"glass":y<.34?"teal":y<.56?"sand":y<.76?"brick":y<.9?"cream":"dark":E=y<.36?"brick":y<.64?"sand":y<.84?"cream":y<.93?"teal":"dark";const T=Math.floor(r()*this.storefronts.length);this.addBuilding(n+_,s+M,f,p,v,E,T,r,o&&g===0)}}addBuilding(e,t,n,s,r,a,c,o,l=!1){const h=mg+.004,u=this.facades[a].material,d=this.storefronts[c],g=4.9,_=n+1.5,M=s+1.5;q(this.scene,gs(_,g,M,8,g,o()*2,0),d,e,h+g/2,t,!0,!0),q(this.scene,new Ue(_+.5,.3,M+.5),this.mats.roofDark,e,h+g+.08,t,!0,!0),q(this.scene,new Ue(_*.96,.06,M*.96),new pt({color:"#ffd58a",toneMapped:!1}),e,h+g-.04,t,!1,!1).visible=!1;let f=h+g+.25;const p=Math.max(3.5,r-g-.25),v=Math.floor(o()*4)*.25,E=Math.floor(o()*4)*.25;if(r>44){const y=l?.86:.8+o()*.06,T=p*y,w=p-T;q(this.scene,gs(n,T,s,13.6,13.2,v,E),u,e,f+T/2,t,!0,!0);const m=n*(.68+o()*.08),x=s*(.68+o()*.08);if(q(this.scene,gs(m,w,x,13.6,13.2,v+.5,E+.5),u,e,f+T+w/2,t,!0,!0),f+=T+w,q(this.scene,new Ue(m+.5,.4,x+.5),this.mats.roofDark,e,f+.1,t,!0,!0),q(this.scene,dt(m*.42,2.1,x*.42,.25,2),this.mats.roof,e-m*.1,f+1.35,t-x*.08,!0,!0),q(this.scene,new lt(.85,.85,1.7,12),this.mats.steel,e+m*.22,f+1.15,t+x*.16,!0,!0),r>62){const C=l?15:6+o()*7;q(this.scene,new lt(.1,.22,C,8),this.mats.steel,e,f+2.2+C/2,t,!0,!1);const A=new pt({color:"#ff4040",toneMapped:!1}),L=q(this.scene,new fn(.32,10,8),A,e,f+2.2+C,t,!1,!1);this.animated.push({type:"beacon",mesh:L,phase:o()*6})}}else{q(this.scene,gs(n,p,s,13.6,13.2,v,E),u,e,f+p/2,t,!0,!0),f+=p,q(this.scene,new Ue(n+.45,.34,s+.45),this.mats.roof,e,f+.08,t,!0,!0);const y=2+Math.floor(o()*2);for(let T=0;T<y;T++){const w=(o()-.5)*n*.5,m=(o()-.5)*s*.5;o()<.55?q(this.scene,dt(1.6+o()*1.6,.9+o()*.5,1.3+o()*1.3,.16,2),this.mats.roof,e+w,f+.6,t+m,!0,!0):q(this.scene,new lt(.65,.65,1.5,12),this.mats.roofDark,e+w,f+.8,t+m,!0,!0)}}return this.colliders.push({type:"building",minX:e-_/2-.12,maxX:e+_/2+.12,minZ:t-M/2-.12,maxZ:t+M/2+.12,h:f}),{cx:e,cz:t,pW:_,pD:M}}buildSpecialBlock(e,t,n,s,r){this._innerSlab(s,r,e==="station"?this.tex.plazaStation:e==="market"?this.tex.plazaMarket:this.tex.grass,e==="station"||e==="market"),e==="station"?this.buildStation(s,r):e==="botanical"?this.buildBotanical(s,r):e==="victory"?this.buildVictoryPark(s,r):e==="eastpark"?this.buildEastPark(s,r):e==="market"&&this.buildMarket(s,r)}_innerSlab(e,t,n,s=!1,r=88.4){const a=new De({map:n,roughness:.86,metalness:.02});a.map=n.clone(),a.map.wrapS=a.map.wrapT=Ci,a.map.repeat.set(s?3:4.5,s?3:4.5),a.map.anisotropy=8,a.map.needsUpdate=!0,q(this.scene,new Ue(r,.045,r),a,e,.262,t,!1,!0)}_addTree(e,t,n=1,s=.3,r=null){this.treeSpots.push({x:e,z:t,s:n,y:s,tone:r??Math.random()})}_addBench(e,t,n=0,s=.3){this.benches.push({x:e,z:t,ry:n,y:s})}_addFlowerBed(e,t,n,s,r=0,a=.3,c=0){this.flowerBeds.push({x:e,z:t,w:n,d:s,ry:r,y:a,palette:c})}_path(e,t,n,s,r=.294){return q(this.scene,new Ue(n,.035,s),this.mats.path,e,r,t,!1,!0)}_addPond(e,t,n,s,r=.292){const a=q(this.scene,new Ln(1,56),this.mats.water,e,r,t,!1,!0);a.rotation.x=-Math.PI/2,a.scale.set(n,s,1);const c=q(this.scene,new tn(1,.075,8,64),this.mats.stone,e,r+.01,t,!1,!0);c.rotation.x=Math.PI/2,c.scale.set(n,s,1);const o=new De({color:"#4d8c56",roughness:.7}),l=mn(Math.floor(e*3+t*7));for(let h=0;h<7;h++){const u=l()*Math.PI*2,d=.2+l()*.45,g=q(this.scene,new Ln(.35+l()*.25,10,.3,5.4),o,e+Math.cos(u)*n*d,r+.012,t+Math.sin(u)*s*d,!1,!1);g.rotation.x=-Math.PI/2,g.rotation.z=l()*5}this.colliders.push({type:"pond",minX:e-n*.82,maxX:e+n*.82,minZ:t-s*.82,maxZ:t+s*.82,h:.3})}buildStation(e,t){const s=e-16,r=t-2,a=this.facades.cream.material;q(this.scene,new Ue(37,1,49),this.mats.stone,s,.286+.5,r,!0,!0),q(this.scene,gs(36,9.7,48,13.6,13.2,.2,.1),a,s,.286+.9+4.85,r,!0,!0),q(this.scene,new Ue(37.6,.55,49.6),this.mats.cream,s,.286+10.8,r,!0,!0),q(this.scene,dt(23,2.7,39,1.22,5),this.mats.glass,s,.286+11.9,r-2,!0,!1);for(let f=0;f<7;f++)q(this.scene,new Ue(23.4,.12,.28),this.mats.steel,s,.286+13.1,r-19+f*5.6,!1,!1);q(this.scene,dt(24.5,.4,1,.12,2),this.mats.metal,s,.286+11.1,r+18.7,!0,!0);const c=s,o=t+26.8,l=.286+29;q(this.scene,new Ue(11.6,1.3,9.2),this.mats.stone,c,.286+.65,o,!0,!0),q(this.scene,gs(10.4,28.4,7.8,13.6,13.2,.5,.25),a,c,.286+1.1+14.2,o,!0,!0),q(this.scene,new Ue(11.4,.55,8.8),this.mats.cream,c,.286+19.6,o,!0,!0),q(this.scene,new Ue(11.6,.7,9),this.mats.cream,c,l,o,!0,!0);const h=new pt({map:this.tex.clock,transparent:!0,toneMapped:!1}),u=q(this.scene,new lt(2.48,2.48,.16,40),this.mats.cream,c,.286+24.7,o+3.92,!1,!1);u.rotation.x=Math.PI/2,q(this.scene,new yt(4.7,4.7),h,c,.286+24.7,o+4.03,!1,!1),q(this.scene,new tn(2.52,.14,10,44),this.mats.metal,c,.286+24.7,o+4.06,!1,!1),q(this.scene,new Ue(7.4,2,5.6),this.mats.cream,c,l+1.1,o,!0,!0);const d=new De({color:"#2f5e60",roughness:.5,metalness:.5}),g=q(this.scene,new ir(6.4,6.6,4),d,c,l+5.2,o,!0,!0);g.rotation.y=Math.PI/4,q(this.scene,new lt(.05,.12,2.6,8),this.mats.steel,c,l+9.6,o,!0,!1),q(this.scene,new fn(.28,12,10),this.mats.laneYellow,c,l+11,o,!1,!1);const _=Hs({w:1024,h:128,bg:"#11151c",border:"#FFC83D",radius:16,lines:[{text:"ЦЕНТРАЛЬНИЙ ВОКЗАЛ",size:64,color:"#FFD15C",weight:900,y:68}]});q(this.scene,new Ue(19.4,2.5,.3),this.mats.roofDark,c,.286+15.1,o+3.92,!0,!0);const M=new pt({map:_,toneMapped:!1});q(this.scene,new yt(18.8,2.3),M,c,.286+15.1,o+4.09,!1,!1),q(this.scene,dt(7.8,4.1,.22,.12,2),this.mats.roofDark,c,.286+2.1,o+3.9,!0,!0);for(let f=-2;f<=2;f++)q(this.scene,dt(1.32,3.5,.08,.06,2),this.mats.glassOpaque,c+f*1.46,.286+2.02,o+4.02,!1,!0),q(this.scene,new Ue(.05,.55,.06),this.mats.steel,c+f*1.46+(f<0?.5:.42),.286+1.95,o+4.09,!1,!1);q(this.scene,dt(22,.34,6.2,.14,3),this.mats.metal,c,.286+4.42,o+7,!0,!0),q(this.scene,new Ue(21.2,.08,5.4),new pt({color:"#ffd58a",toneMapped:!1}),c,.286+4.22,o+7,!1,!1);for(const f of[-9.6,-3.2,3.2,9.6])q(this.scene,new lt(.2,.24,4.26,12),this.mats.metal,c+f,.286+2.13,o+9.4,!0,!0);this.colliders.push({type:"building",minX:s-18.6,maxX:s+18.6,minZ:r-24.6,maxZ:r+24.6,h:.286+12}),this.colliders.push({type:"building",minX:c-5.9,maxX:c+5.9,minZ:o-4.6,maxZ:o+4.5,h:l+8}),this._addFlowerBed(e+27,t-24,8.5,2.4,0,.286,0),this._addFlowerBed(e+27,t+13.5,8.5,2.4,0,.286,1),this._addBench(e+25,t-9,Math.PI/2,.286),this._addBench(e+25,t+4,-Math.PI/2,.286),this._addBench(e+36,t+18,Math.PI,.286);for(const[f,p,v]of[[23,-34,1.1],[37,-16,.95],[38,30,1.05],[16,34,1],[30,33,.9],[-38,36,1],[-31,36,.9]])this._addTree(e+f,t+p,v,.286,.3+f*.01);for(const[f,p]of[[18,21],[21.5,21],[25,21]])this.flagPoles.push({x:e+f,z:t+p,y:.286,h:8.5,color:this.flagPoles.length%2===0?"#2f6fdb":"#ffcb3d"})}buildBotanical(e,t){this._path(e,t,3.6,86),this._path(e,t,86,3.6);const s=q(this.scene,new Ln(15,48),this.mats.path,e,.305,t,!1,!0);s.rotation.x=-Math.PI/2;const r=e-21,a=t-21;q(this.scene,new lt(10.8,11.2,2.3,32),this.mats.stone,r,.286+1.15,a,!0,!0),q(this.scene,new fn(10.2,32,16,0,Math.PI*2,0,Math.PI/2),this.mats.greenhouse,r,.286+2.3,a,!1,!1);for(let u=0;u<8;u++){const d=q(this.scene,new tn(10.25,.075,6,36,Math.PI),this.mats.steel,r,2.586,a,!1,!1);d.rotation.y=u*Math.PI/8}const c=q(this.scene,new tn(10.3,.1,6,48),this.mats.steel,r,.286+4.6,a,!1,!1);c.rotation.x=Math.PI/2,q(this.scene,new fn(.55,12,10),this.mats.laneYellow,r,.286+12.65,a,!1,!1);const o=new De({color:"#357a48",roughness:.85}),l=mn(88);for(let u=0;u<9;u++){const d=l()*Math.PI*2,g=l()*6.5;q(this.scene,new ys(1+l()*1.2,1),o,r+Math.cos(d)*g,.286+3.3+l()*1.8,a+Math.sin(d)*g,!1,!1)}this.colliders.push({type:"building",minX:r-10.9,maxX:r+10.9,minZ:a-10.9,maxZ:a+10.9,h:.286+12}),this._addPond(e-22,t+22,13.5,9.5);for(let u=0;u<3;u++)for(let d=0;d<3;d++)u===1&&d===1||this._addFlowerBed(e+14+u*8.2,t+13+d*8.2,6,2.3,(u+d)%2?Math.PI/2:0,.286,(u*3+d)%4);this._addFlowerBed(e+22.2,t+22.2,4.4,4.4,0,.286,2),this._path(e+21,t-8,3,26),this._addBench(e+7,t-23,Math.PI/2,.286),this._addBench(e+10,t+28,-Math.PI/2,.286),this._addBench(e-8,t+9,Math.PI,.286),this._addBench(e-8,t-9,0,.286),[[-36,4],[-32,36],[-36,16],[10,-34],[18,-32],[34,-36],[35,-15],[37,6],[34,34],[24,37],[10,37],[37,20],[-10,-12],[-14,-5],[9,-9],[28,-22]].forEach(([u,d],g)=>this._addTree(e+u,t+d,.9+g%4*.08,.286,.25+g*.05))}buildVictoryPark(e,t){const s=q(this.scene,new Ln(16,56),new De({map:this.tex.parkPlaza.clone(),roughness:.88}),e,.306,t,!1,!0);s.material.map.wrapS=s.material.map.wrapT=Ci,s.material.map.repeat.set(2.2,2.2),s.material.map.needsUpdate=!0,s.rotation.x=-Math.PI/2,this._path(e,t,4.2,86,.3),this._path(e,t,86,4.2,.3),this._path(e+20,t+20,3,34,.299).rotation.y=Math.PI/4,this._path(e-20,t-20,3,34,.299).rotation.y=Math.PI/4;const r=e,a=t;q(this.scene,new lt(7.4,7.8,.75,48),this.mats.stone,r,.286+.375,a,!0,!0),q(this.scene,new lt(6.6,6.6,.22,48),this.mats.water,r,.286+.7,a,!1,!0);const c=q(this.scene,new tn(7.4,.22,10,56),this.mats.cream,r,.286+.78,a,!0,!0);c.rotation.x=Math.PI/2,q(this.scene,new lt(1,1.45,1.75,20),this.mats.stone,r,.286+1.2,a,!0,!0),q(this.scene,new lt(2.7,2.2,.34,32),this.mats.cream,r,.286+2.25,a,!0,!0),q(this.scene,new lt(2.35,2.35,.1,32),this.mats.water,r,.286+2.44,a,!1,!1),q(this.scene,new lt(.28,.5,1.2,14),this.mats.stone,r,.286+2.95,a,!0,!0),q(this.scene,new fn(.46,14,10),this.mats.laneYellow,r,.286+3.65,a,!1,!1);const o=new pt({color:"#d6f4ff",transparent:!0,opacity:.6,blending:Li,depthWrite:!1,toneMapped:!1});this.fountainJets=[];for(let u=0;u<8;u++){const d=u/8*Math.PI*2,g=q(this.scene,new lt(.035,.12,2.9,7),o,r+Math.cos(d)*1.05,.286+3.3,a+Math.sin(d)*1.05,!1,!1);g.rotation.z=Math.cos(d)*.52,g.rotation.x=-Math.sin(d)*.52,g.userData.base=g.position.clone(),g.userData.angle=d,this.fountainJets.push(g)}const l=q(this.scene,new lt(.04,.16,4.2,8),o,r,.286+5.9,a,!1,!1);this.fountainJets.push(l),l.userData.base=l.position.clone(),l.userData.center=!0,this.colliders.push({type:"building",minX:r-7.7,maxX:r+7.7,minZ:a-7.7,maxZ:a+7.7,h:.286+2.6});for(let u=0;u<4;u++){const d=Math.PI/4+u*Math.PI/2;this._addBench(r+Math.cos(d)*11.2,a+Math.sin(d)*11.2,-d+Math.PI/2,.286),this._addFlowerBed(r+Math.cos(d+.78)*11.6,a+Math.sin(d+.78)*11.6,5,1.8,-d-.78+Math.PI/2,.286,u%4)}this._addPond(e-22,t+22,12,8.2),[[-34,-34],[-26,-36],[-36,-22],[-14,-35],[-35,12],[-35,33],[35,-34],[25,-36],[36,-24],[12,-34],[34,-14],[35,35],[26,36],[37,22],[14,35],[36,12],[-10,34],[-28,38]].forEach(([u,d],g)=>this._addTree(e+u,t+d,.92+g%3*.1,.286,.2+g%5*.08)),this._parkArch(e-43.2,t,Math.PI/2,"ПАРК ПЕРЕМОГИ"),this._parkArch(e,t-43.2,0,"ПАРК ПЕРЕМОГИ")}_parkArch(e,t,n,s){const r=new Ot;r.position.set(e,.28,t),r.rotation.y=n,this.scene.add(r);for(const o of[-1,1])q(r,new Ue(.62,5.4,.62),this.mats.cream,o*5.6,2.7,0,!0,!0),q(r,new Ue(.9,.35,.9),this.mats.stone,o*5.6,.2,0,!0,!0),q(r,new fn(.42,12,10),this.mats.laneYellow,o*5.6,5.7,0,!0,!0);q(r,dt(13.2,1.4,.5,.16,2),this.mats.roofDark,0,5.25,0,!0,!0);const a=Hs({w:1024,h:112,bg:"transparent",lines:[{text:s,size:62,color:"#FFD15C",weight:900,y:62}]}),c=new pt({map:a,transparent:!0,toneMapped:!1});for(const o of[-1,1]){const l=q(r,new yt(12.4,1.35),c,0,5.25,o*.27,!1,!1);o===-1&&(l.rotation.y=Math.PI)}}buildEastPark(e,t){const s=e-5,r=t+3,a=19.6,c=15.6;this._path(e,t+3,90,4.4,.3),this._path(e-8,t,4.2,88,.299);const o=q(this.scene,new Ln(14.5,52),new De({map:this.tex.parkPlaza.clone(),roughness:.88}),s,.308,r,!1,!0);o.material.map.wrapS=o.material.map.wrapT=Ci,o.material.map.repeat.set(2,2),o.material.map.needsUpdate=!0,o.rotation.x=-Math.PI/2;const l=new Ot;l.position.set(s,.286,r),l.rotation.y=.66,this.scene.add(l);const h=new Ot;h.position.set(0,a,0),l.add(h);const u=new De({color:"#f3ead8",roughness:.35,metalness:.5,envMapIntensity:1}),d=new De({color:"#ffc83d",roughness:.4,metalness:.4,emissive:"#ffc83d",emissiveIntensity:.12});q(h,new tn(c,.28,10,80),u,0,0,0,!0,!1),q(h,new tn(c-1.25,.11,8,72),d,0,0,0,!1,!1),q(h,new tn(c*.42,.09,8,48),u,0,0,-0,!1,!1);for(let m=0;m<16;m++){const x=m/16*Math.PI*2,C=q(h,new lt(.075,.075,c-.4,6),m%2?u:d,Math.sin(x)*(c-.4)/2,Math.cos(x)*(c-.4)/2,0,m%2===0,!1);if(C.rotation.z=-x,m%4===0){const A=q(h,new lt(.05,.05,c*.63,5),u,0,0,.32,!1,!1),L=x+Math.PI/8;A.geometry.dispose(),A.geometry=new lt(.045,.045,2*c*Math.sin(Math.PI/16),5),A.position.set(Math.sin(L)*c*Math.cos(Math.PI/16),Math.cos(L)*c*Math.cos(Math.PI/16),0),A.rotation.z=-L+Math.PI/2}}const g=q(h,new lt(1.25,1.25,1.5,24),this.mats.metal,0,0,0,!0,!1);g.rotation.x=Math.PI/2;const _=q(h,new lt(.7,.7,1.7,20),d,0,0,0,!1,!1);_.rotation.x=Math.PI/2;const M=(m,x,C,A,L,U,P,k)=>{const z=new O(m,x,C),B=new O(A,L,U),G=new O().subVectors(B,z),Q=G.length(),$=q(l,new lt(P,P,Q,10),k,(m+A)/2,(x+L)/2,(C+U)/2,!0,!0);return $.quaternion.setFromUnitVectors(new O(0,1,0),G.normalize()),$};for(const m of[-1,1])for(const x of[-1,1])M(m*6.6,.35,x*2.4,0,a,x*.8,.34,this.mats.metal);M(-6,8.2,2.2,6,8.2,2.2,.16,this.mats.metal),M(-6,8.2,-2.2,6,8.2,-2.2,.16,this.mats.metal),q(l,dt(15.5,.55,8.5,.16,2),this.mats.stone,0,.28,.4,!0,!0),q(l,dt(11,.16,2.6,.06,2),this.mats.wood,0,.63,3.6,!0,!0),q(l,new Ue(15.8,.08,8.8),this.mats.laneYellow,0,.57,.4,!1,!1);const f=["#e8524a","#ffc83d","#2e86de","#39b980","#f28c28","#8e5bd9","#e85d9e","#22b8cf","#f5e9d0","#4f6bd8","#e8524a","#39b980"],p=[];for(let m=0;m<12;m++){const x=new Ot,C=f[m];q(x,dt(1.72,1.38,1.34,.34,3),new De({color:C,roughness:.42,metalness:.25,envMapIntensity:.8}),0,0,0,!0,!1),q(x,dt(1.78,.52,1.38,.2,2),this.mats.glassOpaque,0,.22,0,!1,!1),q(x,dt(1.92,.16,1.5,.07,2),this.mats.cream,0,.76,0,!0,!1),q(x,new Ue(.08,.9,.09),this.mats.metal,0,1.26,0,!1,!1),q(x,new lt(.09,.09,.42,8),this.mats.metal,0,1.62,0,!1,!1).rotation.z=Math.PI/2,l.add(x),p.push({group:x,phase:m/12*Math.PI*2})}this.ferris={root:l,wheel:h,gondolas:p,hubY:a,R:c,t:0},this.colliders.push({type:"building",minX:s-8.6,maxX:s+8.6,minZ:r-8.6,maxZ:r+8.6,h:4}),this._addPond(e-25,t+25,11.5,8);for(let m=0;m<4;m++)this._addFlowerBed(e+22,t-22+m*9.5,7.5,2.2,0,.286,(m+1)%4);for(let m=0;m<2;m++)this._addFlowerBed(e+35,t-14+m*16,7,2.2,Math.PI/2,.286,m);this._addBench(e+14,t-16,-Math.PI/2,.286),this._addBench(e+14,t+24,Math.PI/2,.286),this._addBench(e-11,t-20,0,.286),this._addBench(e-20,t+6,Math.PI,.286);const v=e+18,E=t-1.5,y=new Ot;y.position.set(v,.286,E),y.rotation.y=-.5,this.scene.add(y),q(y,dt(3.4,3.2,3,.2,3),this.mats.cream,0,1.6,0,!0,!0),q(y,dt(4,.28,3.6,.1,2),this.mats.roofDark,0,3.34,0,!0,!0),q(y,dt(2.6,1.3,.1,.08,2),this.mats.glassOpaque,0,2.1,1.52,!1,!1),q(y,dt(2.4,.24,.7,.08,2),this.mats.wood,0,1.15,1.8,!0,!0);const T=Hs({w:768,h:160,bg:"#11151c",border:"#FFC83D",radius:18,lines:[{text:"КОЛЕСО ОГЛЯДУ",size:54,color:"#FFD15C",weight:900,y:68},{text:"КВИТКИ · 16",size:34,color:"#ffffff",weight:700,y:122}]});q(y,new yt(3.6,.75),new pt({map:T,toneMapped:!1}),0,3.86,.6,!1,!1),this.colliders.push({type:"building",minX:v-2.2,maxX:v+2.2,minZ:E-2.2,maxZ:E+2.2,h:.286+3.6}),[[-36,-36],[-24,-37],[-37,-22],[36,-36],[24,-36],[37,-26],[-36,12],[-37,35],[36,36],[24,38],[38,30],[-14,37],[-30,33],[8,38]].forEach(([m,x],C)=>this._addTree(e+m,t+x,.92+C%4*.07,.286,.2+C%5*.07))}buildMarket(e,t){const s=new Ot;s.position.set(e+1,.286,t-32),this.scene.add(s);for(const p of[-1,1])q(s,dt(.75,6.8,.75,.1,2),this.mats.cream,p*9.2,3.4,0,!0,!0),q(s,dt(1.25,.45,1.25,.12,2),this.mats.stone,p*9.2,.22,0,!0,!0);q(s,dt(20.6,2.3,.55,.16,2),this.mats.roofDark,0,6.65,0,!0,!0);const r=Hs({w:1024,h:112,bg:"transparent",lines:[{text:"ПІВДЕННИЙ РИНОК",size:62,color:"#FFD15C",weight:900,y:62}]}),a=new pt({map:r,transparent:!0,toneMapped:!1});q(s,new yt(19.2,2),a,0,6.65,.29,!1,!1);const c=q(s,new yt(19.2,2),a,0,6.65,-.29,!1,!1);c.rotation.y=Math.PI;const o=["#e8524a","#ffc83d","#2e86de","#39b980","#f28c28","#8e5bd9"].map(p=>new pt({color:p,side:Ut,toneMapped:!1}));for(let p=0;p<21;p++){const v=-8.4+p*.84,E=5.42-Math.cos((p/20-.5)*Math.PI)*.34,y=new rn;y.setAttribute("position",new Rt([-.3,0,0,.3,0,0,0,-.68,0],3)),y.computeVertexNormals();const T=q(s,y,o[p%o.length],v,E,.31,!1,!1);T.rotation.z=(p%2?-1:1)*.06}q(s,new Ue(18.8,.035,.035),this.mats.metal,0,5.28,.31,!1,!1);const l=[new De({map:zr("#ffc83d","#f7f1e3",7),roughness:.8,side:Ut}),new De({map:zr("#d94a3f","#f7efe2",7),roughness:.8,side:Ut}),new De({map:zr("#2b9c92","#f5f0e6",7),roughness:.8,side:Ut}),new De({map:zr("#3f6fd8","#f5f0e6",7),roughness:.8,side:Ut})],h=[this.mats.wood,this.mats.woodLight,new De({color:"#80573c",roughness:.8})],u=["#d94a3f","#ffb627","#6fae48","#f08c3a","#8d58c9","#e3c35a","#e4547c"].map(p=>new De({color:p,roughness:.7}));[[-26,-13,Math.PI/2],[-26,0,Math.PI/2],[-26,13,Math.PI/2],[26,-13,-Math.PI/2],[26,0,-Math.PI/2],[26,13,-Math.PI/2],[-11,25,Math.PI],[0,25,Math.PI],[11,25,Math.PI]].forEach(([p,v,E],y)=>{const T=new Ot;T.position.set(e+p,.286,t+v),T.rotation.y=E,this.scene.add(T);const w=h[y%h.length];q(T,dt(4.5,1.05,1.85,.08,2),w,0,.56,0,!0,!0),q(T,new Ue(4.7,.16,2.05),this.mats.cream,0,1.12,0,!0,!0),q(T,new Ue(4.3,.82,.08),l[y%4],0,.52,.96,!1,!1);for(const A of[-1,1])for(const L of[-1,1])q(T,new Ue(.12,3.15,.12),this.mats.metal,A*2.1,1.58,L*.82,!0,!0);const m=q(T,new Ue(5.15,.09,2),l[y%4],0,3.32,.62,!0,!0);m.rotation.x=.24;const x=q(T,new Ue(5.15,.09,2),l[y%4],0,3.32,-.62,!0,!0);x.rotation.x=-.24,q(T,new Ue(5.15,.1,.14),this.mats.metal,0,3.56,0,!0,!0);for(let A=-2;A<=2;A++)q(T,new Ue(.96,.34,.05),l[y%4],A*1,2.89,1.5,!1,!1);const C=mn(300+y*17);for(let A=0;A<4;A++){const L=-1.55+A*1.03;u[Math.floor(C()*u.length)],q(T,dt(.82,.3,.72,.05,2),h[(y+A)%3],L,1.36,.16+A%2*.16,!0,!0);for(let U=0;U<5;U++){const P=.115+C()*.035;q(T,new fn(P,8,6),u[Math.floor(C()*u.length)],L-.28+U%3*.25,1.55+Math.floor(U/3)*.12,.02+Math.floor(U/3)*.18,!1,!1)}if(A===1&&y%2===0){const U=Math.floor(C()*u.length);q(T,dt(.82,.34,.72,.05,2),h[0],L,1.78,.18,!0,!0),q(T,new fn(.2,10,8),u[U],L,2.05,.18,!1,!1)}}q(T,dt(1.25,.42,.06,.05,2),this.mats.roofDark,1.35,2.55,1.46,!1,!1),q(T,new Ue(.9,.05,.04),this.mats.cream,1.35,2.6,1.5,!1,!1),q(T,new Ue(.62,.04,.04),this.mats.cream,1.28,2.48,1.5,!1,!1),this.colliders.push({type:"building",minX:e+p-(Math.abs(Math.sin(E))>.5?1.7:2.8),maxX:e+p+(Math.abs(Math.sin(E))>.5?1.7:2.8),minZ:t+v-(Math.abs(Math.sin(E))>.5?2.8:1.7),maxZ:t+v+(Math.abs(Math.sin(E))>.5?2.8:1.7),h:.286+3.5})});const g=e,_=t+5;q(this.scene,new lt(3.3,3.5,.55,28),this.mats.stone,g,.286+.27,_,!0,!0),this._addFlowerBed(g,_,5.4,5.4,0,.286+.5,4),q(this.scene,new Ue(.95,4.6,.95),this.mats.cream,g,.286+3,_,!0,!0),q(this.scene,new Ue(1.3,.3,1.3),this.mats.metal,g,.286+5.36,_,!0,!0),q(this.scene,new ir(.95,1.1,4),this.mats.roofDark,g,.286+6.05,_,!0,!0).rotation.y=Math.PI/4;for(let p=0;p<4;p++){const v=q(this.scene,new yt(1.1,1.1),new pt({map:this.tex.clock,transparent:!0,toneMapped:!1}),g+Math.sin(p*Math.PI/2)*.49,4.835999999999999,_+Math.cos(p*Math.PI/2)*.49,!1,!1);v.rotation.y=p*Math.PI/2}this.colliders.push({type:"building",minX:g-3.3,maxX:g+3.3,minZ:_-3.3,maxZ:_+3.3,h:.286+5.5});const M=[];for(const p of[-16,-2,12])for(let v=0;v<=22;v++){const E=v/22,y=e-24+E*48,T=t+p+Math.sin(E*Math.PI)*2.2,w=.286+5.75-Math.sin(E*Math.PI)*.9;M.push(this._mat4(y,w,T,.13,.13,.13))}const f=new pt({color:"#FFE3A1",toneMapped:!1});this._instanced(new fn(1,8,6),f,M,null,!1,!1);for(const p of[-16,-2,12])for(const v of[-1,1])q(this.scene,new lt(.08,.11,5.8,8),this.mats.metal,e+v*24,.286+2.9,t+p,!0,!0);this._addBench(e-15,t-27,0,.286),this._addBench(e+15,t-27,0,.286);for(const[p,v,E]of[[-39,-37,1],[39,-37,1],[-39,-20,.9],[39,-20,.9],[-39,20,.95],[39,20,.95],[-39,38,1],[39,38,1],[-14,38,.85],[14,38,.85]])this._addTree(e+p,t+v,E,.286,.3+p*.01)}buildStops(){const e=this.tex.shelterPoster,t=this.tex.stopFlag,n=new pt({map:e,toneMapped:!1}),s=new pt({map:t,transparent:!0,alphaTest:.1,toneMapped:!1}),r=new pt({map:this.tex.stopZone,transparent:!0,opacity:.72,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,toneMapped:!1}),a=this.mats.glass;Ht.forEach((c,o)=>{const l=new Ot;l.position.set(c.x,.286,c.z),l.rotation.y=c.yaw,this.scene.add(l);const h=q(l,new yt(2.8,12.5),r,0,-.256,0,!1,!1);h.rotation.x=-Math.PI/2,h.renderOrder=3,q(l,new Ue(.18,.035,9.5),this.mats.laneYellow,-10.72,.02,0,!1,!1);const u=-12.65;q(l,dt(2.05,.14,5.6,.065,2),this.mats.roofDark,u,2.76,0,!0,!0),q(l,dt(.24,.16,5.6,.055,2),this.mats.laneYellow,u+.98,2.79,0,!0,!0),q(l,new Ue(.1,.1,4.8),this.mats.metal,u-.8,2.67,0,!0,!0),q(l,new Ue(.1,.1,4.8),this.mats.metal,u-.8,.52,0,!0,!0),q(l,new Ue(.055,2.12,4.65),a,u-.92,1.6,0,!1,!1);for(const w of[-2.42,2.42])q(l,new lt(.06,.065,2.7,8),this.mats.metal,u+.78,1.35,w,!0,!0);q(l,dt(.54,.085,3.15,.035,2),this.mats.woodLight,u-.45,.62,-.35,!0,!0),q(l,dt(.075,.42,3.15,.03,2),this.mats.woodLight,u-.73,.93,-.35,!0,!0);for(const w of[-1.5,.8])q(l,new Ue(.46,.5,.09),this.mats.metal,u-.47,.33,w,!0,!0);q(l,dt(.13,1.72,1.18,.05,2),this.mats.roofDark,u-.9,1.62,1.55,!0,!0);const d=q(l,new yt(.92,1.38),n,u-.825,1.62,1.55,!1,!1);d.rotation.y=Math.PI/2,q(l,new lt(.055,.065,3.62,8),this.mats.metal,-10.82,1.81,4.28,!0,!0),q(l,dt(.76,.92,.13,.08,2),this.mats.roofDark,-10.82,3.35,4.28,!0,!0),q(l,new yt(.72,.86),s,-10.82,3.35,4.352,!1,!1);const g=q(l,new yt(.72,.86),s,-10.82,3.35,4.208,!1,!1);g.rotation.y=Math.PI;const _=Hs({w:768,h:96,bg:"#11151c",border:null,radius:12,lines:[{text:c.name.toUpperCase(),size:46,color:"#FFD15C",weight:800,y:52}]}),M=new pt({map:_,toneMapped:!1});q(l,new Ue(3.5,.44,.08),this.mats.roofDark,u+.1,2.52,-2.86,!0,!0);const f=q(l,new yt(3.32,.38),M,u+.1,2.52,-2.91,!1,!1);f.rotation.y=Math.PI,q(l,new yt(3.32,.38),M,u+.1,2.52,-2.81,!1,!1);const p={x:-Math.cos(c.yaw),z:Math.sin(c.yaw)},v=c.x+p.x*12.85,E=c.z+p.z*12.85,y=Math.abs(p.x)<.5?1.2:2.95,T=Math.abs(p.x)<.5?2.95:1.2;this.colliders.push({type:"shelter",minX:v-y,maxX:v+y,minZ:E-T,maxZ:E+T,h:3.1}),this.stopObjects.push({group:l,def:c,index:o})})}buildOuterTreeLine(){const e=mn(9091);for(const t of[343,362])for(let n=-350;n<=350;n+=28){const s=(e()-.5)*7;this.treeSpots.push({x:n+s,z:t+(e()-.5)*4,s:1+e()*.38,y:.22,tone:e()}),this.treeSpots.push({x:n+s,z:-t+(e()-.5)*4,s:1+e()*.38,y:.22,tone:e()}),this.treeSpots.push({x:t+(e()-.5)*4,z:n+s,s:1+e()*.38,y:.22,tone:e()}),this.treeSpots.push({x:-t+(e()-.5)*4,z:n+s,s:1+e()*.38,y:.22,tone:e()})}}buildStreetFurniture(){const e=(D,ie,le)=>new Qe().makeTranslation(D,ie,le),t=D=>new Qe().makeRotationY(D),n=D=>new Qe().makeRotationX(D),s=(...D)=>D.reduce((ie,le)=>new Qe().multiplyMatrices(ie,le)),r=mn(2026016),a=Ht.map(D=>({x:D.x-Math.cos(D.yaw)*12.8,z:D.z+Math.sin(D.yaw)*12.8}));for(const D of this.blocks){const ie=[-30,0,30];for(const le of ie)for(const me of[0,1,2,3]){const he=me<2?D.cx+le:D.cx+(me===2?43.3:-43.3),Be=me>=2?D.cz+le:D.cz+(me===0?43.3:-43.3);a.some(rt=>Math.hypot(rt.x-he,rt.z-Be)<5.6)||this.treeSpots.push({x:he,z:Be,s:.9+r()*.2,y:.287,tone:r()})}}const c=new lt(.15,.24,2.9,7),o=new ys(1,1),l=new De({color:"#6b4e37",roughness:.92}),h=new De({color:"#ffffff",roughness:.86,metalness:0,flatShading:!0,envMapIntensity:.35}),u=[],d=[],g=[],_=[],M=[],f=new We;for(const D of this.treeSpots){const ie=D.s,le=D.y,me=D.tone*6.28%6.28;u.push(s(e(D.x,le+1.45*ie,D.z),t(me),new Qe().makeScale(ie,ie,ie))),d.push(s(e(D.x,le+4.15*ie,D.z),t(me),new Qe().makeScale(1.72*ie,2*ie,1.72*ie)));const he=Math.cos(me*1.7)*.62*ie,Be=Math.sin(me*1.7)*.62*ie;g.push(s(e(D.x+he,le+5.18*ie,D.z+Be),t(me*2),new Qe().makeScale(1.08*ie,1.24*ie,1.08*ie)));const rt=.265+(D.tone-.5)*.055;f.setHSL(rt,.38+D.tone*.1,.3+D.tone*.1),_.push(f.clone()),f.setHSL(rt+.015,.4+D.tone*.08,.36+D.tone*.1),M.push(f.clone())}this._instanced(c,l,u,null,!0,!1),this._instanced(o,h,d,_,!0,!1),this._instanced(o,h,g,M,!0,!1);const p=[];for(const D of this.blocks){const ie=[{dir:[0,1],ry:0,pos:le=>[D.cx+le,D.cz+44]},{dir:[0,-1],ry:Math.PI,pos:le=>[D.cx+le,D.cz-44]},{dir:[1,0],ry:Math.PI/2,pos:le=>[D.cx+44,D.cz+le]},{dir:[-1,0],ry:-Math.PI/2,pos:le=>[D.cx-44,D.cz+le]}];for(const le of ie)for(const me of[-19,19]){const[he,Be]=le.pos(me);if(a.some(Ce=>Math.hypot(Ce.x-he,Ce.z-Be)<4.8))continue;p.push({...le,x:he,z:Be,baseY:.286})}}const v=new lt(.07,.11,5.45,8),E=new Ue(.09,.09,2.15),y=dt(.46,.14,.86,.06,2),T=[],w=[],m=[],x=[];for(const D of p){const ie=s(e(D.x,D.baseY,D.z),t(D.ry));T.push(s(ie,e(0,2.72,0))),w.push(s(ie,e(0,5.37,.96))),m.push(s(ie,e(0,5.24,1.74)));const le=new O(0,0,1.74).applyMatrix4(ie);x.push(s(e(le.x,.038,le.z),n(-Math.PI/2),new Qe().makeScale(13.5,13.5,1)))}this._instanced(v,this.mats.metal,T,null,!0,!1),this._instanced(E,this.mats.metal,w,null,!1,!1),this._instanced(y,this.lampMat,m,null,!1,!1),this.lampPools=this._instanced(new yt(1,1),this.lampGlowMat,x,null,!1,!1),this.lampPools.renderOrder=4;for(const D of this.benches){const ie=s(e(D.x,D.y,D.z),t(D.ry));D.root=ie}const C=dt(1.95,.1,.54,.035,2),A=dt(1.95,.42,.085,.03,2),L=new Ue(.11,.56,.5),U=[],P=[],k=[];for(const D of this.benches)U.push(s(D.root,e(0,.57,0))),P.push(s(D.root,e(0,.89,-.25),n(-.1))),k.push(s(D.root,e(-.76,.29,.02))),k.push(s(D.root,e(.76,.29,.02)));this._instanced(C,this.mats.woodLight,U,null,!0,!0),this._instanced(A,this.mats.woodLight,P,null,!0,!0),this._instanced(L,this.mats.metal,k,null,!1,!0);const z=["#f2544b","#ffc83d","#ff8fb3","#ffffff","#a46cf0","#ff8a3d","#f2d24b"],B=[],G=[],Q=[],$=new We;for(const D of this.flowerBeds){const ie=s(e(D.x,D.y,D.z),t(D.ry)),le=q(this.scene,new Ue(D.w+.3,.3,D.d+.3),this.mats.stone,D.x,D.y+.12,D.z,!0,!0);le.rotation.y=D.ry;const me=q(this.scene,new Ue(D.w-.05,.08,D.d-.05),new De({color:"#4d3a2a",roughness:.95}),D.x,D.y+.27,D.z,!1,!0);me.rotation.y=D.ry;const he=Math.max(2,Math.round(D.w/.55)),Be=Math.max(2,Math.round(D.d/.5));for(let rt=0;rt<Be;rt++)for(let Ce=0;Ce<he;Ce++){const et=(Ce+.5)/he*D.w-D.w/2+(r()-.5)*.2,tt=(rt+.5)/Be*D.d-D.d/2+(r()-.5)*.16,$e=.28+r()*.22,at=s(ie,e(et,.31,tt));B.push(s(at,new Qe().makeScale(1,$e/.34,1))),G.push(s(at,e(0,$e+.1,0),new Qe().makeScale(1+r()*.5,.9+r()*.4,1+r()*.5))),$.set(z[(D.palette+Ce%2*2+Math.floor(r()*2))%z.length]),Q.push($.clone())}}const te=new Ue(.04,.34,.04),ue=new De({color:"#4d8a45",roughness:.9}),Te=new ys(.115,0),Fe=new De({color:"#ffffff",roughness:.7,flatShading:!0});B.length&&(this._instanced(te,ue,B,null,!1,!1),this._instanced(Te,Fe,G,Q,!1,!1));for(const D of this.flagPoles){q(this.scene,new lt(.06,.09,D.h,10),this.mats.steel,D.x,D.y+D.h/2,D.z,!0,!0),q(this.scene,new fn(.16,10,8),this.mats.laneYellow,D.x,D.y+D.h+.1,D.z,!1,!1);const ie=q(this.scene,new yt(1.7,1.05),new De({color:D.color,roughness:.7,side:Ut}),D.x+.88,D.y+D.h-.62,D.z,!0,!1);this.animated.push({type:"flag",mesh:ie,phase:D.x*.3})}}buildParkedCars(){const e=dt(1.86,.58,4.25,.22,3),t=dt(1.58,.54,2.25,.24,3),n=new Ue(1.68,.3,3.7),s=new De({color:"#ffffff",roughness:.34,metalness:.45,envMapIntensity:.95}),r=new De({color:"#182734",roughness:.16,metalness:.6,envMapIntensity:1.1}),a=new De({color:"#12151a",roughness:.85}),c=["#e8e6df","#2b3038","#c0392b","#2e6fb5","#e2b13c","#5e6b75","#3c8f6a","#8a4f9e","#d9d2c4","#b7442f","#f0f0ec","#39424f"],o=mn(4242),l=[],h=[],u=[],d=[],g=(v,E,y)=>new Qe().makeTranslation(v,E,y),_=v=>new Qe().makeRotationY(v),M=(v,E)=>new Qe().multiplyMatrices(v,E),f=new We,p=(v,E)=>{for(const y of[-1,1]){const T=y*12.15;for(let w=-334;w<=334;w+=12.6){if(Yn.some(P=>Math.abs(w-P)<25))continue;const m=v?E+T:w,x=v?w:E+T;if(Ht.some(P=>Math.hypot(P.x-m,P.z-x)<20)||o()<.44)continue;const C=m+(v?0:(o()-.5)*1.2),A=x+(v?(o()-.5)*1.2:0),L=v?y>0?0:Math.PI:y>0?Math.PI/2:-Math.PI/2,U=M(g(C,0,A),_(L));l.push(M(U,g(0,.58,0))),h.push(M(U,g(0,1.1,-.22))),u.push(M(U,g(0,.2,0))),f.set(c[Math.floor(o()*c.length)]),d.push(f.clone())}}};for(const v of Yn)p(!0,v),p(!1,v);this._instanced(e,s,l,d,!0,!0),this._instanced(t,r,h,null,!1,!0),this._instanced(n,a,u,null,!1,!0)}buildRouteVisuals(){const e=sn(128,256,(f,p,v)=>{f.clearRect(0,0,p,v),f.fillStyle="#ffcf4a";const E=y=>{f.beginPath(),f.moveTo(p*.5,y),f.lineTo(p*.9,y+58),f.lineTo(p*.9,y+96),f.lineTo(p*.5,y+38),f.lineTo(p*.1,y+96),f.lineTo(p*.1,y+58),f.closePath(),f.fill()};E(28),E(122)},{aniso:4}),t=new pt({map:e,transparent:!0,opacity:.82,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,toneMapped:!1}),n=[],s=ff(),r=new O(0,1,0),a=new Fn().setFromEuler(new Bn(-Math.PI/2,0,0));for(let f=0;f<s.length-1;f++){const[p,v]=s[f],[E,y]=s[f+1],T=E-p,w=y-v,m=Math.hypot(T,w);if(m<1)continue;const x=T/m,C=w/m,A=Math.atan2(-x,-C),U=new Fn().setFromAxisAngle(r,A).clone().multiply(a);for(let P=18;P<m-8;P+=23){const k=p+x*P,z=v+C*P;Ht.some(B=>Math.hypot(B.x-k,B.z-z)<10.5)||n.push(new Qe().compose(new O(k,.043,z),U,new O(1.5,2.75,1)))}}this.routeArrows=this._instanced(new yt(1,1),t,n,null,!1,!1),this.routeArrows.renderOrder=2;const c=new Ot,o=new pt({color:"#ffd35a",transparent:!0,opacity:.16,depthWrite:!1,side:Ut,toneMapped:!1,fog:!1}),l=new pt({color:"#ffe9a8",transparent:!0,opacity:.28,depthWrite:!1,side:Ut,toneMapped:!1,fog:!1}),h=new pt({color:"#FFC83D",transparent:!0,opacity:.85,side:Ut,depthWrite:!1,toneMapped:!1,fog:!1}),u=q(c,new lt(.55,.95,34,20,1,!0),o,0,17,0,!1,!1),d=q(c,new lt(.11,.2,34,10,1,!0),l,0,17,0,!1,!1),g=q(c,new tn(2.55,.12,8,56),h,0,.16,0,!1,!1);g.rotation.x=Math.PI/2;const _=q(c,new tn(3.5,.07,8,56),h,0,.16,0,!1,!1);_.rotation.x=Math.PI/2;const M=q(c,new Ka(.8,0),new De({color:"#FFC83D",emissive:"#FFB020",emissiveIntensity:1.6,roughness:.25,metalness:.4}),0,11.5,0,!1,!1);M.scale.set(.85,1.35,.85),c.visible=!1,this.scene.add(c),this.marker={group:c,beam:u,core:d,ring:g,ring2:_,gem:M,beamMat:o,coreMat:l,ringMat:h},this.markerIndex=-1}setNextStop(e){if(this.markerIndex=e,!this.marker)return;if(e==null||e<0||!Ht[e]){this.marker.group.visible=!1;return}const t=Ht[e];this.marker.group.position.set(t.x,.04,t.z),this.marker.group.visible=!0}applyPreset(e){const t=vi[e]?e:"day";this.preset=t;const n=vi[t];this.sky.setMode(t,"city"),this.scene.fog.color.set(n.fog),this.scene.fog.near=n.fogNear,this.scene.fog.far=n.fogFar,this.hemi.color.set(n.hemiSky),this.hemi.groundColor.set(n.hemiGround),this.hemi.intensity=n.hemiIntensity,this.sun.color.set(n.sunLight),this.sun.intensity=n.sunIntensity,this.sunDir.set(...n.sunDir).normalize(),this.renderer&&(this.renderer.toneMappingExposure=n.exposure),this.scene.environmentIntensity=n.envIntensity;for(const s of this.litMaterials)s.mat.emissiveIntensity=n.litWindows*s.mul;if(this.lampMat.emissiveIntensity=.2+n.lampGlow*2.4,this.lampGlowMat.opacity=n.glowPools*.6,this.lampPools&&(this.lampPools.visible=n.glowPools>.02),this.headlights)for(const s of this.headlights)s.intensity=n.headlights*2.6,s.visible=n.headlights>.5;this.lampPools&&this.lampPools.scale.set(1,1,1),this.presetData=n}setPreset(e){this.applyPreset(e)}update(e,t,n){const s=this.time+=e;this.sky.update(e,t),n&&this.focus.lerp(n,1-Math.exp(-e*9)),this.sun&&(this.sun.position.set(this.focus.x+this.sunDir.x*150,this.focus.y+this.sunDir.y*150,this.focus.z+this.sunDir.z*150),this.sun.target.position.copy(this.focus),this.sun.target.updateMatrixWorld());const r=this.ferris;if(r){r.t+=e,r.wheel.rotation.z+=e*.11;for(let c=0;c<r.gondolas.length;c++){const o=r.gondolas[c],l=o.phase+r.t*.11;o.group.position.set(Math.cos(l)*r.R*.955,r.hubY+Math.sin(l)*r.R*.955-1.7,0),o.group.rotation.z=Math.sin(s*1.4+o.phase)*.04}}if(this.fountainJets)for(let a=0;a<this.fountainJets.length;a++){const c=this.fountainJets[a],o=Math.sin(s*(c.userData.center?4.2:3.4)+a*1.7);c.scale.y=c.userData.center?.93+.1*o:.84+.24*o,c.userData.center||(c.scale.x=c.scale.z=.85+.28*o)}for(const a of this.animated)if(a.type==="flag")a.mesh.rotation.y=Math.sin(s*2.7+a.phase)*.36,a.mesh.scale.x=.92+Math.sin(s*5.4+a.phase)*.08;else if(a.type==="beacon"){const c=.55+.45*Math.sin(s*3.2+a.phase);a.mesh.scale.setScalar(.65+c*.75)}if(this.marker&&this.marker.group.visible){const a=this.marker;a.gem.rotation.y+=e*1.7,a.gem.position.y=11.5+Math.sin(s*2.1)*.55;const c=s*.62%1;a.ring.scale.setScalar(.82+c*.42),a.ring2.rotation.z+=e*.5,a.beamMat.opacity=.15+.07*Math.sin(s*2.6),a.coreMat.opacity=.42+.2*Math.sin(s*4.4),a.ringMat.opacity=.9*(1-c*.75)}}}const li=(i,e,t)=>Math.max(e,Math.min(t,i)),Uo=(i,e)=>1-Math.exp(-i*e),Qs=[[qn.x,qn.z],...ff()];function uf(i,e,t,n,s,r){const a=s-t,c=r-n,o=a*a+c*c;let l=o>0?((i-t)*a+(e-n)*c)/o:0;l=li(l,0,1);const h=t+a*l,u=n+c*l;return{d:Math.hypot(i-h,e-u),x:h,z:u,ux:a,uz:c,len:Math.sqrt(o),t:l}}function Cg(i,e){let t=1/0;for(let n=0;n<Qs.length-1;n++){const[s,r]=Qs[n],[a,c]=Qs[n+1],o=uf(i,e,s,r,a,c).d;o<t&&(t=o)}return t}class Pg{constructor({city:e,camera:t,renderer:n,onEvent:s=()=>{}}){this.city=e,this.camera=t,this.renderer=n,this.onEvent=s,this.input={up:!1,down:!1,left:!1,right:!1,hand:!1},this.touch={gas:!1,brake:!1,left:!1,right:!1},this.bus=null,this.built=null,this.headlights=[],this.active=!1,this.paused=!1,this.pose={x:qn.x,z:qn.z,yaw:qn.yaw,speed:0,steer:0},this.nextStop=0,this.lap=1,this.stopsDone=0,this.onboard=0,this.totalBoard=0,this.earnings=0,this.elapsed=0,this.lapTime=0,this.dwell=0,this.dwelling=!1,this.stopCooldown=0,this.collisionCooldown=0,this.shake=0,this.offRoute=!1,this.offRouteTimer=0,this.cameraMode=0,this.cameraSnapped=!1,this.camLook=new O,this.camPos=new O,this.lastDist=0,this.maxAniso=n.capabilities.getMaxAnisotropy?Math.min(8,n.capabilities.getMaxAnisotropy()):4}start(e,t){this.clearBus(),this.bus=e,this.built=cf(e,{anisotropy:this.maxAniso}),this.city.scene.add(this.built.group);const n=e.length,s=e.width;this.headlights=[];for(const r of[-1,1]){const a=new Wh("#fff2d4",0,68,.46,.55,1.35);a.position.set(r*s*.31,1,n/2-(e.hood?.25:.05));const c=new $t;c.position.set(r*s*.36,.15,n/2+24),this.built.group.add(c),a.target=c,this.built.group.add(a),a.visible=!1,this.headlights.push(a)}this.city.headlights=this.headlights,this.city.applyPreset(t||this.city.preset||"day"),this.active=!0,this.paused=!1,this.resetAll()}stop(){this.active=!1,this.clearBus()}clearBus(){this.built&&(this.city.scene.remove(this.built.group),Ll(this.built),this.built=null),this.city.headlights=[],this.headlights=[]}resetAll(){const e=this.pose;e.x=qn.x,e.z=qn.z,e.yaw=qn.yaw,e.speed=0,e.steer=0,this.nextStop=0,this.lap=1,this.stopsDone=0,this.onboard=0,this.totalBoard=0,this.earnings=0,this.elapsed=0,this.lapTime=0,this.dwell=0,this.dwelling=!1,this.stopCooldown=0,this.collisionCooldown=0,this.offRoute=!1,this.offRouteTimer=0,this.shake=0,this.city.setNextStop(this.nextStop),this.placeBus(),this.snapCamera(),this.onEvent("reset",{})}restartLap(){this.nextStop=0,this.stopsDone=0,this.lap=1,this.earnings=0,this.onboard=0,this.totalBoard=0,this.elapsed=0,this.lapTime=0,this.city.setNextStop(0),this.offRoute=!1,this.onEvent("reset",{})}currentLeg(){return this.nextStop===0?this.lap===1&&this.stopsDone===0?Fo(-1,0):Fo(Ht.length-1,0):Fo(this.nextStop-1,this.nextStop)}rescue(){const e=this.pose,t=this.currentLeg();let n=null;for(let s=0;s<t.length-1;s++){const[r,a]=t[s],[c,o]=t[s+1],l=uf(e.x,e.z,r,a,c,o);(!n||l.d<n.d)&&(n={...l,i:s})}if(n){const s=Math.atan2(n.ux,n.uz);e.x=n.x,e.z=n.z,e.yaw=s,e.speed=0,e.steer=0,this.offRoute=!1,this.offRouteTimer=0,this.shake=0,this.placeBus(),this.snapCamera(),this.onEvent("rescue",{})}}placeBus(){if(!this.built)return;const e=this.pose;this.built.group.position.set(e.x,.035,e.z),this.built.group.rotation.y=e.yaw;const t=li(e.steer*e.speed*.004,-.035,.035);this.built.group.rotation.z=t}setKey(e,t){const n=this.input;switch(e){case"KeyW":case"ArrowUp":n.up=t;break;case"KeyS":case"ArrowDown":n.down=t;break;case"KeyA":case"ArrowLeft":n.left=t;break;case"KeyD":case"ArrowRight":n.right=t;break;case"Space":n.hand=t;break;default:return!1}return!0}clearInput(){for(const e of Object.keys(this.input))this.input[e]=!1;for(const e of Object.keys(this.touch))this.touch[e]=!1}update(e){if(!this.active||!this.built)return;e=Math.min(e,.05);const t=this.pose,n=this.bus;if(!this.paused){this.elapsed+=e,this.lapTime+=e,this.stopCooldown=Math.max(0,this.stopCooldown-e),this.collisionCooldown=Math.max(0,this.collisionCooldown-e),this.shake=Math.max(0,this.shake-e*1.8);const l=this.input.up||this.touch.gas?1:0,h=this.input.down||this.touch.brake?1:0,u=(this.input.left||this.touch.left?1:0)-(this.input.right||this.touch.right?1:0),d=this.input.hand,g=n.topSpeed/3.6,_=n.accel*2.05,M=n.accel*5.4+3.2;let f=t.speed,p=0;if(d){const Fe=12.5*e;Math.abs(f)<=Fe?f=0:f-=Math.sign(f)*Fe}else if(l)if(f<-.25)f=Math.min(0,f+M*e);else{const Fe=li(f/g,0,1);p=_*(1-Fe*Fe*.72),f+=p*e}else if(h)if(f>.25)f=Math.max(0,f-M*e);else{const Fe=g*.3,D=li(-f/Fe,0,1);p=-_*.62*(1-D*D*.7),f+=p*e}else{const Fe=(1.25+Math.abs(f)*.085)*e;Math.abs(f)<=Fe?f=0:f-=Math.sign(f)*Fe}d&&l&&Math.abs(f)<1.2&&(f=0),f=li(f,-g*.3,g);const v=li(Math.abs(f)/g,0,1),E=.56-.34*v,y=u*E,T=(1.9+n.handling*.34)*e;t.steer+=li(y-t.steer,-T,T);const w=Math.max(4.4,n.length*.56);if(Math.abs(f)>.02){const Fe=f/w*Math.tan(t.steer)*(1-.18*v);t.yaw+=Fe*e}t.yaw=Math.atan2(Math.sin(t.yaw),Math.cos(t.yaw)),t.speed=f;const m=Math.sin(t.yaw),x=Math.cos(t.yaw);t.x+=m*f*e,t.z+=x*f*e;const C=n.length/2-.7,A=n.width/2+.16;let L=!1;for(const Fe of[-1,-.5,0,.5,1]){const D=C*Fe,ie=t.x+m*D,le=t.z+x*D;for(const me of this.city.colliders){if(ie<me.minX-A||ie>me.maxX+A||le<me.minZ-A||le>me.maxZ+A)continue;const he=li(ie,me.minX,me.maxX),Be=li(le,me.minZ,me.maxZ);let rt=ie-he,Ce=le-Be;const et=Math.hypot(rt,Ce);let tt,$e,at;if(et>1e-4)$e=rt/et,at=Ce/et,tt=A-et;else{const ze=ie-me.minX,Lt=me.maxX-ie,H=le-me.minZ,Me=me.maxZ-le,se=Math.min(ze,Lt,H,Me);se===ze?($e=-1,at=0,tt=ze+A):se===Lt?($e=1,at=0,tt=Lt+A):se===H?($e=0,at=-1,tt=H+A):($e=0,at=1,tt=Me+A)}t.x+=$e*tt,t.z+=at*tt,L=!0}}const U=334;if(t.x<-U&&(t.x=-U,L=!0),t.x>U&&(t.x=U,L=!0),t.z<-U&&(t.z=-U,L=!0),t.z>U&&(t.z=U,L=!0),L){const Fe=Math.abs(t.speed);this.collisionCooldown<=0?(t.speed*=-.18,this.collisionCooldown=.85,this.shake=Math.min(1,.35+Fe*.035),Fe>1.5&&this.onEvent("collision",{speed:Fe})):t.speed*=.86}const P=Ht[this.nextStop],k=t.x-P.x,z=t.z-P.z,B=Math.cos(P.yaw),G=Math.sin(P.yaw),Q=k*B-z*G,$=k*G+z*B,te=Math.abs($)<7.4&&Math.abs(Q)<3,ue=Math.abs(t.speed)<2.6;this.dwelling?Math.abs(t.speed)>4.2?(this.dwelling=!1,this.dwell=0,this.onEvent("stopCancel",{})):(this.dwell+=e*(te?1:.35),this.dwell>=2.6&&this.completeStop()):te&&ue&&this.stopCooldown<=0&&(this.dwelling=!0,this.dwell=0,this.onEvent("stopStart",{index:this.nextStop,stop:P})),Cg(t.x,t.z)>15.5?(this.offRouteTimer+=e,!this.offRoute&&this.offRouteTimer>1.4&&(this.offRoute=!0,this.onEvent("offroute",{on:!0}))):(this.offRouteTimer=0,this.offRoute&&(this.offRoute=!1,this.onEvent("offroute",{on:!1})))}this.placeBus();const s=this.built,r=n.wheelR,a=this.pose.speed/r*e;for(const l of s.wheels)l.front&&(l.pivot.rotation.y=this.pose.steer*.85),l.spin.rotation.x+=a;const c=new O(Math.sin(this.pose.yaw),0,Math.cos(this.pose.yaw)),o=new O(this.pose.x,.5,this.pose.z);this.city.update(e,this.camera.position,o),this.updateCamera(e,c)}completeStop(){const e=this.nextStop,t=Ht[e],n=this.bus.capacity,s=Math.min(this.onboard,Math.round(this.onboard*(.12+Math.random()*.2)));let r=n-(this.onboard-s);const a=Math.round(n*(.14+Math.random()*.18)),c=Math.max(0,Math.min(r,a)),o=c*this.bus.fare+25;this.onboard=this.onboard-s+c,this.totalBoard+=c,this.earnings+=o,this.stopsDone+=1,this.dwell=0,this.dwelling=!1,this.stopCooldown=1.2;const h=(this.stopsDone-1)%Ht.length+1===Ht.length,u=h?0:e+1;if(this.onEvent("stopDone",{index:e,stop:t,boarded:c,alight:s,income:o,onboard:this.onboard,next:u}),h){const d={lap:this.lap,earnings:this.earnings,totalBoard:this.totalBoard,onboard:this.onboard,time:this.lapTime,stopsDone:this.stopsDone};this.lap+=1,this.lapTime=0,this.nextStop=0,this.city.setNextStop(0),this.onEvent("lapComplete",d)}else this.nextStop=u,this.city.setNextStop(u)}cameraRig(){const e=this.pose,t=this.bus,n=t?t.length:12,s=t?t.height:3,r=this.camera.aspect<.85,a=Math.sin(e.yaw),c=Math.cos(e.yaw);let o,l,h,u,d;this.cameraMode===0?(o=n*.62+7.2,l=s*.72+3.1,h=5.5,u=1.9,d=57,r&&(o*=1.2,l+=1.7,h=4.2,d=64)):(o=n*.45+12.5,l=13.5+s*.7,h=6.5,u=.8,d=50,r&&(o*=1.05,l+=3.2,d=58));const g=new O(e.x-a*o,l,e.z-c*o),_=new O(e.x+a*h,u,e.z+c*h);return{pos:g,look:_,fov:d}}snapCamera(){const e=this.cameraRig();this.camera.position.copy(e.pos),this.camPos.copy(e.pos),this.camLook.copy(e.look),this.camera.fov=e.fov,this.camera.lookAt(this.camLook),this.camera.updateProjectionMatrix(),this.cameraSnapped=!0}cycleCamera(){this.cameraMode=(this.cameraMode+1)%2;const e=this.cameraRig();this.camera.fov=e.fov,this.camera.updateProjectionMatrix(),this.onEvent("camera",{mode:this.cameraMode})}updateCamera(e,t){const n=this.cameraRig(),s=this.camera;Math.abs(s.fov-n.fov)>.01&&(s.fov+=(n.fov-s.fov)*Uo(4,e),s.updateProjectionMatrix()),this.camPos.lerp(n.pos,Uo(4.2,e)),this.camLook.lerp(n.look,Uo(6.5,e));let r=0,a=0;this.shake>.001&&(r=(Math.random()-.5)*this.shake*.55,a=(Math.random()-.5)*this.shake*.4),s.position.set(this.camPos.x+r,Math.max(.8,this.camPos.y+a),this.camPos.z+r*.5),s.lookAt(this.camLook.x+r*.4,this.camLook.y+a*.4,this.camLook.z)}}class Lg{constructor(){this.ctx=null,this.master=null,this.enabled=!0,this.engine=null,this.engineFilter=null}init(){if(this.enabled){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{});return}try{const e=window.AudioContext||window.webkitAudioContext;if(!e)return;const t=new e;this.ctx=t,this.master=t.createGain(),this.master.gain.value=this.enabled?.85:0,this.master.connect(t.destination),t.state==="suspended"&&t.resume().catch(()=>{})}catch{this.ctx=null}}}setEnabled(e){this.enabled=e,e?(this.init(),this.master&&(this.master.gain.value=.85)):(this.stopEngine(),this.master&&(this.master.gain.value=0))}startEngine(){if(this.enabled&&(this.init(),!(!this.ctx||this.engine)))try{const e=this.ctx,t=e.createOscillator(),n=e.createOscillator(),s=e.createBiquadFilter(),r=e.createGain();t.type="sawtooth",n.type="triangle",t.frequency.value=48,n.frequency.value=24,s.type="lowpass",s.frequency.value=240,s.Q.value=2.2,r.gain.value=0,t.connect(s),n.connect(s),s.connect(r),r.connect(this.master),t.start(),n.start(),this.engine={osc:t,sub:n,gain:r},this.engineFilter=s}catch{}}updateEngine(e,t,n){if(!(!this.engine||!this.ctx))try{const s=this.ctx.currentTime,r=Math.max(0,Math.min(1,e)),a=46+r*92+(t?10:0);this.engine.osc.frequency.setTargetAtTime(a,s,.08),this.engine.sub.frequency.setTargetAtTime(a*.5,s,.08),this.engineFilter.frequency.setTargetAtTime(200+r*520+(t?160:0),s,.1);const c=n?.028+r*.035+(t?.015:0):.012;this.engine.gain.gain.setTargetAtTime(c,s,.14)}catch{}}stopEngine(){if(this.engine)try{const e=this.ctx.currentTime;this.engine.gain.gain.setTargetAtTime(0,e,.06);const t=this.engine;this.engine=null,setTimeout(()=>{try{t.osc.stop(),t.sub.stop()}catch{}},300)}catch{this.engine=null}}tone(e,t,n,s,r=0){if(this.enabled&&(this.init(),!!this.ctx))try{const a=this.ctx,c=a.currentTime+r,o=a.createOscillator(),l=a.createGain();o.type=s,o.frequency.setValueAtTime(e,c),l.gain.setValueAtTime(1e-4,c),l.gain.exponentialRampToValueAtTime(Math.max(2e-4,n),c+.015),l.gain.exponentialRampToValueAtTime(1e-4,c+t),o.connect(l),l.connect(this.master),o.start(c),o.stop(c+t+.03)}catch{}}horn(){this.tone(392,.42,.09,"sawtooth"),this.tone(494,.42,.065,"square"),this.tone(587,.38,.035,"triangle")}chime(){this.tone(660,.24,.09,"sine",0),this.tone(880,.32,.09,"sine",.11),this.tone(1174,.4,.06,"sine",.22)}coin(){this.tone(988,.12,.055,"square",0),this.tone(1318,.2,.055,"square",.07)}thud(){if(this.enabled&&(this.init(),!!this.ctx))try{const e=this.ctx,t=e.currentTime,n=Math.floor(e.sampleRate*.24),s=e.createBuffer(1,n,e.sampleRate),r=s.getChannelData(0);for(let l=0;l<n;l++)r[l]=(Math.random()*2-1)*Math.pow(1-l/n,2.4);const a=e.createBufferSource();a.buffer=s;const c=e.createBiquadFilter();c.type="lowpass",c.frequency.value=320;const o=e.createGain();o.gain.value=.32,a.connect(c),c.connect(o),o.connect(this.master),a.start(t)}catch{}}ui(){this.tone(720,.06,.035,"triangle")}}const Ge=i=>document.getElementById(i),Qi=Ge("scene"),Ig=Ge("garage-ui"),Dg=Ge("drive-ui"),ts=Ge("modal-backdrop"),df=Ge("modal"),Fg=Ge("loading"),_s=Ge("toast");let Wt,Et,Ai,Yi,Ti,Ae,Ye,Oi=!1,Pt="garage",kt=!1,bn=!1,kn=null,ti="day",yn=0,$n=null,Fi=performance.now(),Jc=0,Qc=0,$o=!1,Ei=!1;const bs=["day","sunset","night"],Ng={day:"☀",sunset:"◐",night:"☾"};function Ug(){try{const i=document.createElement("canvas"),e=i.getContext("webgl2")||i.getContext("webgl");if(!e)return!1;const t=e.getExtension("WEBGL_debug_renderer_info"),n=String(t?e.getParameter(t.UNMASKED_RENDERER_WEBGL):e.getParameter(e.RENDERER)),s=e.getExtension("WEBGL_lose_context");return s&&s.loseContext(),/swiftshader|llvmpipe|softpipe|software|basic render/i.test(n)}catch{return!1}}async function Og(){Ei=Ug();try{Wt=new of({canvas:Qi,antialias:!Ei,powerPreference:"high-performance",preserveDrawingBuffer:Ei})}catch(n){pf("Не вдалося запустити WebGL. Увімкніть апаратне прискорення або відкрийте гру в іншому браузері."),console.error(n);return}Wt.outputColorSpace=Bt,Wt.toneMapping=ka,Wt.toneMappingExposure=1,Wt.shadowMap.enabled=!Ei,Wt.shadowMap.type=Jo;const i=window.matchMedia&&window.matchMedia("(pointer: coarse)").matches,e=()=>{if(Ei){Wt.setPixelRatio(Math.min(window.devicePixelRatio||1,.55));return}const n=i?1.75:2;Wt.setPixelRatio(Math.min(window.devicePixelRatio||1,n))},t=()=>{const n=window.innerWidth,s=window.innerHeight;e(),Wt.setSize(n,s,!1),Et&&Et.setSize(n,s),Ti&&(Ti.aspect=n/s,Ti.updateProjectionMatrix()),Ae&&Ae.active&&Ae.snapCamera()};window.addEventListener("resize",t),window.addEventListener("orientationchange",()=>setTimeout(t,150)),await Gr(),Ge("loading-sub").textContent="Готуємо шоурум…",await Gr(),Et=new ug(Wt),Ei&&(Et.key.castShadow=!1,Et.scene.traverse(n=>{n.isMesh&&(n.castShadow=!1)})),Ye=new Lg,Ge("loading-sub").textContent="Будуємо місто: 36 кварталів, 5 пам’яток…",await Gr(),Yi=new $a,Yi.background=new We("#0a1019"),Ti=new ln(58,window.innerWidth/window.innerHeight,.1,2600),Ai=new Rg(Yi,Wt,{quality:i&&Math.min(window.innerWidth,window.innerHeight)<720?"low":"high"}),Ei&&(Ai.sun.castShadow=!1),Yi.environment=Et.envMap,Ae=new Pg({city:Ai,camera:Ti,renderer:Wt,onEvent:Xg}),t(),Bg(),Ri(ti,!0),Jn(0,{force:!0}),Il(),window.__game={get mode(){return Pt},get paused(){return kt},get modalOpen(){return bn},get currentIndex(){return yn},get preset(){return ti},get city(){return Ai},get showroom(){return Et},get drive(){return Ae},get renderer(){return Wt},get cityScene(){return Yi},get cityCam(){return Ti},selectBus:Jn,startDriving:Dl,goToGarage:Fl,setPreset:Ri,pauseGame:lr,resumeFromPause:io,audio:Ye,freeze(n=!0){$o=!!n,$o||(Fi=performance.now(),requestAnimationFrame(Ko))},step(n=1/60,s=1){for(let r=0;r<s;r++)Pt==="driving"?Ae.update(kt?0:n):Et.update(n,!0);Pt==="driving"?(Wt.render(Yi,Ti),_f(),kt||vf(performance.now())):(Wt.toneMappingExposure=Et.exposure,Et.render())},get softGL(){return Ei}},Oi=!0,Fi=performance.now(),requestAnimationFrame(Ko),await Gr(),Fg.classList.add("done"),setTimeout(()=>{const n=Ge("drag-hint");n&&n.classList.add("fade")},1e4)}function pf(i){const e=Ge("loading-sub");e&&(e.textContent=i,e.classList.add("error"));const t=document.querySelector(".loading-bar");t&&(t.style.display="none")}const Gr=()=>new Promise(i=>requestAnimationFrame(()=>i()));function Bg(){const i=Ge("bus-strip");i.innerHTML="",di.forEach((e,t)=>{const n=document.createElement("button");n.className="bus-chip",n.dataset.index=t,n.type="button",n.title=`${e.num} · ${e.name}`,n.innerHTML=`<i style="background:${e.primary}"></i><b>${e.num}</b><span>${e.short}</span>`,n.addEventListener("click",()=>{Jn(t),Ye.ui()}),i.appendChild(n)}),Ge("prev-bus").addEventListener("click",()=>{Jn(yn-1),Ye.ui()}),Ge("next-bus").addEventListener("click",()=>{Jn(yn+1),Ye.ui()}),Ge("random-bus").addEventListener("click",()=>{let e=yn;for(;e===yn;)e=Math.floor(Math.random()*di.length);Jn(e),Ye.ui()}),Ge("drive-btn").addEventListener("click",()=>Dl()),document.querySelectorAll("#preset-switch button").forEach(e=>{e.addEventListener("click",()=>{Ri(e.dataset.preset,!1),Ye&&(Ye.init(),Ye.ui())})})}function Il(){Ig.classList.toggle("hidden",Pt!=="garage"),Dg.classList.toggle("hidden",Pt!=="driving")}function Ri(i,e=!1){vi[i]||(i="day"),ti=i,Et&&Et.setPreset(i),Ai&&Ai.applyPreset(i),document.querySelectorAll("#preset-switch button").forEach(n=>n.classList.toggle("active",n.dataset.preset===i));const t=Ge("time-btn");t&&(t.textContent=Ng[i]||"☀")}function Jn(i,{force:e=!1,scroll:t=!0}={}){if(Pt!=="garage"||!Et||(i=(i%di.length+di.length)%di.length,!e&&i===yn&&$n))return;const n=performance.now();if(!e&&n<Jc)return;Jc=n+70,yn=i;const s=di[i];$n&&(Et.busSlot.remove($n.group),Et.currentBuilt=null,Ll($n),$n=null);const r=cf(s,{anisotropy:Math.min(8,Wt.capabilities.getMaxAnisotropy())});$n=r,Et.setBus(r),Et.setPreset(ti),kg(s),zg(i,t)}function kg(i,e){Ge("ticket-num").textContent=i.num,Ge("ticket-category").textContent=i.category,Ge("ticket-name").textContent=i.name,Ge("ticket-tagline").textContent=i.tagline,Ge("ticket-desc").textContent=i.description,Ge("ticket-tags").innerHTML=i.tags.map(s=>`<span class="tag">${s}</span>`).join("");const t=[{label:"Швидкість",value:`${i.topSpeed} км/год`,pct:i.topSpeed/112,tone:""},{label:"Розгін",value:`${i.accel.toFixed(1)} м/с²`,pct:i.accel/4.5,tone:""},{label:"Керованість",value:`${i.handling.toFixed(1)} / 10`,pct:i.handling/9.2,tone:"tone-cool"},{label:"Місткість",value:`${i.capacity} осіб`,pct:i.capacity/148,tone:"tone-good"},{label:"Квиток",value:`${i.fare} ₴`,pct:i.fare/50,tone:"tone-good"}],n=Ge("ticket-stats");n.innerHTML=t.map(s=>`<div class="stat ${s.tone}"><div class="stat-head"><span>${s.label}</span><b>${s.value}</b></div><div class="stat-bar"><i data-w="${Math.round(Math.min(1,s.pct)*100)}" style="width:0%"></i></div></div>`).join(""),requestAnimationFrame(()=>requestAnimationFrame(()=>{n.querySelectorAll(".stat-bar i").forEach(s=>{s.style.width=s.dataset.w+"%"})}))}function zg(i,e){const t=document.querySelectorAll(".bus-chip");t.forEach((s,r)=>s.classList.toggle("active",r===i));const n=t[i];n&&e&&n.scrollIntoView({behavior:"smooth",inline:"center",block:"nearest"})}function Dl(){Pt!=="garage"||!Oi&&!Ai||!Ai||!Ae||(Ye.init(),Ye.ui(),$n&&(Et.busSlot.remove($n.group),Et.currentBuilt=null,Ll($n),$n=null),Pt="driving",kt=!1,bn=!1,kn=null,ts.classList.add("hidden"),Il(),Ae.paused=!1,Ae.start(di[yn],ti),Nl(),Ge("speed-bus").textContent=di[yn].name,Ge("gear-val").textContent="N",Ge("sound-btn").textContent=Ye.enabled?"🔊":"🔇",Ge("stop-progress").classList.add("hidden"),Ge("offroute").classList.add("hidden"),Ge("toast").classList.remove("show"),Ye.startEngine(),Fi=performance.now(),setTimeout(()=>{Pt==="driving"&&!kt&&In("Вирушайте до зупинки «Центральний вокзал»","",2600)},500))}function Fl(){Ae&&(Ye.stopEngine(),Ae.stop(),Pt="garage",kt=!1,bn=!1,kn=null,ts.classList.add("hidden"),Ge("stop-progress").classList.add("hidden"),Ge("toast").classList.remove("show"),Il(),Et.setPreset(ti),Jn(yn,{force:!0}),Wt.toneMappingExposure=Et.exposure,Ye.ui())}function mf(){Ye.setEnabled(!Ye.enabled),Ge("sound-btn").textContent=Ye.enabled?"🔊":"🔇",Ye.enabled&&Pt==="driving"&&!kt&&Ye.startEngine(),Pt==="driving"&&In(Ye.enabled?"Звук увімкнено":"Звук вимкнено","",1400)}function lr(){if(Pt!=="driving"||bn||kt)return;kt=!0,Ae.paused=!0,Ae.clearInput(),Ol(),Ye.stopEngine(),kn="pause",bn=!0;const i=Ht[Ae.nextStop];df.innerHTML=`
    <div class="m-kicker">ПАУЗА · МАРШРУТ 16</div>
    <h2 class="m-title">Автобус відпочиває</h2>
    <p class="m-sub">Наступна зупинка — <b style="color:#ffd978">${i.name}</b>. Зміна триває ${Ul(Ae.elapsed)}.</p>
    <div class="m-keys">
      <div class="m-key"><span>Газ / гальмо / кермо</span><span><kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> або стрілки</span></div>
      <div class="m-key"><span>Ручне гальмо</span><span><kbd>Space</kbd></span></div>
      <div class="m-key"><span>Камера / час доби</span><span><kbd>C</kbd><kbd>T</kbd></span></div>
      <div class="m-key"><span>На маршрут / гудок / звук</span><span><kbd>R</kbd><kbd>H</kbd><kbd>M</kbd></span></div>
      <div class="m-key"><span>Зупинка для посадки</span><span>жовта зона біля знака «16»</span></div>
    </div>
    <div class="m-actions">
      <button class="m-btn primary" id="m-resume">Продовжити</button>
      <button class="m-btn ghost" id="m-restart">Спочатку</button>
      <button class="m-btn ghost" id="m-garage">У гараж</button>
    </div>`,ts.classList.remove("hidden"),Ge("m-resume").addEventListener("click",io),Ge("m-restart").addEventListener("click",Gg),Ge("m-garage").addEventListener("click",Fl)}function io(){kn==="pause"&&(bn=!1,kn=null,kt=!1,ts.classList.add("hidden"),Ae.paused=!1,Ae.clearInput(),Ye.enabled&&Ye.startEngine(),Fi=performance.now())}function Gg(){bn=!1,kn=null,kt=!1,ts.classList.add("hidden"),Ae.paused=!1,Ae.clearInput(),Ae.resetAll(),Nl(),Ye.enabled&&Ye.startEngine(),Fi=performance.now(),In("Зміну розпочато заново — до вокзалу!","",2200)}function Hg(i){kt=!0,Ae.paused=!0,Ae.clearInput(),Ol(),Ye.stopEngine(),Ye.chime(),kn="summary",bn=!0;const e=Ul(i.time);df.innerHTML=`
    <div class="m-kicker">КОЛО ${i.lap} ЗАВЕРШЕНО</div>
    <h2 class="m-title">Маршрут <em>16</em> пройдено!</h2>
    <p class="m-sub">Усі сім зупинок позаду: вокзал, ботанічний сад, ринок, медіацентр, східний парк, північна брама й парк Перемоги. Місто вам аплодує.</p>
    <div class="m-stats">
      <div class="m-stat"><small>ЗАРОБІТОК ЗА ЗМІНУ</small><b>${i.earnings.toLocaleString("uk-UA")} ₴</b></div>
      <div class="m-stat"><small>ПЕРЕВЕЗЕНО ПАСАЖИРІВ</small><b>${i.totalBoard}</b></div>
      <div class="m-stat"><small>ЗУПИНОК</small><b>7 / 7</b></div>
      <div class="m-stat"><small>ЧАС КОЛА</small><b>${e}</b></div>
    </div>
    <p class="m-sub">Маршрут нескінченний — вирушайте на наступне коло або повернійтеся в гараж, щоб обрати інший автобус.</p>
    <div class="m-actions" style="margin-top:16px">
      <button class="m-btn primary" id="m-next-lap">Наступне коло</button>
      <button class="m-btn ghost" id="m-garage">У гараж</button>
    </div>`,ts.classList.remove("hidden"),Ge("m-next-lap").addEventListener("click",gf),Ge("m-garage").addEventListener("click",Fl)}function gf(){bn=!1,kn=null,kt=!1,ts.classList.add("hidden"),Ae.paused=!1,Ae.clearInput(),Ye.enabled&&Ye.startEngine(),Nl(),Fi=performance.now(),In(`Коло ${Ae.lap} — вирушайте до вокзалу!`,"good",2400)}function Vg(){kn==="pause"?io():kn==="summary"&&gf()}function In(i,e="",t=2200){_s&&(_s.textContent=i,_s.className="toast "+e,_s.offsetWidth,_s.classList.add("show"),clearTimeout(Qc),Qc=setTimeout(()=>{_s.classList.remove("show")},t))}function Wg(){const i=Ge("damage-flash");i&&(i.classList.add("show"),setTimeout(()=>i.classList.remove("show"),130))}function Xg(i,e={}){switch(i){case"stopStart":Ye.ui();break;case"stopCancel":Ge("stop-progress").classList.add("hidden"),vt.showProg=!1,In("Автобус рушив! Зупиніться в жовтій зоні","warn",1900);break;case"stopDone":Ge("stop-progress").classList.add("hidden"),vt.showProg=!1,Ye.coin(),In(`«${e.stop.name}»: +${e.boarded} пасажирів · +${e.income} ₴`,"good",2700);break;case"lapComplete":Hg(e);break;case"collision":Ye.thud(),Wg(),In("Зіткнення! Обережно на дорозі","warn",1500);break;case"offroute":Ge("offroute").classList.toggle("hidden",!e.on),vt.off=e.on;break;case"rescue":Ye.ui(),In("Автобус повернуто на маршрут","",1500);break;case"camera":In(e.mode===0?"Камера: погоня":"Камера: огляд згори","",1400);break;case"reset":Ge("stop-progress").classList.add("hidden"),vt.showProg=!1;break}}const vt={};function Nl(){for(const i in vt)delete vt[i]}function Mn(i,e){const t=Ge(i);t&&t.textContent!==String(e)&&(t.textContent=String(e))}function Ul(i){i=Math.max(0,Math.floor(i));const e=Math.floor(i/60),t=i%60;return e>=60?`${Math.floor(e/60)}:${String(e%60).padStart(2,"0")}:${String(t).padStart(2,"0")}`:`${String(e).padStart(2,"0")}:${String(t).padStart(2,"0")}`}function _f(){if(!Ae||!Ae.bus)return;const i=Ae.pose,e=Ae.bus,t=Ht[Ae.nextStop];Mn("next-stop-name",t.name),Mn("next-stop-hint",t.hint);const n=Math.round(Math.hypot(t.x-i.x,t.z-i.z));vt.dist!==n&&(vt.dist=n,Mn("next-stop-dist",n));const s=Math.round(Math.abs(i.speed)*3.6);if(vt.kmh!==s){vt.kmh=s,Mn("speed-val",s);const g=Math.min(1,s/Math.max(1,e.topSpeed)),_=Ge("speed-arc");_.style.strokeDashoffset=(270.18*(1-g)).toFixed(1),_.style.stroke=g>.9?"#ff8a5e":""}const a=i.speed<-.15||(Ae.input.down||Ae.touch.brake)&&i.speed<=.25&&!(Ae.input.up||Ae.touch.gas)?"R":Math.abs(i.speed)<.12?"N":"D";vt.gear!==a&&(vt.gear=a,Mn("gear-val",a),Ge("gear-val").classList.toggle("rev",a==="R")),vt.earn!==Ae.earnings&&(vt.earn=Ae.earnings,Mn("hud-earnings",`${Ae.earnings.toLocaleString("uk-UA")} ₴`));const c=`${Ae.onboard} / ${e.capacity}`;vt.pass!==c&&(vt.pass=c,Mn("hud-passengers",c));const o=`${Ae.stopsDone%Ht.length} / ${Ht.length}`;vt.stops!==o&&(vt.stops=o,Mn("hud-stops",o));const l=Ul(Ae.lapTime);vt.time!==l&&(vt.time=l,Mn("hud-time",l));const h=`Коло ${Ae.lap} · ${Ht.length} зупинок`;vt.lap!==h&&(vt.lap=h,Mn("lap-label",h));const u=Ae.dwelling;if(vt.showProg!==u&&(vt.showProg=u,Ge("stop-progress").classList.toggle("hidden",!u),u||(vt.spPct=null,vt.spSub=null)),u){const g=Math.min(1,Ae.dwell/2.6),_=Math.round(g*100);Ge("sp-arc").style.strokeDashoffset=(113.1*(1-g)).toFixed(1),vt.spPct!==_&&(vt.spPct=_,Mn("sp-count",_+"%"));const M=i.x-t.x,f=i.z-t.z,p=M*Math.cos(t.yaw)-f*Math.sin(t.yaw),v=M*Math.sin(t.yaw)+f*Math.cos(t.yaw),y=Math.abs(v)<7.4&&Math.abs(p)<3?"Тримайте автобус у жовтій зоні":"Поверніться в жовту зону зупинки!";vt.spSub!==y&&(vt.spSub=y,Mn("sp-sub",y))}const d=Ae.offRoute;vt.off!==d&&(vt.off=d,Ge("offroute").classList.toggle("hidden",!d))}const Yg=Ge("minimap"),qg=Yg.getContext("2d"),hn=320,Ps=356,Wn=i=>(i+Ps)/(2*Ps)*hn,Xn=i=>(i+Ps)/(2*Ps)*hn,$g=[{x:-120,z:0,color:"rgba(214, 190, 150, 0.20)"},{x:-240,z:-120,color:"rgba(96, 165, 102, 0.30)"},{x:0,z:120,color:"rgba(96, 165, 102, 0.26)"},{x:240,z:120,color:"rgba(96, 165, 102, 0.28)"},{x:-120,z:-240,color:"rgba(210, 150, 120, 0.20)"}];function vf(i){if(!Ae||!Ae.bus)return;const e=qg,t=i/1e3;e.clearRect(0,0,hn,hn);const n=e.createLinearGradient(0,0,hn,hn);n.addColorStop(0,"#111c2b"),n.addColorStop(1,"#09111a"),e.fillStyle=n,e.fillRect(0,0,hn,hn);const s=92/(2*Ps)*hn;e.fillStyle="rgba(255,255,255,0.045)";for(const l of Na)for(const h of Na)e.fillRect(Wn(l)-s/2,Xn(h)-s/2,s,s);for(const l of $g)e.fillStyle=l.color,e.fillRect(Wn(l.x)-s/2,Xn(l.z)-s/2,s,s);const r=28/(2*Ps)*hn;e.strokeStyle="rgba(126, 150, 188, 0.36)",e.lineWidth=r,e.beginPath();for(const l of Yn)e.moveTo(Wn(l),0),e.lineTo(Wn(l),hn),e.moveTo(0,Xn(l)),e.lineTo(hn,Xn(l));e.stroke(),e.strokeStyle="rgba(255, 200, 61, 0.28)",e.lineWidth=7,e.lineJoin="round",e.lineCap="round",e.beginPath(),Qs.forEach(([l,h],u)=>{u===0?e.moveTo(Wn(l),Xn(h)):e.lineTo(Wn(l),Xn(h))}),e.stroke(),e.strokeStyle="rgba(255, 205, 80, 0.92)",e.lineWidth=2.6,e.setLineDash([7,6]),e.lineDashOffset=-(t*14)%13,e.beginPath(),Qs.forEach(([l,h],u)=>{u===0?e.moveTo(Wn(l),Xn(h)):e.lineTo(Wn(l),Xn(h))}),e.stroke(),e.setLineDash([]);const a=Ae.stopsDone%Ht.length;Ht.forEach((l,h)=>{const u=Wn(l.x),d=Xn(l.z);if(h===Ae.nextStop){const _=(Math.sin(t*4)+1)/2;e.strokeStyle=`rgba(255, 200, 61, ${.85-_*.55})`,e.lineWidth=2.2,e.beginPath(),e.arc(u,d,7+_*8,0,Math.PI*2),e.stroke(),e.fillStyle="#ffd15c",e.beginPath(),e.arc(u,d,5,0,Math.PI*2),e.fill(),e.strokeStyle="#12161e",e.lineWidth=1.6,e.stroke()}else e.fillStyle=h<a?"rgba(120, 220, 160, 0.9)":"rgba(225, 232, 244, 0.55)",e.beginPath(),e.arc(u,d,3.1,0,Math.PI*2),e.fill()});const c=Wn(Ae.pose.x),o=Xn(Ae.pose.z);e.save(),e.translate(c,o),e.shadowColor="rgba(255, 205, 80, 0.95)",e.shadowBlur=12,e.fillStyle="#ffffff",e.beginPath(),e.arc(0,0,9,0,Math.PI*2),e.fillStyle="rgba(255,255,255,0.14)",e.fill(),e.beginPath(),e.rotate(Math.PI-Ae.pose.yaw),e.moveTo(0,-10),e.lineTo(7,8),e.lineTo(0,4.5),e.lineTo(-7,8),e.closePath(),e.fillStyle="#ffffff",e.fill(),e.strokeStyle="#111722",e.lineWidth=1.6,e.stroke(),e.restore(),e.fillStyle="rgba(255,255,255,0.6)",e.font='800 13px "Manrope Variable", sans-serif',e.textAlign="center",e.textBaseline="middle",e.fillText("Пн",16,17),e.strokeStyle="rgba(255,255,255,0.35)",e.lineWidth=1.5,e.beginPath(),e.moveTo(16,24),e.lineTo(16,34),e.lineTo(12,29),e.moveTo(16,34),e.lineTo(20,29),e.stroke(),e.strokeStyle="rgba(255,255,255,0.08)",e.lineWidth=2,e.strokeRect(1,1,hn-2,hn-2)}const Mf=new Set(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"]);window.addEventListener("keydown",i=>{if(!(i.target&&(i.target.tagName==="INPUT"||i.target.tagName==="TEXTAREA"))&&Oi){if(Pt==="garage"){i.code==="ArrowLeft"||i.code==="KeyA"?(i.preventDefault(),Jn(yn-1),Ye.init(),Ye.ui()):i.code==="ArrowRight"||i.code==="KeyD"?(i.preventDefault(),Jn(yn+1),Ye.init(),Ye.ui()):i.code==="Enter"&&!i.repeat?(i.preventDefault(),Dl()):i.code==="Digit1"?Ri("day"):i.code==="Digit2"?Ri("sunset"):i.code==="Digit3"?Ri("night"):i.code==="KeyR"&&!i.repeat&&(Jn(Math.floor(Math.random()*di.length)),Ye.init(),Ye.ui());return}if(bn){if(i.repeat)return;i.code==="Enter"?(i.preventDefault(),Vg()):(i.code==="Escape"||i.code==="KeyP")&&kn==="pause"&&(i.preventDefault(),io());return}if(Ae.setKey(i.code,!0)){Mf.has(i.code)&&i.preventDefault(),Ye.init();return}if(!i.repeat)if(i.code==="KeyP"||i.code==="Escape")i.preventDefault(),lr();else if(i.code==="KeyC")Ae.cycleCamera();else if(i.code==="KeyT"){const e=bs[(bs.indexOf(ti)+1)%bs.length];Ri(e,!0),In(`Час доби: ${vi[ti].label}`,"",1500)}else i.code==="KeyR"?Ae.rescue():i.code==="KeyH"?Ye.horn():i.code==="KeyM"&&mf()}});window.addEventListener("keyup",i=>{!Oi||!Ae||Pt==="driving"&&Ae.setKey(i.code,!1)&&Mf.has(i.code)&&i.preventDefault()});window.addEventListener("blur",()=>{Oi&&(Ae&&Ae.clearInput(),Ol(),Pt==="driving"&&!kt&&!bn&&lr())});document.addEventListener("visibilitychange",()=>{document.hidden&&Oi&&Pt==="driving"&&!kt&&!bn&&lr()});let Ua=null,Zo=0;Qi.addEventListener("pointerdown",i=>{if(!(Pt!=="garage"||!Oi||i.button>0)){Ua=i.pointerId,Zo=i.clientX,Et.beginDrag();try{Qi.setPointerCapture(i.pointerId)}catch{}Ge("drag-hint").classList.add("fade")}});Qi.addEventListener("pointermove",i=>{if(Ua!==i.pointerId)return;const e=i.clientX-Zo;Zo=i.clientX,Et.dragBy(e)});const xf=i=>{Ua===i.pointerId&&(Ua=null,Et.endDrag())};Qi.addEventListener("pointerup",xf);Qi.addEventListener("pointercancel",xf);Qi.addEventListener("contextmenu",i=>i.preventDefault());Ge("pause-btn").addEventListener("click",()=>{Pt==="driving"&&lr()});Ge("cam-btn").addEventListener("click",()=>{Pt==="driving"&&Ae.cycleCamera()});Ge("time-btn").addEventListener("click",()=>{if(Pt!=="driving")return;const i=bs[(bs.indexOf(ti)+1)%bs.length];Ri(i,!0),In(`Час доби: ${vi[ti].label}`,"",1500)});Ge("sound-btn").addEventListener("click",()=>{Ye.init(),mf()});Ge("reset-btn").addEventListener("click",()=>{Pt==="driving"&&!kt&&(Ye.init(),Ae.rescue())});function Ol(){if(document.querySelectorAll("#touch-controls [data-touch]").forEach(i=>i.classList.remove("pressed")),Ae)for(const i of Object.keys(Ae.touch))Ae.touch[i]=!1}document.querySelectorAll("#touch-controls [data-touch]").forEach(i=>{const e=i.dataset.touch,t=s=>{if(s.preventDefault(),!(Pt!=="driving"||kt)){try{i.setPointerCapture(s.pointerId)}catch{}Ae.touch[e]=!0,i.classList.add("pressed"),Ye.init(),Ye.enabled&&!kt&&Ye.startEngine()}},n=s=>{s&&s.preventDefault(),Ae.touch[e]=!1,i.classList.remove("pressed")};i.addEventListener("pointerdown",t),i.addEventListener("pointerup",n),i.addEventListener("pointercancel",n),i.addEventListener("lostpointercapture",n),i.addEventListener("contextmenu",s=>s.preventDefault())});document.addEventListener("visibilitychange",()=>{document.hidden&&Ye&&Ye.stopEngine()});function Ko(i){if(!Oi||$o)return;requestAnimationFrame(Ko);const e=Math.min(.05,Math.max(0,(i-Fi)/1e3));if(Fi=i,Pt==="garage"){Et.update(e,!0),Wt.toneMappingExposure=Et.exposure,Et.render();return}Pt==="driving"&&(Ae.update(kt?0:e),Wt.render(Yi,Ti),kt||Ye.updateEngine(Math.abs(Ae.pose.speed)/Math.max(1,Ae.bus.topSpeed/3.6),Ae.input.up||Ae.touch.gas,Math.abs(Ae.pose.speed)>.15),_f(),kt||vf(i))}Og().catch(i=>{console.error(i),pf("Помилка запуску гри: "+(i&&i.message?i.message:i))});
