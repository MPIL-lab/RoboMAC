import{b as Va,a as Wa,j as re,T as Xa}from"./App.CCes6bV_.js";import{r as Xe}from"./index.DLkBFFtG.js";/* empty css                           *//**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ss="187",cn={ROTATE:0,DOLLY:1,PAN:2},ln={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Ya=0,Ls=1,qa=2,_i=1,Ka=2,Cn=3,Wt=0,Ne=1,xt=2,hn=0,Ln=1,Ds=2,Is=3,Ns=4,Za=5,on=100,$a=101,Ja=102,Qa=103,ja=104,eo=200,to=201,no=202,io=203,Gr=204,Hr=205,so=206,ro=207,ao=208,oo=209,lo=210,co=211,ho=212,uo=213,fo=214,p1=0,m1=1,g1=2,Nn=3,_1=4,x1=5,v1=6,S1=7,kr=0,po=1,mo=2,St=0,Vr=1,Wr=2,Xr=3,Yr=4,qr=5,Kr=6,Zr=7,$r=300,dn=301,Un=302,zi=303,Gi=304,M1=1e3,vt=1001,E1=1002,Ee=1003,go=1004,Wn=1005,Ie=1006,Hi=1007,Dt=1008,Be=1009,Jr=1010,Qr=1011,Fn=1012,rs=1013,lt=1014,Qe=1015,ct=1016,as=1017,os=1018,fn=1020,jr=35902,ea=35899,ta=1021,na=1022,at=1023,Nt=1026,It=1027,ls=1028,cs=1029,Xt=1030,hs=1031,us=1033,xi=33776,vi=33777,Si=33778,Mi=33779,y1=35840,T1=35841,b1=35842,A1=35843,R1=36196,w1=37492,C1=37496,P1=37488,L1=37489,Ti=37490,D1=37491,I1=37808,N1=37809,U1=37810,F1=37811,O1=37812,B1=37813,z1=37814,G1=37815,H1=37816,k1=37817,V1=37818,W1=37819,X1=37820,Y1=37821,q1=36492,K1=36494,Z1=36495,$1=36283,J1=36284,bi=36285,Q1=36286,_o=3200,j1=0,xo=1,Lt="",Oe="srgb",Ai="srgb-linear",Ri="linear",J0="srgb",ki=7680,vo=519,So=512,Mo=513,Eo=514,ia=515,yo=516,To=517,sa=518,ra=519,bo=35044,Ao=35048,Us="300 es",je=2e3,On=2001;function Ro(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function wi(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function wo(){const i=wi("canvas");return i.style.display="block",i}const Fs={};function Os(...i){const e="THREE."+i.shift();console.log(e,...i)}function aa(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function R0(...i){i=aa(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function q0(...i){i=aa(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Ei(...i){const e=i.join(" ");e in Fs||(Fs[e]=!0,R0(...i))}function Co(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const Po={[p1]:p1,[g1]:v1,[_1]:_1,[Nn]:x1,[m1]:m1,[v1]:g1,[S1]:S1,[x1]:Nn};class Ut{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const be=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Bs=1234567;const Dn=Math.PI/180,Bn=180/Math.PI;function gn(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(be[i&255]+be[i>>8&255]+be[i>>16&255]+be[i>>24&255]+"-"+be[e&255]+be[e>>8&255]+"-"+be[e>>16&15|64]+be[e>>24&255]+"-"+be[t&63|128]+be[t>>8&255]+"-"+be[t>>16&255]+be[t>>24&255]+be[n&255]+be[n>>8&255]+be[n>>16&255]+be[n>>24&255]).toLowerCase()}function B0(i,e,t){return Math.max(e,Math.min(t,i))}function ds(i,e){return(i%e+e)%e}function Lo(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Do(i,e,t){return i!==e?(t-i)/(e-i):0}function In(i,e,t){return(1-t)*i+t*e}function Io(i,e,t,n){return In(i,e,1-Math.exp(-t*n))}function No(i,e=1){return e-Math.abs(ds(i,e*2)-e)}function Uo(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Fo(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Oo(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Bo(i,e){return i+Math.random()*(e-i)}function zo(i){return i*(.5-Math.random())}function Go(i){i!==void 0&&(Bs=i);let e=Bs+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Ho(i){return i*Dn}function ko(i){return i*Bn}function Vo(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Wo(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function oa(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Xo(i,e,t,n,s){const r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),h=a((e+n)/2),p=r((e-n)/2),u=a((e-n)/2),f=r((n-e)/2),x=a((n-e)/2);switch(s){case"XYX":i.set(o*h,c*p,c*u,o*l);break;case"YZY":i.set(c*u,o*h,c*p,o*l);break;case"ZXZ":i.set(c*p,c*u,o*h,o*l);break;case"XZX":i.set(o*h,c*x,c*f,o*l);break;case"YXY":i.set(c*f,o*h,c*x,o*l);break;case"ZYZ":i.set(c*x,c*f,o*h,o*l);break;default:R0("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function fs(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function la(i,e){if(e.constructor===Float32Array)return i;const t=fs(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function ca(i,e){if(e.constructor===Float32Array)return i;const t=fs(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}const ha={DEG2RAD:Dn,RAD2DEG:Bn,generateUUID:gn,clamp:B0,euclideanModulo:ds,mapLinear:Lo,inverseLerp:Do,lerp:In,damp:Io,pingpong:No,smoothstep:Uo,smootherstep:Fo,randInt:Oo,randFloat:Bo,randFloatSpread:zo,seededRandom:Go,degToRad:Ho,radToDeg:ko,isPowerOfTwo:Vo,ceilPowerOfTwo:Wo,floorPowerOfTwo:oa,setQuaternionFromProperEuler:Xo,normalize:ca,denormalize:la};class N0{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=B0(this.x,e.x,t.x),this.y=B0(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=B0(this.x,e,t),this.y=B0(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(B0(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(B0(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class tt{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],p=n[s+3],u=r[a+0],f=r[a+1],x=r[a+2],S=r[a+3];if(p!==S||c!==u||l!==f||h!==x){let m=c*u+l*f+h*x+p*S;m<0&&(u=-u,f=-f,x=-x,S=-S,m=-m);let d=1-o;if(m<.9995){const M=Math.acos(m),A=Math.sin(M);d=Math.sin(d*M)/A,o=Math.sin(o*M)/A,c=c*d+u*o,l=l*d+f*o,h=h*d+x*o,p=p*d+S*o}else{c=c*d+u*o,l=l*d+f*o,h=h*d+x*o,p=p*d+S*o;const M=1/Math.sqrt(c*c+l*l+h*h+p*p);c*=M,l*=M,h*=M,p*=M}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=p}static multiplyQuaternionsFlat(e,t,n,s,r,a){const o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],p=r[a],u=r[a+1],f=r[a+2],x=r[a+3];return e[t]=o*x+h*p+c*f-l*u,e[t+1]=c*x+h*u+l*p-o*f,e[t+2]=l*x+h*f+o*u-c*p,e[t+3]=h*x-o*p-c*u-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),p=o(r/2),u=c(n/2),f=c(s/2),x=c(r/2);switch(a){case"XYZ":this._x=u*h*p+l*f*x,this._y=l*f*p-u*h*x,this._z=l*h*x+u*f*p,this._w=l*h*p-u*f*x;break;case"YXZ":this._x=u*h*p+l*f*x,this._y=l*f*p-u*h*x,this._z=l*h*x-u*f*p,this._w=l*h*p+u*f*x;break;case"ZXY":this._x=u*h*p-l*f*x,this._y=l*f*p+u*h*x,this._z=l*h*x+u*f*p,this._w=l*h*p-u*f*x;break;case"ZYX":this._x=u*h*p-l*f*x,this._y=l*f*p+u*h*x,this._z=l*h*x-u*f*p,this._w=l*h*p+u*f*x;break;case"YZX":this._x=u*h*p+l*f*x,this._y=l*f*p+u*h*x,this._z=l*h*x-u*f*p,this._w=l*h*p-u*f*x;break;case"XZY":this._x=u*h*p-l*f*x,this._y=l*f*p-u*h*x,this._z=l*h*x+u*f*p,this._w=l*h*p+u*f*x;break;default:R0("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],p=t[10],u=n+o+p;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(n>o&&n>p){const f=2*Math.sqrt(1+n-o-p);this._w=(h-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>p){const f=2*Math.sqrt(1+o-n-p);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+h)/f}else{const f=2*Math.sqrt(1+p-n-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(B0(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){const l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class U{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(zs.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(zs.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),h=2*(o*t-r*s),p=2*(r*n-a*t);return this.x=t+c*l+a*p-o*h,this.y=n+c*h+o*l-r*p,this.z=s+c*p+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=B0(this.x,e.x,t.x),this.y=B0(this.y,e.y,t.y),this.z=B0(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=B0(this.x,e,t),this.y=B0(this.y,e,t),this.z=B0(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(B0(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Vi.copy(this).projectOnVector(e),this.sub(Vi)}reflect(e){return this.sub(Vi.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(B0(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Vi=new U,zs=new tt;class I0{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){const h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],p=n[7],u=n[2],f=n[5],x=n[8],S=s[0],m=s[3],d=s[6],M=s[1],A=s[4],T=s[7],R=s[2],b=s[5],g=s[8];return r[0]=a*S+o*M+c*R,r[3]=a*m+o*A+c*b,r[6]=a*d+o*T+c*g,r[1]=l*S+h*M+p*R,r[4]=l*m+h*A+p*b,r[7]=l*d+h*T+p*g,r[2]=u*S+f*M+x*R,r[5]=u*m+f*A+x*b,r[8]=u*d+f*T+x*g,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],p=h*a-o*l,u=o*c-h*r,f=l*r-a*c,x=t*p+n*u+s*f;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);const S=1/x;return e[0]=p*S,e[1]=(s*l-h*n)*S,e[2]=(o*n-s*a)*S,e[3]=u*S,e[4]=(h*t-s*c)*S,e[5]=(s*r-o*t)*S,e[6]=f*S,e[7]=(n*c-l*t)*S,e[8]=(a*t-n*r)*S,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return Ei("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Wi.makeScale(e,t)),this}rotate(e){return Ei("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Wi.makeRotation(-e)),this}translate(e,t){return Ei("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Wi.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Wi=new I0,Gs=new I0().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Hs=new I0().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Yo(){const i={enabled:!0,workingColorSpace:Ai,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===J0&&(s.r=Mt(s.r),s.g=Mt(s.g),s.b=Mt(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===J0&&(s.r=un(s.r),s.g=un(s.g),s.b=un(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Lt?Ri:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ai]:{primaries:e,whitePoint:n,transfer:Ri,toXYZ:Gs,fromXYZ:Hs,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Oe},outputColorSpaceConfig:{drawingBufferColorSpace:Oe}},[Oe]:{primaries:e,whitePoint:n,transfer:J0,toXYZ:Gs,fromXYZ:Hs,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Oe}}}),i}const V0=Yo();function Mt(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function un(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let qt;class qo{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{qt===void 0&&(qt=wi("canvas")),qt.width=e.width,qt.height=e.height;const s=qt.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=qt}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=wi("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Mt(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Mt(t[n]/255)*255):t[n]=Mt(t[n]);return{data:t,width:e.width,height:e.height}}else return R0("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Ko=0;class ps{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ko++}),this.uuid=gn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Xi(s[a].image)):r.push(Xi(s[a]))}else r=Xi(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function Xi(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?qo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(R0("Texture: Unable to serialize Texture."),{})}let Zo=0;const Yi=new U;class Ce extends Ut{constructor(e=Ce.DEFAULT_IMAGE,t=Ce.DEFAULT_MAPPING,n=vt,s=vt,r=Ie,a=Dt,o=at,c=Be,l=Ce.DEFAULT_ANISOTROPY,h=Lt){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zo++}),this.uuid=gn(),this.name="",this.source=new ps(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new N0(0,0),this.repeat=new N0(1,1),this.center=new N0(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new I0,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Yi).x}get height(){return this.source.getSize(Yi).y}get depth(){return this.source.getSize(Yi).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){R0(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){R0(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==$r)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case M1:e.x=e.x-Math.floor(e.x);break;case vt:e.x=e.x<0?0:1;break;case E1:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case M1:e.y=e.y-Math.floor(e.y);break;case vt:e.y=e.y<0?0:1;break;case E1:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Ce.DEFAULT_IMAGE=null;Ce.DEFAULT_MAPPING=$r;Ce.DEFAULT_ANISOTROPY=1;class ae{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const c=e.elements,l=c[0],h=c[4],p=c[8],u=c[1],f=c[5],x=c[9],S=c[2],m=c[6],d=c[10];if(Math.abs(h-u)<.01&&Math.abs(p-S)<.01&&Math.abs(x-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(p+S)<.1&&Math.abs(x+m)<.1&&Math.abs(l+f+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const A=(l+1)/2,T=(f+1)/2,R=(d+1)/2,b=(h+u)/4,g=(p+S)/4,E=(x+m)/4;return A>T&&A>R?A<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(A),s=b/n,r=g/n):T>R?T<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(T),n=b/s,r=E/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=g/r,s=E/r),this.set(n,s,r,t),this}let M=Math.sqrt((m-x)*(m-x)+(p-S)*(p-S)+(u-h)*(u-h));return Math.abs(M)<.001&&(M=1),this.x=(m-x)/M,this.y=(p-S)/M,this.z=(u-h)/M,this.w=Math.acos((l+f+d-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=B0(this.x,e.x,t.x),this.y=B0(this.y,e.y,t.y),this.z=B0(this.z,e.z,t.z),this.w=B0(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=B0(this.x,e,t),this.y=B0(this.y,e,t),this.z=B0(this.z,e,t),this.w=B0(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(B0(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class $o extends Ut{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ie,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ae(0,0,e,t),this.scissorTest=!1,this.viewport=new ae(0,0,e,t),this.textures=[];const s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Ce({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Ie,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new ps(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ot extends $o{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class ua extends Ce{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ee,this.minFilter=Ee,this.wrapR=vt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Jo extends Ce{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ee,this.minFilter=Ee,this.wrapR=vt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class X0{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,c,l,h,p,u,f,x,S,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,h,p,u,f,x,S,m)}set(e,t,n,s,r,a,o,c,l,h,p,u,f,x,S,m){const d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=c,d[2]=l,d[6]=h,d[10]=p,d[14]=u,d[3]=f,d[7]=x,d[11]=S,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new X0().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,s=1/Kt.setFromMatrixColumn(e,0).length(),r=1/Kt.setFromMatrixColumn(e,1).length(),a=1/Kt.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),p=Math.sin(r);if(e.order==="XYZ"){const u=a*h,f=a*p,x=o*h,S=o*p;t[0]=c*h,t[4]=-c*p,t[8]=l,t[1]=f+x*l,t[5]=u-S*l,t[9]=-o*c,t[2]=S-u*l,t[6]=x+f*l,t[10]=a*c}else if(e.order==="YXZ"){const u=c*h,f=c*p,x=l*h,S=l*p;t[0]=u+S*o,t[4]=x*o-f,t[8]=a*l,t[1]=a*p,t[5]=a*h,t[9]=-o,t[2]=f*o-x,t[6]=S+u*o,t[10]=a*c}else if(e.order==="ZXY"){const u=c*h,f=c*p,x=l*h,S=l*p;t[0]=u-S*o,t[4]=-a*p,t[8]=x+f*o,t[1]=f+x*o,t[5]=a*h,t[9]=S-u*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){const u=a*h,f=a*p,x=o*h,S=o*p;t[0]=c*h,t[4]=x*l-f,t[8]=u*l+S,t[1]=c*p,t[5]=S*l+u,t[9]=f*l-x,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){const u=a*c,f=a*l,x=o*c,S=o*l;t[0]=c*h,t[4]=S-u*p,t[8]=x*p+f,t[1]=p,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=f*p+x,t[10]=u-S*p}else if(e.order==="XZY"){const u=a*c,f=a*l,x=o*c,S=o*l;t[0]=c*h,t[4]=-p,t[8]=l*h,t[1]=u*p+S,t[5]=a*h,t[9]=f*p-x,t[2]=x*p-f,t[6]=o*h,t[10]=S*p+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Qo,e,jo)}lookAt(e,t,n){const s=this.elements;return Ue.subVectors(e,t),Ue.lengthSq()===0&&(Ue.z=1),Ue.normalize(),At.crossVectors(n,Ue),At.lengthSq()===0&&(Math.abs(n.z)===1?Ue.x+=1e-4:Ue.z+=1e-4,Ue.normalize(),At.crossVectors(n,Ue)),At.normalize(),Xn.crossVectors(Ue,At),s[0]=At.x,s[4]=Xn.x,s[8]=Ue.x,s[1]=At.y,s[5]=Xn.y,s[9]=Ue.y,s[2]=At.z,s[6]=Xn.z,s[10]=Ue.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],p=n[5],u=n[9],f=n[13],x=n[2],S=n[6],m=n[10],d=n[14],M=n[3],A=n[7],T=n[11],R=n[15],b=s[0],g=s[4],E=s[8],N=s[12],L=s[1],D=s[5],z=s[9],Y=s[13],w=s[2],G=s[6],V=s[10],H=s[14],j=s[3],W=s[7],Q=s[11],e0=s[15];return r[0]=a*b+o*L+c*w+l*j,r[4]=a*g+o*D+c*G+l*W,r[8]=a*E+o*z+c*V+l*Q,r[12]=a*N+o*Y+c*H+l*e0,r[1]=h*b+p*L+u*w+f*j,r[5]=h*g+p*D+u*G+f*W,r[9]=h*E+p*z+u*V+f*Q,r[13]=h*N+p*Y+u*H+f*e0,r[2]=x*b+S*L+m*w+d*j,r[6]=x*g+S*D+m*G+d*W,r[10]=x*E+S*z+m*V+d*Q,r[14]=x*N+S*Y+m*H+d*e0,r[3]=M*b+A*L+T*w+R*j,r[7]=M*g+A*D+T*G+R*W,r[11]=M*E+A*z+T*V+R*Q,r[15]=M*N+A*Y+T*H+R*e0,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],p=e[6],u=e[10],f=e[14],x=e[3],S=e[7],m=e[11],d=e[15],M=c*f-l*u,A=o*f-l*p,T=o*u-c*p,R=a*f-l*h,b=a*u-c*h,g=a*p-o*h;return t*(S*M-m*A+d*T)-n*(x*M-m*R+d*b)+s*(x*A-S*R+d*g)-r*(x*T-S*b+m*g)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],h=e[10];return t*(a*h-o*l)-n*(r*h-o*c)+s*(r*l-a*c)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],p=e[9],u=e[10],f=e[11],x=e[12],S=e[13],m=e[14],d=e[15],M=t*o-n*a,A=t*c-s*a,T=t*l-r*a,R=n*c-s*o,b=n*l-r*o,g=s*l-r*c,E=h*S-p*x,N=h*m-u*x,L=h*d-f*x,D=p*m-u*S,z=p*d-f*S,Y=u*d-f*m,w=M*Y-A*z+T*D+R*L-b*N+g*E;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const G=1/w;return e[0]=(o*Y-c*z+l*D)*G,e[1]=(s*z-n*Y-r*D)*G,e[2]=(S*g-m*b+d*R)*G,e[3]=(u*b-p*g-f*R)*G,e[4]=(c*L-a*Y-l*N)*G,e[5]=(t*Y-s*L+r*N)*G,e[6]=(m*T-x*g-d*A)*G,e[7]=(h*g-u*T+f*A)*G,e[8]=(a*z-o*L+l*E)*G,e[9]=(n*L-t*z-r*E)*G,e[10]=(x*b-S*T+d*M)*G,e[11]=(p*T-h*b-f*M)*G,e[12]=(o*N-a*D-c*E)*G,e[13]=(t*D-n*N+s*E)*G,e[14]=(S*A-x*R-m*M)*G,e[15]=(h*R-p*A+u*M)*G,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,p=o+o,u=r*l,f=r*h,x=r*p,S=a*h,m=a*p,d=o*p,M=c*l,A=c*h,T=c*p,R=n.x,b=n.y,g=n.z;return s[0]=(1-(S+d))*R,s[1]=(f+T)*R,s[2]=(x-A)*R,s[3]=0,s[4]=(f-T)*b,s[5]=(1-(u+d))*b,s[6]=(m+M)*b,s[7]=0,s[8]=(x+A)*g,s[9]=(m-M)*g,s[10]=(1-(u+S))*g,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Kt.set(s[0],s[1],s[2]).length();const o=Kt.set(s[4],s[5],s[6]).length(),c=Kt.set(s[8],s[9],s[10]).length();r<0&&(a=-a),qe.copy(this);const l=1/a,h=1/o,p=1/c;return qe.elements[0]*=l,qe.elements[1]*=l,qe.elements[2]*=l,qe.elements[4]*=h,qe.elements[5]*=h,qe.elements[6]*=h,qe.elements[8]*=p,qe.elements[9]*=p,qe.elements[10]*=p,t.setFromRotationMatrix(qe),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,s,r,a,o=je,c=!1){const l=this.elements,h=2*r/(t-e),p=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s);let x,S;if(c)x=r/(a-r),S=a*r/(a-r);else if(o===je)x=-(a+r)/(a-r),S=-2*a*r/(a-r);else if(o===On)x=-a/(a-r),S=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=p,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=S,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=je,c=!1){const l=this.elements,h=2/(t-e),p=2/(n-s),u=-(t+e)/(t-e),f=-(n+s)/(n-s);let x,S;if(c)x=1/(a-r),S=a/(a-r);else if(o===je)x=-2/(a-r),S=-(a+r)/(a-r);else if(o===On)x=-1/(a-r),S=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=p,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=x,l[14]=S,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Kt=new U,qe=new X0,Qo=new U(0,0,0),jo=new U(1,1,1),At=new U,Xn=new U,Ue=new U,ks=new X0,Vs=new tt;class Et{constructor(e=0,t=0,n=0,s=Et.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],p=s[2],u=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(B0(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-B0(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(B0(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-p,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-B0(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(B0(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-B0(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:R0("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ks.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ks,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Vs.setFromEuler(this),this.setFromQuaternion(Vs,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Et.DEFAULT_ORDER="XYZ";class da{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let e2=0;const Ws=new U,Zt=new tt,ut=new X0,Yn=new U,Mn=new U,t2=new U,n2=new tt,Xs=new U(1,0,0),Ys=new U(0,1,0),qs=new U(0,0,1),Ks={type:"added"},i2={type:"removed"},$t={type:"childadded",child:null},qi={type:"childremoved",child:null};class ve extends Ut{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:e2++}),this.uuid=gn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ve.DEFAULT_UP.clone();const e=new U,t=new Et,n=new tt,s=new U(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new X0},normalMatrix:{value:new I0}}),this.matrix=new X0,this.matrixWorld=new X0,this.matrixAutoUpdate=ve.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new da,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Zt.setFromAxisAngle(e,t),this.quaternion.multiply(Zt),this}rotateOnWorldAxis(e,t){return Zt.setFromAxisAngle(e,t),this.quaternion.premultiply(Zt),this}rotateX(e){return this.rotateOnAxis(Xs,e)}rotateY(e){return this.rotateOnAxis(Ys,e)}rotateZ(e){return this.rotateOnAxis(qs,e)}translateOnAxis(e,t){return Ws.copy(e).applyQuaternion(this.quaternion),this.position.add(Ws.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Xs,e)}translateY(e){return this.translateOnAxis(Ys,e)}translateZ(e){return this.translateOnAxis(qs,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ut.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Yn.copy(e):Yn.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Mn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ut.lookAt(Mn,Yn,this.up):ut.lookAt(Yn,Mn,this.up),this.quaternion.setFromRotationMatrix(ut),s&&(ut.extractRotation(s.matrixWorld),Zt.setFromRotationMatrix(ut),this.quaternion.premultiply(Zt.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(q0("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ks),$t.child=e,this.dispatchEvent($t),$t.child=null):q0("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(i2),qi.child=e,this.dispatchEvent(qi),qi.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ut.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ut.multiply(e.parent.matrixWorld)),e.applyMatrix4(ut),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ks),$t.child=e,this.dispatchEvent($t),$t.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mn,e,t2),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mn,n2,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const p=c[l];r(e.shapes,p)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){const o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),p=a(e.shapes),u=a(e.skeletons),f=a(e.animations),x=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),p.length>0&&(n.shapes=p),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(o){const c=[];for(const l in o){const h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}ve.DEFAULT_UP=new U(0,1,0);ve.DEFAULT_MATRIX_AUTO_UPDATE=!0;ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class qn extends ve{constructor(){super(),this.isGroup=!0,this.type="Group"}}const s2={type:"move"};class Ki{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(const S of e.hand.values()){const m=t.getJointPose(S,n),d=this._getHandJoint(l,S);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}const h=l.joints["index-finger-tip"],p=l.joints["thumb-tip"],u=h.position.distanceTo(p.position),f=.02,x=.005;l.inputState.pinching&&u>f+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=f-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(s2)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new qn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const fa={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Rt={h:0,s:0,l:0},Kn={h:0,s:0,l:0};function Zi(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class z0{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Oe){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,V0.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=V0.workingColorSpace){return this.r=e,this.g=t,this.b=n,V0.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=V0.workingColorSpace){if(e=ds(e,1),t=B0(t,0,1),n=B0(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Zi(a,r,e+1/3),this.g=Zi(a,r,e),this.b=Zi(a,r,e-1/3)}return V0.colorSpaceToWorking(this,s),this}setStyle(e,t=Oe){function n(r){r!==void 0&&parseFloat(r)<1&&R0("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:R0("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);R0("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Oe){const n=fa[e.toLowerCase()];return n!==void 0?this.setHex(n,t):R0("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Mt(e.r),this.g=Mt(e.g),this.b=Mt(e.b),this}copyLinearToSRGB(e){return this.r=un(e.r),this.g=un(e.g),this.b=un(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Oe){return V0.workingToColorSpace(Ae.copy(this),e),Math.round(B0(Ae.r*255,0,255))*65536+Math.round(B0(Ae.g*255,0,255))*256+Math.round(B0(Ae.b*255,0,255))}getHexString(e=Oe){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=V0.workingColorSpace){V0.workingToColorSpace(Ae.copy(this),t);const n=Ae.r,s=Ae.g,r=Ae.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let c,l;const h=(o+a)/2;if(o===a)c=0,l=0;else{const p=a-o;switch(l=h<=.5?p/(a+o):p/(2-a-o),a){case n:c=(s-r)/p+(s<r?6:0);break;case s:c=(r-n)/p+2;break;case r:c=(n-s)/p+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=V0.workingColorSpace){return V0.workingToColorSpace(Ae.copy(this),t),e.r=Ae.r,e.g=Ae.g,e.b=Ae.b,e}getStyle(e=Oe){V0.workingToColorSpace(Ae.copy(this),e);const t=Ae.r,n=Ae.g,s=Ae.b;return e!==Oe?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Rt),this.setHSL(Rt.h+e,Rt.s+t,Rt.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Rt),e.getHSL(Kn);const n=In(Rt.h,Kn.h,t),s=In(Rt.s,Kn.s,t),r=In(Rt.l,Kn.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ae=new z0;z0.NAMES=fa;class Zs extends ve{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Et,this.environmentIntensity=1,this.environmentRotation=new Et,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Ke=new U,dt=new U,$i=new U,ft=new U,Jt=new U,Qt=new U,$s=new U,Ji=new U,Qi=new U,ji=new U,e1=new ae,t1=new ae,n1=new ae;class Je{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Ke.subVectors(e,t),s.cross(Ke);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Ke.subVectors(s,t),dt.subVectors(n,t),$i.subVectors(e,t);const a=Ke.dot(Ke),o=Ke.dot(dt),c=Ke.dot($i),l=dt.dot(dt),h=dt.dot($i),p=a*l-o*o;if(p===0)return r.set(0,0,0),null;const u=1/p,f=(l*c-o*h)*u,x=(a*h-o*c)*u;return r.set(1-f-x,x,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ft)===null?!1:ft.x>=0&&ft.y>=0&&ft.x+ft.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,ft)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ft.x),c.addScaledVector(a,ft.y),c.addScaledVector(o,ft.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return e1.setScalar(0),t1.setScalar(0),n1.setScalar(0),e1.fromBufferAttribute(e,t),t1.fromBufferAttribute(e,n),n1.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(e1,r.x),a.addScaledVector(t1,r.y),a.addScaledVector(n1,r.z),a}static isFrontFacing(e,t,n,s){return Ke.subVectors(n,t),dt.subVectors(e,t),Ke.cross(dt).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ke.subVectors(this.c,this.b),dt.subVectors(this.a,this.b),Ke.cross(dt).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Je.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Je.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return Je.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return Je.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Je.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let a,o;Jt.subVectors(s,n),Qt.subVectors(r,n),Ji.subVectors(e,n);const c=Jt.dot(Ji),l=Qt.dot(Ji);if(c<=0&&l<=0)return t.copy(n);Qi.subVectors(e,s);const h=Jt.dot(Qi),p=Qt.dot(Qi);if(h>=0&&p<=h)return t.copy(s);const u=c*p-h*l;if(u<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),t.copy(n).addScaledVector(Jt,a);ji.subVectors(e,r);const f=Jt.dot(ji),x=Qt.dot(ji);if(x>=0&&f<=x)return t.copy(r);const S=f*l-c*x;if(S<=0&&l>=0&&x<=0)return o=l/(l-x),t.copy(n).addScaledVector(Qt,o);const m=h*x-f*p;if(m<=0&&p-h>=0&&f-x>=0)return $s.subVectors(r,s),o=(p-h)/(p-h+(f-x)),t.copy(s).addScaledVector($s,o);const d=1/(m+S+u);return a=S*d,o=u*d,t.copy(n).addScaledVector(Jt,a).addScaledVector(Qt,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Ft{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ze.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ze.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Ze.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ze):Ze.fromBufferAttribute(r,a),Ze.applyMatrix4(e.matrixWorld),this.expandByPoint(Ze);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Zn.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Zn.copy(n.boundingBox)),Zn.applyMatrix4(e.matrixWorld),this.union(Zn)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ze),Ze.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(En),$n.subVectors(this.max,En),jt.subVectors(e.a,En),en.subVectors(e.b,En),tn.subVectors(e.c,En),wt.subVectors(en,jt),Ct.subVectors(tn,en),Gt.subVectors(jt,tn);let t=[0,-wt.z,wt.y,0,-Ct.z,Ct.y,0,-Gt.z,Gt.y,wt.z,0,-wt.x,Ct.z,0,-Ct.x,Gt.z,0,-Gt.x,-wt.y,wt.x,0,-Ct.y,Ct.x,0,-Gt.y,Gt.x,0];return!i1(t,jt,en,tn,$n)||(t=[1,0,0,0,1,0,0,0,1],!i1(t,jt,en,tn,$n))?!1:(Jn.crossVectors(wt,Ct),t=[Jn.x,Jn.y,Jn.z],i1(t,jt,en,tn,$n))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ze).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ze).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(pt[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),pt[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),pt[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),pt[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),pt[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),pt[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),pt[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),pt[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(pt),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const pt=[new U,new U,new U,new U,new U,new U,new U,new U],Ze=new U,Zn=new Ft,jt=new U,en=new U,tn=new U,wt=new U,Ct=new U,Gt=new U,En=new U,$n=new U,Jn=new U,Ht=new U;function i1(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ht.fromArray(i,r);const o=s.x*Math.abs(Ht.x)+s.y*Math.abs(Ht.y)+s.z*Math.abs(Ht.z),c=e.dot(Ht),l=t.dot(Ht),h=n.dot(Ht);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}const ce=new U,Qn=new N0;let r2=0;class et extends Ut{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:r2++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=bo,this.updateRanges=[],this.gpuType=Qe,this.version=0,this._normalizationScale=e!==void 0?fs(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Qn.fromBufferAttribute(this,t),Qn.applyMatrix3(e),this.setXY(t,Qn.x,Qn.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ce.fromBufferAttribute(this,t),ce.applyMatrix3(e),this.setXYZ(t,ce.x,ce.y,ce.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ce.fromBufferAttribute(this,t),ce.applyMatrix4(e),this.setXYZ(t,ce.x,ce.y,ce.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ce.fromBufferAttribute(this,t),ce.applyNormalMatrix(e),this.setXYZ(t,ce.x,ce.y,ce.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ce.fromBufferAttribute(this,t),ce.transformDirection(e),this.setXYZ(t,ce.x,ce.y,ce.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):la(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):ca(e,this.array)}}class pa extends et{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class ma extends et{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Pe extends et{constructor(e,t,n){super(new Float32Array(e),t,n)}}const a2=new Ft,yn=new U,s1=new U;class _n{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):a2.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;yn.subVectors(e,this.center);const t=yn.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(yn,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(s1.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(yn.copy(e.center).add(s1)),this.expandByPoint(yn.copy(e.center).sub(s1))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let o2=0;const We=new X0,r1=new ve,nn=new U,Fe=new Ft,Tn=new Ft,xe=new U;class ze extends Ut{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:o2++}),this.uuid=gn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ro(e)?ma:pa)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new I0().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return We.makeRotationFromQuaternion(e),this.applyMatrix4(We),this}rotateX(e){return We.makeRotationX(e),this.applyMatrix4(We),this}rotateY(e){return We.makeRotationY(e),this.applyMatrix4(We),this}rotateZ(e){return We.makeRotationZ(e),this.applyMatrix4(We),this}translate(e,t,n){return We.makeTranslation(e,t,n),this.applyMatrix4(We),this}scale(e,t,n){return We.makeScale(e,t,n),this.applyMatrix4(We),this}lookAt(e){return r1.lookAt(e),r1.updateMatrix(),this.applyMatrix4(r1.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(nn).negate(),this.translate(nn.x,nn.y,nn.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Pe(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&R0("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ft);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){q0("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];Fe.setFromBufferAttribute(r),this.morphTargetsRelative?(xe.addVectors(this.boundingBox.min,Fe.min),this.boundingBox.expandByPoint(xe),xe.addVectors(this.boundingBox.max,Fe.max),this.boundingBox.expandByPoint(xe)):(this.boundingBox.expandByPoint(Fe.min),this.boundingBox.expandByPoint(Fe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&q0('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _n);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){q0("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){const n=this.boundingSphere.center;if(Fe.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];Tn.setFromBufferAttribute(o),this.morphTargetsRelative?(xe.addVectors(Fe.min,Tn.min),Fe.expandByPoint(xe),xe.addVectors(Fe.max,Tn.max),Fe.expandByPoint(xe)):(Fe.expandByPoint(Tn.min),Fe.expandByPoint(Tn.max))}Fe.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)xe.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(xe));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)xe.fromBufferAttribute(o,l),c&&(nn.fromBufferAttribute(e,l),xe.add(nn)),s=Math.max(s,n.distanceToSquared(xe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&q0('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){q0("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new et(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],c=[],l=new Uint8Array(n.count);for(let N=0;N<n.count;N++)o[N]=new U,c[N]=new U;const h=new U,p=new U,u=new U,f=new N0,x=new N0,S=new N0,m=new U,d=new U;function M(N,L,D){l[N]=l[L]=l[D]=1,h.fromBufferAttribute(n,N),p.fromBufferAttribute(n,L),u.fromBufferAttribute(n,D),f.fromBufferAttribute(r,N),x.fromBufferAttribute(r,L),S.fromBufferAttribute(r,D),p.sub(h),u.sub(h),x.sub(f),S.sub(f);const z=1/(x.x*S.y-S.x*x.y);isFinite(z)&&(m.copy(p).multiplyScalar(S.y).addScaledVector(u,-x.y).multiplyScalar(z),d.copy(u).multiplyScalar(x.x).addScaledVector(p,-S.x).multiplyScalar(z),o[N].add(m),o[L].add(m),o[D].add(m),c[N].add(d),c[L].add(d),c[D].add(d))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let N=0,L=A.length;N<L;++N){const D=A[N],z=D.start,Y=D.count;for(let w=z,G=z+Y;w<G;w+=3)M(e.getX(w+0),e.getX(w+1),e.getX(w+2))}const T=new U,R=new U,b=new U,g=new U;function E(N){b.fromBufferAttribute(s,N),g.copy(b);const L=o[N];T.copy(L),T.sub(b.multiplyScalar(b.dot(L))).normalize(),R.crossVectors(g,L);const z=R.dot(c[N])<0?-1:1;a.setXYZW(N,T.x,T.y,T.z,z)}for(let N=0,L=n.count;N<L;++N)l[N]&&E(N);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new et(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);const s=new U,r=new U,a=new U,o=new U,c=new U,l=new U,h=new U,p=new U;if(e)for(let u=0,f=e.count;u<f;u+=3){const x=e.getX(u+0),S=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,S),a.fromBufferAttribute(t,m),h.subVectors(a,r),p.subVectors(s,r),h.cross(p),o.fromBufferAttribute(n,x),c.fromBufferAttribute(n,S),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(S,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,f=t.count;u<f;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),p.subVectors(s,r),h.cross(p),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)xe.fromBufferAttribute(e,t),xe.normalize(),e.setXYZ(t,xe.x,xe.y,xe.z)}toNonIndexed(){function e(o,c){const l=o.array,h=o.itemSize,p=o.normalized,u=new l.constructor(c.length*h);let f=0,x=0;for(let S=0,m=c.length;S<m;S++){o.isInterleavedBufferAttribute?f=c[S]*o.data.stride+o.offset:f=c[S]*h;for(let d=0;d<h;d++)u[x++]=l[f++]}return new et(u,h,p)}if(this.index===null)return R0("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new ze,n=this.index.array,s=this.attributes;for(const o in s){const c=s[o],l=e(c,n);t.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let h=0,p=l.length;h<p;h++){const u=l[h],f=e(u,n);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let p=0,u=l.length;p<u;p++){const f=l[p];h.push(f.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(t))}const r=e.morphAttributes;for(const l in r){const h=[],p=r[l];for(let u=0,f=p.length;u<f;u++)h.push(p[u].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let l=0,h=a.length;l<h;l++){const p=a[l];this.addGroup(p.start,p.count,p.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const a1=new U,l2=new U,c2=new I0;class _t{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=a1.subVectors(n,t).cross(l2.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const s=e.delta(a1),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||c2.getNormalMatrix(e),s=this.coplanarPoint(a1).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let h2=0;class xn extends Ut{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:h2++}),this.uuid=gn(),this.name="",this.type="Material",this.blending=Ln,this.side=Wt,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Gr,this.blendDst=Hr,this.blendEquation=on,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new z0(0,0,0),this.blendAlpha=0,this.depthFunc=Nn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=vo,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ki,this.stencilZFail=ki,this.stencilZPass=ki,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){R0(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){R0(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new z0().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new _t().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new N0().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new N0().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const mt=new U,o1=new U,jn=new U,ei=new U;class ms{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,mt)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=mt.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(mt.copy(this.origin).addScaledVector(this.direction,t),mt.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){o1.copy(e).add(t).multiplyScalar(.5),jn.copy(t).sub(e).normalize(),ei.copy(this.origin).sub(o1);const r=e.distanceTo(t)*.5,a=-this.direction.dot(jn),o=ei.dot(this.direction),c=-ei.dot(jn),l=ei.lengthSq(),h=Math.abs(1-a*a);let p,u,f,x;if(h>0)if(p=a*c-o,u=a*o-c,x=r*h,p>=0)if(u>=-x)if(u<=x){const S=1/h;p*=S,u*=S,f=p*(p+a*u+2*o)+u*(a*p+u+2*c)+l}else u=r,p=Math.max(0,-(a*u+o)),f=-p*p+u*(u+2*c)+l;else u=-r,p=Math.max(0,-(a*u+o)),f=-p*p+u*(u+2*c)+l;else u<=-x?(p=Math.max(0,-(-a*r+o)),u=p>0?-r:Math.min(Math.max(-r,-c),r),f=-p*p+u*(u+2*c)+l):u<=x?(p=0,u=Math.min(Math.max(-r,-c),r),f=u*(u+2*c)+l):(p=Math.max(0,-(a*r+o)),u=p>0?r:Math.min(Math.max(-r,-c),r),f=-p*p+u*(u+2*c)+l);else u=a>0?-r:r,p=Math.max(0,-(a*u+o)),f=-p*p+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(o1).addScaledVector(jn,u),f}intersectSphere(e,t){if(e.radius<0)return null;mt.subVectors(e.center,this.origin);const n=mt.dot(this.direction),s=mt.dot(mt)-n*n,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c;const l=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,u=this.origin;return l>=0?(n=(e.min.x-u.x)*l,s=(e.max.x-u.x)*l):(n=(e.max.x-u.x)*l,s=(e.min.x-u.x)*l),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),p>=0?(o=(e.min.z-u.z)*p,c=(e.max.z-u.z)*p):(o=(e.max.z-u.z)*p,c=(e.min.z-u.z)*p),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,mt)!==null}intersectTriangle(e,t,n,s,r){const a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,p=e.x-a.x,u=e.y-a.y,f=e.z-a.z,x=t.x-a.x,S=t.y-a.y,m=t.z-a.z,d=n.x-a.x,M=n.y-a.y,A=n.z-a.z,T=Math.abs(c),R=Math.abs(l),b=Math.abs(h);let g,E,N,L,D,z,Y,w,G,V,H,j;if(T>=R&&T>=b?(N=c,z=p,G=x,j=d,c>=0?(g=l,E=h,L=u,D=f,Y=S,w=m,V=M,H=A):(g=h,E=l,L=f,D=u,Y=m,w=S,V=A,H=M)):R>=b?(N=l,z=u,G=S,j=M,l>=0?(g=h,E=c,L=f,D=p,Y=m,w=x,V=A,H=d):(g=c,E=h,L=p,D=f,Y=x,w=m,V=d,H=A)):(N=h,z=f,G=m,j=A,h>=0?(g=c,E=l,L=p,D=u,Y=x,w=S,V=d,H=M):(g=l,E=c,L=u,D=p,Y=S,w=x,V=M,H=d)),N===0)return null;const W=g/N,Q=E/N,e0=1/N,_0=L-W*z,C0=D-Q*z,Z=Y-W*G,p0=w-Q*G,v0=V-W*j,b0=H-Q*j,m0=v0*p0-b0*Z,D0=_0*b0-C0*v0,oe=Z*C0-p0*_0;if(s){if(m0<0||D0<0||oe<0)return null}else if((m0<0||D0<0||oe<0)&&(m0>0||D0>0||oe>0))return null;const w0=m0+D0+oe;if(w0===0)return null;const Z0=e0*(m0*z+D0*G+oe*j);return(w0>0?Z0<0:Z0>0)?null:this.at(Z0/w0,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class u2 extends xn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new z0(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Et,this.combine=kr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Js=new X0,kt=new ms,ti=new _n,Qs=new U,ni=new U,ii=new U,si=new U,l1=new U,ri=new U,js=new U,ai=new U;class yt extends ve{constructor(e=new ze,t=new u2){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){ri.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=o[c],p=r[c];h!==0&&(l1.fromBufferAttribute(p,e),a?ri.addScaledVector(l1,h):ri.addScaledVector(l1.sub(t),h))}t.add(ri)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ti.copy(n.boundingSphere),ti.applyMatrix4(r),kt.copy(e.ray).recast(e.near),!(ti.containsPoint(kt.origin)===!1&&(kt.intersectSphere(ti,Qs)===null||kt.origin.distanceToSquared(Qs)>(e.far-e.near)**2))&&(Js.copy(r).invert(),kt.copy(e.ray).applyMatrix4(Js),!(n.boundingBox!==null&&kt.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,kt)))}_computeIntersections(e,t,n){let s;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,p=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,S=u.length;x<S;x++){const m=u[x],d=a[m.materialIndex],M=Math.max(m.start,f.start),A=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let T=M,R=A;T<R;T+=3){const b=o.getX(T),g=o.getX(T+1),E=o.getX(T+2);s=oi(this,d,e,n,l,h,p,b,g,E),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const x=Math.max(0,f.start),S=Math.min(o.count,f.start+f.count);for(let m=x,d=S;m<d;m+=3){const M=o.getX(m),A=o.getX(m+1),T=o.getX(m+2);s=oi(this,a,e,n,l,h,p,M,A,T),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let x=0,S=u.length;x<S;x++){const m=u[x],d=a[m.materialIndex],M=Math.max(m.start,f.start),A=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let T=M,R=A;T<R;T+=3){const b=T,g=T+1,E=T+2;s=oi(this,d,e,n,l,h,p,b,g,E),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const x=Math.max(0,f.start),S=Math.min(c.count,f.start+f.count);for(let m=x,d=S;m<d;m+=3){const M=m,A=m+1,T=m+2;s=oi(this,a,e,n,l,h,p,M,A,T),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function d2(i,e,t,n,s,r,a,o){let c;if(e.side===Ne?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===Wt,o),c===null)return null;ai.copy(o),ai.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(ai);return l<t.near||l>t.far?null:{distance:l,point:ai.clone(),object:i}}function oi(i,e,t,n,s,r,a,o,c,l){i.getVertexPosition(o,ni),i.getVertexPosition(c,ii),i.getVertexPosition(l,si);const h=d2(i,e,t,n,ni,ii,si,js);if(h){const p=new U;Je.getBarycoord(js,ni,ii,si,p),s&&(h.uv=Je.getInterpolatedAttribute(s,o,c,l,p,new N0)),r&&(h.uv1=Je.getInterpolatedAttribute(r,o,c,l,p,new N0)),a&&(h.normal=Je.getInterpolatedAttribute(a,o,c,l,p,new U),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:c,c:l,normal:new U,materialIndex:0};Je.getNormal(ni,ii,si,u.normal),h.face=u,h.barycoord=p}return h}class ga extends Ce{constructor(e=null,t=1,n=1,s,r,a,o,c,l=Ee,h=Ee,p,u){super(null,a,o,c,l,h,s,r,p,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class er extends et{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const sn=new X0,tr=new X0,li=[],nr=new Ft,f2=new X0,bn=new yt,An=new _n;class p2 extends yt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new er(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,f2)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ft),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,sn),nr.copy(e.boundingBox).applyMatrix4(sn),this.boundingBox.union(nr)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new _n),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,sn),An.copy(e.boundingSphere).applyMatrix4(sn),this.boundingSphere.union(An)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(bn.geometry=this.geometry,bn.material=this.material,bn.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),An.copy(this.boundingSphere),An.applyMatrix4(n),e.ray.intersectsSphere(An)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,sn),tr.multiplyMatrices(n,sn),bn.matrixWorld=tr,bn.raycast(e,li);for(let a=0,o=li.length;a<o;a++){const c=li[a];c.instanceId=r,c.object=this,t.push(c)}li.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new er(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ga(new Float32Array(s*this.count),s,this.count,ls,Qe));const r=this.morphTexture.source.data.data;let a=0;for(let l=0;l<n.length;l++)a+=n[l];const o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Vt=new _n,m2=new N0(.5,.5),ci=new U;class zn{constructor(e=new _t,t=new _t,n=new _t,s=new _t,r=new _t,a=new _t){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=je,n=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],p=r[5],u=r[6],f=r[7],x=r[8],S=r[9],m=r[10],d=r[11],M=r[12],A=r[13],T=r[14],R=r[15];if(s[0].setComponents(l-a,f-h,d-x,R-M).normalize(),s[1].setComponents(l+a,f+h,d+x,R+M).normalize(),s[2].setComponents(l+o,f+p,d+S,R+A).normalize(),s[3].setComponents(l-o,f-p,d-S,R-A).normalize(),n)s[4].setComponents(c,u,m,T).normalize(),s[5].setComponents(l-c,f-u,d-m,R-T).normalize();else if(s[4].setComponents(l-c,f-u,d-m,R-T).normalize(),t===je)s[5].setComponents(l+c,f+u,d+m,R+T).normalize();else if(t===On)s[5].setComponents(c,u,m,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Vt.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Vt.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Vt)}intersectsSprite(e){Vt.center.set(0,0,0);const t=m2.distanceTo(e.center);return Vt.radius=.7071067811865476+t,Vt.applyMatrix4(e.matrixWorld),this.intersectsSphere(Vt)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(ci.x=s.normal.x>0?e.max.x:e.min.x,ci.y=s.normal.y>0?e.max.y:e.min.y,ci.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ci)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const ir=new X0;class gs{constructor(){this.coordinateSystem=je,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){const r=t[s];ir.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new zn),n[s].setFromProjectionMatrix(ir,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new zn),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new gs().copy(this)}}class Ci extends xn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new z0(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Pi=new U,Li=new U,sr=new X0,Rn=new ms,hi=new _n,c1=new U,rr=new U;class es extends ve{constructor(e=new ze,t=new Ci){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Pi.fromBufferAttribute(t,s-1),Li.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Pi.distanceTo(Li);e.setAttribute("lineDistance",new Pe(n,1))}else R0("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),hi.copy(n.boundingSphere),hi.applyMatrix4(s),hi.radius+=r,e.ray.intersectsSphere(hi)===!1)return;sr.copy(s).invert(),Rn.copy(e.ray).applyMatrix4(sr);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){const f=Math.max(0,a.start),x=Math.min(h.count,a.start+a.count);for(let S=f,m=x-1;S<m;S+=l){const d=h.getX(S),M=h.getX(S+1),A=ui(this,e,Rn,c,d,M,S);A&&t.push(A)}if(this.isLineLoop){const S=h.getX(x-1),m=h.getX(f),d=ui(this,e,Rn,c,S,m,x-1);d&&t.push(d)}}else{const f=Math.max(0,a.start),x=Math.min(u.count,a.start+a.count);for(let S=f,m=x-1;S<m;S+=l){const d=ui(this,e,Rn,c,S,S+1,S);d&&t.push(d)}if(this.isLineLoop){const S=ui(this,e,Rn,c,x-1,f,x-1);S&&t.push(S)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function ui(i,e,t,n,s,r,a){const o=i.geometry.attributes.position;if(Pi.fromBufferAttribute(o,s),Li.fromBufferAttribute(o,r),t.distanceSqToSegment(Pi,Li,c1,rr)>n)return;c1.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(c1);if(!(l<e.near||l>e.far))return{distance:l,point:rr.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}const ar=new U,or=new U;class g2 extends es{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)ar.fromBufferAttribute(t,s),or.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+ar.distanceTo(or);e.setAttribute("lineDistance",new Pe(n,1))}else R0("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class _a extends Ce{constructor(e=[],t=dn,n,s,r,a,o,c,l,h){super(e,t,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class pn extends Ce{constructor(e,t,n=lt,s,r,a,o=Ee,c=Ee,l,h=Nt,p=1){if(h!==Nt&&h!==It)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:e,height:t,depth:p};super(u,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ps(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class xa extends pn{constructor(e,t=lt,n=dn,s,r,a=Ee,o=Ee,c,l=Nt){const h={width:e,height:e,depth:1},p=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,c,l),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class va extends Ce{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Gn extends ze{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const c=[],l=[],h=[],p=[];let u=0,f=0;x("z","y","x",-1,-1,n,t,e,a,r,0),x("z","y","x",1,-1,n,t,-e,a,r,1),x("x","z","y",1,1,e,n,t,s,a,2),x("x","z","y",1,-1,e,n,-t,s,a,3),x("x","y","z",1,-1,e,t,n,s,r,4),x("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Pe(l,3)),this.setAttribute("normal",new Pe(h,3)),this.setAttribute("uv",new Pe(p,2));function x(S,m,d,M,A,T,R,b,g,E,N){const L=T/g,D=R/E,z=T/2,Y=R/2,w=b/2,G=g+1,V=E+1;let H=0,j=0;const W=new U;for(let Q=0;Q<V;Q++){const e0=Q*D-Y;for(let _0=0;_0<G;_0++){const C0=_0*L-z;W[S]=C0*M,W[m]=e0*A,W[d]=w,l.push(W.x,W.y,W.z),W[S]=0,W[m]=0,W[d]=b>0?1:-1,h.push(W.x,W.y,W.z),p.push(_0/g),p.push(1-Q/E),H+=1}}for(let Q=0;Q<E;Q++)for(let e0=0;e0<g;e0++){const _0=u+e0+G*Q,C0=u+e0+G*(Q+1),Z=u+(e0+1)+G*(Q+1),p0=u+(e0+1)+G*Q;c.push(_0,C0,p0),c.push(C0,Z,p0),j+=6}o.addGroup(f,j,N),f+=j,u+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Gn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Ni extends ze{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,p=e/o,u=t/c,f=[],x=[],S=[],m=[];for(let d=0;d<h;d++){const M=d*u-a;for(let A=0;A<l;A++){const T=A*p-r;x.push(T,-M,0),S.push(0,0,1),m.push(A/o),m.push(1-d/c)}}for(let d=0;d<c;d++)for(let M=0;M<o;M++){const A=M+l*d,T=M+l*(d+1),R=M+1+l*(d+1),b=M+1+l*d;f.push(A,T,b),f.push(T,R,b)}this.setIndex(f),this.setAttribute("position",new Pe(x,3)),this.setAttribute("normal",new Pe(S,3)),this.setAttribute("uv",new Pe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ni(e.width,e.height,e.widthSegments,e.heightSegments)}}function mn(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];if(lr(s))s.isRenderTargetTexture?(R0("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(lr(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function we(i){const e={};for(let t=0;t<i.length;t++){const n=mn(i[t]);for(const s in n)e[s]=n[s]}return e}function lr(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function _2(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Sa(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:V0.workingColorSpace}const x2={clone:mn,merge:we};var v2=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,S2=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Yt extends xn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=v2,this.fragmentShader=S2,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=mn(e.uniforms),this.uniformsGroups=_2(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new z0().setHex(s.value);break;case"v2":this.uniforms[n].value=new N0().fromArray(s.value);break;case"v3":this.uniforms[n].value=new U().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ae().fromArray(s.value);break;case"m3":this.uniforms[n].value=new I0().fromArray(s.value);break;case"m4":this.uniforms[n].value=new X0().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class M2 extends Yt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class E2 extends xn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new z0(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new z0(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=j1,this.normalScale=new N0(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Et,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class y2 extends xn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=_o,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class T2 extends xn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const cr={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(hr(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!hr(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function hr(i){try{const e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class b2{constructor(e,t,n){const s=this;let r=!1,a=0,o=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,p){return l.push(h,p),this},this.removeHandler=function(h){const p=l.indexOf(h);return p!==-1&&l.splice(p,2),this},this.getHandler=function(h){for(let p=0,u=l.length;p<u;p+=2){const f=l[p],x=l[p+1];if(f.global&&(f.lastIndex=0),f.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const A2=new b2;class _s{constructor(e){this.manager=e!==void 0?e:A2,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}_s.DEFAULT_MATERIAL_NAME="__DEFAULT";const gt={};class R2 extends Error{constructor(e,t){super(e),this.response=t}}class w2 extends _s{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=cr.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(gt[e]!==void 0){gt[e].push({onLoad:t,onProgress:n,onError:s});return}gt[e]=[],gt[e].push({onLoad:t,onProgress:n,onError:s});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&R0("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const h=gt[e],p=l.body.getReader(),u=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=u?parseInt(u):0,x=f!==0;let S=0;const m=new ReadableStream({start(d){M();function M(){p.read().then(({done:A,value:T})=>{if(A)d.close();else{S+=T.byteLength;const R=new ProgressEvent("progress",{lengthComputable:x,loaded:S,total:f});for(let b=0,g=h.length;b<g;b++){const E=h[b];E.onProgress&&E.onProgress(R)}d.enqueue(T),M()}},A=>{d.error(A)})}}});return new Response(m)}else throw new R2(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return l.json();default:if(o==="")return l.text();{const p=/charset="?([^;"\s]*)"?/i.exec(o),u=p&&p[1]?p[1].toLowerCase():void 0,f=new TextDecoder(u);return l.arrayBuffer().then(x=>f.decode(x))}}}).then(l=>{cr.add(`file:${e}`,l);const h=gt[e];delete gt[e];for(let p=0,u=h.length;p<u;p++){const f=h[p];f.onLoad&&f.onLoad(l)}}).catch(l=>{const h=gt[e];if(h===void 0)throw this.manager.itemError(e),l;delete gt[e];for(let p=0,u=h.length;p<u;p++){const f=h[p];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}class Ma extends ve{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new z0(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class C2 extends Ma{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ve.DEFAULT_UP),this.updateMatrix(),this.groundColor=new z0(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const h1=new X0,ur=new U,dr=new U;class P2{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new N0(512,512),this.mapType=Be,this.map=null,this.mapPass=null,this.matrix=new X0,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new zn,this._frameExtents=new N0(1,1),this._viewportCount=1,this._viewports=[new ae(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;ur.setFromMatrixPosition(e.matrixWorld),t.position.copy(ur),dr.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(dr),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){h1.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(h1,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===On||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(h1)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const di=new U,fi=new tt,it=new U;class Ea extends ve{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new X0,this.projectionMatrix=new X0,this.projectionMatrixInverse=new X0,this.coordinateSystem=je,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(di,fi,it),it.x===1&&it.y===1&&it.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(di,fi,it.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(di,fi,it),it.x===1&&it.y===1&&it.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(di,fi,it.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Pt=new U,fr=new N0,pr=new N0;class $e extends Ea{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Bn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Dn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Bn*2*Math.atan(Math.tan(Dn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Pt.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Pt.x,Pt.y).multiplyScalar(-e/Pt.z),Pt.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Pt.x,Pt.y).multiplyScalar(-e/Pt.z)}getViewSize(e,t){return this.getViewBounds(e,fr,pr),t.subVectors(pr,fr)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Dn*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class ya extends Ea{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class L2 extends P2{constructor(){super(new ya(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class D2 extends Ma{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ve.DEFAULT_UP),this.updateMatrix(),this.target=new ve,this.shadow=new L2}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const rn=-90,an=1;class ts extends ve{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new $e(rn,an,e,t);s.layers=this.layers,this.add(s);const r=new $e(rn,an,e,t);r.layers=this.layers,this.add(r);const a=new $e(rn,an,e,t);a.layers=this.layers,this.add(a);const o=new $e(rn,an,e,t);o.layers=this.layers,this.add(o);const c=new $e(rn,an,e,t);c.layers=this.layers,this.add(c);const l=new $e(rn,an,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(const l of t)this.remove(l);if(e===je)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===On)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,l,h]=this.children,p=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;const S=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=S,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(p,u,f),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}}class I2 extends $e{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class mr{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=B0(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(B0(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class N2 extends g2{constructor(e=10,t=10,n=4473924,s=8947848){n=new z0(n),s=new z0(s);const r=t/2,a=e/t,o=e/2,c=[],l=[];for(let u=0,f=0,x=-o;u<=t;u++,x+=a){c.push(-o,0,x,o,0,x),c.push(x,0,-o,x,0,o);const S=u===r?n:s;S.toArray(l,f),f+=3,S.toArray(l,f),f+=3,S.toArray(l,f),f+=3,S.toArray(l,f),f+=3}const h=new ze;h.setAttribute("position",new Pe(c,3)),h.setAttribute("color",new Pe(l,3));const p=new Ci({vertexColors:!0,toneMapped:!1});super(h,p),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}}class U2 extends Ut{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function gr(i,e,t,n){const s=F2(n);switch(t){case ta:return i*e;case ls:return i*e/s.components*s.byteLength;case cs:return i*e/s.components*s.byteLength;case Xt:return i*e*2/s.components*s.byteLength;case hs:return i*e*2/s.components*s.byteLength;case na:return i*e*3/s.components*s.byteLength;case at:return i*e*4/s.components*s.byteLength;case us:return i*e*4/s.components*s.byteLength;case xi:case vi:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Si:case Mi:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case T1:case A1:return Math.max(i,16)*Math.max(e,8)/4;case y1:case b1:return Math.max(i,8)*Math.max(e,8)/2;case R1:case w1:case P1:case L1:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case C1:case Ti:case D1:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case I1:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case N1:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case U1:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case F1:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case O1:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case B1:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case z1:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case G1:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case H1:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case k1:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case V1:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case W1:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case X1:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Y1:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case q1:case K1:case Z1:return Math.ceil(i/4)*Math.ceil(e/4)*16;case $1:case J1:return Math.ceil(i/4)*Math.ceil(e/4)*8;case bi:case Q1:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function F2(i){switch(i){case Be:case Jr:return{byteLength:1,components:1};case Fn:case Qr:case ct:return{byteLength:2,components:1};case as:case os:return{byteLength:2,components:4};case lt:case rs:case Qe:return{byteLength:4,components:1};case jr:case ea:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ss}}));typeof window<"u"&&(window.__THREE__?R0("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ss);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Ta(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function O2(i){const e=new WeakMap;function t(o,c){const l=o.array,h=o.usage,p=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,h),o.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:p}}function n(o,c,l){const h=c.array,p=c.updateRanges;if(i.bindBuffer(l,o),p.length===0)i.bufferSubData(l,0,h);else{p.sort((f,x)=>f.start-x.start);let u=0;for(let f=1;f<p.length;f++){const x=p[u],S=p[f];S.start<=x.start+x.count+1?x.count=Math.max(x.count,S.start+S.count-x.start):(++u,p[u]=S)}p.length=u+1;for(let f=0,x=p.length;f<x;f++){const S=p[f];i.bufferSubData(l,S.start*h.BYTES_PER_ELEMENT,h,S.start,S.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var B2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,z2=`#ifdef USE_ALPHAHASH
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
#endif`,G2=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,H2=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,k2=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,V2=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,W2=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,X2=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Y2=`#ifdef USE_BATCHING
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
#endif`,q2=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,K2=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Z2=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,$2=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,J2=`#ifdef USE_IRIDESCENCE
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
#endif`,Q2=`#ifdef USE_BUMPMAP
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
#endif`,j2=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,e3=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,t3=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,n3=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,i3=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,s3=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,r3=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,a3=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,o3=`#define PI 3.141592653589793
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
} // validated`,l3=`vec3 transformedNormal = objectNormal;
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
#endif`,c3=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,h3=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,u3=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,d3=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,f3="gl_FragColor = linearToOutputTexel( gl_FragColor );",p3=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,m3=`#ifdef USE_ENVMAP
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
#endif`,g3=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,_3=`#ifdef USE_ENVMAP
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
#endif`,x3=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,v3=`#ifdef USE_ENVMAP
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
#endif`,S3=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,M3=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,E3=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,y3=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,T3=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,b3=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,A3=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,R3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,w3=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif
#include <lightprobes_pars_fragment>`,C3=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,P3=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,L3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,D3=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,I3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,N3=`PhysicalMaterial material;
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
#endif`,U3=`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,F3=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,O3=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,B3=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,z3=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,G3=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,H3=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,k3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,V3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,W3=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,X3=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Y3=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,q3=`#if defined( USE_POINTS_UV )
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
#endif`,K3=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Z3=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,$3=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,J3=`#if defined( USE_MORPHCOLORS )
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
#endif`,Q3=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,j3=`#ifdef USE_MORPHTARGETS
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
#endif`,e4=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,t4=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,n4=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,i4=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,s4=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,r4=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,a4=`#ifdef USE_NORMALMAP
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
#endif`,o4=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,l4=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,c4=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,h4=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,u4=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,d4=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,f4=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,p4=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,m4=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,g4=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,_4=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,x4=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,v4=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,S4=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,M4=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,E4=`float getShadowMask() {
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
}`,y4=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,T4=`#ifdef USE_SKINNING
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
#endif`,b4=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,A4=`#ifdef USE_SKINNING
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
#endif`,R4=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,w4=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,C4=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,P4=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,L4=`#ifdef USE_TRANSMISSION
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
#endif`,D4=`#ifdef USE_TRANSMISSION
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
#endif`,I4=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,N4=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,U4=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,F4=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const O4=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,B4=`uniform sampler2D t2D;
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
}`,z4=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,G4=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,H4=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,k4=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,V4=`#include <common>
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
}`,W4=`#if DEPTH_PACKING == 3200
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
}`,X4=`#define DISTANCE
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
}`,Y4=`#define DISTANCE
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
}`,q4=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,K4=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Z4=`uniform float scale;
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
}`,$4=`uniform vec3 diffuse;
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
}`,J4=`#include <common>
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
}`,Q4=`uniform vec3 diffuse;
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
}`,j4=`#define LAMBERT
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
}`,e8=`#define LAMBERT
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
}`,t8=`#define MATCAP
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
}`,n8=`#define MATCAP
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
}`,i8=`#define NORMAL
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
}`,s8=`#define NORMAL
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
}`,r8=`#define PHONG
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
}`,a8=`#define PHONG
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
}`,o8=`#define STANDARD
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
}`,l8=`#define STANDARD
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
}`,c8=`#define TOON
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
}`,h8=`#define TOON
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
}`,u8=`uniform float size;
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
}`,d8=`uniform vec3 diffuse;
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
}`,f8=`#include <common>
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
}`,p8=`uniform vec3 color;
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
}`,m8=`uniform float rotation;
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
}`,g8=`uniform vec3 diffuse;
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
}`,O0={alphahash_fragment:B2,alphahash_pars_fragment:z2,alphamap_fragment:G2,alphamap_pars_fragment:H2,alphatest_fragment:k2,alphatest_pars_fragment:V2,aomap_fragment:W2,aomap_pars_fragment:X2,batching_pars_vertex:Y2,batching_vertex:q2,begin_vertex:K2,beginnormal_vertex:Z2,bsdfs:$2,iridescence_fragment:J2,bumpmap_pars_fragment:Q2,clipping_planes_fragment:j2,clipping_planes_pars_fragment:e3,clipping_planes_pars_vertex:t3,clipping_planes_vertex:n3,color_fragment:i3,color_pars_fragment:s3,color_pars_vertex:r3,color_vertex:a3,common:o3,defaultnormal_vertex:l3,displacementmap_pars_vertex:c3,displacementmap_vertex:h3,emissivemap_fragment:u3,emissivemap_pars_fragment:d3,colorspace_fragment:f3,colorspace_pars_fragment:p3,envmap_fragment:m3,envmap_common_pars_fragment:g3,envmap_pars_fragment:_3,envmap_pars_vertex:x3,envmap_physical_pars_fragment:C3,envmap_vertex:v3,fog_vertex:S3,fog_pars_vertex:M3,fog_fragment:E3,fog_pars_fragment:y3,gradientmap_pars_fragment:T3,lightmap_pars_fragment:b3,lights_lambert_fragment:A3,lights_lambert_pars_fragment:R3,lights_pars_begin:w3,lights_toon_fragment:P3,lights_toon_pars_fragment:L3,lights_phong_fragment:D3,lights_phong_pars_fragment:I3,lights_physical_fragment:N3,lights_physical_pars_fragment:U3,lights_fragment_begin:F3,lights_fragment_maps:O3,lights_fragment_end:B3,lightprobes_pars_fragment:z3,logdepthbuf_fragment:G3,logdepthbuf_pars_fragment:H3,logdepthbuf_pars_vertex:k3,logdepthbuf_vertex:V3,map_fragment:W3,map_pars_fragment:X3,map_particle_fragment:Y3,map_particle_pars_fragment:q3,metalnessmap_fragment:K3,metalnessmap_pars_fragment:Z3,morphinstance_vertex:$3,morphcolor_vertex:J3,morphnormal_vertex:Q3,morphtarget_pars_vertex:j3,morphtarget_vertex:e4,normal_fragment_begin:t4,normal_fragment_maps:n4,normal_pars_fragment:i4,normal_pars_vertex:s4,normal_vertex:r4,normalmap_pars_fragment:a4,clearcoat_normal_fragment_begin:o4,clearcoat_normal_fragment_maps:l4,clearcoat_pars_fragment:c4,iridescence_pars_fragment:h4,opaque_fragment:u4,packing:d4,premultiplied_alpha_fragment:f4,project_vertex:p4,dithering_fragment:m4,dithering_pars_fragment:g4,roughnessmap_fragment:_4,roughnessmap_pars_fragment:x4,shadowmap_pars_fragment:v4,shadowmap_pars_vertex:S4,shadowmap_vertex:M4,shadowmask_pars_fragment:E4,skinbase_vertex:y4,skinning_pars_vertex:T4,skinning_vertex:b4,skinnormal_vertex:A4,specularmap_fragment:R4,specularmap_pars_fragment:w4,tonemapping_fragment:C4,tonemapping_pars_fragment:P4,transmission_fragment:L4,transmission_pars_fragment:D4,uv_pars_fragment:I4,uv_pars_vertex:N4,uv_vertex:U4,worldpos_vertex:F4,background_vert:O4,background_frag:B4,backgroundCube_vert:z4,backgroundCube_frag:G4,cube_vert:H4,cube_frag:k4,depth_vert:V4,depth_frag:W4,distance_vert:X4,distance_frag:Y4,equirect_vert:q4,equirect_frag:K4,linedashed_vert:Z4,linedashed_frag:$4,meshbasic_vert:J4,meshbasic_frag:Q4,meshlambert_vert:j4,meshlambert_frag:e8,meshmatcap_vert:t8,meshmatcap_frag:n8,meshnormal_vert:i8,meshnormal_frag:s8,meshphong_vert:r8,meshphong_frag:a8,meshphysical_vert:o8,meshphysical_frag:l8,meshtoon_vert:c8,meshtoon_frag:h8,points_vert:u8,points_frag:d8,shadow_vert:f8,shadow_frag:p8,sprite_vert:m8,sprite_frag:g8},f0={common:{diffuse:{value:new z0(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new I0},alphaMap:{value:null},alphaMapTransform:{value:new I0},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new I0}},envmap:{envMap:{value:null},envMapRotation:{value:new I0},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new I0}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new I0}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new I0},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new I0},normalScale:{value:new N0(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new I0},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new I0}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new I0}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new I0}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new z0(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new z0(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new I0},alphaTest:{value:0},uvTransform:{value:new I0}},sprite:{diffuse:{value:new z0(16777215)},opacity:{value:1},center:{value:new N0(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new I0},alphaMap:{value:null},alphaMapTransform:{value:new I0},alphaTest:{value:0}}},rt={basic:{uniforms:we([f0.common,f0.specularmap,f0.envmap,f0.aomap,f0.lightmap,f0.fog]),vertexShader:O0.meshbasic_vert,fragmentShader:O0.meshbasic_frag},lambert:{uniforms:we([f0.common,f0.specularmap,f0.envmap,f0.aomap,f0.lightmap,f0.emissivemap,f0.bumpmap,f0.normalmap,f0.displacementmap,f0.fog,f0.lights,{emissive:{value:new z0(0)},envMapIntensity:{value:1}}]),vertexShader:O0.meshlambert_vert,fragmentShader:O0.meshlambert_frag},phong:{uniforms:we([f0.common,f0.specularmap,f0.envmap,f0.aomap,f0.lightmap,f0.emissivemap,f0.bumpmap,f0.normalmap,f0.displacementmap,f0.fog,f0.lights,{emissive:{value:new z0(0)},specular:{value:new z0(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:O0.meshphong_vert,fragmentShader:O0.meshphong_frag},standard:{uniforms:we([f0.common,f0.envmap,f0.aomap,f0.lightmap,f0.emissivemap,f0.bumpmap,f0.normalmap,f0.displacementmap,f0.roughnessmap,f0.metalnessmap,f0.fog,f0.lights,{emissive:{value:new z0(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:O0.meshphysical_vert,fragmentShader:O0.meshphysical_frag},toon:{uniforms:we([f0.common,f0.aomap,f0.lightmap,f0.emissivemap,f0.bumpmap,f0.normalmap,f0.displacementmap,f0.gradientmap,f0.fog,f0.lights,{emissive:{value:new z0(0)}}]),vertexShader:O0.meshtoon_vert,fragmentShader:O0.meshtoon_frag},matcap:{uniforms:we([f0.common,f0.bumpmap,f0.normalmap,f0.displacementmap,f0.fog,{matcap:{value:null}}]),vertexShader:O0.meshmatcap_vert,fragmentShader:O0.meshmatcap_frag},points:{uniforms:we([f0.points,f0.fog]),vertexShader:O0.points_vert,fragmentShader:O0.points_frag},dashed:{uniforms:we([f0.common,f0.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:O0.linedashed_vert,fragmentShader:O0.linedashed_frag},depth:{uniforms:we([f0.common,f0.displacementmap]),vertexShader:O0.depth_vert,fragmentShader:O0.depth_frag},normal:{uniforms:we([f0.common,f0.bumpmap,f0.normalmap,f0.displacementmap,{opacity:{value:1}}]),vertexShader:O0.meshnormal_vert,fragmentShader:O0.meshnormal_frag},sprite:{uniforms:we([f0.sprite,f0.fog]),vertexShader:O0.sprite_vert,fragmentShader:O0.sprite_frag},background:{uniforms:{uvTransform:{value:new I0},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:O0.background_vert,fragmentShader:O0.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new I0}},vertexShader:O0.backgroundCube_vert,fragmentShader:O0.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:O0.cube_vert,fragmentShader:O0.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:O0.equirect_vert,fragmentShader:O0.equirect_frag},distance:{uniforms:we([f0.common,f0.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:O0.distance_vert,fragmentShader:O0.distance_frag},shadow:{uniforms:we([f0.lights,f0.fog,{color:{value:new z0(0)},opacity:{value:1}}]),vertexShader:O0.shadow_vert,fragmentShader:O0.shadow_frag}};rt.physical={uniforms:we([rt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new I0},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new I0},clearcoatNormalScale:{value:new N0(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new I0},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new I0},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new I0},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new I0},sheen:{value:0},sheenColor:{value:new z0(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new I0},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new I0},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new I0},transmissionSamplerSize:{value:new N0},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new I0},attenuationDistance:{value:0},attenuationColor:{value:new z0(0)},specularColor:{value:new z0(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new I0},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new I0},anisotropyVector:{value:new N0},anisotropyMap:{value:null},anisotropyMapTransform:{value:new I0}}]),vertexShader:O0.meshphysical_vert,fragmentShader:O0.meshphysical_frag};const pi={r:0,b:0,g:0},_8=new X0,ba=new I0;ba.set(-1,0,0,0,1,0,0,0,1);function x8(i,e,t,n,s,r){const a=new z0(0);let o=s===!0?0:1,c,l,h=null,p=0,u=null;function f(M){let A=M.isScene===!0?M.background:null;if(A&&A.isTexture){const T=M.backgroundBlurriness>0;A=e.get(A,T)}return A}function x(M){let A=!1;const T=f(M);T===null?m(a,o):T&&T.isColor&&(m(T,1),A=!0);const R=i.xr.getEnvironmentBlendMode();R==="additive"?t.buffers.color.setClear(0,0,0,1,r):R==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||A)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function S(M,A){const T=f(A);T&&T.isCubeTexture?(l===void 0&&(l=new yt(new Gn(1,1,1),new Yt({name:"BackgroundCubeMaterial",uniforms:mn(rt.backgroundCube.uniforms),vertexShader:rt.backgroundCube.vertexShader,fragmentShader:rt.backgroundCube.fragmentShader,side:Ne,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(R,b,g){this.matrixWorld.copyPosition(g.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=T,l.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(_8.makeRotationFromEuler(A.backgroundRotation)).transpose(),T.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(ba),l.material.toneMapped=V0.getTransfer(T.colorSpace)!==J0,(h!==T||p!==T.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=T,p=T.version,u=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new yt(new Ni(2,2),new Yt({name:"BackgroundMaterial",uniforms:mn(rt.background.uniforms),vertexShader:rt.background.vertexShader,fragmentShader:rt.background.fragmentShader,side:Wt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.toneMapped=V0.getTransfer(T.colorSpace)!==J0,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(h!==T||p!==T.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=T,p=T.version,u=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function m(M,A){M.getRGB(pi,Sa(i)),t.buffers.color.setClear(pi.r,pi.g,pi.b,A,r)}function d(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,A=1){a.set(M),o=A,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,m(a,o)},render:x,addToRenderList:S,dispose:d}}function v8(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null);let r=s,a=!1;function o(D,z,Y,w,G){let V=!1;const H=p(D,w,Y,z);r!==H&&(r=H,l(r.object)),V=f(D,w,Y,G),V&&x(D,w,Y,G),G!==null&&e.update(G,i.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,T(D,z,Y,w),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function c(){return i.createVertexArray()}function l(D){return i.bindVertexArray(D)}function h(D){return i.deleteVertexArray(D)}function p(D,z,Y,w){const G=w.wireframe===!0;let V=n[z.id];V===void 0&&(V={},n[z.id]=V);const H=D.isInstancedMesh===!0?D.id:0;let j=V[H];j===void 0&&(j={},V[H]=j);let W=j[Y.id];W===void 0&&(W={},j[Y.id]=W);let Q=W[G];return Q===void 0&&(Q=u(c()),W[G]=Q),Q}function u(D){const z=[],Y=[],w=[];for(let G=0;G<t;G++)z[G]=0,Y[G]=0,w[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:Y,attributeDivisors:w,object:D,attributes:{},index:null}}function f(D,z,Y,w){const G=r.attributes,V=z.attributes;let H=0;const j=Y.getAttributes();for(const W in j)if(j[W].location>=0){const e0=G[W];let _0=V[W];if(_0===void 0&&(W==="instanceMatrix"&&D.instanceMatrix&&(_0=D.instanceMatrix),W==="instanceColor"&&D.instanceColor&&(_0=D.instanceColor)),e0===void 0||e0.attribute!==_0||_0&&e0.data!==_0.data)return!0;H++}return r.attributesNum!==H||r.index!==w}function x(D,z,Y,w){const G={},V=z.attributes;let H=0;const j=Y.getAttributes();for(const W in j)if(j[W].location>=0){let e0=V[W];e0===void 0&&(W==="instanceMatrix"&&D.instanceMatrix&&(e0=D.instanceMatrix),W==="instanceColor"&&D.instanceColor&&(e0=D.instanceColor));const _0={};_0.attribute=e0,e0&&e0.data&&(_0.data=e0.data),G[W]=_0,H++}r.attributes=G,r.attributesNum=H,r.index=w}function S(){const D=r.newAttributes;for(let z=0,Y=D.length;z<Y;z++)D[z]=0}function m(D){d(D,0)}function d(D,z){const Y=r.newAttributes,w=r.enabledAttributes,G=r.attributeDivisors;Y[D]=1,w[D]===0&&(i.enableVertexAttribArray(D),w[D]=1),G[D]!==z&&(i.vertexAttribDivisor(D,z),G[D]=z)}function M(){const D=r.newAttributes,z=r.enabledAttributes;for(let Y=0,w=z.length;Y<w;Y++)z[Y]!==D[Y]&&(i.disableVertexAttribArray(Y),z[Y]=0)}function A(D,z,Y,w,G,V,H){H===!0?i.vertexAttribIPointer(D,z,Y,G,V):i.vertexAttribPointer(D,z,Y,w,G,V)}function T(D,z,Y,w){S();const G=w.attributes,V=Y.getAttributes(),H=z.defaultAttributeValues;for(const j in V){const W=V[j];if(W.location>=0){let Q=G[j];if(Q===void 0&&(j==="instanceMatrix"&&D.instanceMatrix&&(Q=D.instanceMatrix),j==="instanceColor"&&D.instanceColor&&(Q=D.instanceColor)),Q!==void 0){const e0=Q.normalized,_0=Q.itemSize,C0=e.get(Q);if(C0===void 0)continue;const Z=C0.buffer,p0=C0.type,v0=C0.bytesPerElement,b0=p0===i.INT||p0===i.UNSIGNED_INT||Q.gpuType===rs;if(Q.isInterleavedBufferAttribute){const m0=Q.data,D0=m0.isInterleavedBuffer===!0?m0.stride:m0.itemSize,oe=Q.offset;if(m0.isInstancedInterleavedBuffer||m0.isInstancedBufferAttribute){for(let w0=0;w0<W.locationSize;w0++)d(W.location+w0,m0.meshPerAttribute);D.isInstancedMesh!==!0&&w._maxInstanceCount===void 0&&(w._maxInstanceCount=m0.meshPerAttribute*m0.count)}else for(let w0=0;w0<W.locationSize;w0++)m(W.location+w0);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let w0=0;w0<W.locationSize;w0++)A(W.location+w0,_0/W.locationSize,p0,e0,D0*v0,(oe+_0/W.locationSize*w0)*v0,b0)}else{if(Q.isInstancedBufferAttribute){for(let m0=0;m0<W.locationSize;m0++)d(W.location+m0,Q.meshPerAttribute);D.isInstancedMesh!==!0&&w._maxInstanceCount===void 0&&(w._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let m0=0;m0<W.locationSize;m0++)m(W.location+m0);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let m0=0;m0<W.locationSize;m0++)A(W.location+m0,_0/W.locationSize,p0,e0,_0*v0,_0/W.locationSize*m0*v0,b0)}}else if(H!==void 0){const e0=H[j];if(e0!==void 0)switch(e0.length){case 2:i.vertexAttrib2fv(W.location,e0);break;case 3:i.vertexAttrib3fv(W.location,e0);break;case 4:i.vertexAttrib4fv(W.location,e0);break;default:i.vertexAttrib1fv(W.location,e0)}}}}M()}function R(){N();for(const D in n){const z=n[D];for(const Y in z){const w=z[Y];for(const G in w){const V=w[G];for(const H in V)h(V[H].object),delete V[H];delete w[G]}}delete n[D]}}function b(D){if(n[D.id]===void 0)return;const z=n[D.id];for(const Y in z){const w=z[Y];for(const G in w){const V=w[G];for(const H in V)h(V[H].object),delete V[H];delete w[G]}}delete n[D.id]}function g(D){for(const z in n){const Y=n[z];for(const w in Y){const G=Y[w];if(G[D.id]===void 0)continue;const V=G[D.id];for(const H in V)h(V[H].object),delete V[H];delete G[D.id]}}}function E(D){for(const z in n){const Y=n[z],w=D.isInstancedMesh===!0?D.id:0,G=Y[w];if(G!==void 0){for(const V in G){const H=G[V];for(const j in H)h(H[j].object),delete H[j];delete G[V]}delete Y[w],Object.keys(Y).length===0&&delete n[z]}}}function N(){L(),a=!0,r!==s&&(r=s,l(r.object))}function L(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:N,resetDefaultState:L,dispose:R,releaseStatesOfGeometry:b,releaseStatesOfObject:E,releaseStatesOfProgram:g,initAttributes:S,enableAttribute:m,disableUnusedAttributes:M}}function S8(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),t.update(l,n,h))}function o(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let u=0;for(let f=0;f<h;f++)u+=l[f];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function M8(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const g=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==at&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){const E=g===ct&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==Be&&g!==Qe&&!E&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const h=c(l);h!==l&&(R0("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&p===!1;t.reversedDepthBuffer===!0&&p===!1&&R0("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&p===!0&&R0("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),T=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:p,maxTextures:f,maxVertexTextures:x,maxTextureSize:S,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:M,maxVaryings:A,maxFragmentUniforms:T,maxSamples:R,samples:b}}function E8(i){const e=this;let t=null,n=0,s=!1,r=!1;const a=new _t,o=new I0,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(p,u){const f=p.length!==0||u||n!==0||s;return s=u,n=p.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,u){t=h(p,u,0)},this.setState=function(p,u,f){const x=p.clippingPlanes,S=p.clipIntersection,m=p.clipShadows,d=i.get(p);if(!s||x===null||x.length===0||r&&!m)r?h(null):l();else{const M=r?0:n,A=M*4;let T=d.clippingState||null;c.value=T,T=h(x,u,A,f);for(let R=0;R!==A;++R)T[R]=t[R];d.clippingState=T,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(p,u,f,x){const S=p!==null?p.length:0;let m=null;if(S!==0){if(m=c.value,x!==!0||m===null){const d=f+S*4,M=u.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<d)&&(m=new Float32Array(d));for(let A=0,T=f;A!==S;++A,T+=4)a.copy(p[A]).applyMatrix4(M,o),a.normal.toArray(m,T),m[T+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=S,e.numIntersection=0,m}}class xs extends ot{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new _a(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Gn(5,5,5),r=new Yt({name:"CubemapFromEquirect",uniforms:mn(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ne,blending:hn});r.uniforms.tEquirect.value=t;const a=new yt(s,r),o=t.minFilter;return t.minFilter===Dt&&(t.minFilter=Ie),new ts(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}}const _r=256,y8=3,T8=20,Aa=256,Ra=16,b8=3,A8=new U,R8=new z0;class Di{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ts(1,10,null),this._boxMesh=new yt(new Gn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){const{size:a=256,position:o=A8}=r,c=this._renderer;this._setSize(a);const l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);const p=c.autoClear,u=c.autoClearColor,f=c.autoClearDepth,x=c.autoClearStencil,S=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,S===null&&(e.background=c.getClearColor(R8));const m=new ts(n,s,h);return m.position.copy(o),m.update(c,e),c.autoClear=p,c.autoClearColor=u,c.autoClearDepth=f,c.autoClearStencil=x,e.background=S,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sr(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vr(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(_r,oa(e))}_fromTexture(e,t){e.mapping===dn||e.mapping===Un?this._setSize(e.image.length===0?_r:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=xr(e,!1,!1),n=Math.log2(e)-y8;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=xr(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){const s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===dn||e.mapping===Un?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sr()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=vr()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=w8(),this._integrationMaterial=C8());const t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Ra);for(let a=0;a<=n;a++){const o=Di.lodToRoughness(a,n);if(a>n-b8)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{const c=o>0?Math.log2(t)+.5*Math.log2(6/(Aa*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=P8());const n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}}function xr(i,e,t){return new xs(i,{minFilter:Dt,generateMipmaps:e,type:ct,colorSpace:Ai,depthBuffer:t})}function Hn(i,e,t){return new Yt({name:i,uniforms:e,vertexShader:O0.cube_vert,fragmentShader:t,side:Ne,blending:hn,depthTest:!1,depthWrite:!1})}function w8(){return Hn("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Aa}u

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
	`)}function C8(){return Hn("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ra}},`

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
	`)}function P8(){return Hn("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${T8}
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
	`)}function vr(){return Hn("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Sr(){return Hn("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function L8(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){const f=u.mapping;if(f===zi||f===Gi)if(e.has(u)){const x=e.get(u).texture;return o(x,u.mapping)}else{const x=u.image;if(x&&x.height>0){const S=new xs(x.height);return S.fromEquirectangularTexture(i,u),e.set(u,S),u.addEventListener("dispose",l),o(S.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){const f=u.mapping,x=f===zi||f===Gi,S=f===dn||f===Un;if(x||S){let m=t.get(u);const d=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==d)return n===null&&(n=new Di(i)),m=x?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{const M=u.image;return x&&M&&M.height>0||S&&M&&c(M)?(n===null&&(n=new Di(i)),m=x?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,f){return f===zi?u.mapping=dn:f===Gi&&(u.mapping=Un),u}function c(u){let f=0;const x=6;for(let S=0;S<x;S++)u[S]!==void 0&&f++;return f===x}function l(u){const f=u.target;f.removeEventListener("dispose",l);const x=e.get(f);x!==void 0&&(e.delete(f),x.dispose())}function h(u){const f=u.target;f.removeEventListener("dispose",h);const x=t.get(f);x!==void 0&&(t.delete(f),x.dispose())}function p(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:p}}function D8(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&Ei("WebGLRenderer: "+n+" extension not supported."),s}}}function I8(i,e,t,n){const s={},r=new WeakMap,a=new FinalizationRegistry(x=>delete s[x]);function o(x){c(x.target)}function c(x){x.index!==null&&e.remove(x.index);for(const m in x.attributes)e.remove(x.attributes[m]);x.removeEventListener("dispose",o),delete s[x.id],a.unregister(x);const S=r.get(x);S&&(e.remove(S),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function l(x,S){return s[S.id]!==void 0||(S.addEventListener("dispose",o),s[S.id]=new WeakRef(S),a.register(S,S.id,S),t.memory.geometries++),S}function h(x){const S=x.attributes;for(const m in S)e.update(S[m],i.ARRAY_BUFFER)}function p(x){const S=x.index,m=x.attributes.position;let d=0;if(m===void 0)return;const M=S!==null?S.array.length:m.array.length/3-1,A=m.count>=65535?ma:pa,T=new A(Math.ceil(M/3)*6,1),R=T.array;if(S!==null){const g=S.array;d=S.version;for(let E=0,N=0;E<M;E+=3){const L=g[E+0],D=g[E+1],z=g[E+2];R[N++]=L,R[N++]=D,R[N++]=D,R[N++]=z,R[N++]=z,R[N++]=L}}else{d=m.version;for(let g=0,E=0;g<M;g+=3){const N=g+0,L=g+1,D=g+2;R[E++]=N,R[E++]=L,R[E++]=L,R[E++]=D,R[E++]=D,R[E++]=N}}T.version=d;const b=r.get(x);b&&e.remove(b),r.set(x,T)}function u(x){const S=r.get(x);if(S){const m=x.index;m!==null&&S.version<m.version&&p(x)}else p(x);return r.get(x)}function f(){for(const x in s){const S=s[x].deref();S!==void 0&&c(S)}}return{get:l,update:h,getWireframeAttribute:u,dispose:f}}function N8(i,e,t){let n;function s(p){n=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function c(p,u){i.drawElements(n,u,r,p*a),t.update(u,n,1)}function l(p,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,p*a,f),t.update(u,n,f))}function h(p,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,p,0,f);let S=0;for(let m=0;m<f;m++)S+=u[m];t.update(S,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function U8(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:q0("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function F8(i,e,t){const n=new WeakMap,s=new ae;function r(a,o,c){const l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=h!==void 0?h.length:0;let u=n.get(o);if(u===void 0||u.count!==p){let N=function(){g.dispose(),n.delete(o),o.removeEventListener("dispose",N)};u!==void 0&&u.texture.dispose();const f=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,S=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],M=o.morphAttributes.color||[];let A=0;f===!0&&(A=1),x===!0&&(A=2),S===!0&&(A=3);let T=o.attributes.position.count*A,R=1;T>e.maxTextureSize&&(R=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);const b=new Float32Array(T*R*4*p),g=new ua(b,T,R,p);g.type=Qe,g.needsUpdate=!0;const E=A*4;for(let L=0;L<p;L++){const D=m[L],z=d[L],Y=M[L],w=T*R*4*L;for(let G=0;G<D.count;G++){const V=G*E;f===!0&&(s.fromBufferAttribute(D,G),b[w+V+0]=s.x,b[w+V+1]=s.y,b[w+V+2]=s.z,b[w+V+3]=0),x===!0&&(s.fromBufferAttribute(z,G),b[w+V+4]=s.x,b[w+V+5]=s.y,b[w+V+6]=s.z,b[w+V+7]=0),S===!0&&(s.fromBufferAttribute(Y,G),b[w+V+8]=s.x,b[w+V+9]=s.y,b[w+V+10]=s.z,b[w+V+11]=Y.itemSize===4?s.w:1)}}u={count:p,texture:g,size:new N0(T,R)},n.set(o,u),o.addEventListener("dispose",N)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let S=0;S<l.length;S++)f+=l[S];const x=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function O8(i,e,t,n,s){let r=new WeakMap;function a(l){const h=s.render.frame,p=l.geometry,u=e.get(l,p);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){const f=l.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function c(l){const h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}const B8={[Vr]:"LINEAR_TONE_MAPPING",[Wr]:"REINHARD_TONE_MAPPING",[Xr]:"CINEON_TONE_MAPPING",[Yr]:"ACES_FILMIC_TONE_MAPPING",[Kr]:"AGX_TONE_MAPPING",[Zr]:"NEUTRAL_TONE_MAPPING",[qr]:"CUSTOM_TONE_MAPPING"};function z8(i,e,t,n,s,r){const a=new ot(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,c=null,l=null;const h=new ze;h.setAttribute("position",new Pe([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Pe([0,2,0,0,2,0],2));const p=new M2({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new yt(h,p),f=new ya(-1,1,1,-1,0,1);let x=null,S=null,m=!1,d,M=null,A=[],T=!1;this.setSize=function(R,b){a.setSize(R,b),o!==null&&o.setSize(R,b),c!==null&&c.setSize(R,b);for(let g=0;g<A.length;g++){const E=A[g];E.setSize&&E.setSize(R,b)}},this.setEffects=function(R){A=R,T=A.length>0&&A[0].isRenderPass===!0;const b=a.width,g=a.height;A.length>0&&o===null&&(o=new ot(b,g,{type:ct,depthBuffer:!1,stencilBuffer:!1}),c=new ot(b,g,{type:ct,depthBuffer:!1,stencilBuffer:!1}));const E=s===!0&&A.some(N=>N.needsDepthTexture===!0);E!==(a.depthTexture!==null)&&(E===!0&&l===null&&(l=new pn(b,g),r===!0&&(l.format=It,l.type=fn)),a.dispose(),a.depthTexture=E?l:null,a.resolveDepthBuffer=E,a.storeMultisampledDepthBuffer=E);for(let N=0;N<A.length;N++){const L=A[N];L.setSize&&L.setSize(b,g),E&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(l)}},this.begin=function(R,b){if(m||R.toneMapping===St&&A.length===0)return!1;if(M=b,b!==null){const g=b.width,E=b.height;(a.width!==g||a.height!==E)&&this.setSize(g,E)}return T===!1&&R.setRenderTarget(a),d=R.toneMapping,R.toneMapping=St,!0},this.hasRenderPass=function(){return T},this.end=function(R,b){R.toneMapping=d,m=!0;let g=a,E=o;for(let N=0;N<A.length;N++){const L=A[N];L.enabled!==!1&&(L.render(R,E,g,b),L.needsSwap!==!1&&(g=E,E=E===o?c:o))}if(x!==R.outputColorSpace||S!==R.toneMapping){x=R.outputColorSpace,S=R.toneMapping,p.defines={},V0.getTransfer(x)===J0&&(p.defines.SRGB_TRANSFER="");const N=B8[S];N&&(p.defines[N]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=g.texture,R.setRenderTarget(M),R.render(u,f),M=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),p.dispose()}}const wa=new Ce,Ca=new pn(1,1),Pa=new xa(1),La=new ua,Da=new Jo,Ia=new _a,Mr=[],Er=[],yr=new Float32Array(16),Tr=new Float32Array(9),br=new Float32Array(4);function vn(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=Mr[s];if(r===void 0&&(r=new Float32Array(s),Mr[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function fe(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function pe(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ui(i,e){let t=Er[e];t===void 0&&(t=new Int32Array(e),Er[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function G8(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function H8(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(fe(t,e))return;i.uniform2fv(this.addr,e),pe(t,e)}}function k8(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(fe(t,e))return;i.uniform3fv(this.addr,e),pe(t,e)}}function V8(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(fe(t,e))return;i.uniform4fv(this.addr,e),pe(t,e)}}function W8(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(fe(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),pe(t,e)}else{if(fe(t,n))return;br.set(n),i.uniformMatrix2fv(this.addr,!1,br),pe(t,n)}}function X8(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(fe(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),pe(t,e)}else{if(fe(t,n))return;Tr.set(n),i.uniformMatrix3fv(this.addr,!1,Tr),pe(t,n)}}function Y8(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(fe(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),pe(t,e)}else{if(fe(t,n))return;yr.set(n),i.uniformMatrix4fv(this.addr,!1,yr),pe(t,n)}}function q8(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function K8(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(fe(t,e))return;i.uniform2iv(this.addr,e),pe(t,e)}}function Z8(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(fe(t,e))return;i.uniform3iv(this.addr,e),pe(t,e)}}function $8(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(fe(t,e))return;i.uniform4iv(this.addr,e),pe(t,e)}}function J8(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Q8(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(fe(t,e))return;i.uniform2uiv(this.addr,e),pe(t,e)}}function j8(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(fe(t,e))return;i.uniform3uiv(this.addr,e),pe(t,e)}}function e5(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(fe(t,e))return;i.uniform4uiv(this.addr,e),pe(t,e)}}function Fi(i){return i.version===0&&(i.compareFunction=ra,i.needsUpdate=!0),i}function t5(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Fi(Ca):r=wa,t.setTexture2D(e||r,s)}function n5(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Da,s)}function i5(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Fi(Pa):r=Ia,t.setTextureCube(e||r,s)}function s5(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||La,s)}function r5(i){switch(i){case 5126:return G8;case 35664:return H8;case 35665:return k8;case 35666:return V8;case 35674:return W8;case 35675:return X8;case 35676:return Y8;case 5124:case 35670:return q8;case 35667:case 35671:return K8;case 35668:case 35672:return Z8;case 35669:case 35673:return $8;case 5125:return J8;case 36294:return Q8;case 36295:return j8;case 36296:return e5;case 35678:case 36198:case 36298:case 36306:case 35682:return t5;case 35679:case 36299:case 36307:return n5;case 35680:case 36300:case 36308:case 36293:return i5;case 36289:case 36303:case 36311:case 36292:return s5}}function a5(i,e){i.uniform1fv(this.addr,e)}function o5(i,e){const t=vn(e,this.size,2);i.uniform2fv(this.addr,t)}function l5(i,e){const t=vn(e,this.size,3);i.uniform3fv(this.addr,t)}function c5(i,e){const t=vn(e,this.size,4);i.uniform4fv(this.addr,t)}function h5(i,e){const t=vn(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function u5(i,e){const t=vn(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function d5(i,e){const t=vn(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function f5(i,e){i.uniform1iv(this.addr,e)}function p5(i,e){i.uniform2iv(this.addr,e)}function m5(i,e){i.uniform3iv(this.addr,e)}function g5(i,e){i.uniform4iv(this.addr,e)}function _5(i,e){i.uniform1uiv(this.addr,e)}function x5(i,e){i.uniform2uiv(this.addr,e)}function v5(i,e){i.uniform3uiv(this.addr,e)}function S5(i,e){i.uniform4uiv(this.addr,e)}function M5(i,e,t){const n=this.cache,s=e.length,r=Ui(t,s);fe(n,r)||(i.uniform1iv(this.addr,r),pe(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Fi(Ca):a=wa;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function E5(i,e,t){const n=this.cache,s=e.length,r=Ui(t,s);fe(n,r)||(i.uniform1iv(this.addr,r),pe(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Da,r[a])}function y5(i,e,t){const n=this.cache,s=e.length,r=Ui(t,s);fe(n,r)||(i.uniform1iv(this.addr,r),pe(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Fi(Pa):a=Ia;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function T5(i,e,t){const n=this.cache,s=e.length,r=Ui(t,s);fe(n,r)||(i.uniform1iv(this.addr,r),pe(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||La,r[a])}function b5(i){switch(i){case 5126:return a5;case 35664:return o5;case 35665:return l5;case 35666:return c5;case 35674:return h5;case 35675:return u5;case 35676:return d5;case 5124:case 35670:return f5;case 35667:case 35671:return p5;case 35668:case 35672:return m5;case 35669:case 35673:return g5;case 5125:return _5;case 36294:return x5;case 36295:return v5;case 36296:return S5;case 35678:case 36198:case 36298:case 36306:case 35682:return M5;case 35679:case 36299:case 36307:return E5;case 35680:case 36300:case 36308:case 36293:return y5;case 36289:case 36303:case 36311:case 36292:return T5}}class A5{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=r5(t.type)}}class R5{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=b5(t.type)}}class w5{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],n)}}}const u1=/(\w+)(\])?(\[|\.)?/g;function Ar(i,e){i.seq.push(e),i.map[e.id]=e}function C5(i,e,t){const n=i.name,s=n.length;for(u1.lastIndex=0;;){const r=u1.exec(n),a=u1.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Ar(t,l===void 0?new A5(o,i,e):new R5(o,i,e));break}else{let p=t.map[o];p===void 0&&(p=new w5(o),Ar(t,p)),t=p}}}class yi{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);C5(o,c,this)}const s=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function Rr(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const P5=37297;let L5=0;function D5(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const wr=new I0;function I5(i){V0._getMatrix(wr,V0.workingColorSpace,i);const e=`mat3( ${wr.elements.map(t=>t.toFixed(4))} )`;switch(V0.getTransfer(i)){case Ri:return[e,"LinearTransferOETF"];case J0:return[e,"sRGBTransferOETF"];default:return R0("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Cr(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+D5(i.getShaderSource(e),o)}else return r}function N5(i,e){const t=I5(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const U5={[Vr]:"Linear",[Wr]:"Reinhard",[Xr]:"Cineon",[Yr]:"ACESFilmic",[Kr]:"AgX",[Zr]:"Neutral",[qr]:"Custom"};function F5(i,e){const t=U5[e];return t===void 0?(R0("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const mi=new U;function O5(){V0.getLuminanceCoefficients(mi);const i=mi.x.toFixed(4),e=mi.y.toFixed(4),t=mi.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function B5(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Pn).join(`
`)}function z5(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function G5(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Pn(i){return i!==""}function Pr(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Lr(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const H5=/^[ \t]*#include +<([\w\d./]+)>/gm;function ns(i){return i.replace(H5,k5)}function k5(i,e){const t=O0[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return ns(t)}const V5=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Dr(i){return i.replace(V5,W5)}function W5(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ir(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}const X5={[_i]:"SHADOWMAP_TYPE_PCF",[Cn]:"SHADOWMAP_TYPE_VSM"};function Y5(i){return X5[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const q5={[Un]:"ENVMAP_MODE_REFRACTION"};function K5(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":q5[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Z5={[kr]:"ENVMAP_BLENDING_MULTIPLY",[po]:"ENVMAP_BLENDING_MIX",[mo]:"ENVMAP_BLENDING_ADD"};function $5(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Z5[i.combine]||"ENVMAP_BLENDING_NONE"}function J5(i,e,t,n){const s=i.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const c=Y5(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=K5(t),p=$5(t),u=B5(t),f=z5(r),x=s.createProgram();let S,m,d=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(S=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Pn).join(`
`),S.length>0&&(S+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Pn).join(`
`),m.length>0&&(m+=`
`)):(S=[Ir(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Pn).join(`
`),m=[Ir(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+p:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==St?"#define TONE_MAPPING":"",t.toneMapping!==St?O0.tonemapping_pars_fragment:"",t.toneMapping!==St?F5("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",O0.colorspace_pars_fragment,N5("linearToOutputTexel",t.outputColorSpace),O5(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Pn).join(`
`)),a=ns(a),a=Pr(a,t),a=Lr(a,t),o=ns(o),o=Pr(o,t),o=Lr(o,t),a=Dr(a),o=Dr(o),t.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,S=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,m=["#define varying in",t.glslVersion===Us?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Us?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const M=d+S+a,A=d+m+o,T=Rr(s,s.VERTEX_SHADER,M),R=Rr(s,s.FRAGMENT_SHADER,A);s.attachShader(x,T),s.attachShader(x,R),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function b(L){if(i.debug.checkShaderErrors){const D=s.getProgramInfoLog(x)||"",z=s.getShaderInfoLog(T)||"",Y=s.getShaderInfoLog(R)||"",w=D.trim(),G=z.trim(),V=Y.trim();let H=!0,j=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,T,R);else{const W=Cr(s,T,"vertex"),Q=Cr(s,R,"fragment");q0("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+w+`
`+W+`
`+Q)}else w!==""?R0("WebGLProgram: Program Info Log:",w):(G===""||V==="")&&(j=!1);j&&(L.diagnostics={runnable:H,programLog:w,vertexShader:{log:G,prefix:S},fragmentShader:{log:V,prefix:m}})}s.deleteShader(T),s.deleteShader(R),g=new yi(s,x),E=G5(s,x)}let g;this.getUniforms=function(){return g===void 0&&b(this),g};let E;this.getAttributes=function(){return E===void 0&&b(this),E};let N=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(x,P5)),N},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=L5++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=R,this}let Q5=0;class j5{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new el(e),t.set(e,n)),n}}class el{constructor(e){this.id=Q5++,this.code=e,this.usedTimes=0}}function tl(i){return i===Xt||i===Ti||i===bi}function nl(i,e,t,n,s,r){const a=new da,o=new j5,c=new Set,l=[],h=new Map,p=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(g){return c.add(g),g===0?"uv":`uv${g}`}function x(g,E,N,L,D,z){const Y=L.fog,w=D.geometry,G=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?L.environment:null,V=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,H=e.get(g.envMap||G,V),j=u[g.type];let W=n.precision;g.precision!==null&&(W=n.getMaxPrecision(g.precision),W!==g.precision&&R0("WebGLProgram.getParameters:",g.precision,"not supported, using",W,"instead."));const Q=w.morphAttributes.position||w.morphAttributes.normal||w.morphAttributes.color,e0=Q!==void 0?Q.length:0;let _0=0;w.morphAttributes.position!==void 0&&(_0=1),w.morphAttributes.normal!==void 0&&(_0=2),w.morphAttributes.color!==void 0&&(_0=3);let C0,Z,p0,v0;if(j){const d0=rt[j];C0=d0.vertexShader,Z=d0.fragmentShader}else{C0=g.vertexShader,Z=g.fragmentShader;const d0=o.getVertexShaderStage(g),$0=o.getFragmentShaderStage(g);o.update(g,d0,$0),p0=d0.id,v0=$0.id}const b0=i.getRenderTarget(),m0=i.state.buffers.depth.getReversed(),D0=D.isInstancedMesh===!0,oe=D.isBatchedMesh===!0,w0=!!g.map,Z0=!!g.matcap,Q0=!!H,G0=Q0&&H.isPMREMTexture===!0,Se=!!g.aoMap,he=!!g.lightMap,Le=!!g.bumpMap&&g.wireframe===!1,ie=!!g.normalMap,nt=!!g.displacementMap,me=!!g.emissiveMap,Ge=!!g.metalnessMap,He=!!g.roughnessMap,ke=g.anisotropy>0,I=g.clearcoat>0,Ve=g.diffuseRoughness>0,te=g.dispersion>0,ne=g.retroreflectivity>0,u0=g.iridescence>0,ue=g.sheen>0,A0=g.transmission>0,P0=ke&&!!g.anisotropyMap,y=I&&!!g.clearcoatMap,_=I&&!!g.clearcoatNormalMap,O=I&&!!g.clearcoatRoughnessMap,t0=Ve&&!!g.diffuseRoughnessMap,J=u0&&!!g.iridescenceMap,s0=u0&&!!g.iridescenceThicknessMap,c0=ue&&!!g.sheenColorMap,q=ue&&!!g.sheenRoughnessMap,K=!!g.specularMap,a0=!!g.specularColorMap,C=!!g.specularIntensityMap,$=A0&&!!g.transmissionMap,X=A0&&!!g.thicknessMap,o0=!!g.gradientMap,i0=!!g.alphaMap,r0=g.alphaTest>0,y0=!!g.alphaHash,F0=!!g.extensions;let n0=St;g.toneMapped&&(b0===null||b0.isXRRenderTarget===!0)&&(n0=i.toneMapping);const T0=G0?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,U0={shaderID:j,shaderType:g.type,shaderName:g.name,vertexShader:C0,fragmentShader:Z,defines:g.defines,customVertexShaderID:p0,customFragmentShaderID:v0,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:W,batching:oe,batchingColor:oe&&D._colorsTexture!==null,instancing:D0,instancingColor:D0&&D.instanceColor!==null,instancingMorph:D0&&D.morphTexture!==null,outputColorSpace:b0===null?i.outputColorSpace:b0.isXRRenderTarget===!0?b0.texture.colorSpace:V0.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:w0,matcap:Z0,envMap:Q0,envMapMode:Q0&&H.mapping,envMapPMREM:G0,envMapMaxLod:G0?T0.length-1:null,envMapSize:G0?T0[0].width:null,aoMap:Se,lightMap:he,bumpMap:Le,normalMap:ie,displacementMap:nt,emissiveMap:me,normalMapObjectSpace:ie&&g.normalMapType===xo,normalMapTangentSpace:ie&&g.normalMapType===j1,packedNormalMap:ie&&g.normalMapType===j1&&tl(g.normalMap.format),metalnessMap:Ge,roughnessMap:He,anisotropy:ke,anisotropyMap:P0,clearcoat:I,clearcoatMap:y,clearcoatNormalMap:_,clearcoatRoughnessMap:O,diffuseRoughness:Ve,diffuseRoughnessMap:t0,dispersion:te,retroreflection:ne,iridescence:u0,iridescenceMap:J,iridescenceThicknessMap:s0,sheen:ue,sheenColorMap:c0,sheenRoughnessMap:q,specularMap:K,specularColorMap:a0,specularIntensityMap:C,transmission:A0,transmissionMap:$,thicknessMap:X,gradientMap:o0,opaque:g.transparent===!1&&g.blending===Ln&&g.alphaToCoverage===!1,alphaMap:i0,alphaTest:r0,alphaHash:y0,combine:g.combine,mapUv:w0&&f(g.map.channel),aoMapUv:Se&&f(g.aoMap.channel),lightMapUv:he&&f(g.lightMap.channel),bumpMapUv:Le&&f(g.bumpMap.channel),normalMapUv:ie&&f(g.normalMap.channel),displacementMapUv:nt&&f(g.displacementMap.channel),emissiveMapUv:me&&f(g.emissiveMap.channel),metalnessMapUv:Ge&&f(g.metalnessMap.channel),roughnessMapUv:He&&f(g.roughnessMap.channel),anisotropyMapUv:P0&&f(g.anisotropyMap.channel),clearcoatMapUv:y&&f(g.clearcoatMap.channel),clearcoatNormalMapUv:_&&f(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:O&&f(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:t0&&f(g.diffuseRoughnessMap.channel),iridescenceMapUv:J&&f(g.iridescenceMap.channel),iridescenceThicknessMapUv:s0&&f(g.iridescenceThicknessMap.channel),sheenColorMapUv:c0&&f(g.sheenColorMap.channel),sheenRoughnessMapUv:q&&f(g.sheenRoughnessMap.channel),specularMapUv:K&&f(g.specularMap.channel),specularColorMapUv:a0&&f(g.specularColorMap.channel),specularIntensityMapUv:C&&f(g.specularIntensityMap.channel),transmissionMapUv:$&&f(g.transmissionMap.channel),thicknessMapUv:X&&f(g.thicknessMap.channel),alphaMapUv:i0&&f(g.alphaMap.channel),vertexTangents:!!w.attributes.tangent&&(ie||ke),vertexNormals:!!w.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!w.attributes.color&&w.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!w.attributes.uv&&(w0||i0),fog:!!Y,useFog:g.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||w.attributes.normal===void 0&&ie===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:m0,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:w.attributes.position!==void 0,morphTargets:w.morphAttributes.position!==void 0,morphNormals:w.morphAttributes.normal!==void 0,morphColors:w.morphAttributes.color!==void 0,morphTargetsCount:e0,morphTextureStride:_0,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:z.filter(d0=>d0.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:n0,decodeVideoTexture:w0&&g.map.isVideoTexture===!0&&V0.getTransfer(g.map.colorSpace)===J0,decodeVideoTextureEmissive:me&&g.emissiveMap.isVideoTexture===!0&&V0.getTransfer(g.emissiveMap.colorSpace)===J0,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===xt,flipSided:g.side===Ne,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:F0&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(F0&&g.extensions.multiDraw===!0||oe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return U0.vertexUv1s=c.has(1),U0.vertexUv2s=c.has(2),U0.vertexUv3s=c.has(3),c.clear(),U0}function S(g){const E=[];if(g.shaderID?E.push(g.shaderID):(E.push(g.customVertexShaderID),E.push(g.customFragmentShaderID)),g.defines!==void 0)for(const N in g.defines)E.push(N),E.push(g.defines[N]);return g.isRawShaderMaterial===!1&&(m(E,g),d(E,g),E.push(i.outputColorSpace)),E.push(g.customProgramCacheKey),E.join()}function m(g,E){g.push(E.precision),g.push(E.outputColorSpace),g.push(E.envMapMode),g.push(E.envMapPMREM),g.push(E.envMapMaxLod),g.push(E.envMapSize),g.push(E.mapUv),g.push(E.alphaMapUv),g.push(E.lightMapUv),g.push(E.aoMapUv),g.push(E.bumpMapUv),g.push(E.normalMapUv),g.push(E.displacementMapUv),g.push(E.emissiveMapUv),g.push(E.metalnessMapUv),g.push(E.roughnessMapUv),g.push(E.anisotropyMapUv),g.push(E.clearcoatMapUv),g.push(E.clearcoatNormalMapUv),g.push(E.clearcoatRoughnessMapUv),g.push(E.diffuseRoughnessMapUv),g.push(E.iridescenceMapUv),g.push(E.iridescenceThicknessMapUv),g.push(E.sheenColorMapUv),g.push(E.sheenRoughnessMapUv),g.push(E.specularMapUv),g.push(E.specularColorMapUv),g.push(E.specularIntensityMapUv),g.push(E.transmissionMapUv),g.push(E.thicknessMapUv),g.push(E.combine),g.push(E.fogExp2),g.push(E.sizeAttenuation),g.push(E.morphTargetsCount),g.push(E.numSunLights),g.push(E.numDirLights),g.push(E.numPointLights),g.push(E.numSpotLights),g.push(E.numSpotLightMaps),g.push(E.numHemiLights),g.push(E.numRectAreaLights),g.push(E.numSunLightShadows),g.push(E.numDirLightShadows),g.push(E.numPointLightShadows),g.push(E.numSpotLightShadows),g.push(E.numSpotLightShadowsWithMaps),g.push(E.numLightProbes),g.push(E.numLightProbeGrids),g.push(E.shadowMapType),g.push(E.toneMapping),g.push(E.numClippingPlanes),g.push(E.numClipIntersection),g.push(E.depthPacking)}function d(g,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.diffuseRoughness&&a.enable(25),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function M(g){const E=u[g.type];let N;if(E){const L=rt[E];N=x2.clone(L.uniforms)}else N=g.uniforms;return N}function A(g,E){let N=h.get(E);return N!==void 0?++N.usedTimes:(N=new J5(i,E,g,s),l.push(N),h.set(E,N)),N}function T(g){if(--g.usedTimes===0){const E=l.indexOf(g);l[E]=l[l.length-1],l.pop(),h.delete(g.cacheKey),g.destroy()}}function R(g){o.remove(g)}function b(){o.dispose()}return{getParameters:x,getProgramCacheKey:S,getUniforms:M,acquireProgram:A,releaseProgram:T,releaseShaderCache:R,programs:l,dispose:b}}function il(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function sl(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Nr(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Ur(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,x,S,m,d){let M=i[e];return M===void 0?(M={id:u.id,object:u,geometry:f,material:x,materialVariant:a(u),groupOrder:S,renderOrder:u.renderOrder,z:m,group:d},i[e]=M):(M.id=u.id,M.object=u,M.geometry=f,M.material=x,M.materialVariant=a(u),M.groupOrder=S,M.renderOrder=u.renderOrder,M.z=m,M.group=d),e++,M}function c(u,f,x,S,m,d,M){M.reversedDepth===!0&&(m=-m);const A=o(u,f,x,S,m,d);x.transmission>0?n.push(A):x.transparent===!0?s.push(A):t.push(A)}function l(u,f,x,S,m,d){const M=o(u,f,x,S,m,d);x.transmission>0?n.unshift(M):x.transparent===!0?s.unshift(M):t.unshift(M)}function h(u,f){t.length>1&&t.sort(u||sl),n.length>1&&n.sort(f||Nr),s.length>1&&s.sort(f||Nr)}function p(){for(let u=e,f=i.length;u<f;u++){const x=i[u];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:p,sort:h}}function rl(){let i=new WeakMap;function e(n,s){const r=i.get(n);let a;return r===void 0?(a=new Ur,i.set(n,[a])):s>=r.length?(a=new Ur,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function al(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new U,color:new z0};break;case"SpotLight":t={position:new U,direction:new U,color:new z0,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new z0,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new z0,groundColor:new z0};break;case"RectAreaLight":t={color:new z0,position:new U,halfWidth:new U,halfHeight:new U};break}return i[e.id]=t,t}}}function ol(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new N0};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new N0};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new N0,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let ll=0;function cl(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function hl(i){const e=new al,t=ol(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new U);const s=new U,r=new X0,a=new X0;function o(l){let h=0,p=0,u=0;for(let z=0;z<9;z++)n.probe[z].set(0,0,0);let f=0,x=0,S=0,m=0,d=0,M=0,A=0,T=0,R=0,b=0,g=0,E=0,N=0,L=0;l.sort(cl);for(let z=0,Y=l.length;z<Y;z++){const w=l[z],G=w.color,V=w.intensity,H=w.distance;let j=null;if(w.shadow&&w.shadow.map&&(w.shadow.map.texture.format===Xt?j=w.shadow.map.texture:j=w.shadow.map.depthTexture||w.shadow.map.texture),w.isAmbientLight)h+=G.r*V,p+=G.g*V,u+=G.b*V;else if(w.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(w.sh.coefficients[W],V);L++}else if(w.isSunLight){const W=e.get(w);if(W.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){const Q=w.shadow,e0=t.get(w);e0.shadowIntensity=Q.intensity,e0.shadowBias=Q.bias,e0.shadowNormalBias=Q.normalBias,e0.shadowRadius=Q.radius,e0.shadowMapSize.copy(Q.mapSize).multiply(Q.getFrameExtents()),n.sunShadow[x]=e0,n.sunShadowMap[x]=j;const _0=Q.getViewportCount();for(let C0=0;C0<_0;C0++)n.sunShadowMatrix[S+C0]=Q.getMatrix(C0),n.sunShadowCascade[S+C0]=Q._cascadeData[C0];S+=_0,x++}n.sun[f]=W,f++}else if(w.isDirectionalLight){const W=e.get(w);if(W.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){const Q=w.shadow,e0=t.get(w);e0.shadowIntensity=Q.intensity,e0.shadowBias=Q.bias,e0.shadowNormalBias=Q.normalBias,e0.shadowRadius=Q.radius,e0.shadowMapSize=Q.mapSize,n.directionalShadow[m]=e0,n.directionalShadowMap[m]=j,n.directionalShadowMatrix[m]=w.shadow.matrix,R++}n.directional[m]=W,m++}else if(w.isSpotLight){const W=e.get(w);W.position.setFromMatrixPosition(w.matrixWorld),W.color.copy(G).multiplyScalar(V),W.distance=H,W.coneCos=Math.cos(w.angle),W.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),W.decay=w.decay,n.spot[M]=W;const Q=w.shadow;if(w.map&&(n.spotLightMap[E]=w.map,E++,Q.updateMatrices(w),w.castShadow&&N++),n.spotLightMatrix[M]=Q.matrix,w.castShadow){const e0=t.get(w);e0.shadowIntensity=Q.intensity,e0.shadowBias=Q.bias,e0.shadowNormalBias=Q.normalBias,e0.shadowRadius=Q.radius,e0.shadowMapSize=Q.mapSize,n.spotShadow[M]=e0,n.spotShadowMap[M]=j,g++}M++}else if(w.isRectAreaLight){const W=e.get(w);W.color.copy(G).multiplyScalar(V),W.halfWidth.set(w.width*.5,0,0),W.halfHeight.set(0,w.height*.5,0),n.rectArea[A]=W,A++}else if(w.isPointLight){const W=e.get(w);if(W.color.copy(w.color).multiplyScalar(w.intensity),W.distance=w.distance,W.decay=w.decay,w.castShadow){const Q=w.shadow,e0=t.get(w);e0.shadowIntensity=Q.intensity,e0.shadowBias=Q.bias,e0.shadowNormalBias=Q.normalBias,e0.shadowRadius=Q.radius,e0.shadowMapSize=Q.mapSize,e0.shadowCameraNear=Q.camera.near,e0.shadowCameraFar=Q.camera.far,n.pointShadow[d]=e0,n.pointShadowMap[d]=j,n.pointShadowMatrix[d]=w.shadow.matrix,b++}n.point[d]=W,d++}else if(w.isHemisphereLight){const W=e.get(w);W.skyColor.copy(w.color).multiplyScalar(V),W.groundColor.copy(w.groundColor).multiplyScalar(V),n.hemi[T]=W,T++}}A>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=f0.LTC_FLOAT_1,n.rectAreaLTC2=f0.LTC_FLOAT_2):(n.rectAreaLTC1=f0.LTC_HALF_1,n.rectAreaLTC2=f0.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=p,n.ambient[2]=u;const D=n.hash;(D.sunLength!==f||D.directionalLength!==m||D.pointLength!==d||D.spotLength!==M||D.rectAreaLength!==A||D.hemiLength!==T||D.numSunShadows!==x||D.numDirectionalShadows!==R||D.numPointShadows!==b||D.numSpotShadows!==g||D.numSpotMaps!==E||D.numLightProbes!==L)&&(n.sun.length=f,n.directional.length=m,n.spot.length=M,n.rectArea.length=A,n.point.length=d,n.hemi.length=T,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=S,n.sunShadowCascade.length=S,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+E-N,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=N,n.numLightProbes=L,D.sunLength=f,D.directionalLength=m,D.pointLength=d,D.spotLength=M,D.rectAreaLength=A,D.hemiLength=T,D.numSunShadows=x,D.numDirectionalShadows=R,D.numPointShadows=b,D.numSpotShadows=g,D.numSpotMaps=E,D.numLightProbes=L,n.version=ll++)}function c(l,h){let p=0,u=0,f=0,x=0,S=0,m=0;const d=h.matrixWorldInverse;for(let M=0,A=l.length;M<A;M++){const T=l[M];if(T.isSunLight){const R=n.sun[p];R.direction.setFromMatrixPosition(T.matrixWorld),R.direction.transformDirection(d),p++}else if(T.isDirectionalLight){const R=n.directional[u];R.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(d),u++}else if(T.isSpotLight){const R=n.spot[x];R.position.setFromMatrixPosition(T.matrixWorld),R.position.applyMatrix4(d),R.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(d),x++}else if(T.isRectAreaLight){const R=n.rectArea[S];R.position.setFromMatrixPosition(T.matrixWorld),R.position.applyMatrix4(d),a.identity(),r.copy(T.matrixWorld),r.premultiply(d),a.extractRotation(r),R.halfWidth.set(T.width*.5,0,0),R.halfHeight.set(0,T.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),S++}else if(T.isPointLight){const R=n.point[f];R.position.setFromMatrixPosition(T.matrixWorld),R.position.applyMatrix4(d),f++}else if(T.isHemisphereLight){const R=n.hemi[m];R.direction.setFromMatrixPosition(T.matrixWorld),R.direction.transformDirection(d),m++}}}return{setup:o,setupView:c,state:n}}function Fr(i){const e=new hl(i),t=[],n=[],s=[];function r(p){h.camera=p,t.length=0,n.length=0,s.length=0}function a(p){p.isLightProbeGrid?s.push(p):t.push(p)}function o(p){n.push(p)}function c(){e.setup(t),s.sort((p,u)=>p.priority-u.priority||p.id-u.id)}function l(p){e.setupView(t,p)}const h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function ul(i){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new Fr(i),e.set(s,[o])):r>=a.length?(o=new Fr(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const dl=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fl=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,pl=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],ml=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],Or=new X0,wn=new U,d1=new U;function gl(i,e,t){let n=new zn;const s=new N0,r=new N0,a=new ae,o=new y2,c=new T2,l={},h=t.maxTextureSize,p={[Wt]:Ne,[Ne]:Wt,[xt]:xt},u=new Yt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new N0},radius:{value:4}},vertexShader:dl,fragmentShader:fl}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const x=new ze;x.setAttribute("position",new et(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const S=new yt(x,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_i;let d=this.type;this.render=function(b,g,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===Ka&&(R0("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=_i);const N=i.getRenderTarget(),L=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),z=i.state;z.setBlending(hn),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);const Y=d!==this.type;Y&&g.traverse(function(w){w.material&&(Array.isArray(w.material)?w.material.forEach(G=>G.needsUpdate=!0):w.material.needsUpdate=!0)});for(let w=0,G=b.length;w<G;w++){const V=b[w],H=V.shadow;if(H===void 0){R0("WebGLShadowMap:",V,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);const j=H.getFrameExtents();s.multiply(j),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/j.x),s.x=r.x*j.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/j.y),s.y=r.y*j.y,H.mapSize.y=r.y));const W=i.state.buffers.depth.getReversed();if(H.camera._reversedDepth=W,H.map===null||Y===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===Cn){if(V.isPointLight){R0("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new ot(s.x,s.y,{format:Xt,type:ct,minFilter:Ie,magFilter:Ie,generateMipmaps:!1}),H.map.texture.name=V.name+".shadowMap",H.map.depthTexture=new pn(s.x,s.y,Qe),H.map.depthTexture.name=V.name+".shadowMapDepth",H.map.depthTexture.format=Nt,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Ee,H.map.depthTexture.magFilter=Ee}else V.isPointLight?(H.map=new xs(s.x),H.map.depthTexture=new xa(s.x,lt)):(H.map=new ot(s.x,s.y),H.map.depthTexture=new pn(s.x,s.y,lt)),H.map.depthTexture.name=V.name+".shadowMap",H.map.depthTexture.format=Nt,this.type===_i?(H.map.depthTexture.compareFunction=W?sa:ia,H.map.depthTexture.minFilter=Ie,H.map.depthTexture.magFilter=Ie):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Ee,H.map.depthTexture.magFilter=Ee);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);const Q=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();V.isPointLight!==!0&&H.updateMatrices(V,E);const e0=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:E.layers;for(let _0=0;_0<Q;_0++){const C0=H.getCamera(_0);if(V.isPointLight){const Z=H.camera,p0=H.matrix,v0=V.distance||Z.far;v0!==Z.far&&(Z.far=v0,Z.updateProjectionMatrix()),wn.setFromMatrixPosition(V.matrixWorld),Z.position.copy(wn),d1.copy(Z.position),d1.add(pl[_0]),Z.up.copy(ml[_0]),Z.lookAt(d1),Z.updateMatrixWorld(),p0.makeTranslation(-wn.x,-wn.y,-wn.z),Or.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),H._frustum.setFromProjectionMatrix(Or,Z.coordinateSystem,Z.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)i.setRenderTarget(H.map,_0),i.clear();else{_0===0&&(i.setRenderTarget(H.map),i.clear());const Z=H.getViewport(_0);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),z.viewport(a)}n=H.getFrustum(_0),T(g,E,C0,V,e0,this.type)}H.isPointLightShadow!==!0&&this.type===Cn&&M(H,E),H.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(N,L,D)};function M(b,g){const E=e.update(S);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new ot(s.x,s.y,{format:Xt,type:ct}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),u.uniforms.shadow_pass.value=b.map.depthTexture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(g,null,E,u,S,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(g,null,E,f,S,null)}function A(b,g,E,N){let L=null;const D=E.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(D!==void 0)L=D;else if(L=E.isPointLight===!0?c:o,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){const z=L.uuid,Y=g.uuid;let w=l[z];w===void 0&&(w={},l[z]=w);let G=w[Y];G===void 0&&(G=L.clone(),w[Y]=G,g.addEventListener("dispose",R)),L=G}if(L.visible=g.visible,L.wireframe=g.wireframe,N===Cn?L.side=g.shadowSide!==null?g.shadowSide:g.side:L.side=g.shadowSide!==null?g.shadowSide:p[g.side],L.alphaMap=g.alphaMap,L.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,L.map=g.map,L.clipShadows=g.clipShadows,L.clippingPlanes=g.clippingPlanes,L.clipIntersection=g.clipIntersection,L.displacementMap=g.displacementMap,L.displacementScale=g.displacementScale,L.displacementBias=g.displacementBias,L.wireframeLinewidth=g.wireframeLinewidth,L.linewidth=g.linewidth,E.isPointLight===!0&&L.isMeshDistanceMaterial===!0){const z=i.properties.get(L);z.light=E}return L}function T(b,g,E,N,L,D){if(b.visible===!1)return;if(b.layers.test(L)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&D===Cn)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,b.matrixWorld);const w=e.update(b),G=b.material;if(Array.isArray(G)){const V=w.groups;for(let H=0,j=V.length;H<j;H++){const W=V[H],Q=G[W.materialIndex];if(Q&&Q.visible){const e0=A(b,Q,N,D);b.onBeforeShadow(i,b,g,E,w,e0,W),i.renderBufferDirect(E,null,w,e0,b,W),b.onAfterShadow(i,b,g,E,w,e0,W)}}}else if(G.visible){const V=A(b,G,N,D);b.onBeforeShadow(i,b,g,E,w,V,null),i.renderBufferDirect(E,null,w,V,b,null),b.onAfterShadow(i,b,g,E,w,V,null)}}const Y=b.children;for(let w=0,G=Y.length;w<G;w++)T(Y[w],g,E,N,L,D)}function R(b){b.target.removeEventListener("dispose",R);for(const E in l){const N=l[E],L=b.target.uuid;L in N&&(N[L].dispose(),delete N[L])}}}function _l(i,e){function t(){let C=!1;const $=new ae;let X=null;const o0=new ae(0,0,0,0);return{setMask:function(i0){X!==i0&&!C&&(i.colorMask(i0,i0,i0,i0),X=i0)},setLocked:function(i0){C=i0},setClear:function(i0,r0,y0,F0,n0){n0===!0&&(i0*=F0,r0*=F0,y0*=F0),$.set(i0,r0,y0,F0),o0.equals($)===!1&&(i.clearColor(i0,r0,y0,F0),o0.copy($))},reset:function(){C=!1,X=null,o0.set(-1,0,0,0)}}}function n(){let C=!1,$=!1,X=null,o0=null,i0=null;return{setReversed:function(r0){if($!==r0){const y0=e.get("EXT_clip_control");r0?y0.clipControlEXT(y0.LOWER_LEFT_EXT,y0.ZERO_TO_ONE_EXT):y0.clipControlEXT(y0.LOWER_LEFT_EXT,y0.NEGATIVE_ONE_TO_ONE_EXT),$=r0;const F0=i0;i0=null,this.setClear(F0)}},getReversed:function(){return $},setTest:function(r0){r0?m0(i.DEPTH_TEST):D0(i.DEPTH_TEST)},setMask:function(r0){X!==r0&&!C&&(i.depthMask(r0),X=r0)},setFunc:function(r0){if($&&(r0=Po[r0]),o0!==r0){switch(r0){case p1:i.depthFunc(i.NEVER);break;case m1:i.depthFunc(i.ALWAYS);break;case g1:i.depthFunc(i.LESS);break;case Nn:i.depthFunc(i.LEQUAL);break;case _1:i.depthFunc(i.EQUAL);break;case x1:i.depthFunc(i.GEQUAL);break;case v1:i.depthFunc(i.GREATER);break;case S1:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}o0=r0}},setLocked:function(r0){C=r0},setClear:function(r0){i0!==r0&&(i0=r0,$&&(r0=1-r0),i.clearDepth(r0))},reset:function(){C=!1,X=null,o0=null,i0=null,$=!1}}}function s(){let C=!1,$=null,X=null,o0=null,i0=null,r0=null,y0=null,F0=null,n0=null;return{setTest:function(T0){C||(T0?m0(i.STENCIL_TEST):D0(i.STENCIL_TEST))},setMask:function(T0){$!==T0&&!C&&(i.stencilMask(T0),$=T0)},setFunc:function(T0,U0,d0){(X!==T0||o0!==U0||i0!==d0)&&(i.stencilFunc(T0,U0,d0),X=T0,o0=U0,i0=d0)},setOp:function(T0,U0,d0){(r0!==T0||y0!==U0||F0!==d0)&&(i.stencilOp(T0,U0,d0),r0=T0,y0=U0,F0=d0)},setLocked:function(T0){C=T0},setClear:function(T0){n0!==T0&&(i.clearStencil(T0),n0=T0)},reset:function(){C=!1,$=null,X=null,o0=null,i0=null,r0=null,y0=null,F0=null,n0=null}}}const r=new t,a=new n,o=new s;let c={};const l=new WeakMap;let h={},p={},u={},f=new WeakMap,x=[],S=null,m=!1,d=null,M=null,A=null,T=null,R=null,b=null,g=null,E=new z0(0,0,0),N=0,L=!1,D=null,z=null,Y=null,w=null,G=null;const V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,j=0;const W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(W)[1]),H=j>=1):W.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),H=j>=2);let Q=null,e0={};const _0=i.getParameter(i.SCISSOR_BOX),C0=i.getParameter(i.VIEWPORT),Z=new ae().fromArray(_0),p0=new ae().fromArray(C0);function v0(C,$,X,o0){const i0=new Uint8Array(4),r0=i.createTexture();i.bindTexture(C,r0),i.texParameteri(C,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(C,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let y0=0;y0<X;y0++)C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY?i.texImage3D($,0,i.RGBA,1,1,o0,0,i.RGBA,i.UNSIGNED_BYTE,i0):i.texImage2D($+y0,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,i0);return r0}const b0={};b0[i.TEXTURE_2D]=v0(i.TEXTURE_2D,i.TEXTURE_2D,1),b0[i.TEXTURE_CUBE_MAP]=v0(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),b0[i.TEXTURE_2D_ARRAY]=v0(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),b0[i.TEXTURE_3D]=v0(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),m0(i.DEPTH_TEST),a.setFunc(Nn),Le(!1),ie(Ls),m0(i.CULL_FACE),Se(hn);function m0(C){h[C]!==!0&&(i.enable(C),h[C]=!0)}function D0(C){h[C]!==!1&&(i.disable(C),h[C]=!1)}function oe(C,$){return u[C]!==$?(i.bindFramebuffer(C,$),u[C]=$,C===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=$),C===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=$),!0):!1}function w0(C,$){let X=x,o0=!1;if(C){X=f.get($),X===void 0&&(X=[],f.set($,X));const i0=C.textures;if(X.length!==i0.length||X[0]!==i.COLOR_ATTACHMENT0){for(let r0=0,y0=i0.length;r0<y0;r0++)X[r0]=i.COLOR_ATTACHMENT0+r0;X.length=i0.length,o0=!0}}else X[0]!==i.BACK&&(X[0]=i.BACK,o0=!0);o0&&i.drawBuffers(X)}function Z0(C){return S!==C?(i.useProgram(C),S=C,!0):!1}const Q0={[on]:i.FUNC_ADD,[$a]:i.FUNC_SUBTRACT,[Ja]:i.FUNC_REVERSE_SUBTRACT};Q0[Qa]=i.MIN,Q0[ja]=i.MAX;const G0={[eo]:i.ZERO,[to]:i.ONE,[no]:i.SRC_COLOR,[Gr]:i.SRC_ALPHA,[lo]:i.SRC_ALPHA_SATURATE,[ao]:i.DST_COLOR,[so]:i.DST_ALPHA,[io]:i.ONE_MINUS_SRC_COLOR,[Hr]:i.ONE_MINUS_SRC_ALPHA,[oo]:i.ONE_MINUS_DST_COLOR,[ro]:i.ONE_MINUS_DST_ALPHA,[co]:i.CONSTANT_COLOR,[ho]:i.ONE_MINUS_CONSTANT_COLOR,[uo]:i.CONSTANT_ALPHA,[fo]:i.ONE_MINUS_CONSTANT_ALPHA};function Se(C,$,X,o0,i0,r0,y0,F0,n0,T0){if(C===hn){m===!0&&(D0(i.BLEND),m=!1);return}if(m===!1&&(m0(i.BLEND),m=!0),C!==Za){if(C!==d||T0!==L){if((M!==on||R!==on)&&(i.blendEquation(i.FUNC_ADD),M=on,R=on),T0)switch(C){case Ln:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ds:i.blendFunc(i.ONE,i.ONE);break;case Is:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ns:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:q0("WebGLState: Invalid blending: ",C);break}else switch(C){case Ln:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ds:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Is:q0("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ns:q0("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:q0("WebGLState: Invalid blending: ",C);break}A=null,T=null,b=null,g=null,E.set(0,0,0),N=0,d=C,L=T0}return}i0=i0||$,r0=r0||X,y0=y0||o0,($!==M||i0!==R)&&(i.blendEquationSeparate(Q0[$],Q0[i0]),M=$,R=i0),(X!==A||o0!==T||r0!==b||y0!==g)&&(i.blendFuncSeparate(G0[X],G0[o0],G0[r0],G0[y0]),A=X,T=o0,b=r0,g=y0),(F0.equals(E)===!1||n0!==N)&&(i.blendColor(F0.r,F0.g,F0.b,n0),E.copy(F0),N=n0),d=C,L=!1}function he(C,$){C.side===xt?D0(i.CULL_FACE):m0(i.CULL_FACE);let X=C.side===Ne;$&&(X=!X),Le(X),C.blending===Ln&&C.transparent===!1?Se(hn):Se(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),r.setMask(C.colorWrite);const o0=C.stencilWrite;o.setTest(o0),o0&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),me(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?m0(i.SAMPLE_ALPHA_TO_COVERAGE):D0(i.SAMPLE_ALPHA_TO_COVERAGE)}function Le(C){D!==C&&(C?i.frontFace(i.CW):i.frontFace(i.CCW),D=C)}function ie(C){C!==Ya?(m0(i.CULL_FACE),C!==z&&(C===Ls?i.cullFace(i.BACK):C===qa?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):D0(i.CULL_FACE),z=C}function nt(C){C!==Y&&(H&&i.lineWidth(C),Y=C)}function me(C,$,X){C?(m0(i.POLYGON_OFFSET_FILL),(w!==$||G!==X)&&(w=$,G=X,a.getReversed()&&($=-$,X=-X),i.polygonOffset($,X))):D0(i.POLYGON_OFFSET_FILL)}function Ge(C){C?m0(i.SCISSOR_TEST):D0(i.SCISSOR_TEST)}function He(C){C===void 0&&(C=i.TEXTURE0+V-1),Q!==C&&(i.activeTexture(C),Q=C)}function ke(C,$,X){X===void 0&&(Q===null?X=i.TEXTURE0+V-1:X=Q);let o0=e0[X];o0===void 0&&(o0={type:void 0,texture:void 0},e0[X]=o0),(o0.type!==C||o0.texture!==$)&&(Q!==X&&(i.activeTexture(X),Q=X),i.bindTexture(C,$||b0[C]),o0.type=C,o0.texture=$)}function I(){const C=e0[Q];C!==void 0&&C.type!==void 0&&(i.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function Ve(){try{i.compressedTexImage2D(...arguments)}catch(C){q0("WebGLState:",C)}}function te(){try{i.compressedTexImage3D(...arguments)}catch(C){q0("WebGLState:",C)}}function ne(){try{i.texSubImage2D(...arguments)}catch(C){q0("WebGLState:",C)}}function u0(){try{i.texSubImage3D(...arguments)}catch(C){q0("WebGLState:",C)}}function ue(){try{i.compressedTexSubImage2D(...arguments)}catch(C){q0("WebGLState:",C)}}function A0(){try{i.compressedTexSubImage3D(...arguments)}catch(C){q0("WebGLState:",C)}}function P0(){try{i.texStorage2D(...arguments)}catch(C){q0("WebGLState:",C)}}function y(){try{i.texStorage3D(...arguments)}catch(C){q0("WebGLState:",C)}}function _(){try{i.texImage2D(...arguments)}catch(C){q0("WebGLState:",C)}}function O(){try{i.texImage3D(...arguments)}catch(C){q0("WebGLState:",C)}}function t0(C){return p[C]!==void 0?p[C]:i.getParameter(C)}function J(C,$){p[C]!==$&&(i.pixelStorei(C,$),p[C]=$)}function s0(C){Z.equals(C)===!1&&(i.scissor(C.x,C.y,C.z,C.w),Z.copy(C))}function c0(C){p0.equals(C)===!1&&(i.viewport(C.x,C.y,C.z,C.w),p0.copy(C))}function q(C,$){let X=l.get($);X===void 0&&(X=new WeakMap,l.set($,X));let o0=X.get(C);o0===void 0&&(o0=i.getUniformBlockIndex($,C.name),i.uniformBlockBinding($,o0,o0),X.set(C,o0))}function K(C,$,X){const i0=l.get($).get(C);c[i0]!==X&&(i.bindBufferBase(i.UNIFORM_BUFFER,i0,X),c[i0]=X)}function a0(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},p={},Q=null,e0={},u={},c={},f=new WeakMap,x=[],S=null,m=!1,d=null,M=null,A=null,T=null,R=null,b=null,g=null,E=new z0(0,0,0),N=0,L=!1,D=null,z=null,Y=null,w=null,G=null,Z.set(0,0,i.canvas.width,i.canvas.height),p0.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:m0,disable:D0,bindFramebuffer:oe,drawBuffers:w0,useProgram:Z0,setBlending:Se,setMaterial:he,setFlipSided:Le,setCullFace:ie,setLineWidth:nt,setPolygonOffset:me,setScissorTest:Ge,activeTexture:He,bindTexture:ke,unbindTexture:I,compressedTexImage2D:Ve,compressedTexImage3D:te,texImage2D:_,texImage3D:O,pixelStorei:J,getParameter:t0,updateUBOMapping:q,uniformBlockBinding:K,texStorage2D:P0,texStorage3D:y,texSubImage2D:ne,texSubImage3D:u0,compressedTexSubImage2D:ue,compressedTexSubImage3D:A0,scissor:s0,viewport:c0,reset:a0}}function xl(i,e,t,n,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new N0,h=new WeakMap,p=new Set;let u;const f=new WeakMap,x=new Set,S=new FinalizationRegistry(y=>x.delete(y));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(y,_){return m?new OffscreenCanvas(y,_):wi("canvas")}function M(y,_,O){let t0=1;const J=P0(y);if((J.width>O||J.height>O)&&(t0=O/Math.max(J.width,J.height)),t0<1)if(typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&y instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&y instanceof ImageBitmap||typeof VideoFrame<"u"&&y instanceof VideoFrame){const s0=Math.floor(t0*J.width),c0=Math.floor(t0*J.height);u===void 0&&(u=d(s0,c0));const q=_?d(s0,c0):u;return q.width=s0,q.height=c0,q.getContext("2d").drawImage(y,0,0,s0,c0),R0("WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+s0+"x"+c0+")."),q}else return"data"in y&&R0("WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),y;return y}function A(y){return y.generateMipmaps}function T(y){i.generateMipmap(y)}function R(y){return y.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:y.isWebGL3DRenderTarget?i.TEXTURE_3D:y.isWebGLArrayRenderTarget||y.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(y,_,O,t0,J,s0=!1){if(y!==null){if(i[y]!==void 0)return i[y];R0("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+y+"'")}let c0;t0&&(c0=e.get("EXT_texture_norm16"),c0||R0("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let q=_;if(_===i.RED&&(O===i.FLOAT&&(q=i.R32F),O===i.HALF_FLOAT&&(q=i.R16F),O===i.UNSIGNED_BYTE&&(q=i.R8),O===i.UNSIGNED_SHORT&&c0&&(q=c0.R16_EXT),O===i.SHORT&&c0&&(q=c0.R16_SNORM_EXT)),_===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(q=i.R8UI),O===i.UNSIGNED_SHORT&&(q=i.R16UI),O===i.UNSIGNED_INT&&(q=i.R32UI),O===i.BYTE&&(q=i.R8I),O===i.SHORT&&(q=i.R16I),O===i.INT&&(q=i.R32I)),_===i.RG&&(O===i.FLOAT&&(q=i.RG32F),O===i.HALF_FLOAT&&(q=i.RG16F),O===i.UNSIGNED_BYTE&&(q=i.RG8),O===i.UNSIGNED_SHORT&&c0&&(q=c0.RG16_EXT),O===i.SHORT&&c0&&(q=c0.RG16_SNORM_EXT)),_===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&(q=i.RG8UI),O===i.UNSIGNED_SHORT&&(q=i.RG16UI),O===i.UNSIGNED_INT&&(q=i.RG32UI),O===i.BYTE&&(q=i.RG8I),O===i.SHORT&&(q=i.RG16I),O===i.INT&&(q=i.RG32I)),_===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&(q=i.RGB8UI),O===i.UNSIGNED_SHORT&&(q=i.RGB16UI),O===i.UNSIGNED_INT&&(q=i.RGB32UI),O===i.BYTE&&(q=i.RGB8I),O===i.SHORT&&(q=i.RGB16I),O===i.INT&&(q=i.RGB32I)),_===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&(q=i.RGBA8UI),O===i.UNSIGNED_SHORT&&(q=i.RGBA16UI),O===i.UNSIGNED_INT&&(q=i.RGBA32UI),O===i.BYTE&&(q=i.RGBA8I),O===i.SHORT&&(q=i.RGBA16I),O===i.INT&&(q=i.RGBA32I)),_===i.RGB&&(O===i.UNSIGNED_SHORT&&c0&&(q=c0.RGB16_EXT),O===i.SHORT&&c0&&(q=c0.RGB16_SNORM_EXT),O===i.UNSIGNED_INT_5_9_9_9_REV&&(q=i.RGB9_E5),O===i.UNSIGNED_INT_10F_11F_11F_REV&&(q=i.R11F_G11F_B10F)),_===i.RGBA){const K=s0?Ri:V0.getTransfer(J);O===i.FLOAT&&(q=i.RGBA32F),O===i.HALF_FLOAT&&(q=i.RGBA16F),O===i.UNSIGNED_BYTE&&(q=K===J0?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT&&c0&&(q=c0.RGBA16_EXT),O===i.SHORT&&c0&&(q=c0.RGBA16_SNORM_EXT),O===i.UNSIGNED_SHORT_4_4_4_4&&(q=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(q=i.RGB5_A1)}return(q===i.R16F||q===i.R32F||q===i.RG16F||q===i.RG32F||q===i.RGBA16F||q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function g(y,_){let O;return y?_===null||_===lt||_===fn?O=i.DEPTH24_STENCIL8:_===Qe?O=i.DEPTH32F_STENCIL8:_===Fn&&(O=i.DEPTH24_STENCIL8,R0("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===lt||_===fn?O=i.DEPTH_COMPONENT24:_===Qe?O=i.DEPTH_COMPONENT32F:_===Fn&&(O=i.DEPTH_COMPONENT16),O}function E(y,_){return A(y)===!0||y.isFramebufferTexture&&y.minFilter!==Ee&&y.minFilter!==Ie?Math.log2(Math.max(_.width,_.height))+1:y.mipmaps.length>0?y.mipmaps.length:y.isCompressedTexture&&Array.isArray(y.image)?_.mipmaps.length:1}function N(y){const _=new WeakRef(y);n.get(y).__ref=_,x.add(_),S.register(y,_,_)}function L(y){const _=n.get(y).__ref;_!==void 0&&(x.delete(_),S.unregister(_))}function D(y){Y(y.target)}function z(y){w(y.target)}function Y(y){y.removeEventListener("dispose",D),L(y),V(y),y.isVideoTexture&&h.delete(y),y.isHTMLTexture&&p.delete(y)}function w(y){y.removeEventListener("dispose",z),L(y),j(y)}function G(){for(const y of x){const _=y.deref();_!==void 0&&(_.isRenderTarget===!0?w(_):Y(_))}x.clear(),p.clear()}function V(y){const _=n.get(y);if(_.__webglInit===void 0)return;const O=y.source,t0=f.get(O);if(t0){const J=t0[_.__cacheKey];J.usedTimes--,J.usedTimes===0&&H(y),Object.keys(t0).length===0&&f.delete(O)}n.remove(y)}function H(y){const _=n.get(y);i.deleteTexture(_.__webglTexture);const O=y.source,t0=f.get(O);delete t0[_.__cacheKey],a.memory.textures--}function j(y){const _=n.get(y);_.__depthDisposeCallback&&_.__depthDisposeCallback();const O=y.depthTexture;if(O&&O.renderTarget===y&&Y(O),y.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(_.__webglFramebuffer[J]))for(let s0=0;s0<_.__webglFramebuffer[J].length;s0++)i.deleteFramebuffer(_.__webglFramebuffer[J][s0]);else i.deleteFramebuffer(_.__webglFramebuffer[J]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[J])}else{if(Array.isArray(_.__webglFramebuffer))for(let J=0;J<_.__webglFramebuffer.length;J++)i.deleteFramebuffer(_.__webglFramebuffer[J]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let J=0;J<_.__webglColorRenderbuffer.length;J++)_.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[J]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}const t0=y.textures;for(let J=0,s0=t0.length;J<s0;J++){const c0=n.get(t0[J]);c0.__webglTexture&&(i.deleteTexture(c0.__webglTexture),a.memory.textures--),n.remove(t0[J])}n.remove(y)}let W=0;function Q(){W=0}function e0(){return W}function _0(y){W=y}function C0(){const y=W;return y>=s.maxTextures&&R0("WebGLTextures: Trying to use "+(y+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,y}function Z(y){const _=[];return _.push(y.wrapS),_.push(y.wrapT),_.push(y.wrapR||0),_.push(y.magFilter),_.push(y.minFilter),_.push(y.anisotropy),_.push(y.internalFormat),_.push(y.format),_.push(y.type),_.push(y.generateMipmaps),_.push(y.mipmapsAutoUpdate),_.push(y.premultiplyAlpha),_.push(y.flipY),_.push(y.unpackAlignment),_.push(y.colorSpace),_.join()}function p0(y,_){const O=n.get(y);if(y.isVideoTexture&&ue(y),y.isRenderTargetTexture===!1&&y.isExternalTexture!==!0&&y.version>0&&O.__version!==y.version){const t0=y.image;if(t0===null)R0("WebGLRenderer: Texture marked for update but no image data found.");else if(t0.complete===!1)R0("WebGLRenderer: Texture marked for update but image is incomplete");else{he(O,y,_);return}}else y.isExternalTexture&&(O.__webglTexture=y.sourceTexture?y.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+_)}function v0(y,_){const O=n.get(y);if(y.isRenderTargetTexture===!1&&y.version>0&&O.__version!==y.version){he(O,y,_);return}else y.isExternalTexture&&(O.__webglTexture=y.sourceTexture?y.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+_)}function b0(y,_){const O=n.get(y);if(y.isRenderTargetTexture===!1&&y.version>0&&O.__version!==y.version){he(O,y,_);return}t.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+_)}function m0(y,_){const O=n.get(y);if(y.version>0&&O.__version!==y.version){Le(O,y,_);return}t.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+_)}const D0={[M1]:i.REPEAT,[vt]:i.CLAMP_TO_EDGE,[E1]:i.MIRRORED_REPEAT},oe={[Ee]:i.NEAREST,[go]:i.NEAREST_MIPMAP_NEAREST,[Wn]:i.NEAREST_MIPMAP_LINEAR,[Ie]:i.LINEAR,[Hi]:i.LINEAR_MIPMAP_NEAREST,[Dt]:i.LINEAR_MIPMAP_LINEAR},w0={[So]:i.NEVER,[ra]:i.ALWAYS,[Mo]:i.LESS,[ia]:i.LEQUAL,[Eo]:i.EQUAL,[sa]:i.GEQUAL,[yo]:i.GREATER,[To]:i.NOTEQUAL};function Z0(y,_){if(_.type===Qe&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===Ie||_.magFilter===Hi||_.magFilter===Wn||_.magFilter===Dt||_.minFilter===Ie||_.minFilter===Hi||_.minFilter===Wn||_.minFilter===Dt)&&R0("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(y,i.TEXTURE_WRAP_S,D0[_.wrapS]),i.texParameteri(y,i.TEXTURE_WRAP_T,D0[_.wrapT]),(y===i.TEXTURE_3D||y===i.TEXTURE_2D_ARRAY)&&i.texParameteri(y,i.TEXTURE_WRAP_R,D0[_.wrapR]),i.texParameteri(y,i.TEXTURE_MAG_FILTER,oe[_.magFilter]),i.texParameteri(y,i.TEXTURE_MIN_FILTER,oe[_.minFilter]),_.compareFunction&&(i.texParameteri(y,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(y,i.TEXTURE_COMPARE_FUNC,w0[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Ee||_.minFilter!==Wn&&_.minFilter!==Dt||_.type===Qe&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){const O=e.get("EXT_texture_filter_anisotropic");i.texParameterf(y,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function Q0(y,_){let O=!1;y.__webglInit===void 0&&(y.__webglInit=!0,_.addEventListener("dispose",D),N(_));const t0=_.source;let J=f.get(t0);J===void 0&&(J={},f.set(t0,J));const s0=Z(_);if(s0!==y.__cacheKey){J[s0]===void 0&&(J[s0]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,O=!0),J[s0].usedTimes++;const c0=J[y.__cacheKey];c0!==void 0&&(J[y.__cacheKey].usedTimes--,c0.usedTimes===0&&H(_)),y.__cacheKey=s0,y.__webglTexture=J[s0].texture}return O}function G0(y,_,O){return Math.floor(Math.floor(y/O)/_)}function Se(y,_,O,t0){const s0=y.updateRanges;if(s0.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,_.width,_.height,O,t0,_.data);else{s0.sort((C,$)=>C.start-$.start);let c0=0;for(let C=1;C<s0.length;C++){const $=s0[c0],X=s0[C],o0=$.start+$.count,i0=G0(X.start,_.width,4),r0=G0($.start,_.width,4);X.start<=o0+1&&i0===r0&&G0(X.start+X.count-1,_.width,4)===i0?$.count=Math.max($.count,X.start+X.count-$.start):(++c0,s0[c0]=X)}s0.length=c0+1;const q=t.getParameter(i.UNPACK_ROW_LENGTH),K=t.getParameter(i.UNPACK_SKIP_PIXELS),a0=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,_.width);for(let C=0,$=s0.length;C<$;C++){const X=s0[C],o0=Math.floor(X.start/4),i0=Math.ceil(X.count/4),r0=o0%_.width,y0=Math.floor(o0/_.width),F0=i0,n0=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,r0),t.pixelStorei(i.UNPACK_SKIP_ROWS,y0),t.texSubImage2D(i.TEXTURE_2D,0,r0,y0,F0,n0,O,t0,_.data)}y.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,q),t.pixelStorei(i.UNPACK_SKIP_PIXELS,K),t.pixelStorei(i.UNPACK_SKIP_ROWS,a0)}}function he(y,_,O){let t0=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(t0=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(t0=i.TEXTURE_3D);const J=Q0(y,_),s0=_.source;t.bindTexture(t0,y.__webglTexture,i.TEXTURE0+O);const c0=n.get(s0);if(s0.version!==c0.__version||J===!0){if(t.activeTexture(i.TEXTURE0+O),(typeof ImageBitmap<"u"&&_.image instanceof ImageBitmap)===!1){const n0=V0.getPrimaries(V0.workingColorSpace),T0=_.colorSpace===Lt?null:V0.getPrimaries(_.colorSpace),U0=_.colorSpace===Lt||n0===T0?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,U0)}t.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment);let K=M(_.image,!1,s.maxTextureSize);K=A0(_,K);const a0=r.convert(_.format,_.colorSpace),C=r.convert(_.type);let $=b(_.internalFormat,a0,C,_.normalized,_.colorSpace,_.isVideoTexture);Z0(t0,_);let X;const o0=_.mipmaps,i0=_.isVideoTexture!==!0,r0=c0.__version===void 0||J===!0,y0=s0.dataReady,F0=E(_,K);if(_.isDepthTexture)$=g(_.format===It,_.type),r0&&(i0?t.texStorage2D(i.TEXTURE_2D,1,$,K.width,K.height):t.texImage2D(i.TEXTURE_2D,0,$,K.width,K.height,0,a0,C,null));else if(_.isDataTexture)if(o0.length>0){i0&&r0&&t.texStorage2D(i.TEXTURE_2D,F0,$,o0[0].width,o0[0].height);for(let n0=0,T0=o0.length;n0<T0;n0++)X=o0[n0],i0?y0&&t.texSubImage2D(i.TEXTURE_2D,n0,0,0,X.width,X.height,a0,C,X.data):t.texImage2D(i.TEXTURE_2D,n0,$,X.width,X.height,0,a0,C,X.data);_.generateMipmaps=!1}else i0?(r0&&t.texStorage2D(i.TEXTURE_2D,F0,$,K.width,K.height),y0&&Se(_,K,a0,C)):t.texImage2D(i.TEXTURE_2D,0,$,K.width,K.height,0,a0,C,K.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){i0&&r0&&t.texStorage3D(i.TEXTURE_2D_ARRAY,F0,$,o0[0].width,o0[0].height,K.depth);for(let n0=0,T0=o0.length;n0<T0;n0++)if(X=o0[n0],_.format!==at)if(a0!==null)if(i0){if(y0)if(_.layerUpdates.size>0){const U0=gr(X.width,X.height,_.format,_.type);for(const d0 of _.layerUpdates){const $0=X.data.subarray(d0*U0/X.data.BYTES_PER_ELEMENT,(d0+1)*U0/X.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,n0,0,0,d0,X.width,X.height,1,a0,$0)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,n0,0,0,0,X.width,X.height,K.depth,a0,X.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,n0,$,X.width,X.height,K.depth,0,X.data,0,0);else R0("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else i0?y0&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,n0,0,0,0,X.width,X.height,K.depth,a0,C,X.data):t.texImage3D(i.TEXTURE_2D_ARRAY,n0,$,X.width,X.height,K.depth,0,a0,C,X.data);_.layerUpdates.size>0&&_.clearLayerUpdates()}else{i0&&r0&&t.texStorage2D(i.TEXTURE_2D,F0,$,o0[0].width,o0[0].height);for(let n0=0,T0=o0.length;n0<T0;n0++)X=o0[n0],_.format!==at?a0!==null?i0?y0&&t.compressedTexSubImage2D(i.TEXTURE_2D,n0,0,0,X.width,X.height,a0,X.data):t.compressedTexImage2D(i.TEXTURE_2D,n0,$,X.width,X.height,0,X.data):R0("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):i0?y0&&t.texSubImage2D(i.TEXTURE_2D,n0,0,0,X.width,X.height,a0,C,X.data):t.texImage2D(i.TEXTURE_2D,n0,$,X.width,X.height,0,a0,C,X.data)}else if(_.isDataArrayTexture)if(i0){if(r0&&t.texStorage3D(i.TEXTURE_2D_ARRAY,F0,$,K.width,K.height,K.depth),y0)if(_.layerUpdates.size>0){const n0=gr(K.width,K.height,_.format,_.type);for(const T0 of _.layerUpdates){const U0=K.data.subarray(T0*n0/K.data.BYTES_PER_ELEMENT,(T0+1)*n0/K.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,T0,K.width,K.height,1,a0,C,U0)}_.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,a0,C,K.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,$,K.width,K.height,K.depth,0,a0,C,K.data);else if(_.isData3DTexture)i0?(r0&&t.texStorage3D(i.TEXTURE_3D,F0,$,K.width,K.height,K.depth),y0&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,a0,C,K.data)):t.texImage3D(i.TEXTURE_3D,0,$,K.width,K.height,K.depth,0,a0,C,K.data);else if(_.isFramebufferTexture){if(r0)if(i0)t.texStorage2D(i.TEXTURE_2D,F0,$,K.width,K.height);else{let n0=K.width,T0=K.height;for(let U0=0;U0<F0;U0++)t.texImage2D(i.TEXTURE_2D,U0,$,n0,T0,0,a0,C,null),n0>>=1,T0>>=1}}else if(_.isHTMLTexture){if("texElementImage2D"in i){const n0=i.canvas;if(n0.hasAttribute("layoutsubtree")||n0.setAttribute("layoutsubtree","true"),K.parentNode!==n0){n0.appendChild(K),p.add(_),n0.onpaint=T0=>{const U0=T0.changedElements;for(const d0 of p)U0.includes(d0.image)&&(d0.needsUpdate=!0)},n0.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,K);else{const U0=i.RGBA,d0=i.RGBA,$0=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,U0,d0,$0,K)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(o0.length>0){if(i0&&r0){const n0=P0(o0[0]);t.texStorage2D(i.TEXTURE_2D,F0,$,n0.width,n0.height)}for(let n0=0,T0=o0.length;n0<T0;n0++)X=o0[n0],i0?y0&&t.texSubImage2D(i.TEXTURE_2D,n0,0,0,a0,C,X):t.texImage2D(i.TEXTURE_2D,n0,$,a0,C,X);_.generateMipmaps=!1}else if(i0){if(r0){const n0=P0(K);t.texStorage2D(i.TEXTURE_2D,F0,$,n0.width,n0.height)}y0&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,a0,C,K)}else t.texImage2D(i.TEXTURE_2D,0,$,a0,C,K);A(_)&&_.mipmapsAutoUpdate===!0&&T(t0),c0.__version=s0.version,_.onUpdate&&_.onUpdate(_)}y.__version=_.version}function Le(y,_,O){if(_.image.length!==6)return;const t0=Q0(y,_),J=_.source;t.bindTexture(i.TEXTURE_CUBE_MAP,y.__webglTexture,i.TEXTURE0+O);const s0=n.get(J);if(J.version!==s0.__version||t0===!0){t.activeTexture(i.TEXTURE0+O);const c0=V0.getPrimaries(V0.workingColorSpace),q=_.colorSpace===Lt?null:V0.getPrimaries(_.colorSpace),K=_.colorSpace===Lt||c0===q?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);const a0=_.isCompressedTexture||_.image[0].isCompressedTexture,C=_.image[0]&&_.image[0].isDataTexture,$=[];for(let d0=0;d0<6;d0++)!a0&&!C?$[d0]=M(_.image[d0],!0,s.maxCubemapSize):$[d0]=C?_.image[d0].image:_.image[d0],$[d0]=A0(_,$[d0]);const X=$[0],o0=r.convert(_.format,_.colorSpace),i0=r.convert(_.type);let r0=b(_.internalFormat,o0,i0,_.normalized,_.colorSpace);const y0=_.isVideoTexture!==!0,F0=s0.__version===void 0||t0===!0,n0=J.dataReady;let T0=E(_,X);Z0(i.TEXTURE_CUBE_MAP,_);let U0;if(_.isDepthTexture){if(r0=g(_.format===It,_.type),F0)if(y0)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,r0,X.width,X.height);else for(let d0=0;d0<6;d0++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+d0,0,r0,X.width,X.height,0,o0,i0,null)}else if(a0){y0&&F0&&t.texStorage2D(i.TEXTURE_CUBE_MAP,T0,r0,X.width,X.height);for(let d0=0;d0<6;d0++){U0=$[d0].mipmaps;for(let $0=0;$0<U0.length;$0++){const ge=U0[$0];_.format!==at?o0!==null?y0?n0&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+d0,$0,0,0,ge.width,ge.height,o0,ge.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+d0,$0,r0,ge.width,ge.height,0,ge.data):R0("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):y0?n0&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+d0,$0,0,0,ge.width,ge.height,o0,i0,ge.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+d0,$0,r0,ge.width,ge.height,0,o0,i0,ge.data)}}}else{if(U0=_.mipmaps,y0&&F0){U0.length>0&&T0++;const d0=P0($[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,T0,r0,d0.width,d0.height)}for(let d0=0;d0<6;d0++)if(C){y0?n0&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+d0,0,0,0,$[d0].width,$[d0].height,o0,i0,$[d0].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+d0,0,r0,$[d0].width,$[d0].height,0,o0,i0,$[d0].data);for(let $0=0;$0<U0.length;$0++){const Tt=U0[$0].image[d0].image;y0?n0&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+d0,$0+1,0,0,Tt.width,Tt.height,o0,i0,Tt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+d0,$0+1,r0,Tt.width,Tt.height,0,o0,i0,Tt.data)}}else{y0?n0&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+d0,0,0,0,o0,i0,$[d0]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+d0,0,r0,o0,i0,$[d0]);for(let $0=0;$0<U0.length;$0++){const ge=U0[$0];y0?n0&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+d0,$0+1,0,0,o0,i0,ge.image[d0]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+d0,$0+1,r0,o0,i0,ge.image[d0])}}}A(_)&&_.mipmapsAutoUpdate===!0&&T(i.TEXTURE_CUBE_MAP),s0.__version=J.version,_.onUpdate&&_.onUpdate(_)}y.__version=_.version}function ie(y,_,O,t0,J,s0){const c0=r.convert(O.format,O.colorSpace),q=r.convert(O.type),K=b(O.internalFormat,c0,q,O.normalized,O.colorSpace),a0=n.get(_),C=n.get(O);if(C.__renderTarget=_,!a0.__hasExternalTextures){const $=Math.max(1,_.width>>s0),X=Math.max(1,_.height>>s0);J===i.TEXTURE_3D||J===i.TEXTURE_2D_ARRAY?t.texImage3D(J,s0,K,$,X,_.depth,0,c0,q,null):t.texImage2D(J,s0,K,$,X,0,c0,q,null)}t.bindFramebuffer(i.FRAMEBUFFER,y),u0(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,t0,J,C.__webglTexture,0,ne(_)):(J===i.TEXTURE_2D||J>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,t0,J,C.__webglTexture,s0),t.bindFramebuffer(i.FRAMEBUFFER,null)}function nt(y,_,O){if(i.bindRenderbuffer(i.RENDERBUFFER,y),_.depthBuffer){const t0=_.depthTexture,J=t0&&t0.isDepthTexture?t0.type:null,s0=g(_.stencilBuffer,J),c0=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;u0(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ne(_),s0,_.width,_.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,ne(_),s0,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,s0,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,c0,i.RENDERBUFFER,y)}else{const t0=_.textures;for(let J=0;J<t0.length;J++){const s0=t0[J],c0=r.convert(s0.format,s0.colorSpace),q=r.convert(s0.type),K=b(s0.internalFormat,c0,q,s0.normalized,s0.colorSpace);u0(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ne(_),K,_.width,_.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,ne(_),K,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,K,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function me(y,_,O){const t0=_.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,y),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const J=n.get(_.depthTexture);J.__renderTarget=_;const s0=t0?_.depthTexture.image[0]:_.depthTexture.image;(!J.__webglTexture||s0.width!==_.width||s0.height!==_.height)&&(s0.width=_.width,s0.height=_.height,_.depthTexture.needsUpdate=!0),t0?m0(_.depthTexture,0):p0(_.depthTexture,0);const c0=J.__webglTexture,q=ne(_),K=t0?i.TEXTURE_CUBE_MAP_POSITIVE_X+O:i.TEXTURE_2D,a0=_.depthTexture.format===It?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(_.depthTexture.format===Nt)u0(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,a0,K,c0,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,a0,K,c0,0);else if(_.depthTexture.format===It)u0(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,a0,K,c0,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,a0,K,c0,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ge(y){const _=n.get(y),O=y.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==y.depthTexture){const t0=y.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),t0){const J=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,t0.removeEventListener("dispose",J)};t0.addEventListener("dispose",J),_.__depthDisposeCallback=J}_.__boundDepthTexture=t0}if(y.depthTexture&&!_.__autoAllocateDepthBuffer)if(O)for(let t0=0;t0<6;t0++)me(_.__webglFramebuffer[t0],y,t0);else y.texture.mipmaps.length>0?me(_.__webglFramebuffer[0],y,0):me(_.__webglFramebuffer,y,0);else if(O){_.__webglDepthbuffer=[];for(let t0=0;t0<6;t0++)if(t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[t0]),_.__webglDepthbuffer[t0]===void 0)_.__webglDepthbuffer[t0]=i.createRenderbuffer(),nt(_.__webglDepthbuffer[t0],y,!1);else{const J=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,s0=_.__webglDepthbuffer[t0];i.bindRenderbuffer(i.RENDERBUFFER,s0),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,s0)}}else if(y.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),nt(_.__webglDepthbuffer,y,!1);else{const J=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,s0=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,s0),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,s0)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function He(y,_,O){const t0=n.get(y);_!==void 0&&ie(t0.__webglFramebuffer,y,y.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&Ge(y)}function ke(y){const _=y.texture,O=n.get(y),t0=n.get(_);y.addEventListener("dispose",z),N(y);const J=y.textures,s0=y.isWebGLCubeRenderTarget===!0,c0=J.length>1;if(c0||(t0.__webglTexture===void 0&&(t0.__webglTexture=i.createTexture()),t0.__version=_.version,a.memory.textures++),s0){O.__webglFramebuffer=[];for(let q=0;q<6;q++)if(_.mipmaps.length>0){O.__webglFramebuffer[q]=[];for(let K=0;K<_.mipmaps.length;K++)O.__webglFramebuffer[q][K]=i.createFramebuffer()}else O.__webglFramebuffer[q]=i.createFramebuffer()}else{if(_.mipmaps.length>0){O.__webglFramebuffer=[];for(let q=0;q<_.mipmaps.length;q++)O.__webglFramebuffer[q]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(c0)for(let q=0,K=J.length;q<K;q++){const a0=n.get(J[q]);a0.__webglTexture===void 0&&(a0.__webglTexture=i.createTexture(),a.memory.textures++)}if(y.samples>0&&u0(y)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let q=0;q<J.length;q++){const K=J[q];O.__webglColorRenderbuffer[q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[q]);const a0=r.convert(K.format,K.colorSpace),C=r.convert(K.type),$=b(K.internalFormat,a0,C,K.normalized,K.colorSpace,y.isXRRenderTarget===!0),X=ne(y);i.renderbufferStorageMultisample(i.RENDERBUFFER,X,$,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+q,i.RENDERBUFFER,O.__webglColorRenderbuffer[q])}i.bindRenderbuffer(i.RENDERBUFFER,null),y.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),nt(O.__webglDepthRenderbuffer,y,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(s0){t.bindTexture(i.TEXTURE_CUBE_MAP,t0.__webglTexture),Z0(i.TEXTURE_CUBE_MAP,_);for(let q=0;q<6;q++)if(_.mipmaps.length>0)for(let K=0;K<_.mipmaps.length;K++)ie(O.__webglFramebuffer[q][K],y,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+q,K);else ie(O.__webglFramebuffer[q],y,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+q,0);A(_)?T(i.TEXTURE_CUBE_MAP):_.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),t.unbindTexture()}else if(c0){for(let q=0,K=J.length;q<K;q++){const a0=J[q],C=n.get(a0);let $=i.TEXTURE_2D;(y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&($=y.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture($,C.__webglTexture),Z0($,a0),ie(O.__webglFramebuffer,y,a0,i.COLOR_ATTACHMENT0+q,$,0),A(a0)&&T($)}t.unbindTexture()}else{let q=i.TEXTURE_2D;if((y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(q=y.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(q,t0.__webglTexture),Z0(q,_),_.mipmaps.length>0)for(let K=0;K<_.mipmaps.length;K++)ie(O.__webglFramebuffer[K],y,_,i.COLOR_ATTACHMENT0,q,K);else ie(O.__webglFramebuffer,y,_,i.COLOR_ATTACHMENT0,q,0);A(_)?T(q):_.mipmaps.length>0&&i.texParameteri(q,i.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),t.unbindTexture()}y.depthBuffer&&Ge(y)}function I(y){const _=y.textures;for(let O=0,t0=_.length;O<t0;O++){const J=_[O];if(A(J)&&J.mipmapsAutoUpdate===!0){const s0=R(y),c0=n.get(J).__webglTexture;t.bindTexture(s0,c0),T(s0),t.unbindTexture()}}}const Ve=[];function te(y){if(y.samples>0){if(u0(y)===!1){const _=y.textures,O=y.width,t0=y.height;let J=i.COLOR_BUFFER_BIT;const s0=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,c0=n.get(y),q=_.length>1;if(q)for(let a0=0;a0<_.length;a0++)t.bindFramebuffer(i.FRAMEBUFFER,c0.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+a0,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,c0.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+a0,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,c0.__webglMultisampledFramebuffer),y.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,c0.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,c0.__webglFramebuffer);for(let a0=0;a0<_.length;a0++){if(y.resolveDepthBuffer&&(y.depthBuffer&&(J|=i.DEPTH_BUFFER_BIT),y.stencilBuffer&&y.resolveStencilBuffer&&(J|=i.STENCIL_BUFFER_BIT)),q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,c0.__webglColorRenderbuffer[a0]);const C=n.get(_[a0]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,C,0)}i.blitFramebuffer(0,0,O,t0,0,0,O,t0,J,i.NEAREST),c===!0&&(Ve.length=0,Ve.push(i.COLOR_ATTACHMENT0+a0),y.depthBuffer&&y.storeMultisampledDepthBuffer===!1&&Ve.push(s0),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ve))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),q)for(let a0=0;a0<_.length;a0++){t.bindFramebuffer(i.FRAMEBUFFER,c0.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+a0,i.RENDERBUFFER,c0.__webglColorRenderbuffer[a0]);const C=n.get(_[a0]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,c0.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+a0,i.TEXTURE_2D,C,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,c0.__webglMultisampledFramebuffer)}else if(y.depthBuffer&&y.storeMultisampledDepthBuffer===!1&&c){const _=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function ne(y){return Math.min(s.maxSamples,y.samples)}function u0(y){const _=n.get(y);return y.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function ue(y){const _=a.render.frame;h.get(y)!==_&&(h.set(y,_),y.update())}function A0(y,_){const O=y.colorSpace,t0=y.format,J=y.type;return y.isCompressedTexture===!0||y.isVideoTexture===!0||O!==Ai&&O!==Lt&&(V0.getTransfer(O)===J0?(t0!==at||J!==Be)&&R0("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):q0("WebGLTextures: Unsupported texture color space:",O)),_}function P0(y){return typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement?(l.width=y.naturalWidth||y.width,l.height=y.naturalHeight||y.height):typeof VideoFrame<"u"&&y instanceof VideoFrame?(l.width=y.displayWidth,l.height=y.displayHeight):(l.width=y.width,l.height=y.height),l}this.allocateTextureUnit=C0,this.resetTextureUnits=Q,this.getTextureUnits=e0,this.setTextureUnits=_0,this.setTexture2D=p0,this.setTexture2DArray=v0,this.setTexture3D=b0,this.setTextureCube=m0,this.rebindTextures=He,this.setupRenderTarget=ke,this.updateRenderTargetMipmap=I,this.updateMultisampleRenderTarget=te,this.setupDepthRenderbuffer=Ge,this.setupFrameBufferTexture=ie,this.useMultisampledRTT=u0,this.dispose=G}function vl(i,e){function t(n,s=Lt){let r;const a=V0.getTransfer(s);if(n===Be)return i.UNSIGNED_BYTE;if(n===as)return i.UNSIGNED_SHORT_4_4_4_4;if(n===os)return i.UNSIGNED_SHORT_5_5_5_1;if(n===jr)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ea)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Jr)return i.BYTE;if(n===Qr)return i.SHORT;if(n===Fn)return i.UNSIGNED_SHORT;if(n===rs)return i.INT;if(n===lt)return i.UNSIGNED_INT;if(n===Qe)return i.FLOAT;if(n===ct)return i.HALF_FLOAT;if(n===ta)return i.ALPHA;if(n===na)return i.RGB;if(n===at)return i.RGBA;if(n===Nt)return i.DEPTH_COMPONENT;if(n===It)return i.DEPTH_STENCIL;if(n===ls)return i.RED;if(n===cs)return i.RED_INTEGER;if(n===Xt)return i.RG;if(n===hs)return i.RG_INTEGER;if(n===us)return i.RGBA_INTEGER;if(n===xi||n===vi||n===Si||n===Mi)if(a===J0)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===xi)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===vi)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Si)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Mi)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===xi)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===vi)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Si)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Mi)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===y1||n===T1||n===b1||n===A1)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===y1)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===T1)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===b1)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===A1)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===R1||n===w1||n===C1||n===P1||n===L1||n===Ti||n===D1)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===R1||n===w1)return a===J0?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===C1)return a===J0?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===P1)return r.COMPRESSED_R11_EAC;if(n===L1)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ti)return r.COMPRESSED_RG11_EAC;if(n===D1)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===I1||n===N1||n===U1||n===F1||n===O1||n===B1||n===z1||n===G1||n===H1||n===k1||n===V1||n===W1||n===X1||n===Y1)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===I1)return a===J0?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===N1)return a===J0?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===U1)return a===J0?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===F1)return a===J0?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===O1)return a===J0?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===B1)return a===J0?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===z1)return a===J0?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===G1)return a===J0?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===H1)return a===J0?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===k1)return a===J0?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===V1)return a===J0?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===W1)return a===J0?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===X1)return a===J0?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Y1)return a===J0?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===q1||n===K1||n===Z1)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===q1)return a===J0?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===K1)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Z1)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===$1||n===J1||n===bi||n===Q1)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===$1)return r.COMPRESSED_RED_RGTC1_EXT;if(n===J1)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===bi)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Q1)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===fn?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const Sl=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ml=`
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

}`;class El{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new va(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Yt({vertexShader:Sl,fragmentShader:Ml,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new yt(new Ni(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class yl extends Ut{constructor(e,t){super();const n=this;let s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,p=null,u=null,f=null,x=null;const S=typeof XRWebGLBinding<"u",m=new El,d={},M=t.getContextAttributes();let A=null,T=null;const R=[],b=[],g=new N0;let E=null,N=null;const L=new $e;L.viewport=new ae;const D=new $e;D.viewport=new ae;const z=[L,D],Y=new I2;let w=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let p0=R[Z];return p0===void 0&&(p0=new Ki,R[Z]=p0),p0.getTargetRaySpace()},this.getControllerGrip=function(Z){let p0=R[Z];return p0===void 0&&(p0=new Ki,R[Z]=p0),p0.getGripSpace()},this.getHand=function(Z){let p0=R[Z];return p0===void 0&&(p0=new Ki,R[Z]=p0),p0.getHandSpace()};function V(Z){const p0=b.indexOf(Z.inputSource);if(p0===-1)return;const v0=R[p0];v0!==void 0&&(v0.update(Z.inputSource,Z.frame,l||a),v0.dispatchEvent({type:Z.type,data:Z.inputSource}))}function H(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",j);for(let Z=0;Z<R.length;Z++){const p0=b[Z];p0!==null&&(b[Z]=null,R[Z].disconnect(p0))}w=null,G=null,m.reset();for(const Z in d)delete d[Z];if(e.setRenderTarget(A),f=null,u=null,p=null,s=null,T=null,C0.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(g.width,g.height,!1),N!==null){const Z=N.camera;Z.fov=N.fov,Z.zoom=N.zoom,Z.updateProjectionMatrix(),N=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&R0("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&R0("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return p===null&&S&&(p=new XRWebGLBinding(s,t)),p},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(A=e.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",H),s.addEventListener("inputsourceschange",j),M.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(g),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let v0=null,b0=null,m0=null;M.depth&&(m0=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,v0=M.stencil?It:Nt,b0=M.stencil?fn:lt);const D0={colorFormat:t.RGBA8,depthFormat:m0,scaleFactor:r};p=this.getBinding(),u=p.createProjectionLayer(D0),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),T=new ot(u.textureWidth,u.textureHeight,{format:at,type:Be,depthTexture:new pn(u.textureWidth,u.textureHeight,b0,void 0,void 0,void 0,void 0,void 0,void 0,v0),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{const v0={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,v0),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),T=new ot(f.framebufferWidth,f.framebufferHeight,{format:at,type:Be,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),C0.setContext(s),C0.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function j(Z){for(let p0=0;p0<Z.removed.length;p0++){const v0=Z.removed[p0],b0=b.indexOf(v0);b0>=0&&(b[b0]=null,R[b0].disconnect(v0))}for(let p0=0;p0<Z.added.length;p0++){const v0=Z.added[p0];let b0=b.indexOf(v0);if(b0===-1){for(let D0=0;D0<R.length;D0++)if(D0>=b.length){b.push(v0),b0=D0;break}else if(b[D0]===null){b[D0]=v0,b0=D0;break}if(b0===-1)break}const m0=R[b0];m0&&m0.connect(v0)}}function W(Z,p0){p0===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(p0.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let p0=Z.near,v0=Z.far;m.texture!==null&&(m.depthNear>0&&(p0=m.depthNear),m.depthFar>0&&(v0=m.depthFar)),Y.near=D.near=L.near=p0,Y.far=D.far=L.far=v0,(w!==Y.near||G!==Y.far)&&(s.updateRenderState({depthNear:Y.near,depthFar:Y.far}),w=Y.near,G=Y.far),Y.layers.mask=Z.layers.mask|6,L.layers.mask=Y.layers.mask&-5,D.layers.mask=Y.layers.mask&-3;const b0=Z.parent,m0=Y.cameras;W(Y,b0);for(let D0=0;D0<m0.length;D0++)W(m0[D0],b0);Y.projectionMatrix.copy(L.projectionMatrix),Y.projectionMatrixInverse.copy(L.projectionMatrixInverse),N===null&&Z.isPerspectiveCamera&&(N={camera:Z,fov:Z.fov,zoom:Z.zoom}),Q(Z,Y,b0)};function Q(Z,p0,v0){v0===null?Z.matrix.copy(p0.matrixWorld):(Z.matrix.copy(v0.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(p0.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(p0.projectionMatrix),Z.projectionMatrixInverse.copy(p0.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Bn*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return Y},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(Z){c=Z,u!==null&&(u.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(Y)},this.getCameraTexture=function(Z){return d[Z]};let e0=null;function _0(Z,p0){if(h=p0.getViewerPose(l||a),x=p0,h!==null){const v0=h.views;f!==null&&(e.setRenderTargetFramebuffer(T,f.framebuffer),e.setRenderTarget(T));let b0=!1;v0.length!==Y.cameras.length&&(Y.cameras.length=0,b0=!0);for(let w0=0;w0<v0.length;w0++){const Z0=v0[w0];let Q0=null;if(f!==null)Q0=f.getViewport(Z0);else{const Se=p.getViewSubImage(u,Z0);Q0=Se.viewport,w0===0&&(e.setRenderTargetTextures(T,Se.colorTexture,Se.depthStencilTexture),e.setRenderTarget(T))}let G0=z[w0];G0===void 0&&(G0=new $e,G0.layers.enable(w0),G0.viewport=new ae,z[w0]=G0),G0.matrix.fromArray(Z0.transform.matrix),G0.matrix.decompose(G0.position,G0.quaternion,G0.scale),G0.projectionMatrix.fromArray(Z0.projectionMatrix),G0.projectionMatrixInverse.copy(G0.projectionMatrix).invert(),G0.viewport.set(Q0.x,Q0.y,Q0.width,Q0.height),w0===0&&(Y.matrix.copy(G0.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale)),b0===!0&&Y.cameras.push(G0)}const m0=s.enabledFeatures;if(m0&&m0.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){p=n.getBinding();const w0=p.getDepthInformation(v0[0]);w0&&w0.isValid&&w0.texture&&m.init(w0,s.renderState)}if(m0&&m0.includes("camera-access")&&S){e.state.unbindTexture(),p=n.getBinding();for(let w0=0;w0<v0.length;w0++){const Z0=v0[w0].camera;if(Z0){let Q0=d[Z0];Q0||(Q0=new va,d[Z0]=Q0);const G0=p.getCameraImage(Z0);Q0.sourceTexture=G0}}}}for(let v0=0;v0<R.length;v0++){const b0=b[v0],m0=R[v0];b0!==null&&m0!==void 0&&m0.update(b0,p0,l||a)}e0&&e0(Z,p0),p0.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:p0}),x=null}const C0=new Ta;C0.setAnimationLoop(_0),this.setAnimationLoop=function(Z){e0=Z},this.dispose=function(){}}}const Tl=new X0,Na=new I0;Na.set(-1,0,0,0,1,0,0,0,1);function bl(i,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,Sa(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,M,A,T){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?r(m,d):d.isMeshLambertMaterial?(r(m,d),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(r(m,d),p(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(r(m,d),u(m,d),d.isMeshPhysicalMaterial&&f(m,d,T)):d.isMeshMatcapMaterial?(r(m,d),x(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),S(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(a(m,d),d.isLineDashedMaterial&&o(m,d)):d.isPointsMaterial?c(m,d,M,A):d.isSpriteMaterial?l(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Ne&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Ne&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);const M=e.get(d),A=M.envMap,T=M.envMapRotation;A&&(m.envMap.value=A,m.envMapRotation.value.setFromMatrix4(Tl.makeRotationFromEuler(T)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Na),m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function a(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function o(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function c(m,d,M,A){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*M,m.scale.value=A*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function l(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function p(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function u(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function f(m,d,M){m.ior.value=d.ior,d.diffuseRoughness>0&&(m.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=d.diffuseRoughnessMap,t(d.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Ne&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.retroreflectivity>0&&(m.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,d){d.matcap&&(m.matcap.value=d.matcap)}function S(m,d){const M=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Al(i,e,t,n){let s={},r={};function a(M,A){const T=A.program;n.uniformBlockBinding(M,T,s[M.id])}function o(M,A){let T=s[M.id];T===void 0&&(x(M),T=c(M),s[M.id]=T,M.addEventListener("dispose",m));const R=A.program;n.updateUBOMapping(M,R);const b=e.render.frame;r[M.id]!==b&&(l(M),r[M.id]=b)}function c(M){const A=i.createBuffer(),T=M.__size,R=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,A),i.bufferData(i.UNIFORM_BUFFER,T,R),i.bindBuffer(i.UNIFORM_BUFFER,null),A}function l(M){const A=s[M.id],T=M.uniforms,R=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let b=0,g=T.length;b<g;b++){const E=T[b];if(Array.isArray(E))for(let N=0,L=E.length;N<L;N++)h(E[N],b,N,R);else h(E,b,0,R)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(M,A,T,R){if(u(M,A,T,R)===!0){const b=M.__offset,g=M.value;if(Array.isArray(g)){let E=0;for(let N=0;N<g.length;N++){const L=g[N],D=S(L,!0);p(L,M.__data,E),E+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else p(g,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,M.__data)}}function p(M,A,T){typeof M=="number"||typeof M=="boolean"?A[T]=M:M.isMatrix3?(A[T]=M.elements[0],A[T+1]=M.elements[1],A[T+2]=M.elements[2],A[T+3]=0,A[T+4]=M.elements[3],A[T+5]=M.elements[4],A[T+6]=M.elements[5],A[T+7]=0,A[T+8]=M.elements[6],A[T+9]=M.elements[7],A[T+10]=M.elements[8],A[T+11]=0):ArrayBuffer.isView(M)?A.set(M.subarray(0,A.length-T),T):M.toArray(A,T)}function u(M,A,T,R){const b=M.value,g=A+"_"+T;if(Array.isArray(b)){R[g]===void 0&&(R[g]=[]);const E=R[g];let N=!1;for(let L=0;L<b.length;L++)f(b[L],E,L)===!0&&(N=!0);return N}return f(b,R,g)}function f(M,A,T){if(A[T]===void 0)return typeof M=="number"||typeof M=="boolean"?A[T]=M:ArrayBuffer.isView(M)?A[T]=M.slice():A[T]=M.clone(),!0;{const R=A[T];if(typeof M=="number"||typeof M=="boolean"){if(R!==M)return A[T]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(R.equals(M)===!1)return R.copy(M),!0}}return!1}function x(M){const A=M.uniforms;let T=0;const R=16;for(let g=0,E=A.length;g<E;g++){const N=Array.isArray(A[g])?A[g]:[A[g]];for(let L=0,D=N.length;L<D;L++){const z=N[L],Y=Array.isArray(z.value)?z.value:[z.value],w=Array.isArray(A[g])||Array.isArray(z.value);let G=T;for(let H=0,j=Y.length;H<j;H++){const W=Y[H],Q=S(W,w),e0=T%R,_0=e0%Q.boundary,C0=e0+_0;T+=_0,C0!==0&&R-C0<Q.storage&&(T+=R-C0),H===0&&(G=T),T+=Q.storage}const V=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new V((T-G)/Float32Array.BYTES_PER_ELEMENT),z.__offset=G}}const b=T%R;return b>0&&(T+=R-b),M.__size=T,M.__cache={},this}function S(M,A){const T={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(T.boundary=4,T.storage=4):M.isVector2?(T.boundary=8,T.storage=8):M.isVector3||M.isColor?(T.boundary=16,T.storage=12):M.isVector4?(T.boundary=16,T.storage=16):M.isMatrix3?(T.boundary=16,T.storage=48):M.isMatrix4?(T.boundary=16,T.storage=64):M.isTexture?R0("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(T.boundary=16,T.storage=M.byteLength):R0("WebGLRenderer: Unsupported uniform value type.",M),A===!0&&(T.boundary=16,T.storage=Math.ceil(T.storage/16)*16),T}function m(M){const A=M.target;A.removeEventListener("dispose",m),i.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function d(){for(const M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:d}}const Rl=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let st=null;function wl(){return st===null&&(st=new ga(Rl,16,16,Xt,ct),st.name="DFG_LUT",st.minFilter=Ie,st.magFilter=Ie,st.wrapS=vt,st.wrapT=vt,st.generateMipmaps=!1,st.needsUpdate=!0),st}class Cl{constructor(e={}){const{canvas:t=wo(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:u=!1,outputBufferType:f=Be}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=a;const S=f,m=new Set([us,hs,cs]),d=new Set([Be,lt,Fn,fn,as,os]),M=new Uint32Array(4),A=new Int32Array(4),T={textures:[],min:[],max:[],resolution:[]};let R=null,b=null;const g=[],E=[];let N=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=St,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const L=this;let D=!1,z=null,Y=null,w=null,G=null;this._outputColorSpace=Oe;let V=0,H=0,j=null,W=-1,Q=null;const e0=new ae,_0=new ae;let C0=null;const Z=new z0(0);let p0=0,v0=t.width,b0=t.height,m0=1,D0=null,oe=null;const w0=new ae(0,0,v0,b0),Z0=new ae(0,0,v0,b0);let Q0=!1;const G0=new zn,Se=new gs;let he=!1,Le=!1;const ie=new X0,nt=new U,me=new ae,Ge={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let He=!1;function ke(){return j===null?m0:1}let I=n;function Ve(v,P){return t.getContext(v,P)}let te,ne,u0,ue,A0,P0,y,_,O,t0,J,s0,c0,q,K,a0,C,$,X,o0,i0,r0,y0;try{const v={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${ss}`),t.addEventListener("webglcontextlost",T0,!1),t.addEventListener("webglcontextrestored",U0,!1),t.addEventListener("webglcontextcreationerror",d0,!1),I===null){const P="webgl2";if(I=Ve(P,v),I===null)throw Ve(P)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}F0()}catch(v){throw t.removeEventListener("webglcontextlost",T0,!1),t.removeEventListener("webglcontextrestored",U0,!1),t.removeEventListener("webglcontextcreationerror",d0,!1),q0("WebGLRenderer: "+v.message),v}function F0(){te=new D8(I),te.init(),i0=new vl(I,te),ne=new M8(I,te,e,i0),u0=new _l(I,te),ne.reversedDepthBuffer&&u&&u0.buffers.depth.setReversed(!0),Y=I.createFramebuffer(),w=I.createFramebuffer(),G=I.createFramebuffer(),ue=new U8(I),A0=new il,P0=new xl(I,te,u0,A0,ne,i0,ue),y=new L8(L),_=new O2(I),r0=new v8(I,_),O=new I8(I,_,ue,r0),t0=new O8(I,O,_,r0,ue),$=new F8(I,ne,P0),K=new E8(A0),J=new nl(L,y,te,ne,r0,K),s0=new bl(L,A0),c0=new rl,q=new ul(te),C=new x8(L,y,u0,t0,x,c),a0=new gl(L,t0,ne),y0=new Al(I,ue,ne,u0),X=new S8(I,te,ue),o0=new N8(I,te,ue),ue.programs=J.programs,L.capabilities=ne,L.extensions=te,L.properties=A0,L.renderLists=c0,L.shadowMap=a0,L.state=u0,L.info=ue}S!==Be&&(N=new z8(S,t.width,t.height,o,s,r));const n0=new yl(L,I);this.xr=n0,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const v=te.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){const v=te.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return m0},this.setPixelRatio=function(v){v!==void 0&&(m0=v,this.setSize(v0,b0,!1))},this.getSize=function(v){return v.set(v0,b0)},this.setSize=function(v,P,k=!0){if(n0.isPresenting){R0("WebGLRenderer: Can't change size while VR device is presenting.");return}v0=v,b0=P,t.width=Math.floor(v*m0),t.height=Math.floor(P*m0),k===!0&&(t.style.width=v+"px",t.style.height=P+"px"),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,v,P)},this.getDrawingBufferSize=function(v){return v.set(v0*m0,b0*m0).floor()},this.setDrawingBufferSize=function(v,P,k){v0=v,b0=P,m0=k,t.width=Math.floor(v*k),t.height=Math.floor(P*k),this.setViewport(0,0,v,P)},this.setEffects=function(v){if(S===Be){q0("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let P=0;P<v.length;P++)if(v[P].isOutputPass===!0){R0("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(e0)},this.getViewport=function(v){return v.copy(w0)},this.setViewport=function(v,P,k,F){v.isVector4?w0.set(v.x,v.y,v.z,v.w):w0.set(v,P,k,F),u0.viewport(e0.copy(w0).multiplyScalar(ke()).round())},this.getScissor=function(v){return v.copy(Z0)},this.setScissor=function(v,P,k,F){v.isVector4?Z0.set(v.x,v.y,v.z,v.w):Z0.set(v,P,k,F),u0.scissor(_0.copy(Z0).multiplyScalar(ke()).round())},this.getScissorTest=function(){return Q0},this.setScissorTest=function(v){u0.setScissorTest(Q0=v)},this.setOpaqueSort=function(v){D0=v},this.setTransparentSort=function(v){oe=v},this.getClearColor=function(v){return v.copy(C.getClearColor())},this.setClearColor=function(){C.setClearColor(...arguments)},this.getClearAlpha=function(){return C.getClearAlpha()},this.setClearAlpha=function(){C.setClearAlpha(...arguments)},this.clear=function(v=!0,P=!0,k=!0){let F=0;if(v){let B=!1;if(j!==null){const h0=j.texture.format;B=m.has(h0)}if(B){const h0=j.texture.type,x0=d.has(h0),l0=C.getClearColor(),g0=C.getClearAlpha(),E0=l0.r,L0=l0.g,H0=l0.b;x0?(M[0]=E0,M[1]=L0,M[2]=H0,M[3]=g0,I.clearBufferuiv(I.COLOR,0,M)):(A[0]=E0,A[1]=L0,A[2]=H0,A[3]=g0,I.clearBufferiv(I.COLOR,0,A))}else F|=I.COLOR_BUFFER_BIT}P&&(F|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),k&&(F|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F!==0&&I.clear(F)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(v){v.setRenderer(this),z=v},this.dispose=function(){t.removeEventListener("webglcontextlost",T0,!1),t.removeEventListener("webglcontextrestored",U0,!1),t.removeEventListener("webglcontextcreationerror",d0,!1),C.dispose(),c0.dispose(),q.dispose(),P0.dispose(),A0.dispose(),y.dispose(),t0.dispose(),O.dispose(),r0.dispose(),y0.dispose(),J.dispose(),n0.dispose(),n0.removeEventListener("sessionstart",Ms),n0.removeEventListener("sessionend",Es),Ot.stop()};function T0(v){v.preventDefault(),Os("WebGLRenderer: Context Lost."),D=!0}function U0(){Os("WebGLRenderer: Context Restored."),D=!1;const v=ue.autoReset,P=a0.enabled,k=a0.autoUpdate,F=a0.needsUpdate,B=a0.type;F0(),ue.autoReset=v,a0.enabled=P,a0.autoUpdate=k,a0.needsUpdate=F,a0.type=B}function d0(v){q0("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function $0(v){const P=v.target;P.removeEventListener("dispose",$0),ge(P)}function ge(v){Tt(v),A0.remove(v)}function Tt(v){const P=A0.get(v).programs;P!==void 0&&(P.forEach(function(k){J.releaseProgram(k)}),v.isShaderMaterial&&J.releaseShaderCache(v))}this.renderBufferDirect=function(v,P,k,F,B,h0){P===null&&(P=Ge);const x0=B.isMesh&&B.matrixWorld.determinantAffine()<0,l0=Ga(v,P,k,F,B);u0.setMaterial(F,x0);let g0=k.index,E0=1;if(F.wireframe===!0){if(g0=O.getWireframeAttribute(k),g0===void 0)return;E0=2}const L0=k.drawRange,H0=k.attributes.position;let S0=L0.start*E0,k0=(L0.start+L0.count)*E0;h0!==null&&(S0=Math.max(S0,h0.start*E0),k0=Math.min(k0,(h0.start+h0.count)*E0)),g0!==null?(S0=Math.max(S0,0),k0=Math.min(k0,g0.count)):H0!=null&&(S0=Math.max(S0,0),k0=Math.min(k0,H0.count));const le=k0-S0;if(le<0||le===1/0)return;r0.setup(B,F,l0,k,g0);let ee,j0=X;if(g0!==null&&(ee=_.get(g0),j0=o0,j0.setIndex(ee)),B.isMesh)F.wireframe===!0?(u0.setLineWidth(F.wireframeLinewidth*ke()),j0.setMode(I.LINES)):j0.setMode(I.TRIANGLES);else if(B.isLine){let ye=F.linewidth;ye===void 0&&(ye=1),u0.setLineWidth(ye*ke()),B.isLineSegments?j0.setMode(I.LINES):B.isLineLoop?j0.setMode(I.LINE_LOOP):j0.setMode(I.LINE_STRIP)}else B.isPoints?j0.setMode(I.POINTS):B.isSprite&&j0.setMode(I.TRIANGLES);if(B.isBatchedMesh)if(te.get("WEBGL_multi_draw"))j0.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{const ye=B._multiDrawStarts,M0=B._multiDrawCounts,Re=B._multiDrawCount,Y0=g0?_.get(g0).bytesPerElement:1,Bt=A0.get(F).currentProgram.getUniforms();for(let Te=0;Te<Re;Te++)Bt.setValue(I,"_gl_DrawID",Te),j0.render(ye[Te]/Y0,M0[Te])}else if(B.isInstancedMesh)j0.renderInstances(S0,le,B.count);else if(k.isInstancedBufferGeometry){const ye=k._maxInstanceCount!==void 0?k._maxInstanceCount:1/0,M0=Math.min(k.instanceCount,ye);j0.renderInstances(S0,le,M0)}else j0.render(S0,le)};function Ss(v,P,k,F){z!==null&&v.isNodeMaterial&&z.setObject(F,v),he===!0&&K.setState(v,k,!1),v.transparent===!0&&v.side===xt&&v.forceSinglePass===!1?(v.side=Ne,v.needsUpdate=!0,Sn(v,P,F),v.side=Wt,v.needsUpdate=!0,Sn(v,P,F),v.side=xt):Sn(v,P,F)}this.compile=function(v,P,k=null){k===null&&(k=v),z!==null&&z.renderStart(v,P,k),b=q.get(k),b.init(P),E.push(b),k.traverseVisible(function(B){B.isLight&&B.layers.test(P.layers)&&(b.pushLight(B),B.castShadow&&b.pushShadow(B))}),v!==k&&v.traverseVisible(function(B){B.isLight&&B.layers.test(P.layers)&&(b.pushLight(B),B.castShadow&&b.pushShadow(B))}),b.setupLights(),z!==null&&z.updateLights(b.state.lightsArray),Le=this.localClippingEnabled,he=K.init(this.clippingPlanes,Le),he===!0&&K.setGlobalState(this.clippingPlanes,P),z!==null&&a0.render(b.state.shadowsArray,k,P);const F=new Set;return v.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;const h0=B.material;if(h0)if(Array.isArray(h0))for(let x0=0;x0<h0.length;x0++){const l0=h0[x0];Ss(l0,k,P,B),F.add(l0)}else Ss(h0,k,P,B),F.add(h0)}),b=E.pop(),z!==null&&z.renderEnd(),F},this.compileAsync=function(v,P,k=null){const F=this.compile(v,P,k);return new Promise(B=>{function h0(){if(F.forEach(function(x0){const g0=A0.get(x0).currentProgram;(g0===void 0||g0.isReady())&&F.delete(x0)}),F.size===0){B(v);return}setTimeout(h0,10)}te.get("KHR_parallel_shader_compile")!==null?h0():setTimeout(h0,10)})};let Oi=null;function Ba(v){Oi&&Oi(v)}function Ms(){Ot.stop()}function Es(){Ot.start()}const Ot=new Ta;Ot.setAnimationLoop(Ba),typeof self<"u"&&Ot.setContext(self),this.setAnimationLoop=function(v){Oi=v,n0.setAnimationLoop(v),v===null?Ot.stop():Ot.start()},n0.addEventListener("sessionstart",Ms),n0.addEventListener("sessionend",Es),this.render=function(v,P){if(P!==void 0&&P.isCamera!==!0){q0("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;z!==null&&z.renderStart(v,P);const k=n0.enabled===!0&&n0.isPresenting===!0,F=N!==null&&(j===null||k)&&N.begin(L,j);if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),n0.enabled===!0&&n0.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(n0.cameraAutoUpdate===!0&&n0.updateCamera(P),P=n0.getCamera()),v.isScene===!0&&v.onBeforeRender(L,v,P,j),b=q.get(v,E.length),b.init(P),b.state.textureUnits=P0.getTextureUnits(),E.push(b),ie.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),P.isArrayCamera?Se.setFromArrayCamera(P):G0.setFromProjectionMatrix(ie,je,P.reversedDepth),Le=this.localClippingEnabled,he=K.init(this.clippingPlanes,Le),R=c0.get(v,g.length),R.init(),g.push(R),this.info.render.frame++,n0.enabled===!0&&n0.isPresenting===!0){const x0=L.xr.getDepthSensingMesh();x0!==null&&Bi(x0,P,-1/0,L.sortObjects)}Bi(v,P,0,L.sortObjects),R.finish(),z!==null&&z.updateLights(b.state.lightsArray),L.sortObjects===!0&&R.sort(D0,oe),He=n0.enabled===!1||n0.isPresenting===!1||n0.hasDepthSensing()===!1,He&&C.addToRenderList(R,v),this.info.autoReset===!0&&this.info.reset(),he===!0&&K.beginShadows();const B=b.state.shadowsArray;if(a0.render(B,v,P),he===!0&&K.endShadows(),(F&&N.hasRenderPass())===!1){const x0=R.opaque,l0=R.transmissive;if(b.setupLights(),P.isArrayCamera){const g0=P.cameras;if(l0.length>0)for(let E0=0,L0=g0.length;E0<L0;E0++){const H0=g0[E0];Ts(x0,l0,v,H0)}He&&C.render(v);for(let E0=0,L0=g0.length;E0<L0;E0++){const H0=g0[E0];ys(R,v,H0,H0.viewport)}}else l0.length>0&&Ts(x0,l0,v,P),He&&C.render(v),ys(R,v,P)}j!==null&&H===0&&(P0.updateMultisampleRenderTarget(j),P0.updateRenderTargetMipmap(j)),F&&N.end(L),v.isScene===!0&&v.onAfterRender(L,v,P),r0.resetDefaultState(),W=-1,Q=null,E.pop(),E.length>0?(b=E[E.length-1],P0.setTextureUnits(b.state.textureUnits),he===!0&&K.setGlobalState(L.clippingPlanes,b.state.camera)):b=null,g.pop(),g.length>0?R=g[g.length-1]:R=null,z!==null&&z.renderEnd()};function Bi(v,P,k,F){if(v.visible===!1)return;if(v.layers.test(P.layers)){if(v.isGroup)k=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(P);else if(v.isLight)b.pushLight(v),v.castShadow&&b.pushShadow(v);else if(v.isSprite){const x0=P.isArrayCamera?Se:G0;if(!v.frustumCulled||v.intersectsFrustum(x0)){F&&me.setFromMatrixPosition(v.matrixWorld).applyMatrix4(ie);const l0=t0.update(v),g0=v.material;g0.visible&&R.push(v,l0,g0,k,me.z,null,P)}}else if(v.isMesh||v.isLine||v.isPoints){const x0=P.isArrayCamera?Se:G0;if(!v.frustumCulled||v.intersectsFrustum(x0)){const l0=t0.update(v),g0=v.material;if(F&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),me.copy(v.boundingSphere.center)):(l0.boundingSphere===null&&l0.computeBoundingSphere(),me.copy(l0.boundingSphere.center)),me.applyMatrix4(v.matrixWorld).applyMatrix4(ie)),Array.isArray(g0)){const E0=l0.groups;for(let L0=0,H0=E0.length;L0<H0;L0++){const S0=E0[L0],k0=g0[S0.materialIndex];k0&&k0.visible&&R.push(v,l0,k0,k,me.z,S0,P)}}else g0.visible&&R.push(v,l0,g0,k,me.z,null,P)}}}const h0=v.children;for(let x0=0,l0=h0.length;x0<l0;x0++)Bi(h0[x0],P,k,F)}function ys(v,P,k,F){const{opaque:B,transmissive:h0,transparent:x0}=v;b.setupLightsView(k),he===!0&&K.setGlobalState(L.clippingPlanes,k),F&&u0.viewport(e0.copy(F)),B.length>0&&kn(B,P,k),h0.length>0&&kn(h0,P,k),x0.length>0&&kn(x0,P,k),u0.buffers.depth.setTest(!0),u0.buffers.depth.setMask(!0),u0.buffers.color.setMask(!0),u0.setPolygonOffset(!1)}function Ts(v,P,k,F){if((k.isScene===!0?k.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[F.id]===void 0){const S0=te.has("EXT_color_buffer_half_float")||te.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[F.id]=new ot(1,1,{generateMipmaps:!0,type:S0?ct:Be,minFilter:Dt,samples:Math.max(4,ne.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:V0.workingColorSpace})}const h0=b.state.transmissionRenderTarget[F.id],x0=F.viewport||e0;h0.setSize(x0.z*L.transmissionResolutionScale,x0.w*L.transmissionResolutionScale);const l0=L.getRenderTarget(),g0=L.getActiveCubeFace(),E0=L.getActiveMipmapLevel();L.setRenderTarget(h0),L.getClearColor(Z),p0=L.getClearAlpha(),p0<1&&L.setClearColor(16777215,.5),L.clear(),He&&C.render(k);const L0=L.toneMapping;L.toneMapping=St;const H0=F.viewport;if(F.viewport!==void 0&&(F.viewport=void 0),b.setupLightsView(F),he===!0&&K.setGlobalState(L.clippingPlanes,F),kn(v,k,F),P0.updateMultisampleRenderTarget(h0),P0.updateRenderTargetMipmap(h0),te.has("WEBGL_multisampled_render_to_texture")===!1){let S0=!1;for(let k0=0,le=P.length;k0<le;k0++){const ee=P[k0],{object:j0,geometry:ye,material:M0,group:Re}=ee;if(M0.side===xt&&j0.layers.test(F.layers)){const Y0=M0.side;M0.side=Ne,M0.needsUpdate=!0,bs(j0,k,F,ye,M0,Re),M0.side=Y0,M0.needsUpdate=!0,S0=!0}}S0===!0&&(P0.updateMultisampleRenderTarget(h0),P0.updateRenderTargetMipmap(h0))}L.setRenderTarget(l0,g0,E0),L.setClearColor(Z,p0),H0!==void 0&&(F.viewport=H0),L.toneMapping=L0}function kn(v,P,k){const F=P.isScene===!0?P.overrideMaterial:null;for(let B=0,h0=v.length;B<h0;B++){const x0=v[B],{object:l0,geometry:g0,group:E0}=x0;let L0=x0.material;L0.allowOverride===!0&&F!==null&&(L0=F),l0.layers.test(k.layers)&&bs(l0,P,k,g0,L0,E0)}}function bs(v,P,k,F,B,h0){z!==null&&B.isNodeMaterial&&z.setObject(v,B),v.onBeforeRender(L,P,k,F,B,h0),v.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),B.onBeforeRender(L,P,k,F,v,h0),B.transparent===!0&&B.side===xt&&B.forceSinglePass===!1?(B.side=Ne,B.needsUpdate=!0,L.renderBufferDirect(k,P,F,B,v,h0),B.side=Wt,B.needsUpdate=!0,L.renderBufferDirect(k,P,F,B,v,h0),B.side=xt):L.renderBufferDirect(k,P,F,B,v,h0),v.onAfterRender(L,P,k,F,B,h0)}function As(v){let P=0;for(const k of v)k.texture!==null&&P++;return P}function Sn(v,P,k){P.isScene!==!0&&(P=Ge);const F=A0.get(v),B=b.state.lights,h0=b.state.shadowsArray,x0=B.state.version,l0=J.getParameters(v,B.state,h0,P,k,b.state.lightProbeGridArray),g0=J.getProgramCacheKey(l0);let E0=F.programs;F.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?P.environment:null,F.fog=P.fog;const L0=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;F.envMap=y.get(v.envMap||F.environment,L0),F.envMapRotation=F.environment!==null&&v.envMap===null?P.environmentRotation:v.envMapRotation,E0===void 0&&(v.addEventListener("dispose",$0),E0=new Map,F.programs=E0,F.programVariants=new Map);let H0=E0.get(g0);if(H0!==void 0){if(F.currentProgram===H0&&F.lightsStateVersion===x0)return ws(v,l0),H0}else l0.uniforms=J.getUniforms(v),z!==null&&v.isNodeMaterial&&z.build(v,k,l0),v.onBeforeCompile(l0,L),H0=J.acquireProgram(l0,g0),E0.set(g0,H0),F.uniforms=l0.uniforms;const S0=F.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(S0.clippingPlanes=K.uniform),ws(v,l0),F.needsLights=ka(v),F.lightsStateVersion=x0,F.needsLights&&(S0.ambientLightColor.value=B.state.ambient,S0.lightProbe.value=B.state.probe,S0.sunLights.value=B.state.sun,S0.sunLightShadows.value=B.state.sunShadow,S0.directionalLights.value=B.state.directional,S0.directionalLightShadows.value=B.state.directionalShadow,S0.spotLights.value=B.state.spot,S0.spotLightShadows.value=B.state.spotShadow,S0.rectAreaLights.value=B.state.rectArea,S0.ltc_1.value=B.state.rectAreaLTC1,S0.ltc_2.value=B.state.rectAreaLTC2,S0.pointLights.value=B.state.point,S0.pointLightShadows.value=B.state.pointShadow,S0.hemisphereLights.value=B.state.hemi,S0.sunShadowMatrix.value=B.state.sunShadowMatrix,S0.sunShadowCascade.value=B.state.sunShadowCascade,S0.directionalShadowMatrix.value=B.state.directionalShadowMatrix,S0.spotLightMatrix.value=B.state.spotLightMatrix,S0.spotLightMap.value=B.state.spotLightMap,S0.pointShadowMatrix.value=B.state.pointShadowMatrix),F.numLightProbeGrids=As(b.state.lightProbeGridArray),F.currentProgram=H0,F.uniformsList=null,H0}function za(v,P,k,F,B){const h0=A0.get(v),x0=h0.currentProgram.id+","+F+","+B;let l0=h0.programVariants.get(x0);return l0===void 0?(l0=Sn(v,P,k),h0.programVariants.set(x0,l0)):(h0.currentProgram=l0,h0.uniformsList=null,h0.outputColorSpace=F,h0.toneMapping=B),l0}function Rs(v){if(v.uniformsList===null){const P=v.currentProgram.getUniforms();v.uniformsList=yi.seqWithValue(P.seq,v.uniforms)}return v.uniformsList}function ws(v,P){const k=A0.get(v);k.outputColorSpace=P.outputColorSpace,k.batching=P.batching,k.batchingColor=P.batchingColor,k.instancing=P.instancing,k.instancingColor=P.instancingColor,k.instancingMorph=P.instancingMorph,k.skinning=P.skinning,k.morphTargets=P.morphTargets,k.morphNormals=P.morphNormals,k.morphColors=P.morphColors,k.morphTargetsCount=P.morphTargetsCount,k.numClippingPlanes=P.numClippingPlanes,k.numIntersection=P.numClipIntersection,k.vertexAlphas=P.vertexAlphas,k.vertexTangents=P.vertexTangents,k.toneMapping=P.toneMapping}function Ga(v,P,k,F,B){P.isScene!==!0&&(P=Ge),P0.resetTextureUnits();const h0=P.fog,x0=F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial?P.environment:null,l0=j===null?L.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:V0.workingColorSpace,g0=F.isMeshStandardMaterial||F.isMeshLambertMaterial&&!F.envMap||F.isMeshPhongMaterial&&!F.envMap,E0=y.get(F.envMap||x0,g0),L0=F.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,H0=!!k.attributes.tangent&&(!!F.normalMap||F.anisotropy>0),S0=!!k.morphAttributes.position,k0=!!k.morphAttributes.normal,le=!!k.morphAttributes.color;let ee=St;F.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(ee=L.toneMapping);const j0=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,ye=j0!==void 0?j0.length:0,M0=A0.get(F),Re=b.state.lights;if(he===!0&&(Le===!0||v!==Q)){const se=v===Q&&F.id===W;K.setState(F,v,se)}let Y0=!1,Bt=!1;F.version===M0.__version?M0.needsLights&&M0.lightsStateVersion!==Re.state.version||B.isBatchedMesh&&M0.batching===!1||!B.isBatchedMesh&&M0.batching===!0||B.isBatchedMesh&&M0.batchingColor===!0&&B._colorsTexture===null||B.isBatchedMesh&&M0.batchingColor===!1&&B._colorsTexture!==null||B.isInstancedMesh&&M0.instancing===!1||!B.isInstancedMesh&&M0.instancing===!0||B.isSkinnedMesh&&M0.skinning===!1||!B.isSkinnedMesh&&M0.skinning===!0||B.isInstancedMesh&&M0.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&M0.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&M0.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&M0.instancingMorph===!1&&B.morphTexture!==null||M0.envMap!==E0||F.fog===!0&&M0.fog!==h0||M0.numClippingPlanes!==void 0&&(M0.numClippingPlanes!==K.numPlanes||M0.numIntersection!==K.numIntersection)||M0.vertexAlphas!==L0||M0.vertexTangents!==H0||M0.morphTargets!==S0||M0.morphNormals!==k0||M0.morphColors!==le||M0.morphTargetsCount!==ye||M0.numLightProbeGrids!==As(b.state.lightProbeGridArray)?Y0=!0:(M0.outputColorSpace!==l0||M0.toneMapping!==ee)&&(Bt=!0):(Y0=!0,M0.__version=F.version);let Te=M0.currentProgram;(Y0===!0||Bt===!0)&&(Te=Bt===!0?za(F,P,B,l0,ee):Sn(F,P,B),z&&F.isNodeMaterial&&z.onUpdateProgram(F,Te,M0));let Vn=!1,bt=!1,zt=!1;const W0=Te.getUniforms(),Me=M0.uniforms;if(u0.useProgram(Te.program)&&(Vn=!0,bt=!0,zt=!0),F.id!==W&&(W=F.id,bt=!0),Vn||Q!==v){u0.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),W0.setValue(I,"projectionMatrix",v.projectionMatrix),W0.setValue(I,"viewMatrix",v.matrixWorldInverse);const _e=W0.map.cameraPosition;_e!==void 0&&_e.setValue(I,nt.setFromMatrixPosition(v.matrixWorld)),ne.logarithmicDepthBuffer&&W0.setValue(I,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(F.isMeshPhongMaterial||F.isMeshToonMaterial||F.isMeshLambertMaterial||F.isMeshBasicMaterial||F.isMeshStandardMaterial||F.isShaderMaterial)&&W0.setValue(I,"isOrthographic",v.isOrthographicCamera===!0),Q!==v&&(Q=v,bt=!0,zt=!0)}if(M0.needsLights&&(Re.state.sunShadowMap.length>0&&W0.setValue(I,"sunShadowMap",Re.state.sunShadowMap,P0),Re.state.directionalShadowMap.length>0&&W0.setValue(I,"directionalShadowMap",Re.state.directionalShadowMap,P0),Re.state.spotShadowMap.length>0&&W0.setValue(I,"spotShadowMap",Re.state.spotShadowMap,P0),Re.state.pointShadowMap.length>0&&W0.setValue(I,"pointShadowMap",Re.state.pointShadowMap,P0)),B.isSkinnedMesh){W0.setOptional(I,B,"bindMatrix"),W0.setOptional(I,B,"bindMatrixInverse");const se=B.skeleton;se&&(se.boneTexture===null&&se.computeBoneTexture(),W0.setValue(I,"boneTexture",se.boneTexture,P0))}B.isBatchedMesh&&(W0.setOptional(I,B,"batchingTexture"),W0.setValue(I,"batchingTexture",B._matricesTexture,P0),W0.setOptional(I,B,"batchingIdTexture"),W0.setValue(I,"batchingIdTexture",B._indirectTexture,P0),W0.setOptional(I,B,"batchingColorTexture"),B._colorsTexture!==null&&W0.setValue(I,"batchingColorTexture",B._colorsTexture,P0));const Ye=k.morphAttributes;if((Ye.position!==void 0||Ye.normal!==void 0||Ye.color!==void 0)&&$.update(B,k,Te),(bt||M0.receiveShadow!==B.receiveShadow)&&(M0.receiveShadow=B.receiveShadow,W0.setValue(I,"receiveShadow",B.receiveShadow)),(F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial)&&F.envMap===null&&P.environment!==null&&(Me.envMapIntensity.value=P.environmentIntensity),Me.dfgLUT!==void 0&&(Me.dfgLUT.value=wl()),bt){if(W0.setValue(I,"toneMappingExposure",L.toneMappingExposure),M0.needsLights&&Ha(Me,zt),h0&&F.fog===!0&&s0.refreshFogUniforms(Me,h0),s0.refreshMaterialUniforms(Me,F,m0,b0,b.state.transmissionRenderTarget[v.id]),M0.needsLights&&M0.numLightProbeGrids>0){const se=T;let _e=0;for(const ht of b.state.lightProbeGridArray)ht.texture!==null&&(se.textures[_e]=ht.texture,se.min[_e]=ht.boundingBox.min,se.max[_e]=ht.boundingBox.max,se.resolution[_e]=ht.resolution,_e++);for(const ht in se)se[ht].length=_e;Me.probesSH.value=se.textures,Me.probesMin.value=se.min,Me.probesMax.value=se.max,Me.probesResolution.value=se.resolution}yi.upload(I,Rs(M0),Me,P0)}if(F.isShaderMaterial&&F.uniformsNeedUpdate===!0&&(yi.upload(I,Rs(M0),Me,P0),F.uniformsNeedUpdate=!1),F.isSpriteMaterial&&W0.setValue(I,"center",B.center),W0.setValue(I,"modelViewMatrix",B.modelViewMatrix),W0.setValue(I,"normalMatrix",B.normalMatrix),W0.setValue(I,"modelMatrix",B.matrixWorld),F.uniformsGroups!==void 0){const se=F.uniformsGroups;for(let _e=0,ht=se.length;_e<ht;_e++){const Ps=se[_e];y0.update(Ps,Te),y0.bind(Ps,Te)}}return Te}function Ha(v,P){v.ambientLightColor.needsUpdate=P,v.lightProbe.needsUpdate=P,v.sunLights.needsUpdate=P,v.sunLightShadows.needsUpdate=P,v.directionalLights.needsUpdate=P,v.directionalLightShadows.needsUpdate=P,v.pointLights.needsUpdate=P,v.pointLightShadows.needsUpdate=P,v.spotLights.needsUpdate=P,v.spotLightShadows.needsUpdate=P,v.rectAreaLights.needsUpdate=P,v.hemisphereLights.needsUpdate=P}function ka(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(v,P,k){const F=A0.get(v);F.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,F.__autoAllocateDepthBuffer===!1&&(F.__useRenderToTexture=!1),A0.get(v.texture).__webglTexture=P,A0.get(v.depthTexture).__webglTexture=F.__autoAllocateDepthBuffer?void 0:k,F.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,P){const k=A0.get(v);k.__webglFramebuffer=P,k.__useDefaultFramebuffer=P===void 0},this.setRenderTarget=function(v,P=0,k=0){j=v,V=P,H=k;let F=null,B=!1,h0=!1;if(v){const l0=A0.get(v);if(l0.__useDefaultFramebuffer!==void 0){u0.bindFramebuffer(I.FRAMEBUFFER,l0.__webglFramebuffer),e0.copy(v.viewport),_0.copy(v.scissor),C0=v.scissorTest,u0.viewport(e0),u0.scissor(_0),u0.setScissorTest(C0),W=-1;return}else if(l0.__webglFramebuffer===void 0)P0.setupRenderTarget(v);else if(l0.__hasExternalTextures)P0.rebindTextures(v,A0.get(v.texture).__webglTexture,A0.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){const L0=v.depthTexture;if(l0.__boundDepthTexture!==L0){if(L0!==null&&A0.has(L0)&&(v.width!==L0.image.width||v.height!==L0.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");P0.setupDepthRenderbuffer(v)}}const g0=v.texture;(g0.isData3DTexture||g0.isDataArrayTexture||g0.isCompressedArrayTexture)&&(h0=!0);const E0=A0.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(E0[P])?F=E0[P][k]:F=E0[P],B=!0):v.samples>0&&P0.useMultisampledRTT(v)===!1?F=A0.get(v).__webglMultisampledFramebuffer:Array.isArray(E0)?F=E0[k]:F=E0,e0.copy(v.viewport),_0.copy(v.scissor),C0=v.scissorTest}else e0.copy(w0).multiplyScalar(m0).floor(),_0.copy(Z0).multiplyScalar(m0).floor(),C0=Q0;if(k!==0&&(F=Y),u0.bindFramebuffer(I.FRAMEBUFFER,F)&&u0.drawBuffers(v,F),u0.viewport(e0),u0.scissor(_0),u0.setScissorTest(C0),B){const l0=A0.get(v.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+P,l0.__webglTexture,k)}else if(h0){const l0=P;for(let g0=0;g0<v.textures.length;g0++){const E0=A0.get(v.textures[g0]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+g0,E0.__webglTexture,k,l0)}}else if(v!==null&&k!==0){const l0=A0.get(v.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,l0.__webglTexture,k)}W=-1};function Cs(v){const P=A0.get(v);return(P.__readFormat!==v.format||P.__readType!==v.type)&&(P.__readFormat=v.format,P.__readType=v.type,P.__formatReadable=ne.textureFormatReadable(v.format),P.__typeReadable=ne.textureTypeReadable(v.type)),P}this.readRenderTargetPixels=function(v,P,k,F,B,h0,x0,l0=0){if(!(v&&v.isWebGLRenderTarget)){q0("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let g0=A0.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&x0!==void 0&&(g0=g0[x0],Array.isArray(g0)&&(g0=g0[0])),g0){u0.bindFramebuffer(I.FRAMEBUFFER,g0);try{const E0=v.textures[l0],L0=E0.format,H0=E0.type;v.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+l0);const S0=Cs(E0);if(S0.__formatReadable===!1){q0("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(S0.__typeReadable===!1){q0("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=v.width-F&&k>=0&&k<=v.height-B&&I.readPixels(P,k,F,B,i0.convert(L0),i0.convert(H0),h0)}finally{const E0=j!==null?A0.get(j).__webglFramebuffer:null;u0.bindFramebuffer(I.FRAMEBUFFER,E0)}}},this.readRenderTargetPixelsAsync=async function(v,P,k,F,B,h0,x0,l0=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let g0=A0.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&x0!==void 0&&(g0=g0[x0],Array.isArray(g0)&&(g0=g0[0])),g0)if(P>=0&&P<=v.width-F&&k>=0&&k<=v.height-B){u0.bindFramebuffer(I.FRAMEBUFFER,g0);const E0=v.textures[l0],L0=E0.format,H0=E0.type;v.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+l0);const S0=Cs(E0);if(S0.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(S0.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const k0=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,k0),I.bufferData(I.PIXEL_PACK_BUFFER,h0.byteLength,I.STREAM_READ),I.readPixels(P,k,F,B,i0.convert(L0),i0.convert(H0),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null);const le=j!==null?A0.get(j).__webglFramebuffer:null;u0.bindFramebuffer(I.FRAMEBUFFER,le);const ee=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Co(I,ee,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,k0),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,h0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(k0),I.deleteSync(ee),h0}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,P=null,k=0){const F=Math.pow(2,-k),B=Math.floor(v.image.width*F),h0=Math.floor(v.image.height*F),x0=P!==null?P.x:0,l0=P!==null?P.y:0;P0.setTexture2D(v,0),I.copyTexSubImage2D(I.TEXTURE_2D,k,0,0,x0,l0,B,h0),u0.unbindTexture()},this.copyTextureToTexture=function(v,P,k=null,F=null,B=0,h0=0){let x0,l0,g0,E0,L0,H0,S0,k0,le;const ee=v.isCompressedTexture?v.mipmaps[h0]:v.image;if(k!==null)x0=k.max.x-k.min.x,l0=k.max.y-k.min.y,g0=k.isBox3?k.max.z-k.min.z:1,E0=k.min.x,L0=k.min.y,H0=k.isBox3?k.min.z:0;else{const W0=Math.pow(2,-B);x0=Math.floor(ee.width*W0),l0=Math.floor(ee.height*W0),v.isDataArrayTexture?g0=ee.depth:v.isData3DTexture?g0=Math.floor(ee.depth*W0):g0=1,E0=0,L0=0,H0=0}F!==null?(S0=F.x,k0=F.y,le=F.z):(S0=0,k0=0,le=0);const j0=i0.convert(P.format),ye=i0.convert(P.type);let M0;P.isData3DTexture?(P0.setTexture3D(P,0),M0=I.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(P0.setTexture2DArray(P,0),M0=I.TEXTURE_2D_ARRAY):(P0.setTexture2D(P,0),M0=I.TEXTURE_2D),u0.activeTexture(I.TEXTURE0),u0.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,P.flipY),u0.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),u0.pixelStorei(I.UNPACK_ALIGNMENT,P.unpackAlignment);const Re=u0.getParameter(I.UNPACK_ROW_LENGTH),Y0=u0.getParameter(I.UNPACK_IMAGE_HEIGHT),Bt=u0.getParameter(I.UNPACK_SKIP_PIXELS),Te=u0.getParameter(I.UNPACK_SKIP_ROWS),Vn=u0.getParameter(I.UNPACK_SKIP_IMAGES);u0.pixelStorei(I.UNPACK_ROW_LENGTH,ee.width),u0.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ee.height),u0.pixelStorei(I.UNPACK_SKIP_PIXELS,E0),u0.pixelStorei(I.UNPACK_SKIP_ROWS,L0),u0.pixelStorei(I.UNPACK_SKIP_IMAGES,H0);const bt=v.isDataArrayTexture||v.isData3DTexture,zt=P.isDataArrayTexture||P.isData3DTexture;if(v.isDepthTexture){const W0=A0.get(v),Me=A0.get(P),Ye=A0.get(W0.__renderTarget),se=A0.get(Me.__renderTarget);u0.bindFramebuffer(I.READ_FRAMEBUFFER,Ye.__webglFramebuffer),u0.bindFramebuffer(I.DRAW_FRAMEBUFFER,se.__webglFramebuffer);for(let _e=0;_e<g0;_e++)bt&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,A0.get(v).__webglTexture,B,H0+_e),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,A0.get(P).__webglTexture,h0,le+_e)),I.blitFramebuffer(E0,L0,E0+x0,L0+l0,S0,k0,S0+x0,k0+l0,I.DEPTH_BUFFER_BIT,I.NEAREST);u0.bindFramebuffer(I.READ_FRAMEBUFFER,null),u0.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(B!==0||v.isRenderTargetTexture||A0.has(v)){const W0=A0.get(v),Me=A0.get(P);u0.bindFramebuffer(I.READ_FRAMEBUFFER,w),u0.bindFramebuffer(I.DRAW_FRAMEBUFFER,G);for(let Ye=0;Ye<g0;Ye++)bt?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,W0.__webglTexture,B,H0+Ye):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,W0.__webglTexture,B),zt?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Me.__webglTexture,h0,le+Ye):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Me.__webglTexture,h0),B!==0?I.blitFramebuffer(E0,L0,E0+x0,L0+l0,S0,k0,S0+x0,k0+l0,I.COLOR_BUFFER_BIT,I.NEAREST):zt?I.copyTexSubImage3D(M0,h0,S0,k0,le+Ye,E0,L0,x0,l0):I.copyTexSubImage2D(M0,h0,S0,k0,E0,L0,x0,l0);u0.bindFramebuffer(I.READ_FRAMEBUFFER,null),u0.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else zt?v.isDataTexture||v.isData3DTexture?I.texSubImage3D(M0,h0,S0,k0,le,x0,l0,g0,j0,ye,ee.data):P.isCompressedArrayTexture?I.compressedTexSubImage3D(M0,h0,S0,k0,le,x0,l0,g0,j0,ee.data):I.texSubImage3D(M0,h0,S0,k0,le,x0,l0,g0,j0,ye,ee):v.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,h0,S0,k0,x0,l0,j0,ye,ee.data):v.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,h0,S0,k0,ee.width,ee.height,j0,ee.data):I.texSubImage2D(I.TEXTURE_2D,h0,S0,k0,x0,l0,j0,ye,ee);u0.pixelStorei(I.UNPACK_ROW_LENGTH,Re),u0.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Y0),u0.pixelStorei(I.UNPACK_SKIP_PIXELS,Bt),u0.pixelStorei(I.UNPACK_SKIP_ROWS,Te),u0.pixelStorei(I.UNPACK_SKIP_IMAGES,Vn),h0===0&&P.generateMipmaps===!0&&P.mipmapsAutoUpdate===!0&&I.generateMipmap(M0),u0.unbindTexture()},this.initRenderTarget=function(v){A0.get(v).__webglFramebuffer===void 0&&P0.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?P0.setTextureCube(v,0):v.isData3DTexture?P0.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?P0.setTexture2DArray(v,0):P0.setTexture2D(v,0),u0.unbindTexture()},this.resetState=function(){V=0,H=0,j=null,u0.reset(),r0.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return je}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=V0._getDrawingBufferColorSpace(e),t.unpackColorSpace=V0._getUnpackColorSpace()}}const Pl=JSON.parse('[{"fps":15,"origin":[[0,0,0.123,0,0,0],[0,0,0,1.5708,-0.1359,-3.1416],[0.28503,0,0,0,0,-1.7939],[-0.021984,-0.25075,0,1.5708,0,0],[0,0,0,-1.5708,0,0],[0.000088259,-0.091,0,1.5708,0,0]],"xyz":[[0.19849,0.1215,0.18419],[0.19849,0.1215,0.18419],[0.19849,0.1215,0.18419],[0.19849,0.1215,0.18419],[0.19849,0.1215,0.18419],[0.19849,0.1215,0.18419],[0.19849,0.1215,0.18419],[0.19849,0.1215,0.18419],[0.1947,0.11911,0.18426],[0.1979,0.12259,0.18499],[0.20113,0.12479,0.18112],[0.20653,0.12736,0.17648],[0.21242,0.13014,0.17099],[0.21611,0.13006,0.16257],[0.22017,0.13085,0.15637],[0.22281,0.13119,0.14541],[0.22509,0.13232,0.13717],[0.22518,0.13355,0.12813],[0.22461,0.134,0.12152],[0.22415,0.13453,0.1188],[0.22193,0.13393,0.11513],[0.22088,0.13414,0.11155],[0.2197,0.1339,0.10787],[0.2194,0.13451,0.10455],[0.21848,0.1346,0.09951],[0.21818,0.13436,0.0955],[0.21789,0.13415,0.09018],[0.21755,0.13334,0.08477],[0.21841,0.13286,0.0817],[0.21951,0.13315,0.07917],[0.21896,0.13299,0.07566],[0.21941,0.13335,0.07348],[0.21941,0.13316,0.07125],[0.22071,0.13349,0.06979],[0.22071,0.13272,0.06767],[0.22,0.13166,0.06466],[0.22133,0.13151,0.06344],[0.22145,0.13133,0.06031],[0.22212,0.13097,0.05727],[0.22277,0.13126,0.05567],[0.22329,0.13112,0.05439],[0.22451,0.13153,0.05359],[0.22432,0.13125,0.05139],[0.22492,0.13201,0.05098],[0.22528,0.13187,0.0497],[0.22551,0.13163,0.04839],[0.22627,0.13189,0.04824],[0.22625,0.13203,0.04739],[0.22728,0.13213,0.04763],[0.22761,0.13252,0.04777],[0.22748,0.13181,0.04742],[0.22805,0.13083,0.04834],[0.22844,0.12993,0.04963],[0.2299,0.12763,0.05198],[0.23136,0.12496,0.05552],[0.23314,0.12165,0.05942],[0.23541,0.11827,0.06414],[0.23836,0.11496,0.06945],[0.24044,0.11222,0.07431],[0.24408,0.10975,0.08066],[0.24623,0.10708,0.08512],[0.24788,0.10614,0.08893],[0.2505,0.10364,0.0926],[0.25239,0.10137,0.0968],[0.25555,0.09776,0.10111],[0.25821,0.09386,0.1071],[0.26147,0.08928,0.1152],[0.26302,0.08573,0.12204],[0.26388,0.08524,0.12508],[0.26348,0.08514,0.12434],[0.26339,0.08545,0.12436],[0.26388,0.08523,0.12455],[0.26388,0.08523,0.12455],[0.26388,0.08523,0.12455],[0.26798,0.08205,0.12799],[0.27069,0.07571,0.1308],[0.27256,0.07162,0.13339],[0.2772,0.06524,0.13596],[0.28452,0.05772,0.14078],[0.2881,0.05011,0.14162],[0.29312,0.04274,0.14288],[0.30277,0.03594,0.14426],[0.30898,0.03122,0.14515],[0.31463,0.02641,0.14343],[0.32147,0.02359,0.14335],[0.32721,0.0208,0.14255],[0.33298,0.0193,0.14254],[0.33825,0.01706,0.14328],[0.34375,0.01514,0.14412],[0.3482,0.01313,0.14407],[0.3536,0.01146,0.1432],[0.35813,0.01053,0.14299],[0.3633,0.00981,0.14184],[0.36855,0.01046,0.14068],[0.37265,0.01165,0.13914],[0.37734,0.01354,0.13677],[0.38258,0.01738,0.13368],[0.38417,0.01888,0.12924],[0.3862,0.02191,0.12624],[0.38932,0.02329,0.12329],[0.3897,0.02331,0.11955],[0.38958,0.02395,0.11766],[0.39007,0.0217,0.11659],[0.39089,0.01977,0.11669],[0.39168,0.01876,0.11535],[0.39241,0.01697,0.11445],[0.39453,0.01647,0.11338],[0.39548,0.01567,0.11115],[0.39758,0.01519,0.10953],[0.39957,0.01522,0.10822],[0.40124,0.01527,0.10666],[0.40265,0.0155,0.10496],[0.40392,0.01578,0.10566],[0.40443,0.0158,0.10536],[0.40509,0.01604,0.10568],[0.40577,0.01696,0.1064],[0.40591,0.01696,0.10657],[0.40636,0.01772,0.10626],[0.40813,0.0196,0.10822],[0.40579,0.01956,0.10637],[0.40234,0.0195,0.1058],[0.4005,0.01947,0.10682],[0.39779,0.01942,0.10546],[0.39807,0.01963,0.10795],[0.39732,0.02035,0.10914],[0.397,0.02035,0.11118],[0.39797,0.02041,0.11693],[0.39904,0.02076,0.12294],[0.39968,0.02084,0.13313],[0.40021,0.02066,0.14536],[0.39931,0.02074,0.15741],[0.39957,0.02269,0.17243],[0.39726,0.02517,0.18946],[0.3947,0.02757,0.20159]],"joints":[[0.48316,0.97217,-0.81767,0.08023,1.00836,0.06611],[0.48316,0.97217,-0.81767,0.08023,1.00836,0.06611],[0.48316,0.97217,-0.81767,0.08023,1.00836,0.06611],[0.48316,0.97217,-0.81767,0.08023,1.00836,0.06611],[0.48316,0.97217,-0.81767,0.08023,1.00836,0.06611],[0.48316,0.97217,-0.81767,0.08023,1.00836,0.06611],[0.48316,0.97217,-0.81767,0.08023,1.00836,0.06611],[0.48316,0.97217,-0.81767,0.08023,1.00836,0.06611],[0.48089,0.96239,-0.8154,0.08023,1.0251,0.06611],[0.48459,0.96944,-0.81767,0.08477,1.01023,0.06281],[0.48717,0.99185,-0.81767,0.08481,0.99456,0.06128],[0.48717,1.01901,-0.8157,0.08481,0.97035,0.05102],[0.48717,1.04989,-0.81372,0.08481,0.94365,0.04168],[0.48264,1.07942,-0.8057,0.08233,0.92562,0.03536],[0.47878,1.10677,-0.8029,0.08233,0.90815,0.02841],[0.47438,1.1423,-0.79203,0.08488,0.88829,0.01937],[0.47349,1.17159,-0.78526,0.08727,0.87041,0.01712],[0.47349,1.20199,-0.77925,0.09413,0.86038,0.01223],[0.47349,1.21967,-0.77049,0.0988,0.8516,0.0082],[0.47349,1.22622,-0.76578,0.10332,0.84615,0],[0.47349,1.23058,-0.75756,0.10617,0.84568,0],[0.47349,1.23732,-0.74995,0.11078,0.83917,0],[0.47349,1.2448,-0.7432,0.11315,0.835,-0.00754],[0.47531,1.25315,-0.73724,0.1154,0.82598,-0.00754],[0.47531,1.26491,-0.7281,0.11956,0.81578,-0.01133],[0.47531,1.27519,-0.72162,0.12006,0.80711,-0.01367],[0.47354,1.28859,-0.71223,0.12174,0.79357,-0.01571],[0.47354,1.30413,-0.70529,0.12174,0.78405,-0.01792],[0.47136,1.312,-0.69885,0.12174,0.77072,-0.02019],[0.47136,1.32055,-0.69506,0.12174,0.75828,-0.02393],[0.47136,1.32924,-0.68862,0.12359,0.74941,-0.02646],[0.47136,1.33554,-0.68434,0.12579,0.73899,-0.0259],[0.47136,1.34104,-0.67988,0.12579,0.73124,-0.02817],[0.47136,1.34499,-0.67537,0.12579,0.71738,-0.03014],[0.4692,1.34989,-0.67104,0.12579,0.71122,-0.03288],[0.46728,1.35614,-0.66467,0.12579,0.7049,-0.03477],[0.4653,1.3605,-0.66221,0.12579,0.69489,-0.03805],[0.4653,1.37003,-0.65767,0.12579,0.68492,-0.03805],[0.46384,1.38003,-0.65363,0.12579,0.67361,-0.03805],[0.46326,1.38577,-0.65143,0.12802,0.66527,-0.04],[0.46157,1.39,-0.64912,0.12971,0.65855,-0.04273],[0.46157,1.39445,-0.64879,0.12971,0.65078,-0.04273],[0.46157,1.40033,-0.64481,0.12971,0.64375,-0.04491],[0.46157,1.40314,-0.64481,0.13359,0.63902,-0.04491],[0.46112,1.40735,-0.64287,0.13343,0.63326,-0.04491],[0.45935,1.41147,-0.64082,0.13544,0.62827,-0.04616],[0.45935,1.41293,-0.64082,0.13544,0.62411,-0.04616],[0.45935,1.41511,-0.63877,0.13724,0.61991,-0.04946],[0.45935,1.41511,-0.63877,0.13528,0.61537,-0.05203],[0.45935,1.41511,-0.63877,0.13727,0.61327,-0.05203],[0.45715,1.41511,-0.63745,0.13727,0.61327,-0.05203],[0.45283,1.41066,-0.63652,0.13727,0.61327,-0.05203],[0.45007,1.40405,-0.63499,0.13528,0.61327,-0.05398],[0.44167,1.39438,-0.63499,0.131,0.61546,-0.05636],[0.43296,1.37954,-0.63499,0.12448,0.61966,-0.05917],[0.42055,1.36331,-0.63499,0.11996,0.62418,-0.06133],[0.40844,1.34575,-0.63694,0.11285,0.62954,-0.06669],[0.39547,1.3287,-0.64143,0.10617,0.63513,-0.07117],[0.38486,1.31285,-0.64551,0.10137,0.64174,-0.07622],[0.37347,1.29538,-0.65197,0.09653,0.64439,-0.08182],[0.36228,1.28341,-0.65808,0.09362,0.65164,-0.08852],[0.35732,1.27446,-0.66398,0.0921,0.65661,-0.09516],[0.34641,1.26748,-0.67087,0.08936,0.66094,-0.09954],[0.33722,1.25781,-0.67796,0.08653,0.66837,-0.10723],[0.32468,1.25025,-0.68666,0.07873,0.67375,-0.11476],[0.31018,1.23664,-0.69651,0.07381,0.68356,-0.12003],[0.29363,1.2178,-0.70825,0.06751,0.69347,-0.12891],[0.28039,1.20147,-0.71932,0.06514,0.70743,-0.13624],[0.27836,1.19335,-0.72157,0.06411,0.70714,-0.13914],[0.27836,1.19524,-0.72157,0.06411,0.70921,-0.13914],[0.27836,1.19524,-0.72157,0.06629,0.70927,-0.13914],[0.27836,1.19524,-0.72157,0.06411,0.70717,-0.13914],[0.27836,1.19524,-0.72157,0.06411,0.70717,-0.13914],[0.27836,1.19524,-0.72157,0.06411,0.70717,-0.13914],[0.26588,1.19524,-0.73094,0.05955,0.70501,-0.14149],[0.24775,1.18801,-0.73269,0.04793,0.70241,-0.14731],[0.23581,1.18335,-0.73693,0.04051,0.70422,-0.15134],[0.21506,1.18335,-0.74464,0.03068,0.69925,-0.16062],[0.1933,1.18764,-0.75543,0.01386,0.68543,-0.17218],[0.17219,1.19213,-0.75999,0,0.68098,-0.1835],[0.14909,1.20222,-0.76992,-0.00901,0.6757,-0.19504],[0.12699,1.22391,-0.7835,-0.01962,0.65113,-0.20986],[0.11144,1.2389,-0.79388,-0.02475,0.63725,-0.2214],[0.09636,1.26016,-0.80329,-0.03,0.62528,-0.23541],[0.08608,1.28119,-0.81653,-0.03178,0.61097,-0.24981],[0.07585,1.30018,-0.82673,-0.03176,0.59786,-0.2604],[0.06906,1.31844,-0.83975,-0.02967,0.58779,-0.27269],[0.06058,1.33252,-0.85128,-0.0278,0.57804,-0.28576],[0.05341,1.34547,-0.86396,-0.0278,0.56819,-0.29477],[0.04512,1.36139,-0.87389,-0.02388,0.5584,-0.30629],[0.03955,1.37797,-0.88534,-0.02119,0.55392,-0.31547],[0.03547,1.39441,-0.8974,-0.01855,0.5448,-0.32433],[0.03128,1.41276,-0.90874,-0.01346,0.53514,-0.33442],[0.03126,1.43216,-0.92239,-0.00929,0.52821,-0.34095],[0.03126,1.44834,-0.93199,0,0.52121,-0.34732],[0.03585,1.46842,-0.94326,0,0.5136,-0.35575],[0.04227,1.4921,-0.95646,0.01089,0.5055,-0.35949],[0.0444,1.50807,-0.96073,0.0134,0.50341,-0.36322],[0.05054,1.52376,-0.96939,0.0215,0.50534,-0.36537],[0.0526,1.54095,-0.97714,0.02571,0.49805,-0.37013],[0.0526,1.55053,-0.97714,0.02571,0.49805,-0.37235],[0.0526,1.55717,-0.9814,0.03128,0.50489,-0.3768],[0.04677,1.56109,-0.98273,0.03128,0.50489,-0.38132],[0.0422,1.56313,-0.98526,0.02967,0.50489,-0.38528],[0.03957,1.569,-0.98796,0.02967,0.50489,-0.3872],[0.03494,1.57343,-0.99033,0.02967,0.50489,-0.39022],[0.03368,1.58218,-0.99623,0.02899,0.5025,-0.39582],[0.03159,1.59089,-0.99969,0.02899,0.5025,-0.4004],[0.03025,1.60099,-1.00571,0.02899,0.50023,-0.40202],[0.03025,1.60912,-1.00938,0.02899,0.49487,-0.40581],[0.03025,1.61837,-1.01547,0.02899,0.4948,-0.40832],[0.03025,1.62661,-1.01946,0.03084,0.49292,-0.41192],[0.03025,1.62874,-1.02388,0.03311,0.49292,-0.41192],[0.03025,1.63108,-1.02573,0.03311,0.49292,-0.41607],[0.03025,1.63279,-1.02922,0.03505,0.49468,-0.41794],[0.03203,1.63312,-1.03166,0.0367,0.49473,-0.41991],[0.03203,1.63312,-1.03214,0.0367,0.49473,-0.41991],[0.03384,1.63537,-1.0339,0.0367,0.49473,-0.41991],[0.03775,1.63539,-1.03868,0.03903,0.49246,-0.42364],[0.0377,1.63539,-1.03641,0.03903,0.50119,-0.42364],[0.0377,1.62876,-1.03013,0.03903,0.50999,-0.42574],[0.0377,1.62394,-1.02566,0.03903,0.51428,-0.42574],[0.0377,1.61904,-1.02182,0.03903,0.52159,-0.42747],[0.0377,1.61331,-1.02238,0.04084,0.52154,-0.42928],[0.0395,1.60918,-1.02238,0.04084,0.52541,-0.42977],[0.0395,1.60343,-1.02238,0.04084,0.52747,-0.42977],[0.0395,1.59219,-1.02671,0.04084,0.52948,-0.43172],[0.0395,1.5812,-1.03207,0.04332,0.53198,-0.43172],[0.0395,1.56018,-1.03941,0.04332,0.53601,-0.43172],[0.0377,1.53572,-1.04919,0.04712,0.54802,-0.43172],[0.0377,1.50912,-1.05723,0.04712,0.56009,-0.43172],[0.0399,1.48105,-1.0705,0.05503,0.56964,-0.42935],[0.04386,1.44658,-1.08713,0.06103,0.59233,-0.4259],[0.0473,1.42073,-1.09802,0.0684,0.60914,-0.42022]],"opening":[0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0818,0.0744,0.0629,0.0475,0.034,0.0247,0.0114,0.0057,0.005,0.005,0.0047,0.0046,0.0042,0.0039,0.0034,0.003,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0106,0.04,0.0621,0.0694,0.0709,0.0723,0.0736,0.0752,0.0765,0.0777,0.0794,0.081,0.0827,0.084,0.0845,0.0845,0.0845]},{"fps":15,"origin":[[0,0,0.123,0,0,0],[0,0,0,1.5708,-0.1359,-3.1416],[0.28503,0,0,0,0,-1.7939],[-0.021984,-0.25075,0,1.5708,0,0],[0,0,0,-1.5708,0,0],[0.000088259,-0.091,0,1.5708,0,0]],"xyz":[[0.1985,0.12133,0.18432],[0.1985,0.12133,0.18432],[0.1985,0.12133,0.18432],[0.1985,0.12133,0.18432],[0.1985,0.12133,0.18432],[0.1985,0.12133,0.18432],[0.1985,0.12133,0.18432],[0.1985,0.12133,0.18432],[0.19829,0.12168,0.18432],[0.19558,0.12265,0.18851],[0.19536,0.12307,0.19031],[0.20395,0.12996,0.19331],[0.2098,0.13831,0.19463],[0.2184,0.15086,0.20103],[0.22611,0.1624,0.20581],[0.23305,0.17443,0.21206],[0.24014,0.18908,0.21863],[0.24505,0.20182,0.2231],[0.25204,0.21684,0.2304],[0.259,0.23036,0.23735],[0.26409,0.242,0.24405],[0.27249,0.25394,0.2496],[0.28234,0.2632,0.25573],[0.29102,0.26947,0.25882],[0.29674,0.27228,0.25797],[0.29893,0.27215,0.24641],[0.29938,0.26758,0.22514],[0.29751,0.26181,0.20288],[0.29442,0.25201,0.18333],[0.28834,0.24086,0.17183],[0.28032,0.23028,0.16779],[0.27194,0.21837,0.16708],[0.26284,0.20468,0.16366],[0.25693,0.19265,0.16304],[0.24801,0.18041,0.16156],[0.23964,0.17117,0.16215],[0.23309,0.16604,0.16443],[0.22911,0.16129,0.16775],[0.2268,0.15808,0.16706],[0.22713,0.15702,0.16211],[0.22636,0.15494,0.15339],[0.22644,0.15298,0.14796],[0.22659,0.15149,0.1424],[0.22671,0.14948,0.13721],[0.22813,0.14845,0.13295],[0.22959,0.14754,0.12618],[0.23102,0.148,0.12245],[0.23119,0.14773,0.11796],[0.23193,0.14793,0.11659],[0.2317,0.14806,0.11131],[0.23014,0.14737,0.1078],[0.23055,0.14766,0.10592],[0.2281,0.14571,0.10131],[0.22828,0.14535,0.09798],[0.22758,0.14431,0.09441],[0.22897,0.14484,0.09285],[0.22969,0.14501,0.09421],[0.23014,0.14516,0.09456],[0.22961,0.14496,0.09441],[0.23002,0.14511,0.09453],[0.23002,0.14511,0.09453],[0.22633,0.14266,0.09166],[0.22511,0.14249,0.08996],[0.23242,0.14688,0.09225],[0.23359,0.14855,0.0884],[0.23572,0.15056,0.0851],[0.23704,0.15186,0.08083],[0.2366,0.15231,0.07647],[0.23679,0.15289,0.07322],[0.23581,0.15297,0.07007],[0.23484,0.1529,0.06648],[0.23309,0.15222,0.06287],[0.23232,0.15176,0.05985],[0.23,0.15068,0.05614],[0.22968,0.15038,0.05391],[0.22868,0.14957,0.05149],[0.22902,0.14932,0.04939],[0.22821,0.14869,0.04673],[0.22775,0.14874,0.04443],[0.22848,0.1489,0.04289],[0.22759,0.14805,0.04042],[0.22763,0.14781,0.03953],[0.22751,0.14754,0.03764],[0.22767,0.14726,0.03666],[0.22814,0.14745,0.03647],[0.22767,0.14715,0.03594],[0.22803,0.14707,0.03601],[0.22783,0.14667,0.03602],[0.22792,0.14595,0.03662],[0.22871,0.14497,0.03717],[0.22967,0.14435,0.03928],[0.23077,0.14246,0.04126],[0.23101,0.14023,0.04441],[0.23241,0.13783,0.04818],[0.23354,0.13443,0.05368],[0.23605,0.13147,0.05927],[0.23722,0.1287,0.06319],[0.23981,0.12501,0.06909],[0.24274,0.12162,0.0757],[0.24571,0.11809,0.08095],[0.24951,0.11459,0.08955],[0.25423,0.11018,0.09874],[0.25848,0.10611,0.10658],[0.26068,0.10512,0.11048],[0.26025,0.10498,0.11031],[0.25974,0.10524,0.11017],[0.26035,0.1051,0.11036],[0.26035,0.1051,0.11036],[0.26461,0.1013,0.11556],[0.26963,0.09968,0.11963],[0.27201,0.09718,0.12122],[0.27853,0.09236,0.12537],[0.29063,0.08514,0.13147],[0.30065,0.07829,0.13512],[0.3092,0.07083,0.13872],[0.31931,0.06,0.14288],[0.32768,0.04916,0.14489],[0.33267,0.04219,0.14657],[0.34038,0.03438,0.14776],[0.34515,0.02882,0.14765],[0.35048,0.0233,0.14519],[0.35489,0.01998,0.14122],[0.3575,0.0178,0.13476],[0.36067,0.01643,0.12927],[0.36421,0.01473,0.12341],[0.36765,0.01475,0.11569],[0.36979,0.01557,0.11022],[0.37276,0.0161,0.1066],[0.37479,0.01584,0.10348],[0.37644,0.01583,0.10171],[0.37745,0.0153,0.10109],[0.37974,0.01521,0.10116],[0.38114,0.0141,0.10043],[0.38138,0.0137,0.09931],[0.38194,0.01372,0.09677],[0.38308,0.01404,0.09664],[0.3839,0.01534,0.09527],[0.38382,0.01533,0.09309],[0.38468,0.01537,0.09235],[0.38548,0.0154,0.09163],[0.38576,0.01613,0.09133],[0.38612,0.0164,0.09075],[0.38655,0.01669,0.09121],[0.38708,0.01671,0.09042],[0.38866,0.01752,0.09185],[0.38943,0.01861,0.09271],[0.38988,0.01943,0.09324],[0.39023,0.01944,0.09432],[0.39156,0.0216,0.09789],[0.39278,0.02322,0.10436],[0.39306,0.02579,0.10996],[0.39466,0.02826,0.1221],[0.39374,0.03167,0.13462],[0.39169,0.03441,0.14655],[0.38698,0.0381,0.1579],[0.38111,0.04158,0.16586],[0.37343,0.04537,0.17452],[0.36395,0.05055,0.18216],[0.35531,0.05504,0.18698],[0.34502,0.0585,0.19297],[0.33719,0.05799,0.20123],[0.3286,0.05743,0.20821],[0.3239,0.05703,0.2158]],"joints":[[0.48281,0.97136,-0.81753,0.07983,1.00831,0.06625],[0.48281,0.97136,-0.81753,0.07983,1.00831,0.06625],[0.48281,0.97136,-0.81753,0.07983,1.00831,0.06625],[0.48281,0.97136,-0.81753,0.07983,1.00831,0.06625],[0.48281,0.97136,-0.81753,0.07983,1.00831,0.06625],[0.48281,0.97136,-0.81753,0.07983,1.00831,0.06625],[0.48281,0.97136,-0.81753,0.07983,1.00831,0.06625],[0.48281,0.97136,-0.81753,0.07983,1.00831,0.06625],[0.48456,0.97136,-0.81753,0.07983,1.00831,0.06625],[0.48881,0.95646,-0.82207,0.08535,1.01737,0.06625],[0.48881,0.94988,-0.82207,0.08789,1.01519,0.0633],[0.49019,0.97386,-0.8342,0.09908,0.97974,0.06028],[0.49813,1.00028,-0.84949,0.11238,0.95681,0.05545],[0.5165,1.03529,-0.8771,0.12926,0.92375,0.04655],[0.53117,1.06884,-0.90392,0.1443,0.89651,0.04253],[0.54915,1.09617,-0.92949,0.15766,0.86638,0.0356],[0.56924,1.13059,-0.96094,0.17818,0.836,0.03292],[0.58746,1.16007,-0.98569,0.19677,0.81154,0.03292],[0.60793,1.19288,-1.01693,0.21564,0.77672,0.03292],[0.62376,1.22465,-1.04816,0.23405,0.74581,0.03688],[0.63909,1.24964,-1.07601,0.24763,0.72138,0.04168],[0.65101,1.2842,-1.10731,0.25831,0.68979,0.04705],[0.65513,1.31586,-1.13872,0.26698,0.65996,0.05025],[0.65513,1.34671,-1.16977,0.26916,0.64739,0.05184],[0.65127,1.37195,-1.19396,0.26916,0.65335,0.05477],[0.64448,1.40208,-1.20562,0.26916,0.68071,0.05477],[0.63443,1.43395,-1.19552,0.26093,0.70825,0.05477],[0.62423,1.46236,-1.17599,0.25723,0.73136,0.0529],[0.60895,1.48109,-1.15398,0.24766,0.75986,0.05065],[0.59463,1.47747,-1.1293,0.23791,0.79048,0.04691],[0.58367,1.4547,-1.10434,0.22916,0.82018,0.04466],[0.57004,1.41995,-1.07655,0.21961,0.84863,0.0378],[0.55425,1.38832,-1.04659,0.20525,0.88223,0.03327],[0.53857,1.35832,-1.02447,0.18918,0.90703,0.02676],[0.52416,1.32542,-0.99952,0.17591,0.94005,0.01937],[0.51293,1.29395,-0.98149,0.16923,0.97115,0.01491],[0.50824,1.26526,-0.96819,0.16753,0.99011,0.00848],[0.50196,1.23445,-0.95393,0.16438,0.99602,0],[0.49756,1.22075,-0.9408,0.16176,0.99602,-0.00543],[0.49536,1.22866,-0.93047,0.1601,0.98728,-0.01138],[0.49126,1.24164,-0.91244,0.15937,0.97695,-0.01854],[0.48674,1.24784,-0.89851,0.15766,0.96587,-0.02712],[0.48241,1.25679,-0.88647,0.15766,0.95541,-0.03089],[0.47792,1.26536,-0.87595,0.15511,0.94749,-0.03594],[0.47365,1.27435,-0.86729,0.15441,0.93401,-0.0432],[0.46989,1.288,-0.85279,0.15441,0.91223,-0.05192],[0.46866,1.29793,-0.84598,0.15689,0.89684,-0.06145],[0.46721,1.30647,-0.83603,0.15903,0.8837,-0.0669],[0.46721,1.31045,-0.83366,0.15903,0.87692,-0.06856],[0.46934,1.32057,-0.82217,0.15903,0.86139,-0.07964],[0.47154,1.32561,-0.81474,0.15642,0.8583,-0.09048],[0.4737,1.328,-0.80837,0.15497,0.84671,-0.10029],[0.4737,1.33423,-0.79899,0.15125,0.84703,-0.10992],[0.4737,1.34081,-0.79156,0.15033,0.83582,-0.1179],[0.47192,1.34788,-0.78493,0.15033,0.83069,-0.12017],[0.47012,1.35193,-0.7803,0.15416,0.81713,-0.12423],[0.46836,1.3476,-0.7803,0.15638,0.81474,-0.12668],[0.46836,1.34673,-0.7803,0.15626,0.81273,-0.12668],[0.46836,1.34673,-0.7803,0.15626,0.81531,-0.12668],[0.46836,1.34673,-0.7803,0.15626,0.81327,-0.12668],[0.46836,1.34673,-0.7803,0.15626,0.81327,-0.12668],[0.46836,1.34446,-0.76981,0.15233,0.81849,-0.12668],[0.4726,1.34724,-0.76681,0.1479,0.81835,-0.12465],[0.47637,1.35914,-0.78161,0.1479,0.79859,-0.12465],[0.48044,1.37801,-0.78468,0.1479,0.79145,-0.12247],[0.48421,1.39626,-0.78856,0.1479,0.78076,-0.12237],[0.48691,1.41518,-0.7902,0.1479,0.77131,-0.12237],[0.48927,1.43126,-0.7902,0.1479,0.76859,-0.12095],[0.49145,1.44227,-0.78816,0.1479,0.76082,-0.11849],[0.49349,1.45199,-0.78627,0.1479,0.75922,-0.11849],[0.49531,1.46189,-0.78247,0.1479,0.75473,-0.11659],[0.49695,1.47002,-0.77714,0.14683,0.75252,-0.11441],[0.49724,1.47747,-0.77274,0.14683,0.74754,-0.11441],[0.49902,1.4843,-0.76548,0.14502,0.74533,-0.11243],[0.49902,1.48898,-0.76063,0.14542,0.73812,-0.10877],[0.49902,1.494,-0.75611,0.14444,0.73496,-0.10699],[0.49902,1.50048,-0.75388,0.14293,0.72833,-0.10699],[0.49902,1.50584,-0.74807,0.14293,0.72166,-0.10493],[0.50098,1.51273,-0.74566,0.14188,0.71679,-0.10493],[0.50098,1.51749,-0.74337,0.14188,0.70813,-0.10243],[0.50098,1.52334,-0.73932,0.14032,0.70459,-0.10057],[0.50098,1.5254,-0.73752,0.13928,0.70117,-0.09854],[0.50098,1.52973,-0.73347,0.13928,0.69387,-0.09854],[0.50098,1.53186,-0.73122,0.13781,0.68923,-0.09622],[0.50098,1.53299,-0.73131,0.13781,0.68665,-0.09622],[0.50098,1.53299,-0.72892,0.13781,0.68515,-0.09622],[0.50098,1.53121,-0.72658,0.13689,0.68066,-0.09407],[0.50098,1.52929,-0.72438,0.1353,0.67932,-0.09407],[0.49913,1.52507,-0.72206,0.13418,0.67841,-0.09407],[0.49532,1.52296,-0.72206,0.13273,0.67841,-0.09407],[0.49309,1.51376,-0.72042,0.13015,0.67679,-0.09407],[0.48766,1.50528,-0.71976,0.12479,0.67862,-0.09407],[0.48103,1.49083,-0.71805,0.12172,0.68511,-0.09407],[0.47386,1.47568,-0.71805,0.11516,0.69002,-0.09407],[0.46359,1.45314,-0.71805,0.10835,0.70021,-0.09673],[0.45365,1.43293,-0.72,0.10029,0.70551,-0.10146],[0.44452,1.41815,-0.72143,0.09575,0.71304,-0.10434],[0.43146,1.39899,-0.7263,0.08851,0.7226,-0.11044],[0.42021,1.37926,-0.7332,0.07929,0.73236,-0.11488],[0.40776,1.36549,-0.74051,0.07172,0.74068,-0.12219],[0.39422,1.34373,-0.75243,0.06426,0.75285,-0.12954],[0.37902,1.32345,-0.76751,0.05318,0.76536,-0.14177],[0.36497,1.30854,-0.78233,0.04318,0.77653,-0.15146],[0.36003,1.30205,-0.78959,0.04107,0.77924,-0.15526],[0.36003,1.30205,-0.78959,0.04107,0.78138,-0.15526],[0.36003,1.30205,-0.78959,0.04367,0.78325,-0.15526],[0.36003,1.30205,-0.78959,0.04161,0.78074,-0.15526],[0.36003,1.30205,-0.78959,0.04161,0.78074,-0.15526],[0.34448,1.29462,-0.79995,0.03742,0.78315,-0.15813],[0.33704,1.2928,-0.80903,0.03087,0.77576,-0.16572],[0.32615,1.2928,-0.81386,0.03087,0.77576,-0.16778],[0.3081,1.29505,-0.82743,0.02238,0.77185,-0.17445],[0.28498,1.30329,-0.84772,0,0.75356,-0.18499],[0.26049,1.3183,-0.86928,-0.01161,0.74477,-0.19988],[0.23672,1.32821,-0.88574,-0.02409,0.73517,-0.21324],[0.20586,1.34088,-0.90593,-0.04342,0.7251,-0.22909],[0.17551,1.35731,-0.92511,-0.0589,0.72023,-0.24974],[0.15396,1.3668,-0.93818,-0.06247,0.71857,-0.26047],[0.12943,1.38405,-0.95456,-0.06676,0.70806,-0.2769],[0.11151,1.39729,-0.96515,-0.06676,0.70215,-0.28992],[0.09482,1.41928,-0.9781,-0.06864,0.6971,-0.30597],[0.08336,1.44173,-0.98714,-0.06685,0.69017,-0.32039],[0.07473,1.46566,-0.9917,-0.06236,0.68543,-0.33217],[0.06842,1.48765,-0.99601,-0.05821,0.6767,-0.34341],[0.06203,1.51214,-1.00239,-0.05604,0.66872,-0.35575],[0.05793,1.54088,-1.00772,-0.04732,0.6585,-0.36893],[0.05793,1.5617,-1.0132,-0.0425,0.65455,-0.3746],[0.05569,1.57848,-1.01887,-0.03417,0.64678,-0.38334],[0.05377,1.59155,-1.02252,-0.03194,0.64106,-0.39067],[0.05173,1.6008,-1.02704,-0.02705,0.63867,-0.39849],[0.04964,1.60488,-1.02922,-0.02557,0.63657,-0.40331],[0.04751,1.61059,-1.03508,-0.02114,0.63345,-0.40809],[0.04348,1.61593,-1.03835,-0.0185,0.63104,-0.41708],[0.04154,1.61979,-1.03941,-0.01606,0.63104,-0.42214],[0.03993,1.62799,-1.04076,-0.0115,0.62931,-0.42717],[0.03993,1.63106,-1.04324,-0.00951,0.62696,-0.43122],[0.03993,1.63672,-1.045,0,0.6246,-0.43511],[0.03993,1.64211,-1.04421,0,0.62307,-0.43724],[0.03993,1.64588,-1.04559,0,0.62038,-0.44173],[0.03993,1.65,-1.04805,0,0.61957,-0.44396],[0.03993,1.6512,-1.04805,0.00543,0.61788,-0.44761],[0.03993,1.65372,-1.04903,0.00742,0.61715,-0.44988],[0.03993,1.65372,-1.05043,0.00948,0.61715,-0.45234],[0.03993,1.65696,-1.05139,0.00948,0.61551,-0.45639],[0.04185,1.65637,-1.05385,0.00948,0.61141,-0.45897],[0.04396,1.65637,-1.05648,0.01133,0.61141,-0.46363],[0.04601,1.65637,-1.05809,0.01133,0.61141,-0.46356],[0.04601,1.6544,-1.05901,0.01133,0.61141,-0.46356],[0.05004,1.64883,-1.06324,0.0152,0.61141,-0.46564],[0.05344,1.63635,-1.06898,0.01688,0.61483,-0.46564],[0.05817,1.62513,-1.07456,0.02192,0.62179,-0.46564],[0.06252,1.60186,-1.08565,0.02658,0.6298,-0.46564],[0.06863,1.57326,-1.09336,0.03377,0.64335,-0.46141],[0.07264,1.54451,-1.10029,0.04236,0.65975,-0.45874],[0.07891,1.5124,-1.10465,0.05226,0.68351,-0.45043],[0.0858,1.48456,-1.10465,0.05955,0.70681,-0.44558],[0.09221,1.45229,-1.10465,0.0709,0.73697,-0.43843],[0.10367,1.41773,-1.1008,0.08006,0.76863,-0.43049],[0.11296,1.39078,-1.09617,0.09041,0.79648,-0.4212],[0.11947,1.35767,-1.0912,0.10149,0.83017,-0.41183],[0.11947,1.32406,-1.0912,0.10149,0.85804,-0.41183],[0.11947,1.29212,-1.0912,0.10149,0.88938,-0.41183],[0.11947,1.26474,-1.0912,0.10149,0.90134,-0.41183]],"opening":[0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0829,0.0795,0.0707,0.0494,0.0266,0.0116,0.0067,0.0061,0.0059,0.0058,0.0058,0.0054,0.005,0.0043,0.0038,0.0031,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.0195,0.0585,0.073,0.078,0.08,0.0826,0.0842,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845]},{"fps":15,"origin":[[0,0,0.123,0,0,0],[0,0,0,1.5708,-0.1359,-3.1416],[0.28503,0,0,0,0,-1.7939],[-0.021984,-0.25075,0,1.5708,0,0],[0,0,0,-1.5708,0,0],[0.000088259,-0.091,0,1.5708,0,0]],"xyz":[[0.19857,0.12157,0.18386],[0.19857,0.12157,0.18386],[0.19857,0.12157,0.18386],[0.19857,0.12157,0.18386],[0.19857,0.12157,0.18386],[0.19857,0.12157,0.18386],[0.19857,0.12157,0.18386],[0.19915,0.11998,0.18537],[0.19898,0.11654,0.18503],[0.20224,0.11046,0.18282],[0.20498,0.10231,0.18234],[0.20789,0.09456,0.18306],[0.21189,0.08413,0.18467],[0.21725,0.07213,0.19239],[0.22079,0.06063,0.19554],[0.22545,0.04841,0.19938],[0.22979,0.0359,0.20284],[0.23349,0.02514,0.20472],[0.23778,0.01244,0.20847],[0.24165,0.00012,0.21314],[0.24288,-0.00831,0.2153],[0.24246,-0.01548,0.21521],[0.24184,-0.02262,0.21512],[0.24119,-0.02877,0.21514],[0.24018,-0.03626,0.21514],[0.2409,-0.04013,0.21718],[0.24489,-0.03598,0.22046],[0.2445,-0.03119,0.21885],[0.24656,-0.03961,0.22133],[0.2489,-0.04944,0.22319],[0.25422,-0.06195,0.22556],[0.26063,-0.07485,0.22757],[0.26571,-0.08397,0.22793],[0.26982,-0.09165,0.22733],[0.27075,-0.09679,0.22618],[0.26834,-0.10167,0.2229],[0.26498,-0.09971,0.21629],[0.26342,-0.09116,0.21015],[0.26322,-0.07968,0.20638],[0.26424,-0.06594,0.20371],[0.26487,-0.0522,0.20146],[0.26473,-0.04062,0.19932],[0.2656,-0.02706,0.19812],[0.26573,-0.01445,0.19698],[0.26611,-0.00472,0.19501],[0.2663,0.00857,0.19176],[0.26609,0.02237,0.18814],[0.26579,0.03407,0.18596],[0.26408,0.0447,0.18606],[0.26386,0.04603,0.18606],[0.26386,0.04603,0.18606],[0.26388,0.04572,0.18602],[0.26388,0.04572,0.18602],[0.26388,0.04572,0.18602],[0.26388,0.04572,0.18602],[0.26388,0.04572,0.18602],[0.26388,0.04572,0.18602],[0.26396,0.04627,0.1908],[0.2627,0.04797,0.18423],[0.26526,0.05017,0.17723],[0.26594,0.0524,0.16922],[0.26859,0.05328,0.16253],[0.26776,0.05316,0.15601],[0.26868,0.05322,0.15062],[0.26703,0.05294,0.14232],[0.26769,0.05246,0.1391],[0.26558,0.05358,0.13515],[0.2648,0.05441,0.13347],[0.26363,0.05482,0.13225],[0.26017,0.0556,0.12954],[0.25694,0.05447,0.12476],[0.25489,0.0544,0.12033],[0.25112,0.05434,0.11363],[0.24891,0.05506,0.10913],[0.24791,0.05515,0.10691],[0.24744,0.05524,0.10577],[0.24525,0.05581,0.1015],[0.24466,0.05562,0.09751],[0.24301,0.05433,0.09209],[0.24191,0.05444,0.08724],[0.24292,0.05392,0.08408],[0.24268,0.05451,0.07951],[0.24361,0.05484,0.07573],[0.24456,0.05529,0.07288],[0.24535,0.05593,0.06832],[0.24683,0.05734,0.06456],[0.24892,0.05819,0.06192],[0.25018,0.05935,0.05873],[0.25201,0.06035,0.05593],[0.2526,0.06115,0.05335],[0.25339,0.0625,0.0512],[0.25327,0.06331,0.04878],[0.25274,0.06364,0.04696],[0.25219,0.06374,0.04547],[0.25153,0.06414,0.04463],[0.25235,0.0638,0.04452],[0.25191,0.06404,0.04415],[0.25149,0.06394,0.04378],[0.25184,0.0639,0.0437],[0.25173,0.0643,0.04385],[0.25186,0.06464,0.04462],[0.25258,0.06475,0.04601],[0.2547,0.06534,0.05051],[0.25931,0.06489,0.05724],[0.2628,0.0634,0.06338],[0.26673,0.06169,0.073],[0.27237,0.0589,0.08558],[0.27671,0.05587,0.09739],[0.28136,0.05272,0.11095],[0.28689,0.0485,0.12595],[0.29062,0.04461,0.13743],[0.29612,0.04258,0.15084],[0.29823,0.04237,0.15427],[0.2961,0.04223,0.15221],[0.29664,0.04226,0.15264],[0.29744,0.0423,0.15329],[0.29796,0.04042,0.15239],[0.30336,0.03442,0.15408],[0.30626,0.02756,0.15453],[0.30868,0.02119,0.1538],[0.31434,0.01337,0.15414],[0.32056,0.0046,0.15398],[0.32795,-0.00447,0.15334],[0.3376,-0.01552,0.15357],[0.34766,-0.02668,0.15419],[0.35401,-0.03379,0.15117],[0.36147,-0.03845,0.14805],[0.36923,-0.04194,0.14526],[0.37431,-0.04248,0.14168],[0.37954,-0.04034,0.13527],[0.38542,-0.0365,0.13204],[0.38952,-0.03384,0.13051],[0.39451,-0.03111,0.13003],[0.39915,-0.02911,0.12894],[0.40133,-0.02817,0.12818],[0.40425,-0.0281,0.1269],[0.40566,-0.0277,0.12516],[0.40611,-0.02877,0.12216],[0.40509,-0.03132,0.11772],[0.40505,-0.03347,0.11448],[0.40415,-0.03484,0.11168],[0.40344,-0.03509,0.11088],[0.40369,-0.03575,0.11141],[0.40337,-0.03567,0.11114],[0.40358,-0.03638,0.11073],[0.40396,-0.03654,0.11047],[0.40443,-0.03659,0.10781],[0.40434,-0.03658,0.10559],[0.40576,-0.03678,0.10458],[0.40608,-0.037,0.10216],[0.40686,-0.03643,0.10089],[0.40779,-0.03686,0.09974],[0.40728,-0.03694,0.09856],[0.4097,-0.03673,0.10096],[0.40983,-0.037,0.1013],[0.41032,-0.03717,0.10345],[0.41195,-0.03675,0.10929],[0.41368,-0.03717,0.11484],[0.41545,-0.03755,0.12158],[0.41823,-0.03624,0.13353],[0.42078,-0.03496,0.14611],[0.42168,-0.03463,0.15829],[0.42332,-0.03257,0.17449],[0.42321,-0.0314,0.19204],[0.42262,-0.03031,0.20678],[0.42039,-0.02799,0.22442],[0.41592,-0.02676,0.23993],[0.40949,-0.02448,0.24885]],"joints":[[0.48381,0.973,-0.81708,0.0796,1.00747,0.06625],[0.48381,0.973,-0.81708,0.0796,1.00747,0.06625],[0.48381,0.973,-0.81708,0.0796,1.00747,0.06625],[0.48381,0.973,-0.81708,0.0796,1.00747,0.06625],[0.48381,0.973,-0.81708,0.0796,1.00747,0.06625],[0.48381,0.973,-0.81708,0.0796,1.00747,0.06625],[0.48381,0.973,-0.81708,0.0796,1.00747,0.06625],[0.47649,0.96868,-0.81915,0.0796,1.00981,0.06625],[0.47042,0.96384,-0.81713,0.07107,1.01538,0.06625],[0.45462,0.96981,-0.81537,0.05414,1.01538,0.05531],[0.43508,0.96827,-0.81505,0.03302,1.02049,0.04086],[0.41712,0.96391,-0.81505,0.01152,1.02231,0.03297],[0.3887,0.9608,-0.81905,-0.01264,1.02727,0.01696],[0.35751,0.94724,-0.83278,-0.04346,1.0318,0],[0.32924,0.9425,-0.83924,-0.07182,1.03714,-0.02494],[0.29822,0.94194,-0.84872,-0.10229,1.0394,-0.04859],[0.26698,0.94401,-0.85825,-0.1332,1.04156,-0.0758],[0.24201,0.95103,-0.86601,-0.15879,1.04322,-0.10072],[0.21075,0.95723,-0.87736,-0.19295,1.04322,-0.13292],[0.1797,0.95976,-0.88719,-0.22216,1.03899,-0.16383],[0.15149,0.95976,-0.89117,-0.23188,1.03676,-0.19139],[0.12041,0.95976,-0.89117,-0.22993,1.03676,-0.21052],[0.08943,0.95976,-0.89117,-0.22799,1.03676,-0.21036],[0.06421,0.95976,-0.89117,-0.22831,1.03676,-0.21036],[0.03309,0.95976,-0.89117,-0.22831,1.03676,-0.21036],[0.01686,0.96203,-0.89816,-0.22831,1.03676,-0.21501],[0.02213,0.96468,-0.90647,-0.21516,1.02494,-0.22523],[0.02686,0.96644,-0.90647,-0.19558,1.02835,-0.23916],[0.00309,0.97066,-0.91143,-0.2105,1.01946,-0.25513],[-0.02524,0.97721,-0.91459,-0.22707,1.00622,-0.27695],[-0.05625,0.99569,-0.92288,-0.25447,0.98445,-0.30622],[-0.08748,1.01716,-0.92902,-0.28377,0.95382,-0.33772],[-0.11257,1.03664,-0.93338,-0.29936,0.92909,-0.36221],[-0.14376,1.05142,-0.93338,-0.29707,0.90087,-0.39348],[-0.17481,1.05559,-0.92914,-0.27922,0.88115,-0.42071],[-0.20274,1.05559,-0.9197,-0.26515,0.87321,-0.43789],[-0.21612,1.05093,-0.90172,-0.23599,0.87087,-0.45714],[-0.20769,1.04584,-0.88619,-0.20204,0.87308,-0.46551],[-0.18424,1.03898,-0.87478,-0.1737,0.87579,-0.46855],[-0.15277,1.03416,-0.86711,-0.14355,0.87753,-0.46855],[-0.1221,1.03034,-0.86134,-0.112,0.88038,-0.46855],[-0.09585,1.0283,-0.85697,-0.08606,0.88495,-0.46117],[-0.06582,1.02798,-0.85488,-0.05431,0.88577,-0.45317],[-0.04013,1.02798,-0.85308,-0.02147,0.88764,-0.44563],[-0.0177,1.03292,-0.85148,0,0.88764,-0.43375],[0.0093,1.04226,-0.84916,0.03463,0.88764,-0.41617],[0.04032,1.05393,-0.84708,0.06613,0.88764,-0.39813],[0.0654,1.06362,-0.84708,0.09463,0.88764,-0.38193],[0.09322,1.06362,-0.84708,0.11329,0.88968,-0.37455],[0.09819,1.06362,-0.84708,0.11341,0.88968,-0.37455],[0.09819,1.06362,-0.84708,0.11341,0.88968,-0.37455],[0.09819,1.06362,-0.84708,0.11165,0.88968,-0.37455],[0.09819,1.06362,-0.84708,0.11165,0.88968,-0.37455],[0.09819,1.06362,-0.84708,0.11165,0.88968,-0.37455],[0.09819,1.06362,-0.84708,0.11165,0.88968,-0.37455],[0.09819,1.06362,-0.84708,0.11165,0.88968,-0.37455],[0.09819,1.06362,-0.84708,0.11165,0.88968,-0.37455],[0.10004,1.05373,-0.85366,0.11165,0.89228,-0.37455],[0.10444,1.06495,-0.84319,0.11551,0.89031,-0.37259],[0.10894,1.08921,-0.83711,0.12095,0.87629,-0.36556],[0.11123,1.11232,-0.8294,0.13057,0.86889,-0.36027],[0.11123,1.13507,-0.82271,0.13593,0.85251,-0.34861],[0.11123,1.15021,-0.81549,0.13593,0.85092,-0.3442],[0.10933,1.16228,-0.80481,0.14064,0.83561,-0.3353],[0.10933,1.17916,-0.79276,0.14064,0.83088,-0.32807],[0.10933,1.18569,-0.7854,0.13888,0.81914,-0.32292],[0.11441,1.1903,-0.77714,0.13888,0.81797,-0.31868],[0.11823,1.1903,-0.7707,0.13888,0.81256,-0.3147],[0.12043,1.18839,-0.76493,0.13888,0.81009,-0.30983],[0.12477,1.18478,-0.75459,0.13888,0.81228,-0.30419],[0.12477,1.18478,-0.73951,0.13497,0.80844,-0.30032],[0.12708,1.1892,-0.72829,0.13312,0.80303,-0.29589],[0.12936,1.196,-0.71201,0.13265,0.79851,-0.29128],[0.13399,1.2,-0.69906,0.13265,0.78999,-0.28463],[0.13556,1.2,-0.69016,0.13265,0.7822,-0.27733],[0.13764,1.2,-0.68557,0.13085,0.77765,-0.27438],[0.14174,1.2045,-0.67384,0.13085,0.77028,-0.27],[0.1439,1.21087,-0.66302,0.12849,0.75676,-0.26178],[0.1439,1.22012,-0.65071,0.12315,0.74615,-0.2578],[0.146,1.22971,-0.63949,0.12329,0.73306,-0.25377],[0.146,1.23859,-0.63256,0.12109,0.71684,-0.24789],[0.14987,1.25018,-0.62307,0.12109,0.70071,-0.24136],[0.15209,1.26234,-0.61624,0.12109,0.68302,-0.23639],[0.15455,1.27221,-0.61141,0.12109,0.66844,-0.23073],[0.15807,1.2887,-0.60575,0.12109,0.65118,-0.2256],[0.16425,1.30448,-0.60202,0.12109,0.63279,-0.2193],[0.16774,1.31727,-0.59978,0.12109,0.61507,-0.21738],[0.17287,1.33024,-0.59596,0.12109,0.598,-0.20972],[0.17694,1.34362,-0.59409,0.12109,0.58133,-0.20551],[0.18073,1.35296,-0.59024,0.12109,0.56837,-0.20071],[0.18563,1.3615,-0.58702,0.12292,0.55514,-0.19569],[0.18975,1.36863,-0.58228,0.12292,0.54433,-0.1894],[0.192,1.37275,-0.57781,0.12292,0.53739,-0.18504],[0.19363,1.37422,-0.57149,0.12292,0.52847,-0.1801],[0.19604,1.37422,-0.56723,0.12292,0.52377,-0.17303],[0.19593,1.37422,-0.56503,0.12034,0.51646,-0.16874],[0.19762,1.3724,-0.5607,0.12034,0.5115,-0.16436],[0.19981,1.37062,-0.55666,0.11598,0.50695,-0.15984],[0.19981,1.37028,-0.55482,0.11599,0.50239,-0.15741],[0.20164,1.36829,-0.55275,0.11599,0.49964,-0.15519],[0.20378,1.36413,-0.55098,0.11421,0.49702,-0.15083],[0.20378,1.35926,-0.55098,0.11421,0.49539,-0.15083],[0.20532,1.34479,-0.55299,0.11226,0.49337,-0.1461],[0.2031,1.32799,-0.55966,0.10573,0.48888,-0.1464],[0.19703,1.31165,-0.56563,0.10088,0.48888,-0.1464],[0.18914,1.28543,-0.57592,0.0968,0.49594,-0.15046],[0.17729,1.25414,-0.58962,0.09149,0.50023,-0.15633],[0.16719,1.22517,-0.60319,0.08208,0.50745,-0.1605],[0.15523,1.19489,-0.62059,0.07671,0.51643,-0.16834],[0.14121,1.16672,-0.64282,0.06718,0.52489,-0.17937],[0.12821,1.14724,-0.66214,0.06126,0.53501,-0.18806],[0.11994,1.13178,-0.687,0.05878,0.53931,-0.19539],[0.1186,1.12947,-0.69232,0.05878,0.53454,-0.19539],[0.1186,1.12947,-0.69056,0.05878,0.54423,-0.19539],[0.1186,1.12947,-0.69056,0.05878,0.54121,-0.19539],[0.1186,1.12947,-0.69056,0.05878,0.53664,-0.19539],[0.11404,1.13408,-0.69269,0.05374,0.5388,-0.19539],[0.09304,1.14408,-0.69906,0.05374,0.52299,-0.19986],[0.07409,1.15049,-0.70326,0.04299,0.51718,-0.20349],[0.05552,1.15981,-0.70763,0.03615,0.51381,-0.21214],[0.03232,1.17494,-0.7136,0.02974,0.49478,-0.21759],[0.00866,1.19604,-0.72492,0.01738,0.47995,-0.22853],[-0.01578,1.22314,-0.73927,0.00698,0.46242,-0.2366],[-0.04595,1.25555,-0.75787,0,0.43693,-0.25019],[-0.07519,1.28786,-0.77597,-0.00545,0.40616,-0.26292],[-0.0932,1.31743,-0.7876,-0.00805,0.38748,-0.27046],[-0.10596,1.35005,-0.80184,0,0.36737,-0.27897],[-0.11308,1.38172,-0.81606,0,0.34563,-0.28782],[-0.11299,1.40674,-0.82688,0,0.33516,-0.29267],[-0.10797,1.43805,-0.83697,0.01094,0.3247,-0.29473],[-0.09823,1.46283,-0.84916,0.02103,0.31372,-0.29704],[-0.09224,1.47829,-0.85792,0.03199,0.30617,-0.29704],[-0.0855,1.49421,-0.87034,0.04035,0.29917,-0.29704],[-0.08084,1.51043,-0.88132,0.04938,0.29142,-0.29524],[-0.07884,1.51891,-0.88747,0.05458,0.28945,-0.29335],[-0.07884,1.53079,-0.89492,0.06014,0.28494,-0.29149],[-0.07884,1.53959,-0.89968,0.06809,0.28494,-0.28709],[-0.08296,1.54865,-0.90141,0.07816,0.28494,-0.27756],[-0.09114,1.558,-0.90185,0.08556,0.29063,-0.26786],[-0.0981,1.56692,-0.90352,0.09753,0.29253,-0.25532],[-0.10296,1.57235,-0.90352,0.1039,0.29695,-0.2452],[-0.10514,1.57296,-0.90352,0.11095,0.30103,-0.23335],[-0.10725,1.57296,-0.90567,0.11359,0.30297,-0.22576],[-0.10725,1.57296,-0.90567,0.11359,0.30486,-0.22138],[-0.10903,1.57512,-0.90748,0.11359,0.30625,-0.21736],[-0.10903,1.57724,-0.90953,0.11158,0.3072,-0.21241],[-0.10903,1.58558,-0.91152,0.11158,0.3072,-0.20949],[-0.10903,1.59104,-0.91152,0.11158,0.3072,-0.20722],[-0.10903,1.59781,-0.91562,0.11158,0.30535,-0.20303],[-0.10903,1.60467,-0.91565,0.10973,0.30267,-0.19645],[-0.10706,1.61003,-0.9178,0.10795,0.30154,-0.19422],[-0.10706,1.61558,-0.92009,0.10383,0.29922,-0.19094],[-0.10706,1.61802,-0.92145,0.10034,0.30386,-0.19139],[-0.1053,1.61802,-0.92583,0.09845,0.29788,-0.19139],[-0.1053,1.61802,-0.92775,0.09381,0.3002,-0.18956],[-0.1053,1.61434,-0.93014,0.09156,0.30175,-0.18956],[-0.10345,1.60485,-0.93647,0.08828,0.30426,-0.19148],[-0.10345,1.59696,-0.94358,0.08406,0.30644,-0.19148],[-0.10345,1.58654,-0.95082,0.08084,0.30826,-0.19148],[-0.09954,1.56765,-0.96313,0.07908,0.31227,-0.19357],[-0.09613,1.54839,-0.97691,0.07908,0.31779,-0.19583],[-0.09517,1.52678,-0.98801,0.07716,0.32601,-0.19951],[-0.08995,1.50112,-1.00561,0.07472,0.33653,-0.20145],[-0.08774,1.47039,-1.02233,0.07472,0.35048,-0.20136],[-0.08584,1.44543,-1.03819,0.07472,0.36472,-0.20337],[-0.08158,1.4133,-1.05647,0.07472,0.38551,-0.20696],[-0.08093,1.38005,-1.07067,0.0769,0.41066,-0.20947],[-0.07803,1.34982,-1.07256,0.07878,0.4348,-0.20947]],"opening":[0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0808,0.0532,0.0361,0.0275,0.0214,0.0094,0.0042,0.0038,0.0035,0.0031,0.003,0.003,0.003,0.003,0.0028,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0142,0.0516,0.0714,0.0814,0.0837,0.0844,0.0846,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845]},{"fps":15,"origin":[[0,0,0.123,0,0,0],[0,0,0,1.5708,-0.1359,-3.1416],[0.28503,0,0,0,0,-1.7939],[-0.021984,-0.25075,0,1.5708,0,0],[0,0,0,-1.5708,0,0],[0.000088259,-0.091,0,1.5708,0,0]],"xyz":[[0.19888,0.12144,0.18439],[0.19888,0.12144,0.18439],[0.19888,0.12144,0.18439],[0.19888,0.12144,0.18439],[0.19888,0.12144,0.18439],[0.19888,0.12144,0.18439],[0.19888,0.12144,0.18439],[0.19775,0.11985,0.18811],[0.19697,0.1205,0.1894],[0.203,0.12456,0.19056],[0.21102,0.1289,0.19301],[0.21771,0.13134,0.19763],[0.22418,0.13307,0.20334],[0.23346,0.13523,0.21673],[0.23942,0.13604,0.22973],[0.24287,0.13743,0.23936],[0.24658,0.13932,0.25219],[0.2486,0.14251,0.26522],[0.24777,0.14531,0.27404],[0.24665,0.14785,0.28465],[0.24431,0.15092,0.29769],[0.24201,0.15409,0.3075],[0.23992,0.15616,0.31596],[0.24021,0.15708,0.32222],[0.24158,0.15808,0.32456],[0.24374,0.15793,0.32223],[0.24435,0.15809,0.30949],[0.24293,0.15772,0.28904],[0.24038,0.15855,0.26804],[0.23622,0.15734,0.25065],[0.23228,0.1562,0.23944],[0.22648,0.15418,0.22641],[0.22144,0.15254,0.21446],[0.21835,0.15138,0.20632],[0.21428,0.14826,0.19696],[0.20882,0.14527,0.18729],[0.20668,0.14411,0.18351],[0.20703,0.14428,0.18365],[0.20703,0.14428,0.18365],[0.20703,0.14428,0.18365],[0.20703,0.14428,0.18365],[0.20741,0.14189,0.18392],[0.20323,0.13713,0.18346],[0.20286,0.14005,0.17979],[0.20412,0.1408,0.1684],[0.20338,0.13923,0.16026],[0.20154,0.13715,0.14969],[0.19839,0.13405,0.14031],[0.19835,0.13159,0.13307],[0.19705,0.13022,0.12717],[0.19724,0.13014,0.12355],[0.19738,0.13011,0.121],[0.19776,0.13013,0.11658],[0.19808,0.13007,0.11055],[0.20048,0.13113,0.10841],[0.20068,0.12919,0.1027],[0.20286,0.12958,0.09907],[0.20341,0.12859,0.09503],[0.20601,0.12867,0.09308],[0.20778,0.12852,0.08991],[0.21016,0.12855,0.08704],[0.21288,0.12945,0.08461],[0.21538,0.12961,0.08142],[0.21842,0.13027,0.07872],[0.22105,0.13134,0.07541],[0.22352,0.13195,0.07097],[0.2243,0.13137,0.06537],[0.22589,0.13161,0.05974],[0.22663,0.13157,0.05646],[0.22723,0.13195,0.05334],[0.22681,0.13146,0.05037],[0.22799,0.1322,0.04919],[0.22792,0.13229,0.04826],[0.22882,0.13268,0.04787],[0.22855,0.13284,0.04646],[0.22913,0.13334,0.04594],[0.22905,0.13348,0.04488],[0.22886,0.13366,0.04353],[0.22844,0.13351,0.04247],[0.22825,0.13362,0.04177],[0.22719,0.13301,0.04041],[0.22706,0.13282,0.04005],[0.22737,0.13296,0.04109],[0.22791,0.13318,0.04179],[0.22758,0.1321,0.04243],[0.22731,0.13159,0.04417],[0.22697,0.13002,0.04608],[0.22664,0.12885,0.04828],[0.22644,0.12593,0.0522],[0.22679,0.12204,0.05793],[0.22735,0.11695,0.06324],[0.2292,0.11135,0.07181],[0.23152,0.10477,0.08089],[0.23213,0.09858,0.0885],[0.23437,0.0911,0.09887],[0.23723,0.08397,0.11038],[0.23894,0.08041,0.12081],[0.23738,0.07963,0.12801],[0.23691,0.08025,0.13296],[0.23728,0.08034,0.13359],[0.23698,0.07994,0.13342],[0.23715,0.07944,0.13342],[0.24087,0.07656,0.13766],[0.24259,0.07222,0.13778],[0.24542,0.06643,0.13823],[0.25038,0.06142,0.13865],[0.25745,0.0548,0.1392],[0.26614,0.04757,0.13911],[0.27531,0.04167,0.13966],[0.28555,0.03456,0.14046],[0.29535,0.02883,0.14107],[0.30414,0.02544,0.14252],[0.31329,0.02253,0.144],[0.32351,0.02102,0.14586],[0.32904,0.02139,0.14618],[0.3374,0.02265,0.14653],[0.3468,0.02373,0.14691],[0.35413,0.02529,0.14593],[0.36043,0.02488,0.14398],[0.36489,0.02483,0.14137],[0.36973,0.02592,0.14032],[0.37393,0.02521,0.13589],[0.37621,0.02478,0.13128],[0.37821,0.02311,0.12864],[0.38177,0.02088,0.12769],[0.38388,0.01978,0.1248],[0.3863,0.0194,0.12375],[0.38997,0.01994,0.12182],[0.39254,0.01962,0.11969],[0.39444,0.02029,0.1181],[0.39707,0.02069,0.11554],[0.39886,0.02217,0.11282],[0.39986,0.0233,0.1105],[0.40106,0.02396,0.1097],[0.40168,0.02398,0.10901],[0.40265,0.02404,0.1104],[0.40222,0.02408,0.11089],[0.40248,0.02339,0.11186],[0.40262,0.0224,0.113],[0.40245,0.02244,0.11445],[0.40353,0.02251,0.11919],[0.40479,0.02289,0.12688],[0.40548,0.02407,0.13671],[0.40575,0.02634,0.15162],[0.40448,0.02874,0.16526],[0.40233,0.03363,0.18144],[0.39656,0.03685,0.19416],[0.39136,0.04346,0.20647],[0.38214,0.0519,0.21734],[0.37176,0.06264,0.22743]],"joints":[[0.48292,0.97245,-0.81816,0.07933,1.00735,0.06639],[0.48292,0.97245,-0.81816,0.07933,1.00735,0.06639],[0.48292,0.97245,-0.81816,0.07933,1.00735,0.06639],[0.48292,0.97245,-0.81816,0.07933,1.00735,0.06639],[0.48292,0.97245,-0.81816,0.07933,1.00735,0.06639],[0.48292,0.97245,-0.81816,0.07933,1.00735,0.06639],[0.48292,0.97245,-0.81816,0.07933,1.00735,0.06639],[0.47867,0.95981,-0.82338,0.07933,1.01737,0.06639],[0.48087,0.95436,-0.82338,0.08156,1.01737,0.06639],[0.48342,0.97552,-0.83418,0.08364,0.99803,0.06011],[0.48342,1.00149,-0.85167,0.08538,0.97745,0.0515],[0.48342,1.01395,-0.86771,0.08126,0.96121,0.04421],[0.48131,1.02442,-0.88673,0.07685,0.9497,0.03555],[0.47712,1.0272,-0.91811,0.07102,0.93127,0.01726],[0.47295,1.02536,-0.94916,0.06646,0.92696,0],[0.47295,1.02536,-0.97391,0.06458,0.92696,0],[0.47295,1.02383,-1.00531,0.06458,0.92696,-0.01936],[0.47775,1.0232,-1.03945,0.06732,0.9322,-0.02894],[0.48553,1.0214,-1.06462,0.07018,0.944,-0.03903],[0.49166,1.01915,-1.09533,0.07486,0.95962,-0.04782],[0.50159,1.01154,-1.12734,0.07931,0.97279,-0.05641],[0.5111,1.00924,-1.15532,0.08477,0.98644,-0.06128],[0.51749,1.0113,-1.18627,0.08885,1.00758,-0.06585],[0.51899,1.02137,-1.21777,0.08885,1.0288,-0.06809],[0.51899,1.03673,-1.24245,0.08885,1.04762,-0.06809],[0.51227,1.05615,-1.25906,0.09158,1.06823,-0.0655],[0.50807,1.08135,-1.25479,0.09571,1.09029,-0.06353],[0.50553,1.10652,-1.23103,0.1002,1.1093,-0.05758],[0.5037,1.13309,-1.19618,0.11182,1.12483,-0.05302],[0.50208,1.14958,-1.16518,0.11805,1.13666,-0.04815],[0.50176,1.15586,-1.14015,0.12261,1.14157,-0.04578],[0.5,1.15867,-1.10622,0.12968,1.14572,-0.03986],[0.5,1.16272,-1.07458,0.13443,1.14572,-0.03814],[0.5,1.16375,-1.04975,0.13711,1.13949,-0.0344],[0.49719,1.16117,-1.02156,0.13711,1.13649,-0.03299],[0.49716,1.15984,-0.98866,0.13711,1.13392,-0.03299],[0.49716,1.15984,-0.97717,0.13711,1.13392,-0.03299],[0.49716,1.15984,-0.97717,0.13711,1.13211,-0.03299],[0.49716,1.15984,-0.97717,0.13711,1.13211,-0.03299],[0.49716,1.15984,-0.97717,0.13711,1.13211,-0.03299],[0.49716,1.15984,-0.97717,0.13711,1.13211,-0.03299],[0.49232,1.15455,-0.9744,0.13186,1.13211,-0.03299],[0.48972,1.14117,-0.96758,0.12308,1.14951,-0.0303],[0.49644,1.1511,-0.96119,0.12901,1.14014,-0.0303],[0.49904,1.18087,-0.9451,0.12716,1.12338,-0.0303],[0.49904,1.19798,-0.93211,0.12238,1.11895,-0.03409],[0.49904,1.21567,-0.91026,0.11832,1.10886,-0.03836],[0.49904,1.22842,-0.88898,0.11254,1.10451,-0.04531],[0.49904,1.23814,-0.87036,0.10276,1.08802,-0.04981],[0.49904,1.24426,-0.85331,0.10055,1.07531,-0.05215],[0.49904,1.24868,-0.84228,0.10055,1.06102,-0.05882],[0.49904,1.25299,-0.83561,0.10055,1.05212,-0.06119],[0.49904,1.2622,-0.82568,0.10055,1.03769,-0.06397],[0.49904,1.27643,-0.81383,0.10055,1.02053,-0.06828],[0.49904,1.28306,-0.80926,0.10055,1.00233,-0.06828],[0.49513,1.29589,-0.7983,0.09678,0.99018,-0.07245],[0.49304,1.3054,-0.79051,0.09709,0.96939,-0.07468],[0.48901,1.31394,-0.78142,0.09709,0.95606,-0.07704],[0.48688,1.3198,-0.7773,0.09709,0.94031,-0.08243],[0.48072,1.3298,-0.77224,0.09887,0.92448,-0.08444],[0.47726,1.33949,-0.76798,0.09887,0.90769,-0.08707],[0.47377,1.34999,-0.76582,0.10263,0.8905,-0.08954],[0.46962,1.36143,-0.76184,0.10437,0.87273,-0.09172],[0.4659,1.37485,-0.76184,0.10669,0.85703,-0.0944],[0.46319,1.38895,-0.75979,0.11128,0.83875,-0.09728],[0.46106,1.40705,-0.75766,0.11308,0.82057,-0.10437],[0.45639,1.42473,-0.75119,0.1169,0.80491,-0.10704],[0.45473,1.44552,-0.74756,0.11866,0.78697,-0.11226],[0.45263,1.4574,-0.74529,0.12099,0.77735,-0.11407],[0.45267,1.46718,-0.74112,0.12308,0.7647,-0.11713],[0.45068,1.47536,-0.73667,0.12566,0.75796,-0.12151],[0.45071,1.47922,-0.73423,0.12807,0.74667,-0.12428],[0.45071,1.48121,-0.73189,0.12942,0.74241,-0.12673],[0.45071,1.48226,-0.7303,0.13022,0.73515,-0.12872],[0.45071,1.4862,-0.72808,0.13251,0.7311,-0.13127],[0.45071,1.48753,-0.72627,0.13483,0.7245,-0.1336],[0.45071,1.49034,-0.72431,0.13655,0.72045,-0.13566],[0.45071,1.49432,-0.72232,0.13888,0.71641,-0.13828],[0.45071,1.49681,-0.72033,0.13954,0.71426,-0.13828],[0.45071,1.49798,-0.71813,0.14128,0.71087,-0.1397],[0.45071,1.49929,-0.71361,0.14109,0.70848,-0.14036],[0.44888,1.49929,-0.71166,0.14394,0.70642,-0.14203],[0.44888,1.49531,-0.71166,0.14394,0.70637,-0.14249],[0.44888,1.4929,-0.71166,0.14394,0.70464,-0.14249],[0.44677,1.48812,-0.70962,0.14179,0.70654,-0.14249],[0.44522,1.47936,-0.7077,0.14179,0.7088,-0.14423],[0.43989,1.46924,-0.70553,0.14179,0.7137,-0.14423],[0.43595,1.45822,-0.70361,0.14179,0.71833,-0.14423],[0.42504,1.43951,-0.7016,0.14179,0.72859,-0.14423],[0.41155,1.41457,-0.7016,0.13809,0.743,-0.14423],[0.39582,1.39073,-0.7016,0.13024,0.75749,-0.14875],[0.37753,1.35851,-0.7071,0.1199,0.777,-0.15109],[0.35657,1.32535,-0.71377,0.10732,0.79613,-0.15787],[0.33894,1.29666,-0.71997,0.0955,0.81819,-0.16568],[0.31639,1.26418,-0.73342,0.08058,0.84409,-0.17525],[0.29433,1.23173,-0.75016,0.06671,0.86814,-0.18652],[0.28192,1.20285,-0.76445,0.06133,0.88574,-0.19448],[0.2822,1.17171,-0.76445,0.05871,0.8935,-0.19448],[0.2822,1.15183,-0.76445,0.06281,0.89418,-0.19448],[0.2822,1.14996,-0.76445,0.06281,0.8923,-0.19448],[0.2822,1.14996,-0.76445,0.06103,0.89418,-0.19448],[0.28011,1.14996,-0.76445,0.06103,0.89418,-0.19448],[0.26899,1.14553,-0.77362,0.05548,0.89242,-0.19448],[0.25749,1.14553,-0.77369,0.04571,0.89033,-0.19984],[0.24014,1.14942,-0.77821,0.03492,0.89038,-0.2045],[0.22516,1.15728,-0.78271,0.02269,0.87924,-0.21276],[0.20375,1.17134,-0.79154,0.00908,0.86511,-0.22513],[0.18082,1.19311,-0.80367,-0.00628,0.84753,-0.23396],[0.16172,1.21468,-0.81697,-0.01918,0.82702,-0.24463],[0.13802,1.23967,-0.83402,-0.03091,0.80631,-0.25855],[0.1165,1.265,-0.85149,-0.03545,0.78632,-0.27112],[0.1027,1.28554,-0.86818,-0.03726,0.76821,-0.2814],[0.09015,1.30837,-0.88778,-0.03726,0.75178,-0.29117],[0.08104,1.33324,-0.90984,-0.03454,0.73274,-0.3024],[0.07718,1.34844,-0.92501,-0.02663,0.72794,-0.31398],[0.07512,1.37521,-0.94515,-0.01843,0.71344,-0.32456],[0.07278,1.40279,-0.96845,-0.01063,0.69955,-0.33313],[0.07128,1.42798,-0.98745,0,0.69003,-0.341],[0.06891,1.45321,-1.00603,0,0.68588,-0.34835],[0.06793,1.47365,-1.01828,0,0.68181,-0.35315],[0.0662,1.49154,-1.03269,0.00986,0.67815,-0.35823],[0.06159,1.51514,-1.04372,0.01513,0.67398,-0.36678],[0.05904,1.53437,-1.05118,0.01791,0.67398,-0.37128],[0.05433,1.54734,-1.0577,0.01791,0.67406,-0.37654],[0.04803,1.56015,-1.06842,0.01791,0.67209,-0.38296],[0.04417,1.57416,-1.07558,0.01986,0.67209,-0.38755],[0.04208,1.58444,-1.08404,0.02215,0.67209,-0.39287],[0.04217,1.59945,-1.09395,0.02473,0.66762,-0.39832],[0.04032,1.61293,-1.10322,0.02691,0.6679,-0.40284],[0.04032,1.62235,-1.10877,0.03124,0.66598,-0.40513],[0.04032,1.63621,-1.11664,0.03337,0.66366,-0.40783],[0.04227,1.6489,-1.12347,0.03786,0.66366,-0.40986],[0.04426,1.65812,-1.12748,0.03993,0.66366,-0.41167],[0.04426,1.66482,-1.1338,0.0441,0.66628,-0.41167],[0.04426,1.66911,-1.13745,0.044,0.66816,-0.41497],[0.04426,1.66911,-1.14214,0.044,0.67012,-0.41652],[0.04426,1.66911,-1.14574,0.044,0.67731,-0.41918],[0.04243,1.66911,-1.15015,0.044,0.68251,-0.42237],[0.04074,1.66733,-1.15221,0.04171,0.68508,-0.42464],[0.04074,1.66525,-1.15577,0.04171,0.69103,-0.42651],[0.04074,1.65796,-1.16223,0.04171,0.69497,-0.42651],[0.04074,1.64541,-1.17194,0.04362,0.70206,-0.42843],[0.04273,1.62689,-1.1808,0.04555,0.70949,-0.43022],[0.04667,1.60047,-1.19813,0.04892,0.72744,-0.43022],[0.0511,1.57308,-1.21012,0.05239,0.74341,-0.43022],[0.05866,1.54249,-1.22759,0.06355,0.76615,-0.42837],[0.06442,1.51039,-1.23653,0.0695,0.79465,-0.42329],[0.07676,1.48206,-1.24739,0.08044,0.81943,-0.41596],[0.09229,1.44843,-1.25217,0.09648,0.85284,-0.40609],[0.11278,1.41393,-1.25369,0.11664,0.88375,-0.39142]],"opening":[0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0844,0.0813,0.0672,0.0512,0.0408,0.0314,0.0157,0.0069,0.0057,0.0054,0.0053,0.0047,0.0043,0.0038,0.0032,0.003,0.003,0.0029,0.0028,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0051,0.0211,0.0306,0.0372,0.0466,0.0495,0.0536,0.0581,0.0647,0.0736,0.0777,0.0802,0.0835,0.0844,0.0846,0.0845,0.0845]},{"fps":15,"origin":[[0,0,0.123,0,0,0],[0,0,0,1.5708,-0.1359,-3.1416],[0.28503,0,0,0,0,-1.7939],[-0.021984,-0.25075,0,1.5708,0,0],[0,0,0,-1.5708,0,0],[0.000088259,-0.091,0,1.5708,0,0]],"xyz":[[0.19901,0.12145,0.18439],[0.19901,0.12145,0.18439],[0.19901,0.12145,0.18439],[0.19901,0.12145,0.18439],[0.19901,0.12145,0.18439],[0.19901,0.12145,0.18439],[0.19901,0.12145,0.18439],[0.19655,0.11958,0.18466],[0.198,0.12107,0.18497],[0.2009,0.12277,0.17985],[0.20403,0.12522,0.17568],[0.20545,0.12741,0.17083],[0.20755,0.12955,0.16303],[0.21047,0.13254,0.15682],[0.21194,0.13577,0.14997],[0.21474,0.13836,0.14346],[0.21663,0.13929,0.13604],[0.21663,0.13909,0.13002],[0.21658,0.13828,0.1223],[0.2158,0.13711,0.11553],[0.21574,0.13623,0.10832],[0.21468,0.13593,0.10227],[0.21458,0.13556,0.09612],[0.21417,0.13505,0.08945],[0.21511,0.13543,0.08534],[0.21622,0.13529,0.08081],[0.21753,0.13542,0.07731],[0.21883,0.13557,0.07365],[0.22193,0.13644,0.07015],[0.22262,0.13572,0.0649],[0.22533,0.13646,0.06183],[0.22729,0.13637,0.0572],[0.22959,0.13718,0.05428],[0.23163,0.13746,0.05042],[0.23322,0.13794,0.048],[0.23429,0.13855,0.04568],[0.23517,0.13907,0.04474],[0.23615,0.13965,0.04402],[0.23709,0.13998,0.04385],[0.2378,0.14048,0.04357],[0.23709,0.14011,0.04295],[0.23736,0.14042,0.04262],[0.237,0.14022,0.04214],[0.23841,0.13979,0.0424],[0.2373,0.13951,0.0417],[0.237,0.1393,0.04127],[0.23723,0.13969,0.04197],[0.23808,0.13957,0.04307],[0.23899,0.13999,0.04628],[0.24145,0.14039,0.05048],[0.24593,0.14137,0.05703],[0.25134,0.14279,0.06576],[0.25839,0.14495,0.07493],[0.26445,0.14624,0.08261],[0.27129,0.14983,0.09215],[0.28001,0.15662,0.10655],[0.28555,0.16488,0.11795],[0.29119,0.17512,0.12912],[0.29599,0.18647,0.1377],[0.299,0.19655,0.14435],[0.30275,0.20647,0.15112],[0.30624,0.21782,0.15758],[0.30783,0.22938,0.1606],[0.30811,0.23614,0.1644],[0.31438,0.24026,0.1767],[0.32072,0.24392,0.18821],[0.32561,0.24745,0.20052],[0.33031,0.25062,0.2116],[0.33539,0.25368,0.22431],[0.33831,0.25558,0.23239],[0.33851,0.25571,0.23297],[0.33893,0.25818,0.23223],[0.34335,0.25924,0.23675],[0.34024,0.2595,0.23361],[0.33874,0.2617,0.22513],[0.33949,0.26565,0.22497],[0.34431,0.27313,0.23012],[0.34617,0.28082,0.22872],[0.35084,0.28747,0.22613],[0.35589,0.28989,0.22541],[0.35531,0.28685,0.22179],[0.35262,0.2816,0.21996],[0.35076,0.27479,0.22123],[0.34629,0.26552,0.21767],[0.33957,0.252,0.21304],[0.33258,0.24241,0.21227],[0.32644,0.23482,0.21247],[0.31975,0.22285,0.21022],[0.31479,0.21069,0.21008],[0.31084,0.20395,0.21171],[0.3081,0.20144,0.21376],[0.3081,0.20144,0.21376],[0.3081,0.20144,0.21376],[0.3081,0.20144,0.21376],[0.3081,0.20144,0.21376],[0.3081,0.20144,0.21376],[0.30775,0.20124,0.21376],[0.30587,0.19799,0.21552],[0.30836,0.19315,0.21383],[0.30835,0.18555,0.20675],[0.3094,0.17542,0.20457],[0.31023,0.1661,0.20259],[0.30964,0.15167,0.19879],[0.31236,0.13853,0.19967],[0.31592,0.12755,0.20159],[0.32105,0.11695,0.202],[0.32743,0.10987,0.20435],[0.33194,0.10528,0.20607],[0.33838,0.10173,0.20717],[0.34394,0.09885,0.20794],[0.35213,0.09504,0.20909],[0.3605,0.09084,0.20729],[0.36611,0.08552,0.20434],[0.37106,0.07899,0.20088],[0.37273,0.07095,0.19682],[0.37457,0.06132,0.19317],[0.37509,0.05482,0.1894],[0.37559,0.04685,0.18407],[0.37699,0.03993,0.17963],[0.37848,0.03272,0.17451],[0.38049,0.02623,0.17002],[0.38374,0.02102,0.16685],[0.3872,0.01813,0.1659],[0.3899,0.01706,0.1608],[0.39247,0.01692,0.15527],[0.39312,0.01543,0.15112],[0.39434,0.01448,0.14688],[0.39591,0.01578,0.14381],[0.39646,0.01585,0.14133],[0.39639,0.01607,0.13746],[0.39726,0.01593,0.1371],[0.39734,0.01528,0.13623],[0.39766,0.01592,0.13423],[0.39881,0.01641,0.13206],[0.39923,0.01696,0.1292],[0.40042,0.01752,0.12701],[0.40183,0.018,0.12481],[0.40302,0.0183,0.12278],[0.40499,0.01932,0.12223],[0.40497,0.01977,0.11877],[0.40527,0.02101,0.11729],[0.40517,0.02118,0.11602],[0.40466,0.02146,0.11392],[0.40454,0.02171,0.11298],[0.40442,0.02242,0.11263],[0.4044,0.02262,0.11171],[0.40387,0.02313,0.1111],[0.40387,0.02312,0.1111],[0.40387,0.02341,0.11112],[0.40414,0.0234,0.11129],[0.40403,0.02336,0.11281],[0.40345,0.02322,0.1151],[0.40352,0.0225,0.11681],[0.4036,0.02254,0.11775],[0.40493,0.02208,0.12206],[0.40639,0.0221,0.12907],[0.40706,0.02146,0.13599],[0.40993,0.02186,0.15227],[0.41331,0.02231,0.17421],[0.41469,0.02306,0.19343],[0.41547,0.02473,0.2158],[0.4158,0.02864,0.23626],[0.41343,0.03701,0.2601],[0.40801,0.04817,0.28353],[0.40222,0.05921,0.30415]],"joints":[[0.48304,0.97281,-0.8183,0.07894,1.00697,0.06618],[0.48304,0.97281,-0.8183,0.07894,1.00697,0.06618],[0.48304,0.97281,-0.8183,0.07894,1.00697,0.06618],[0.48304,0.97281,-0.8183,0.07894,1.00697,0.06618],[0.48304,0.97281,-0.8183,0.07894,1.00697,0.06618],[0.48304,0.97281,-0.8183,0.07894,1.00697,0.06618],[0.48304,0.97281,-0.8183,0.07894,1.00697,0.06618],[0.47857,0.96382,-0.81647,0.08104,1.01807,0.06782],[0.47857,0.96686,-0.81647,0.08489,1.00913,0.06843],[0.47857,0.99103,-0.81434,0.08646,0.99742,0.06843],[0.47857,1.01089,-0.8103,0.0914,0.97937,0.06648],[0.48073,1.02931,-0.80543,0.09629,0.96747,0.06648],[0.48253,1.05795,-0.79842,0.09999,0.95197,0.06266],[0.4844,1.0834,-0.79219,0.10624,0.93009,0.06119],[0.48845,1.11038,-0.78713,0.11397,0.91436,0.06119],[0.49058,1.13698,-0.78189,0.11835,0.89326,0.05859],[0.49058,1.1627,-0.77508,0.11957,0.87724,0.05625],[0.49058,1.17778,-0.76583,0.11957,0.86636,0.05217],[0.48869,1.1978,-0.75505,0.11957,0.85491,0.05032],[0.48679,1.21229,-0.743,0.11957,0.84467,0.0491],[0.48463,1.23047,-0.73152,0.11987,0.83053,0.04669],[0.48513,1.2455,-0.72196,0.1217,0.82079,0.04473],[0.48513,1.2606,-0.71079,0.1217,0.80489,0.04473],[0.48257,1.2788,-0.70061,0.12584,0.7909,0.04473],[0.48257,1.29154,-0.69398,0.1273,0.77451,0.04299],[0.48007,1.30572,-0.68714,0.12954,0.75784,0.04089],[0.47934,1.31825,-0.68302,0.12954,0.74353,0.03883],[0.47766,1.33153,-0.67893,0.13135,0.72909,0.03883],[0.47698,1.34734,-0.6767,0.13135,0.70902,0.03697],[0.47449,1.36607,-0.67227,0.13135,0.69468,0.03398],[0.47291,1.38033,-0.67042,0.13327,0.67546,0.03316],[0.47065,1.39991,-0.66898,0.13327,0.65977,0.02918],[0.46993,1.41379,-0.66809,0.13523,0.64312,0.0271],[0.4682,1.43031,-0.66651,0.13676,0.62645,0.02525],[0.4682,1.4418,-0.66651,0.13676,0.61504,0.02255],[0.4682,1.45248,-0.66651,0.13909,0.60579,0.02255],[0.4682,1.45738,-0.66651,0.14095,0.59949,0.02037],[0.4682,1.46156,-0.66651,0.14289,0.5928,0.01833],[0.4682,1.4633,-0.66651,0.14294,0.58763,0.01621],[0.4682,1.4654,-0.66651,0.145,0.58303,0.01438],[0.4682,1.4654,-0.66405,0.145,0.58256,0.01438],[0.4682,1.46719,-0.66405,0.14682,0.58022,0.0119],[0.46747,1.46719,-0.66178,0.1487,0.57849,0.0119],[0.4656,1.46719,-0.66178,0.14567,0.57355,0.00986],[0.4656,1.46719,-0.6593,0.14746,0.57463,0.00986],[0.4656,1.46719,-0.65733,0.14746,0.57292,0.00785],[0.4656,1.46494,-0.65733,0.14963,0.57219,0.00785],[0.46307,1.4614,-0.65733,0.15176,0.57053,0.00785],[0.4608,1.45002,-0.65733,0.1567,0.57053,0.00785],[0.45598,1.43902,-0.66124,0.16167,0.57053,0.00785],[0.45103,1.42456,-0.6694,0.16478,0.56852,0.00785],[0.44668,1.40668,-0.68174,0.16623,0.56852,0.006],[0.44246,1.39382,-0.69839,0.16863,0.56426,0],[0.43797,1.38469,-0.71354,0.16863,0.56161,0],[0.43787,1.37691,-0.73569,0.1719,0.56161,0],[0.4445,1.36569,-0.7654,0.17717,0.55283,0],[0.45597,1.36167,-0.79327,0.18902,0.55053,0],[0.47255,1.36357,-0.82381,0.20054,0.54414,0],[0.49183,1.37466,-0.85519,0.21314,0.53809,0],[0.50969,1.38481,-0.88071,0.22447,0.53362,0],[0.52646,1.39843,-0.91085,0.23154,0.53161,0.006],[0.545,1.41564,-0.94323,0.24257,0.5292,0.0125],[0.5658,1.43833,-0.97433,0.25096,0.53267,0.01754],[0.57749,1.4496,-1.00089,0.2534,0.5483,0.02307],[0.57749,1.4496,-1.0329,0.2534,0.54884,0.02307],[0.57749,1.4496,-1.05917,0.2534,0.54072,0.02307],[0.57749,1.4496,-1.08909,0.2534,0.54428,0.02307],[0.57749,1.4496,-1.12007,0.2534,0.54857,0.02307],[0.57749,1.4496,-1.14919,0.2534,0.54416,0.02307],[0.57749,1.4496,-1.16859,0.2534,0.54416,0.02307],[0.57749,1.4496,-1.16998,0.2534,0.54416,0.02307],[0.5842,1.45669,-1.17536,0.24518,0.54269,0.02578],[0.58421,1.46178,-1.18773,0.23572,0.53194,0.02866],[0.59025,1.45944,-1.1801,0.22818,0.53643,0.0374],[0.59786,1.47381,-1.17672,0.2212,0.54102,0.04581],[0.60491,1.48318,-1.18422,0.2212,0.53648,0.05056],[0.61488,1.49723,-1.20032,0.22321,0.50922,0.05941],[0.6275,1.51824,-1.21541,0.22321,0.49998,0.06688],[0.63446,1.54563,-1.2339,0.22321,0.48848,0.07611],[0.63385,1.56081,-1.24182,0.22321,0.47143,0.08442],[0.62966,1.56081,-1.23794,0.21646,0.48244,0.08685],[0.6243,1.54826,-1.22491,0.20949,0.49388,0.09318],[0.61525,1.52905,-1.21054,0.20288,0.5011,0.0979],[0.60462,1.50913,-1.19033,0.1916,0.5236,0.10444],[0.58922,1.47822,-1.15883,0.17565,0.55227,0.10381],[0.58025,1.44594,-1.1319,0.16698,0.57163,0.105],[0.57325,1.4175,-1.11061,0.16146,0.58821,0.10645],[0.56044,1.3849,-1.08312,0.14458,0.61226,0.10922],[0.54643,1.35413,-1.05666,0.1312,0.62795,0.1098],[0.53505,1.32425,-1.03905,0.12622,0.63537,0.11231],[0.53299,1.30678,-1.02814,0.12622,0.63537,0.11647],[0.53299,1.30678,-1.02814,0.12622,0.63537,0.11647],[0.53299,1.30678,-1.02814,0.12622,0.63537,0.11647],[0.53299,1.30678,-1.02814,0.12622,0.63537,0.11647],[0.53299,1.30678,-1.02814,0.12622,0.63537,0.11647],[0.53299,1.30678,-1.02814,0.12622,0.63537,0.11647],[0.53299,1.30678,-1.02814,0.12622,0.63537,0.11647],[0.52845,1.29282,-1.02357,0.12327,0.64486,0.11744],[0.5167,1.29331,-1.01941,0.11491,0.64291,0.11744],[0.50238,1.29524,-1.00805,0.10273,0.65384,0.11526],[0.48255,1.28615,-0.99686,0.0905,0.65932,0.11291],[0.46134,1.27748,-0.98718,0.07589,0.66642,0.10379],[0.43211,1.26449,-0.97313,0.0562,0.68434,0.09622],[0.40113,1.25212,-0.96621,0.03862,0.68813,0.08315],[0.37397,1.24428,-0.96447,0.02302,0.68813,0.07348],[0.34442,1.24664,-0.96693,0.01168,0.68623,0.05978],[0.32074,1.25224,-0.97375,0.0073,0.67546,0.04606],[0.30711,1.25671,-0.97876,0,0.66673,0.03805],[0.29203,1.27083,-0.99032,0,0.65708,0.02447],[0.27986,1.28324,-0.99967,0,0.64753,0.014],[0.2636,1.30273,-1.01531,0,0.63492,0],[0.24684,1.32762,-1.02835,0,0.62101,-0.01398],[0.22948,1.34743,-1.03809,0,0.61743,-0.02724],[0.21256,1.36394,-1.04226,-0.00819,0.61013,-0.04096],[0.19169,1.37314,-1.04226,-0.01044,0.6139,-0.05365],[0.16921,1.3819,-1.04046,-0.01299,0.61359,-0.07212],[0.15205,1.38766,-1.03821,-0.01522,0.61615,-0.08538],[0.13003,1.39673,-1.03418,-0.01707,0.61835,-0.0999],[0.11207,1.40754,-1.03259,-0.01888,0.6165,-0.11795],[0.09271,1.42003,-1.03036,-0.01888,0.61298,-0.13184],[0.07524,1.43351,-1.03036,-0.01888,0.60832,-0.14884],[0.061,1.44735,-1.03234,-0.01888,0.59832,-0.16364],[0.05206,1.4585,-1.03854,-0.01623,0.59095,-0.17708],[0.04765,1.47637,-1.04064,-0.01227,0.58311,-0.19227],[0.04353,1.49158,-1.04112,0,0.57578,-0.20246],[0.03924,1.5054,-1.04112,0,0.5718,-0.21188],[0.0367,1.51772,-1.04112,0,0.56714,-0.22558],[0.0367,1.52795,-1.04112,0.01025,0.55967,-0.2362],[0.03508,1.53498,-1.04112,0.01614,0.55746,-0.24681],[0.0344,1.54343,-1.0391,0.02021,0.55568,-0.25279],[0.03285,1.5458,-1.0391,0.02419,0.55126,-0.2625],[0.03065,1.54802,-1.0391,0.02604,0.55117,-0.27063],[0.03065,1.55273,-1.03725,0.03157,0.54704,-0.27798],[0.03065,1.56003,-1.03725,0.03573,0.5413,-0.28588],[0.03065,1.56786,-1.03725,0.04047,0.53932,-0.29212],[0.03065,1.57615,-1.03915,0.04519,0.53601,-0.29699],[0.03065,1.58485,-1.04119,0.04936,0.53168,-0.30363],[0.03065,1.59272,-1.04313,0.05198,0.52829,-0.30734],[0.03252,1.59825,-1.04519,0.05449,0.52074,-0.31264],[0.03252,1.60684,-1.04519,0.05845,0.52074,-0.31475],[0.03438,1.61113,-1.04519,0.06283,0.51885,-0.31922],[0.03438,1.6134,-1.04339,0.06465,0.51655,-0.32145],[0.03438,1.61717,-1.04172,0.06733,0.51655,-0.32685],[0.03438,1.61923,-1.04139,0.06957,0.51655,-0.32948],[0.03622,1.61923,-1.03962,0.06957,0.51428,-0.33336],[0.03622,1.62153,-1.03962,0.07144,0.51428,-0.33627],[0.03751,1.62153,-1.03789,0.07144,0.51428,-0.33819],[0.03751,1.62153,-1.03789,0.07144,0.51428,-0.34247],[0.03751,1.62153,-1.03789,0.07404,0.51428,-0.345],[0.03751,1.62153,-1.03789,0.07404,0.51283,-0.34783],[0.03751,1.61754,-1.03789,0.07404,0.51283,-0.34783],[0.03751,1.61087,-1.03789,0.07208,0.51698,-0.35296],[0.03573,1.60663,-1.03789,0.07208,0.51698,-0.35516],[0.03573,1.60516,-1.03968,0.07208,0.51929,-0.3573],[0.03382,1.59746,-1.04409,0.07386,0.51972,-0.3595],[0.03382,1.58666,-1.05105,0.07386,0.52163,-0.36065],[0.03199,1.57399,-1.05804,0.07386,0.52781,-0.36338],[0.03199,1.54832,-1.07603,0.07563,0.53487,-0.3662],[0.03199,1.51545,-1.10031,0.07768,0.54168,-0.3662],[0.03199,1.48756,-1.12488,0.0818,0.5558,-0.3662],[0.03389,1.45634,-1.15375,0.08688,0.57095,-0.3662],[0.04112,1.43059,-1.18197,0.09236,0.58331,-0.36418],[0.05725,1.39797,-1.21321,0.10378,0.6012,-0.35624],[0.07831,1.36368,-1.24419,0.12151,0.62549,-0.34193],[0.09673,1.33498,-1.26929,0.13846,0.6435,-0.3332]],"opening":[0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0717,0.0571,0.0439,0.0327,0.0183,0.0088,0.0063,0.0059,0.0058,0.0058,0.0058,0.0054,0.0046,0.0038,0.003,0.003,0.0028,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.003,0.0152,0.0381,0.0485,0.0527,0.0546,0.0568,0.0607,0.0649,0.0671,0.0697,0.0715,0.0744,0.0789,0.0825,0.0842,0.0845,0.0845]},{"fps":15,"origin":[[0,0,0.123,0,0,0],[0,0,0,1.5708,-0.1359,-3.1416],[0.28503,0,0,0,0,-1.7939],[-0.021984,-0.25075,0,1.5708,0,0],[0,0,0,-1.5708,0,0],[0.000088259,-0.091,0,1.5708,0,0]],"xyz":[[0.19865,0.12126,0.18448],[0.19865,0.12126,0.18448],[0.19865,0.12126,0.18448],[0.19865,0.12126,0.18448],[0.19865,0.12126,0.18448],[0.19865,0.12126,0.18448],[0.19879,0.12076,0.18499],[0.19512,0.11901,0.18633],[0.19691,0.1204,0.18635],[0.20249,0.12384,0.18186],[0.20769,0.12672,0.17648],[0.21414,0.12856,0.17253],[0.21945,0.13028,0.16595],[0.22514,0.13299,0.16059],[0.22814,0.13332,0.15387],[0.23323,0.13644,0.148],[0.23492,0.13899,0.14022],[0.23526,0.14084,0.13279],[0.23317,0.14334,0.12566],[0.23169,0.14392,0.12178],[0.23029,0.14419,0.11863],[0.22794,0.144,0.11454],[0.22796,0.14401,0.11394],[0.22796,0.14401,0.11394],[0.22796,0.14401,0.11394],[0.22796,0.14401,0.11394],[0.22796,0.14401,0.11394],[0.22796,0.14401,0.11394],[0.22539,0.14428,0.11689],[0.22499,0.14331,0.11419],[0.22412,0.13933,0.10543],[0.22391,0.13645,0.09854],[0.2218,0.13437,0.09348],[0.22191,0.13303,0.0902],[0.22061,0.13121,0.08618],[0.21915,0.1294,0.08232],[0.21852,0.12893,0.07909],[0.21831,0.12862,0.07575],[0.2186,0.12861,0.07361],[0.22018,0.1291,0.07087],[0.22177,0.12974,0.06853],[0.22332,0.13045,0.0662],[0.22532,0.13114,0.06325],[0.2287,0.13283,0.06167],[0.23179,0.13487,0.0598],[0.23345,0.13548,0.05671],[0.23614,0.13757,0.05474],[0.23636,0.13838,0.05242],[0.23887,0.14016,0.04897],[0.23903,0.1402,0.0461],[0.23948,0.14099,0.04417],[0.2401,0.14125,0.0434],[0.23984,0.14145,0.04283],[0.24019,0.14156,0.04238],[0.24078,0.14181,0.04181],[0.2408,0.14203,0.0405],[0.24062,0.14188,0.03837],[0.24115,0.14258,0.03658],[0.24078,0.1431,0.03443],[0.24083,0.14333,0.03353],[0.24054,0.14375,0.03247],[0.24059,0.14374,0.0318],[0.24058,0.14434,0.03187],[0.24051,0.1443,0.03162],[0.24155,0.14422,0.03225],[0.24171,0.14461,0.03293],[0.24133,0.14448,0.03321],[0.24165,0.14464,0.03434],[0.24154,0.14468,0.03581],[0.24211,0.14669,0.0384],[0.24374,0.14929,0.04113],[0.24703,0.15406,0.04646],[0.25183,0.16156,0.05264],[0.25983,0.17142,0.06212],[0.26725,0.1795,0.07061],[0.27422,0.18806,0.07927],[0.28149,0.20022,0.08857],[0.28611,0.21234,0.09424],[0.28834,0.22687,0.10047],[0.29026,0.2414,0.10633],[0.28959,0.2536,0.11249],[0.29325,0.26162,0.12286],[0.30128,0.26705,0.13477],[0.3064,0.27085,0.1435],[0.31063,0.274,0.15107],[0.31085,0.27443,0.15173],[0.30997,0.2741,0.15113],[0.3135,0.27912,0.15461],[0.31301,0.28078,0.15463],[0.30997,0.28308,0.14956],[0.31022,0.2888,0.14745],[0.31356,0.301,0.15096],[0.3157,0.31457,0.15064],[0.31731,0.33118,0.15157],[0.32094,0.34798,0.15511],[0.32327,0.36028,0.15506],[0.32685,0.37161,0.15388],[0.33309,0.37927,0.1528],[0.33684,0.38315,0.15055],[0.33993,0.3794,0.14789],[0.34201,0.36979,0.15282],[0.33894,0.35672,0.15326],[0.33625,0.33987,0.15055],[0.3336,0.32235,0.14885],[0.33231,0.30702,0.14783],[0.3287,0.2887,0.14541],[0.32622,0.26857,0.14268],[0.32386,0.25188,0.14191],[0.31921,0.23246,0.13913],[0.30997,0.22266,0.13759],[0.30349,0.21961,0.13978],[0.30182,0.21828,0.14955],[0.30208,0.21797,0.15856],[0.30237,0.21811,0.15975],[0.29941,0.21312,0.1547],[0.3038,0.21122,0.1542],[0.30681,0.20798,0.15191],[0.30982,0.2021,0.15021],[0.31398,0.19248,0.14884],[0.31815,0.18441,0.14887],[0.32136,0.17294,0.1488],[0.32484,0.16013,0.14906],[0.32881,0.14983,0.15024],[0.33324,0.13753,0.15068],[0.33665,0.12556,0.15003],[0.3399,0.11543,0.14987],[0.34261,0.10295,0.1498],[0.34461,0.09107,0.14874],[0.34585,0.08116,0.14784],[0.34753,0.07144,0.14765],[0.34913,0.06368,0.14687],[0.35273,0.05836,0.14628],[0.35599,0.05311,0.1455],[0.36088,0.04726,0.14439],[0.36507,0.04093,0.14409],[0.36899,0.03424,0.14036],[0.37208,0.02886,0.13623],[0.37446,0.02687,0.13278],[0.37637,0.02575,0.12976],[0.37932,0.02386,0.12671],[0.38266,0.02204,0.12382],[0.38482,0.02226,0.1221],[0.38806,0.02192,0.12124],[0.39058,0.02211,0.12022],[0.39386,0.02164,0.11788],[0.39602,0.02233,0.11515],[0.39738,0.02279,0.11263],[0.39923,0.02383,0.10952],[0.40046,0.0249,0.1067],[0.4013,0.0255,0.10477],[0.40267,0.02618,0.10443],[0.40363,0.02657,0.10305],[0.40462,0.02696,0.10268],[0.40513,0.02805,0.1026],[0.40593,0.02884,0.10384],[0.4053,0.02976,0.10357],[0.40657,0.03064,0.10507],[0.40512,0.02974,0.10447],[0.40532,0.02975,0.10573],[0.40523,0.02975,0.10759],[0.40605,0.02981,0.1106],[0.40632,0.02983,0.11272],[0.40646,0.03063,0.11446],[0.40506,0.03053,0.11561],[0.40462,0.0308,0.11696],[0.40373,0.03135,0.11748],[0.40359,0.03079,0.11782],[0.40315,0.02963,0.1168],[0.40425,0.03091,0.11821],[0.40424,0.0311,0.11821],[0.40424,0.0311,0.11821],[0.40426,0.03082,0.11821],[0.40426,0.03082,0.11821],[0.40426,0.03082,0.11821],[0.40476,0.03085,0.11844],[0.40438,0.03082,0.11826],[0.40456,0.03022,0.11873],[0.40453,0.02992,0.11971],[0.40448,0.02885,0.12191],[0.4043,0.02884,0.12292],[0.40455,0.02967,0.12769],[0.40399,0.02993,0.13459],[0.40471,0.0303,0.14286],[0.40343,0.03207,0.15687],[0.40098,0.03555,0.17235],[0.39805,0.03882,0.18621],[0.39291,0.04254,0.19948],[0.38802,0.05013,0.21562],[0.38159,0.06177,0.22862],[0.37285,0.07087,0.2405],[0.36897,0.07032,0.2515]],"joints":[[0.48236,0.97152,-0.81812,0.07967,1.0085,0.06617],[0.48236,0.97152,-0.81812,0.07967,1.0085,0.06617],[0.48236,0.97152,-0.81812,0.07967,1.0085,0.06617],[0.48236,0.97152,-0.81812,0.07967,1.0085,0.06617],[0.48236,0.97152,-0.81812,0.07967,1.0085,0.06617],[0.48236,0.97152,-0.81812,0.07967,1.0085,0.06617],[0.48012,0.9693,-0.81812,0.07967,1.0085,0.06617],[0.48012,0.95588,-0.81812,0.07967,1.0247,0.06617],[0.48227,0.96049,-0.81812,0.07967,1.0148,0.06264],[0.48229,0.99079,-0.81812,0.08334,0.99129,0.05437],[0.48229,1.02254,-0.81812,0.08522,0.97056,0.04637],[0.47798,1.04943,-0.81812,0.08522,0.94506,0.04184],[0.47394,1.08179,-0.81619,0.08721,0.9234,0.03271],[0.47085,1.1126,-0.81619,0.0924,0.89874,0.02845],[0.46513,1.13993,-0.8142,0.09577,0.88769,0.01984],[0.4648,1.1712,-0.8142,0.10123,0.86303,0.01105],[0.4648,1.20374,-0.8142,0.11106,0.85376,0.00606],[0.46688,1.23131,-0.8127,0.11709,0.84816,0],[0.47307,1.25337,-0.80833,0.1261,0.84629,-0.00529],[0.47454,1.26346,-0.80453,0.13079,0.84629,-0.00953],[0.47518,1.27076,-0.80057,0.13498,0.84629,-0.01274],[0.47695,1.27753,-0.79322,0.13751,0.84629,-0.01496],[0.47695,1.27995,-0.79337,0.13751,0.84629,-0.01641],[0.47695,1.27995,-0.79337,0.13751,0.84629,-0.01641],[0.47695,1.27995,-0.79337,0.13751,0.84629,-0.01641],[0.47695,1.27995,-0.79337,0.13751,0.84629,-0.01641],[0.47695,1.27995,-0.79337,0.13751,0.84629,-0.01641],[0.47695,1.27995,-0.79337,0.13751,0.84629,-0.01641],[0.48152,1.26625,-0.79337,0.13751,0.85638,-0.01269],[0.4793,1.27041,-0.78732,0.13751,0.85207,-0.00958],[0.47276,1.29085,-0.77603,0.12966,0.84776,-0.00958],[0.46724,1.30559,-0.76398,0.12484,0.83669,-0.00757],[0.46468,1.31545,-0.75562,0.12336,0.83669,0],[0.46244,1.32018,-0.74641,0.12064,0.82502,0],[0.46033,1.32638,-0.73717,0.11814,0.8199,0],[0.45822,1.33184,-0.72766,0.1161,0.81467,0],[0.45822,1.33855,-0.72072,0.1161,0.80662,0],[0.45822,1.34633,-0.71393,0.1161,0.79631,0],[0.45822,1.35258,-0.71052,0.1161,0.78863,0],[0.45822,1.36347,-0.70813,0.1161,0.7751,0],[0.45822,1.37253,-0.70555,0.1161,0.76159,0],[0.45822,1.38385,-0.70555,0.11791,0.75067,0],[0.45822,1.3978,-0.70555,0.11791,0.73747,0],[0.45822,1.41105,-0.70976,0.11992,0.72335,0],[0.46012,1.42492,-0.71353,0.12165,0.70855,0],[0.46012,1.4403,-0.71557,0.12165,0.6993,0],[0.46246,1.45454,-0.72018,0.12381,0.68703,-0.00541],[0.46391,1.46534,-0.72176,0.12593,0.68366,-0.00541],[0.4649,1.48322,-0.724,0.12989,0.66769,-0.00719],[0.4649,1.49573,-0.72595,0.12989,0.66588,-0.00719],[0.46632,1.50175,-0.72595,0.13175,0.66157,-0.00719],[0.46632,1.5087,-0.72777,0.13175,0.65773,-0.00719],[0.46632,1.51086,-0.72777,0.13388,0.65773,-0.00719],[0.46632,1.51289,-0.72777,0.13388,0.65534,-0.00719],[0.46632,1.51669,-0.72937,0.13388,0.6537,-0.00719],[0.46632,1.52186,-0.72937,0.13565,0.65134,-0.00719],[0.46632,1.52982,-0.72937,0.13565,0.64935,-0.00719],[0.46735,1.53739,-0.72937,0.13753,0.64289,-0.00719],[0.46878,1.54566,-0.72937,0.13975,0.64001,0],[0.46878,1.54929,-0.72937,0.14148,0.63799,0],[0.46976,1.55341,-0.72937,0.14355,0.63666,0],[0.46976,1.55596,-0.72937,0.14355,0.63546,0],[0.47124,1.55596,-0.72937,0.14471,0.6342,0],[0.47124,1.55689,-0.72937,0.14471,0.6342,0],[0.47124,1.55498,-0.72937,0.14128,0.63074,-0.00808],[0.47124,1.55275,-0.72937,0.14343,0.63031,0],[0.47124,1.55137,-0.72937,0.14343,0.6327,0],[0.47124,1.54734,-0.72937,0.14343,0.6327,0],[0.47124,1.54378,-0.7297,0.14343,0.63465,0],[0.47358,1.5364,-0.73407,0.1493,0.63893,0],[0.47719,1.53271,-0.7404,0.1534,0.63879,0],[0.48278,1.5253,-0.7517,0.16209,0.6368,0],[0.49229,1.52201,-0.76882,0.17555,0.63027,0],[0.50492,1.51858,-0.79596,0.18567,0.62015,0],[0.51363,1.51706,-0.82043,0.19375,0.61029,0],[0.52327,1.51947,-0.85038,0.20113,0.60655,0.00752],[0.53868,1.52551,-0.88195,0.2178,0.59465,0.01492],[0.55686,1.5391,-0.91026,0.23408,0.58467,0.02138],[0.5816,1.55258,-0.94103,0.25356,0.57966,0.02964],[0.60676,1.56778,-0.97236,0.26953,0.57413,0.04259],[0.6298,1.57605,-1.00023,0.28053,0.57933,0.05198],[0.63952,1.57595,-1.03116,0.28283,0.5839,0.0537],[0.63952,1.57595,-1.06348,0.281,0.5798,0.0537],[0.63952,1.57595,-1.08743,0.281,0.5798,0.0537],[0.63952,1.57595,-1.10788,0.281,0.5798,0.0537],[0.63952,1.57595,-1.10951,0.28281,0.5798,0.0537],[0.63952,1.57595,-1.10951,0.28281,0.58472,0.0537],[0.64851,1.58345,-1.12324,0.27349,0.5706,0.05641],[0.65572,1.58542,-1.12593,0.2622,0.56926,0.06386],[0.66595,1.59558,-1.12593,0.25517,0.57411,0.07186],[0.67733,1.61026,-1.13359,0.25517,0.56439,0.08187],[0.69609,1.62982,-1.15626,0.25974,0.53915,0.09393],[0.71621,1.65986,-1.18269,0.26965,0.51967,0.10537],[0.74166,1.69215,-1.21374,0.28053,0.49515,0.12388],[0.76515,1.72238,-1.24599,0.28876,0.46019,0.13654],[0.77948,1.74816,-1.27025,0.29383,0.4422,0.14903],[0.79386,1.78322,-1.30416,0.29768,0.42558,0.16109],[0.79673,1.81357,-1.33629,0.29768,0.41684,0.17303],[0.79673,1.835,-1.35958,0.29522,0.42096,0.17963],[0.78721,1.84151,-1.36877,0.28337,0.43933,0.19024],[0.77088,1.81879,-1.35877,0.27348,0.45537,0.19471],[0.75644,1.78818,-1.33132,0.25869,0.48012,0.19656],[0.73552,1.75811,-1.29931,0.24021,0.51088,0.19656],[0.713,1.72599,-1.26775,0.22075,0.5417,0.19459],[0.69227,1.69976,-1.24351,0.20031,0.56692,0.19057],[0.66862,1.6682,-1.21204,0.17881,0.59964,0.18216],[0.64048,1.63736,-1.18045,0.153,0.63078,0.17417],[0.61622,1.60795,-1.15298,0.13362,0.65343,0.16926],[0.5879,1.57685,-1.12146,0.11437,0.68593,0.16743],[0.58062,1.54598,-1.09003,0.10964,0.70778,0.16743],[0.58062,1.51802,-1.06638,0.11626,0.70956,0.16743],[0.58062,1.48688,-1.06139,0.11483,0.71019,0.16743],[0.58062,1.46377,-1.06139,0.11259,0.70621,0.16743],[0.58062,1.46124,-1.06139,0.11259,0.7041,0.16743],[0.5736,1.46124,-1.0527,0.11072,0.72021,0.16743],[0.56632,1.46725,-1.05467,0.10324,0.71045,0.16877],[0.55769,1.474,-1.05467,0.09566,0.70777,0.1641],[0.54297,1.47711,-1.05467,0.08756,0.71164,0.15987],[0.52114,1.47688,-1.05261,0.07126,0.71651,0.15465],[0.50138,1.47489,-1.05092,0.0591,0.71637,0.14727],[0.47602,1.4684,-1.04662,0.04297,0.7236,0.13444],[0.44755,1.46248,-1.04482,0.02482,0.7341,0.12011],[0.4237,1.45807,-1.04482,0.00909,0.73754,0.1088],[0.39422,1.45567,-1.04482,-0.00668,0.74138,0.09119],[0.36558,1.45567,-1.04482,-0.02005,0.74752,0.07594],[0.34158,1.45567,-1.04482,-0.03304,0.74944,0.06184],[0.31124,1.45421,-1.04482,-0.04447,0.75564,0.04103],[0.28213,1.45421,-1.0429,-0.05428,0.75995,0.02396],[0.25798,1.45421,-1.04146,-0.06222,0.76433,0.01065],[0.23366,1.45421,-1.04146,-0.0698,0.76685,-0.00579],[0.21216,1.45649,-1.04146,-0.07168,0.76672,-0.02248],[0.19712,1.4651,-1.04704,-0.07578,0.76208,-0.03234],[0.18183,1.47431,-1.05348,-0.07775,0.75965,-0.05157],[0.16448,1.48646,-1.05961,-0.08081,0.75058,-0.0698],[0.14629,1.49681,-1.06816,-0.08289,0.74451,-0.08821],[0.12771,1.5147,-1.07456,-0.08545,0.73876,-0.10666],[0.11219,1.53231,-1.08036,-0.08545,0.73475,-0.12537],[0.10524,1.54647,-1.0843,-0.08358,0.72977,-0.13973],[0.09996,1.55814,-1.0869,-0.07952,0.72454,-0.15118],[0.09154,1.57235,-1.09181,-0.07323,0.7174,-0.16273],[0.08412,1.5875,-1.09842,-0.06892,0.71061,-0.17359],[0.08207,1.59806,-1.1049,-0.06346,0.70873,-0.18617],[0.07789,1.60788,-1.11181,-0.05695,0.70223,-0.19738],[0.07608,1.6168,-1.11787,-0.05243,0.69797,-0.20712],[0.07234,1.63042,-1.12486,-0.04765,0.69138,-0.21548],[0.07168,1.64347,-1.13157,-0.04224,0.68941,-0.22571],[0.07168,1.65312,-1.13467,-0.0399,0.68651,-0.23072],[0.07168,1.66555,-1.13914,-0.03377,0.68265,-0.23717],[0.07168,1.67677,-1.14422,-0.0269,0.68265,-0.24354],[0.07168,1.68374,-1.14631,-0.02318,0.68073,-0.24979],[0.07168,1.68878,-1.15145,-0.01915,0.68073,-0.25597],[0.07168,1.69529,-1.15522,-0.01689,0.68073,-0.26267],[0.07168,1.69922,-1.15892,-0.01468,0.68073,-0.26505],[0.07346,1.70178,-1.16237,-0.01229,0.6826,-0.26965],[0.07346,1.70178,-1.16675,-0.00719,0.68469,-0.27609],[0.07522,1.7025,-1.16818,-0.00545,0.68939,-0.27749],[0.07522,1.7025,-1.1727,0,0.68939,-0.27992],[0.07327,1.7025,-1.17318,0,0.69738,-0.28676],[0.07327,1.70068,-1.17546,0,0.69982,-0.28842],[0.07327,1.69711,-1.17787,0,0.70396,-0.29074],[0.07327,1.69264,-1.18213,0,0.70625,-0.29295],[0.07327,1.68882,-1.18442,0,0.70836,-0.29451],[0.07327,1.68651,-1.18801,0.00532,0.7125,-0.29538],[0.07327,1.68145,-1.18688,0.00532,0.71799,-0.29777],[0.07327,1.67841,-1.18853,0.00731,0.72244,-0.29948],[0.07327,1.67614,-1.18853,0.01133,0.72663,-0.30021],[0.07339,1.67614,-1.19066,0.00735,0.73042,-0.30196],[0.07336,1.67806,-1.19066,0,0.73292,-0.30398],[0.07336,1.6781,-1.19487,0.00785,0.73292,-0.30573],[0.07336,1.6781,-1.19487,0.00916,0.73292,-0.30767],[0.07336,1.6781,-1.19487,0.00916,0.73292,-0.30767],[0.07336,1.6781,-1.19487,0.00726,0.73292,-0.30767],[0.07336,1.6781,-1.19487,0.00726,0.73292,-0.30767],[0.07336,1.6781,-1.19487,0.00726,0.73292,-0.30767],[0.07336,1.6781,-1.19487,0.00726,0.73047,-0.30767],[0.07336,1.6781,-1.19487,0.00726,0.73234,-0.30767],[0.07184,1.6781,-1.19684,0.00726,0.73436,-0.30945],[0.07184,1.67616,-1.19796,0.00527,0.73621,-0.31123],[0.07121,1.67187,-1.20054,0,0.7404,-0.31123],[0.07121,1.66974,-1.20169,0,0.74283,-0.31323],[0.07121,1.66066,-1.20613,0.00527,0.74719,-0.31323],[0.07121,1.64588,-1.21145,0.00709,0.75632,-0.31323],[0.07121,1.63028,-1.21819,0.00911,0.76023,-0.31323],[0.07493,1.60137,-1.22974,0.01115,0.77679,-0.30936],[0.08126,1.56917,-1.2429,0.01772,0.79702,-0.30751],[0.08889,1.54041,-1.25561,0.02016,0.81706,-0.30521],[0.09657,1.50927,-1.26617,0.0263,0.84228,-0.30353],[0.11236,1.47688,-1.28325,0.03644,0.86697,-0.29308],[0.13512,1.45009,-1.2987,0.05545,0.8937,-0.28198],[0.15582,1.41651,-1.30364,0.06753,0.91658,-0.27953],[0.15629,1.3868,-1.30364,0.06683,0.91801,-0.27953]],"opening":[0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0842,0.0775,0.0689,0.065,0.0594,0.0528,0.0408,0.0199,0.0087,0.007,0.0068,0.0066,0.0063,0.0056,0.0051,0.0043,0.0033,0.0032,0.0033,0.0032,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0084,0.0135,0.0135,0.0164,0.0163,0.0166,0.0227,0.0363,0.0419,0.0577,0.0739,0.0794,0.0343,0.0092,0.004,0.0028,0.0026,0.0027,0.0027,0.0025,0.0025,0.0417,0.0616,0.0674,0.07,0.0798,0.083,0.0842,0.0844,0.0844,0.0844,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845]},{"fps":15,"origin":[[0,0,0.123,0,0,0],[0,0,0,1.5708,-0.1359,-3.1416],[0.28503,0,0,0,0,-1.7939],[-0.021984,-0.25075,0,1.5708,0,0],[0,0,0,-1.5708,0,0],[0.000088259,-0.091,0,1.5708,0,0]],"xyz":[[0.19847,0.1214,0.18413],[0.19847,0.1214,0.18413],[0.19847,0.1214,0.18413],[0.19847,0.1214,0.18413],[0.19847,0.1214,0.18413],[0.19847,0.1214,0.18413],[0.19875,0.1205,0.18518],[0.19865,0.11849,0.18718],[0.19863,0.11626,0.18062],[0.2026,0.11257,0.17493],[0.20574,0.10532,0.17507],[0.20936,0.09633,0.17682],[0.21269,0.08425,0.18013],[0.21717,0.07183,0.18478],[0.21942,0.0618,0.18877],[0.22314,0.04894,0.19798],[0.22769,0.03793,0.20609],[0.22912,0.03125,0.2069],[0.22933,0.02514,0.20658],[0.22949,0.02365,0.20658],[0.22949,0.02365,0.20658],[0.22905,0.02007,0.20963],[0.22945,0.0166,0.21051],[0.23142,0.01469,0.20627],[0.23317,0.00733,0.203],[0.23748,-0.00378,0.19839],[0.24048,-0.01549,0.19575],[0.24386,-0.02776,0.19346],[0.24752,-0.04019,0.19023],[0.24918,-0.04798,0.1882],[0.24917,-0.05431,0.18669],[0.24739,-0.05739,0.1834],[0.24599,-0.05853,0.18016],[0.24502,-0.05434,0.17745],[0.24631,-0.0432,0.17498],[0.24732,-0.03268,0.17225],[0.24927,-0.01907,0.16934],[0.25076,-0.00513,0.16547],[0.25203,0.00639,0.1633],[0.25356,0.0199,0.161],[0.25449,0.03349,0.15905],[0.25575,0.04566,0.15903],[0.25678,0.05956,0.15957],[0.25779,0.07351,0.1601],[0.25798,0.08458,0.1597],[0.25619,0.09753,0.16],[0.2529,0.1063,0.15974],[0.2501,0.11273,0.15974],[0.24916,0.11497,0.15983],[0.24926,0.1146,0.15975],[0.24926,0.1146,0.15975],[0.24926,0.1146,0.15975],[0.24926,0.1146,0.15975],[0.24737,0.11451,0.1585],[0.24836,0.1166,0.15682],[0.24688,0.12003,0.15254],[0.24586,0.1234,0.14864],[0.24208,0.12663,0.14248],[0.23794,0.12882,0.13595],[0.23461,0.1289,0.13232],[0.23091,0.12714,0.12887],[0.22625,0.12203,0.12376],[0.22243,0.11902,0.11902],[0.21917,0.11681,0.11381],[0.2177,0.11592,0.10817],[0.21653,0.11515,0.10254],[0.21602,0.11428,0.09458],[0.21652,0.11475,0.08736],[0.21848,0.11588,0.08224],[0.22172,0.11947,0.0781],[0.22629,0.12348,0.07521],[0.22858,0.12645,0.07301],[0.23225,0.1296,0.07055],[0.23402,0.13288,0.06794],[0.236,0.13528,0.06536],[0.2364,0.1381,0.0617],[0.23728,0.14041,0.05805],[0.23664,0.14126,0.05441],[0.23623,0.14133,0.05201],[0.23579,0.1414,0.05044],[0.23627,0.14204,0.04866],[0.23533,0.14266,0.04702],[0.23519,0.14264,0.04545],[0.23475,0.14272,0.04442],[0.23416,0.14314,0.04283],[0.23407,0.14364,0.04175],[0.23419,0.14377,0.04126],[0.23488,0.14512,0.04051],[0.23472,0.14559,0.03986],[0.23487,0.14589,0.03948],[0.23517,0.14656,0.03934],[0.23549,0.14665,0.03941],[0.23549,0.14665,0.03941],[0.23549,0.14665,0.03941],[0.23549,0.14665,0.03941],[0.23549,0.14665,0.03941],[0.2357,0.14648,0.03987],[0.23584,0.14656,0.04042],[0.23607,0.14636,0.04088],[0.23577,0.14493,0.04114],[0.23652,0.14381,0.04294],[0.23699,0.14237,0.04471],[0.23831,0.1397,0.04867],[0.23905,0.13705,0.05239],[0.24085,0.13173,0.05815],[0.24452,0.12548,0.06651],[0.24708,0.11785,0.07444],[0.25104,0.11157,0.08347],[0.25349,0.10161,0.09258],[0.25504,0.09103,0.10184],[0.25655,0.08412,0.10852],[0.25646,0.08279,0.11553],[0.25682,0.08321,0.11744],[0.25682,0.08321,0.11744],[0.25682,0.08321,0.11744],[0.25688,0.08291,0.11741],[0.25736,0.08222,0.11814],[0.25976,0.07865,0.1202],[0.26117,0.07597,0.12092],[0.26497,0.07349,0.12249],[0.27243,0.06873,0.12618],[0.2804,0.06391,0.12882],[0.28908,0.05851,0.13331],[0.29798,0.05266,0.13765],[0.30732,0.04537,0.14057],[0.31574,0.03784,0.14319],[0.32886,0.03194,0.14807],[0.33744,0.02789,0.1495],[0.34503,0.02527,0.15034],[0.3538,0.0232,0.15175],[0.36161,0.02287,0.152],[0.36889,0.02419,0.15214],[0.37563,0.02687,0.15017],[0.38047,0.03027,0.14428],[0.384,0.03225,0.14051],[0.38818,0.03286,0.13634],[0.39161,0.03481,0.13205],[0.3945,0.03646,0.12936],[0.39655,0.03738,0.12682],[0.3979,0.03781,0.12409],[0.39832,0.03742,0.12086],[0.39949,0.03715,0.11926],[0.40088,0.03648,0.11761],[0.40142,0.0364,0.1163],[0.40117,0.03562,0.11436],[0.40086,0.03357,0.11177],[0.39996,0.03195,0.11069],[0.39943,0.03114,0.10864],[0.3984,0.03018,0.10576],[0.39795,0.02919,0.10439],[0.39517,0.02812,0.10299],[0.39292,0.02693,0.10244],[0.39054,0.02619,0.10224],[0.38905,0.02537,0.10253],[0.38811,0.025,0.10315],[0.38698,0.02497,0.10217],[0.38645,0.02406,0.10335],[0.38567,0.02323,0.10401],[0.38546,0.02253,0.10644],[0.38586,0.02205,0.11243],[0.38738,0.0225,0.12245],[0.38801,0.02295,0.13565],[0.38952,0.02337,0.15262],[0.3895,0.02472,0.16869],[0.38938,0.0252,0.18222],[0.38617,0.02787,0.19645],[0.38364,0.03074,0.2149],[0.37817,0.03301,0.22692],[0.36955,0.03696,0.23653]],"joints":[[0.48257,0.97169,-0.81711,0.08051,1.00807,0.06514],[0.48257,0.97169,-0.81711,0.08051,1.00807,0.06514],[0.48257,0.97169,-0.81711,0.08051,1.00807,0.06514],[0.48257,0.97169,-0.81711,0.08051,1.00807,0.06514],[0.48257,0.97169,-0.81711,0.08051,1.00807,0.06514],[0.48257,0.97169,-0.81711,0.08051,1.00807,0.06514],[0.48005,0.96937,-0.81933,0.07863,1.01049,0.06327],[0.47646,0.96004,-0.81999,0.07371,1.01351,0.06294],[0.46791,0.97288,-0.80997,0.07371,1.01351,0.06294],[0.45445,0.99327,-0.80528,0.06374,1.00568,0.06109],[0.43314,0.99112,-0.80528,0.04819,1.00754,0.05267],[0.40851,0.9869,-0.80959,0.02721,1.01339,0.04372],[0.37713,0.97594,-0.81507,0,1.0239,0.02948],[0.34591,0.96567,-0.82275,-0.03117,1.02891,0.01436],[0.32095,0.95735,-0.831,-0.05411,1.03885,0],[0.28967,0.94225,-0.849,-0.08571,1.04943,-0.02515],[0.25847,0.93523,-0.86622,-0.10957,1.05147,-0.0533],[0.2304,0.93537,-0.86842,-0.11144,1.05147,-0.06446],[0.20438,0.93537,-0.86842,-0.11144,1.05425,-0.06446],[0.1979,0.93537,-0.86842,-0.11144,1.05425,-0.06446],[0.1979,0.93537,-0.86842,-0.11144,1.05425,-0.06446],[0.18562,0.92717,-0.87284,-0.11427,1.0587,-0.06915],[0.16767,0.92399,-0.87343,-0.11116,1.0587,-0.07507],[0.155,0.94024,-0.86984,-0.10795,1.05111,-0.08392],[0.13203,0.95133,-0.86558,-0.11966,1.04598,-0.0979],[0.10217,0.97138,-0.85877,-0.14451,1.02877,-0.11734],[0.07404,0.98718,-0.85622,-0.17305,1.01819,-0.13354],[0.04297,1.00412,-0.85399,-0.20113,1.00349,-0.15657],[0.01154,1.02289,-0.848,-0.23033,0.9815,-0.18265],[-0.01337,1.03407,-0.84502,-0.24115,0.96864,-0.20312],[-0.04456,1.03582,-0.83881,-0.23524,0.9551,-0.23138],[-0.07568,1.03582,-0.8302,-0.21071,0.94743,-0.25611],[-0.09842,1.03582,-0.82149,-0.1871,0.94028,-0.27177],[-0.10392,1.03372,-0.81439,-0.15717,0.93784,-0.28426],[-0.08421,1.03372,-0.80821,-0.12291,0.93208,-0.2892],[-0.05889,1.03741,-0.80355,-0.09955,0.92899,-0.2892],[-0.02752,1.04477,-0.79976,-0.06754,0.92187,-0.28697],[0.00356,1.05671,-0.79615,-0.03351,0.91511,-0.27749],[0.03183,1.06544,-0.79442,-0.00911,0.90813,-0.27051],[0.0629,1.0775,-0.79369,0.0221,0.89874,-0.26208],[0.09425,1.08938,-0.79369,0.05328,0.89021,-0.25005],[0.12224,1.09975,-0.79833,0.0807,0.8834,-0.23707],[0.1535,1.11129,-0.80486,0.11264,0.87645,-0.21996],[0.18459,1.12514,-0.8125,0.14453,0.86862,-0.2004],[0.2097,1.13857,-0.81823,0.16914,0.86341,-0.18148],[0.24091,1.14703,-0.82224,0.19665,0.86008,-0.15909],[0.27204,1.14857,-0.82224,0.20167,0.86008,-0.15464],[0.29761,1.14857,-0.82224,0.20167,0.86008,-0.15464],[0.30493,1.14857,-0.82224,0.20419,0.86008,-0.15464],[0.30493,1.14857,-0.82224,0.20197,0.86008,-0.15464],[0.30493,1.14857,-0.82224,0.20193,0.86008,-0.15464],[0.30493,1.14857,-0.82224,0.20193,0.86008,-0.15464],[0.30493,1.14857,-0.82224,0.20193,0.86008,-0.15464],[0.30892,1.14665,-0.81863,0.19776,0.86371,-0.15216],[0.31594,1.15557,-0.81863,0.19776,0.85622,-0.14561],[0.32744,1.1681,-0.8151,0.20166,0.85378,-0.14062],[0.33861,1.17895,-0.81002,0.20579,0.84671,-0.13366],[0.35024,1.19049,-0.80046,0.21276,0.84654,-0.12647],[0.36249,1.19998,-0.78805,0.21434,0.84463,-0.12107],[0.36723,1.19998,-0.77714,0.21434,0.84463,-0.11373],[0.36723,1.19536,-0.76374,0.21206,0.84664,-0.10591],[0.36092,1.18768,-0.74403,0.20232,0.85078,-0.09872],[0.35917,1.18574,-0.72888,0.19586,0.8527,-0.09601],[0.35729,1.18574,-0.71162,0.19391,0.84793,-0.09125],[0.35914,1.19368,-0.69736,0.19139,0.8357,-0.08552],[0.35914,1.20499,-0.68577,0.19139,0.82514,-0.08102],[0.35914,1.22489,-0.67153,0.1909,0.80646,-0.07594],[0.36313,1.24643,-0.65996,0.1909,0.78309,-0.07437],[0.36722,1.26744,-0.65565,0.1909,0.76212,-0.07119],[0.37655,1.29095,-0.65565,0.19532,0.73646,-0.0688],[0.38504,1.31413,-0.65994,0.20036,0.71063,-0.06644],[0.39233,1.32926,-0.66202,0.20419,0.69461,-0.06405],[0.39973,1.34846,-0.66631,0.20614,0.67443,-0.06086],[0.40924,1.36579,-0.67015,0.20806,0.66141,-0.05906],[0.41649,1.38101,-0.67214,0.20817,0.64666,-0.0558],[0.42499,1.39932,-0.67436,0.21162,0.63718,-0.05381],[0.43293,1.41724,-0.67628,0.21162,0.62581,-0.05381],[0.43729,1.4314,-0.67628,0.21162,0.62188,-0.05203],[0.43923,1.44037,-0.67628,0.20982,0.62017,-0.0502],[0.4412,1.44608,-0.67628,0.20773,0.61956,-0.0502],[0.44319,1.45478,-0.67762,0.20773,0.6153,-0.0502],[0.44754,1.46063,-0.67762,0.20595,0.6153,-0.04784],[0.44789,1.4667,-0.67762,0.20595,0.61371,-0.04575],[0.44974,1.4703,-0.67762,0.2041,0.61371,-0.04575],[0.45214,1.47629,-0.67762,0.2041,0.61284,-0.04575],[0.45431,1.48075,-0.67762,0.2041,0.61029,-0.04398],[0.45475,1.48285,-0.67762,0.2041,0.60868,-0.04231],[0.4586,1.4888,-0.68026,0.2041,0.60481,-0.04231],[0.46066,1.49126,-0.68,0.2041,0.60287,-0.03951],[0.46066,1.4936,-0.68073,0.20593,0.60217,-0.03807],[0.46249,1.49578,-0.68227,0.20593,0.60111,-0.03555],[0.46249,1.49578,-0.68227,0.20593,0.59963,-0.03547],[0.46249,1.49578,-0.68227,0.20593,0.59963,-0.03547],[0.46249,1.49578,-0.68227,0.20593,0.59963,-0.03547],[0.46249,1.49578,-0.68227,0.20593,0.59963,-0.03547],[0.46249,1.49578,-0.68227,0.20593,0.59963,-0.03547],[0.46249,1.494,-0.68227,0.20398,0.59963,-0.03547],[0.46249,1.49201,-0.68227,0.20398,0.59963,-0.03547],[0.46249,1.4902,-0.68227,0.20179,0.59963,-0.03547],[0.45832,1.48569,-0.67853,0.20179,0.59963,-0.03547],[0.45419,1.47856,-0.67846,0.19961,0.6017,-0.03327],[0.44934,1.47042,-0.67736,0.19752,0.60415,-0.0317],[0.44014,1.45442,-0.67736,0.19232,0.61025,-0.0317],[0.4315,1.43883,-0.67736,0.18748,0.61823,-0.0317],[0.41415,1.41462,-0.67736,0.17816,0.62959,-0.03368],[0.3927,1.38326,-0.67963,0.16591,0.63935,-0.03843],[0.36938,1.35162,-0.68157,0.15052,0.65385,-0.04323],[0.34737,1.32205,-0.68789,0.1395,0.66412,-0.0478],[0.31967,1.28992,-0.69628,0.11687,0.68799,-0.06201],[0.28824,1.25681,-0.70492,0.09955,0.7145,-0.0722],[0.26461,1.23161,-0.70719,0.094,0.72346,-0.07421],[0.25969,1.20428,-0.70719,0.094,0.72733,-0.07421],[0.25969,1.19906,-0.70862,0.09608,0.72733,-0.07421],[0.25969,1.19906,-0.70862,0.09608,0.72733,-0.07421],[0.25969,1.19906,-0.70862,0.09608,0.72733,-0.07421],[0.25969,1.19906,-0.70862,0.09407,0.72733,-0.07421],[0.25677,1.1974,-0.70944,0.09407,0.72733,-0.07421],[0.24642,1.19494,-0.71367,0.08571,0.7266,-0.07421],[0.23822,1.19494,-0.71597,0.081,0.7266,-0.07632],[0.22899,1.19979,-0.72311,0.07627,0.72141,-0.08217],[0.2137,1.20705,-0.73669,0.06376,0.71,-0.09022],[0.19851,1.22119,-0.7526,0.05044,0.6982,-0.0977],[0.17989,1.23205,-0.77096,0.04065,0.68639,-0.10751],[0.16102,1.24466,-0.79001,0.02971,0.67389,-0.11521],[0.13903,1.26442,-0.81194,0.01674,0.66378,-0.12947],[0.11636,1.28259,-0.83228,0.00668,0.65509,-0.14465],[0.09683,1.30935,-0.86277,0,0.63476,-0.16305],[0.08245,1.33434,-0.88729,0,0.62832,-0.17556],[0.07309,1.3579,-0.90984,0,0.62338,-0.18865],[0.06548,1.38286,-0.93443,0,0.61484,-0.20214],[0.06315,1.40866,-0.9586,0,0.61038,-0.21581],[0.06315,1.43173,-0.97922,0.00668,0.60292,-0.22489],[0.06679,1.45923,-1.00025,0.01353,0.59907,-0.23354],[0.07114,1.49051,-1.01603,0.02463,0.598,-0.24316],[0.07322,1.51205,-1.02828,0.03192,0.598,-0.24955],[0.07322,1.53617,-1.04255,0.03426,0.598,-0.25407],[0.075,1.55842,-1.05474,0.04201,0.598,-0.25984],[0.07728,1.57535,-1.06647,0.04602,0.59982,-0.26267],[0.07728,1.58907,-1.07524,0.05187,0.60189,-0.2666],[0.07728,1.60188,-1.08359,0.05398,0.60696,-0.27178],[0.07543,1.61254,-1.08786,0.05606,0.61116,-0.27407],[0.0736,1.62136,-1.09462,0.05863,0.61505,-0.28025],[0.07163,1.63035,-1.10095,0.05863,0.61727,-0.2841],[0.06985,1.63677,-1.10602,0.0628,0.62183,-0.28664],[0.06793,1.64227,-1.10823,0.06248,0.62642,-0.29149],[0.06274,1.64923,-1.11057,0.06248,0.63186,-0.2958],[0.05863,1.65145,-1.11239,0.06248,0.63949,-0.29775],[0.05662,1.6559,-1.11239,0.06248,0.64211,-0.30295],[0.05423,1.66182,-1.11239,0.06248,0.64715,-0.30739],[0.05173,1.66468,-1.11239,0.06248,0.6494,-0.3118],[0.04979,1.66272,-1.10834,0.06072,0.65769,-0.31486],[0.04766,1.65901,-1.10373,0.05857,0.66261,-0.31926],[0.04594,1.65445,-1.09951,0.05857,0.66878,-0.32154],[0.04388,1.65054,-1.09694,0.05857,0.67291,-0.32358],[0.04241,1.64653,-1.09444,0.06016,0.67447,-0.32898],[0.04241,1.6466,-1.09221,0.06016,0.67665,-0.3303],[0.04006,1.64244,-1.09151,0.06016,0.67888,-0.33311],[0.03794,1.63888,-1.08994,0.06016,0.68098,-0.33605],[0.03608,1.63214,-1.08994,0.06016,0.68281,-0.33688],[0.03473,1.61796,-1.09212,0.06016,0.68506,-0.33929],[0.03473,1.59844,-1.10097,0.06255,0.6905,-0.34175],[0.03473,1.57106,-1.11153,0.0647,0.70105,-0.34425],[0.03473,1.53894,-1.12705,0.06646,0.71051,-0.34601],[0.03665,1.50851,-1.14312,0.06939,0.72299,-0.34674],[0.03665,1.48189,-1.15345,0.07213,0.73075,-0.34849],[0.04103,1.45227,-1.1685,0.07732,0.75435,-0.34849],[0.04496,1.41785,-1.18852,0.08498,0.77402,-0.34659],[0.04897,1.38811,-1.19848,0.08913,0.79782,-0.34224],[0.05623,1.35551,-1.2026,0.09664,0.82875,-0.33517]],"opening":[0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0743,0.063,0.052,0.0462,0.0445,0.0386,0.0274,0.0178,0.0084,0.0069,0.0067,0.0065,0.0064,0.0057,0.005,0.0042,0.0036,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.0029,0.0029,0.0029,0.0029,0.0029,0.0029,0.0029,0.0029,0.0029,0.0028,0.0028,0.0028,0.0028,0.0098,0.0466,0.0584,0.0646,0.0678,0.0697,0.0725,0.0791,0.0832,0.0843,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845]},{"fps":15,"origin":[[0,0,0.123,0,0,0],[0,0,0,1.5708,-0.1359,-3.1416],[0.28503,0,0,0,0,-1.7939],[-0.021984,-0.25075,0,1.5708,0,0],[0,0,0,-1.5708,0,0],[0.000088259,-0.091,0,1.5708,0,0]],"xyz":[[0.1985,0.1218,0.1842],[0.1985,0.1218,0.1842],[0.1985,0.1218,0.1842],[0.1985,0.1218,0.1842],[0.1985,0.1218,0.1842],[0.1985,0.1218,0.1842],[0.1985,0.1218,0.1842],[0.1985,0.1218,0.1842],[0.1985,0.1218,0.1842],[0.1985,0.1218,0.1842],[0.1985,0.1218,0.1842],[0.1985,0.1218,0.1842],[0.19646,0.12037,0.18389],[0.19871,0.12234,0.18412],[0.19926,0.12309,0.18259],[0.20131,0.12547,0.18142],[0.2028,0.12712,0.17739],[0.20456,0.1284,0.17348],[0.2066,0.12999,0.16435],[0.20815,0.13097,0.15354],[0.20986,0.13212,0.14626],[0.21101,0.13302,0.1371],[0.2131,0.13459,0.12984],[0.21446,0.13456,0.1233],[0.21684,0.1358,0.11607],[0.2191,0.13654,0.1082],[0.22032,0.13736,0.10291],[0.22155,0.13795,0.0943],[0.2221,0.1382,0.08678],[0.22299,0.13913,0.08109],[0.22285,0.13917,0.07499],[0.22357,0.13901,0.07],[0.22407,0.13913,0.06652],[0.22387,0.13908,0.06209],[0.2247,0.13894,0.05812],[0.22576,0.1392,0.05498],[0.22604,0.13943,0.0522],[0.22664,0.14011,0.04954],[0.22631,0.14025,0.04732],[0.22766,0.14102,0.04608],[0.2277,0.14131,0.04461],[0.22792,0.14169,0.04408],[0.22832,0.14198,0.04339],[0.22794,0.14188,0.04246],[0.22794,0.14188,0.04246],[0.22791,0.14187,0.04233],[0.22715,0.14156,0.04048],[0.22703,0.14102,0.0396],[0.22819,0.14126,0.03984],[0.22762,0.14047,0.03921],[0.22704,0.14017,0.03877],[0.22744,0.14,0.03918],[0.22815,0.13982,0.04081],[0.22985,0.13782,0.0438],[0.23178,0.13437,0.04788],[0.23334,0.12802,0.05337],[0.2352,0.12217,0.05909],[0.23689,0.11406,0.06629],[0.24059,0.10554,0.07559],[0.24395,0.09778,0.08398],[0.2468,0.08887,0.09348],[0.25117,0.07712,0.10532],[0.25528,0.06693,0.11614],[0.25782,0.0559,0.12828],[0.26109,0.04329,0.14219],[0.26305,0.03329,0.155],[0.26269,0.02201,0.16776],[0.26177,0.01344,0.179],[0.26226,0.00723,0.18631],[0.26234,0.00519,0.18694],[0.26316,0.01011,0.18718],[0.26518,0.01832,0.187],[0.26659,0.02844,0.18505],[0.26861,0.04005,0.18269],[0.27163,0.05095,0.18078],[0.2741,0.06783,0.17679],[0.27721,0.08286,0.1736],[0.27939,0.09652,0.17147],[0.28055,0.11144,0.16674],[0.28031,0.1269,0.16182],[0.27899,0.13851,0.15818],[0.27533,0.14791,0.1551],[0.27539,0.14903,0.15571],[0.28038,0.14114,0.15548],[0.28714,0.12959,0.15526],[0.29413,0.11866,0.15511],[0.30088,0.10999,0.15617],[0.30937,0.09845,0.15535],[0.32039,0.08875,0.15579],[0.325,0.08345,0.15561],[0.3314,0.07888,0.15466],[0.33904,0.07296,0.15457],[0.34529,0.06764,0.15494],[0.35022,0.06313,0.1533],[0.35557,0.06099,0.15256],[0.36003,0.05962,0.15114],[0.36462,0.05702,0.14934],[0.36766,0.05575,0.14805],[0.37113,0.05201,0.14607],[0.37493,0.04887,0.1434],[0.37743,0.04497,0.14193],[0.37993,0.04139,0.13987],[0.38419,0.03882,0.13951],[0.38805,0.03645,0.13868],[0.39125,0.03544,0.13671],[0.39555,0.03492,0.13508],[0.39883,0.03417,0.13164],[0.40089,0.03414,0.12827],[0.40235,0.03357,0.1236],[0.40279,0.03214,0.11759],[0.40271,0.0315,0.11372],[0.40367,0.0298,0.11184],[0.40334,0.0284,0.10974],[0.40378,0.02736,0.10814],[0.40458,0.02647,0.1092],[0.40529,0.02577,0.10817],[0.40526,0.02484,0.10686],[0.40519,0.02344,0.10577],[0.40544,0.0233,0.10468],[0.40515,0.02287,0.10346],[0.40515,0.02205,0.1023],[0.40465,0.0221,0.10143],[0.40358,0.02145,0.10024],[0.40319,0.02145,0.09947],[0.40317,0.02078,0.09977],[0.40301,0.02082,0.09993],[0.40202,0.02093,0.09966],[0.40268,0.02058,0.10032],[0.40319,0.02057,0.10086],[0.40349,0.02056,0.10353],[0.40512,0.02176,0.10907],[0.40566,0.02315,0.11521],[0.40622,0.0248,0.12683],[0.40627,0.0269,0.14313],[0.40498,0.02925,0.15795],[0.40259,0.03244,0.17498],[0.398,0.03662,0.19142],[0.39316,0.04143,0.20375],[0.38548,0.04772,0.2166],[0.37562,0.0535,0.22782],[0.36693,0.0566,0.23732]],"joints":[[0.48398,0.97211,-0.8173,0.08065,1.00716,0.06634],[0.48398,0.97211,-0.8173,0.08065,1.00716,0.06634],[0.48398,0.97211,-0.8173,0.08065,1.00716,0.06634],[0.48398,0.97211,-0.8173,0.08065,1.00716,0.06634],[0.48398,0.97211,-0.8173,0.08065,1.00716,0.06634],[0.48398,0.97211,-0.8173,0.08065,1.00716,0.06634],[0.48398,0.97211,-0.8173,0.08065,1.00716,0.06634],[0.48398,0.97211,-0.8173,0.08065,1.00716,0.06634],[0.48398,0.97211,-0.8173,0.08065,1.00716,0.06634],[0.48398,0.97211,-0.8173,0.08065,1.00716,0.06634],[0.48398,0.97211,-0.8173,0.08065,1.00716,0.06634],[0.48398,0.97211,-0.8173,0.08065,1.00716,0.06634],[0.48222,0.96613,-0.81514,0.08065,1.01557,0.06634],[0.48223,0.9733,-0.81706,0.08486,1.00761,0.06634],[0.48408,0.98081,-0.81709,0.08486,1.00323,0.06634],[0.4841,0.99145,-0.81709,0.09156,0.9918,0.06418],[0.48599,1.00915,-0.81533,0.09369,0.98447,0.06039],[0.48599,1.0236,-0.81051,0.09612,0.9726,0.05824],[0.48599,1.05231,-0.79887,0.09982,0.95412,0.05135],[0.48599,1.08593,-0.78674,0.10177,0.93756,0.04498],[0.48599,1.11038,-0.77863,0.10423,0.92143,0.04283],[0.48599,1.14007,-0.7691,0.10697,0.90579,0.03831],[0.48599,1.16412,-0.76243,0.111,0.88816,0.03079],[0.48422,1.18853,-0.75573,0.111,0.87301,0.02735],[0.48422,1.21571,-0.74955,0.11298,0.8519,0.02059],[0.48248,1.24353,-0.7451,0.11516,0.83359,0.01564],[0.48248,1.26522,-0.74019,0.11772,0.81856,0.00939],[0.48248,1.29395,-0.73145,0.11997,0.79666,0],[0.48248,1.31943,-0.72492,0.12168,0.78065,0],[0.48248,1.34078,-0.72119,0.12613,0.76587,-0.00791],[0.48248,1.36055,-0.71531,0.12847,0.75353,-0.00972],[0.48073,1.3779,-0.71108,0.13018,0.74068,-0.01552],[0.47899,1.38926,-0.70686,0.13408,0.72941,-0.01899],[0.47899,1.40345,-0.70256,0.1358,0.72103,-0.02393],[0.47721,1.4167,-0.69771,0.13785,0.70558,-0.02892],[0.47721,1.4293,-0.69635,0.13785,0.69483,-0.03091],[0.47721,1.43902,-0.69384,0.13984,0.68618,-0.0351],[0.47721,1.44983,-0.69267,0.14378,0.6771,-0.03789],[0.47721,1.45758,-0.69112,0.1464,0.67316,-0.03939],[0.47721,1.46398,-0.69112,0.14863,0.66401,-0.04316],[0.47721,1.46943,-0.69012,0.15116,0.65966,-0.0454],[0.47721,1.47098,-0.68867,0.1538,0.65534,-0.04864],[0.47721,1.47358,-0.68776,0.15528,0.65078,-0.04958],[0.47721,1.47589,-0.68612,0.15628,0.64905,-0.05173],[0.47721,1.47589,-0.68612,0.15628,0.64905,-0.05173],[0.47721,1.47634,-0.68612,0.15628,0.64905,-0.05173],[0.47721,1.48049,-0.68235,0.15771,0.64497,-0.05356],[0.47578,1.48252,-0.6807,0.15771,0.64324,-0.05356],[0.47515,1.48252,-0.6807,0.15771,0.63807,-0.05356],[0.47347,1.48252,-0.67823,0.15771,0.63807,-0.05589],[0.47347,1.48252,-0.67647,0.15771,0.63807,-0.05716],[0.47134,1.48072,-0.67584,0.15975,0.63677,-0.05973],[0.46953,1.47461,-0.67584,0.15975,0.63677,-0.06074],[0.46115,1.46287,-0.67584,0.15696,0.63888,-0.06395],[0.44897,1.44543,-0.67584,0.15099,0.64326,-0.0691],[0.42961,1.41995,-0.67337,0.1391,0.65619,-0.07447],[0.41153,1.39522,-0.67337,0.12764,0.66789,-0.07898],[0.386,1.36312,-0.67337,0.11502,0.68551,-0.08777],[0.35898,1.3298,-0.68019,0.09746,0.70377,-0.09816],[0.33392,1.30081,-0.68673,0.0833,0.71815,-0.10647],[0.3072,1.27126,-0.69893,0.06576,0.74236,-0.12104],[0.2729,1.2359,-0.71298,0.04191,0.76342,-0.1397],[0.24475,1.20988,-0.73084,0.0192,0.7836,-0.15895],[0.21351,1.17892,-0.74992,0,0.80948,-0.17952],[0.18246,1.14764,-0.77295,-0.02859,0.83322,-0.20471],[0.15732,1.11914,-0.7932,-0.04882,0.85244,-0.22675],[0.12617,1.08856,-0.81376,-0.0643,0.8787,-0.25354],[0.09486,1.062,-0.83191,-0.0643,0.89949,-0.28171],[0.06695,1.05301,-0.84854,-0.05751,0.91459,-0.3021],[0.04896,1.0627,-0.86481,-0.04204,0.93197,-0.3273],[0.05418,1.07455,-0.87809,-0.02262,0.9441,-0.34596],[0.06898,1.0875,-0.88753,0,0.94541,-0.36109],[0.08774,1.10698,-0.89818,0.02693,0.9514,-0.37181],[0.11259,1.12785,-0.90736,0.05056,0.95328,-0.37586],[0.13532,1.1515,-0.91696,0.07533,0.94511,-0.3782],[0.17026,1.18396,-0.92754,0.11175,0.93825,-0.3782],[0.20127,1.21595,-0.93955,0.14244,0.92817,-0.37556],[0.22935,1.24128,-0.94944,0.16998,0.91755,-0.36723],[0.26046,1.27376,-0.95817,0.19954,0.90768,-0.3562],[0.29199,1.30462,-0.96491,0.23229,0.89799,-0.34634],[0.31671,1.32661,-0.96997,0.25588,0.89336,-0.34003],[0.34448,1.33924,-0.97124,0.2647,0.89336,-0.33543],[0.35079,1.34136,-0.9741,0.25962,0.89336,-0.33397],[0.33458,1.3435,-0.97976,0.23565,0.89267,-0.33397],[0.30397,1.34787,-0.98499,0.21541,0.89097,-0.33652],[0.2748,1.35523,-0.99262,0.19668,0.8883,-0.34493],[0.25175,1.36202,-1.00241,0.18103,0.88373,-0.35345],[0.22223,1.37823,-1.01592,0.16005,0.87935,-0.36533],[0.19494,1.39956,-1.03556,0.14507,0.86715,-0.38144],[0.17963,1.40982,-1.04465,0.13975,0.86436,-0.38612],[0.1641,1.42946,-1.06078,0.13797,0.86219,-0.39629],[0.14868,1.44676,-1.07905,0.13277,0.85725,-0.40973],[0.13107,1.464,-1.09488,0.12858,0.85409,-0.42268],[0.11805,1.48266,-1.10853,0.12613,0.85409,-0.43246],[0.10816,1.50029,-1.12551,0.13046,0.85409,-0.44457],[0.10338,1.51676,-1.13825,0.13015,0.85183,-0.45387],[0.09399,1.53481,-1.15223,0.13249,0.85183,-0.46414],[0.0898,1.5472,-1.16192,0.13249,0.85183,-0.47054],[0.07796,1.56319,-1.17459,0.13439,0.85572,-0.47909],[0.06889,1.58054,-1.18599,0.13439,0.8557,-0.48827],[0.05796,1.59235,-1.19607,0.13439,0.85992,-0.49866],[0.04903,1.60403,-1.20332,0.13259,0.85992,-0.50653],[0.0418,1.61734,-1.21754,0.13259,0.85992,-0.51508],[0.03533,1.63061,-1.23044,0.13259,0.85992,-0.52292],[0.03133,1.64496,-1.24116,0.13516,0.85992,-0.53187],[0.02901,1.66096,-1.25454,0.13699,0.85767,-0.53863],[0.0269,1.67901,-1.26583,0.13699,0.85767,-0.5459],[0.02505,1.69342,-1.27285,0.14087,0.85767,-0.5521],[0.02299,1.71161,-1.27901,0.14279,0.85956,-0.55917],[0.01876,1.72786,-1.28414,0.14293,0.86432,-0.56591],[0.01639,1.73896,-1.28687,0.14427,0.86828,-0.57036],[0.01206,1.74687,-1.29137,0.14427,0.86998,-0.57704],[0.00836,1.75306,-1.29374,0.14427,0.87481,-0.58168],[0.00557,1.76002,-1.29858,0.14427,0.87907,-0.58633],[0.00323,1.76034,-1.30285,0.14427,0.8813,-0.59055],[0,1.76416,-1.30723,0.14516,0.88371,-0.59235],[-0.00138,1.76996,-1.30879,0.14516,0.88591,-0.59847],[-0.00504,1.77399,-1.31139,0.14516,0.88977,-0.60118],[-0.00548,1.77826,-1.31383,0.14516,0.89157,-0.60549],[-0.00744,1.78228,-1.31586,0.14676,0.89553,-0.60547],[-0.00958,1.7862,-1.31776,0.14676,0.8979,-0.61094],[-0.00958,1.78802,-1.31776,0.14676,0.90003,-0.6132],[-0.01148,1.79022,-1.31776,0.14676,0.90495,-0.61507],[-0.01157,1.79188,-1.31776,0.14676,0.90658,-0.61694],[-0.01333,1.79188,-1.31919,0.14676,0.90872,-0.6195],[-0.01333,1.79188,-1.3201,0.14676,0.91066,-0.62102],[-0.01333,1.79188,-1.3201,0.14676,0.91523,-0.6234],[-0.01333,1.79188,-1.32244,0.14484,0.91523,-0.62542],[-0.01333,1.79188,-1.32422,0.14484,0.91523,-0.62542],[-0.01333,1.78741,-1.32654,0.14484,0.91712,-0.6268],[-0.01133,1.77777,-1.33307,0.14668,0.91907,-0.6268],[-0.00915,1.76692,-1.33996,0.14875,0.92593,-0.6268],[-0.0073,1.7457,-1.35198,0.15231,0.93874,-0.6268],[-0.00569,1.71489,-1.36696,0.15844,0.95511,-0.62403],[-0.00298,1.6881,-1.37871,0.162,0.96775,-0.62169],[0.00082,1.65492,-1.39947,0.16917,0.99892,-0.61397],[0.00646,1.62522,-1.41599,0.17623,1.02507,-0.60701],[0.01372,1.59705,-1.42932,0.18366,1.05455,-0.60059],[0.02243,1.5657,-1.43805,0.19602,1.08497,-0.58636],[0.03122,1.53284,-1.44232,0.20605,1.11858,-0.57535],[0.03547,1.50268,-1.44382,0.21244,1.14483,-0.56879]],"opening":[0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0844,0.0789,0.0684,0.0634,0.0598,0.0547,0.0412,0.0225,0.0077,0.0064,0.0062,0.0062,0.006,0.0055,0.0047,0.0039,0.0031,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.0029,0.0029,0.0029,0.0029,0.0029,0.0029,0.0029,0.0029,0.0029,0.0029,0.0029,0.0029,0.0029,0.0029,0.0029,0.0029,0.0029,0.0029,0.0029,0.0029,0.0029,0.0029,0.0028,0.0028,0.0028,0.0028,0.0028,0.0028,0.0028,0.0028,0.0028,0.0028,0.0202,0.0297,0.0373,0.0505,0.0536,0.057,0.0678,0.0769,0.0824,0.0841,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845]},{"fps":15,"origin":[[0,0,0.123,0,0,0],[0,0,0,1.5708,-0.1359,-3.1416],[0.28503,0,0,0,0,-1.7939],[-0.021984,-0.25075,0,1.5708,0,0],[0,0,0,-1.5708,0,0],[0.000088259,-0.091,0,1.5708,0,0]],"xyz":[[0.19859,0.12151,0.18405],[0.19859,0.12151,0.18405],[0.19859,0.12151,0.18405],[0.19859,0.12151,0.18405],[0.19859,0.12151,0.18405],[0.19859,0.12151,0.18405],[0.19859,0.12151,0.18405],[0.19544,0.11905,0.18447],[0.19693,0.12013,0.18413],[0.20076,0.12236,0.18026],[0.20522,0.12396,0.17467],[0.20963,0.12525,0.17026],[0.21261,0.12635,0.16131],[0.21566,0.12769,0.15371],[0.21657,0.12807,0.14532],[0.21821,0.12981,0.13643],[0.2193,0.13235,0.12839],[0.22035,0.13465,0.12184],[0.2207,0.13674,0.11493],[0.2206,0.13735,0.10773],[0.21998,0.13713,0.10134],[0.22004,0.13672,0.09515],[0.21899,0.13575,0.08986],[0.21764,0.13421,0.08207],[0.21727,0.13356,0.07686],[0.21699,0.13262,0.07158],[0.21741,0.13238,0.06825],[0.21707,0.13176,0.06348],[0.21669,0.13148,0.05888],[0.21671,0.13106,0.05486],[0.21638,0.13056,0.05046],[0.21675,0.12941,0.04633],[0.21684,0.12907,0.04274],[0.21706,0.12861,0.04008],[0.2188,0.12932,0.03727],[0.2196,0.12926,0.03619],[0.22016,0.12973,0.03482],[0.22106,0.1295,0.03413],[0.22152,0.12998,0.03346],[0.22133,0.12962,0.03292],[0.22286,0.13008,0.03322],[0.22493,0.12984,0.03356],[0.22427,0.12933,0.03301],[0.22365,0.12903,0.03256],[0.22415,0.12853,0.03307],[0.22405,0.1275,0.03314],[0.225,0.12731,0.03425],[0.22629,0.12606,0.03578],[0.22742,0.12488,0.03711],[0.22998,0.12339,0.04025],[0.23323,0.12214,0.04355],[0.23664,0.12008,0.04795],[0.24272,0.11905,0.05526],[0.24844,0.11765,0.06353],[0.25441,0.11578,0.07335],[0.26037,0.11591,0.08582],[0.26505,0.11667,0.09739],[0.26938,0.11869,0.11246],[0.27343,0.12148,0.12952],[0.27591,0.12487,0.14528],[0.27708,0.12666,0.15403],[0.27683,0.12663,0.15341],[0.27632,0.1265,0.15309],[0.27725,0.12673,0.15366],[0.27685,0.12663,0.15342],[0.27785,0.12668,0.15577],[0.28042,0.12717,0.16073],[0.28045,0.12661,0.16205],[0.2837,0.12741,0.1683],[0.28812,0.12838,0.1762],[0.29206,0.13118,0.187],[0.29723,0.13516,0.20409],[0.30083,0.13883,0.22205],[0.30155,0.14157,0.23599],[0.30305,0.14401,0.2507],[0.30271,0.14564,0.26834],[0.30166,0.14768,0.28403],[0.29766,0.1484,0.29797],[0.29219,0.14876,0.31132],[0.28846,0.14909,0.31007],[0.28662,0.14941,0.30012],[0.2852,0.15114,0.28544],[0.28497,0.15362,0.26812],[0.2847,0.15562,0.24809],[0.28408,0.15595,0.22912],[0.28483,0.15549,0.20825],[0.28568,0.15177,0.19234],[0.28817,0.14624,0.17552],[0.29159,0.13995,0.16184],[0.29369,0.13255,0.1557],[0.29883,0.12367,0.15666],[0.30367,0.11324,0.15616],[0.30764,0.10337,0.15596],[0.31463,0.09288,0.15645],[0.32066,0.08236,0.15686],[0.32506,0.07429,0.15578],[0.33212,0.06339,0.15623],[0.33874,0.05603,0.15633],[0.34397,0.05062,0.15509],[0.35113,0.04471,0.15497],[0.35865,0.03831,0.15466],[0.36597,0.03331,0.15338],[0.37131,0.02994,0.1495],[0.37757,0.02523,0.14533],[0.38293,0.02306,0.14105],[0.3893,0.02186,0.13641],[0.39643,0.02226,0.13104],[0.39989,0.02194,0.12489],[0.40241,0.02291,0.11971],[0.40685,0.02277,0.11611],[0.40981,0.02343,0.11291],[0.41221,0.02534,0.11032],[0.41328,0.02619,0.10618],[0.41391,0.02678,0.10418],[0.41351,0.02727,0.10219],[0.41329,0.02815,0.10019],[0.41232,0.02955,0.09878],[0.41183,0.03064,0.09856],[0.4106,0.03125,0.09871],[0.41035,0.03048,0.0993],[0.40796,0.03002,0.09919],[0.40655,0.02949,0.09953],[0.40508,0.02949,0.10027],[0.40275,0.02892,0.10164],[0.40253,0.02808,0.1057],[0.4022,0.02833,0.11001],[0.40337,0.02885,0.11994],[0.40459,0.03024,0.1338],[0.4064,0.0326,0.15],[0.40637,0.0352,0.16768],[0.40499,0.03892,0.18488],[0.40375,0.04232,0.1999],[0.39962,0.04904,0.21709],[0.39312,0.05788,0.23293],[0.38618,0.06678,0.24754],[0.37589,0.07958,0.26011]],"joints":[[0.48255,0.97292,-0.8177,0.08074,1.00821,0.06618],[0.48255,0.97292,-0.8177,0.08074,1.00821,0.06618],[0.48255,0.97292,-0.8177,0.08074,1.00821,0.06618],[0.48255,0.97292,-0.8177,0.08074,1.00821,0.06618],[0.48255,0.97292,-0.8177,0.08074,1.00821,0.06618],[0.48255,0.97292,-0.8177,0.08074,1.00821,0.06618],[0.48255,0.97292,-0.8177,0.08074,1.00821,0.06618],[0.47883,0.96075,-0.81516,0.08074,1.02198,0.06821],[0.47883,0.96583,-0.81516,0.08254,1.01446,0.06821],[0.47883,0.98955,-0.81516,0.08444,0.99934,0.06316],[0.477,1.01727,-0.81257,0.08444,0.98103,0.05887],[0.4727,1.04025,-0.8103,0.08645,0.96232,0.05241],[0.47037,1.07312,-0.80311,0.08845,0.94942,0.04655],[0.46841,1.10245,-0.7972,0.09139,0.92836,0.04292],[0.46665,1.13188,-0.79238,0.09383,0.9219,0.03861],[0.46665,1.16283,-0.78432,0.09978,0.90419,0.03622],[0.46878,1.19342,-0.7795,0.10865,0.8887,0.03358],[0.47091,1.21735,-0.7739,0.11538,0.87322,0.02958],[0.4733,1.24168,-0.76824,0.12313,0.85933,0.02824],[0.4733,1.25967,-0.7591,0.12837,0.8439,0.02309],[0.4733,1.27969,-0.75004,0.13001,0.83418,0.02119],[0.47113,1.2968,-0.74105,0.13266,0.82048,0.0182],[0.46892,1.30867,-0.73154,0.13484,0.81175,0.01525],[0.467,1.32774,-0.71899,0.13484,0.79905,0.01258],[0.46508,1.34066,-0.70935,0.13717,0.78524,0.00983],[0.46344,1.35464,-0.70077,0.13708,0.77233,0.00625],[0.46159,1.36485,-0.69598,0.13907,0.76163,0],[0.46113,1.37748,-0.68778,0.13912,0.74829,0],[0.46113,1.39029,-0.68026,0.14066,0.73506,0],[0.45918,1.40321,-0.67539,0.14306,0.72456,0],[0.45918,1.41604,-0.66879,0.14306,0.71225,-0.00735],[0.45557,1.42904,-0.66342,0.14306,0.70026,-0.00735],[0.45553,1.43937,-0.65726,0.14306,0.68682,-0.01115],[0.45424,1.44883,-0.65497,0.14306,0.6797,-0.01328],[0.45424,1.46079,-0.65307,0.14509,0.66364,-0.01571],[0.45333,1.46487,-0.65174,0.14509,0.6564,-0.0178],[0.45333,1.46931,-0.64895,0.14825,0.64734,-0.01986],[0.45173,1.47133,-0.64708,0.14825,0.64164,-0.02211],[0.45173,1.47479,-0.64708,0.15078,0.63624,-0.02386],[0.45099,1.47526,-0.64497,0.15078,0.63401,-0.02611],[0.45099,1.47526,-0.64497,0.15034,0.62685,-0.02819],[0.44752,1.47526,-0.64497,0.15034,0.61917,-0.03086],[0.44684,1.47526,-0.64275,0.15034,0.61917,-0.03081],[0.44684,1.47526,-0.6409,0.15034,0.61917,-0.03285],[0.44424,1.47325,-0.6409,0.15034,0.61917,-0.03487],[0.4408,1.47093,-0.63877,0.15034,0.61917,-0.03752],[0.43874,1.46691,-0.63877,0.15034,0.61748,-0.03752],[0.43223,1.461,-0.63877,0.15034,0.61748,-0.04011],[0.42698,1.45576,-0.63877,0.14895,0.61748,-0.04477],[0.41895,1.44548,-0.64075,0.14642,0.61748,-0.04477],[0.41075,1.43988,-0.64305,0.14366,0.61748,-0.04868],[0.40022,1.42459,-0.65003,0.13999,0.61985,-0.05112],[0.38799,1.40857,-0.66136,0.13971,0.62067,-0.05559],[0.37704,1.38975,-0.67364,0.13547,0.62462,-0.06147],[0.36449,1.36843,-0.68934,0.13067,0.63287,-0.06901],[0.35771,1.34287,-0.70944,0.12832,0.64321,-0.07437],[0.35371,1.32017,-0.72808,0.12832,0.65281,-0.08234],[0.35371,1.29212,-0.75398,0.12832,0.67001,-0.08868],[0.35559,1.26213,-0.78304,0.13015,0.68743,-0.09734],[0.35997,1.23543,-0.80961,0.1345,0.70319,-0.10257],[0.36163,1.22159,-0.82488,0.1383,0.71218,-0.10189],[0.36163,1.22344,-0.82544,0.1383,0.71449,-0.10189],[0.36163,1.22344,-0.82544,0.1383,0.71719,-0.10189],[0.36163,1.22344,-0.82544,0.1383,0.7123,-0.10189],[0.36163,1.22344,-0.82544,0.1383,0.7144,-0.10189],[0.36163,1.22068,-0.82969,0.13621,0.7144,-0.10189],[0.36163,1.21412,-0.83542,0.13429,0.70691,-0.09994],[0.36163,1.21267,-0.8401,0.12968,0.71328,-0.10252],[0.36163,1.20791,-0.8516,0.12758,0.70892,-0.10252],[0.36163,1.20346,-0.8667,0.12413,0.70213,-0.10474],[0.36631,1.19592,-0.88731,0.12284,0.69827,-0.10601],[0.37259,1.18178,-0.91618,0.12284,0.68974,-0.11025],[0.37905,1.16679,-0.94803,0.12284,0.6882,-0.11023],[0.38509,1.15576,-0.97803,0.12284,0.70096,-0.11215],[0.38992,1.14473,-1.00611,0.12284,0.70464,-0.11215],[0.3946,1.12708,-1.03817,0.12182,0.71483,-0.11215],[0.40151,1.11345,-1.06884,0.12015,0.72559,-0.11215],[0.40701,1.09455,-1.09485,0.12015,0.74519,-0.11215],[0.41349,1.07233,-1.11703,0.12015,0.76442,-0.10622],[0.41783,1.0688,-1.12005,0.12015,0.78487,-0.10097],[0.41972,1.0802,-1.11462,0.12015,0.80721,-0.09837],[0.42549,1.09931,-1.10078,0.12015,0.8231,-0.09427],[0.43038,1.12511,-1.08052,0.12435,0.82744,-0.0887],[0.43424,1.15675,-1.05702,0.12818,0.82964,-0.08351],[0.43424,1.18564,-1.03229,0.13169,0.82861,-0.0765],[0.43237,1.22077,-1.00325,0.13258,0.81551,-0.0733],[0.42226,1.24713,-0.98143,0.13062,0.80807,-0.06847],[0.40855,1.2784,-0.95899,0.12224,0.79327,-0.06664],[0.39125,1.30802,-0.94382,0.11418,0.77974,-0.06664],[0.37413,1.31757,-0.93438,0.10128,0.77496,-0.07163],[0.3512,1.31362,-0.93014,0.08515,0.76194,-0.08072],[0.32428,1.31345,-0.92623,0.06828,0.75264,-0.0924],[0.29826,1.31345,-0.92445,0.05447,0.74761,-0.09997],[0.26941,1.31912,-0.92663,0.03815,0.733,-0.11521],[0.24019,1.3253,-0.93044,0.02468,0.72319,-0.13242],[0.21839,1.33366,-0.93255,0.0141,0.71499,-0.14448],[0.1886,1.34411,-0.93892,0,0.70084,-0.16146],[0.16392,1.35811,-0.94805,0,0.68799,-0.17954],[0.1461,1.37326,-0.95571,0,0.67808,-0.19209],[0.12664,1.39052,-0.96684,0,0.66281,-0.20724],[0.10861,1.40986,-0.97979,-0.00578,0.6479,-0.223],[0.09287,1.43023,-0.99009,-0.00578,0.62916,-0.23918],[0.08044,1.45419,-1.00068,0,0.62053,-0.25494],[0.06672,1.47979,-1.01077,0,0.60654,-0.27112],[0.0603,1.501,-1.01924,0,0.59519,-0.28218],[0.05419,1.53167,-1.03233,0.00595,0.58297,-0.29957],[0.05192,1.56306,-1.04622,0.01356,0.56526,-0.31571],[0.0495,1.58834,-1.05613,0.01758,0.56233,-0.32474],[0.04962,1.60766,-1.06149,0.02435,0.55681,-0.33441],[0.04747,1.62827,-1.07252,0.02899,0.54971,-0.34322],[0.04747,1.64356,-1.07895,0.03367,0.54318,-0.35301],[0.04934,1.6577,-1.08804,0.04248,0.54318,-0.35985],[0.04934,1.67154,-1.09251,0.04924,0.54318,-0.36886],[0.04934,1.67862,-1.09511,0.05405,0.54318,-0.37422],[0.04934,1.6837,-1.09664,0.05805,0.54693,-0.38111],[0.04934,1.6895,-1.09893,0.06517,0.55081,-0.38807],[0.05143,1.69185,-1.09893,0.06959,0.55507,-0.39059],[0.05334,1.69185,-1.09893,0.07215,0.55723,-0.39472],[0.05334,1.68986,-1.09893,0.07695,0.56362,-0.40075],[0.05143,1.68796,-1.09893,0.07695,0.5654,-0.40534],[0.04964,1.68402,-1.09685,0.07901,0.57498,-0.40966],[0.04747,1.68019,-1.09455,0.08196,0.57936,-0.413],[0.04747,1.67527,-1.09221,0.08196,0.58374,-0.41769],[0.04533,1.66684,-1.08828,0.08428,0.59076,-0.41987],[0.0432,1.65613,-1.08828,0.08428,0.5932,-0.42452],[0.0432,1.64586,-1.0906,0.08561,0.59903,-0.42759],[0.0432,1.62677,-1.09933,0.08826,0.60655,-0.42951],[0.04496,1.60048,-1.11177,0.09168,0.61717,-0.43146],[0.0489,1.57191,-1.12682,0.09582,0.62483,-0.43146],[0.05334,1.54018,-1.14558,0.09934,0.64282,-0.43366],[0.0599,1.50891,-1.16427,0.10474,0.66335,-0.43366],[0.06583,1.48332,-1.1819,0.11008,0.68,-0.43366],[0.07882,1.451,-1.20155,0.11858,0.70632,-0.43101],[0.0961,1.41771,-1.21819,0.13102,0.73581,-0.42647],[0.11369,1.387,-1.23402,0.14418,0.76358,-0.41877],[0.14045,1.35404,-1.24421,0.16239,0.79489,-0.40399]],"opening":[0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0834,0.0665,0.0565,0.0489,0.034,0.0137,0.008,0.0068,0.0068,0.0068,0.0068,0.0067,0.0065,0.0062,0.0054,0.0048,0.0037,0.0032,0.0032,0.0032,0.0032,0.0032,0.0032,0.0032,0.0032,0.0032,0.0032,0.0032,0.0032,0.0032,0.0032,0.0032,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.012,0.0556,0.0769,0.0822,0.0839,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845]},{"fps":15,"origin":[[0,0,0.123,0,0,0],[0,0,0,1.5708,-0.1359,-3.1416],[0.28503,0,0,0,0,-1.7939],[-0.021984,-0.25075,0,1.5708,0,0],[0,0,0,-1.5708,0,0],[0.000088259,-0.091,0,1.5708,0,0]],"xyz":[[0.19864,0.12137,0.18417],[0.19864,0.12137,0.18417],[0.19864,0.12137,0.18417],[0.19864,0.12137,0.18417],[0.19864,0.12137,0.18417],[0.19864,0.12137,0.18417],[0.19864,0.12137,0.18417],[0.19864,0.12137,0.18417],[0.19864,0.12137,0.18417],[0.19707,0.11966,0.18589],[0.19725,0.11931,0.18553],[0.19981,0.12133,0.18188],[0.20232,0.12303,0.17652],[0.20387,0.1239,0.17426],[0.20512,0.12436,0.17148],[0.20521,0.12539,0.16869],[0.20514,0.12561,0.16318],[0.206,0.12605,0.15939],[0.20589,0.12594,0.15483],[0.20567,0.12578,0.15027],[0.20569,0.12576,0.14889],[0.20516,0.12586,0.14354],[0.20469,0.12446,0.1378],[0.20567,0.1247,0.13446],[0.20507,0.12328,0.12844],[0.20528,0.1221,0.12259],[0.20514,0.12102,0.11582],[0.20543,0.11964,0.10851],[0.20502,0.11863,0.1006],[0.20598,0.11879,0.09578],[0.20736,0.1187,0.09039],[0.20916,0.11957,0.08579],[0.211,0.12079,0.0828],[0.21201,0.12106,0.0764],[0.21435,0.12241,0.07239],[0.21483,0.12225,0.06861],[0.21754,0.12304,0.06453],[0.21824,0.12347,0.06151],[0.21962,0.12463,0.05807],[0.21971,0.12473,0.05315],[0.21983,0.12522,0.04887],[0.22034,0.12584,0.04484],[0.2208,0.12618,0.04161],[0.22089,0.12634,0.03939],[0.22037,0.12603,0.0369],[0.2212,0.1261,0.03604],[0.22115,0.12656,0.03448],[0.2212,0.12638,0.03399],[0.22172,0.12673,0.03362],[0.22218,0.12651,0.03347],[0.22233,0.12624,0.03303],[0.22239,0.12622,0.03284],[0.222,0.12618,0.03238],[0.22288,0.1262,0.03255],[0.22358,0.12614,0.0336],[0.22348,0.1257,0.0337],[0.22382,0.1255,0.03426],[0.22408,0.12482,0.03499],[0.22487,0.12357,0.03637],[0.22566,0.1229,0.03861],[0.22649,0.12083,0.04261],[0.22775,0.11756,0.04767],[0.23006,0.11572,0.05423],[0.23431,0.11266,0.0643],[0.23874,0.10923,0.0752],[0.24255,0.10594,0.08473],[0.24653,0.10316,0.09762],[0.25201,0.1006,0.11317],[0.25539,0.09875,0.12622],[0.25785,0.09661,0.14148],[0.25916,0.09581,0.15759],[0.25904,0.09588,0.16882],[0.25715,0.0953,0.17647],[0.25641,0.09508,0.17858],[0.25674,0.09516,0.17882],[0.25674,0.09516,0.17882],[0.25892,0.09587,0.18308],[0.26153,0.09697,0.18587],[0.26112,0.09649,0.18581],[0.26383,0.0968,0.19203],[0.27002,0.09831,0.20167],[0.27522,0.09989,0.21207],[0.28387,0.10205,0.22553],[0.29012,0.10351,0.23637],[0.2956,0.10581,0.24781],[0.2998,0.10761,0.25997],[0.30238,0.11162,0.27163],[0.30362,0.11358,0.28512],[0.30306,0.11582,0.29927],[0.30213,0.11735,0.3106],[0.30058,0.11961,0.3238],[0.29866,0.12157,0.3324],[0.29738,0.12175,0.34053],[0.29775,0.12221,0.34687],[0.29849,0.12317,0.35078],[0.29948,0.12417,0.35394],[0.30124,0.1258,0.34596],[0.3016,0.12716,0.32667],[0.30099,0.12826,0.30701],[0.30012,0.13051,0.28779],[0.29791,0.13209,0.27113],[0.29494,0.13325,0.25798],[0.29093,0.13395,0.24379],[0.289,0.13381,0.2351],[0.28633,0.13401,0.22566],[0.28423,0.13398,0.21562],[0.28194,0.13384,0.20638],[0.28156,0.13423,0.20026],[0.28077,0.13506,0.19205],[0.27885,0.13551,0.18441],[0.27886,0.13534,0.18206],[0.27929,0.13546,0.18231],[0.27929,0.13546,0.18231],[0.27929,0.13546,0.18231],[0.27929,0.13546,0.18231],[0.28003,0.13425,0.18471],[0.28066,0.13205,0.18329],[0.28325,0.12688,0.18083],[0.28797,0.1216,0.1802],[0.29323,0.11484,0.17937],[0.30164,0.10453,0.18071],[0.31106,0.09342,0.18301],[0.31852,0.08398,0.1837],[0.32722,0.07315,0.18529],[0.3364,0.06352,0.18745],[0.34422,0.05457,0.18892],[0.35254,0.04688,0.1892],[0.36089,0.04049,0.18973],[0.36658,0.03709,0.18882],[0.37293,0.03591,0.18653],[0.37902,0.03557,0.18286],[0.38342,0.03535,0.17797],[0.38739,0.03485,0.17154],[0.39021,0.03379,0.16436],[0.3913,0.032,0.15917],[0.39214,0.03006,0.15102],[0.39197,0.02846,0.14686],[0.39165,0.02714,0.1444],[0.38941,0.02476,0.14005],[0.38762,0.02093,0.13602],[0.38636,0.01881,0.13426],[0.38518,0.01593,0.13093],[0.38427,0.01327,0.12881],[0.38508,0.01168,0.12894],[0.38572,0.00979,0.12702],[0.38712,0.00852,0.12482],[0.38936,0.00901,0.12369],[0.39186,0.01156,0.12246],[0.39257,0.01439,0.11925],[0.39343,0.01636,0.11729],[0.3943,0.0176,0.11449],[0.39484,0.01801,0.113],[0.39417,0.01872,0.11066],[0.39396,0.01933,0.10941],[0.39396,0.0193,0.10916],[0.39307,0.01928,0.10736],[0.39292,0.01953,0.10697],[0.39291,0.01947,0.1061],[0.39242,0.01976,0.10556],[0.39201,0.02021,0.10349],[0.39229,0.02106,0.10336],[0.39228,0.02106,0.10299],[0.39228,0.02106,0.10299],[0.39164,0.02202,0.10181],[0.39089,0.02236,0.10064],[0.39133,0.02234,0.10085],[0.39133,0.02234,0.10085],[0.39171,0.02232,0.10103],[0.39171,0.02232,0.10103],[0.39171,0.02232,0.10103],[0.39171,0.02232,0.10103],[0.39171,0.02232,0.10103],[0.39175,0.02232,0.10173],[0.39349,0.02208,0.10522],[0.39569,0.02214,0.1122],[0.39926,0.02226,0.12355],[0.40119,0.02237,0.13392],[0.40303,0.02278,0.14649],[0.40527,0.0232,0.16215],[0.40713,0.02404,0.17798],[0.40764,0.02594,0.19822],[0.40679,0.0314,0.2198],[0.40519,0.03612,0.23939],[0.40085,0.0436,0.26208],[0.39449,0.05136,0.28368],[0.38727,0.05889,0.303]],"joints":[[0.48232,0.97187,-0.81715,0.08027,1.00747,0.06618],[0.48232,0.97187,-0.81715,0.08027,1.00747,0.06618],[0.48232,0.97187,-0.81715,0.08027,1.00747,0.06618],[0.48232,0.97187,-0.81715,0.08027,1.00747,0.06618],[0.48232,0.97187,-0.81715,0.08027,1.00747,0.06618],[0.48232,0.97187,-0.81715,0.08027,1.00747,0.06618],[0.48232,0.97187,-0.81715,0.08027,1.00747,0.06618],[0.48232,0.97187,-0.81715,0.08027,1.00747,0.06618],[0.48232,0.97187,-0.81715,0.08027,1.00747,0.06618],[0.47462,0.96091,-0.81715,0.08501,1.01564,0.07243],[0.4766,0.96019,-0.81517,0.08074,1.01332,0.06713],[0.48171,0.98053,-0.81517,0.07821,1.00308,0.05979],[0.48857,1.00477,-0.81322,0.07205,0.99189,0.04625],[0.49332,1.01662,-0.81322,0.06657,0.9863,0.0362],[0.49581,1.02955,-0.81322,0.06255,0.98276,0.02815],[0.50103,1.03919,-0.81102,0.0606,0.97958,0.01703],[0.50354,1.05373,-0.80388,0.05882,0.97457,0.00731],[0.50354,1.06605,-0.80039,0.05882,0.97053,0],[0.50354,1.07929,-0.79496,0.05882,0.96517,0],[0.50354,1.09027,-0.78798,0.05882,0.96005,-0.00763],[0.50354,1.09312,-0.78515,0.05882,0.95709,-0.00714],[0.50354,1.10474,-0.7754,0.061,0.94895,-0.01265],[0.4995,1.1175,-0.76611,0.061,0.94428,-0.01595],[0.49747,1.12689,-0.75999,0.0628,0.93311,-0.01834],[0.49367,1.14014,-0.74967,0.0628,0.92656,-0.02356],[0.48936,1.15326,-0.73833,0.0628,0.91433,-0.02347],[0.48606,1.16975,-0.72651,0.0628,0.90185,-0.02639],[0.47958,1.18815,-0.71344,0.06468,0.88577,-0.03018],[0.47595,1.20864,-0.69995,0.06644,0.86973,-0.03032],[0.47349,1.22381,-0.69242,0.06903,0.8535,-0.03461],[0.46955,1.24175,-0.6848,0.07156,0.83505,-0.03848],[0.46841,1.26027,-0.68045,0.07418,0.81683,-0.04011],[0.46717,1.27193,-0.67598,0.07894,0.79842,-0.04281],[0.46597,1.295,-0.66933,0.081,0.77943,-0.04492],[0.46478,1.31193,-0.66521,0.08573,0.75965,-0.04671],[0.46222,1.32477,-0.66066,0.08858,0.74597,-0.04876],[0.45951,1.34221,-0.65691,0.09203,0.7233,-0.05269],[0.45951,1.35371,-0.65413,0.09369,0.71213,-0.05269],[0.45951,1.36857,-0.65178,0.09845,0.6963,-0.05705],[0.45951,1.38597,-0.64701,0.10043,0.68288,-0.05821],[0.45951,1.40153,-0.64298,0.10482,0.66993,-0.06103],[0.45951,1.41642,-0.63884,0.10926,0.6549,-0.06103],[0.45951,1.42791,-0.63502,0.11189,0.64298,-0.06391],[0.45951,1.43564,-0.63237,0.11348,0.63403,-0.06391],[0.45951,1.44274,-0.62835,0.11455,0.62734,-0.06569],[0.45825,1.44674,-0.62713,0.1161,0.61816,-0.06786],[0.45825,1.45033,-0.6231,0.12055,0.61158,-0.06786],[0.45825,1.4515,-0.6219,0.11959,0.60921,-0.07001],[0.45825,1.45285,-0.62066,0.12113,0.60381,-0.07205],[0.457,1.45285,-0.6194,0.12113,0.60032,-0.0717],[0.45571,1.45285,-0.61669,0.12221,0.5958,-0.07233],[0.45571,1.45285,-0.61544,0.12221,0.59346,-0.07425],[0.45454,1.45285,-0.61301,0.12605,0.59128,-0.07659],[0.45454,1.45285,-0.61301,0.12385,0.58753,-0.07672],[0.45323,1.44897,-0.61301,0.12385,0.58645,-0.07823],[0.45183,1.44738,-0.61183,0.12385,0.58645,-0.07823],[0.45057,1.4452,-0.61183,0.12385,0.58645,-0.07917],[0.44773,1.44112,-0.61059,0.12385,0.58645,-0.08079],[0.44199,1.43442,-0.60924,0.12385,0.58645,-0.08079],[0.43813,1.42525,-0.60924,0.12385,0.58835,-0.08079],[0.42876,1.40792,-0.60924,0.12385,0.5961,-0.08079],[0.41518,1.38583,-0.60924,0.12189,0.60575,-0.08262],[0.4052,1.36256,-0.61359,0.11999,0.61488,-0.08262],[0.39052,1.32978,-0.6224,0.1128,0.6268,-0.08681],[0.37593,1.29765,-0.63528,0.1028,0.64256,-0.09528],[0.3617,1.27189,-0.64849,0.09575,0.65759,-0.09769],[0.34933,1.23922,-0.66775,0.08821,0.6786,-0.10542],[0.33643,1.2069,-0.69183,0.08074,0.69703,-0.11462],[0.32699,1.17803,-0.71492,0.07723,0.71588,-0.12516],[0.31868,1.14726,-0.74283,0.07144,0.74318,-0.13198],[0.31327,1.11561,-0.77198,0.07144,0.77063,-0.13905],[0.31327,1.08731,-0.78418,0.07144,0.77976,-0.13905],[0.31327,1.05823,-0.78418,0.07144,0.78259,-0.13905],[0.31327,1.04971,-0.78418,0.07144,0.78425,-0.13905],[0.31327,1.04971,-0.78418,0.07144,0.78241,-0.13905],[0.31327,1.04971,-0.78418,0.07144,0.78241,-0.13905],[0.31327,1.04971,-0.79533,0.07144,0.78241,-0.14109],[0.31327,1.04971,-0.79837,0.07383,0.77042,-0.14111],[0.31191,1.04971,-0.79983,0.07383,0.7751,-0.14286],[0.31105,1.04718,-0.81416,0.07191,0.7751,-0.14734],[0.31105,1.04718,-0.83339,0.07009,0.75993,-0.15226],[0.31105,1.04718,-0.85704,0.07009,0.75314,-0.16345],[0.31105,1.0536,-0.88848,0.06758,0.73534,-0.173],[0.31105,1.05828,-0.91391,0.06491,0.72361,-0.1841],[0.31285,1.06486,-0.94483,0.06493,0.71958,-0.19312],[0.31482,1.06748,-0.97573,0.06493,0.71958,-0.202],[0.32172,1.06894,-1.00416,0.06887,0.71883,-0.20783],[0.32598,1.06474,-1.03542,0.06891,0.72552,-0.21817],[0.33081,1.05664,-1.06629,0.07299,0.73531,-0.22525],[0.33477,1.05001,-1.09144,0.07529,0.74433,-0.23084],[0.3413,1.04575,-1.12624,0.07741,0.76161,-0.23527],[0.34547,1.04477,-1.15368,0.08149,0.78245,-0.23705],[0.34594,1.04477,-1.18174,0.08414,0.80172,-0.23899],[0.34594,1.0539,-1.21051,0.08414,0.82268,-0.24082],[0.34594,1.06734,-1.24438,0.08606,0.85087,-0.24082],[0.34594,1.07945,-1.26955,0.0881,0.87019,-0.24082],[0.34594,1.10064,-1.27652,0.09184,0.89,-0.24082],[0.34594,1.12408,-1.258,0.09674,0.9146,-0.23901],[0.34594,1.14445,-1.2318,0.10259,0.92839,-0.23497],[0.34959,1.16431,-1.20105,0.10915,0.93077,-0.23307],[0.35177,1.17825,-1.17035,0.11765,0.93077,-0.22747],[0.35517,1.18791,-1.14535,0.1231,0.93256,-0.223],[0.35783,1.19499,-1.11368,0.13029,0.93061,-0.21363],[0.35835,1.19965,-1.0931,0.13251,0.92551,-0.20808],[0.36015,1.20346,-1.06891,0.1364,0.91843,-0.20365],[0.36245,1.21047,-1.04524,0.13724,0.90963,-0.19553],[0.36434,1.21623,-1.02238,0.13877,0.90073,-0.19066],[0.36638,1.22159,-1.00596,0.13952,0.88692,-0.18556],[0.36854,1.23037,-0.9858,0.14362,0.87087,-0.18099],[0.37303,1.23568,-0.96546,0.14362,0.85814,-0.17335],[0.37303,1.2374,-0.95824,0.14362,0.85074,-0.17096],[0.37303,1.2374,-0.95824,0.14362,0.84851,-0.17096],[0.37303,1.2374,-0.95824,0.14362,0.84851,-0.17096],[0.37303,1.2374,-0.95824,0.14362,0.84851,-0.17096],[0.37303,1.2374,-0.95824,0.14362,0.84851,-0.17096],[0.37109,1.23224,-0.96073,0.13888,0.84851,-0.17096],[0.36727,1.23423,-0.95892,0.13238,0.84851,-0.17096],[0.35552,1.24123,-0.95883,0.11989,0.84851,-0.17282],[0.34184,1.24768,-0.9607,0.10694,0.84015,-0.17932],[0.32371,1.25646,-0.96485,0.09294,0.83465,-0.1879],[0.2966,1.2658,-0.97433,0.0709,0.82489,-0.20012],[0.2666,1.27584,-0.98555,0.04972,0.81133,-0.21335],[0.24197,1.28774,-0.994,0.03424,0.80371,-0.22695],[0.21112,1.30191,-1.00856,0.01831,0.79063,-0.24222],[0.18209,1.31734,-1.02336,0.00976,0.77569,-0.25747],[0.15722,1.33324,-1.03861,0,0.76601,-0.27325],[0.13221,1.35305,-1.05285,0,0.7515,-0.29281],[0.1117,1.3745,-1.07039,0,0.73934,-0.30896],[0.10083,1.39183,-1.08141,0,0.72993,-0.3233],[0.09317,1.41483,-1.09441,0.00703,0.71997,-0.33695],[0.0883,1.44,-1.10638,0.01354,0.71019,-0.35116],[0.08419,1.46278,-1.11408,0.02033,0.70326,-0.36219],[0.0802,1.48751,-1.12027,0.02538,0.69698,-0.37441],[0.07461,1.51079,-1.12392,0.03176,0.69288,-0.38619],[0.06836,1.52545,-1.12539,0.0358,0.69288,-0.39539],[0.06199,1.54622,-1.12539,0.03943,0.69288,-0.40856],[0.05794,1.55497,-1.12338,0.03943,0.69288,-0.41537],[0.0539,1.55945,-1.12139,0.04143,0.69288,-0.42544],[0.04721,1.56388,-1.11549,0.0436,0.69764,-0.43254],[0.03737,1.56584,-1.10853,0.0436,0.69951,-0.44684],[0.03218,1.56813,-1.10446,0.0436,0.70003,-0.45441],[0.02478,1.5723,-1.09951,0.0436,0.70003,-0.4645],[0.01794,1.57446,-1.09579,0.0436,0.70003,-0.47133],[0.01386,1.57516,-1.09579,0.0436,0.69628,-0.47529],[0.00827,1.58015,-1.09432,0.04566,0.69152,-0.48648],[0.00426,1.58769,-1.09432,0.04791,0.68483,-0.49457],[0.00426,1.59471,-1.09642,0.05177,0.6767,-0.49805],[0.00859,1.60328,-1.1002,0.05828,0.6694,-0.50302],[0.01243,1.61094,-1.10064,0.0673,0.66719,-0.50629],[0.01609,1.61996,-1.10064,0.06999,0.66066,-0.50896],[0.01847,1.62761,-1.10064,0.07449,0.65682,-0.51095],[0.01847,1.63221,-1.10064,0.07772,0.65427,-0.51309],[0.01967,1.63651,-1.09877,0.07953,0.65424,-0.51522],[0.01967,1.63855,-1.09668,0.08416,0.65218,-0.51698],[0.01967,1.63855,-1.09542,0.08416,0.6504,-0.51698],[0.01967,1.64064,-1.09251,0.08416,0.6504,-0.52072],[0.01967,1.64126,-1.09202,0.08599,0.6504,-0.52075],[0.01967,1.64222,-1.08942,0.08599,0.64659,-0.52321],[0.01967,1.64222,-1.08772,0.08817,0.64659,-0.52321],[0.02093,1.64592,-1.08526,0.08817,0.64453,-0.52506],[0.02246,1.64647,-1.08481,0.0902,0.64226,-0.52695],[0.02246,1.64742,-1.08481,0.0902,0.64226,-0.52695],[0.02246,1.64742,-1.08481,0.0902,0.64226,-0.52695],[0.02496,1.64886,-1.08296,0.0902,0.64226,-0.52915],[0.02588,1.64988,-1.0806,0.0902,0.64226,-0.53128],[0.02588,1.64988,-1.0806,0.0902,0.64012,-0.53128],[0.02588,1.64988,-1.0806,0.0902,0.64012,-0.53128],[0.02588,1.64988,-1.0806,0.0902,0.63823,-0.53128],[0.02588,1.64988,-1.0806,0.0902,0.63823,-0.53128],[0.02588,1.64988,-1.0806,0.0902,0.63823,-0.53128],[0.02588,1.64988,-1.0806,0.0902,0.63823,-0.53128],[0.02588,1.64988,-1.0806,0.0902,0.63823,-0.53128],[0.02588,1.64808,-1.0806,0.0902,0.63823,-0.53128],[0.02588,1.64312,-1.08458,0.08835,0.63602,-0.53311],[0.02588,1.63138,-1.09151,0.08835,0.63602,-0.53683],[0.02588,1.61405,-1.10563,0.08835,0.63787,-0.53904],[0.02588,1.59605,-1.11528,0.08835,0.64188,-0.53904],[0.02588,1.57451,-1.12802,0.09032,0.64788,-0.54098],[0.02588,1.55025,-1.14693,0.0918,0.65712,-0.54098],[0.02588,1.5265,-1.16597,0.09657,0.66535,-0.54302],[0.02826,1.49531,-1.1908,0.10112,0.68108,-0.54302],[0.03634,1.46372,-1.21992,0.11355,0.70202,-0.54096],[0.04379,1.43489,-1.24493,0.12327,0.71796,-0.53559],[0.05644,1.4008,-1.27605,0.13655,0.74417,-0.52756],[0.0698,1.36764,-1.30744,0.15006,0.77489,-0.51787],[0.0836,1.33718,-1.33539,0.16218,0.80289,-0.50923]],"opening":[0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0838,0.0707,0.0605,0.0511,0.0408,0.0379,0.0327,0.0237,0.0112,0.007,0.0068,0.0068,0.0066,0.0065,0.0058,0.0049,0.0038,0.0032,0.0032,0.0032,0.0032,0.0032,0.0032,0.0032,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0061,0.0183,0.0306,0.0361,0.0387,0.0396,0.0408,0.0467,0.0579,0.072,0.0816,0.0838,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845]},{"fps":15,"origin":[[0,0,0.123,0,0,0],[0,0,0,1.5708,-0.1359,-3.1416],[0.28503,0,0,0,0,-1.7939],[-0.021984,-0.25075,0,1.5708,0,0],[0,0,0,-1.5708,0,0],[0.000088259,-0.091,0,1.5708,0,0]],"xyz":[[0.19838,0.1217,0.18423],[0.19838,0.1217,0.18423],[0.19838,0.1217,0.18423],[0.19838,0.1217,0.18423],[0.19838,0.1217,0.18423],[0.19838,0.1217,0.18423],[0.19838,0.1217,0.18423],[0.19838,0.1217,0.18423],[0.19863,0.12039,0.18459],[0.19901,0.12059,0.18294],[0.19986,0.12059,0.17781],[0.20196,0.12005,0.17046],[0.20399,0.11901,0.16342],[0.20652,0.11818,0.15518],[0.20837,0.11753,0.14751],[0.20992,0.11724,0.14135],[0.21205,0.11819,0.13597],[0.21359,0.11876,0.13069],[0.21467,0.11875,0.12647],[0.21612,0.11978,0.12133],[0.2171,0.11977,0.11492],[0.21938,0.12123,0.11099],[0.22083,0.12138,0.10475],[0.22302,0.12274,0.10023],[0.2239,0.12267,0.09523],[0.22551,0.12351,0.09057],[0.22658,0.1239,0.08507],[0.22804,0.12387,0.08207],[0.22885,0.12412,0.07772],[0.23041,0.12434,0.07387],[0.23097,0.12372,0.06947],[0.23171,0.12364,0.06529],[0.23327,0.12394,0.06103],[0.23375,0.12365,0.0579],[0.23479,0.12452,0.05534],[0.23557,0.12499,0.05338],[0.23646,0.12561,0.0528],[0.23747,0.12627,0.05124],[0.23738,0.12659,0.04971],[0.23788,0.12758,0.04995],[0.23861,0.12831,0.05],[0.23949,0.12873,0.05012],[0.23974,0.12952,0.05028],[0.24054,0.13023,0.05002],[0.24119,0.13054,0.04954],[0.24145,0.13088,0.04931],[0.24186,0.1311,0.04884],[0.24176,0.13107,0.04797],[0.24176,0.13107,0.04797],[0.24209,0.13131,0.04618],[0.2422,0.13177,0.04549],[0.24256,0.1323,0.04455],[0.24244,0.13216,0.04401],[0.24244,0.13216,0.04401],[0.24242,0.13215,0.04392],[0.24218,0.13295,0.04245],[0.24218,0.13321,0.04167],[0.24307,0.13397,0.04208],[0.24307,0.13397,0.04208],[0.24372,0.13374,0.04214],[0.24406,0.13411,0.04207],[0.24394,0.13405,0.0416],[0.24385,0.13434,0.04165],[0.24385,0.13434,0.04165],[0.24469,0.135,0.04287],[0.2453,0.13477,0.04515],[0.24587,0.13508,0.04713],[0.24786,0.13507,0.05096],[0.25041,0.13424,0.05514],[0.25278,0.13255,0.05984],[0.25602,0.13014,0.06474],[0.25979,0.12774,0.07158],[0.26256,0.12415,0.0764],[0.26719,0.11926,0.08432],[0.27111,0.11627,0.09277],[0.27329,0.11445,0.09941],[0.2752,0.11289,0.1057],[0.27749,0.11128,0.11106],[0.27815,0.11065,0.11556],[0.279,0.11097,0.11737],[0.27866,0.11091,0.11722],[0.27866,0.11091,0.11722],[0.27904,0.11098,0.11739],[0.27904,0.11098,0.11739],[0.27904,0.11098,0.11739],[0.27904,0.11098,0.11739],[0.27904,0.11098,0.11739],[0.28114,0.10836,0.11821],[0.28178,0.10737,0.11841],[0.28104,0.10584,0.11833],[0.28264,0.10296,0.11957],[0.28549,0.10007,0.12068],[0.28735,0.0961,0.12125],[0.29088,0.09158,0.12293],[0.29424,0.08649,0.12438],[0.29838,0.08094,0.12704],[0.30212,0.0776,0.12967],[0.3053,0.07543,0.13242],[0.3078,0.07298,0.13411],[0.31132,0.07023,0.13502],[0.31447,0.06672,0.13597],[0.31704,0.06355,0.13582],[0.32079,0.06058,0.13632],[0.32503,0.05703,0.13656],[0.32933,0.05452,0.13694],[0.33338,0.05149,0.13724],[0.33891,0.04989,0.1388],[0.3433,0.0484,0.14056],[0.34724,0.04609,0.14023],[0.35137,0.04539,0.14072],[0.35494,0.04328,0.14021],[0.3585,0.04208,0.14038],[0.36261,0.03995,0.13897],[0.36672,0.0376,0.13795],[0.36955,0.0356,0.13545],[0.37408,0.03228,0.13346],[0.37885,0.03059,0.13295],[0.38178,0.02911,0.13233],[0.38481,0.02788,0.13048],[0.38779,0.02664,0.12769],[0.39055,0.02704,0.12458],[0.3923,0.02677,0.12011],[0.39302,0.02718,0.11682],[0.39335,0.0277,0.11421],[0.39454,0.02704,0.11226],[0.39446,0.02736,0.11178],[0.39468,0.02674,0.11075],[0.39425,0.0263,0.1091],[0.39383,0.02659,0.10825],[0.39414,0.02589,0.10713],[0.39369,0.0258,0.10549],[0.3941,0.02589,0.10473],[0.39355,0.02565,0.10373],[0.39369,0.02526,0.10337],[0.39375,0.02528,0.10277],[0.39368,0.02473,0.10294],[0.39369,0.02475,0.10254],[0.39326,0.02476,0.10149],[0.39356,0.02414,0.10101],[0.39346,0.0244,0.1006],[0.39374,0.02441,0.10076],[0.39373,0.02443,0.10037],[0.39397,0.02472,0.09973],[0.3944,0.02474,0.09991],[0.39464,0.02475,0.09925],[0.3946,0.02475,0.09861],[0.3946,0.02475,0.09861],[0.3946,0.02475,0.09861],[0.39592,0.02479,0.10005],[0.39701,0.02481,0.10098],[0.39818,0.02485,0.10303],[0.39911,0.0252,0.10692],[0.39994,0.0253,0.11313],[0.4004,0.02461,0.12152],[0.40142,0.02427,0.13101],[0.40101,0.02435,0.13725],[0.40063,0.02411,0.14648],[0.40045,0.02553,0.16298],[0.3957,0.02771,0.17486],[0.38953,0.02974,0.18396],[0.38195,0.03374,0.19363],[0.37251,0.03929,0.20161],[0.36501,0.04205,0.20775],[0.35832,0.04183,0.21669],[0.35527,0.04167,0.22773],[0.35211,0.04149,0.23797],[0.34845,0.04128,0.24869],[0.3454,0.04111,0.2569],[0.34482,0.04108,0.2584]],"joints":[[0.48403,0.97185,-0.81749,0.08037,1.00803,0.06631],[0.48403,0.97185,-0.81749,0.08037,1.00803,0.06631],[0.48403,0.97185,-0.81749,0.08037,1.00803,0.06631],[0.48403,0.97185,-0.81749,0.08037,1.00803,0.06631],[0.48403,0.97185,-0.81749,0.08037,1.00803,0.06631],[0.48403,0.97185,-0.81749,0.08037,1.00803,0.06631],[0.48403,0.97185,-0.81749,0.08037,1.00803,0.06631],[0.48403,0.97185,-0.81749,0.08037,1.00803,0.06631],[0.47846,0.96955,-0.81749,0.08037,1.00969,0.06821],[0.47846,0.97663,-0.81749,0.08037,1.00969,0.06821],[0.47846,0.99102,-0.81067,0.07861,1.00327,0.06241],[0.47431,1.01363,-0.8017,0.07672,0.9921,0.05527],[0.46932,1.03467,-0.79268,0.07371,0.98082,0.0492],[0.46387,1.06189,-0.78383,0.07123,0.96707,0.04241],[0.45797,1.08827,-0.77706,0.07123,0.95674,0.03772],[0.45487,1.10917,-0.77079,0.07123,0.94569,0.03098],[0.45331,1.13165,-0.76765,0.07351,0.93267,0.02555],[0.45021,1.15185,-0.76362,0.07748,0.92124,0.01885],[0.44633,1.16731,-0.76046,0.08076,0.91434,0.01625],[0.44385,1.18602,-0.75484,0.08669,0.89848,0.0089],[0.4389,1.20801,-0.74875,0.09208,0.88637,0],[0.43823,1.22601,-0.74679,0.09629,0.87064,0],[0.43419,1.24761,-0.74039,0.10079,0.85453,0],[0.43146,1.26755,-0.73822,0.10828,0.83828,-0.00553],[0.43043,1.28259,-0.73478,0.11104,0.82812,-0.00726],[0.42642,1.30348,-0.73054,0.11675,0.81167,-0.01307],[0.42396,1.32352,-0.72609,0.12181,0.79718,-0.01548],[0.41986,1.33537,-0.72386,0.12589,0.78627,-0.01548],[0.41752,1.35062,-0.71965,0.13071,0.7736,-0.01768],[0.41345,1.36616,-0.71747,0.13659,0.76068,-0.02154],[0.41106,1.38117,-0.71375,0.13697,0.75051,-0.02349],[0.40839,1.39551,-0.70953,0.14104,0.73787,-0.02681],[0.40666,1.41391,-0.70914,0.14375,0.7255,-0.02897],[0.40439,1.42538,-0.70724,0.14591,0.71805,-0.03063],[0.40439,1.43702,-0.70724,0.15015,0.7089,-0.03498],[0.40439,1.44573,-0.70724,0.15226,0.70222,-0.03803],[0.40439,1.44911,-0.70724,0.15483,0.69649,-0.03965],[0.40439,1.45648,-0.70724,0.15769,0.6889,-0.04194],[0.40439,1.46274,-0.70724,0.16043,0.6868,-0.04459],[0.40605,1.46274,-0.70724,0.16321,0.68188,-0.04637],[0.40605,1.46484,-0.70902,0.16626,0.68096,-0.04868],[0.40605,1.46672,-0.7111,0.16682,0.67935,-0.0503],[0.40787,1.46669,-0.7111,0.16828,0.67677,-0.05276],[0.40787,1.47013,-0.71302,0.17125,0.67434,-0.05276],[0.40787,1.47397,-0.71485,0.17178,0.67279,-0.0555],[0.40787,1.47634,-0.71632,0.17322,0.67279,-0.058],[0.40787,1.47861,-0.71632,0.175,0.67188,-0.05868],[0.40787,1.48233,-0.71693,0.1742,0.67021,-0.06034],[0.40787,1.48233,-0.71693,0.1742,0.67021,-0.06034],[0.40787,1.48971,-0.71693,0.17577,0.66593,-0.06034],[0.40787,1.49402,-0.71873,0.17848,0.66626,-0.06105],[0.40787,1.49824,-0.7186,0.18186,0.66239,-0.06105],[0.40787,1.50016,-0.7186,0.18129,0.66239,-0.06262],[0.40787,1.50016,-0.7186,0.18129,0.66239,-0.06262],[0.40787,1.50048,-0.7186,0.18129,0.66239,-0.06262],[0.40966,1.5065,-0.7186,0.18436,0.65979,-0.06262],[0.40966,1.51002,-0.71904,0.1863,0.65891,-0.06262],[0.40966,1.5107,-0.72077,0.18939,0.65733,-0.06262],[0.40966,1.5107,-0.72077,0.18939,0.65666,-0.06262],[0.40966,1.5107,-0.72077,0.18656,0.65413,-0.06573],[0.40966,1.51147,-0.72077,0.18858,0.65192,-0.06295],[0.40966,1.51315,-0.72077,0.18858,0.65192,-0.06295],[0.40966,1.51315,-0.72077,0.19073,0.65192,-0.06487],[0.40966,1.51315,-0.72077,0.19073,0.65192,-0.06487],[0.40966,1.51097,-0.72304,0.19275,0.65192,-0.06487],[0.40759,1.50379,-0.72482,0.19275,0.65556,-0.06487],[0.40579,1.49702,-0.7248,0.19693,0.65556,-0.06487],[0.4017,1.48716,-0.72925,0.19872,0.65846,-0.06697],[0.39525,1.47594,-0.73344,0.19872,0.6604,-0.06901],[0.38598,1.46225,-0.73737,0.19872,0.6649,-0.07168],[0.37717,1.45,-0.74349,0.19132,0.66722,-0.07638],[0.36612,1.43192,-0.75121,0.18652,0.6745,-0.0825],[0.35378,1.41969,-0.75807,0.17914,0.68277,-0.09079],[0.3372,1.39972,-0.76765,0.16802,0.69005,-0.09992],[0.32599,1.37944,-0.7784,0.16066,0.69946,-0.10762],[0.31915,1.36588,-0.79015,0.1557,0.70997,-0.11784],[0.31234,1.35225,-0.79994,0.15347,0.71981,-0.12511],[0.30646,1.34275,-0.81006,0.14889,0.72728,-0.13444],[0.30285,1.33448,-0.81929,0.14889,0.73848,-0.13893],[0.30285,1.33259,-0.82373,0.14889,0.74084,-0.14121],[0.30285,1.33259,-0.82373,0.14889,0.74253,-0.14293],[0.30285,1.33259,-0.82373,0.14889,0.74253,-0.14293],[0.30285,1.33259,-0.82373,0.14889,0.74065,-0.14293],[0.30285,1.33259,-0.82373,0.14889,0.74065,-0.14293],[0.30285,1.33259,-0.82373,0.14889,0.74065,-0.14293],[0.30285,1.33259,-0.82373,0.14889,0.74065,-0.14293],[0.30285,1.33259,-0.82373,0.14889,0.74065,-0.14293],[0.29615,1.33259,-0.82605,0.14193,0.73834,-0.14293],[0.29615,1.33204,-0.82605,0.13467,0.73649,-0.14293],[0.29404,1.33031,-0.82605,0.1298,0.74211,-0.14293],[0.28719,1.32811,-0.82821,0.12217,0.74211,-0.14736],[0.2796,1.32811,-0.83024,0.11451,0.73595,-0.14865],[0.2704,1.32811,-0.83243,0.10427,0.73595,-0.1535],[0.25801,1.32811,-0.83659,0.09472,0.73152,-0.15776],[0.2448,1.32811,-0.84008,0.08358,0.72719,-0.16497],[0.23037,1.32811,-0.84772,0.07098,0.72494,-0.17296],[0.22077,1.32811,-0.85408,0.06395,0.71976,-0.17968],[0.21302,1.32811,-0.86129,0.06163,0.71684,-0.18829],[0.2057,1.33013,-0.86811,0.05751,0.71684,-0.19535],[0.19609,1.3356,-0.87406,0.05561,0.713,-0.20202],[0.18687,1.3408,-0.88115,0.04833,0.7092,-0.20851],[0.17579,1.34774,-0.8867,0.04833,0.70777,-0.21815],[0.16689,1.35572,-0.8941,0.04398,0.70265,-0.22483],[0.15626,1.3652,-0.9016,0.03953,0.69562,-0.23337],[0.14783,1.37649,-0.91211,0.03745,0.69143,-0.24255],[0.13811,1.38644,-0.92094,0.0355,0.6864,-0.24888],[0.13137,1.39825,-0.93457,0.0355,0.67947,-0.25881],[0.12552,1.40743,-0.9478,0.0355,0.67724,-0.26833],[0.11758,1.42033,-0.95894,0.0355,0.67527,-0.27615],[0.11435,1.43112,-0.96934,0.0355,0.67003,-0.28595],[0.10736,1.44395,-0.98075,0.0355,0.67003,-0.29491],[0.10301,1.45304,-0.99042,0.0355,0.67003,-0.30096],[0.0961,1.47032,-1.00253,0.0355,0.66518,-0.31376],[0.08948,1.48517,-1.01433,0.03349,0.66289,-0.32449],[0.08346,1.4998,-1.02199,0.03349,0.66115,-0.33142],[0.07369,1.518,-1.03486,0.03349,0.65869,-0.3432],[0.06838,1.53301,-1.04821,0.03349,0.65457,-0.35552],[0.06402,1.54376,-1.05807,0.03349,0.65457,-0.36203],[0.06032,1.55792,-1.0683,0.03349,0.65457,-0.36914],[0.05604,1.57282,-1.07552,0.03552,0.65055,-0.37921],[0.05526,1.58853,-1.08326,0.03967,0.64774,-0.38324],[0.05363,1.60541,-1.08942,0.04161,0.64774,-0.39066],[0.05363,1.61684,-1.0935,0.04423,0.64968,-0.39497],[0.05297,1.62605,-1.09757,0.04951,0.65347,-0.39881],[0.05119,1.63466,-1.10183,0.04941,0.65347,-0.40582],[0.05039,1.63682,-1.10385,0.05384,0.65672,-0.41036],[0.04875,1.64098,-1.10642,0.05384,0.65925,-0.41274],[0.04677,1.64537,-1.10741,0.0562,0.66192,-0.41736],[0.04677,1.64761,-1.10893,0.0581,0.66679,-0.42207],[0.04498,1.65136,-1.11003,0.0581,0.66679,-0.42766],[0.04348,1.65583,-1.1115,0.06145,0.67092,-0.4298],[0.04348,1.6596,-1.11411,0.06189,0.67235,-0.43431],[0.04285,1.66148,-1.11411,0.06189,0.67495,-0.43581],[0.0411,1.66311,-1.11509,0.06391,0.6757,-0.44021],[0.0411,1.66546,-1.11661,0.06391,0.67738,-0.44413],[0.03913,1.66546,-1.11769,0.06536,0.67953,-0.44614],[0.03913,1.66731,-1.1193,0.06536,0.6816,-0.449],[0.03913,1.66956,-1.1193,0.06536,0.68344,-0.45324],[0.0373,1.67162,-1.12029,0.06599,0.68344,-0.45539],[0.0373,1.6733,-1.12171,0.06767,0.68574,-0.45785],[0.0373,1.6737,-1.12267,0.06767,0.68574,-0.46007],[0.0373,1.67541,-1.12404,0.06767,0.68761,-0.46363],[0.0373,1.67791,-1.12506,0.0696,0.68761,-0.46515],[0.0373,1.67868,-1.12652,0.0696,0.68761,-0.46668],[0.0373,1.68117,-1.12755,0.0696,0.68761,-0.46906],[0.0373,1.68279,-1.12755,0.0696,0.68761,-0.47101],[0.0373,1.68279,-1.12755,0.0696,0.68761,-0.47101],[0.0373,1.68279,-1.12755,0.0696,0.68761,-0.47101],[0.0373,1.68279,-1.12996,0.0696,0.68761,-0.47101],[0.0373,1.68279,-1.13425,0.0696,0.68569,-0.47101],[0.0373,1.68079,-1.13806,0.0696,0.68569,-0.47318],[0.0373,1.67457,-1.14326,0.07149,0.68914,-0.47504],[0.0373,1.66281,-1.1493,0.07149,0.6944,-0.47504],[0.03534,1.64515,-1.15509,0.07149,0.70096,-0.47504],[0.03339,1.62748,-1.1642,0.07364,0.70829,-0.47504],[0.03339,1.61382,-1.16848,0.07364,0.71534,-0.47504],[0.03145,1.59539,-1.17735,0.07627,0.72738,-0.47504],[0.03145,1.56292,-1.19075,0.08456,0.74012,-0.47131],[0.03348,1.53235,-1.19789,0.09205,0.76585,-0.46511],[0.03534,1.50683,-1.19979,0.09905,0.78882,-0.45792],[0.04128,1.47161,-1.20196,0.10828,0.82133,-0.45328],[0.05142,1.43794,-1.19845,0.11802,0.84835,-0.44214],[0.05646,1.41133,-1.19592,0.12339,0.87532,-0.43914],[0.05592,1.37984,-1.19592,0.12312,0.89579,-0.43902],[0.05592,1.34909,-1.19592,0.12312,0.89579,-0.43902],[0.05592,1.32027,-1.19592,0.12312,0.89579,-0.43902],[0.05592,1.28982,-1.19592,0.12312,0.89579,-0.43902],[0.05592,1.26625,-1.19592,0.12312,0.89579,-0.43902],[0.05592,1.26194,-1.19592,0.12312,0.89579,-0.43902]],"opening":[0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0782,0.0719,0.0687,0.067,0.0659,0.0642,0.0638,0.0632,0.0609,0.0542,0.0454,0.042,0.0403,0.0378,0.0331,0.0261,0.0155,0.0073,0.0065,0.0064,0.0062,0.0062,0.0062,0.0058,0.0054,0.0048,0.004,0.0035,0.003,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0164,0.0323,0.0392,0.0512,0.0553,0.0558,0.0567,0.0579,0.0588,0.0593,0.0599,0.06,0.06,0.0608,0.0625,0.0639,0.0655,0.0677,0.071,0.0798,0.0833,0.0844,0.0846,0.0845,0.0845,0.0845,0.0845]},{"fps":15,"origin":[[0,0,0.123,0,0,0],[0,0,0,1.5708,-0.1359,-3.1416],[0.28503,0,0,0,0,-1.7939],[-0.021984,-0.25075,0,1.5708,0,0],[0,0,0,-1.5708,0,0],[0.000088259,-0.091,0,1.5708,0,0]],"xyz":[[0.19888,0.12126,0.18446],[0.19888,0.12126,0.18446],[0.19888,0.12126,0.18446],[0.19888,0.12126,0.18446],[0.19888,0.12126,0.18446],[0.19888,0.12126,0.18446],[0.19888,0.12126,0.18446],[0.19751,0.12063,0.18796],[0.1954,0.1199,0.18434],[0.19849,0.12326,0.17639],[0.20107,0.12537,0.16748],[0.20523,0.12822,0.16334],[0.20671,0.13023,0.15444],[0.2105,0.1321,0.14787],[0.21131,0.13263,0.13905],[0.21308,0.13339,0.13068],[0.21365,0.133,0.12078],[0.21466,0.13241,0.11301],[0.21448,0.13215,0.10348],[0.21585,0.13169,0.09453],[0.21567,0.13094,0.08728],[0.21732,0.13155,0.08274],[0.21825,0.13133,0.07761],[0.21778,0.13128,0.07218],[0.22077,0.13222,0.06755],[0.22114,0.13255,0.06262],[0.22168,0.13271,0.05871],[0.22222,0.13287,0.05465],[0.22221,0.13309,0.05072],[0.22277,0.13315,0.04846],[0.22327,0.13363,0.04685],[0.22355,0.13348,0.04446],[0.22438,0.13417,0.04405],[0.22416,0.1343,0.04252],[0.22471,0.13427,0.04155],[0.22473,0.13442,0.04065],[0.2259,0.13491,0.03978],[0.22604,0.13513,0.03973],[0.22646,0.13511,0.0393],[0.22682,0.1348,0.0393],[0.22763,0.13547,0.03953],[0.22802,0.13512,0.04006],[0.2287,0.13583,0.04119],[0.22968,0.13504,0.04267],[0.2312,0.13478,0.0459],[0.23393,0.13241,0.05075],[0.23766,0.12943,0.05722],[0.24204,0.12649,0.06327],[0.24567,0.12328,0.06948],[0.25057,0.1188,0.07721],[0.25427,0.11455,0.08313],[0.25791,0.10997,0.08913],[0.26024,0.10493,0.09389],[0.26297,0.0993,0.09996],[0.26441,0.09169,0.10648],[0.26487,0.08908,0.10908],[0.26463,0.0893,0.10843],[0.26409,0.08944,0.10826],[0.26464,0.08923,0.10842],[0.26464,0.08922,0.10842],[0.26762,0.08657,0.11275],[0.27028,0.08212,0.11234],[0.27091,0.07805,0.11105],[0.27576,0.07283,0.11281],[0.2832,0.06546,0.11526],[0.28923,0.05934,0.11654],[0.29768,0.05256,0.11862],[0.30824,0.04649,0.12242],[0.31661,0.04169,0.12514],[0.32536,0.03744,0.1285],[0.33557,0.03233,0.13179],[0.34222,0.02982,0.13419],[0.34964,0.02908,0.13829],[0.35594,0.0261,0.14168],[0.36206,0.02245,0.14267],[0.36591,0.02028,0.14245],[0.37013,0.01817,0.14123],[0.3747,0.0171,0.13922],[0.37862,0.01742,0.13339],[0.38082,0.01742,0.12639],[0.38158,0.01699,0.12004],[0.38363,0.01671,0.11675],[0.38572,0.01674,0.11286],[0.38771,0.01713,0.11149],[0.38917,0.01743,0.10954],[0.39027,0.01763,0.10804],[0.39196,0.01725,0.10733],[0.39339,0.01752,0.10629],[0.39402,0.01746,0.10402],[0.39522,0.01806,0.10172],[0.39588,0.01836,0.09987],[0.39618,0.01787,0.09821],[0.39671,0.01712,0.09595],[0.39658,0.01639,0.09563],[0.39659,0.01586,0.09517],[0.39613,0.0155,0.09497],[0.39582,0.01453,0.09521],[0.39608,0.01454,0.09576],[0.3957,0.01455,0.09588],[0.3957,0.01455,0.09588],[0.3957,0.01455,0.09588],[0.39606,0.01456,0.09698],[0.39608,0.01641,0.10036],[0.39639,0.01727,0.10504],[0.39669,0.01809,0.11187],[0.397,0.02015,0.12307],[0.39586,0.0221,0.13637],[0.39399,0.02503,0.14804],[0.39035,0.02803,0.16087],[0.38485,0.03274,0.17294],[0.37849,0.03823,0.18239],[0.36953,0.04804,0.19231],[0.35917,0.06002,0.20159],[0.34924,0.06742,0.20789],[0.34023,0.06881,0.21629],[0.3316,0.06726,0.22379]],"joints":[[0.48248,0.97217,-0.81833,0.07901,1.00789,0.06615],[0.48248,0.97217,-0.81833,0.07901,1.00789,0.06615],[0.48248,0.97217,-0.81833,0.07901,1.00789,0.06615],[0.48248,0.97217,-0.81833,0.07901,1.00789,0.06615],[0.48248,0.97217,-0.81833,0.07901,1.00789,0.06615],[0.48248,0.97217,-0.81833,0.07901,1.00789,0.06615],[0.48248,0.97217,-0.81833,0.07901,1.00789,0.06615],[0.48248,0.95984,-0.82238,0.07901,1.0154,0.06615],[0.48248,0.95831,-0.81128,0.08077,1.0154,0.06407],[0.48677,0.98677,-0.7999,0.08493,0.99053,0.05585],[0.48888,1.01892,-0.79081,0.0868,0.97257,0.04634],[0.49065,1.04271,-0.78898,0.08889,0.95086,0.03864],[0.49412,1.07509,-0.78224,0.09102,0.93773,0.03039],[0.49443,1.10567,-0.77987,0.09102,0.91867,0.02149],[0.49443,1.13497,-0.7725,0.09222,0.90816,0.01342],[0.49443,1.16654,-0.7677,0.09222,0.89485,0.00606],[0.49258,1.19894,-0.75945,0.09222,0.88333,0],[0.48859,1.22428,-0.75196,0.09334,0.87017,-0.0086],[0.48705,1.25404,-0.74215,0.09582,0.85629,-0.01344],[0.48225,1.28374,-0.73286,0.09859,0.83584,-0.02157],[0.47956,1.30713,-0.72602,0.10011,0.82517,-0.02648],[0.47752,1.326,-0.72395,0.10329,0.81121,-0.02873],[0.47321,1.34239,-0.71728,0.10781,0.79531,-0.03609],[0.47134,1.35942,-0.71101,0.11301,0.78451,-0.04079],[0.46935,1.37982,-0.70907,0.11552,0.76288,-0.04622],[0.46789,1.39728,-0.70478,0.12041,0.74981,-0.05081],[0.46728,1.41078,-0.70089,0.1224,0.73751,-0.05676],[0.46548,1.42508,-0.69703,0.12657,0.72499,-0.06065],[0.46368,1.43805,-0.69291,0.13092,0.71393,-0.0629],[0.46323,1.44719,-0.6918,0.13322,0.70716,-0.06669],[0.46277,1.45248,-0.68916,0.13685,0.69831,-0.0714],[0.46103,1.46025,-0.68611,0.13961,0.6901,-0.07327],[0.46103,1.46316,-0.68651,0.14217,0.68515,-0.07741],[0.46103,1.46763,-0.68408,0.14469,0.68117,-0.07974],[0.45923,1.4713,-0.68302,0.1469,0.67534,-0.08217],[0.45923,1.47391,-0.68141,0.14853,0.67141,-0.08673],[0.45731,1.47866,-0.68141,0.15291,0.66439,-0.08919],[0.45731,1.47845,-0.68047,0.15436,0.66195,-0.09121],[0.45553,1.48056,-0.68047,0.15673,0.65979,-0.09512],[0.45553,1.48056,-0.68047,0.15375,0.65877,-0.09783],[0.45553,1.48056,-0.68047,0.15643,0.65436,-0.09783],[0.4537,1.47859,-0.68047,0.15643,0.65436,-0.09783],[0.45377,1.47627,-0.68235,0.15881,0.65436,-0.09982],[0.44947,1.4707,-0.68235,0.15881,0.65436,-0.10221],[0.44497,1.46026,-0.68438,0.16066,0.65631,-0.10434],[0.43186,1.44499,-0.6886,0.16066,0.66309,-0.1068],[0.41734,1.42401,-0.6929,0.15715,0.66801,-0.11209],[0.40413,1.40855,-0.70129,0.14982,0.67368,-0.11739],[0.39141,1.39187,-0.70942,0.14202,0.68197,-0.12263],[0.37277,1.37174,-0.71911,0.13472,0.6896,-0.12949],[0.35846,1.35673,-0.72733,0.12435,0.69693,-0.13717],[0.34097,1.34284,-0.73686,0.11844,0.70616,-0.14675],[0.32472,1.33032,-0.74405,0.11037,0.71707,-0.1538],[0.30585,1.31481,-0.75297,0.10276,0.72915,-0.16062],[0.28248,1.29465,-0.76091,0.09317,0.74768,-0.17272],[0.27396,1.28578,-0.76264,0.091,0.75259,-0.17305],[0.27396,1.28795,-0.76264,0.09278,0.75328,-0.17305],[0.27396,1.28795,-0.76264,0.09435,0.75562,-0.17305],[0.27396,1.28795,-0.76264,0.09231,0.75335,-0.17305],[0.27396,1.28795,-0.76264,0.09226,0.75335,-0.17305],[0.26321,1.28161,-0.77145,0.0898,0.75637,-0.17305],[0.25194,1.28437,-0.77109,0.0787,0.7493,-0.17677],[0.24117,1.28805,-0.77109,0.07166,0.75136,-0.18082],[0.22504,1.29271,-0.77974,0.06138,0.74702,-0.18644],[0.20487,1.29983,-0.79063,0.04257,0.7351,-0.197],[0.1872,1.31008,-0.8018,0.02967,0.72787,-0.20499],[0.16607,1.32401,-0.81687,0.01765,0.71433,-0.21764],[0.14615,1.34109,-0.83949,0.00756,0.69948,-0.2292],[0.1309,1.35726,-0.85975,0,0.69024,-0.2381],[0.11458,1.37279,-0.88089,0,0.67944,-0.24946],[0.09915,1.39415,-0.90764,-0.00744,0.66923,-0.26339],[0.08994,1.40843,-0.92689,-0.00744,0.66445,-0.27644],[0.08299,1.42257,-0.95183,0,0.66253,-0.28604],[0.07318,1.4349,-0.97361,0,0.66253,-0.29936],[0.06192,1.45276,-0.99437,0,0.66253,-0.30838],[0.05536,1.46611,-1.00737,0,0.66253,-0.31575],[0.04904,1.4832,-1.02158,0,0.66253,-0.32707],[0.04559,1.50348,-1.03716,0,0.66253,-0.33749],[0.04314,1.53039,-1.04856,0.00766,0.66005,-0.34531],[0.04102,1.55554,-1.05587,0.01285,0.66005,-0.35224],[0.03901,1.57516,-1.05975,0.01503,0.66188,-0.35732],[0.03714,1.59033,-1.06708,0.01756,0.66188,-0.36177],[0.0356,1.6078,-1.07594,0.02145,0.66359,-0.36895],[0.0356,1.61764,-1.08319,0.02372,0.66359,-0.3742],[0.0356,1.62733,-1.0886,0.02545,0.66359,-0.37891],[0.03498,1.63605,-1.09533,0.02831,0.66724,-0.38296],[0.03309,1.64298,-1.10134,0.03046,0.66724,-0.38516],[0.03309,1.65077,-1.10792,0.03196,0.66905,-0.38959],[0.03262,1.65962,-1.11232,0.0326,0.67164,-0.39532],[0.03262,1.66946,-1.11706,0.03655,0.67164,-0.39834],[0.03262,1.67478,-1.12132,0.03843,0.6738,-0.40013],[0.03077,1.68311,-1.12397,0.03997,0.67565,-0.40253],[0.0288,1.69149,-1.12787,0.03997,0.67789,-0.40577],[0.02693,1.69327,-1.1301,0.03997,0.68169,-0.40767],[0.02553,1.69536,-1.13197,0.03997,0.68419,-0.40972],[0.02463,1.69536,-1.13197,0.03997,0.68646,-0.41226],[0.0229,1.69536,-1.13405,0.0378,0.6911,-0.41774],[0.0229,1.69536,-1.13633,0.0377,0.69317,-0.41979],[0.0229,1.69536,-1.13778,0.0377,0.69708,-0.41979],[0.0229,1.69536,-1.13778,0.0377,0.69708,-0.41979],[0.0229,1.69536,-1.13778,0.0377,0.69708,-0.41979],[0.0229,1.69341,-1.13877,0.0377,0.69708,-0.41979],[0.0267,1.68662,-1.14249,0.03971,0.70283,-0.42174],[0.02805,1.67714,-1.14677,0.04159,0.70824,-0.4235],[0.02902,1.66291,-1.15241,0.04417,0.71567,-0.42303],[0.03314,1.63961,-1.16132,0.04634,0.7267,-0.42303],[0.03585,1.60986,-1.17047,0.05149,0.74328,-0.42303],[0.04175,1.58376,-1.17972,0.0547,0.76143,-0.42303],[0.04786,1.55275,-1.18873,0.05814,0.78526,-0.42303],[0.05693,1.52097,-1.19662,0.06545,0.81395,-0.42108],[0.06747,1.49201,-1.19977,0.07482,0.83971,-0.41633],[0.08758,1.45878,-1.20222,0.08954,0.87198,-0.40924],[0.11348,1.42456,-1.20222,0.1066,0.90357,-0.39896],[0.13156,1.39481,-1.19834,0.11573,0.93117,-0.39373],[0.13615,1.36157,-1.19834,0.1186,0.9603,-0.39373],[0.13615,1.32961,-1.19834,0.11435,0.98929,-0.39373]],"opening":[0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0841,0.0813,0.0718,0.0626,0.0595,0.0549,0.0423,0.0244,0.0087,0.0061,0.0057,0.0055,0.0053,0.0049,0.0041,0.0032,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.0057,0.014,0.0355,0.0489,0.0592,0.068,0.0721,0.075,0.0777,0.08,0.0812,0.0819,0.0825,0.0831,0.0833,0.0834,0.0831,0.0836,0.0844,0.0846,0.0845]},{"fps":15,"origin":[[0,0,0.123,0,0,0],[0,0,0,1.5708,-0.1359,-3.1416],[0.28503,0,0,0,0,-1.7939],[-0.021984,-0.25075,0,1.5708,0,0],[0,0,0,-1.5708,0,0],[0.000088259,-0.091,0,1.5708,0,0]],"xyz":[[0.19855,0.12148,0.18423],[0.19855,0.12148,0.18423],[0.19855,0.12148,0.18423],[0.19855,0.12148,0.18423],[0.19855,0.12148,0.18423],[0.19855,0.12148,0.18423],[0.19815,0.12074,0.18576],[0.19716,0.12058,0.18647],[0.19917,0.12297,0.17952],[0.201,0.12575,0.17181],[0.20457,0.12844,0.16517],[0.20815,0.13206,0.15767],[0.21128,0.13408,0.15167],[0.21372,0.13558,0.14364],[0.21569,0.13589,0.13459],[0.21791,0.13636,0.12803],[0.21927,0.13548,0.12085],[0.22072,0.1348,0.11419],[0.22194,0.13411,0.10922],[0.22277,0.13237,0.10357],[0.22324,0.13119,0.09766],[0.22317,0.13058,0.09297],[0.22358,0.12987,0.0872],[0.22309,0.12959,0.08139],[0.22359,0.13023,0.07511],[0.22437,0.13068,0.0699],[0.22506,0.13078,0.0659],[0.22506,0.13114,0.06118],[0.22465,0.13087,0.05534],[0.22664,0.13198,0.05327],[0.22557,0.13141,0.05047],[0.22749,0.13266,0.04787],[0.2276,0.13285,0.04571],[0.22716,0.13284,0.04411],[0.22827,0.13368,0.04289],[0.22814,0.1338,0.04177],[0.2289,0.13436,0.04084],[0.22933,0.13486,0.04059],[0.22897,0.13461,0.03928],[0.22963,0.13468,0.03874],[0.22999,0.13478,0.03829],[0.23083,0.13458,0.03797],[0.23158,0.13491,0.03852],[0.23181,0.13496,0.03801],[0.23192,0.13487,0.03805],[0.23234,0.13415,0.03805],[0.23344,0.13389,0.03929],[0.23434,0.13191,0.04051],[0.23564,0.12985,0.04214],[0.23677,0.12704,0.04512],[0.23903,0.122,0.04888],[0.24125,0.11875,0.05398],[0.24422,0.11428,0.05993],[0.24755,0.11115,0.06667],[0.25056,0.10794,0.07229],[0.25421,0.10333,0.07966],[0.25775,0.09979,0.08674],[0.26131,0.09597,0.09247],[0.26531,0.09136,0.09983],[0.26968,0.08679,0.10751],[0.27236,0.08237,0.11331],[0.27548,0.07732,0.12197],[0.27892,0.07479,0.13243],[0.27944,0.0754,0.13575],[0.27798,0.0765,0.13758],[0.27778,0.0778,0.13845],[0.27699,0.07843,0.13787],[0.27547,0.07863,0.13662],[0.27517,0.07906,0.13642],[0.27359,0.07953,0.13635],[0.27263,0.07958,0.13587],[0.27132,0.08024,0.13598],[0.27023,0.07986,0.1361],[0.26934,0.08007,0.13687],[0.26828,0.08028,0.1376],[0.26829,0.08028,0.13751],[0.26788,0.08023,0.13735],[0.26788,0.08023,0.13735],[0.26788,0.08023,0.13735],[0.26788,0.08023,0.13735],[0.26788,0.08023,0.13735],[0.26788,0.08023,0.13735],[0.26788,0.08023,0.13735],[0.26788,0.08023,0.13735],[0.26788,0.08023,0.13735],[0.26788,0.08023,0.13735],[0.26788,0.08023,0.13735],[0.26797,0.08025,0.13814],[0.26854,0.08033,0.13996],[0.26988,0.07981,0.14041],[0.27133,0.07944,0.14109],[0.27435,0.07872,0.14268],[0.27846,0.07713,0.14418],[0.28375,0.07586,0.14654],[0.29018,0.07042,0.14826],[0.29885,0.06429,0.1488],[0.30662,0.05905,0.15021],[0.31394,0.05296,0.15086],[0.32255,0.04647,0.15075],[0.3297,0.04066,0.15081],[0.33776,0.03315,0.15056],[0.34476,0.02741,0.14987],[0.34913,0.02364,0.14997],[0.35545,0.01938,0.14875],[0.35901,0.0167,0.14763],[0.36397,0.01451,0.14488],[0.36772,0.01436,0.14142],[0.3705,0.01434,0.13756],[0.37423,0.01518,0.13501],[0.37744,0.01593,0.13202],[0.3827,0.01753,0.12945],[0.38556,0.01824,0.12637],[0.38948,0.02063,0.12302],[0.39286,0.02447,0.12124],[0.39589,0.02697,0.11772],[0.39886,0.02874,0.11567],[0.4008,0.02981,0.11282],[0.40235,0.03028,0.11142],[0.40248,0.03083,0.10943],[0.4022,0.03007,0.10732],[0.40178,0.02937,0.10585],[0.40106,0.02746,0.10436],[0.40012,0.02607,0.1027],[0.39982,0.02454,0.1017],[0.39929,0.02373,0.10001],[0.39887,0.02374,0.0984],[0.39887,0.02303,0.09776],[0.39936,0.02304,0.09741],[0.39892,0.02307,0.09588],[0.39892,0.02306,0.0953],[0.39892,0.02306,0.0953],[0.39913,0.02307,0.09392],[0.39988,0.02306,0.09297],[0.40013,0.02307,0.09253],[0.40051,0.02308,0.09219],[0.40077,0.02387,0.09278],[0.40025,0.02388,0.09194],[0.40064,0.02391,0.09247],[0.4013,0.02393,0.09316],[0.40115,0.02394,0.09311],[0.40159,0.02398,0.09594],[0.40324,0.02405,0.10077],[0.40428,0.02414,0.10745],[0.40579,0.02338,0.11714],[0.40647,0.02269,0.12841],[0.40745,0.02291,0.14547],[0.40799,0.02299,0.16349],[0.40739,0.02264,0.17768],[0.40609,0.0232,0.19608],[0.40275,0.02429,0.21187],[0.39932,0.0254,0.22757],[0.39364,0.02674,0.2458],[0.38581,0.02891,0.2597],[0.37887,0.03198,0.2721],[0.3694,0.03308,0.2815],[0.36421,0.03265,0.29159],[0.35898,0.03251,0.30248],[0.35326,0.03236,0.31352]],"joints":[[0.48265,0.97166,-0.81723,0.08063,1.00761,0.0662],[0.48265,0.97166,-0.81723,0.08063,1.00761,0.0662],[0.48265,0.97166,-0.81723,0.08063,1.00761,0.0662],[0.48265,0.97166,-0.81723,0.08063,1.00761,0.0662],[0.48265,0.97166,-0.81723,0.08063,1.00761,0.0662],[0.48265,0.97166,-0.81723,0.08063,1.00761,0.0662],[0.47702,0.96651,-0.81928,0.08477,1.01194,0.06842],[0.47702,0.95974,-0.81697,0.08638,1.01236,0.07076],[0.48124,0.98398,-0.80844,0.0884,0.99651,0.06519],[0.48541,1.01144,-0.80002,0.09266,0.98037,0.0576],[0.48791,1.04029,-0.7946,0.09465,0.95915,0.04911],[0.49044,1.07278,-0.79074,0.09929,0.93595,0.04396],[0.49248,1.10053,-0.78672,0.10142,0.91858,0.03555],[0.49248,1.13249,-0.78264,0.10353,0.90385,0.02902],[0.49068,1.16447,-0.77606,0.10353,0.88935,0.01915],[0.4889,1.19134,-0.77412,0.10353,0.87973,0.01775],[0.4841,1.21445,-0.76737,0.10353,0.86584,0.00911],[0.47981,1.23787,-0.7629,0.10353,0.85514,0],[0.47593,1.25391,-0.75772,0.10353,0.84401,0],[0.46906,1.27048,-0.75115,0.10353,0.83449,-0.00719],[0.46349,1.28709,-0.74309,0.10577,0.82249,-0.01339],[0.46073,1.30097,-0.73759,0.1077,0.81472,-0.01915],[0.45646,1.31828,-0.73035,0.11076,0.80184,-0.02442],[0.45502,1.33418,-0.72164,0.1143,0.78899,-0.02883],[0.45384,1.35572,-0.71546,0.12046,0.7724,-0.03323],[0.45384,1.37452,-0.71131,0.12271,0.75772,-0.03864],[0.45194,1.38974,-0.70904,0.12587,0.74772,-0.04095],[0.45143,1.40424,-0.70253,0.1309,0.73323,-0.04554],[0.44951,1.42337,-0.69675,0.13568,0.72108,-0.04992],[0.44996,1.43412,-0.6971,0.13785,0.70808,-0.05199],[0.44996,1.44203,-0.69389,0.13785,0.70585,-0.05381],[0.44899,1.45311,-0.69157,0.1446,0.68855,-0.05904],[0.44899,1.46089,-0.68996,0.14652,0.68251,-0.06137],[0.44899,1.46554,-0.68775,0.14842,0.67916,-0.06414],[0.44899,1.47177,-0.68775,0.15195,0.67096,-0.06829],[0.44899,1.47487,-0.68574,0.15389,0.66694,-0.06829],[0.44899,1.47952,-0.68574,0.15631,0.66115,-0.07076],[0.44899,1.48114,-0.68574,0.15888,0.65795,-0.07288],[0.44899,1.48475,-0.68391,0.15888,0.65553,-0.07494],[0.44759,1.48751,-0.68391,0.16078,0.6519,-0.07894],[0.44661,1.48971,-0.68391,0.1627,0.64963,-0.07894],[0.44497,1.49149,-0.68391,0.16265,0.64605,-0.08292],[0.44497,1.49119,-0.68567,0.16265,0.64541,-0.08292],[0.44389,1.4935,-0.68567,0.16476,0.64371,-0.08477],[0.44246,1.4935,-0.68567,0.16661,0.64371,-0.08624],[0.43939,1.4935,-0.68567,0.16661,0.64371,-0.08896],[0.436,1.48932,-0.68567,0.16858,0.64176,-0.08927],[0.42785,1.4829,-0.68368,0.16858,0.64176,-0.09093],[0.41886,1.47559,-0.68241,0.16858,0.64176,-0.09292],[0.4083,1.46259,-0.6815,0.1661,0.6463,-0.0947],[0.39083,1.44688,-0.6815,0.16099,0.65345,-0.0972],[0.37872,1.42822,-0.68356,0.15279,0.65895,-0.09931],[0.36209,1.40764,-0.68721,0.1456,0.66694,-0.10474],[0.34812,1.38731,-0.69351,0.14188,0.67429,-0.11224],[0.33524,1.37096,-0.69921,0.1371,0.68008,-0.11774],[0.32278,1.35267,-0.70852,0.12662,0.6896,-0.1249],[0.30487,1.33319,-0.71827,0.12237,0.69895,-0.13207],[0.29159,1.32055,-0.72731,0.1146,0.70447,-0.14165],[0.27499,1.30575,-0.74065,0.10701,0.71485,-0.14954],[0.25812,1.29294,-0.75643,0.10036,0.72543,-0.16038],[0.24265,1.28238,-0.76828,0.0954,0.73655,-0.16682],[0.22427,1.26669,-0.78568,0.09114,0.75314,-0.18174],[0.21272,1.24894,-0.80529,0.0905,0.76629,-0.19066],[0.21283,1.24514,-0.81413,0.09259,0.77465,-0.1949],[0.21283,1.24576,-0.82579,0.09927,0.79591,-0.20654],[0.21283,1.24808,-0.83231,0.10653,0.80435,-0.21511],[0.21283,1.2524,-0.83659,0.11037,0.81339,-0.21942],[0.2108,1.25747,-0.84029,0.11566,0.8258,-0.22593],[0.2108,1.26065,-0.84383,0.118,0.83165,-0.23251],[0.21061,1.26065,-0.846,0.12196,0.84151,-0.2374],[0.20881,1.26226,-0.84746,0.12572,0.84826,-0.2441],[0.20881,1.26226,-0.84971,0.13017,0.85676,-0.24792],[0.20689,1.26027,-0.84971,0.13172,0.86235,-0.25045],[0.20515,1.25843,-0.85198,0.13615,0.86944,-0.25594],[0.20515,1.25463,-0.85198,0.13807,0.87396,-0.25817],[0.20515,1.25494,-0.85198,0.13807,0.87396,-0.25817],[0.20515,1.25494,-0.85198,0.13807,0.87591,-0.25817],[0.20515,1.25494,-0.85198,0.13807,0.87591,-0.25817],[0.20515,1.25494,-0.85198,0.13807,0.87591,-0.25817],[0.20515,1.25494,-0.85198,0.13807,0.87591,-0.25817],[0.20515,1.25494,-0.85198,0.13807,0.87591,-0.25817],[0.20515,1.25494,-0.85198,0.13807,0.87591,-0.25817],[0.20515,1.25494,-0.85198,0.13807,0.87591,-0.25817],[0.20515,1.25494,-0.85198,0.13807,0.87591,-0.25817],[0.20515,1.25494,-0.85198,0.13807,0.87591,-0.25817],[0.20515,1.25494,-0.85198,0.13807,0.87591,-0.25817],[0.20515,1.25494,-0.85198,0.13807,0.87591,-0.25817],[0.20515,1.25264,-0.85245,0.13807,0.87591,-0.25817],[0.20708,1.25018,-0.85622,0.13439,0.8778,-0.25817],[0.20708,1.25224,-0.8594,0.13018,0.87561,-0.25817],[0.20708,1.25414,-0.86275,0.12655,0.87347,-0.25817],[0.20518,1.25645,-0.86795,0.12273,0.86682,-0.2589],[0.20035,1.26392,-0.87801,0.11734,0.86261,-0.26311],[0.19612,1.26849,-0.8852,0.11334,0.84882,-0.26461],[0.18144,1.27999,-0.89949,0.09999,0.84298,-0.27423],[0.16553,1.29866,-0.91385,0.08495,0.82767,-0.28393],[0.15149,1.31367,-0.92803,0.07337,0.81451,-0.29224],[0.13559,1.33073,-0.94293,0.06142,0.80488,-0.29981],[0.11858,1.35052,-0.96032,0.05014,0.79175,-0.31563],[0.10327,1.37108,-0.97349,0.04044,0.78001,-0.32739],[0.08392,1.39427,-0.99271,0.02985,0.77182,-0.34409],[0.06798,1.4159,-1.00957,0.02501,0.76379,-0.36102],[0.0573,1.4292,-1.02236,0.02306,0.76191,-0.37462],[0.04609,1.45037,-1.03798,0.01916,0.75466,-0.38868],[0.03822,1.46405,-1.048,0.01916,0.75231,-0.39867],[0.03091,1.48548,-1.06069,0.0211,0.74711,-0.41076],[0.02829,1.50261,-1.07172,0.02569,0.74513,-0.4223],[0.02611,1.52516,-1.0809,0.03033,0.74513,-0.42972],[0.02611,1.54217,-1.09048,0.03529,0.7406,-0.43832],[0.02611,1.55844,-1.09813,0.0399,0.73585,-0.44174],[0.02611,1.57968,-1.11223,0.04979,0.72974,-0.44897],[0.02611,1.59661,-1.12216,0.05402,0.72958,-0.45316],[0.02967,1.61722,-1.1353,0.06011,0.72817,-0.45557],[0.03663,1.63153,-1.14544,0.06697,0.72468,-0.45972],[0.04074,1.64893,-1.15417,0.07231,0.72103,-0.4612],[0.04306,1.66351,-1.1652,0.0772,0.72103,-0.46365],[0.04499,1.67683,-1.1726,0.07856,0.72103,-0.46365],[0.04499,1.68585,-1.17979,0.08104,0.72304,-0.46565],[0.04499,1.69335,-1.18422,0.08425,0.72808,-0.4677],[0.04313,1.69955,-1.18668,0.08383,0.73269,-0.46986],[0.04129,1.70351,-1.18819,0.08383,0.73676,-0.46986],[0.03721,1.70683,-1.18918,0.08175,0.74187,-0.47148],[0.03463,1.70992,-1.18918,0.07929,0.74642,-0.47384],[0.03081,1.71203,-1.18918,0.07924,0.74812,-0.47613],[0.02875,1.71576,-1.18918,0.07924,0.75047,-0.47813],[0.02875,1.71948,-1.18918,0.07924,0.75203,-0.4782],[0.0269,1.72192,-1.19079,0.07924,0.75426,-0.48028],[0.0269,1.72428,-1.19264,0.07924,0.75426,-0.48028],[0.0269,1.72812,-1.19335,0.07924,0.75683,-0.48239],[0.0269,1.72962,-1.19335,0.07924,0.75667,-0.48239],[0.0269,1.72962,-1.19335,0.07924,0.75667,-0.48239],[0.0269,1.73395,-1.19447,0.07924,0.75667,-0.4844],[0.0269,1.73795,-1.19604,0.07924,0.7548,-0.48593],[0.0269,1.73985,-1.19705,0.07924,0.7548,-0.48593],[0.0269,1.74184,-1.19852,0.07924,0.7548,-0.48689],[0.02876,1.74184,-1.20086,0.07924,0.7567,-0.48854],[0.02876,1.74346,-1.20086,0.07924,0.75894,-0.48854],[0.02876,1.74379,-1.20337,0.07924,0.7606,-0.4893],[0.02876,1.74379,-1.20555,0.07924,0.7606,-0.4893],[0.02876,1.74379,-1.20555,0.07924,0.76131,-0.4893],[0.02876,1.73817,-1.20787,0.07924,0.7633,-0.4893],[0.02876,1.73086,-1.21428,0.07924,0.76531,-0.49089],[0.02876,1.7184,-1.22068,0.07924,0.77035,-0.49309],[0.02656,1.70082,-1.23044,0.07924,0.77763,-0.49309],[0.02442,1.68007,-1.23849,0.07924,0.78837,-0.49309],[0.02442,1.64892,-1.25952,0.07924,0.80467,-0.49494],[0.02204,1.61665,-1.27741,0.08439,0.82025,-0.49494],[0.02068,1.59228,-1.29458,0.08439,0.83779,-0.49677],[0.01969,1.55991,-1.31444,0.0888,0.85626,-0.49677],[0.01969,1.52879,-1.32926,0.09397,0.87621,-0.49677],[0.01969,1.50107,-1.34893,0.09884,0.89968,-0.49677],[0.01969,1.46679,-1.37099,0.10282,0.92967,-0.49677],[0.02183,1.43497,-1.38588,0.11023,0.96218,-0.49222],[0.02538,1.40736,-1.39958,0.11823,0.98876,-0.48819],[0.02714,1.37483,-1.40167,0.11985,1.01489,-0.48808],[0.02623,1.34621,-1.40167,0.11985,1.01795,-0.48808],[0.02623,1.31617,-1.40167,0.11985,1.01795,-0.48808],[0.02623,1.28523,-1.40167,0.11985,1.01795,-0.48808]],"opening":[0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0772,0.0652,0.0581,0.0522,0.0458,0.0362,0.0149,0.0074,0.0066,0.0066,0.0066,0.0066,0.0066,0.0061,0.0057,0.005,0.0042,0.0035,0.003,0.0028,0.0028,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0115,0.0182,0.0211,0.0342,0.0452,0.0492,0.051,0.0527,0.0547,0.0562,0.0574,0.0595,0.0609,0.0611,0.0612,0.0611,0.0577,0.0552,0.0665,0.0797,0.0835,0.0844,0.0845,0.0845]},{"fps":15,"origin":[[0,0,0.123,0,0,0],[0,0,0,1.5708,-0.1359,-3.1416],[0.28503,0,0,0,0,-1.7939],[-0.021984,-0.25075,0,1.5708,0,0],[0,0,0,-1.5708,0,0],[0.000088259,-0.091,0,1.5708,0,0]],"xyz":[[0.19852,0.1215,0.18414],[0.19852,0.1215,0.18414],[0.19852,0.1215,0.18414],[0.19852,0.1215,0.18414],[0.19852,0.1215,0.18414],[0.19852,0.1215,0.18414],[0.19852,0.1215,0.18414],[0.19852,0.1215,0.18414],[0.19852,0.1215,0.18414],[0.19785,0.11907,0.1826],[0.19848,0.12015,0.18225],[0.1988,0.12253,0.18038],[0.20024,0.12579,0.17768],[0.20101,0.12799,0.17344],[0.20296,0.1301,0.16905],[0.20527,0.13116,0.16275],[0.2074,0.13154,0.15612],[0.21041,0.13209,0.15274],[0.21248,0.13156,0.14796],[0.21479,0.13143,0.14454],[0.21719,0.13244,0.14194],[0.21949,0.13494,0.14251],[0.22145,0.1392,0.14321],[0.22262,0.143,0.14363],[0.2251,0.14827,0.14328],[0.22631,0.15319,0.14143],[0.22804,0.15674,0.14024],[0.23077,0.1631,0.14081],[0.23404,0.16875,0.14181],[0.23637,0.17209,0.14097],[0.24011,0.1771,0.14189],[0.24304,0.18263,0.14085],[0.24492,0.18651,0.13946],[0.24729,0.18976,0.13969],[0.24992,0.18739,0.14097],[0.25229,0.18375,0.14211],[0.24845,0.17479,0.14199],[0.24209,0.16381,0.14179],[0.23822,0.15662,0.14068],[0.23268,0.1492,0.13904],[0.22931,0.14355,0.13732],[0.22733,0.13992,0.13561],[0.22706,0.1366,0.13409],[0.22434,0.13445,0.13124],[0.22252,0.13302,0.12844],[0.22103,0.13259,0.1255],[0.21928,0.13368,0.12302],[0.21805,0.13633,0.12234],[0.21598,0.13878,0.12048],[0.21551,0.14118,0.11972],[0.21537,0.14124,0.11863],[0.21525,0.14051,0.11701],[0.21507,0.14001,0.11513],[0.21484,0.13939,0.11388],[0.21455,0.13796,0.11218],[0.21458,0.13551,0.10867],[0.21533,0.13396,0.10594],[0.21667,0.13356,0.10208],[0.21814,0.13464,0.09904],[0.21892,0.1356,0.09596],[0.22144,0.13713,0.09239],[0.22338,0.13777,0.08844],[0.22471,0.13877,0.08595],[0.22595,0.13999,0.08252],[0.22668,0.14094,0.08012],[0.22699,0.14144,0.07807],[0.22672,0.14147,0.07509],[0.22627,0.14218,0.07228],[0.22595,0.14325,0.07025],[0.22579,0.1443,0.06841],[0.22522,0.14651,0.06733],[0.22464,0.14821,0.06666],[0.22389,0.14911,0.0657],[0.22251,0.14919,0.06498],[0.22175,0.14857,0.06421],[0.22075,0.14757,0.06312],[0.21933,0.14681,0.06187],[0.21829,0.14573,0.06018],[0.21635,0.14348,0.05719],[0.21454,0.14129,0.05464],[0.21369,0.14,0.05332],[0.21384,0.13928,0.05124],[0.21295,0.13803,0.04822],[0.21353,0.13814,0.04739],[0.21291,0.13713,0.04462],[0.2143,0.13705,0.04388],[0.21482,0.1372,0.04256],[0.21508,0.13745,0.04066],[0.21604,0.13734,0.04024],[0.21592,0.13714,0.03858],[0.21633,0.13734,0.03746],[0.21661,0.13676,0.03614],[0.21736,0.13711,0.03581],[0.21698,0.13712,0.03504],[0.21735,0.13726,0.03511],[0.21735,0.13726,0.03511],[0.2181,0.13731,0.03566],[0.21854,0.13632,0.03672],[0.2182,0.13586,0.03812],[0.2172,0.13478,0.039],[0.21765,0.1338,0.04068],[0.21733,0.13247,0.04141],[0.21789,0.13066,0.04356],[0.21861,0.12798,0.04573],[0.2196,0.12336,0.04979],[0.22244,0.11805,0.05487],[0.22478,0.11258,0.05985],[0.22692,0.10743,0.06455],[0.23145,0.10051,0.07233],[0.23502,0.09323,0.08123],[0.23637,0.08581,0.08873],[0.23789,0.08206,0.09747],[0.23778,0.0821,0.09959],[0.23741,0.08227,0.0995],[0.23741,0.08227,0.0995],[0.23741,0.08227,0.0995],[0.23967,0.08047,0.10113],[0.24214,0.07856,0.10318],[0.24219,0.07542,0.1057],[0.24369,0.0721,0.10917],[0.24809,0.06718,0.11358],[0.25204,0.06143,0.11566],[0.25836,0.05617,0.11765],[0.26735,0.05018,0.12138],[0.27457,0.04569,0.12246],[0.28222,0.04265,0.12482],[0.29121,0.03762,0.12661],[0.30132,0.0331,0.12884],[0.3098,0.02893,0.12985],[0.32021,0.02534,0.13181],[0.33106,0.02225,0.13293],[0.33924,0.01909,0.13372],[0.34915,0.01654,0.13489],[0.35807,0.01505,0.13402],[0.36535,0.01519,0.13276],[0.37314,0.01626,0.13015],[0.38012,0.01788,0.12692],[0.38383,0.01964,0.12232],[0.38765,0.02152,0.11613],[0.39135,0.02275,0.11067],[0.39365,0.0233,0.10583],[0.39454,0.02405,0.10177],[0.39566,0.02471,0.09951],[0.39576,0.02347,0.09845],[0.39645,0.02276,0.09724],[0.39662,0.02306,0.09653],[0.39798,0.02268,0.09556],[0.39815,0.02274,0.09447],[0.39832,0.02308,0.09175],[0.39924,0.02315,0.09116],[0.39879,0.02233,0.08935],[0.39858,0.02194,0.08849],[0.39814,0.02193,0.08873],[0.39807,0.02121,0.08949],[0.39724,0.02097,0.09049],[0.39794,0.02078,0.0952],[0.3983,0.0204,0.10369],[0.39759,0.02093,0.11525],[0.39719,0.02079,0.12841],[0.39605,0.02284,0.14241],[0.39312,0.0271,0.15843],[0.38879,0.03106,0.16871],[0.38179,0.03337,0.17887]],"joints":[[0.48274,0.97185,-0.81708,0.08067,1.00758,0.06604],[0.48274,0.97185,-0.81708,0.08067,1.00758,0.06604],[0.48274,0.97185,-0.81708,0.08067,1.00758,0.06604],[0.48274,0.97185,-0.81708,0.08067,1.00758,0.06604],[0.48274,0.97185,-0.81708,0.08067,1.00758,0.06604],[0.48274,0.97185,-0.81708,0.08067,1.00758,0.06604],[0.48274,0.97185,-0.81708,0.08067,1.00758,0.06604],[0.48274,0.97185,-0.81708,0.08067,1.00758,0.06604],[0.48274,0.97185,-0.81708,0.08067,1.00758,0.06604],[0.47621,0.97018,-0.81325,0.0787,1.0124,0.06604],[0.47928,0.97375,-0.81325,0.0787,1.00796,0.06604],[0.48248,0.98412,-0.81325,0.08529,1.00386,0.06259],[0.48991,0.99842,-0.81126,0.08845,0.99138,0.0581],[0.497,1.01383,-0.80676,0.08845,0.98164,0.04746],[0.50149,1.03201,-0.80275,0.08845,0.96796,0.04154],[0.50149,1.05434,-0.79592,0.08845,0.95285,0.03293],[0.49918,1.07605,-0.79276,0.08845,0.94152,0.02868],[0.49588,1.09612,-0.79034,0.08845,0.92993,0.02189],[0.49044,1.1145,-0.78758,0.08845,0.92197,0.01936],[0.48243,1.12865,-0.78501,0.09372,0.91169,0.01529],[0.48065,1.14286,-0.78501,0.09585,0.90085,0.00932],[0.48749,1.1497,-0.79105,0.09324,0.89719,0],[0.50871,1.16475,-0.80331,0.07791,0.88937,-0.02464],[0.53283,1.17464,-0.81179,0.05749,0.88511,-0.05459],[0.56376,1.19354,-0.8243,0.02887,0.87752,-0.08566],[0.59505,1.21292,-0.83313,0,0.87197,-0.11673],[0.61994,1.22899,-0.84137,-0.02845,0.86752,-0.14472],[0.6511,1.2462,-0.85422,-0.05904,0.85793,-0.17621],[0.67563,1.26407,-0.86717,-0.08657,0.84863,-0.20736],[0.69136,1.27802,-0.87628,-0.10711,0.8443,-0.23209],[0.70618,1.29304,-0.88813,-0.12584,0.83322,-0.26367],[0.72424,1.31132,-0.8963,-0.14673,0.81976,-0.2951],[0.73749,1.32477,-0.90024,-0.1631,0.80891,-0.32318],[0.7422,1.3343,-0.90666,-0.16865,0.79971,-0.35301],[0.72642,1.3343,-0.91176,-0.15961,0.80212,-0.36228],[0.70361,1.33235,-0.91579,-0.14165,0.80662,-0.35505],[0.67246,1.3116,-0.9045,-0.10814,0.82809,-0.32472],[0.64085,1.28409,-0.88947,-0.07824,0.85999,-0.29259],[0.61279,1.27048,-0.88073,-0.05084,0.88101,-0.26512],[0.5817,1.25473,-0.86916,-0.01784,0.90563,-0.23354],[0.55053,1.24587,-0.86038,0.01312,0.92162,-0.20213],[0.52863,1.24379,-0.85341,0.03718,0.92759,-0.17696],[0.49431,1.23971,-0.84636,0.06885,0.93164,-0.14216],[0.47035,1.23742,-0.83497,0.09969,0.93546,-0.11425],[0.44916,1.23742,-0.82437,0.12746,0.93546,-0.08838],[0.42783,1.23929,-0.81332,0.15951,0.93232,-0.06774],[0.41301,1.24119,-0.80304,0.19076,0.92811,-0.05189],[0.4057,1.24119,-0.79676,0.21845,0.92324,-0.04499],[0.39757,1.24119,-0.78557,0.24887,0.91672,-0.03873],[0.39757,1.24119,-0.77908,0.26461,0.90712,-0.03873],[0.39757,1.24119,-0.77412,0.26649,0.90124,-0.04035],[0.39602,1.24119,-0.76758,0.26649,0.89474,-0.04499],[0.3954,1.24271,-0.7615,0.26649,0.88841,-0.04676],[0.3954,1.24271,-0.75681,0.26466,0.8841,-0.05328],[0.3954,1.24271,-0.75131,0.2584,0.87996,-0.05995],[0.3954,1.24798,-0.74388,0.2467,0.8728,-0.06959],[0.39755,1.25423,-0.74081,0.23553,0.86762,-0.08208],[0.40356,1.26851,-0.73922,0.22216,0.85601,-0.09543],[0.41226,1.28214,-0.73922,0.2137,0.84427,-0.1105],[0.41933,1.29531,-0.73922,0.20776,0.83608,-0.12034],[0.42579,1.31244,-0.73922,0.2031,0.81903,-0.13235],[0.429,1.32999,-0.73922,0.19905,0.80627,-0.14144],[0.43152,1.34156,-0.73922,0.19905,0.79653,-0.14903],[0.43501,1.35685,-0.73922,0.19905,0.7858,-0.15533],[0.43799,1.36747,-0.73922,0.19905,0.77842,-0.16013],[0.43974,1.37602,-0.73922,0.19905,0.77421,-0.16485],[0.44197,1.38548,-0.73679,0.19719,0.76911,-0.17211],[0.447,1.39443,-0.73428,0.1952,0.76285,-0.17678],[0.45316,1.40061,-0.73173,0.19323,0.75566,-0.18373],[0.4593,1.40801,-0.73173,0.19001,0.75135,-0.19218],[0.47269,1.41241,-0.73173,0.18232,0.74573,-0.20722],[0.48429,1.41499,-0.73173,0.17429,0.74182,-0.21852],[0.49236,1.41824,-0.73173,0.16781,0.7407,-0.22883],[0.49875,1.41757,-0.72892,0.16132,0.7407,-0.23729],[0.49875,1.41757,-0.72618,0.16006,0.7407,-0.24016],[0.49875,1.41757,-0.72232,0.15752,0.7407,-0.24398],[0.49875,1.41757,-0.71766,0.15752,0.7407,-0.24585],[0.49703,1.42017,-0.71391,0.15752,0.7407,-0.24585],[0.49295,1.42408,-0.70639,0.15752,0.7407,-0.24585],[0.4889,1.42585,-0.6981,0.15752,0.7393,-0.24721],[0.48672,1.42665,-0.6937,0.15645,0.73831,-0.24721],[0.48464,1.43203,-0.68984,0.15645,0.73154,-0.24808],[0.4826,1.43827,-0.68317,0.15645,0.7251,-0.25032],[0.4826,1.44049,-0.68106,0.15645,0.71836,-0.25032],[0.48065,1.44841,-0.6774,0.15645,0.71442,-0.25194],[0.47883,1.45072,-0.6753,0.15645,0.70499,-0.25265],[0.47883,1.45681,-0.67562,0.15645,0.70092,-0.25426],[0.47883,1.4632,-0.67312,0.15867,0.69304,-0.25426],[0.47719,1.4655,-0.67312,0.15867,0.68874,-0.25494],[0.47719,1.47053,-0.67087,0.15867,0.68399,-0.25665],[0.47684,1.47527,-0.6704,0.16015,0.67947,-0.25894],[0.47478,1.47939,-0.66865,0.16015,0.67523,-0.25962],[0.47478,1.48137,-0.66865,0.16081,0.67078,-0.26189],[0.47478,1.48301,-0.66675,0.16261,0.66857,-0.26189],[0.47478,1.48301,-0.66675,0.16261,0.6668,-0.26189],[0.47478,1.48301,-0.66675,0.16261,0.6668,-0.26189],[0.47478,1.4811,-0.66675,0.16099,0.6668,-0.26189],[0.47061,1.47522,-0.66487,0.16099,0.66417,-0.26189],[0.46935,1.4676,-0.66295,0.16099,0.66633,-0.26189],[0.46686,1.4606,-0.66,0.16099,0.67059,-0.2629],[0.46237,1.45285,-0.65916,0.16099,0.67274,-0.2629],[0.45801,1.44709,-0.65661,0.16099,0.67506,-0.2629],[0.45012,1.43695,-0.65565,0.16099,0.6793,-0.2629],[0.43954,1.42604,-0.65425,0.15898,0.68567,-0.2629],[0.42364,1.40654,-0.65333,0.15326,0.69518,-0.2629],[0.40195,1.38359,-0.65195,0.14848,0.7,-0.2629],[0.38162,1.36345,-0.65424,0.1408,0.71086,-0.26196],[0.36366,1.3443,-0.65619,0.13203,0.71991,-0.26196],[0.33826,1.31769,-0.66282,0.11929,0.72984,-0.26829],[0.3114,1.28765,-0.6715,0.10889,0.7462,-0.26979],[0.28552,1.25931,-0.67757,0.10039,0.76594,-0.27403],[0.26625,1.22805,-0.68307,0.10434,0.7754,-0.27618],[0.26618,1.21916,-0.68307,0.10434,0.77917,-0.27618],[0.26618,1.21916,-0.68307,0.1062,0.78074,-0.27618],[0.26618,1.21916,-0.68307,0.1062,0.78074,-0.27618],[0.26618,1.21916,-0.68307,0.1062,0.78074,-0.27618],[0.26021,1.21916,-0.68853,0.101,0.78074,-0.27829],[0.25583,1.2163,-0.6923,0.09268,0.77742,-0.2814],[0.24763,1.207,-0.69527,0.08582,0.78618,-0.28547],[0.23949,1.19602,-0.69832,0.07617,0.78842,-0.29274],[0.22731,1.19024,-0.70743,0.05946,0.78658,-0.3017],[0.21265,1.19305,-0.71641,0.04269,0.78658,-0.31409],[0.19769,1.20084,-0.72573,0.02731,0.7747,-0.32465],[0.17897,1.21327,-0.74344,0.01138,0.76154,-0.34151],[0.1649,1.23114,-0.75835,0,0.75089,-0.3536],[0.14998,1.24692,-0.77522,0,0.73939,-0.36409],[0.1343,1.26875,-0.7955,-0.01138,0.7271,-0.37945],[0.11737,1.29277,-0.81851,-0.01627,0.71227,-0.3938],[0.10325,1.31652,-0.83956,-0.02155,0.70218,-0.41082],[0.08954,1.34233,-0.86404,-0.02358,0.6867,-0.42579],[0.07718,1.37371,-0.89296,-0.02358,0.67485,-0.44354],[0.06596,1.39724,-0.9153,-0.02358,0.6668,-0.45934],[0.05566,1.42513,-0.94295,-0.02101,0.65724,-0.47393],[0.04911,1.45487,-0.96745,-0.01857,0.64806,-0.4892],[0.0476,1.48119,-0.98918,-0.01623,0.6427,-0.49897],[0.047,1.51203,-1.01219,-0.00956,0.63649,-0.51133],[0.047,1.54216,-1.03404,0,0.63239,-0.52182],[0.04894,1.56633,-1.04735,0.00625,0.63239,-0.52946],[0.05091,1.59492,-1.06142,0.01316,0.63239,-0.53922],[0.05091,1.62097,-1.07518,0.02089,0.63239,-0.54536],[0.05091,1.64166,-1.08551,0.02402,0.63444,-0.55121],[0.05091,1.65766,-1.09427,0.02902,0.64123,-0.55683],[0.05091,1.66873,-1.10191,0.03327,0.64563,-0.56585],[0.04681,1.67489,-1.10888,0.03564,0.65509,-0.57043],[0.04484,1.68248,-1.11638,0.03562,0.66202,-0.57831],[0.04484,1.68667,-1.12064,0.03751,0.66686,-0.58378],[0.04309,1.69311,-1.12546,0.03934,0.66665,-0.58783],[0.04309,1.69913,-1.13155,0.03934,0.67394,-0.59448],[0.04309,1.70847,-1.13574,0.04145,0.67785,-0.59887],[0.04309,1.71421,-1.1422,0.04147,0.68206,-0.6068],[0.04096,1.72028,-1.14609,0.04147,0.6892,-0.60926],[0.03915,1.72348,-1.1485,0.04358,0.69337,-0.61361],[0.03915,1.72348,-1.15066,0.04341,0.6986,-0.61834],[0.03721,1.72348,-1.15485,0.04341,0.70527,-0.62214],[0.03559,1.72123,-1.15719,0.04601,0.71311,-0.62427],[0.03496,1.71199,-1.16166,0.04601,0.71763,-0.62841],[0.03318,1.69368,-1.16787,0.0476,0.727,-0.6304],[0.03269,1.6682,-1.17695,0.05156,0.74473,-0.6304],[0.03081,1.64014,-1.18752,0.05459,0.76133,-0.63232],[0.03297,1.61115,-1.20058,0.06121,0.78198,-0.63232],[0.03862,1.57657,-1.21496,0.07257,0.80905,-0.63048],[0.04402,1.55127,-1.22334,0.08287,0.83476,-0.6249],[0.04592,1.51945,-1.22588,0.09172,0.86418,-0.622]],"opening":[0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0843,0.0767,0.0647,0.0511,0.039,0.0331,0.0229,0.0094,0.0061,0.0054,0.0053,0.005,0.0047,0.0045,0.0041,0.0035,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0031,0.0041,0.0427,0.0523,0.0558,0.0598,0.0616,0.0653,0.0704,0.0751,0.0781,0.0805,0.0836,0.0844,0.0846,0.0845]},{"fps":15,"origin":[[0,0,0.123,0,0,0],[0,0,0,1.5708,-0.1359,-3.1416],[0.28503,0,0,0,0,-1.7939],[-0.021984,-0.25075,0,1.5708,0,0],[0,0,0,-1.5708,0,0],[0.000088259,-0.091,0,1.5708,0,0]],"xyz":[[0.19869,0.12148,0.18431],[0.19869,0.12148,0.18431],[0.19869,0.12148,0.18431],[0.19869,0.12148,0.18431],[0.19869,0.12148,0.18431],[0.19869,0.12148,0.18431],[0.19869,0.12148,0.18431],[0.19928,0.12166,0.1864],[0.1991,0.12191,0.18385],[0.19877,0.12334,0.17672],[0.19726,0.12406,0.16753],[0.19721,0.12641,0.15968],[0.19685,0.12748,0.1502],[0.19985,0.12871,0.14641],[0.20137,0.12981,0.1465],[0.20403,0.13215,0.15113],[0.20375,0.1359,0.15693],[0.20211,0.13926,0.161],[0.20017,0.14093,0.16344],[0.20021,0.14191,0.16522],[0.20038,0.14152,0.16401],[0.20078,0.14149,0.1616],[0.20122,0.14133,0.1566],[0.20217,0.14183,0.15461],[0.20425,0.14274,0.151],[0.206,0.14347,0.15146],[0.206,0.14347,0.15146],[0.206,0.14347,0.15146],[0.206,0.14347,0.15146],[0.2063,0.14365,0.15269],[0.20709,0.14367,0.15324],[0.2053,0.14175,0.14995],[0.20624,0.14026,0.15023],[0.20539,0.13796,0.15068],[0.20321,0.13508,0.1521],[0.20161,0.1334,0.15376],[0.19945,0.1322,0.15693],[0.19814,0.13158,0.15853],[0.19842,0.1314,0.15654],[0.19844,0.13108,0.14722],[0.19984,0.13083,0.13806],[0.20089,0.13083,0.13098],[0.20219,0.13081,0.12301],[0.2042,0.13,0.11837],[0.20467,0.12802,0.11303],[0.20688,0.12562,0.1101],[0.20752,0.12417,0.10619],[0.20873,0.12342,0.10322],[0.2088,0.12278,0.09928],[0.20895,0.12261,0.09389],[0.20864,0.12193,0.08777],[0.21081,0.12245,0.08274],[0.21149,0.12253,0.0774],[0.21323,0.12322,0.07493],[0.2159,0.12376,0.07137],[0.21799,0.12474,0.06852],[0.22088,0.12606,0.06719],[0.22347,0.1281,0.06509],[0.2261,0.13015,0.06256],[0.22905,0.13181,0.06034],[0.2304,0.13279,0.05625],[0.23241,0.13487,0.05325],[0.2337,0.13595,0.05087],[0.23436,0.13687,0.04802],[0.23555,0.13818,0.04634],[0.23585,0.1389,0.04514],[0.23649,0.13916,0.04456],[0.23713,0.13955,0.04499],[0.23713,0.13955,0.04499],[0.23713,0.13955,0.04499],[0.23706,0.13954,0.04536],[0.23742,0.13953,0.04554],[0.23793,0.13988,0.04667],[0.23847,0.14014,0.04766],[0.23833,0.13945,0.04778],[0.23909,0.13915,0.04966],[0.23991,0.13761,0.05132],[0.24153,0.1357,0.05488],[0.24416,0.13205,0.05992],[0.24687,0.12727,0.06584],[0.24967,0.12298,0.07209],[0.25385,0.11716,0.08102],[0.25932,0.11129,0.09198],[0.26248,0.10516,0.10026],[0.26657,0.09804,0.10893],[0.27184,0.09149,0.11713],[0.2764,0.08563,0.12293],[0.28109,0.07997,0.12958],[0.28747,0.07452,0.13845],[0.29205,0.07059,0.14444],[0.29741,0.06536,0.14962],[0.30507,0.06016,0.15562],[0.31048,0.0563,0.15993],[0.31837,0.05042,0.16207],[0.32751,0.04461,0.16536],[0.33496,0.04109,0.16801],[0.34292,0.0351,0.16794],[0.35145,0.03086,0.16708],[0.35918,0.02823,0.16672],[0.36746,0.02564,0.16543],[0.37694,0.02609,0.16697],[0.38544,0.02612,0.1674],[0.39275,0.02757,0.1647],[0.39819,0.02932,0.16019],[0.40281,0.0318,0.15603],[0.40464,0.03324,0.14668],[0.40458,0.03381,0.13341],[0.40382,0.03238,0.1205],[0.40124,0.03098,0.10945],[0.39976,0.03058,0.1067],[0.39988,0.02908,0.10671],[0.39767,0.02785,0.10452],[0.39666,0.02665,0.10275],[0.39669,0.02594,0.10217],[0.39682,0.02639,0.10183],[0.39696,0.02604,0.10014],[0.39781,0.02548,0.10022],[0.3983,0.02589,0.09904],[0.39866,0.02545,0.09749],[0.3991,0.02583,0.0974],[0.39946,0.02621,0.09713],[0.39997,0.02596,0.09692],[0.39995,0.02619,0.0971],[0.40045,0.02644,0.09783],[0.39968,0.02601,0.09824],[0.39979,0.02625,0.10047],[0.40136,0.0266,0.10622],[0.40345,0.02667,0.11604],[0.40537,0.02707,0.12735],[0.40579,0.02802,0.14287],[0.40726,0.02916,0.16119],[0.40648,0.03178,0.17538],[0.40364,0.03564,0.19078],[0.39804,0.03912,0.20283],[0.39088,0.04342,0.20871],[0.38238,0.0482,0.21629],[0.37377,0.04978,0.22337]],"joints":[[0.48234,0.97203,-0.81763,0.08065,1.00751,0.06503],[0.48234,0.97203,-0.81763,0.08065,1.00751,0.06503],[0.48234,0.97203,-0.81763,0.08065,1.00751,0.06503],[0.48234,0.97203,-0.81763,0.08065,1.00751,0.06503],[0.48234,0.97203,-0.81763,0.08065,1.00751,0.06503],[0.48234,0.97203,-0.81763,0.08065,1.00751,0.06503],[0.48234,0.97203,-0.81763,0.08065,1.00751,0.06503],[0.48028,0.9692,-0.82153,0.08262,1.00751,0.06503],[0.4786,0.97478,-0.8173,0.08636,1.00555,0.06658],[0.4786,0.99381,-0.80767,0.09413,0.99964,0.06932],[0.4786,1.01411,-0.79315,0.10149,0.99458,0.07123],[0.4786,1.03566,-0.78035,0.11374,0.98025,0.07343],[0.4786,1.0624,-0.76758,0.12057,0.96944,0.07486],[0.4786,1.07917,-0.76337,0.12055,0.9512,0.07486],[0.48054,1.07994,-0.76128,0.12055,0.93972,0.06725],[0.487,1.06762,-0.76128,0.11823,0.92284,0.06203],[0.50358,1.04444,-0.75684,0.11654,0.90298,0.04494],[0.51992,1.02247,-0.74848,0.11654,0.88685,0.0352],[0.53137,0.99583,-0.73047,0.11654,0.8646,0.02621],[0.53529,0.97457,-0.71229,0.11863,0.83675,0.0259],[0.53529,0.96234,-0.69342,0.11863,0.81331,0.0259],[0.53529,0.95267,-0.67106,0.12057,0.78433,0.0259],[0.53611,0.95206,-0.64788,0.12057,0.75585,0.0259],[0.53777,0.95033,-0.63382,0.12057,0.733,0.0259],[0.53777,0.95752,-0.61919,0.12257,0.70448,0.02777],[0.53777,0.95915,-0.61724,0.12257,0.69216,0.02777],[0.53777,0.95915,-0.61724,0.12257,0.69216,0.02777],[0.53777,0.95915,-0.61724,0.12257,0.69216,0.02777],[0.53777,0.95915,-0.61724,0.12257,0.69216,0.02777],[0.53777,0.95703,-0.61907,0.12257,0.69216,0.02777],[0.53777,0.95693,-0.61931,0.12038,0.6886,0.02777],[0.5358,0.95693,-0.61287,0.11781,0.69461,0.02777],[0.53384,0.95164,-0.60813,0.1099,0.68775,0.02532],[0.5318,0.9381,-0.60039,0.10278,0.68663,0.0221],[0.5318,0.91305,-0.58832,0.09322,0.68626,0.01796],[0.53411,0.88862,-0.57454,0.08575,0.67783,0.01489],[0.53618,0.85724,-0.56043,0.08367,0.66909,0.01079],[0.54035,0.83381,-0.54498,0.07901,0.65443,0.00852],[0.54021,0.8295,-0.53042,0.07901,0.6356,0.00656],[0.54021,0.84828,-0.51095,0.07901,0.61607,0.00656],[0.53578,0.87493,-0.49545,0.08266,0.59367,0.00874],[0.5337,0.89696,-0.48394,0.08472,0.57509,0.01126],[0.53201,0.92633,-0.47534,0.08472,0.55795,0.01124],[0.52587,0.94593,-0.47063,0.08472,0.54414,0.01124],[0.52131,0.96005,-0.46242,0.07861,0.53519,0.00944],[0.51147,0.96916,-0.45551,0.07343,0.52102,0.00693],[0.50629,0.98103,-0.44972,0.07158,0.51253,0.00693],[0.50187,0.99211,-0.44457,0.07158,0.50025,0],[0.49993,1.00424,-0.43862,0.07158,0.49129,0],[0.49993,1.02262,-0.43069,0.07158,0.4763,0],[0.49798,1.04133,-0.42075,0.074,0.46096,0],[0.49616,1.06814,-0.4171,0.0761,0.43864,0],[0.49618,1.09094,-0.41176,0.07617,0.42157,0],[0.49618,1.10771,-0.41176,0.07617,0.4078,0],[0.49422,1.1315,-0.41176,0.07617,0.38821,-0.00555],[0.49422,1.15028,-0.41176,0.07775,0.37261,-0.00703],[0.49422,1.16838,-0.41569,0.07842,0.35936,-0.00766],[0.49618,1.18928,-0.42005,0.08269,0.34083,-0.01208],[0.49838,1.21194,-0.4241,0.08303,0.32519,-0.01208],[0.50009,1.23348,-0.42925,0.08477,0.3085,-0.01407],[0.50072,1.25716,-0.43162,0.08891,0.29636,-0.01552],[0.50447,1.27948,-0.43551,0.09121,0.28126,-0.01552],[0.50623,1.29582,-0.439,0.09121,0.27313,-0.01552],[0.50808,1.312,-0.44139,0.09332,0.26613,-0.01639],[0.51047,1.32458,-0.44366,0.09519,0.25681,-0.01805],[0.51229,1.33132,-0.44358,0.09704,0.25086,-0.01805],[0.51229,1.33575,-0.44401,0.09721,0.24642,-0.01805],[0.51229,1.33577,-0.44401,0.09917,0.24264,-0.01805],[0.51229,1.33577,-0.44401,0.09917,0.24264,-0.01805],[0.51229,1.33577,-0.44401,0.09917,0.24264,-0.01805],[0.51229,1.33577,-0.44401,0.09917,0.24264,-0.01805],[0.51229,1.33397,-0.44401,0.09643,0.24204,-0.02206],[0.51229,1.33066,-0.44401,0.0983,0.24024,-0.0208],[0.51229,1.32788,-0.44401,0.0983,0.23822,-0.0208],[0.51037,1.32544,-0.4422,0.0983,0.23822,-0.02307],[0.50803,1.31865,-0.4422,0.0983,0.23822,-0.02279],[0.50215,1.31059,-0.4404,0.09627,0.23822,-0.02339],[0.4934,1.29654,-0.4404,0.09472,0.24089,-0.02639],[0.47832,1.27659,-0.4404,0.08816,0.24475,-0.03047],[0.46044,1.25212,-0.4404,0.07665,0.25145,-0.04072],[0.44323,1.22861,-0.44241,0.06941,0.25873,-0.04958],[0.42071,1.19847,-0.44827,0.05404,0.26957,-0.06215],[0.39596,1.16628,-0.45557,0.04323,0.2741,-0.07414],[0.37565,1.1422,-0.4626,0.03224,0.28417,-0.08896],[0.34709,1.11479,-0.47077,0.02293,0.29585,-0.10317],[0.32196,1.09975,-0.48293,0.01145,0.30027,-0.12036],[0.30042,1.09385,-0.49642,0,0.3072,-0.13483],[0.27718,1.08746,-0.51149,0,0.31381,-0.15162],[0.25576,1.08212,-0.53004,-0.00901,0.31367,-0.16596],[0.23981,1.08212,-0.54702,-0.01122,0.31835,-0.18443],[0.21965,1.08605,-0.5646,-0.01407,0.32245,-0.20019],[0.1985,1.10113,-0.59099,-0.01651,0.32245,-0.22071],[0.18312,1.11031,-0.60785,-0.01651,0.32036,-0.23162],[0.1613,1.13548,-0.63286,-0.01923,0.32036,-0.25251],[0.13942,1.16138,-0.65855,-0.01923,0.31275,-0.27147],[0.12633,1.18337,-0.68064,-0.02108,0.30699,-0.28465],[0.10615,1.21297,-0.70365,-0.02112,0.30318,-0.3028],[0.09116,1.24634,-0.72703,-0.01916,0.29571,-0.32086],[0.08118,1.27522,-0.74824,-0.01546,0.28779,-0.33622],[0.07163,1.30858,-0.77316,-0.0114,0.28332,-0.35373],[0.0691,1.34134,-0.80383,0,0.27519,-0.36914],[0.06765,1.36879,-0.82844,0,0.26957,-0.38244],[0.06765,1.40094,-0.85169,0.01587,0.26698,-0.39371],[0.0698,1.43257,-0.87186,0.02452,0.26915,-0.40607],[0.07397,1.45665,-0.88631,0.03213,0.26909,-0.41336],[0.07559,1.48568,-0.896,0.04163,0.27791,-0.42254],[0.07559,1.51706,-0.89867,0.04903,0.28789,-0.43256],[0.07156,1.54783,-0.89982,0.05222,0.29372,-0.44272],[0.06751,1.56999,-0.89982,0.05582,0.30819,-0.4516],[0.06528,1.57399,-0.89982,0.06283,0.31652,-0.46152],[0.06105,1.57399,-0.89982,0.06555,0.31652,-0.47208],[0.0569,1.57507,-0.89982,0.07074,0.32934,-0.47942],[0.05301,1.57755,-0.89982,0.0751,0.33519,-0.49129],[0.05077,1.57905,-0.89982,0.07746,0.33519,-0.49623],[0.05077,1.58158,-0.90371,0.0821,0.34064,-0.50149],[0.04861,1.58717,-0.90633,0.08796,0.34388,-0.51033],[0.04644,1.5894,-0.90883,0.09151,0.34336,-0.51667],[0.04644,1.59481,-0.91262,0.09585,0.34634,-0.52435],[0.04445,1.60038,-0.91515,0.09975,0.34812,-0.5313],[0.04445,1.60244,-0.91783,0.10386,0.34996,-0.53606],[0.04445,1.60478,-0.92033,0.10809,0.34996,-0.54084],[0.04262,1.60726,-0.92319,0.11341,0.35378,-0.54686],[0.04262,1.60726,-0.9245,0.11563,0.35606,-0.55147],[0.04262,1.60726,-0.92714,0.11798,0.35779,-0.55875],[0.04072,1.6052,-0.92848,0.12045,0.36472,-0.56215],[0.04072,1.60055,-0.93106,0.12195,0.36898,-0.56788],[0.04072,1.59118,-0.93729,0.12481,0.37097,-0.57212],[0.03911,1.57364,-0.94738,0.13025,0.37792,-0.57631],[0.03911,1.55296,-0.95705,0.13258,0.38275,-0.57783],[0.03911,1.52156,-0.97042,0.13806,0.39902,-0.58067],[0.03911,1.48915,-0.98824,0.14607,0.41171,-0.58067],[0.04309,1.46182,-1.00243,0.15148,0.42886,-0.57856],[0.04932,1.42878,-1.01599,0.15919,0.45173,-0.57856],[0.05431,1.39536,-1.02339,0.16732,0.48016,-0.57379],[0.06137,1.36893,-1.02339,0.17589,0.50971,-0.56641],[0.06978,1.33535,-1.021,0.18511,0.53884,-0.55842],[0.07166,1.30198,-1.01943,0.18804,0.5703,-0.55631]],"opening":[0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0837,0.075,0.0632,0.0516,0.0447,0.0334,0.023,0.0085,0.0062,0.0058,0.0058,0.0058,0.0055,0.0053,0.0044,0.0033,0.003,0.003,0.003,0.0028,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0027,0.0085,0.0477,0.0637,0.0747,0.0823,0.0842,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845]},{"fps":15,"origin":[[0,0,0.123,0,0,0],[0,0,0,1.5708,-0.1359,-3.1416],[0.28503,0,0,0,0,-1.7939],[-0.021984,-0.25075,0,1.5708,0,0],[0,0,0,-1.5708,0,0],[0.000088259,-0.091,0,1.5708,0,0]],"xyz":[[0.19848,0.12135,0.18376],[0.19848,0.12135,0.18376],[0.19848,0.12135,0.18376],[0.19848,0.12135,0.18376],[0.19848,0.12135,0.18376],[0.19848,0.12135,0.18376],[0.1987,0.12147,0.18512],[0.19732,0.1198,0.18688],[0.19737,0.12308,0.18605],[0.2003,0.12672,0.17987],[0.2031,0.12954,0.1752],[0.20621,0.13174,0.16982],[0.20814,0.13304,0.16346],[0.21141,0.13398,0.1572],[0.21352,0.133,0.14906],[0.21707,0.13283,0.14411],[0.21857,0.13223,0.13829],[0.22135,0.13277,0.13383],[0.2226,0.13289,0.12906],[0.22486,0.13411,0.1261],[0.226,0.13469,0.12285],[0.22714,0.13488,0.1209],[0.22806,0.1351,0.12021],[0.22852,0.13552,0.11977],[0.22855,0.13557,0.11953],[0.22825,0.13575,0.11933],[0.22825,0.13575,0.11933],[0.22825,0.13575,0.11933],[0.22825,0.13575,0.11933],[0.22859,0.13587,0.11863],[0.2286,0.13583,0.11657],[0.22931,0.13675,0.11517],[0.22834,0.13704,0.11044],[0.22837,0.13706,0.10481],[0.22715,0.13716,0.09896],[0.22639,0.13652,0.09221],[0.22569,0.13574,0.08642],[0.22458,0.13491,0.08153],[0.22354,0.13347,0.07651],[0.22164,0.13237,0.07086],[0.22141,0.13149,0.06695],[0.22071,0.13126,0.06245],[0.22072,0.13173,0.05799],[0.22027,0.13169,0.05467],[0.22151,0.13215,0.05235],[0.22109,0.13184,0.04996],[0.22209,0.13262,0.04731],[0.22203,0.13242,0.04545],[0.2221,0.13249,0.04285],[0.22202,0.13215,0.04025],[0.22211,0.13237,0.03939],[0.22257,0.13266,0.0392],[0.22205,0.13246,0.0387],[0.22304,0.13235,0.03881],[0.2236,0.1331,0.03949],[0.22253,0.13226,0.039],[0.22238,0.13219,0.04028],[0.22206,0.13211,0.0421],[0.22249,0.13198,0.04323],[0.22398,0.13128,0.04628],[0.22557,0.12936,0.04913],[0.22811,0.12638,0.05348],[0.23245,0.1231,0.05957],[0.23592,0.11927,0.06697],[0.24011,0.11596,0.0755],[0.24529,0.11023,0.08612],[0.24896,0.10424,0.09656],[0.25222,0.09862,0.10545],[0.25359,0.09672,0.11096],[0.25359,0.0967,0.11096],[0.25266,0.09673,0.1106],[0.25339,0.0969,0.11092],[0.25347,0.0966,0.11089],[0.25347,0.0966,0.11089],[0.25646,0.0945,0.11441],[0.25889,0.09235,0.11586],[0.25774,0.09002,0.11407],[0.26204,0.08457,0.11603],[0.27064,0.0766,0.11931],[0.27759,0.07102,0.12174],[0.28815,0.0633,0.12475],[0.30057,0.05469,0.12934],[0.30955,0.04802,0.13118],[0.32101,0.0426,0.13465],[0.3329,0.03689,0.13758],[0.34179,0.03256,0.13861],[0.35175,0.02882,0.13817],[0.36144,0.02613,0.13734],[0.36783,0.02447,0.13416],[0.374,0.02329,0.12944],[0.38083,0.02277,0.12557],[0.38442,0.02283,0.12157],[0.38717,0.02449,0.11664],[0.38987,0.02466,0.11333],[0.39178,0.02467,0.11129],[0.39233,0.02449,0.10807],[0.39288,0.02439,0.10493],[0.39367,0.02389,0.10348],[0.39394,0.02425,0.10165],[0.39486,0.02346,0.10032],[0.39556,0.02393,0.09918],[0.39554,0.02389,0.0965],[0.39567,0.02352,0.09418],[0.39687,0.02289,0.09445],[0.39643,0.02314,0.09318],[0.39645,0.02251,0.09349],[0.39593,0.02179,0.09319],[0.39573,0.02081,0.09346],[0.39532,0.02118,0.09395],[0.3946,0.02028,0.09436],[0.39384,0.01983,0.09644],[0.39347,0.01959,0.10095],[0.39431,0.01893,0.10741],[0.39212,0.0178,0.11816],[0.39328,0.01775,0.13317],[0.39025,0.01846,0.14221],[0.38865,0.0189,0.15646],[0.38408,0.01981,0.16866],[0.3796,0.02118,0.17855],[0.37223,0.02251,0.18928],[0.36375,0.02354,0.19777],[0.35769,0.02454,0.20549],[0.34941,0.02477,0.21362],[0.34519,0.02476,0.2236],[0.34223,0.02469,0.23327]],"joints":[[0.48257,0.97295,-0.81697,0.08027,1.00833,0.06632],[0.48257,0.97295,-0.81697,0.08027,1.00833,0.06632],[0.48257,0.97295,-0.81697,0.08027,1.00833,0.06632],[0.48257,0.97295,-0.81697,0.08027,1.00833,0.06632],[0.48257,0.97295,-0.81697,0.08027,1.00833,0.06632],[0.48257,0.97295,-0.81697,0.08027,1.00833,0.06632],[0.48257,0.97035,-0.81908,0.08027,1.00833,0.06632],[0.47988,0.95946,-0.81908,0.07882,1.01514,0.06632],[0.486,0.96466,-0.8172,0.08688,1.00665,0.06451],[0.49073,0.99498,-0.8151,0.09158,0.99182,0.06163],[0.49295,1.01835,-0.8131,0.09589,0.97702,0.05547],[0.49431,1.04399,-0.81114,0.09755,0.96244,0.05135],[0.49431,1.06828,-0.80685,0.09957,0.95164,0.04395],[0.49227,1.09373,-0.80252,0.09957,0.93541,0.03957],[0.48541,1.12064,-0.79568,0.09957,0.92522,0.03306],[0.47908,1.14246,-0.79364,0.09957,0.91111,0.02887],[0.47475,1.16216,-0.78901,0.09957,0.90251,0.02189],[0.47246,1.18106,-0.78645,0.09957,0.88776,0.01742],[0.46883,1.19887,-0.78381,0.10296,0.87998,0.0107],[0.46635,1.21407,-0.78381,0.10811,0.86853,0.00831],[0.46398,1.2278,-0.78308,0.11236,0.86202,0],[0.46153,1.23547,-0.7814,0.11488,0.85484,0],[0.45874,1.2395,-0.7814,0.11839,0.85085,-0.00756],[0.45696,1.24215,-0.7814,0.12243,0.84835,-0.00988],[0.45513,1.2433,-0.7814,0.12551,0.84835,-0.01595],[0.45513,1.2433,-0.78067,0.1272,0.84835,-0.01595],[0.45513,1.2433,-0.78067,0.1272,0.84835,-0.01595],[0.45513,1.2433,-0.78067,0.1272,0.84835,-0.01595],[0.45513,1.2433,-0.78067,0.1272,0.84835,-0.01595],[0.45513,1.24646,-0.78067,0.1272,0.84659,-0.01735],[0.45366,1.25304,-0.77906,0.12949,0.84456,-0.02311],[0.45366,1.25945,-0.77838,0.13329,0.83874,-0.02553],[0.45366,1.27231,-0.77283,0.13792,0.83423,-0.02882],[0.45366,1.28824,-0.76573,0.13936,0.82317,-0.03246],[0.45366,1.30449,-0.75903,0.14397,0.81722,-0.03512],[0.45119,1.32352,-0.75108,0.14769,0.8084,-0.03798],[0.44895,1.33923,-0.74348,0.15013,0.79969,-0.03798],[0.44693,1.3515,-0.73621,0.15272,0.79334,-0.03974],[0.44459,1.36176,-0.72597,0.15272,0.78332,-0.04267],[0.443,1.37469,-0.71602,0.15542,0.77561,-0.04267],[0.44077,1.38448,-0.70909,0.15624,0.76548,-0.04477],[0.44077,1.39668,-0.70187,0.15867,0.75451,-0.04477],[0.44077,1.40783,-0.69543,0.16396,0.7422,-0.04849],[0.44077,1.42035,-0.69089,0.16659,0.73171,-0.04849],[0.44077,1.42803,-0.68696,0.16856,0.71717,-0.05046],[0.44077,1.43581,-0.68483,0.16862,0.71351,-0.05236],[0.44077,1.44496,-0.68082,0.17356,0.69867,-0.05236],[0.44077,1.45072,-0.6785,0.17356,0.69352,-0.05236],[0.44077,1.45855,-0.6744,0.17589,0.6837,-0.05418],[0.44077,1.46574,-0.66996,0.17589,0.67471,-0.05604],[0.44077,1.46798,-0.6678,0.17822,0.66961,-0.05604],[0.44077,1.46798,-0.66605,0.17989,0.66436,-0.0581],[0.44077,1.46798,-0.66377,0.1805,0.66314,-0.0581],[0.44077,1.46798,-0.66377,0.17762,0.65904,-0.06006],[0.44077,1.46608,-0.66377,0.18146,0.65637,-0.06205],[0.44077,1.46398,-0.6598,0.17928,0.65637,-0.06205],[0.44077,1.45705,-0.65778,0.17928,0.65637,-0.0637],[0.44077,1.44789,-0.65593,0.17928,0.65813,-0.06571],[0.44077,1.44332,-0.65593,0.17708,0.65813,-0.06742],[0.43583,1.4315,-0.65593,0.17715,0.65813,-0.06777],[0.42715,1.42,-0.65593,0.17555,0.65996,-0.06974],[0.41411,1.40403,-0.65785,0.17174,0.66448,-0.07423],[0.40015,1.38459,-0.66261,0.16342,0.66672,-0.0791],[0.38422,1.36251,-0.67183,0.15579,0.68057,-0.08601],[0.37186,1.33682,-0.68017,0.14488,0.68801,-0.09523],[0.35209,1.30638,-0.69234,0.12943,0.70045,-0.10564],[0.33201,1.27589,-0.70445,0.11695,0.7173,-0.11509],[0.31407,1.25055,-0.71459,0.10521,0.72936,-0.12266],[0.30671,1.23438,-0.7196,0.10303,0.73461,-0.12753],[0.30671,1.23438,-0.7196,0.1029,0.73461,-0.12753],[0.30671,1.23438,-0.7196,0.10449,0.7389,-0.12753],[0.30671,1.23438,-0.7196,0.10449,0.73529,-0.12753],[0.30671,1.23438,-0.7196,0.10249,0.73529,-0.12753],[0.30671,1.23438,-0.7196,0.10249,0.73529,-0.12753],[0.29733,1.2299,-0.7267,0.10015,0.73529,-0.12753],[0.29238,1.22901,-0.72953,0.09132,0.73114,-0.12753],[0.28522,1.23105,-0.72754,0.09098,0.73733,-0.13175],[0.26925,1.23105,-0.73239,0.07798,0.7319,-0.13687],[0.24737,1.23714,-0.74379,0.0537,0.71761,-0.14823],[0.22967,1.24589,-0.75566,0.04046,0.70766,-0.1586],[0.20532,1.26282,-0.77404,0.02231,0.69078,-0.17371],[0.17998,1.28076,-0.79632,0,0.66942,-0.18972],[0.15799,1.30044,-0.81498,-0.00925,0.65694,-0.20263],[0.13914,1.32376,-0.8401,-0.01726,0.63928,-0.22052],[0.12004,1.34972,-0.86563,-0.02461,0.6194,-0.23901],[0.10601,1.37403,-0.8878,-0.02925,0.60874,-0.25588],[0.09233,1.40473,-0.91122,-0.02943,0.59404,-0.27299],[0.08226,1.43569,-0.93487,-0.02943,0.5803,-0.29018],[0.07547,1.46396,-0.95291,-0.02698,0.57512,-0.29999],[0.06896,1.49538,-0.97073,-0.02077,0.57043,-0.31426],[0.06487,1.5251,-0.98838,-0.01627,0.56139,-0.32735],[0.06316,1.54671,-0.99993,-0.0123,0.5598,-0.33887],[0.06316,1.56957,-1.01191,0,0.56233,-0.3483],[0.06316,1.58684,-1.0217,0,0.56233,-0.35821],[0.06107,1.59822,-1.02864,0.00583,0.56233,-0.36367],[0.05894,1.61043,-1.03529,0.01094,0.56875,-0.37202],[0.05716,1.62157,-1.04001,0.01553,0.57215,-0.38125],[0.05517,1.62853,-1.04465,0.01738,0.57467,-0.38469],[0.05384,1.63565,-1.04882,0.02428,0.57884,-0.39322],[0.05109,1.64262,-1.05373,0.02618,0.58112,-0.39849],[0.05135,1.64838,-1.05753,0.02883,0.58259,-0.40607],[0.05063,1.65623,-1.05947,0.0307,0.58467,-0.41052],[0.04903,1.66354,-1.06182,0.03267,0.58678,-0.41577],[0.04664,1.66621,-1.06584,0.03477,0.58678,-0.42014],[0.04664,1.66967,-1.06727,0.0367,0.59057,-0.42494],[0.04426,1.66997,-1.06971,0.03894,0.5943,-0.42884],[0.04175,1.66997,-1.06957,0.04114,0.59695,-0.43467],[0.03922,1.66997,-1.07175,0.04114,0.60148,-0.43939],[0.03922,1.6682,-1.07175,0.04396,0.60367,-0.4419],[0.03693,1.66613,-1.07175,0.04396,0.60776,-0.44637],[0.03505,1.65969,-1.07175,0.0462,0.61252,-0.44906],[0.03358,1.64836,-1.07378,0.04836,0.61882,-0.45152],[0.03114,1.63497,-1.0786,0.05018,0.62326,-0.454],[0.02731,1.60621,-1.08266,0.05224,0.64184,-0.454],[0.02552,1.5732,-1.08952,0.05651,0.64534,-0.454],[0.02552,1.54928,-1.09556,0.06053,0.66734,-0.454],[0.0236,1.51741,-1.10652,0.06768,0.686,-0.45183],[0.0236,1.48473,-1.11404,0.07245,0.71271,-0.44801],[0.0236,1.45658,-1.11876,0.08039,0.73464,-0.4434],[0.0236,1.42168,-1.12312,0.08721,0.76756,-0.4383],[0.0236,1.38886,-1.12507,0.09175,0.80247,-0.43621],[0.0236,1.36176,-1.1271,0.09667,0.82556,-0.4316],[0.0236,1.32844,-1.1271,0.09667,0.85436,-0.4316],[0.0236,1.29725,-1.1271,0.09667,0.86102,-0.4316],[0.0236,1.26915,-1.1271,0.09667,0.86102,-0.4316]],"opening":[0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.084,0.0748,0.068,0.0589,0.0347,0.0098,0.004,0.0019,0.0015,0.0264,0.0632,0.0796,0.0831,0.0843,0.0846,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0839,0.0751,0.0621,0.0433,0.0277,0.0101,0.0062,0.0059,0.0057,0.0054,0.005,0.0046,0.0042,0.0036,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.003,0.0081,0.0254,0.037,0.0462,0.0497,0.0519,0.0576,0.0636,0.068,0.0707,0.0721,0.0749,0.078,0.0795,0.0805,0.0832,0.0843,0.0845,0.0845,0.0845]},{"fps":15,"origin":[[0,0,0.123,0,0,0],[0,0,0,1.5708,-0.1359,-3.1416],[0.28503,0,0,0,0,-1.7939],[-0.021984,-0.25075,0,1.5708,0,0],[0,0,0,-1.5708,0,0],[0.000088259,-0.091,0,1.5708,0,0]],"xyz":[[0.19856,0.12132,0.18442],[0.19856,0.12132,0.18442],[0.19856,0.12132,0.18442],[0.19856,0.12132,0.18442],[0.19856,0.12132,0.18442],[0.19856,0.12132,0.18442],[0.19856,0.12132,0.18442],[0.19759,0.12029,0.18491],[0.1989,0.12098,0.18439],[0.19911,0.12209,0.18158],[0.20219,0.12502,0.17829],[0.20457,0.12666,0.17257],[0.20609,0.12731,0.16729],[0.20887,0.128,0.16074],[0.21145,0.12888,0.15353],[0.21403,0.12984,0.14499],[0.21753,0.13151,0.13775],[0.22057,0.13316,0.13153],[0.2229,0.13487,0.12687],[0.22531,0.13672,0.12136],[0.22694,0.13768,0.11523],[0.22927,0.13903,0.11203],[0.22979,0.13952,0.10865],[0.2314,0.1399,0.10691],[0.23237,0.14014,0.10676],[0.2338,0.14083,0.107],[0.23398,0.14195,0.10653],[0.23441,0.14334,0.10567],[0.23498,0.14463,0.10477],[0.23708,0.14413,0.10288],[0.24005,0.14222,0.10321],[0.23998,0.14235,0.10321],[0.23998,0.14235,0.10321],[0.23998,0.14235,0.10321],[0.23998,0.14235,0.10321],[0.23998,0.14235,0.10321],[0.23998,0.14235,0.10321],[0.23998,0.14235,0.10321],[0.24185,0.13869,0.10301],[0.24402,0.13428,0.10277],[0.24322,0.13884,0.10434],[0.23959,0.14701,0.1073],[0.23939,0.14661,0.10928],[0.24197,0.14055,0.11046],[0.24728,0.13028,0.11134],[0.25211,0.1206,0.11203],[0.2586,0.1095,0.11307],[0.26743,0.09809,0.11285],[0.27366,0.08705,0.11155],[0.28086,0.07651,0.11119],[0.28697,0.06598,0.11047],[0.28924,0.05898,0.11056],[0.29078,0.05068,0.11055],[0.29115,0.04846,0.11055],[0.29115,0.04846,0.11055],[0.29115,0.04849,0.11055],[0.29114,0.04852,0.11054],[0.29269,0.04758,0.11205],[0.2966,0.04487,0.11476],[0.29398,0.0414,0.11439],[0.29779,0.03758,0.11722],[0.29912,0.0322,0.11736],[0.30667,0.02546,0.11967],[0.31379,0.01837,0.11945],[0.32657,0.00925,0.11977],[0.33837,0.00329,0.11991],[0.34862,-0.00142,0.12008],[0.35979,-0.00779,0.11979],[0.37159,-0.01404,0.1199],[0.37981,-0.01978,0.11791],[0.38898,-0.02407,0.11555],[0.39665,-0.02422,0.11163],[0.40085,-0.02354,0.10684],[0.40385,-0.02158,0.09816],[0.40403,-0.02108,0.08697],[0.40432,-0.01997,0.07717],[0.40612,-0.0183,0.07145],[0.40887,-0.01563,0.06941],[0.41031,-0.01315,0.06856],[0.41164,-0.01291,0.07017],[0.41242,-0.01148,0.07243],[0.41279,-0.01124,0.07639],[0.41293,-0.01121,0.08292],[0.41318,-0.01108,0.0896],[0.41207,-0.0111,0.09601],[0.41143,-0.01095,0.1054],[0.40979,-0.01097,0.11377],[0.40645,-0.009,0.12169],[0.40176,-0.00635,0.13354],[0.39497,-0.00336,0.142],[0.38997,-0.00045,0.15133],[0.38259,0.0038,0.15993],[0.3752,0.00859,0.1691],[0.36699,0.01412,0.17565],[0.35756,0.0176,0.18227],[0.34943,0.01759,0.19132],[0.34267,0.01756,0.1975],[0.33502,0.0175,0.2054],[0.33182,0.01742,0.2156],[0.32915,0.01735,0.22469],[0.32574,0.01726,0.23515],[0.32216,0.01715,0.24505],[0.31901,0.01706,0.25308],[0.31474,0.01695,0.26311],[0.31025,0.01682,0.2728],[0.30594,0.0167,0.28144],[0.30177,0.01658,0.28925],[0.30134,0.01657,0.29004],[0.30166,0.01658,0.28946],[0.30138,0.01658,0.28918]],"joints":[[0.48272,0.97162,-0.81811,0.07969,1.00871,0.06639],[0.48272,0.97162,-0.81811,0.07969,1.00871,0.06639],[0.48272,0.97162,-0.81811,0.07969,1.00871,0.06639],[0.48272,0.97162,-0.81811,0.07969,1.00871,0.06639],[0.48272,0.97162,-0.81811,0.07969,1.00871,0.06639],[0.48272,0.97162,-0.81811,0.07969,1.00871,0.06639],[0.48272,0.97162,-0.81811,0.07969,1.00871,0.06639],[0.47609,0.96744,-0.81811,0.085,1.01395,0.07025],[0.47641,0.97213,-0.81811,0.085,1.0087,0.07025],[0.47859,0.98279,-0.81648,0.08707,1.00667,0.06829],[0.48295,1.00138,-0.81423,0.08891,0.98899,0.06021],[0.48295,1.02458,-0.80992,0.09149,0.97639,0.05309],[0.48295,1.04139,-0.80317,0.09149,0.96498,0.04651],[0.48096,1.06521,-0.79655,0.09149,0.94908,0.04191],[0.47867,1.09066,-0.78898,0.09348,0.93185,0.03557],[0.47646,1.11984,-0.77969,0.09615,0.91167,0.03021],[0.47405,1.15054,-0.77557,0.10053,0.89115,0.02189],[0.47239,1.17621,-0.77114,0.10514,0.87081,0.01738],[0.47239,1.19653,-0.76866,0.10934,0.85478,0.01131],[0.47168,1.22019,-0.76609,0.11544,0.83764,0.00616],[0.4701,1.24203,-0.76063,0.12036,0.82123,0],[0.46941,1.25812,-0.76063,0.12401,0.81009,0],[0.46691,1.27011,-0.75801,0.1302,0.80102,-0.0086],[0.46468,1.27783,-0.75653,0.13287,0.79112,-0.01307],[0.46305,1.27978,-0.75653,0.13477,0.78665,-0.01531],[0.46099,1.28126,-0.75653,0.13922,0.77945,-0.0203],[0.46099,1.28364,-0.75562,0.1457,0.77517,-0.02433],[0.46099,1.28872,-0.75562,0.15312,0.77039,-0.02433],[0.46099,1.29399,-0.75562,0.1598,0.76517,-0.02665],[0.4544,1.30332,-0.75562,0.16401,0.75749,-0.02889],[0.44426,1.30423,-0.75562,0.16401,0.7499,-0.03046],[0.4448,1.30423,-0.75562,0.16401,0.7499,-0.03046],[0.4448,1.30423,-0.75562,0.16401,0.7499,-0.03046],[0.4448,1.30423,-0.75562,0.16401,0.7499,-0.03046],[0.4448,1.30423,-0.75562,0.16401,0.7499,-0.03046],[0.4448,1.30423,-0.75562,0.16401,0.7499,-0.03046],[0.4448,1.30423,-0.75562,0.16401,0.7499,-0.03046],[0.4448,1.30423,-0.75562,0.16401,0.7499,-0.03046],[0.43502,1.30423,-0.75562,0.15485,0.7499,-0.03046],[0.42382,1.30423,-0.75562,0.1431,0.7499,-0.03046],[0.43431,1.30423,-0.75995,0.15329,0.7499,-0.02871],[0.46242,1.29821,-0.76404,0.15996,0.75206,-0.02871],[0.46885,1.29154,-0.76634,0.14594,0.75601,-0.02871],[0.45679,1.28502,-0.76623,0.12476,0.75852,-0.03074],[0.42617,1.28212,-0.76815,0.10496,0.76131,-0.03538],[0.39832,1.28069,-0.77046,0.08535,0.76342,-0.04112],[0.36746,1.28287,-0.77651,0.05918,0.76391,-0.05231],[0.33622,1.29645,-0.78639,0.02806,0.75683,-0.06959],[0.30798,1.30959,-0.79371,0,0.75505,-0.08289],[0.27683,1.32294,-0.80269,-0.02047,0.7484,-0.09805],[0.2456,1.33598,-0.81071,-0.03765,0.74323,-0.11409],[0.2207,1.3376,-0.81194,-0.03763,0.74138,-0.11739],[0.19209,1.3376,-0.81194,-0.03763,0.74154,-0.11739],[0.18446,1.3376,-0.81194,-0.03763,0.74154,-0.11739],[0.18446,1.3376,-0.81194,-0.03763,0.74154,-0.11739],[0.18446,1.3376,-0.81194,-0.03744,0.74154,-0.11739],[0.18446,1.3376,-0.81194,-0.03726,0.74154,-0.11739],[0.1804,1.3376,-0.81659,-0.03726,0.74154,-0.12003],[0.16664,1.3376,-0.82289,-0.03262,0.73377,-0.12003],[0.1568,1.33301,-0.8209,-0.03262,0.74599,-0.1297],[0.14334,1.33123,-0.82526,-0.03513,0.73649,-0.14005],[0.128,1.33338,-0.82753,-0.04105,0.73639,-0.14704],[0.10941,1.34479,-0.84045,-0.05465,0.72129,-0.16087],[0.08751,1.3639,-0.85336,-0.06198,0.70716,-0.17066],[0.06048,1.39557,-0.87558,-0.07393,0.67775,-0.18867],[0.04157,1.42693,-0.89925,-0.07823,0.65581,-0.20241],[0.02747,1.45309,-0.91867,-0.08241,0.62984,-0.21626],[0.0093,1.4839,-0.94213,-0.08618,0.6068,-0.23078],[-0.00812,1.51605,-0.96683,-0.08809,0.58402,-0.24202],[-0.02374,1.54387,-0.98836,-0.08809,0.56919,-0.25223],[-0.03482,1.57554,-1.01161,-0.08809,0.55433,-0.2633],[-0.03688,1.60699,-1.03285,-0.08158,0.54491,-0.27299],[-0.03688,1.63195,-1.04753,-0.07453,0.5437,-0.28077],[-0.03503,1.66356,-1.05959,-0.06327,0.5437,-0.28688],[-0.03503,1.69416,-1.0632,-0.05892,0.5437,-0.29037],[-0.03348,1.72248,-1.06896,-0.05459,0.54569,-0.29456],[-0.03101,1.74334,-1.07758,-0.04833,0.54569,-0.29826],[-0.02651,1.75636,-1.08793,-0.04063,0.54569,-0.30124],[-0.02217,1.76376,-1.09615,-0.03416,0.55002,-0.3037],[-0.02217,1.76345,-1.10136,-0.03183,0.55184,-0.30571],[-0.01988,1.76146,-1.10825,-0.02717,0.55952,-0.30753],[-0.01988,1.7535,-1.11228,-0.02492,0.56591,-0.30753],[-0.01988,1.74231,-1.11841,-0.02278,0.5768,-0.31463],[-0.01988,1.72528,-1.1234,-0.02278,0.58657,-0.31494],[-0.01988,1.70871,-1.12563,-0.02278,0.59791,-0.31927],[-0.01988,1.68616,-1.12956,-0.02133,0.60945,-0.32325],[-0.01988,1.66422,-1.13171,-0.02133,0.62226,-0.32549],[-0.01574,1.64092,-1.13359,-0.01908,0.64263,-0.33165],[-0.01063,1.60701,-1.13731,-0.01468,0.67096,-0.33585],[-0.00483,1.57696,-1.1379,-0.00979,0.70108,-0.33769],[-0.00115,1.54779,-1.13956,0,0.7282,-0.33769],[0.00571,1.51613,-1.13956,0.01031,0.76041,-0.33531],[0.01281,1.48295,-1.13956,0.02342,0.79074,-0.3335],[0.02292,1.45248,-1.13499,0.03447,0.81868,-0.32821],[0.02805,1.42024,-1.13136,0.04431,0.85263,-0.32545],[0.02805,1.3852,-1.13136,0.04444,0.88251,-0.32545],[0.02805,1.35921,-1.13136,0.04444,0.9075,-0.32545],[0.02805,1.32718,-1.13136,0.04444,0.93363,-0.32545],[0.02805,1.29577,-1.13136,0.04444,0.936,-0.32545],[0.02805,1.2683,-1.13136,0.04444,0.936,-0.32545],[0.02805,1.23639,-1.13136,0.04444,0.936,-0.32545],[0.02805,1.20587,-1.13136,0.04444,0.936,-0.32545],[0.02805,1.18085,-1.13136,0.04444,0.936,-0.32545],[0.02805,1.14923,-1.13136,0.04444,0.936,-0.32545],[0.02805,1.11825,-1.13136,0.04444,0.936,-0.32545],[0.02805,1.09025,-1.13136,0.04444,0.936,-0.32545],[0.02805,1.0646,-1.13136,0.04444,0.936,-0.32545],[0.02805,1.06196,-1.13136,0.04444,0.936,-0.32545],[0.02805,1.06388,-1.13136,0.04444,0.936,-0.32545],[0.02805,1.06388,-1.13136,0.04444,0.93777,-0.32545]],"opening":[0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0776,0.0298,0.0081,0.0031,0.0018,0.0014,0.0014,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0173,0.0676,0.0811,0.0837,0.0844,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845]},{"fps":15,"origin":[[0,0,0.123,0,0,0],[0,0,0,1.5708,-0.1359,-3.1416],[0.28503,0,0,0,0,-1.7939],[-0.021984,-0.25075,0,1.5708,0,0],[0,0,0,-1.5708,0,0],[0.000088259,-0.091,0,1.5708,0,0]],"xyz":[[0.19858,0.12173,0.18418],[0.19858,0.12173,0.18418],[0.19858,0.12173,0.18418],[0.19858,0.12173,0.18418],[0.19858,0.12173,0.18418],[0.19858,0.12173,0.18418],[0.19858,0.12173,0.18418],[0.19858,0.12173,0.18418],[0.19874,0.12126,0.18457],[0.19816,0.12112,0.1846],[0.20016,0.12202,0.1826],[0.20359,0.12264,0.17967],[0.20904,0.12401,0.17826],[0.21483,0.12609,0.17637],[0.22044,0.12925,0.17532],[0.22668,0.1357,0.1752],[0.23358,0.14447,0.17564],[0.23776,0.15306,0.1754],[0.24419,0.1668,0.1783],[0.249,0.18103,0.18072],[0.25304,0.19336,0.18218],[0.25685,0.2077,0.18418],[0.26029,0.2179,0.18282],[0.26155,0.21889,0.17537],[0.26263,0.21927,0.16741],[0.26272,0.21931,0.16759],[0.26257,0.21958,0.16766],[0.2622,0.2194,0.16743],[0.26235,0.22202,0.16728],[0.26221,0.22602,0.16755],[0.26404,0.23177,0.1695],[0.268,0.24158,0.16992],[0.26872,0.25037,0.16853],[0.27156,0.26391,0.16848],[0.27253,0.27607,0.16585],[0.27502,0.29024,0.16762],[0.27845,0.30024,0.16679],[0.28657,0.30582,0.16434],[0.29402,0.31161,0.16492],[0.29913,0.31841,0.1622],[0.30297,0.32534,0.15857],[0.30717,0.3296,0.1548],[0.30934,0.33417,0.14759],[0.31253,0.33697,0.14034],[0.31528,0.33915,0.13137],[0.31682,0.34046,0.12244],[0.31897,0.34193,0.11287],[0.31996,0.34159,0.10397],[0.32085,0.34094,0.09775],[0.32201,0.3417,0.10082],[0.32268,0.34221,0.1023],[0.32191,0.34172,0.10103],[0.32232,0.34197,0.10125],[0.32232,0.34197,0.10125],[0.32232,0.34197,0.10125],[0.32232,0.34197,0.10125],[0.32232,0.34197,0.10125],[0.32133,0.33966,0.09763],[0.32021,0.34059,0.09394],[0.32061,0.34669,0.09442],[0.32,0.3534,0.08872],[0.31699,0.35462,0.07795],[0.31692,0.355,0.0734],[0.31691,0.35407,0.06874],[0.31607,0.35338,0.0647],[0.31567,0.35193,0.06343],[0.31472,0.34993,0.06174],[0.3144,0.34879,0.06082],[0.31464,0.34854,0.06081],[0.31425,0.34913,0.0559],[0.31298,0.34924,0.04809],[0.31261,0.34986,0.03982],[0.31131,0.34993,0.03381],[0.31109,0.35062,0.02853],[0.31127,0.35073,0.0252],[0.3115,0.35096,0.02372],[0.31235,0.35183,0.02328],[0.31386,0.35325,0.02296],[0.31514,0.35332,0.02167],[0.3167,0.35362,0.02023],[0.31659,0.35351,0.01731],[0.31606,0.35303,0.01434],[0.31653,0.3529,0.01271],[0.31776,0.3529,0.01287],[0.31771,0.35422,0.01176],[0.31946,0.35488,0.01212],[0.31966,0.35522,0.01308],[0.31991,0.35592,0.01313],[0.31949,0.35602,0.01178],[0.31966,0.35628,0.01084],[0.31976,0.35543,0.00838],[0.32016,0.35591,0.00788],[0.32032,0.35659,0.00887],[0.31946,0.35591,0.00773],[0.31968,0.35589,0.00734],[0.31983,0.35502,0.00674],[0.3193,0.355,0.00597],[0.31956,0.35536,0.0059],[0.31911,0.35541,0.00555],[0.31973,0.35487,0.00503],[0.31976,0.35504,0.0053],[0.31974,0.3556,0.00551],[0.319,0.35502,0.00531],[0.31977,0.35456,0.00569],[0.31944,0.35441,0.00856],[0.31986,0.35379,0.01266],[0.32045,0.35217,0.01913],[0.3195,0.34761,0.02279],[0.31821,0.34201,0.02937],[0.31544,0.33349,0.03661],[0.31063,0.32635,0.0424],[0.30344,0.31734,0.04647],[0.2985,0.31275,0.0529],[0.29935,0.31357,0.06455],[0.30048,0.31466,0.07769],[0.3007,0.31487,0.0807],[0.3007,0.31487,0.0807],[0.3007,0.31487,0.0807],[0.3007,0.31487,0.0807],[0.3007,0.31487,0.0807],[0.3007,0.31487,0.0807],[0.3007,0.31487,0.0807],[0.30061,0.31247,0.08302],[0.30397,0.30837,0.08521],[0.30549,0.29855,0.08465],[0.30946,0.28846,0.08922],[0.31282,0.27187,0.09387],[0.31474,0.25358,0.09681],[0.31685,0.2386,0.102],[0.31595,0.221,0.1045],[0.31503,0.20233,0.10674],[0.31267,0.18635,0.10757],[0.31095,0.16765,0.10909],[0.30857,0.15638,0.1114],[0.30183,0.15283,0.11324],[0.2991,0.15171,0.11994],[0.29924,0.15138,0.12987],[0.2992,0.15136,0.13142],[0.29922,0.15137,0.13079],[0.29922,0.15137,0.13079],[0.29922,0.15137,0.13079],[0.29922,0.15137,0.13079],[0.29922,0.15137,0.13079],[0.29922,0.15137,0.13079],[0.29839,0.14927,0.13399],[0.30171,0.14774,0.13316],[0.30321,0.14464,0.12927],[0.31227,0.14181,0.13065],[0.32095,0.13158,0.12962],[0.32955,0.12361,0.12978],[0.33829,0.11352,0.12939],[0.34765,0.10074,0.12832],[0.35225,0.0926,0.12915],[0.36107,0.08336,0.1279],[0.36674,0.07259,0.12591],[0.37176,0.06536,0.12446],[0.37576,0.05862,0.12176],[0.38009,0.05311,0.11955],[0.38238,0.04901,0.11744],[0.38513,0.04266,0.11459],[0.38691,0.03761,0.11221],[0.38894,0.03466,0.11128],[0.3901,0.02919,0.10779],[0.39267,0.02469,0.1065],[0.39397,0.01957,0.10323],[0.3964,0.01436,0.10033],[0.39833,0.00985,0.09729],[0.39969,0.00689,0.09469],[0.40133,0.00481,0.09309],[0.40224,0.0023,0.09005],[0.40425,0.00102,0.08851],[0.40494,0.00076,0.08666],[0.40553,-0.00011,0.08468],[0.40648,0.00026,0.08444],[0.4067,0.00044,0.0839],[0.40715,0.00094,0.0833],[0.4069,0.00056,0.08234],[0.407,0.00002,0.0817],[0.40707,0.00023,0.08241],[0.4073,-0.00014,0.08355],[0.40713,0.00046,0.08529],[0.40679,0.00084,0.08668],[0.40629,0.00056,0.08894],[0.40648,0.00194,0.09539],[0.4065,0.00594,0.10401],[0.40548,0.01076,0.11379],[0.40492,0.01792,0.12814],[0.40253,0.02593,0.14128],[0.39997,0.03465,0.15358],[0.39502,0.04539,0.16634],[0.38797,0.05699,0.17787],[0.38071,0.06737,0.18653],[0.37101,0.07697,0.19597],[0.36571,0.07767,0.20547],[0.3634,0.07635,0.21611],[0.3603,0.07609,0.22768],[0.35694,0.07542,0.23907],[0.354,0.07484,0.24811],[0.35015,0.07409,0.25829],[0.34928,0.07392,0.26061],[0.34941,0.07395,0.25996],[0.34949,0.07395,0.26085]],"joints":[[0.48394,0.97234,-0.81742,0.08015,1.00721,0.06617],[0.48394,0.97234,-0.81742,0.08015,1.00721,0.06617],[0.48394,0.97234,-0.81742,0.08015,1.00721,0.06617],[0.48394,0.97234,-0.81742,0.08015,1.00721,0.06617],[0.48394,0.97234,-0.81742,0.08015,1.00721,0.06617],[0.48394,0.97234,-0.81742,0.08015,1.00721,0.06617],[0.48394,0.97234,-0.81742,0.08015,1.00721,0.06617],[0.48394,0.97234,-0.81742,0.08015,1.00721,0.06617],[0.48185,0.97068,-0.81742,0.08015,1.00721,0.06617],[0.48017,0.96946,-0.81742,0.08276,1.00988,0.06617],[0.47836,0.9815,-0.81742,0.08475,1.00276,0.06617],[0.47449,0.99897,-0.81742,0.08475,0.99149,0.06278],[0.46993,1.02027,-0.82336,0.08475,0.97651,0.06075],[0.46754,1.04519,-0.83041,0.08475,0.9603,0.05362],[0.46593,1.06912,-0.83947,0.08957,0.94435,0.0491],[0.4718,1.09861,-0.85455,0.09865,0.92555,0.04273],[0.48168,1.13087,-0.87216,0.11163,0.90164,0.03789],[0.49564,1.15705,-0.88561,0.12329,0.88113,0.03084],[0.51705,1.19052,-0.91099,0.14214,0.85669,0.02697],[0.54035,1.22283,-0.93562,0.16239,0.83336,0.02203],[0.56193,1.25318,-0.95859,0.17539,0.81489,0.02203],[0.58526,1.28563,-0.98435,0.19426,0.79446,0.02203],[0.59807,1.31718,-1.0029,0.21176,0.77978,0.02686],[0.59807,1.34143,-1.00548,0.21206,0.78159,0.02686],[0.59807,1.36466,-1.00548,0.21016,0.78159,0.02686],[0.59807,1.36431,-1.00548,0.21016,0.78102,0.02686],[0.59807,1.36431,-1.00548,0.21213,0.78097,0.02686],[0.59807,1.36431,-1.00548,0.21213,0.78306,0.02686],[0.60542,1.37017,-1.00918,0.21213,0.78034,0.03197],[0.61722,1.37626,-1.01512,0.20663,0.77475,0.03203],[0.63113,1.38577,-1.02671,0.20101,0.76381,0.02978],[0.65127,1.41089,-1.04674,0.19429,0.74431,0.02164],[0.66841,1.43311,-1.06158,0.19834,0.73464,0.01758],[0.69197,1.46416,-1.08523,0.20333,0.71209,0.01506],[0.71527,1.4961,-1.10624,0.20518,0.69724,0.00609],[0.73986,1.52495,-1.13487,0.20518,0.67675,-0.006],[0.75316,1.55514,-1.16194,0.20518,0.6667,-0.01951],[0.75316,1.58823,-1.18916,0.19696,0.65666,-0.02991],[0.75316,1.61247,-1.21339,0.1942,0.64253,-0.0437],[0.75561,1.64426,-1.24168,0.19768,0.64059,-0.05295],[0.76014,1.6763,-1.26997,0.20022,0.64249,-0.06978],[0.7603,1.70346,-1.29336,0.20022,0.64568,-0.07969],[0.76411,1.73597,-1.3169,0.19832,0.65555,-0.09819],[0.76562,1.7665,-1.3386,0.18953,0.66457,-0.11715],[0.76562,1.79778,-1.35607,0.18542,0.6715,-0.13751],[0.76372,1.82647,-1.37165,0.1882,0.68302,-0.14952],[0.75979,1.85707,-1.38651,0.1964,0.69028,-0.15469],[0.75383,1.88185,-1.39672,0.20677,0.70143,-0.15574],[0.74709,1.90108,-1.40787,0.21759,0.71536,-0.15237],[0.74311,1.89852,-1.41291,0.22838,0.71716,-0.15055],[0.74311,1.89679,-1.41428,0.22838,0.71506,-0.15055],[0.74311,1.89862,-1.41428,0.22838,0.71934,-0.15055],[0.74311,1.89862,-1.41428,0.22838,0.71698,-0.15055],[0.74311,1.89862,-1.41428,0.22838,0.71698,-0.15055],[0.74311,1.89862,-1.41428,0.22838,0.71698,-0.15055],[0.74311,1.89862,-1.41428,0.22838,0.71698,-0.15055],[0.74311,1.89862,-1.41428,0.22838,0.71698,-0.15055],[0.74253,1.90093,-1.40785,0.2226,0.71894,-0.14272],[0.74983,1.90963,-1.41061,0.20871,0.72051,-0.14315],[0.76126,1.91789,-1.42086,0.20321,0.70949,-0.1454],[0.77833,1.93876,-1.43051,0.18672,0.6955,-0.15575],[0.7887,1.96067,-1.43031,0.17322,0.69516,-0.16233],[0.79269,1.97063,-1.43031,0.16301,0.69082,-0.16998],[0.79515,1.9799,-1.43031,0.15034,0.69082,-0.17701],[0.7976,1.98681,-1.42841,0.14301,0.69082,-0.18108],[0.7976,1.98638,-1.42414,0.13797,0.69082,-0.18528],[0.7976,1.98638,-1.42033,0.13228,0.69515,-0.18761],[0.7976,1.98638,-1.41817,0.12807,0.69686,-0.18839],[0.7976,1.98638,-1.41825,0.12565,0.69686,-0.1908],[0.79992,1.99756,-1.41825,0.12353,0.69239,-0.19488],[0.80214,2.0146,-1.41825,0.12353,0.6903,-0.2],[0.80399,2.03364,-1.41825,0.12353,0.68209,-0.2019],[0.80615,2.0467,-1.41825,0.12353,0.68063,-0.20569],[0.80772,2.05999,-1.42028,0.12353,0.67621,-0.20953],[0.80772,2.06846,-1.42175,0.12353,0.67368,-0.21021],[0.80772,2.07314,-1.42412,0.12353,0.67368,-0.21426],[0.80772,2.07699,-1.42852,0.12353,0.67288,-0.21783],[0.80772,2.08129,-1.43295,0.12353,0.66801,-0.21783],[0.80531,2.08698,-1.43765,0.12538,0.66841,-0.21982],[0.80346,2.09317,-1.44213,0.12538,0.66642,-0.22157],[0.80346,2.10049,-1.44396,0.12538,0.66642,-0.2249],[0.80346,2.10733,-1.44541,0.12538,0.66855,-0.2249],[0.802,2.11218,-1.44756,0.12734,0.66855,-0.22729],[0.80006,2.11419,-1.4517,0.12734,0.67007,-0.2292],[0.80133,2.1201,-1.45791,0.12942,0.67239,-0.23141],[0.79964,2.12323,-1.46426,0.12942,0.67282,-0.23141],[0.79964,2.12298,-1.46817,0.12942,0.67719,-0.23353],[0.79964,2.1252,-1.47232,0.13121,0.67935,-0.23353],[0.79964,2.12925,-1.47489,0.13336,0.68239,-0.23353],[0.79964,2.13332,-1.47896,0.13336,0.68509,-0.23353],[0.79742,2.14004,-1.48255,0.13532,0.68989,-0.23353],[0.79742,2.14363,-1.48723,0.13532,0.69228,-0.23538],[0.79742,2.14363,-1.49137,0.13715,0.69598,-0.23538],[0.79742,2.14611,-1.4929,0.13715,0.70206,-0.23538],[0.79697,2.14815,-1.49542,0.13715,0.70421,-0.23538],[0.79522,2.14998,-1.49742,0.13715,0.70888,-0.23538],[0.79522,2.15234,-1.49931,0.13907,0.71237,-0.23538],[0.79522,2.15449,-1.50318,0.13907,0.71513,-0.23538],[0.79522,2.15613,-1.50543,0.14087,0.71908,-0.23538],[0.79339,2.15824,-1.50756,0.14087,0.72112,-0.23714],[0.79339,2.15824,-1.50938,0.14087,0.7251,-0.23906],[0.79339,2.16021,-1.51362,0.14331,0.727,-0.23754],[0.79339,2.16021,-1.514,0.14331,0.73189,-0.23754],[0.79149,2.16021,-1.51568,0.14331,0.73365,-0.23754],[0.79149,2.15353,-1.51568,0.14331,0.73876,-0.23754],[0.78967,2.14419,-1.51568,0.14331,0.74449,-0.23754],[0.78597,2.12815,-1.5135,0.14331,0.75292,-0.23693],[0.78151,2.11302,-1.50435,0.1387,0.76459,-0.23492],[0.77723,2.08846,-1.4909,0.12994,0.778,-0.23295],[0.77084,2.05698,-1.47063,0.11996,0.79798,-0.22604],[0.76868,2.02758,-1.44871,0.11308,0.81578,-0.21904],[0.76622,1.99706,-1.42042,0.10838,0.83797,-0.20933],[0.76622,1.96597,-1.39708,0.10838,0.84533,-0.20289],[0.76622,1.93766,-1.39502,0.10838,0.84533,-0.20289],[0.76622,1.90737,-1.39502,0.10838,0.84533,-0.20289],[0.76622,1.90045,-1.39502,0.10838,0.84533,-0.20289],[0.76622,1.90045,-1.39502,0.10838,0.84533,-0.20289],[0.76622,1.90045,-1.39502,0.10838,0.84533,-0.20289],[0.76622,1.90045,-1.39502,0.10838,0.84533,-0.20289],[0.76622,1.90045,-1.39502,0.10838,0.84533,-0.20289],[0.76622,1.90045,-1.39502,0.10838,0.84533,-0.20289],[0.76622,1.90045,-1.39502,0.10838,0.84533,-0.20289],[0.76213,1.89251,-1.39286,0.10838,0.85224,-0.20289],[0.75323,1.8845,-1.38871,0.10009,0.85018,-0.20289],[0.73939,1.876,-1.37883,0.08549,0.8645,-0.20651],[0.72147,1.85469,-1.36556,0.07046,0.86814,-0.21333],[0.6963,1.82623,-1.34617,0.04531,0.88478,-0.2259],[0.66947,1.79727,-1.32073,0.01983,0.90089,-0.2403],[0.64544,1.76676,-1.29968,0,0.9105,-0.25217],[0.62146,1.73631,-1.27175,-0.02356,0.92701,-0.26574],[0.59495,1.70449,-1.24095,-0.04915,0.94026,-0.28173],[0.57359,1.67847,-1.21307,-0.07116,0.95353,-0.29522],[0.54439,1.64773,-1.18145,-0.09474,0.96381,-0.30849],[0.52505,1.61638,-1.15056,-0.10446,0.95871,-0.31076],[0.52489,1.58757,-1.12349,-0.10252,0.95871,-0.31076],[0.52489,1.55806,-1.11272,-0.10037,0.95871,-0.31076],[0.52489,1.52849,-1.11272,-0.10228,0.95871,-0.31076],[0.52489,1.52385,-1.11272,-0.10228,0.95871,-0.31076],[0.52489,1.52575,-1.11272,-0.10228,0.95871,-0.31076],[0.52489,1.52575,-1.11272,-0.10228,0.95871,-0.31076],[0.52489,1.52575,-1.11272,-0.10228,0.95871,-0.31076],[0.52489,1.52575,-1.11272,-0.10228,0.95871,-0.31076],[0.52489,1.52575,-1.11272,-0.10228,0.95871,-0.31076],[0.52489,1.52575,-1.11272,-0.10228,0.95871,-0.31076],[0.51414,1.51432,-1.11272,-0.09006,0.96511,-0.31507],[0.50238,1.52008,-1.11481,-0.08522,0.9571,-0.32159],[0.49211,1.53156,-1.11481,-0.08522,0.95751,-0.32728],[0.47476,1.54088,-1.1253,-0.09093,0.93914,-0.34156],[0.44653,1.55254,-1.13214,-0.10964,0.93141,-0.35586],[0.42092,1.56162,-1.13895,-0.12154,0.91766,-0.36755],[0.39151,1.57193,-1.14542,-0.13587,0.90487,-0.38434],[0.35694,1.58451,-1.15171,-0.15416,0.89022,-0.40139],[0.33554,1.58626,-1.15398,-0.16352,0.88432,-0.41328],[0.30704,1.59876,-1.15792,-0.17335,0.86064,-0.43511],[0.27725,1.60864,-1.15942,-0.18062,0.84792,-0.45476],[0.25602,1.61778,-1.16185,-0.18502,0.83453,-0.46979],[0.23517,1.62783,-1.16185,-0.18513,0.82074,-0.48977],[0.21722,1.63721,-1.16185,-0.18513,0.80386,-0.50679],[0.20488,1.6445,-1.16185,-0.18513,0.79533,-0.5192],[0.18637,1.65284,-1.15977,-0.18513,0.78262,-0.53416],[0.17087,1.65832,-1.15626,-0.18277,0.77117,-0.54782],[0.16165,1.66155,-1.15436,-0.18277,0.75986,-0.5614],[0.14589,1.66902,-1.15012,-0.18106,0.74974,-0.57364],[0.13245,1.67358,-1.14782,-0.18106,0.73517,-0.58683],[0.11751,1.68086,-1.14363,-0.17918,0.72339,-0.59739],[0.10257,1.68962,-1.14141,-0.17918,0.70855,-0.60879],[0.08889,1.69732,-1.13741,-0.17729,0.6929,-0.62242],[0.08039,1.70444,-1.13537,-0.17729,0.68262,-0.62985],[0.07313,1.70852,-1.13185,-0.17527,0.66874,-0.64193],[0.06395,1.71473,-1.12678,-0.17019,0.65535,-0.6553],[0.05774,1.71983,-1.12474,-0.16521,0.64118,-0.66419],[0.05538,1.72341,-1.12075,-0.16261,0.63088,-0.67424],[0.05107,1.72768,-1.11785,-0.15809,0.6224,-0.68087],[0.04941,1.72753,-1.11408,-0.15272,0.6116,-0.68757],[0.04876,1.72802,-1.11172,-0.15055,0.60662,-0.69291],[0.04697,1.72802,-1.10755,-0.14296,0.59743,-0.70033],[0.04475,1.72802,-1.10298,-0.14003,0.59135,-0.70735],[0.04245,1.72802,-1.09917,-0.13825,0.58489,-0.71461],[0.04255,1.72425,-1.09472,-0.13825,0.57838,-0.72442],[0.04054,1.72034,-1.09198,-0.13568,0.57359,-0.73124],[0.04054,1.71365,-1.08774,-0.13169,0.56887,-0.74019],[0.04054,1.70761,-1.08334,-0.12929,0.56472,-0.74587],[0.0391,1.69955,-1.07985,-0.1269,0.5631,-0.75348],[0.04115,1.68281,-1.079,-0.12242,0.5631,-0.76044],[0.04869,1.66087,-1.079,-0.11435,0.56491,-0.76501],[0.0576,1.63579,-1.08128,-0.10243,0.57425,-0.77048],[0.07191,1.60357,-1.08991,-0.08922,0.58818,-0.77702],[0.08892,1.57198,-1.0975,-0.07676,0.60671,-0.77943],[0.10655,1.54415,-1.1076,-0.06079,0.62652,-0.77943],[0.12774,1.51189,-1.11631,-0.03855,0.65172,-0.77943],[0.15141,1.47988,-1.12439,-0.01522,0.68288,-0.77489],[0.17174,1.45318,-1.12933,0.0089,0.71019,-0.76854],[0.19268,1.41916,-1.13057,0.02939,0.74119,-0.76445],[0.19515,1.38869,-1.13057,0.03395,0.75592,-0.76445],[0.19515,1.36007,-1.13057,0.02847,0.75592,-0.76445],[0.19515,1.32881,-1.13057,0.0307,0.75592,-0.76445],[0.19515,1.29772,-1.13057,0.0307,0.75592,-0.76445],[0.19515,1.27285,-1.13057,0.0307,0.75592,-0.76445],[0.19515,1.24409,-1.13057,0.0307,0.75698,-0.76445],[0.19515,1.23761,-1.13057,0.0307,0.75698,-0.76445],[0.19515,1.23943,-1.13057,0.0307,0.75698,-0.76445],[0.19515,1.23754,-1.13057,0.0307,0.75562,-0.76445]],"opening":[0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0773,0.0485,0.0147,0.0044,0.002,0.0016,0.0014,0.0015,0.0015,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0197,0.0682,0.0798,0.0832,0.0839,0.0842,0.0842,0.0843,0.0843,0.0843,0.0843,0.0843,0.0843,0.0843,0.0843,0.0843,0.0843,0.0843,0.0843,0.0843,0.0843,0.0843,0.0843,0.0843,0.0843]},{"fps":15,"origin":[[0,0,0.123,0,0,0],[0,0,0,1.5708,-0.1359,-3.1416],[0.28503,0,0,0,0,-1.7939],[-0.021984,-0.25075,0,1.5708,0,0],[0,0,0,-1.5708,0,0],[0.000088259,-0.091,0,1.5708,0,0]],"xyz":[[0.19854,0.12168,0.18445],[0.19854,0.12168,0.18445],[0.19854,0.12168,0.18445],[0.19854,0.12168,0.18445],[0.19854,0.12168,0.18445],[0.19854,0.12168,0.18445],[0.19854,0.12168,0.18445],[0.19854,0.12168,0.18445],[0.19854,0.12168,0.18445],[0.19854,0.12168,0.18445],[0.19854,0.12168,0.18445],[0.19854,0.12168,0.18445],[0.19854,0.12168,0.18445],[0.19718,0.12199,0.18255],[0.19777,0.12181,0.18226],[0.19962,0.12274,0.18197],[0.20263,0.12422,0.17926],[0.20544,0.12562,0.17685],[0.20925,0.1275,0.17261],[0.21095,0.12875,0.16637],[0.21271,0.13023,0.16331],[0.21382,0.13125,0.15992],[0.21458,0.1331,0.1563],[0.2152,0.13403,0.1518],[0.21576,0.13656,0.14857],[0.21727,0.13866,0.14497],[0.2182,0.14007,0.14152],[0.22005,0.14176,0.13713],[0.22184,0.14298,0.13209],[0.22365,0.14341,0.12722],[0.22502,0.14392,0.12296],[0.22595,0.14416,0.11882],[0.22684,0.14344,0.11534],[0.22717,0.14306,0.11157],[0.22698,0.14302,0.10667],[0.22766,0.14309,0.10347],[0.22795,0.14248,0.09931],[0.22777,0.14293,0.09543],[0.22807,0.14273,0.09119],[0.22813,0.14184,0.0874],[0.22783,0.14118,0.08383],[0.22806,0.14101,0.08156],[0.22718,0.14022,0.07745],[0.22665,0.14013,0.0737],[0.22676,0.13982,0.07163],[0.22659,0.13975,0.06815],[0.22492,0.13847,0.06389],[0.22623,0.13921,0.06153],[0.22452,0.13826,0.05677],[0.22549,0.13919,0.05364],[0.22489,0.13899,0.05037],[0.22659,0.14015,0.04896],[0.22629,0.1402,0.04789],[0.22641,0.14028,0.04679],[0.22638,0.14042,0.04621],[0.22695,0.14097,0.04616],[0.22686,0.14087,0.04586],[0.22716,0.14105,0.04625],[0.22684,0.14113,0.04632],[0.22645,0.14094,0.04644],[0.2271,0.14084,0.04651],[0.22691,0.14075,0.04685],[0.22691,0.14075,0.04685],[0.22691,0.14075,0.04685],[0.22701,0.14079,0.04722],[0.22736,0.14096,0.04859],[0.22775,0.14095,0.0498],[0.22726,0.14029,0.04989],[0.22726,0.14029,0.04989],[0.2274,0.14035,0.05046],[0.22768,0.14049,0.05162],[0.22755,0.13964,0.05257],[0.22731,0.13898,0.05343],[0.22728,0.13855,0.05427],[0.2274,0.13861,0.05476],[0.22759,0.13817,0.05558],[0.22678,0.13785,0.05528],[0.22661,0.13783,0.05618],[0.22614,0.13715,0.0564],[0.2266,0.13684,0.05735],[0.22636,0.13681,0.05897],[0.22644,0.13645,0.06127],[0.22685,0.13672,0.06293],[0.22734,0.13686,0.06688],[0.22804,0.13703,0.07188],[0.2283,0.13711,0.07643],[0.229,0.13733,0.08079],[0.22847,0.13747,0.08593],[0.2294,0.13791,0.0919],[0.2295,0.1381,0.09718],[0.23016,0.13838,0.10305],[0.22987,0.13973,0.10856],[0.23041,0.14038,0.11269],[0.23111,0.14062,0.11674],[0.23438,0.13977,0.12327],[0.23675,0.13824,0.12922],[0.24212,0.13545,0.13952],[0.24601,0.13139,0.14952],[0.24982,0.12731,0.15956],[0.25398,0.12036,0.17273],[0.25652,0.11316,0.18507],[0.25666,0.11063,0.19019],[0.25583,0.11081,0.18985],[0.25596,0.11086,0.18927],[0.25584,0.11081,0.18982],[0.25584,0.11081,0.18982],[0.25584,0.11081,0.18982],[0.25584,0.11081,0.18982],[0.25584,0.11081,0.18982],[0.25834,0.10721,0.19226],[0.261,0.10571,0.19395],[0.26259,0.10277,0.19054],[0.26789,0.09657,0.19029],[0.27372,0.09004,0.19037],[0.28195,0.08139,0.19294],[0.28894,0.07019,0.19453],[0.29732,0.05977,0.19666],[0.30658,0.04848,0.19825],[0.31741,0.03649,0.19713],[0.32357,0.02759,0.19314],[0.3328,0.01719,0.19218],[0.34209,0.00737,0.18897],[0.35031,-0.00186,0.18505],[0.35995,-0.00977,0.18198],[0.36491,-0.01355,0.17305],[0.37065,-0.0149,0.16788],[0.37496,-0.01452,0.15942],[0.3785,-0.0135,0.14965],[0.38238,-0.01208,0.14189],[0.38436,-0.0105,0.13239],[0.38623,-0.00842,0.12673],[0.38844,-0.00704,0.12382],[0.38957,-0.0067,0.12042],[0.39476,-0.0056,0.11868],[0.39834,-0.00524,0.11686],[0.40304,-0.0042,0.1142],[0.40817,-0.00325,0.11264],[0.41244,-0.0024,0.10971],[0.41778,-0.00083,0.10726],[0.42153,-0.0002,0.10341],[0.4239,0.00062,0.1004],[0.42724,0.00266,0.09925],[0.42862,0.00366,0.09632],[0.42967,0.00454,0.09468],[0.43045,0.00455,0.09436],[0.43119,0.00456,0.09564],[0.43161,0.00456,0.09677],[0.43283,0.00378,0.09895],[0.43313,0.00216,0.10281],[0.4336,0.00136,0.10954],[0.43462,-0.00127,0.12074],[0.43347,-0.00318,0.13641],[0.43416,-0.00515,0.15284],[0.43151,-0.006,0.16721],[0.42989,-0.00551,0.1851],[0.42542,-0.00429,0.19727],[0.41806,-0.00331,0.20653],[0.41488,-0.00323,0.21903],[0.41182,-0.00317,0.23139]],"joints":[[0.48403,0.97114,-0.81736,0.07994,1.00702,0.0655],[0.48403,0.97114,-0.81736,0.07994,1.00702,0.0655],[0.48403,0.97114,-0.81736,0.07994,1.00702,0.0655],[0.48403,0.97114,-0.81736,0.07994,1.00702,0.0655],[0.48403,0.97114,-0.81736,0.07994,1.00702,0.0655],[0.48403,0.97114,-0.81736,0.07994,1.00702,0.0655],[0.48403,0.97114,-0.81736,0.07994,1.00702,0.0655],[0.48403,0.97114,-0.81736,0.07994,1.00702,0.0655],[0.48403,0.97114,-0.81736,0.07994,1.00702,0.0655],[0.48403,0.97114,-0.81736,0.07994,1.00702,0.0655],[0.48403,0.97114,-0.81736,0.07994,1.00702,0.0655],[0.48403,0.97114,-0.81736,0.07994,1.00702,0.0655],[0.48403,0.97114,-0.81736,0.07994,1.00702,0.0655],[0.48403,0.97114,-0.81186,0.08468,1.00702,0.0655],[0.48222,0.97307,-0.81186,0.08468,1.00554,0.06763],[0.48222,0.98262,-0.81627,0.08468,1.00233,0.06503],[0.48222,1.00159,-0.81858,0.08468,0.99335,0.06006],[0.48222,1.02097,-0.82315,0.08468,0.98772,0.05564],[0.48222,1.04879,-0.82755,0.08468,0.97843,0.04875],[0.48222,1.07744,-0.82926,0.08653,0.97662,0.04449],[0.48222,1.0968,-0.83355,0.08927,0.97442,0.03821],[0.48222,1.11369,-0.83355,0.09142,0.9726,0.03594],[0.48403,1.13185,-0.83739,0.09606,0.97049,0.02927],[0.48403,1.1505,-0.83739,0.09906,0.96862,0.02738],[0.48827,1.16728,-0.83921,0.10418,0.96473,0.02218],[0.49023,1.18635,-0.84135,0.10814,0.95836,0.01815],[0.49175,1.20161,-0.84135,0.11081,0.95278,0.01358],[0.49175,1.22351,-0.84352,0.11476,0.94581,0.00908],[0.49175,1.24531,-0.84352,0.11676,0.93705,0],[0.48955,1.2658,-0.84352,0.11797,0.92956,0],[0.48738,1.28358,-0.84352,0.12065,0.92338,0],[0.48611,1.30024,-0.84352,0.12172,0.91906,-0.00721],[0.48124,1.31191,-0.84127,0.12353,0.91424,-0.01337],[0.47928,1.32467,-0.83935,0.12411,0.9108,-0.01616],[0.47735,1.33984,-0.83521,0.12785,0.90541,-0.02082],[0.47548,1.35109,-0.83332,0.12987,0.89926,-0.02459],[0.4734,1.36347,-0.82922,0.12987,0.89267,-0.02688],[0.47148,1.37513,-0.82486,0.13636,0.88549,-0.03068],[0.46953,1.38837,-0.8209,0.13849,0.87757,-0.03529],[0.4656,1.39906,-0.81648,0.14052,0.87169,-0.03815],[0.46309,1.40899,-0.81224,0.14237,0.86678,-0.03995],[0.46124,1.4145,-0.808,0.14469,0.85931,-0.0426],[0.45923,1.424,-0.80095,0.14685,0.85251,-0.04492],[0.45787,1.43326,-0.79447,0.15111,0.84355,-0.04965],[0.457,1.4396,-0.7924,0.15111,0.83924,-0.04965],[0.45541,1.44854,-0.78648,0.15507,0.82942,-0.05198],[0.45304,1.45805,-0.77896,0.15701,0.82509,-0.05384],[0.45304,1.46547,-0.77531,0.15966,0.81083,-0.05641],[0.45235,1.47774,-0.76849,0.16097,0.80561,-0.06069],[0.45235,1.4913,-0.76494,0.16595,0.78955,-0.06055],[0.45235,1.49774,-0.76077,0.16745,0.78468,-0.06257],[0.45235,1.50385,-0.75976,0.17153,0.77224,-0.06412],[0.45235,1.50611,-0.75723,0.17328,0.76866,-0.06632],[0.45235,1.50941,-0.75571,0.17418,0.76452,-0.06632],[0.45235,1.50992,-0.7532,0.17584,0.76025,-0.06812],[0.45235,1.50992,-0.7522,0.17836,0.75547,-0.06812],[0.45235,1.50992,-0.75075,0.17836,0.75365,-0.07007],[0.45235,1.50788,-0.74978,0.17907,0.75124,-0.07194],[0.45235,1.50577,-0.74737,0.1808,0.74934,-0.07177],[0.45235,1.50383,-0.74574,0.1808,0.74934,-0.07177],[0.45078,1.5039,-0.74574,0.18151,0.74718,-0.07378],[0.45078,1.50165,-0.74471,0.18151,0.74718,-0.07378],[0.45078,1.50165,-0.74471,0.18151,0.74718,-0.07378],[0.45078,1.50165,-0.74471,0.18151,0.74718,-0.07378],[0.45078,1.50025,-0.74471,0.18151,0.74718,-0.07378],[0.45078,1.4951,-0.74471,0.18151,0.74718,-0.07378],[0.4501,1.49056,-0.74471,0.18151,0.74718,-0.07554],[0.44844,1.48864,-0.74328,0.18151,0.74904,-0.07554],[0.44844,1.48864,-0.74328,0.18151,0.74904,-0.07554],[0.44844,1.4865,-0.74328,0.18151,0.74904,-0.07554],[0.44844,1.48212,-0.74328,0.18151,0.74904,-0.07554],[0.44644,1.47787,-0.74328,0.17965,0.75273,-0.07554],[0.44434,1.47341,-0.74231,0.17965,0.75508,-0.07554],[0.44436,1.46868,-0.74091,0.17713,0.75508,-0.07754],[0.44436,1.46681,-0.74091,0.17713,0.75508,-0.07754],[0.44256,1.46278,-0.73995,0.17713,0.75508,-0.07885],[0.44256,1.46227,-0.73852,0.17713,0.75688,-0.07885],[0.44256,1.45859,-0.73852,0.17713,0.75871,-0.07885],[0.44071,1.45642,-0.73754,0.17713,0.76128,-0.07885],[0.43892,1.45283,-0.73754,0.17713,0.76128,-0.07885],[0.43892,1.44625,-0.73754,0.17713,0.76332,-0.07885],[0.43717,1.437,-0.73754,0.17713,0.76744,-0.07976],[0.43717,1.43244,-0.73969,0.17713,0.76986,-0.08131],[0.43717,1.42007,-0.74355,0.17535,0.77671,-0.08131],[0.43717,1.40401,-0.74766,0.17324,0.7836,-0.08131],[0.43717,1.39019,-0.75267,0.17136,0.79292,-0.08207],[0.43717,1.37893,-0.75938,0.1693,0.80177,-0.08381],[0.43717,1.36301,-0.765,0.1693,0.81491,-0.08381],[0.43717,1.34668,-0.77236,0.16797,0.82338,-0.0862],[0.43717,1.33212,-0.77939,0.16706,0.83453,-0.08625],[0.43717,1.31727,-0.78805,0.16535,0.84488,-0.08625],[0.44117,1.30381,-0.79664,0.16535,0.85589,-0.08625],[0.44173,1.29601,-0.8051,0.16535,0.8643,-0.08625],[0.44173,1.29132,-0.8146,0.16329,0.87342,-0.08625],[0.43628,1.27765,-0.8268,0.15888,0.87856,-0.08817],[0.43063,1.26742,-0.8395,0.15277,0.88836,-0.09187],[0.41926,1.25086,-0.86003,0.14235,0.89687,-0.09706],[0.40748,1.23274,-0.87938,0.12949,0.91056,-0.10282],[0.39413,1.21466,-0.89762,0.11994,0.92145,-0.11036],[0.37575,1.19155,-0.92345,0.10249,0.94141,-0.11755],[0.35512,1.16677,-0.94686,0.09077,0.96251,-0.11985],[0.34872,1.15572,-0.95349,0.08702,0.97004,-0.11985],[0.34872,1.15572,-0.95349,0.08924,0.97363,-0.11985],[0.34872,1.1578,-0.95349,0.08924,0.97363,-0.11985],[0.34872,1.15584,-0.95349,0.08924,0.97363,-0.11985],[0.34872,1.15584,-0.95349,0.08924,0.97363,-0.11985],[0.34872,1.15584,-0.95349,0.08924,0.97363,-0.11985],[0.34872,1.15584,-0.95349,0.08924,0.97363,-0.11985],[0.34872,1.15584,-0.95349,0.08924,0.97363,-0.11985],[0.3388,1.15371,-0.95899,0.0814,0.97363,-0.11985],[0.33435,1.15371,-0.96185,0.07615,0.96669,-0.1217],[0.32611,1.16347,-0.95993,0.07097,0.9659,-0.12741],[0.31001,1.17031,-0.9622,0.05531,0.95593,-0.13486],[0.29175,1.17848,-0.96607,0.04079,0.9452,-0.14167],[0.26738,1.18604,-0.97478,0.02203,0.9297,-0.15755],[0.23831,1.19297,-0.98175,0,0.91958,-0.16869],[0.21024,1.20335,-0.99053,-0.02021,0.90241,-0.1823],[0.17949,1.2196,-1.00236,-0.04007,0.88469,-0.20255],[0.14811,1.24547,-1.01215,-0.06267,0.85837,-0.22485],[0.12301,1.26858,-1.01681,-0.07268,0.84512,-0.24189],[0.09193,1.29273,-1.0277,-0.08093,0.82188,-0.26012],[0.06086,1.32331,-1.0391,-0.08289,0.79875,-0.27765],[0.03293,1.35305,-1.04905,-0.08432,0.77735,-0.29538],[0.00799,1.38398,-1.06116,-0.08193,0.74981,-0.3135],[-0.0041,1.41606,-1.06359,-0.07933,0.73506,-0.32308],[-0.01141,1.44133,-1.06928,-0.07151,0.71771,-0.33409],[-0.01372,1.47192,-1.07437,-0.06358,0.70805,-0.34301],[-0.01372,1.50395,-1.07826,-0.05688,0.70002,-0.35085],[-0.01372,1.53147,-1.08265,-0.04735,0.68927,-0.35846],[-0.01154,1.55973,-1.08516,-0.04222,0.68481,-0.36874],[-0.00904,1.57788,-1.08732,-0.03456,0.67911,-0.37652],[-0.00634,1.59033,-1.09128,-0.03231,0.67385,-0.38376],[-0.00634,1.60185,-1.09382,-0.02997,0.67172,-0.38813],[-0.00515,1.61853,-1.10457,-0.02559,0.66083,-0.39607],[-0.00515,1.63206,-1.113,-0.02304,0.65464,-0.40294],[-0.00394,1.64974,-1.12289,-0.01908,0.64467,-0.4072],[-0.00265,1.66702,-1.1368,-0.01602,0.63825,-0.41286],[-0.00136,1.68475,-1.14726,-0.0137,0.63095,-0.41473],[0.00171,1.70356,-1.15982,-0.01173,0.62111,-0.41712],[0.00258,1.72276,-1.17078,-0.00979,0.61666,-0.41994],[0.00391,1.7365,-1.17832,-0.00545,0.61263,-0.42221],[0.00623,1.74786,-1.18798,0,0.61057,-0.42415],[0.00853,1.75915,-1.1936,0,0.61057,-0.42686],[0.01056,1.76631,-1.19782,0,0.61057,-0.42686],[0.01056,1.7701,-1.20246,0,0.61301,-0.42918],[0.01056,1.76971,-1.20651,0,0.61539,-0.432],[0.01056,1.76971,-1.21145,0,0.62055,-0.43377],[0.00873,1.76783,-1.21555,0,0.62076,-0.43574],[0.00497,1.76057,-1.21906,0,0.62521,-0.43759],[0.00312,1.74781,-1.22468,0,0.63207,-0.44157],[-0.00291,1.72782,-1.23534,0,0.64282,-0.44366],[-0.00733,1.69515,-1.24573,0,0.66199,-0.44616],[-0.01185,1.66536,-1.25877,0,0.67228,-0.44616],[-0.01389,1.6355,-1.27044,0,0.69537,-0.44843],[-0.01806,1.60356,-1.28901,0.0151,0.7177,-0.44843],[-0.01969,1.57657,-1.30017,0.02658,0.74526,-0.44375],[-0.01969,1.54664,-1.30158,0.03105,0.77439,-0.44375],[-0.01969,1.51587,-1.30158,0.03105,0.77671,-0.44375],[-0.01969,1.48596,-1.30158,0.03105,0.77671,-0.44375]],"opening":[0.0843,0.0843,0.0843,0.0843,0.0843,0.0843,0.0843,0.0843,0.0843,0.0843,0.0843,0.0843,0.0843,0.0843,0.0843,0.0843,0.0843,0.0843,0.0843,0.0843,0.0843,0.0843,0.0843,0.0843,0.0843,0.0843,0.0843,0.0843,0.0843,0.0843,0.0843,0.0843,0.0843,0.0843,0.0843,0.0843,0.0843,0.0843,0.0843,0.0843,0.0843,0.0843,0.0843,0.0843,0.0843,0.0843,0.0843,0.0843,0.0843,0.0843,0.0843,0.0843,0.0843,0.0843,0.0843,0.0843,0.0813,0.0778,0.0713,0.0666,0.064,0.0619,0.0551,0.0493,0.0376,0.0358,0.0376,0.038,0.0375,0.0378,0.0362,0.0327,0.0259,0.0138,0.0062,0.0041,0.0039,0.0083,0.0214,0.0278,0.0317,0.0327,0.0327,0.0293,0.0273,0.0261,0.0231,0.0185,0.0111,0.0044,0.002,0.0014,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0012,0.0012,0.0012,0.0012,0.0012,0.0012,0.0012,0.0012,0.0012,0.0012,0.0012,0.0012,0.0012,0.0012,0.0012,0.0012,0.0012,0.0012,0.0012,0.0012,0.0012,0.0012,0.0012,0.0012,0.0327,0.0724,0.0813,0.0838,0.0845,0.0846,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845]},{"fps":15,"origin":[[0,0,0.123,0,0,0],[0,0,0,1.5708,-0.1359,-3.1416],[0.28503,0,0,0,0,-1.7939],[-0.021984,-0.25075,0,1.5708,0,0],[0,0,0,-1.5708,0,0],[0.000088259,-0.091,0,1.5708,0,0]],"xyz":[[0.19838,0.12112,0.18414],[0.19838,0.12112,0.18414],[0.19838,0.12112,0.18414],[0.19838,0.12112,0.18414],[0.19838,0.12112,0.18414],[0.19838,0.12112,0.18414],[0.19838,0.12112,0.18414],[0.19838,0.12112,0.18414],[0.19838,0.12112,0.18414],[0.20022,0.12284,0.18408],[0.20296,0.12686,0.18464],[0.20748,0.13168,0.18505],[0.21338,0.13718,0.18657],[0.2209,0.14437,0.18854],[0.22847,0.15104,0.19022],[0.23996,0.15828,0.1939],[0.24869,0.16279,0.19338],[0.25587,0.16586,0.19298],[0.26608,0.17149,0.19485],[0.27446,0.17633,0.19282],[0.28131,0.18127,0.19342],[0.28897,0.18787,0.19237],[0.29502,0.1941,0.19124],[0.30051,0.19949,0.19068],[0.30567,0.20319,0.18675],[0.31012,0.20652,0.18123],[0.31307,0.20561,0.17169],[0.31358,0.20339,0.16093],[0.31284,0.197,0.15107],[0.31129,0.18583,0.14667],[0.30758,0.17108,0.14821],[0.30337,0.15448,0.15161],[0.29807,0.14062,0.15261],[0.29212,0.12238,0.15514],[0.28551,0.10653,0.1559],[0.2771,0.08872,0.15417],[0.26857,0.076,0.15565],[0.26084,0.07058,0.16166],[0.2555,0.07003,0.16633],[0.25157,0.06903,0.17335],[0.25053,0.06876,0.17859],[0.25044,0.06873,0.17906],[0.25011,0.06777,0.17886],[0.2496,0.06411,0.18283],[0.25028,0.06335,0.18257],[0.25176,0.05908,0.17791],[0.25357,0.05024,0.17812],[0.25446,0.04136,0.17786],[0.25328,0.02842,0.17881],[0.25337,0.01425,0.17895],[0.25302,0.00204,0.17785],[0.25212,-0.0099,0.177],[0.25201,-0.02295,0.17512],[0.25209,-0.0307,0.17331],[0.25212,-0.04166,0.17026],[0.25217,-0.05154,0.16643],[0.25231,-0.06058,0.16348],[0.25247,-0.06898,0.15925],[0.25237,-0.07742,0.15448],[0.25191,-0.08254,0.14987],[0.252,-0.08846,0.14449],[0.25147,-0.09439,0.13853],[0.2504,-0.09926,0.13321],[0.24975,-0.10481,0.12587],[0.25013,-0.10665,0.12061],[0.25214,-0.10442,0.11656],[0.25423,-0.10202,0.11311],[0.25635,-0.09904,0.10953],[0.25816,-0.0967,0.10671],[0.2602,-0.09405,0.10559],[0.26198,-0.09193,0.10325],[0.2628,-0.08927,0.10043],[0.26396,-0.08524,0.09602],[0.26452,-0.08233,0.0919],[0.2645,-0.07975,0.08787],[0.26478,-0.07828,0.08322],[0.2659,-0.07762,0.08113],[0.26531,-0.07702,0.07832],[0.26576,-0.07671,0.0758],[0.26567,-0.07716,0.07436],[0.26535,-0.07704,0.0723],[0.2649,-0.07749,0.07084],[0.26553,-0.07756,0.06997],[0.26514,-0.07805,0.06949],[0.26457,-0.07814,0.06858],[0.26466,-0.07814,0.06816],[0.26464,-0.07876,0.06823],[0.26434,-0.07909,0.06807],[0.26373,-0.07957,0.06778],[0.26357,-0.07979,0.06797],[0.26401,-0.0799,0.06809],[0.26401,-0.0799,0.06809],[0.26401,-0.0799,0.06809],[0.26401,-0.0799,0.06809],[0.2633,-0.08027,0.06867],[0.26378,-0.08103,0.06984],[0.26285,-0.08143,0.0697],[0.26231,-0.0818,0.07007],[0.26178,-0.08205,0.07017],[0.26196,-0.08246,0.07075],[0.26159,-0.08287,0.07202],[0.2619,-0.08341,0.07451],[0.26244,-0.08433,0.07822],[0.26298,-0.08574,0.08319],[0.2639,-0.08674,0.08885],[0.26415,-0.08756,0.09513],[0.26557,-0.08805,0.1036],[0.26606,-0.08796,0.11007],[0.26823,-0.08723,0.11837],[0.2714,-0.08503,0.12908],[0.27485,-0.08157,0.13578],[0.28138,-0.07517,0.14344],[0.28848,-0.06862,0.1477],[0.29649,-0.0622,0.15158],[0.30888,-0.0548,0.15509],[0.32159,-0.04789,0.15875],[0.32959,-0.04231,0.16038],[0.33579,-0.04054,0.16546],[0.33734,-0.04086,0.16841],[0.33705,-0.04079,0.16755],[0.33705,-0.04079,0.16756],[0.33697,-0.04078,0.16815],[0.33728,-0.04158,0.1674],[0.34321,-0.04405,0.16938],[0.33845,-0.04088,0.16445],[0.34326,-0.04004,0.16244],[0.34678,-0.03891,0.15647],[0.35267,-0.03809,0.15135],[0.3562,-0.03542,0.14698],[0.36605,-0.03187,0.14412],[0.37664,-0.02916,0.14204],[0.3829,-0.02829,0.13841],[0.39174,-0.02627,0.13327],[0.39834,-0.02462,0.12733],[0.40322,-0.02235,0.12229],[0.40773,-0.01952,0.11418],[0.41036,-0.01577,0.10425],[0.41052,-0.01298,0.09446],[0.41051,-0.01034,0.08297],[0.41003,-0.00895,0.07717],[0.41165,-0.00933,0.07885],[0.41338,-0.01075,0.08549],[0.41409,-0.01345,0.09104],[0.41558,-0.01627,0.10029],[0.41672,-0.01939,0.11259],[0.41721,-0.02455,0.12542],[0.41703,-0.02836,0.13827],[0.41477,-0.03437,0.15316],[0.40688,-0.04061,0.16238]],"joints":[[0.48272,0.97119,-0.81713,0.07926,1.00892,0.06615],[0.48272,0.97119,-0.81713,0.07926,1.00892,0.06615],[0.48272,0.97119,-0.81713,0.07926,1.00892,0.06615],[0.48272,0.97119,-0.81713,0.07926,1.00892,0.06615],[0.48272,0.97119,-0.81713,0.07926,1.00892,0.06615],[0.48272,0.97119,-0.81713,0.07926,1.00892,0.06615],[0.48272,0.97119,-0.81713,0.07926,1.00892,0.06615],[0.48272,0.97119,-0.81713,0.07926,1.00892,0.06615],[0.48272,0.97119,-0.81713,0.07926,1.00892,0.06615],[0.48272,0.97833,-0.81896,0.08316,1.00198,0.06615],[0.48798,0.99328,-0.82587,0.08611,0.99442,0.06271],[0.4925,1.01053,-0.83509,0.09357,0.97602,0.06037],[0.49922,1.03535,-0.84968,0.09889,0.95524,0.05859],[0.5055,1.06416,-0.86766,0.10645,0.93122,0.05208],[0.50988,1.09383,-0.88692,0.11366,0.91024,0.04965],[0.51166,1.12631,-0.91103,0.11769,0.87837,0.04412],[0.50957,1.15981,-0.92857,0.1217,0.85696,0.0417],[0.50752,1.18614,-0.94375,0.12202,0.84193,0.03677],[0.50435,1.21857,-0.96744,0.13052,0.81882,0.0311],[0.5026,1.25187,-0.98601,0.13591,0.80561,0.02546],[0.50447,1.28107,-1.00782,0.14123,0.79154,0.02176],[0.50635,1.31367,-1.02835,0.14896,0.77519,0.01812],[0.51124,1.34511,-1.05079,0.15916,0.76657,0.01522],[0.51522,1.37028,-1.06961,0.16451,0.75737,0.00857],[0.51522,1.40153,-1.08898,0.16893,0.75737,0],[0.51522,1.43297,-1.1049,0.17347,0.75737,0],[0.51084,1.46086,-1.11312,0.17347,0.76683,-0.00595],[0.50157,1.4922,-1.11715,0.17347,0.78116,-0.01086],[0.48801,1.51077,-1.11504,0.16844,0.80163,-0.01761],[0.46735,1.50674,-1.10462,0.15493,0.82181,-0.02445],[0.44152,1.4802,-1.09046,0.13669,0.85097,-0.03615],[0.41172,1.44592,-1.07474,0.11547,0.88104,-0.04608],[0.38809,1.41963,-1.06004,0.09708,0.91026,-0.06201],[0.3576,1.38638,-1.04399,0.07311,0.94037,-0.07458],[0.32639,1.35328,-1.02362,0.04995,0.97206,-0.09091],[0.29529,1.32305,-1.00046,0.02464,1.00119,-0.1058],[0.26765,1.29147,-0.98175,0.01164,1.03247,-0.11633],[0.25573,1.25676,-0.97747,0.01162,1.0631,-0.11832],[0.25573,1.23423,-0.97747,0.0156,1.0824,-0.11832],[0.25573,1.20386,-0.97747,0.0156,1.09574,-0.11832],[0.25573,1.18372,-0.97747,0.0156,1.09574,-0.11832],[0.25573,1.18188,-0.97747,0.0156,1.09574,-0.11832],[0.25332,1.18194,-0.97747,0.0156,1.09811,-0.11832],[0.24218,1.16775,-0.97972,0.01175,1.10355,-0.12003],[0.23747,1.16934,-0.97972,0.0133,1.10177,-0.12495],[0.2252,1.18274,-0.97548,0.00677,1.09896,-0.13142],[0.20534,1.18061,-0.97405,-0.01246,1.09743,-0.14181],[0.1831,1.17822,-0.97122,-0.02805,1.09743,-0.15135],[0.15663,1.16635,-0.96503,-0.05219,1.10062,-0.16869],[0.1249,1.16021,-0.95984,-0.08617,1.10284,-0.18612],[0.09369,1.15825,-0.95572,-0.10505,1.10088,-0.19963],[0.06597,1.15375,-0.9445,-0.13169,1.09649,-0.22248],[0.0344,1.15567,-0.93623,-0.1519,1.08765,-0.24478],[0.00946,1.15771,-0.92886,-0.16635,1.07772,-0.26358],[-0.02169,1.16419,-0.91968,-0.18342,1.06437,-0.28547],[-0.05271,1.17244,-0.90928,-0.19555,1.04784,-0.30562],[-0.08098,1.17996,-0.90129,-0.20675,1.03231,-0.32618],[-0.11205,1.18873,-0.88984,-0.21134,1.01082,-0.34865],[-0.14324,1.20065,-0.8797,-0.21134,0.99189,-0.36912],[-0.17132,1.21009,-0.8704,-0.20607,0.97395,-0.38633],[-0.20255,1.2225,-0.85984,-0.19598,0.95321,-0.40609],[-0.2337,1.2354,-0.84788,-0.18602,0.93131,-0.42527],[-0.25862,1.24742,-0.83835,-0.17884,0.91251,-0.4381],[-0.28814,1.26177,-0.8275,-0.16876,0.88977,-0.45239],[-0.30363,1.27711,-0.81573,-0.15654,0.86811,-0.46417],[-0.30578,1.28502,-0.80655,-0.13949,0.84884,-0.47171],[-0.30578,1.2928,-0.79955,-0.12397,0.83252,-0.48079],[-0.30255,1.29987,-0.79095,-0.11022,0.81479,-0.4878],[-0.29931,1.30683,-0.78658,-0.10002,0.80208,-0.4959],[-0.29657,1.30884,-0.78151,-0.08634,0.79035,-0.50224],[-0.29273,1.31441,-0.77559,-0.07753,0.77711,-0.50845],[-0.28869,1.32109,-0.77156,-0.06816,0.76988,-0.5143],[-0.28063,1.33039,-0.76484,-0.05817,0.75707,-0.51845],[-0.27491,1.33985,-0.75592,-0.04747,0.74782,-0.52044],[-0.27068,1.3494,-0.7492,-0.04004,0.73833,-0.52044],[-0.26859,1.36235,-0.74316,-0.03452,0.72765,-0.52283],[-0.26681,1.36806,-0.73868,-0.03203,0.71558,-0.52283],[-0.26681,1.37473,-0.73436,-0.02934,0.71105,-0.52437],[-0.26681,1.37989,-0.72758,-0.02695,0.69794,-0.52437],[-0.26855,1.38235,-0.72328,-0.02695,0.69063,-0.52529],[-0.26855,1.38672,-0.71883,-0.02695,0.68429,-0.52685],[-0.27067,1.38916,-0.71483,-0.02695,0.67893,-0.52922],[-0.27067,1.39017,-0.71044,-0.02695,0.66851,-0.52993],[-0.2726,1.39017,-0.7082,-0.02695,0.66651,-0.53151],[-0.27447,1.39017,-0.70412,-0.02512,0.66251,-0.53151],[-0.27447,1.39017,-0.70164,-0.02512,0.6582,-0.53151],[-0.2767,1.38837,-0.69913,-0.02512,0.65397,-0.53416],[-0.27821,1.38632,-0.69564,-0.02512,0.64989,-0.53463],[-0.28054,1.38391,-0.69103,-0.02512,0.64774,-0.53634],[-0.28245,1.38255,-0.69061,-0.0232,0.64537,-0.53854],[-0.28245,1.38153,-0.68893,-0.0232,0.64088,-0.53856],[-0.28245,1.38153,-0.68893,-0.0232,0.64088,-0.53856],[-0.28245,1.38153,-0.68893,-0.0232,0.64088,-0.53856],[-0.28245,1.38153,-0.68893,-0.0232,0.64088,-0.53856],[-0.28447,1.37682,-0.68651,-0.0232,0.64088,-0.53856],[-0.28665,1.37317,-0.68651,-0.0232,0.63863,-0.53856],[-0.28901,1.37085,-0.68384,-0.0232,0.63863,-0.53999],[-0.29089,1.36666,-0.68066,-0.0232,0.63654,-0.54067],[-0.29313,1.3646,-0.67909,-0.0215,0.63654,-0.54248],[-0.29533,1.36228,-0.67843,-0.0196,0.63465,-0.54248],[-0.29718,1.35586,-0.67675,-0.0196,0.63465,-0.54454],[-0.29871,1.3468,-0.67675,-0.0196,0.63465,-0.54716],[-0.3013,1.33507,-0.67893,-0.0196,0.63685,-0.54831],[-0.30479,1.32011,-0.68295,-0.0211,0.64157,-0.5536],[-0.30716,1.30472,-0.68918,-0.0211,0.64813,-0.55639],[-0.30952,1.2869,-0.69654,-0.0211,0.65949,-0.56053],[-0.30952,1.26467,-0.70623,-0.0211,0.66905,-0.56589],[-0.30952,1.24728,-0.71422,-0.0192,0.67677,-0.56955],[-0.30618,1.22979,-0.72735,-0.01606,0.69012,-0.57479],[-0.29887,1.20944,-0.74417,-0.01108,0.7025,-0.58195],[-0.28847,1.20079,-0.76032,0,0.71131,-0.58439],[-0.2669,1.19878,-0.78187,0.01145,0.7166,-0.59245],[-0.24679,1.2085,-0.80156,0.02641,0.7166,-0.59765],[-0.22499,1.22201,-0.82181,0.03719,0.71183,-0.59765],[-0.2001,1.25119,-0.85203,0.05266,0.70012,-0.59765],[-0.17691,1.28292,-0.88612,0.06547,0.69038,-0.59418],[-0.16146,1.30662,-0.91136,0.07779,0.69038,-0.58844],[-0.1542,1.31736,-0.9353,0.07964,0.69208,-0.58844],[-0.1542,1.31532,-0.94068,0.07931,0.69002,-0.58671],[-0.1542,1.31708,-0.94068,0.07931,0.69204,-0.58671],[-0.1542,1.31708,-0.94068,0.07931,0.69204,-0.58671],[-0.1542,1.31533,-0.94068,0.07931,0.69204,-0.58671],[-0.1542,1.31753,-0.94068,0.07931,0.69204,-0.58671],[-0.16005,1.33001,-0.9511,0.07931,0.67354,-0.58671],[-0.15488,1.33001,-0.94405,0.08175,0.69197,-0.58671],[-0.15062,1.34493,-0.94599,0.08447,0.67296,-0.58671],[-0.14542,1.36628,-0.94998,0.08447,0.66693,-0.58671],[-0.1408,1.39654,-0.95651,0.0862,0.64794,-0.58671],[-0.13254,1.41684,-0.96213,0.08828,0.64148,-0.58671],[-0.12003,1.44866,-0.97782,0.09299,0.61731,-0.58472],[-0.10912,1.48063,-0.99447,0.09528,0.59191,-0.58044],[-0.10491,1.50521,-1.00641,0.09699,0.57594,-0.57559],[-0.09648,1.54029,-1.02299,0.09699,0.5584,-0.57116],[-0.09013,1.57174,-1.03625,0.09699,0.54489,-0.56718],[-0.08358,1.59664,-1.0469,0.09894,0.53332,-0.56179],[-0.0759,1.62808,-1.05709,0.10097,0.52496,-0.5547],[-0.06664,1.65928,-1.06322,0.10322,0.51934,-0.54651],[-0.05974,1.68436,-1.06401,0.10322,0.51718,-0.54156],[-0.0533,1.71491,-1.06713,0.10322,0.51718,-0.53329],[-0.04955,1.72983,-1.06877,0.10119,0.51906,-0.52794],[-0.04955,1.72983,-1.07397,0.09858,0.51906,-0.52468],[-0.05142,1.71828,-1.08128,0.09282,0.5241,-0.52114],[-0.05615,1.70719,-1.08593,0.08587,0.52878,-0.51869],[-0.06088,1.68916,-1.09352,0.07866,0.53377,-0.51869],[-0.0673,1.66386,-1.10026,0.07449,0.54027,-0.51869],[-0.07852,1.63916,-1.11221,0.06918,0.5543,-0.51869],[-0.08657,1.613,-1.12172,0.06419,0.56631,-0.52116],[-0.10004,1.57971,-1.13104,0.0577,0.58479,-0.52355],[-0.118,1.54647,-1.13066,0.0577,0.61464,-0.52779]],"opening":[0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0845,0.0831,0.0787,0.0724,0.0658,0.0576,0.0533,0.0513,0.0498,0.0422,0.0396,0.0393,0.0368,0.0364,0.0352,0.0305,0.0274,0.0265,0.02,0.0121,0.01,0.0103,0.0058,0.0075,0.0304,0.0565,0.0733,0.0784,0.0795,0.0798,0.0709,0.0405,0.0105,0.0035,0.0019,0.0015,0.0015,0.0015,0.0015,0.0015,0.0015,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0013,0.0032,0.0497,0.0764,0.0827,0.0839,0.0845,0.0845,0.0845,0.0845,0.0845]}]'),Br={type:"change"},vs={type:"start"},Ua={type:"end"},gi=new ms,zr=new _t,Ll=Math.cos(70*ha.DEG2RAD),de=new U,De=2*Math.PI,K0={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},f1=1e-6;class Dl extends U2{constructor(e,t=null){super(e,t),this.state=K0.NONE,this.target=new U,this.cursor=new U,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:cn.ROTATE,MIDDLE:cn.DOLLY,RIGHT:cn.PAN},this.touches={ONE:ln.ROTATE,TWO:ln.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new U,this._lastQuaternion=new tt,this._lastTargetPosition=new U,this._quat=new tt().setFromUnitVectors(e.up,new U(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new mr,this._sphericalDelta=new mr,this._scale=1,this._panOffset=new U,this._rotateStart=new N0,this._rotateEnd=new N0,this._rotateDelta=new N0,this._panStart=new N0,this._panEnd=new N0,this._panDelta=new N0,this._dollyStart=new N0,this._dollyEnd=new N0,this._dollyDelta=new N0,this._dollyDirection=new U,this._mouse=new N0,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Nl.bind(this),this._onPointerDown=Il.bind(this),this._onPointerUp=Ul.bind(this),this._onContextMenu=kl.bind(this),this._onMouseWheel=Bl.bind(this),this._onKeyDown=zl.bind(this),this._onTouchStart=Gl.bind(this),this._onTouchMove=Hl.bind(this),this._onMouseDown=Fl.bind(this),this._onMouseMove=Ol.bind(this),this._interceptControlDown=Vl.bind(this),this._interceptControlUp=Wl.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=K0.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Br),this.update(),this.state=K0.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){const t=this.object.position;de.copy(t).sub(this.target),de.applyQuaternion(this._quat),this._spherical.setFromVector3(de),this.autoRotate&&this.state===K0.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=De:n>Math.PI&&(n-=De),s<-Math.PI?s+=De:s>Math.PI&&(s-=De),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(de.setFromSpherical(this._spherical),de.applyQuaternion(this._quatInverse),t.copy(this.target).add(de),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){const o=de.length();a=this._clampDistance(o*this._scale);const c=o-a;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){const o=new U(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;const l=new U(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(o),this.object.updateMatrixWorld(),a=de.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(gi.origin.copy(this.object.position),gi.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(gi.direction))<Ll?this.object.lookAt(this.target):(zr.setFromNormalAndCoplanarPoint(this.object.up,this.target),gi.intersectPlane(zr,this.target))))}else if(this.object.isOrthographicCamera){const a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>f1||8*(1-this._lastQuaternion.dot(this.object.quaternion))>f1||this._lastTargetPosition.distanceToSquared(this.target)>f1?(this.dispatchEvent(Br),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?De/60*this.autoRotateSpeed*e:De/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){de.setFromMatrixColumn(t,0),de.multiplyScalar(-e),this._panOffset.add(de)}_panUp(e,t){this.screenSpacePanning===!0?de.setFromMatrixColumn(t,1):(de.setFromMatrixColumn(t,0),de.crossVectors(this.object.up,de)),de.multiplyScalar(e),this._panOffset.add(de)}_pan(e,t){const n=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;de.copy(s).sub(this.target);let r=de.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,a=n.width,o=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(De*this._rotateDelta.x/t.clientHeight),this._rotateUp(De*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(De*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-De*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(De*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-De*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(De*this._rotateDelta.x/t.clientHeight),this._rotateUp(De*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new N0,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function Il(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Nl(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Ul(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Ua),this.state=K0.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function Fl(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case cn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=K0.DOLLY;break;case cn.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=K0.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=K0.ROTATE}break;case cn.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=K0.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=K0.PAN}break;default:this.state=K0.NONE}this.state!==K0.NONE&&this.dispatchEvent(vs)}function Ol(i){switch(this.state){case K0.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case K0.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case K0.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Bl(i){this.enabled===!1||this.enableZoom===!1||this.state!==K0.NONE||(i.preventDefault(),this.dispatchEvent(vs),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Ua))}function zl(i){this.enabled!==!1&&this._handleKeyDown(i)}function Gl(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case ln.ROTATE:if(this.enableRotate===!1){this.state=K0.NONE;break}this._handleTouchStartRotate(i),this.state=K0.TOUCH_ROTATE;break;case ln.PAN:if(this.enablePan===!1){this.state=K0.NONE;break}this._handleTouchStartPan(i),this.state=K0.TOUCH_PAN;break;default:this.state=K0.NONE}break;case 2:switch(this.touches.TWO){case ln.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=K0.TOUCH_DOLLY_PAN;break;case ln.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=K0.TOUCH_DOLLY_ROTATE;break;default:this.state=K0.NONE}break;default:this.state=K0.NONE}this.state!==K0.NONE&&this.dispatchEvent(vs)}function Hl(i){switch(this._trackPointer(i),this.state){case K0.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case K0.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case K0.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case K0.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=K0.NONE}}function kl(i){this.enabled!==!1&&i.preventDefault()}function Vl(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Wl(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}class Xl extends _s{constructor(e){super(e)}load(e,t,n,s){const r=this,a=new w2(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setPath(this.path),a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(o){try{t(r.parse(o))}catch(c){s?s(c):console.error(c),r.manager.itemError(e)}},n,s)}parse(e){function t(l){const h=new DataView(l),p=32/8*3+32/8*3*3+16/8,u=h.getUint32(80,!0);if(80+32/8+u*p===h.byteLength)return!0;const x=[115,111,108,105,100];for(let S=0;S<5;S++)if(n(x,h,S))return!1;return!0}function n(l,h,p){for(let u=0,f=l.length;u<f;u++)if(l[u]!==h.getUint8(p+u))return!1;return!0}function s(l){const h=new DataView(l),p=h.getUint32(80,!0);let u,f,x,S=!1,m,d,M,A,T;for(let D=0;D<=70;D++)h.getUint32(D,!1)==1129270351&&h.getUint8(D+4)==82&&h.getUint8(D+5)==61&&(S=!0,m=new Float32Array(p*3*3),d=h.getUint8(D+6)/255,M=h.getUint8(D+7)/255,A=h.getUint8(D+8)/255,T=h.getUint8(D+9)/255);const R=84,b=50,g=new ze,E=new Float32Array(p*3*3),N=new Float32Array(p*3*3),L=new z0;for(let D=0;D<p;D++){const z=R+D*b,Y=h.getFloat32(z,!0),w=h.getFloat32(z+4,!0),G=h.getFloat32(z+8,!0);if(S){const V=h.getUint16(z+48,!0);(V&32768)===0?(u=(V&31)/31,f=(V>>5&31)/31,x=(V>>10&31)/31):(u=d,f=M,x=A)}for(let V=1;V<=3;V++){const H=z+V*12,j=D*3*3+(V-1)*3;E[j]=h.getFloat32(H,!0),E[j+1]=h.getFloat32(H+4,!0),E[j+2]=h.getFloat32(H+8,!0),N[j]=Y,N[j+1]=w,N[j+2]=G,S&&(L.setRGB(u,f,x,Oe),m[j]=L.r,m[j+1]=L.g,m[j+2]=L.b)}}return g.setAttribute("position",new et(E,3)),g.setAttribute("normal",new et(N,3)),S&&(g.setAttribute("color",new et(m,3)),g.hasColors=!0,g.alpha=T),g}function r(l){const h=new ze,p=/solid([\s\S]*?)endsolid/g,u=/facet([\s\S]*?)endfacet/g,f=/solid\s(.+)/;let x=0;const S=/[\s]+([+-]?(?:\d*)(?:\.\d*)?(?:[eE][+-]?\d+)?)/.source,m=new RegExp("vertex"+S+S+S,"g"),d=new RegExp("normal"+S+S+S,"g"),M=[],A=[],T=[],R=new U;let b,g=0,E=0,N=0;for(;(b=p.exec(l))!==null;){E=N;const L=b[0],D=(b=f.exec(L))!==null?b[1]:"";for(T.push(D);(b=u.exec(L))!==null;){let w=0,G=0;const V=b[0];for(;(b=d.exec(V))!==null;)R.x=parseFloat(b[1]),R.y=parseFloat(b[2]),R.z=parseFloat(b[3]),G++;for(;(b=m.exec(V))!==null;)M.push(parseFloat(b[1]),parseFloat(b[2]),parseFloat(b[3])),A.push(R.x,R.y,R.z),w++,N++;G!==1&&console.error("THREE.STLLoader: Something isn't right with the normal of face number "+x),w!==3&&console.error("THREE.STLLoader: Something isn't right with the vertices of face number "+x),x++}const z=E,Y=N-E;h.userData.groupNames=T,h.addGroup(z,Y,g),g++}return h.setAttribute("position",new Pe(M,3)),h.setAttribute("normal",new Pe(A,3)),h}function a(l){return typeof l!="string"?new TextDecoder().decode(l):l}function o(l){if(typeof l=="string"){const h=new Uint8Array(l.length);for(let p=0;p<l.length;p++)h[p]=l.charCodeAt(p)&255;return h.buffer||h}else return l}const c=o(e);return t(c)?s(c):r(a(e))}}const Fa=.34,Oa=Wa.filter(i=>i.task==="T042").sort((i,e)=>i.branch-e.branch),Ii=i=>Oa[i].outcome==="success"?"#27d3be":"#ff8e74",is=(i,e)=>e==="All"||Oa[i].outcome===e.toLowerCase(),Yl=new U(1,0,0),ql=new U(0,0,1),Kl=new tt().setFromAxisAngle(Yl,-Math.PI/2);function Zl(i){const e=i.origin.map(([,,,s,r,a])=>new tt().setFromEuler(new Et(s,r,a,"ZYX"))),t=i.xyz.map(([s,r,a],o)=>{const c=Kl.clone();return i.joints[o].forEach((l,h)=>c.multiply(e[h]).multiply(new tt().setFromAxisAngle(ql,l))),{position:new U(s,a,-r),rotation:c,gap:i.opening[o]}}),n=t.findIndex(s=>s.position.distanceTo(t[0].position)>.002);return{frames:t.slice(Math.max(0,n-1)),fps:i.fps}}function $l(i,e){const{frames:t,fps:n}=i,s=Math.min(e*n,t.length-1),r=Math.floor(s),a=s-r,o=t[r],c=t[Math.min(r+1,t.length-1)];return{position:o.position.clone().lerp(c.position,a),rotation:o.rotation.clone().slerp(c.rotation,a),gap:ha.lerp(o.gap,c.gap,a),index:r}}async function Jl(i){const e=new Xl;return(await Promise.all(["gripper_base","link7","link8"].map(async n=>{const s=await fetch(Va+"gripper/"+n+".STL",{signal:i});if(!s.ok)throw Error(n);return s.arrayBuffer()}))).map(n=>e.parse(n))}function Ql(i,e,t){const n=new Zs,s=new $e(40,1,.005,10),r=new Cl({antialias:!0,alpha:!0});r.setPixelRatio(Math.min(devicePixelRatio,2)),i.appendChild(r.domElement);const a=new Dl(s,r.domElement);a.minDistance=.17,a.maxDistance=2.5;const o=new N2(.7,14,6582648,3686471),c=e.map(({frames:w},G)=>{const V=new ze().setFromPoints(w.map(W=>W.position)),H=new Ci({color:Ii(G),transparent:!0,depthWrite:!1}),j=new es(V,H);return n.add(j),j}),l=new Ft().setFromObject(n),h=l.getCenter(new U);o.position.copy(h),o.position.y=l.min.y-.01,n.add(o);const p=c.map(w=>{const G=new ze;G.setAttribute("position",w.geometry.getAttribute("position")),G.setDrawRange(0,0);const V=new es(G,new Ci({color:w.material.color}));return n.add(V),V}),u=new E2({color:16777215,roughness:.85,metalness:0,emissive:5658198}),f=t.map(w=>{const G=new p2(w,u,e.length);return G.instanceMatrix.setUsage(Ao),G.frustumCulled=!1,G.count=0,G}),x=new D2(16777215,1.95);x.position.set(2,4,3);const S=new Zs;S.add(...f,x,new C2(16777215,15263976,1.55));const m=new X0,d=new X0,M=new X0().makeRotationX(Math.PI/2),A=new X0().makeRotationZ(-Math.PI).multiply(M),T=new X0().makeTranslation(0,0,-.1358),R=new U().setScalar(Fa);r.autoClear=!1;function b(){r.clear(),r.render(n,s),r.clearDepth(),r.render(S,s)}let g=!1;function E(){g=!0}a.addEventListener("start",E);function N(){const{clientWidth:w,clientHeight:G}=i;!w||!G||(r.setSize(w,G),s.aspect=w/G,s.updateProjectionMatrix(),g?b():L())}function L(){g=!1;const w=Math.max(.64,.84/s.aspect);a.target.copy(h).y+=.014,s.position.copy(a.target).addScaledVector(new U(.966,.36,-.259).normalize(),w),a.update(),b()}function D(w,G,V){let H=0;w.forEach(({position:j,rotation:W,gap:Q,index:e0},_0)=>{const C0=is(_0,G);c[_0].visible=C0,p[_0].visible=C0,C0&&(c[_0].material.opacity=V,p[_0].geometry.setDrawRange(0,e0+1),m.compose(j,W,R),f[0].setMatrixAt(H,d.multiplyMatrices(m,T)),f[1].setMatrixAt(H,d.multiplyMatrices(m,M.setPosition(0,-Q/2,0))),f[2].setMatrixAt(H,d.multiplyMatrices(m,A.setPosition(0,Q/2,0))),H++)});for(const j of f)j.count=H,j.instanceMatrix.needsUpdate=!0;b()}a.addEventListener("change",b);const z=new ResizeObserver(N);z.observe(i),N();function Y(){z.disconnect(),a.dispose(),o.dispose();for(const w of[...c,...p])w.geometry.dispose(),w.material.dispose();for(const w of f)w.dispose(),w.geometry.dispose();u.dispose(),r.dispose(),r.domElement.remove()}return{move:D,reset:L,dispose:Y}}const jl=["All","Success","Failure"];function e7({tracks:i,mode:e,poses:t,opacity:n}){const s=Xe.useMemo(()=>i.map(r=>r.frames.map(({position:a})=>[-a.z*1e3,-a.x*1e3].join(",")).join(" ")),[i]);return re.jsxs("svg",{viewBox:"-155 -475 590 380",role:"img","aria-label":"Top view of the paths and moving grippers",children:[s.map((r,a)=>is(a,e)&&re.jsxs("g",{fill:"none",stroke:Ii(a),children:[re.jsx("polyline",{opacity:n,strokeWidth:"1.5",points:r}),re.jsx("polyline",{strokeWidth:"2",points:r.split(" ").slice(0,t[a].index+1).join(" ")})]},a)),t.map(({position:r,rotation:a,gap:o},c)=>{if(!is(c,e))return null;function l(p,u){const f=new U(0,p,u).multiplyScalar(Fa).applyQuaternion(a).add(r);return[-f.z*1e3,-f.x*1e3].join(",")}const h=o/2+.007;return re.jsxs("g",{stroke:"white",strokeLinecap:"round",fill:"none",children:[re.jsx("polyline",{points:l(0,-.12)+" "+l(0,-.076),strokeWidth:"19"}),re.jsx("polyline",{points:l(-.064,-.076)+" "+l(.064,-.076),strokeWidth:"10"}),[-h,h].map(p=>re.jsx("polyline",{points:l(p,-.075)+" "+l(p,0),strokeWidth:"6"},p))]},c)})]})}function s7({status:i,onStatus:e}){const t=Xe.useRef(null),n=Xe.useRef(null),[s,r]=Xe.useState([]),[a,o]=Xe.useState(!1),[c,l]=Xe.useState("All"),[h,p]=Xe.useState(0),u=Xe.useRef(0),f=Math.max(0,...s.map(d=>(d.frames.length-1)/d.fps)),x=Xe.useMemo(()=>s.map(d=>$l(d,h)),[s,h]),S=.72-.54*Math.min(1,h/.55);Xe.useEffect(()=>{const d=new AbortController,M=d.signal,A=Promise.resolve().then(()=>Pl.map(Zl));return Promise.all([A,Jl(M).catch(()=>null)]).then(([T,R])=>{if(!(M.aborted||!t.current)){if(R)try{n.current=Ql(t.current,T,R)}catch{o(!0)}else o(!0);r(T),e("ready")}}).catch(()=>{M.aborted||e("failed")}),()=>{d.abort(),n.current?.dispose(),n.current=null}},[e]),Xe.useLayoutEffect(()=>{x.length&&n.current?.move(x,c,S)},[x,c,S]);function m(d){u.current=d,p(d)}return Xe.useEffect(()=>{if(i!=="playing"||!f)return;u.current>=f&&m(0);const d=performance.now()-u.current*1e3;let M=0;function A(R){const b=Math.min(f,Math.max(0,(R-d)/1e3));m(b),b>=f?e("ended"):M=requestAnimationFrame(A)}function T(){document.hidden&&e("paused")}return document.addEventListener("visibilitychange",T),M=requestAnimationFrame(A),()=>{cancelAnimationFrame(M),document.removeEventListener("visibilitychange",T)}},[i,f,e]),re.jsxs("div",{className:"space",children:[re.jsxs("div",{className:"row",children:[re.jsx(Xa,{label:"Outcome",active:c,items:jl,on:l}),!a&&s.length>0&&re.jsx("button",{onClick:()=>n.current?.reset(),children:"Reset view"})]}),a?re.jsx(e7,{tracks:s,mode:c,poses:x,opacity:S}):re.jsx("div",{className:"viewport",ref:t,"aria-label":"Gripper paths. Drag to rotate and scroll to zoom.",children:!s.length&&re.jsx("span",{children:"Loading trajectories…"})}),f>0&&re.jsxs("div",{className:"pathTimeline",children:[re.jsx("input",{type:"range",min:0,max:f,step:"any",value:h,"aria-label":"Trajectory time",style:{"--progress":100*h/f+"%"},"aria-valuetext":h.toFixed(2)+" seconds of "+f.toFixed(2),onChange:d=>{const M=Number(d.target.value);m(M),e(M===f?"ended":M?"paused":"ready")}}),re.jsxs("span",{className:"pathTime",children:[h.toFixed(1)," / ",f.toFixed(1)," s"]})]}),re.jsxs("div",{className:"row note",children:[re.jsxs("span",{children:[re.jsx("b",{style:{color:Ii(0)},children:"16 successes"}),"　　 ",re.jsx("b",{style:{color:Ii(16)},children:"4 failures"})]}),re.jsx("span",{children:a?"Top view in the robot base frame":"Drag to orbit · Scroll to zoom · 50 mm grid"})]})]})}export{s7 as default};
